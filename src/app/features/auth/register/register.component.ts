import { Component, ElementRef, computed, inject, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormGroup, ReactiveFormsModule, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { phoneNumberValidator } from '../../../shared/phone-input/phone-validator';
import { PhoneInputComponent } from '../../../shared/phone-input/phone-input.component';
import { AuthService } from '../../../core/services/auth.service';
import { AuthShellComponent } from '../components/auth-shell/auth-shell.component';
import { FormStepperComponent, StepDefinition } from '../components/form-stepper/form-stepper.component';
import { PasswordStrengthComponent } from '../components/password-strength/password-strength.component';
import { LogoMode, ShopAppearancePickerComponent } from '../components/shop-appearance-picker/shop-appearance-picker.component';
import { RegisterReviewComponent, RegisterSummary } from '../components/register-review/register-review.component';
import { DEFAULT_COVER_COLOR, DEFAULT_SHOP_LOGO } from '../models/shop-appearance';

export function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password        = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  return password && confirmPassword && password !== confirmPassword
    ? { passwordMismatch: true }
    : null;
}

export const REGISTER_STEPS: readonly StepDefinition[] = [
  { title: 'Votre boutique', shortTitle: 'Boutique',     icon: 'storefront' },
  { title: 'Présentation',   shortTitle: 'Présentation', icon: 'palette' },
  { title: 'Sécurité',       shortTitle: 'Sécurité',     icon: 'lock' },
  { title: 'Vérification',   shortTitle: 'Validation',   icon: 'fact_check' },
];

const STEP_INTROS = [
  'Le nom de votre boutique et le numéro qui vous servira à vous connecter.',
  'Facultatif : aidez vos clients à vous reconnaître. Modifiable plus tard dans votre profil.',
  'Choisissez un mot de passe pour protéger votre espace.',
  'Vérifiez vos informations avant de créer votre boutique.',
];

const REVIEW_STEP = REGISTER_STEPS.length - 1;

/**
 * « Continuer » et « Créer mon compte » occupent la même place : un double clic sur le premier ne doit pas
 * déclencher le second. On ignore donc l'envoi pendant ce court délai après l'ouverture du récapitulatif.
 */
export const REVIEW_SUBMIT_GUARD_MS = 600;

/**
 * Inscription en plusieurs étapes. Un seul FormGroup (un sous-groupe par étape) porte toutes les saisies, si bien
 * qu'aller et revenir entre les étapes ne perd rien ; l'appel à l'API n'a lieu qu'une fois, à la dernière étape,
 * avec exactement le même contenu qu'avant la refonte.
 */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, MatIconModule,
    PhoneInputComponent, AuthShellComponent, FormStepperComponent, PasswordStrengthComponent,
    ShopAppearancePickerComponent, RegisterReviewComponent,
  ],
  templateUrl: './register.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls:  ['./register.component.scss'],
})
export class RegisterComponent {
  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private router = inject(Router);

  readonly steps      = REGISTER_STEPS;
  readonly reviewStep = REVIEW_STEP;

  readonly countryCode   = signal('226');
  readonly logoMode      = signal<LogoMode>('upload');
  readonly selectedLogo  = signal(DEFAULT_SHOP_LOGO);
  readonly uploadedLogo  = signal<string | null>(null);
  readonly selectedColor = signal(DEFAULT_COVER_COLOR);
  readonly showPassword  = signal(false);
  readonly showConfirm   = signal(false);
  readonly loading       = signal(false);
  readonly errorMsg      = signal<string | null>(null);

  /** Étape affichée, et la plus avancée déjà atteinte (les pastilles jusqu'à celle-ci sont cliquables). */
  readonly current = signal(0);
  readonly reached = signal(0);
  /** Étapes pour lesquelles l'utilisateur a tenté de continuer : leurs erreurs s'affichent toutes. */
  private readonly attempted = signal<ReadonlySet<number>>(new Set());
  private reviewOpenedAt = 0;

  private readonly stepHeading = viewChild<ElementRef<HTMLElement>>('stepHeading');

  readonly form = this.fb.group({
    shop: this.fb.group({
      name:  ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, phoneNumberValidator(() => this.countryCode())]],
    }),
    details: this.fb.group({
      description: [''],
      address:     [''],
    }),
    security: this.fb.group(
      {
        password:        ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validators: passwordMatchValidator },
    ),
  });

  private readonly stepGroups: readonly (FormGroup | null)[] = [
    this.form.controls.shop, this.form.controls.details, this.form.controls.security, null,
  ];

  private readonly passwordValue = toSignal(this.form.controls.security.controls.password.valueChanges, {
    initialValue: '',
  });
  readonly password = computed(() => this.passwordValue() ?? '');

  readonly stepIntro = computed(() => STEP_INTROS[this.current()]);

  readonly activeLogo = computed(() =>
    this.logoMode() === 'upload' && this.uploadedLogo() ? this.uploadedLogo()! : this.selectedLogo(),
  );

  constructor() {
    this.form.valueChanges.subscribe(() => { if (this.errorMsg()) this.errorMsg.set(null); });
  }

  // ── Affichage des erreurs ────────────────────────────────────────────────

  private showErrors(step: number, ctrl: AbstractControl): boolean {
    return ctrl.touched || this.attempted().has(step);
  }

  nameError(): string | null {
    const ctrl = this.form.controls.shop.controls.name;
    if (!ctrl.invalid || !this.showErrors(0, ctrl)) return null;
    return ctrl.hasError('required') ? 'Le nom de la boutique est requis' : 'Minimum 3 caractères';
  }

  /** « Invalide » seulement après une tentative de passage, pour ne pas gêner pendant la saisie. */
  phoneError(): string | null {
    const ctrl = this.form.controls.shop.controls.phone;
    if (ctrl.hasError('taken')) return ctrl.getError('taken') as string;
    if (ctrl.hasError('required') && this.showErrors(0, ctrl)) return 'Le numéro est requis';
    if (ctrl.hasError('invalidPhone') && this.attempted().has(0)) return 'Numéro invalide pour le pays sélectionné';
    return null;
  }

  passwordError(): string | null {
    const ctrl = this.form.controls.security.controls.password;
    if (!ctrl.invalid || !this.showErrors(2, ctrl)) return null;
    return ctrl.hasError('required') ? 'Le mot de passe est requis' : 'Minimum 6 caractères';
  }

  confirmError(): string | null {
    const group = this.form.controls.security;
    const ctrl = group.controls.confirmPassword;
    if (!this.showErrors(2, ctrl)) return null;
    if (ctrl.hasError('required')) return 'Confirmez votre mot de passe';
    if (group.hasError('passwordMismatch')) return 'Les mots de passe ne correspondent pas';
    return null;
  }

  // ── Navigation ───────────────────────────────────────────────────────────

  onCountryChange(code: string): void {
    this.countryCode.set(code);
    this.form.controls.shop.controls.phone.updateValueAndValidity();
  }

  togglePassword(): void { this.showPassword.update(v => !v); }
  toggleConfirm():  void { this.showConfirm.update(v => !v); }

  /** Entrée dans un champ : passe à l'étape suivante, ou crée le compte à la dernière. */
  onSubmit(): void {
    if (this.current() < REVIEW_STEP) this.next();
    else this.submit();
  }

  next(): void {
    const step = this.current();
    if (!this.validateStep(step)) return;
    this.goTo(step + 1);
  }

  previous(): void {
    if (this.current() > 0) this.goTo(this.current() - 1);
  }

  /** Ouvre une étape : en arrière toujours, en avant seulement si toutes les étapes précédentes sont valides. */
  openStep(target: number): void {
    if (target < 0 || target > REVIEW_STEP || target > this.reached()) return;
    const firstInvalid = this.firstInvalidStep();
    if (firstInvalid !== null && firstInvalid < target) {
      this.validateStep(firstInvalid);
      this.goTo(firstInvalid);
      return;
    }
    this.goTo(target);
  }

  private validateStep(step: number): boolean {
    const group = this.stepGroups[step];
    if (!group || group.valid) return true;
    this.attempted.update(set => new Set(set).add(step));
    group.markAllAsTouched();
    return false;
  }

  private firstInvalidStep(): number | null {
    const index = this.stepGroups.findIndex(group => !!group && group.invalid);
    return index === -1 ? null : index;
  }

  private goTo(step: number): void {
    if (step === REVIEW_STEP && this.current() !== REVIEW_STEP) this.reviewOpenedAt = Date.now();
    this.current.set(step);
    this.reached.update(r => Math.max(r, step));
    // Le titre de l'étape reçoit le focus : lecteurs d'écran annoncés, et page remise en haut sur mobile.
    setTimeout(() => this.stepHeading()?.nativeElement.focus());
  }

  // ── Récapitulatif et envoi ───────────────────────────────────────────────

  summary(): RegisterSummary {
    const { shop, details } = this.form.getRawValue();
    return {
      name:        shop.name ?? '',
      phone:       shop.phone ? `+${this.countryCode()} ${shop.phone}` : '',
      description: details.description ?? '',
      address:     details.address ?? '',
      logo:        this.activeLogo(),
      coverColor:  this.selectedColor(),
    };
  }

  submit(): void {
    if (this.loading()) return;   // pas de double envoi
    if (Date.now() - this.reviewOpenedAt < REVIEW_SUBMIT_GUARD_MS) return;
    const firstInvalid = this.firstInvalidStep();
    if (firstInvalid !== null) {
      this.validateStep(firstInvalid);
      this.goTo(firstInvalid);
      return;
    }
    this.errorMsg.set(null);
    this.loading.set(true);

    const { shop, details, security } = this.form.getRawValue();
    this.auth.register({
      name:        shop.name!,
      phone:       shop.phone!,
      countryCode: this.countryCode(),
      password:    security.password!,
      description: details.description ?? '',
      logo:        this.activeLogo(),
      address:     details.address ?? '',
      coverColor:  this.selectedColor(),
    }).subscribe(result => {
      this.loading.set(false);
      if (result.success) {
        this.router.navigate(['/categories']);
        return;
      }
      const message = result.error ?? 'Erreur lors de l\'inscription';
      if (result.conflict) {
        // Numéro déjà utilisé : on ramène l'utilisateur sur le champ à corriger.
        const phone = this.form.controls.shop.controls.phone;
        phone.setErrors({ ...(phone.errors ?? {}), taken: message });
        this.goTo(0);
      } else {
        this.errorMsg.set(message);
      }
    });
  }
}
