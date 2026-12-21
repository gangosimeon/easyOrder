import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { cloudinaryThumb } from '../../core/utils/cloudinary.util';
import { CartLine, hasRealPromotion } from '../../core/utils/cart.util';

function isImageUrl(value: string | null | undefined): boolean {
  return !!value && (value.startsWith('http') || value.startsWith('data:'));
}

/** Ligne d'article du panier (tiroir desktop et page /cart). */
@Component({
  selector: 'app-cart-line',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './cart-line.component.html',
  styleUrl: './cart-line.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartLineComponent {
  readonly item = input.required<CartLine>();

  readonly increment = output<void>();
  readonly decrement = output<void>();
  readonly removed   = output<void>();

  readonly imageFailed = signal(false);

  readonly product  = computed(() => this.item().product);
  readonly hasImage = computed(() => isImageUrl(this.product().image) && !this.imageFailed());
  readonly imageSrc = computed(() => cloudinaryThumb(this.product().image, 160, 160));
  readonly emoji    = computed(() => {
    const img = this.product().image;
    return img && !isImageUrl(img) ? img : '';
  });
  readonly promo    = computed(() => hasRealPromotion(this.product()));
  readonly subtotal = computed(() => this.product().price * this.item().quantity);

  formatPrice(price: number): string {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  }
}
