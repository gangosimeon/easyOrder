import { ChangeDetectionStrategy, Component, model, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { COVER_COLORS, SHOP_LOGOS } from '../../models/shop-appearance';

export type LogoMode = 'emoji' | 'upload';

/** Taille maximale annoncée pour le logo importé. */
export const MAX_LOGO_BYTES = 2 * 1024 * 1024;

/**
 * Choix du logo (icône ou image importée) et de la couleur de couverture. L'état est porté par le parent via
 * des liaisons bidirectionnelles, pour survivre aux allers-retours entre les étapes.
 */
@Component({
  selector: 'app-shop-appearance-picker',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './shop-appearance-picker.component.html',
  styleUrl: './shop-appearance-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopAppearancePickerComponent {
  readonly coverColors = COVER_COLORS;
  readonly shopLogos   = SHOP_LOGOS;

  readonly mode         = model.required<LogoMode>();
  readonly emoji        = model.required<string>();
  readonly uploadedLogo = model.required<string | null>();
  readonly color        = model.required<string>();

  readonly uploadError  = signal<string | null>(null);

  setMode(mode: LogoMode): void {
    this.mode.set(mode);
    this.uploadError.set(null);
    if (mode === 'emoji') this.uploadedLogo.set(null);
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';   // permet de re-sélectionner le même fichier après une erreur
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.uploadError.set('Choisissez une image (PNG, JPG ou WebP).');
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      this.uploadError.set('Image trop lourde : 2 Mo maximum.');
      return;
    }
    this.uploadError.set(null);
    const reader = new FileReader();
    reader.onload = () => this.uploadedLogo.set(reader.result as string);
    reader.onerror = () => this.uploadError.set('Impossible de lire cette image, essayez-en une autre.');
    reader.readAsDataURL(file);
  }
}
