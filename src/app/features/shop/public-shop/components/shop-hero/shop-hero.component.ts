import {
  ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, input, output, signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CompanyInfo } from '../../../../../core/services/public-shop.service';
import { cloudinaryThumb } from '../../../../../core/utils/cloudinary.util';
import { Product } from '../../../../../models/product.model';
import { isImageUrl } from '../../storefront.utils';

interface HeroAdvantage {
  icon: string;
  label: string;
}

/** Durée d'affichage de chaque produit dans le visuel du hero. */
export const HERO_SLIDE_MS = 3500;
/** Nombre maximum de produits qui défilent dans le hero. */
export const HERO_MAX_SLIDES = 5;

@Component({
  selector: 'app-shop-hero',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './shop-hero.component.html',
  styleUrl: './shop-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopHeroComponent {
  readonly company      = input.required<CompanyInfo>();
  /** Nombre de produits publiés (API) ; masqué s'il est inconnu ou nul. */
  readonly productCount = input<number | null>(null);
  /** Produits avec photo qui défilent dans le visuel du hero. */
  readonly products     = input<Product[]>([]);
  readonly hasWhatsapp  = input(false);

  readonly discover      = output<void>();
  readonly productOpened = output<Product>();

  private readonly failedIds = signal<ReadonlySet<string>>(new Set());
  readonly logoFailed = signal(false);
  /** Adresse de la couverture qui n'a pas pu être chargée. */
  readonly failedCover = signal<string | null>(null);
  readonly index      = signal(0);
  readonly paused     = signal(false);

  /** Diapositives : produits dont l'image est exploitable (les images en erreur sont retirées). */
  readonly slides = computed(() =>
    this.products()
      .filter(p => isImageUrl(p.image) && !this.failedIds().has(p.id))
      .slice(0, HERO_MAX_SLIDES)
      .map(p => ({ product: p, src: cloudinaryThumb(p.image, 720, 720) }))
  );

  readonly current = computed(() => {
    const list = this.slides();
    return list.length ? list[this.index() % list.length] : null;
  });

  /** Image de couverture ; sans elle (ou si elle ne charge pas), le fond reste la couleur de la boutique. */
  private readonly coverImage = computed(() => {
    const cover = this.company().coverImage;
    return cover && isImageUrl(cover) && cover !== this.failedCover() ? cover : null;
  });

  /** Image seule et entière au-dessus du texte (affiche). */
  readonly bannerImage = computed(() => this.company().coverMode === 'banner' ? this.coverImage() : null);
  /** Image en fond du bandeau. */
  readonly backgroundImage = computed(() => this.bannerImage() ? null : this.coverImage());

  readonly logoImage = computed(() => {
    const logo = this.company().logo;
    return isImageUrl(logo) && !this.logoFailed() ? logo : null;
  });

  readonly logoEmoji = computed(() => {
    const logo = this.company().logo;
    return logo && !isImageUrl(logo) ? logo : '🏪';
  });

  /** Atouts affichés : uniquement ce que la plateforme garantit pour cette boutique. */
  readonly advantages = computed<HeroAdvantage[]>(() => {
    const list: HeroAdvantage[] = [];
    const count = this.productCount();
    if (count && count > 0) {
      list.push({ icon: 'inventory_2', label: `${count} produit${count > 1 ? 's' : ''} disponible${count > 1 ? 's' : ''}` });
    }
    list.push({ icon: 'local_shipping', label: 'Livraison ou retrait' });
    if (this.hasWhatsapp()) list.push({ icon: 'forum', label: 'Contact direct WhatsApp' });
    return list;
  });

  private readonly reducedMotion =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    let timer: ReturnType<typeof setInterval> | undefined;
    inject(DestroyRef).onDestroy(() => clearInterval(timer));

    // Défilement automatique, en pause au survol / focus et si l'utilisateur limite les animations.
    effect(() => {
      const count = this.bannerImage() ? 0 : this.slides().length;
      const paused = this.paused();
      clearInterval(timer);
      if (count < 2 || paused || this.reducedMotion) return;
      timer = setInterval(() => this.index.update(i => (i + 1) % count), HERO_SLIDE_MS);
    });

    // La liste change (chargement, image en erreur) : on reste dans les bornes.
    effect(() => {
      const count = this.slides().length;
      if (count && this.index() >= count) this.index.set(0);
    });
  }

  goTo(i: number): void {
    this.index.set(i);
  }

  onImageError(product: Product): void {
    this.failedIds.update(set => new Set(set).add(product.id));
  }
}
