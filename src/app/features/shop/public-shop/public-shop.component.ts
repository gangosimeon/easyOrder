import {
  AfterViewInit, Component, ElementRef, inject,
  OnDestroy, OnInit, signal, computed, effect, ViewChild,
  ChangeDetectionStrategy, HostListener, untracked,
} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { SeoService } from '../../../core/services/seo.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PublicShopService, ShopData } from '../../../core/services/public-shop.service';
import { CartService } from '../../../core/services/cart.service';
import { CartDrawerService } from '../../../core/services/cart-drawer.service';
import { Annonce, ANNONCE_TYPE_CONFIG } from '../../../models/annonce.model';
import { Product } from '../../../models/product.model';
import { MatRippleModule } from '@angular/material/core';
import { ProductDetailModalComponent } from '../../../shared/product-detail-modal/product-detail-modal.component';
import { HttpClient } from '@angular/common/http';
import { VisitorService } from '../../../core/services/visitor.service';
import { environment } from '../../../../environments/environment';
import { productShareUrl, shareLink, shopShareUrl } from '../../../core/utils/share-url.util';
import { splitLinks } from '../../../core/utils/linkify.util';
import { ShopSidebarComponent } from './components/shop-sidebar/shop-sidebar.component';
import { ShopHeaderComponent } from './components/shop-header/shop-header.component';
import { ShopHeroComponent } from './components/shop-hero/shop-hero.component';
import { CategoryNavComponent } from './components/category-nav/category-nav.component';
import { ShopFiltersComponent } from './components/shop-filters/shop-filters.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { WaIconComponent } from './components/wa-icon.component';
import {
  buildPriceRanges, DEFAULT_SHOP_ACCENT, describePriceFilter, filterProducts, formatPrice,
  isImageUrl, PriceFilter, readableTextOn, sortProducts, SortKey, StorefrontQuery, whatsappUrl,
} from './storefront.utils';
registerLocaleData(localeFr);

/** Au-delà de cette largeur, les filtres sont une colonne fixe et non un panneau coulissant. */
const FILTERS_COLUMN_QUERY = '(min-width: 1280px)';

const SIDEBAR_PREF_KEY = 'vs_sidebar_collapsed';

function readSidebarPref(): boolean {
  try { return localStorage.getItem(SIDEBAR_PREF_KEY) === '1'; } catch { return false; }
}

@Component({
  selector: 'app-public-shop',
  standalone: true,
  imports: [
    MatIconModule,
    MatButtonModule,
    MatSnackBarModule,
    MatRippleModule,
    ProductDetailModalComponent,
    ShopSidebarComponent,
    ShopHeaderComponent,
    ShopHeroComponent,
    CategoryNavComponent,
    ShopFiltersComponent,
    ProductCardComponent,
    WaIconComponent,
  ],
  templateUrl: './public-shop.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./public-shop.component.scss'],
  host: {
    '[style.--shop-accent]': 'accent()',
    '[style.--shop-on-accent]': 'onAccent()',
    '[style.--shop-accent-text]': 'accentText()',
    '[style.--cover-color]': 'accent()',
  },
})
export class PublicShopComponent implements OnInit, AfterViewInit, OnDestroy {
  private route        = inject(ActivatedRoute);
  private router       = inject(Router);
  private shopService  = inject(PublicShopService);
  readonly cartService  = inject(CartService);
  private readonly cartDrawer = inject(CartDrawerService);
  private snackBar     = inject(MatSnackBar);
  private http         = inject(HttpClient);
  private visitorService = inject(VisitorService);
  private seo           = inject(SeoService);

  @ViewChild('productSentinel') private sentinelRef!: ElementRef<HTMLDivElement>;
  @ViewChild('annTrack') private annTrackRef?: ElementRef<HTMLDivElement>;
  @ViewChild('productsAnchor') private productsAnchor?: ElementRef<HTMLElement>;

  readonly ANNONCE_TYPE_CONFIG = ANNONCE_TYPE_CONFIG;
  readonly skeletonCats     = Array(5).fill(0);
  readonly skeletonProducts = Array(8).fill(0);

  readonly loading             = signal(true);
  readonly error               = signal<string | null>(null);
  readonly shopData            = signal<ShopData | null>(null);
  readonly allProducts         = signal<Product[]>([]);
  readonly productHasMore      = signal(false);
  readonly productTotal        = signal<number | null>(null);
  readonly loadingMoreProducts = signal(false);
  /** Échec du chargement d'une page suivante : stoppe le chargement automatique (évite une boucle). */
  private readonly loadMoreFailed = signal(false);
  readonly selectedAnn         = signal<Annonce | null>(null);
  readonly annCarouselIndex    = signal(0);
  readonly selectedDetailProduct = signal<Product | null>(null);
  readonly searchQuery         = signal('');
  readonly sort                = signal<SortKey>('recent');
  readonly priceFilter         = signal<PriceFilter | null>(null);
  readonly filtersOpen         = signal(false);
  /** Sidebar masquée par le visiteur (desktop / tablette), mémorisé sur l'appareil. */
  readonly sidebarCollapsed    = signal(readSidebarPref());
  readonly cameFromDiscover    = signal(false);
  /** Message lu par les lecteurs d'écran (ajout au panier). */
  readonly liveMessage         = signal('');

  private currentProductPage = 1;
  private shopSlug           = '';
  private source: string | undefined;
  private observer: IntersectionObserver | null = null;
  private filtersMedia?: MediaQueryList;
  private readonly onFiltersMediaChange = (e: MediaQueryListEvent) => { if (e.matches) this.filtersOpen.set(false); };

  // ── Thème : couleur de la boutique, vert par défaut ──
  readonly accent     = computed(() => this.company()?.coverColor || DEFAULT_SHOP_ACCENT);
  readonly onAccent   = computed(() => readableTextOn(this.accent()));
  /** Couleur d'accent utilisée comme texte sur fond clair : assombrie si la couleur boutique est claire. */
  readonly accentText = computed(() =>
    this.onAccent() === '#ffffff' ? this.accent() : `color-mix(in srgb, ${this.accent()} 45%, #000)`
  );

  constructor() {
    effect(() => {
      const productId = this.cartService.openProductRequest();
      if (!productId) return;
      const product = this.allProducts().find(p => p.id === productId);
      if (product) this.selectedDetailProduct.set(product);
      this.cartService.clearOpenProductRequest();
    });

    // Filtres ou recherche actifs : on charge le reste du catalogue pour que résultats et compteurs soient exacts.
    effect(() => {
      if (this.hasActiveFilters() && this.productHasMore() && !this.loadingMoreProducts()
          && !this.loading() && !this.loadMoreFailed()) {
        untracked(() => this.loadMoreProducts());
      }
    });

    // Panneau de filtres ou annonce ouverts : la page derrière ne défile plus.
    effect(() => {
      document.body.style.overflow = this.filtersOpen() || this.selectedAnn() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedAnn()) this.closeAnn();
    else if (this.filtersOpen()) this.filtersOpen.set(false);
  }

  openAnn(ann: Annonce): void  { this.selectedAnn.set(ann); }
  closeAnn(): void             { this.selectedAnn.set(null); }

  annDateLabel(ann: Annonce): string {
    if (!ann.dateFin) return 'Permanent';
    const sameYear = ann.dateDebut.getFullYear() === ann.dateFin.getFullYear();
    const startFmt = new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric', month: 'long', ...(sameYear ? {} : { year: 'numeric' as const }),
    });
    const endFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    const startStr = startFmt.format(ann.dateDebut);
    const endStr   = endFmt.format(ann.dateFin);
    return startStr === endStr ? endStr : `${startStr} - ${endStr}`;
  }

  private annCardStep(): number {
    const track = this.annTrackRef?.nativeElement;
    const card  = track?.querySelector('.ann-card') as HTMLElement | null;
    return card ? card.offsetWidth + 12 : 260;
  }

  scrollAnnBy(dir: 1 | -1): void {
    this.annTrackRef?.nativeElement.scrollBy({ left: dir * this.annCardStep(), behavior: 'smooth' });
  }

  onAnnScroll(): void {
    const track = this.annTrackRef?.nativeElement;
    if (!track) return;
    this.annCarouselIndex.set(Math.round(track.scrollLeft / this.annCardStep()));
  }

  goToAnn(i: number): void {
    this.annTrackRef?.nativeElement.scrollTo({ left: i * this.annCardStep(), behavior: 'smooth' });
  }

  /** Produits similaires (même catégorie, hors produit affiché, max 4). */
  readonly selectedDetailRelatedProducts = computed(() => {
    const p = this.selectedDetailProduct();
    if (!p) return [];
    return this.allProducts()
      .filter(r => r.categoryId === p.categoryId && r.id !== p.id)
      .slice(0, 4);
  });

  openProductDetail(product: Product): void {
    this.selectedDetailProduct.set(product);
    this.setProductInUrl(product.id);
  }

  /** Ouvre un produit recommandé dans le même popup. */
  openRelatedProduct(product: Product): void {
    this.selectedDetailProduct.set(product);
    this.setProductInUrl(product.id);
  }

  /** « Voir plus » depuis le popup : filtre la boutique sur la catégorie et ferme la fiche. */
  viewCategoryFromModal(categoryId: string): void {
    this.closeProductDetail();
    this.selectCategory(categoryId);
  }

  closeProductDetail(): void {
    this.selectedDetailProduct.set(null);
    this.setProductInUrl(null);
  }

  /**
   * Reflète le produit ouvert dans l'URL (`?p=`) : l'adresse copiée depuis le
   * navigateur pointe alors sur ce produit, comme le lien de partage.
   */
  private setProductInUrl(productId: string | null): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { p: productId },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  /** Lien partagé `/shop/:slug?p=:id` : ouvre la fiche, en la chargeant si elle n'est pas dans la 1re page. */
  private openSharedProduct(slug: string): void {
    const productId = this.route.snapshot.queryParamMap.get('p');
    if (!productId) return;
    const loaded = this.allProducts().find(p => p.id === productId);
    if (loaded) {
      this.selectedDetailProduct.set(loaded);
      return;
    }
    this.shopService.getProduct(slug, productId).subscribe({
      next: product => this.selectedDetailProduct.set(product),
      error: () => this.setProductInUrl(null),   // produit supprimé : on reste sur la boutique
    });
  }

  shareProduct(product: Product): void {
    const slug = this.company()?.slug;
    if (!slug) return;
    shareLink(product.name, `${product.name} — ${this.formatPrice(product.price)}`, productShareUrl(slug, product.id));
  }

  /** « Commander » depuis la fiche : ajoute le produit s'il n'est pas déjà au panier, puis ouvre la commande. */
  orderProductNow(product: Product): void {
    if (!product.inStock) return;
    if (this.cartService.getItemQuantity(product.id) === 0) this.cartService.addProduct(product);
    this.closeProductDetail();
    this.goToCart();
  }

  getCategoryFor(product: Product | null) {
    if (!product) return undefined;
    return this.categories().find(c => c.id === product.categoryId);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  readonly cartItems      = toSignal(this.cartService.items$, { initialValue: [] });
  readonly cartQuantities = computed(() => new Map(this.cartItems().map(i => [i.product.id, i.quantity])));
  readonly cartCount      = computed(() => this.cartItems().length);
  readonly cartTotal      = computed(() => this.cartItems().reduce((s, i) => s + i.product.price * i.quantity, 0));

  readonly company    = computed(() => this.shopData()?.company ?? null);
  readonly categories = computed(() => this.shopData()?.categories ?? []);
  readonly categoryNames = computed(() => new Map(this.categories().map(c => [c.id, c.name])));
  readonly hasWhatsapp = computed(() => whatsappUrl(this.company()) !== null);

  readonly activeCategoryId = computed(() => this.cartService.selectedCategoryId());
  readonly activeCategory   = computed(() => this.categories().find(c => c.id === this.activeCategoryId()) ?? null);

  readonly announcements = computed(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const list = (this.shopData()?.announcements ?? []).filter(a => {
      if (!a.active) return false;
      const debut = new Date(a.dateDebut);
      debut.setHours(0, 0, 0, 0);
      if (debut > today) return false;
      if (a.dateFin) {
        const fin = new Date(a.dateFin);
        fin.setHours(23, 59, 59, 999);
        if (fin < today) return false;
      }
      return true;
    });
    return list.sort((a, b) => (b.epinglee ? 1 : 0) - (a.epinglee ? 1 : 0));
  });

  private readonly query = computed<StorefrontQuery>(() => ({
    categoryId: this.activeCategoryId(),
    search: this.searchQuery(),
    price: this.priceFilter(),
    categoryNames: this.categoryNames(),
  }));

  /** Grille unique de produits filtrés (catégorie, prix, recherche) puis triés. */
  readonly filteredProducts = computed(() => sortProducts(filterProducts(this.allProducts(), this.query()), this.sort()));

  readonly hasActiveFilters = computed(() =>
    !!this.activeCategoryId() || !!this.priceFilter() || !!this.searchQuery().trim()
  );

  /** Compteurs par catégorie : seulement quand tout le catalogue est chargé (sinon ils seraient faux). */
  readonly categoryCounts = computed<ReadonlyMap<string, number> | null>(() => {
    if (this.productHasMore()) return null;
    const counts = new Map<string, number>();
    for (const p of this.allProducts()) counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
    return counts;
  });

  /** Tranches de prix calculées sur les produits de la catégorie et de la recherche en cours. */
  readonly priceRanges = computed(() => {
    const scope = filterProducts(this.allProducts(), { ...this.query(), price: null });
    return buildPriceRanges(scope.map(p => p.price));
  });

  readonly priceFilterLabel = computed(() => {
    const f = this.priceFilter();
    return f ? describePriceFilter(f) : '';
  });

  /** Visuel du hero : les produits en stock les plus récents avec photo défilent (pas de bannière dédiée). */
  readonly heroProducts = computed(() => {
    const withImage = sortProducts(this.allProducts().filter(p => isImageUrl(p.image)), 'recent');
    const available = withImage.filter(p => p.inStock !== false);
    return (available.length ? available : withImage).slice(0, 5);
  });

  readonly hasNoProducts = computed(() => this.allProducts().length === 0 && !this.productHasMore());

  onSearch(value: string): void { this.searchQuery.set(value); }
  clearSearch(): void           { this.searchQuery.set(''); }

  setPriceFilter(filter: PriceFilter | null): void { this.priceFilter.set(filter); }

  resetFilters(): void {
    this.cartService.selectCategory(null);
    this.priceFilter.set(null);
    this.searchQuery.set('');
  }

  toggleSidebar(): void {
    const collapsed = !this.sidebarCollapsed();
    this.sidebarCollapsed.set(collapsed);
    try { localStorage.setItem(SIDEBAR_PREF_KEY, collapsed ? '1' : '0'); } catch { /* stockage indisponible */ }
  }

  openFilters(): void  { this.filtersOpen.set(true); }
  closeFilters(): void { this.filtersOpen.set(false); }

  scrollToProducts(): void {
    this.productsAnchor?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private paramMapSub: { unsubscribe(): void } | null = null;

  ngOnInit(): void {
    this.cartService.selectCategory(null);

    // Souscription à paramMap (pas snapshot) : si Angular réutilise cette
    // instance de composant entre deux boutiques (même route "shop/:slug"),
    // ngOnInit ne serait pas ré-exécuté et le changement de boutique ne
    // serait jamais détecté. paramMap émet à chaque navigation, y compris
    // la première (synchrone), donc ça ne retarde pas le chargement initial.
    this.paramMapSub = this.route.paramMap.subscribe(params => {
      const slug   = params.get('slug') ?? '';
      const source = this.route.snapshot.queryParamMap.get('source') ?? undefined;
      const shopChanged = !!this.shopSlug && slug !== this.shopSlug;

      this.shopSlug = slug;
      this.source = source;
      this.cameFromDiscover.set(source === 'discover');

      if (this.cartService.company()?.slug !== slug) {
        this.cartService.clearShopContext(slug);
      }

      if (shopChanged) {
        this.shopData.set(null);
        this.allProducts.set([]);
        this.productHasMore.set(false);
        this.productTotal.set(null);
        this.currentProductPage = 1;
        this.selectedAnn.set(null);
        this.annCarouselIndex.set(0);
        this.selectedDetailProduct.set(null);
        this.searchQuery.set('');
        this.priceFilter.set(null);
        this.sort.set('recent');
        this.cartService.selectCategory(null);
        this.error.set(null);
      }

      this.loading.set(true);
      this.loadShop(slug, source);
    });

    if (typeof window.matchMedia === 'function') {
      this.filtersMedia = window.matchMedia(FILTERS_COLUMN_QUERY);
      this.filtersMedia.addEventListener?.('change', this.onFiltersMediaChange);
    }
  }

  /** Nouvel essai après une erreur de chargement. */
  retry(): void {
    this.error.set(null);
    this.loading.set(true);
    this.loadShop(this.shopSlug, this.source);
  }

  private loadShop(slug: string, source: string | undefined): void {
    this.shopService.getShop(slug).subscribe({
      next: data => {
        this.shopData.set(data);
        this.allProducts.set(data.products);
        this.productHasMore.set(data.productHasMore ?? false);
        this.productTotal.set(typeof data.productTotal === 'number' ? data.productTotal : null);
        this.loadMoreFailed.set(false);
        this.currentProductPage = 1;
        this.cartService.setCompany({
          name:        data.company.name,
          phone:       data.company.phone,
          fullPhone:   data.company.fullPhone,
          countryCode: data.company.countryCode,
          slug:        data.company.slug,
          coverColor:  data.company.coverColor,
          description: data.company.description,
          address:     data.company.address,
          logo:        data.company.logo,
        });
        this.cartService.setCategories(data.categories);
        this.cartService.setPreviewProducts(
          data.products
            .filter(p => this.isUrl(p.image))
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 6)
            .map(p => ({ id: p.id, image: p.image, name: p.name }))
        );
        this.loading.set(false);
        this.trackVisit(data.company.id, source);
        this.updateOgTags(data);
        this.openSharedProduct(slug);
      },
      error: () => {
        this.error.set('Boutique introuvable ou erreur de chargement.');
        this.loading.set(false);
      },
    });
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(
      entries => {
        if (
          entries[0].isIntersecting &&
          this.productHasMore() &&
          !this.loadingMoreProducts() &&
          !this.loading()
        ) {
          this.loadMoreProducts();
        }
      },
      { rootMargin: '400px' }
    );
    this.observer.observe(this.sentinelRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.paramMapSub?.unsubscribe();
    this.filtersMedia?.removeEventListener?.('change', this.onFiltersMediaChange);
    document.body.style.overflow = '';
    this.resetOgTags();
  }

  private loadMoreProducts(): void {
    if (!this.productHasMore() || this.loadingMoreProducts()) return;
    this.loadingMoreProducts.set(true);
    const nextPage = this.currentProductPage + 1;
    const slug = this.shopSlug;

    this.shopService.getShop(slug, nextPage).subscribe({
      next: data => {
        if (slug !== this.shopSlug) return;   // réponse d'une boutique quittée entre-temps
        this.allProducts.update(list => {
          const known = new Set(list.map(p => p.id));
          return [...list, ...data.products.filter(p => !known.has(p.id))];
        });
        this.productHasMore.set(data.productHasMore ?? false);
        this.currentProductPage = nextPage;
        this.loadingMoreProducts.set(false);
      },
      error: () => {
        this.loadingMoreProducts.set(false);
        this.loadMoreFailed.set(true);
      },
    });
  }

  /** Nouvel essai du chargement de la suite du catalogue. */
  retryLoadMore(): void {
    this.loadMoreFailed.set(false);
    this.loadMoreProducts();
  }

  readonly loadMoreError = this.loadMoreFailed.asReadonly();

  private trackVisit(shopId: string | undefined, source?: string): void {
    if (!shopId) return;
    const visitorId = this.visitorService.getVisitorId();
    this.http.post(`${environment.apiUrl}/shops/visit`, { shopId, visitorId, source }).subscribe({});
  }

  private updateOgTags(data: ShopData): void {
    const base  = 'https://www.jecreemaboutique.com';
    const slug  = data.company.slug;
    const name  = data.company.name?.trim() || 'Boutique';
    const desc  = data.company.description?.trim()
      || `Découvrez les produits de ${name} sur JeCréeMaBoutique. Consultez son catalogue et contactez facilement le commerçant.`;
    const url   = `${base}/shop/${slug}`;
    const image = this.resolveOgImage(data, base);
    const title = `${name} | JeCréeMaBoutique`;

    this.seo.setTitle(title);
    this.seo.setDescription(desc);
    this.seo.setCanonical(url);
    this.seo.setSocial({ title, description: desc, url, image });
  }

  private resolveOgImage(data: ShopData, base: string): string {
    const fallback = `${base}/assets/icons/web-app-manifest-512x512.png`;
    const firstWithImg = data.products.find(p => p.image?.startsWith('http'));
    if (firstWithImg) return firstWithImg.image;
    if (data.company.logo?.startsWith('http')) return data.company.logo;
    return fallback;
  }

  private resetOgTags(): void {
    this.seo.reset();
  }

  selectCategory(id: string | null): void {
    this.cartService.selectCategory(id);
    // Depuis la sidebar, page déjà défilée sous la grille : on remonte au début des produits.
    const anchor = this.productsAnchor?.nativeElement;
    if (anchor && anchor.getBoundingClientRect().top < 0) this.scrollToProducts();
  }

  addToCart(product: Product): void {
    if (product.inStock === false) return;
    this.cartService.addProduct(product);
    this.liveMessage.set(`${product.name} ajouté au panier`);
  }

  setQuantity(product: Product, quantity: number): void {
    this.cartService.updateQuantity(product.id, quantity);
    this.liveMessage.set(quantity > 0 ? `${product.name} : quantité ${quantity}` : `${product.name} retiré du panier`);
  }

  goToCart(): void {
    if (window.innerWidth > 768) {
      this.cartDrawer.open();
    } else {
      this.router.navigate(['/cart']);
    }
  }

  backToShops(): void {
    this.router.navigate(['/shops']);
  }

  contactViaWhatsApp(): void {
    const url = whatsappUrl(this.company());
    if (url) window.open(url, '_blank');
  }

  formatPrice(price: number): string {
    return formatPrice(price);
  }

  getShareUrl(slug: string): string {
    return shopShareUrl(slug);
  }

  shareShop(): void {
    const slug = this.company()?.slug;
    if (!slug) return;
    const url = this.getShareUrl(slug);
    if (navigator.share) {
      navigator.share({ title: this.company()?.name ?? '', url }).catch(() => { /* partage annulé */ });
    } else {
      navigator.clipboard?.writeText(url);
      this.snackBar.open('🔗 Lien copié !', '', { duration: 2000 });
    }
  }

  /** Message de l'annonce ouverte, découpé en texte / liens (rendu par le template, jamais en HTML brut). */
  readonly selectedAnnSegments = computed(() => splitLinks(this.selectedAnn()?.message));

  isUrl(value: string): boolean {
    return isImageUrl(value);
  }
}
