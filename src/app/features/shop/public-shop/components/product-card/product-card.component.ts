import {
  ChangeDetectionStrategy, Component, computed, input, OnDestroy, output, signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../../../../models/product.model';
import { cloudinaryThumb } from '../../../../../core/utils/cloudinary.util';
import { formatPrice, hasRealPromotion, isImageUrl, productBadges } from '../../storefront.utils';

/** Durée d'affichage de la confirmation « Ajouté » après un ajout au panier. */
export const ADDED_FEEDBACK_MS = 1400;

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent implements OnDestroy {
  readonly product      = input.required<Product>();
  /** Quantité de ce produit dans le panier (0 : absent). */
  readonly quantity     = input(0);
  readonly categoryName = input<string | undefined>();
  /** Chargement immédiat de l'image (premières cartes visibles). */
  readonly eager        = input(false);

  readonly opened         = output<Product>();
  readonly added          = output<Product>();
  readonly quantityChange = output<number>();
  readonly shared         = output<Product>();

  readonly imageFailed = signal(false);
  readonly justAdded   = signal(false);
  private feedbackTimer?: ReturnType<typeof setTimeout>;

  readonly badges    = computed(() => productBadges(this.product()));
  readonly promotion = computed(() => hasRealPromotion(this.product()));
  readonly outOfStock = computed(() => this.product().inStock === false);
  readonly hasImage  = computed(() => isImageUrl(this.product().image) && !this.imageFailed());
  readonly imageSrc  = computed(() => cloudinaryThumb(this.product().image, 400, 400));
  /** Emoji choisi par le commerçant à la place d'une photo. */
  readonly emoji     = computed(() => {
    const img = this.product().image;
    return img && !isImageUrl(img) ? img : '';
  });

  readonly formatPrice = formatPrice;

  open(): void {
    this.opened.emit(this.product());
  }

  add(event: Event): void {
    event.stopPropagation();
    if (this.outOfStock()) return;
    this.added.emit(this.product());
    this.justAdded.set(true);
    clearTimeout(this.feedbackTimer);
    this.feedbackTimer = setTimeout(() => this.justAdded.set(false), ADDED_FEEDBACK_MS);
  }

  change(event: Event, delta: 1 | -1): void {
    event.stopPropagation();
    this.quantityChange.emit(Math.max(0, this.quantity() + delta));
  }

  share(event: Event): void {
    event.stopPropagation();
    this.shared.emit(this.product());
  }

  ngOnDestroy(): void {
    clearTimeout(this.feedbackTimer);
  }
}
