import { Component, ElementRef, ViewChild, inject, signal, computed, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule }       from '@angular/material/form-field';
import { MatInputModule }           from '@angular/material/input';
import { MatIconModule }            from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatRippleModule }          from '@angular/material/core';
import { MatTooltipModule }         from '@angular/material/tooltip';
import { AuthService, CoverMode }              from '../../core/services/auth.service';
import { UploadService }            from '../../core/services/upload.service';
import { ShopStatsService, ShopStats } from '../../core/services/shop-stats.service';
import { RecoveryEmailService }     from '../../core/services/recovery-email.service';
import { SeoService }               from '../../core/services/seo.service';
import { COVER_COLORS, SHOP_LOGOS } from '../auth/models/shop-appearance';
import { GeststockLinkSectionComponent } from '../integrations/geststock/geststock-link-section.component';
import { shopShareUrl } from '../../core/utils/share-url.util';

/** Limite de la route d'envoi d'images. */
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSnackBarModule,
    MatRippleModule,
    MatTooltipModule,
    GeststockLinkSectionComponent,
  ],
  templateUrl: './profile.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls:  ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit, OnDestroy {
  @ViewChild('logoFileRef') logoFileRef!: ElementRef<HTMLInputElement>;

  private auth          = inject(AuthService);
  private router        = inject(Router);
  private fb            = inject(FormBuilder);
  private snackBar      = inject(MatSnackBar);
  private uploadService = inject(UploadService);
  private seo           = inject(SeoService);
  private statsService  = inject(ShopStatsService);
  private recoveryEmailService = inject(RecoveryEmailService);

  readonly company     = this.auth.company;
  readonly shopUrl     = computed(() => {
    const slug = this.company()?.slug;
    if (!slug) return '';
    return shopShareUrl(slug);
  });
  linkCopied    = signal(false);
  copiedChannel = signal<string | null>(null);
  readonly coverColors = COVER_COLORS;
  readonly shopLogos   = SHOP_LOGOS;

  readonly SHARE_CHANNELS = [
    { key: 'whatsapp', label: 'WhatsApp',  color: '#25D366', icon: 'chat',          canShare: true  },
    { key: 'facebook', label: 'Facebook',  color: '#1877F2', icon: 'thumb_up',      canShare: false },
    { key: 'tiktok',   label: 'TikTok',   color: '#010101', icon: 'music_note',    canShare: false },
    { key: 'instagram',label: 'Instagram', color: '#E1306C', icon: 'photo_camera',  canShare: false },
    { key: 'sms',      label: 'SMS',       color: '#6366f1', icon: 'sms',           canShare: true  },
    { key: 'direct',   label: 'Lien seul', color: '#6b7280', icon: 'link',          canShare: false },
  ];

  readonly shareLinks = computed(() => {
    const base = this.shopUrl();
    return this.SHARE_CHANNELS.map(ch => ({
      ...ch,
      url: ch.key === 'direct' ? base : `${base}?source=${ch.key}`,
    }));
  });

  form!: FormGroup;
  logoMode      = signal<'emoji' | 'upload'>('upload');
  selectedLogo  = signal<string>('🏪');
  uploadedLogo  = signal<string>('');
  defaultLogo   = signal<string>('');
  colorPickerOpen = signal<boolean>(false);
  selectedColor = signal<string>('#a04343');
  loading       = signal<boolean>(false);
  logoUploading = signal<boolean>(false);
  logoUploadErr = signal<string>('');
  coverImage     = signal<string>('');
  coverMode      = signal<CoverMode>('background');
  coverUploading = signal<boolean>(false);
  coverUploadErr = signal<string>('');
  errorMsg      = signal<string | null>(null);

  isEditingInfo = signal(false);

  statsOpen    = signal(true);
  stats        = signal<ShopStats | null>(null);
  statsLoading = signal(false);
  statsError   = signal<string | null>(null);
  statsLoaded  = false;

  // Recovery email state
  recoveryEmailForm!: FormGroup;
  otpForm!: FormGroup;
  recoveryEmail = signal<string | null>(null);
  recoveryEmailVerified = signal<boolean>(false);
  // Gardé en mémoire le temps de la vérification, pour « Renvoyer le code »
  // sans redemander le mot de passe. Jamais persisté.
  private recoveryPassword: string | null = null;
  recoveryLoading = signal<boolean>(false);
  otpLoading = signal<boolean>(false);
  showOtpModal = signal<boolean>(false);
  otpError = signal<string | null>(null);

  readonly chartMax = computed(() => {
    const days = this.stats()?.visitsPerDay ?? [];
    return Math.max(1, ...days.map(d => d.count));
  });

  readonly hasRecoveryEmail = computed(() => !!this.recoveryEmail());

  toggleStats(): void {
    this.statsOpen.update(v => !v);
    if (this.statsOpen() && !this.statsLoaded) {
      this.loadStats();
    }
  }

  private loadStats(): void {
    const shopId = this.company()?.id;
    if (!shopId) return;
    this.statsLoading.set(true);
    this.statsError.set(null);
    this.statsService.getStats(shopId).subscribe({
      next: data => {
        this.stats.set(data);
        this.statsLoading.set(false);
        this.statsLoaded = true;
      },
      error: () => {
        this.statsError.set('Impossible de charger les statistiques.');
        this.statsLoading.set(false);
      },
    });
  }

  chartBarHeight(count: number): string {
    return `${Math.round((count / this.chartMax()) * 100)}%`;
  }

  chartDayLabel(dateStr: string): string {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('fr-FR', { weekday: 'short' });
  }

  sourceIcon(source: string): string {
    const map: Record<string, string> = {
      whatsapp: 'chat',
      facebook: 'thumb_up',
      instagram: 'photo_camera',
      twitter:  'tag',
      direct:   'link',
    };
    return map[source.toLowerCase()] ?? 'travel_explore';
  }

  sourceColor(source: string): string {
    const map: Record<string, string> = {
      whatsapp: '#25D366',
      facebook: '#1877F2',
      instagram:'#E1306C',
      twitter:  '#1DA1F2',
      direct:   '#6b7280',
    };
    return map[source.toLowerCase()] ?? '#8b5cf6';
  }

  //Choix de la couleur autres que ceux proposés
  colorDraft = signal<string>('#a04343');

  updateColorDraft(value: string): void {
    let color = value.trim();

    if (color && !color.startsWith('#')) {
      color = '#' + color;
    }

    this.colorDraft.set(color);
  }

  isValidColor(): boolean {
    return /^#[0-9A-Fa-f]{6}$/.test(this.colorDraft());
  }

  confirmColor(): void {
    if (!this.isValidColor()) return;

    this.selectColor(this.colorDraft());
    this.onSubmit();
  }

  openColorPicker(): void {
    this.colorPickerOpen.set(!this.colorPickerOpen());
  }

  copyShareLink(url: string, key: string): void {
    navigator.clipboard.writeText(url).then(() => {
      this.copiedChannel.set(key);
      setTimeout(() => this.copiedChannel.set(null), 2000);
    });
  }

  openWhatsApp(url: string): void {
    const text = encodeURIComponent(`Découvrez ma boutique en ligne ${url}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  }

  openSms(url: string): void {
    const text = encodeURIComponent(`Découvrez ma boutique en ligne : ${url}`);
    window.open(`sms:?body=${text}`, '_self');
  }

  sourceBarWidth(count: number): string {
    const max = Math.max(1, ...(this.stats()?.visitsBySource ?? []).map(s => s.count));
    return `${Math.round((count / max) * 100)}%`;
  }

  ngOnInit(): void {
    // Page privée (tableau de bord commerçant) — jamais indexée, jamais suivie.
    this.seo.setRobots('noindex,nofollow');

    const c = this.company();
    const existingLogo = c?.logo ?? '🏪';
    if (existingLogo.startsWith('data:image/') || existingLogo.startsWith('http')) {
      this.logoMode.set('upload');
      this.uploadedLogo.set(existingLogo);
      this.defaultLogo.set(existingLogo);
    } else {
      this.logoMode.set('emoji');
      this.selectedLogo.set(existingLogo);
      this.defaultLogo.set(existingLogo);
    }

    // 2. Charger uniquement la couleur
    const existingColor = c?.coverColor ?? '#a04343';

    this.selectedColor.set(existingColor);
    this.colorDraft.set(existingColor);
    this.coverImage.set(c?.coverImage ?? '');
    this.coverMode.set(c?.coverMode ?? 'background');

    this.form = this.fb.group({
      name:        [c?.name        ?? '', [Validators.required, Validators.minLength(2)]],
      description: [c?.description ?? ''],
      address:     [c?.address     ?? ''],
    });

    // Initialize recovery email forms
    this.recoveryEmailForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      currentPassword: ['', Validators.required],
    });

    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.minLength(6)]],
    });

    // Charger les stats au démarrage
    this.loadStats();

    // Load recovery email data from company
    // Note: This data should come from the API when user profile is loaded
    // For now, we'll initialize with empty values
    // TODO: Update Company type to include recoveryEmail and recoveryEmailVerified
    // Un email en attente de vérification est affiché à la place de l'email
    // vérifié (qui reste actif côté serveur jusqu'à validation du nouveau).
    const companyData = c as any;
    const pending = companyData?.pendingRecoveryEmail ?? null;
    this.recoveryEmail.set(pending ?? companyData?.recoveryEmail ?? null);
    this.recoveryEmailVerified.set(!pending && (companyData?.recoveryEmailVerified ?? false));
  }

  setLogoMode(mode: 'emoji' | 'upload'): void { this.logoMode.set(mode); this.colorPickerOpen.set(false); }
  selectLogo(logo: string): void              {   this.selectedLogo.set(logo); }
  selectColor(color: string): void            { this.selectedColor.set(color); this.colorDraft.set(color); }
  triggerLogoUpload(): void                   { this.logoFileRef.nativeElement.click(); }

  onLogoFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    (event.target as HTMLInputElement).value = '';

    this.logoUploading.set(true);
    this.logoUploadErr.set('');

    this.uploadService.upload(file).subscribe({
      next: url => {
        this.uploadedLogo.set(url);
        this.logoUploading.set(false);
      },
      error: () => {
        this.logoUploadErr.set('Échec de l\'upload, réessayez.');
        this.logoUploading.set(false);
      },
    });
  }

  onCoverFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    input.value = '';

    this.coverUploadErr.set('');
    if (file.size > MAX_IMAGE_BYTES) {
      this.coverUploadErr.set('Image trop lourde (5 Mo maximum).');
      return;
    }

    this.coverUploading.set(true);
    this.uploadService.upload(file, 'cover').subscribe({
      next: url => {
        this.coverImage.set(url);
        this.coverUploading.set(false);
      },
      error: () => {
        this.coverUploadErr.set('Échec de l\'envoi, réessayez.');
        this.coverUploading.set(false);
      },
    });
  }

  removeCover(): void {
    this.coverImage.set('');
    this.coverUploadErr.set('');
  }

  shareWhatsApp(): void {
    const url = this.shopUrl();
    const text = `Découvrez ma boutique en ligne ${this.company()?.name ?? ''} : ${url}?source=whatsapp`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  shareFacebook(): void {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.shopUrl())}`, '_blank');
  }

  scrollToShareLinks(): void {
    document.getElementById('share-links-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async copyLink(): Promise<void> {
    await navigator.clipboard.writeText(this.shopUrl());
    this.linkCopied.set(true);
    setTimeout(() => this.linkCopied.set(false), 2000);
  }

  get activeLogo(): string {
    return this.logoMode() !== 'upload' ? this.selectedLogo() : this.uploadedLogo();
  }

  private readonly coverChanged = computed(() => this.coverImage() !== (this.company()?.coverImage ?? ''));

  private readonly coverModeChanged = computed(() => this.coverMode() !== (this.company()?.coverMode ?? 'background'));

  /** Logo, couleur ou couverture modifiés mais pas encore enregistrés. */
  readonly appearanceDirty = computed(() => {
    const c = this.company();
    if (!c) return false;
    const logo = this.activeLogo;
    const logoChanged = !!logo && logo !== (c.logo ?? '');
    const colorChanged = this.selectedColor().toLowerCase() !== (c.coverColor ?? '').toLowerCase();
    return logoChanged || colorChanged || this.coverChanged() || this.coverModeChanged();
  });

  /** Annule les changements d'apparence non enregistrés. */
  resetAppearance(): void {
    const c = this.company();
    const logo = c?.logo ?? '🏪';
    if (logo.startsWith('data:image/') || logo.startsWith('http')) {
      this.logoMode.set('upload');
      this.uploadedLogo.set(logo);
    } else {
      this.logoMode.set('emoji');
      this.selectedLogo.set(logo);
    }
    this.selectColor(c?.coverColor ?? '#a04343');
    this.colorPickerOpen.set(false);
    this.logoUploadErr.set('');
    this.coverImage.set(c?.coverImage ?? '');
    this.coverMode.set(c?.coverMode ?? 'background');
    this.coverUploadErr.set('');
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    this.errorMsg.set(null);

    const v = this.form.value;
    this.auth.updateProfile({
      name:        v.name,
      description: v.description,
      address:     v.address,
      logo:        this.activeLogo,
      coverColor:  this.selectedColor(),
      // Envoyée seulement si elle change : un appareil resté ouvert n'efface pas celle ajoutée depuis un autre.
      ...(this.coverChanged() ? { coverImage: this.coverImage() } : {}),
      ...(this.coverModeChanged() ? { coverMode: this.coverMode() } : {}),
    }).subscribe(result => {
      this.loading.set(false);
      if (result.success) {
        this.snackBar.open('Profil mis à jour !', 'OK', { duration: 3000 });
        this.isEditingInfo.set(false);
      } else {
        this.errorMsg.set(result.error ?? 'Erreur lors de la mise à jour');
      }
    });
  }

  navigateToChangePassword(): void {
    this.router.navigate(['/change-password']);
  }

  // ── Recovery Email Methods ──────────────────────────────────────────────

  onAddRecoveryEmail(): void {
    if (this.recoveryEmailForm.invalid) {
      this.recoveryEmailForm.markAllAsTouched();
      return;
    }

    const email = this.recoveryEmailForm.get('email')?.value;
    const currentPassword = this.recoveryEmailForm.get('currentPassword')?.value;
    this.recoveryLoading.set(true);

    this.recoveryEmailService.addRecoveryEmail(email, currentPassword).subscribe({
      next: (response) => {
        this.recoveryLoading.set(false);
        this.recoveryPassword = currentPassword;
        this.recoveryEmail.set(email);
        this.recoveryEmailVerified.set(false);
        this.recoveryEmailForm.reset();
        this.snackBar.open(response.message, 'OK', { duration: 5000 });
        this.showOtpModal.set(true);
      },
      error: (error) => {
        this.recoveryLoading.set(false);
        const errorMsg = error.error?.message || 'Erreur lors de l\'ajout de l\'email de récupération';
        this.snackBar.open(errorMsg, 'OK', { duration: 5000 });
      },
    });
  }

  onEditRecoveryEmail(): void {
    // Reset to no email state to allow adding a new one
    this.recoveryEmail.set(null);
    this.recoveryEmailVerified.set(false);
    this.snackBar.open('Vous pouvez maintenant ajouter un nouvel email de récupération', 'OK', { duration: 3000 });
  }

  onResendOtp(): void {
    if (!this.recoveryEmail()) return;
    if (!this.recoveryPassword) {
      // Page rechargée depuis la demande : le mot de passe doit être ressaisi.
      this.recoveryEmailForm.patchValue({ email: this.recoveryEmail() });
      this.recoveryEmail.set(null);
      this.snackBar.open('Saisissez à nouveau votre mot de passe pour recevoir un nouveau code', 'OK', { duration: 5000 });
      return;
    }

    this.recoveryLoading.set(true);
    this.recoveryEmailService.addRecoveryEmail(this.recoveryEmail()!, this.recoveryPassword).subscribe({
      next: (response) => {
        this.recoveryLoading.set(false);
        this.snackBar.open('Code OTP renvoyé', 'OK', { duration: 5000 });
        this.showOtpModal.set(true);
      },
      error: (error) => {
        this.recoveryLoading.set(false);
        const errorMsg = error.error?.message || 'Erreur lors de l\'envoi du code';
        this.snackBar.open(errorMsg, 'OK', { duration: 5000 });
      },
    });
  }

  onVerifyOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    const otp = this.otpForm.get('otp')?.value;
    const email = this.recoveryEmail();

    if (!email) return;

    this.otpLoading.set(true);
    this.otpError.set(null);

    this.recoveryEmailService.verifyRecoveryEmail(email, otp).subscribe({
      next: (response) => {
        this.otpLoading.set(false);
        this.recoveryEmailVerified.set(true);
        this.recoveryPassword = null;
        this.showOtpModal.set(false);
        this.otpForm.reset();
        this.snackBar.open(response.message, 'OK', { duration: 5000 });
      },
      error: (error) => {
        this.otpLoading.set(false);
        const errorMsg = error.error?.message || 'Code OTP invalide ou expiré';
        this.otpError.set(errorMsg);
      },
    });
  }

  closeOtpModal(): void {
    this.showOtpModal.set(false);
    this.otpForm.reset();
    this.otpError.set(null);
  }

  onOtpInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    // Allow only digits
    input.value = input.value.replace(/\D/g, '');
  }

  ngOnDestroy(): void {
    this.seo.setRobots('index,follow');
  }
}
