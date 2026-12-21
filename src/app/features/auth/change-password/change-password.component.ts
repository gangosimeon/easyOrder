import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { ChangePasswordService } from '../../../core/services/change-password.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './change-password.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private changePasswordService = inject(ChangePasswordService);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);

  readonly loading = signal(false);
  readonly hideCurrent = signal(true);
  readonly hideNew = signal(true);
  readonly hideConfirm = signal(true);

  form: FormGroup = this.fb.group(
    {
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: this.passwordMatchValidator }
  );

  /** Couleur de la boutique, pour harmoniser la page avec le reste de l'espace vendeur. */
  readonly accent = computed(() => this.authService.company()?.coverColor || 'var(--primary)');

  /** Force indicative du nouveau mot de passe : 0 (vide) à 3 (fort). */
  strength(): number {
    const v: string = this.newPasswordControl.value ?? '';
    if (!v) return 0;
    let score = 0;
    if (v.length >= 6) score++;
    if (v.length >= 10) score++;
    if (/[a-zA-Z]/.test(v) && /\d/.test(v)) score++;
    if (/[^a-zA-Z0-9]/.test(v)) score++;
    return Math.max(1, Math.min(3, score));
  }

  strengthLabel(): string {
    return ['', 'Faible', 'Moyen', 'Fort'][this.strength()];
  }

  hasLettersAndDigits(): boolean {
    const v: string = this.newPasswordControl.value ?? '';
    return /[a-zA-Z]/.test(v) && /\d/.test(v);
  }

  /** L'erreur « mismatch » est portée par le groupe : on l'affiche une fois la confirmation saisie. */
  showMismatch(): boolean {
    return this.form.hasError('mismatch') && !!this.confirmPasswordControl.value && this.confirmPasswordControl.touched;
  }

  get currentPasswordControl() {
    return this.form.get('currentPassword')!;
  }

  get newPasswordControl() {
    return this.form.get('newPassword')!;
  }

  get confirmPasswordControl() {
    return this.form.get('confirmPassword')!;
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('newPassword')?.value === g.get('confirmPassword')?.value
      ? null
      : { mismatch: true };
  }

  getCurrentPasswordError(): string {
    if (this.currentPasswordControl.hasError('required')) {
      return 'Mot de passe actuel requis';
    }
    return '';
  }

  getNewPasswordError(): string {
    if (this.newPasswordControl.hasError('required')) {
      return 'Nouveau mot de passe requis';
    }
    if (this.newPasswordControl.hasError('minlength')) {
      return 'Minimum 6 caractères';
    }
    return '';
  }

  getConfirmPasswordError(): string {
    if (this.confirmPasswordControl.hasError('required')) {
      return 'Confirmation requise';
    }
    if (this.confirmPasswordControl.hasError('mismatch')) {
      return 'Les mots de passe ne correspondent pas';
    }
    return '';
  }

  toggleCurrentVisibility(): void {
    this.hideCurrent.update(v => !v);
  }

  toggleNewVisibility(): void {
    this.hideNew.update(v => !v);
  }

  toggleConfirmVisibility(): void {
    this.hideConfirm.update(v => !v);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const { currentPassword, newPassword } = this.form.value;

    this.changePasswordService.changePassword({ currentPassword, newPassword }).subscribe({
      next: res => {
        this.loading.set(false);
        if (res.success) {
          this.snackBar.open(res.message || 'Mot de passe modifié avec succès', '', {
            duration: 3000,
            panelClass: ['snack-success'],
          });
          // Logout et redirect vers login
          this.authService.logout();
          this.router.navigate(['/login']);
        } else {
          this.snackBar.open(res.message || 'Erreur lors du changement', '', {
            duration: 3000,
            panelClass: ['snack-error'],
          });
        }
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open('Erreur serveur. Réessayez.', '', {
          duration: 3000,
          panelClass: ['snack-error'],
        });
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/profile']);
  }
}
