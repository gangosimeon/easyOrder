import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { phoneNumberValidator } from '../../../shared/phone-input/phone-validator';
import { PhoneInputComponent } from '../../../shared/phone-input/phone-input.component';
import { AuthService } from '../../../core/services/auth.service';
import { PushNotificationService } from '../../../core/services/push-notification.service';
import { AuthShellComponent } from '../components/auth-shell/auth-shell.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatIconModule, PhoneInputComponent, AuthShellComponent],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private pushService = inject(PushNotificationService);

  readonly countryCode = signal('226');
  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly errorMsg = signal<string | null>(null);
  readonly submitted = signal(false);
  readonly accountBanned = signal(false);
  readonly whatsappUrl = 'https://wa.me/22665704696?text=' +
    encodeURIComponent('Bonjour, mon compte sur JeCreeMaBoutique a été suspendu et je souhaite obtenir des explications.');

  readonly form = this.fb.group({
    phone: ['', [Validators.required, phoneNumberValidator(() => this.countryCode())]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    this.form.valueChanges.subscribe(() => {
      if (this.errorMsg()) this.errorMsg.set(null);
      if (this.accountBanned()) this.accountBanned.set(false);
    });
    this.form.get('phone')?.valueChanges.subscribe(() => this.submitted.set(false));
  }

  onCountryChange(code: string): void {
    this.countryCode.set(code);
    this.form.get('phone')?.updateValueAndValidity();
  }

  togglePassword(): void { this.showPassword.update(v => !v); }

  /** Erreur de mot de passe à afficher sous le champ, ou null. */
  passwordError(): string | null {
    const ctrl = this.form.controls.password;
    if (!ctrl.invalid || !(ctrl.touched || this.submitted())) return null;
    return ctrl.hasError('required') ? 'Le mot de passe est requis' : 'Minimum 6 caractères';
  }

  /** Erreur de téléphone : « invalide » seulement après une tentative, pour ne pas gêner pendant la saisie. */
  phoneError(): string | null {
    const ctrl = this.form.controls.phone;
    if (ctrl.hasError('required') && (ctrl.touched || this.submitted())) return 'Le numéro est requis';
    if (ctrl.hasError('invalidPhone') && this.submitted()) return 'Numéro invalide pour le pays sélectionné';
    return null;
  }

  onSubmit(): void {
    if (this.loading()) return;   // pas de double soumission (Entrée répétée, double clic)
    this.submitted.set(true);
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.errorMsg.set(null);
    this.accountBanned.set(false);
    this.loading.set(true);

    const { phone, password } = this.form.value;
    this.auth.login(phone!, password!, this.countryCode()).subscribe(result => {
      this.loading.set(false);
      if (result.success) {
        this.pushService.init();
        this.router.navigate(['/categories']);
      } else if (result.banned) {
        this.accountBanned.set(true);
      } else {
        this.errorMsg.set(result.error ?? 'Erreur de connexion');
      }
    });
  }
}
