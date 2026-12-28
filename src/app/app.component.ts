import { Component, inject, signal, computed, effect, ElementRef, ViewChild, AfterViewInit, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { filter, map } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { CartService } from './core/services/cart.service';
import { AuthService } from './core/services/auth.service';
import { ShopOrdersService } from './core/services/shop-orders.service';
import { TopTickerComponent } from './shared/top-ticker/top-ticker.component';
import { TopbarComponent } from './shared/topbar/topbar.component';
import { PublicTopbarComponent } from './shared/public-topbar/public-topbar.component';
import { CartDrawerComponent } from './shared/cart-drawer/cart-drawer.component';
import { CartDrawerService } from './core/services/cart-drawer.service';
import { ProductService } from './core/services/product.service';
import { CategoryService } from './core/services/category.service';
import { PushNotificationService } from './core/services/push-notification.service';
import { NativePushService } from './core/services/native-push.service';
import { ThemeService } from './core/services/theme.service';
import { OrderService } from './core/services/order.service';
import { StatusBarService } from './core/services/status-bar.service';
import { AppUpdateService } from './core/services/app-update.service';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import { App } from '@capacitor/app'
interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, MatRippleModule, TopTickerComponent, TopbarComponent, PublicTopbarComponent, CartDrawerComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mobileHeaderEl') private mobileHeaderEl?: ElementRef<HTMLElement>;
  private headerResizeObserver?: ResizeObserver;
  private backButtonListener?: Promise<PluginListenerHandle>;
  readonly headerHeight = signal(56);

  private router = inject(Router);
  private readonly currentUrl = signal(this.router.url);
  private statusBarQueue: Promise<void> = Promise.resolve();
  private statusBarRevision = 0;
  readonly cartService = inject(CartService);
  readonly authService = inject(AuthService);
  readonly cartDrawer = inject(CartDrawerService);
  readonly ordersService = inject(ShopOrdersService);
  readonly productService = inject(ProductService);
  readonly categoryService = inject(CategoryService);
  private readonly pushService = inject(PushNotificationService);
  private readonly nativePushService = inject(NativePushService);
  private readonly themeService = inject(ThemeService);
  private readonly orderService = inject(OrderService);
  private readonly statusBarService = inject(StatusBarService);
  private readonly appUpdateService = inject(AppUpdateService);
  readonly cartCount = toSignal(this.cartService.items$.pipe(map(items => items.length)), { initialValue: 0 });
  readonly pendingOrdersCount = computed(() =>
    this.ordersService.orders().filter(o => o.status === 'pending').length
  );
  private visibilityHandler?: () => void;
  private readonly onlineHandler = () => this.orderService.retryPending();

  readonly isPublicRoute = signal(
    window.location.pathname.startsWith('/shop/') || window.location.pathname.startsWith('/cart')
  );

  /** Vitrine `/shop/:slug` : la page fournit sa propre sidebar, son header et sa navigation. */
  readonly isStorefrontRoute = signal(window.location.pathname.startsWith('/shop/'));

  readonly isAuthRoute = signal(
    window.location.pathname.startsWith('/login') ||
    window.location.pathname.startsWith('/register') ||
    window.location.pathname.startsWith('/auth/') ||
    window.location.pathname.startsWith('/shops') ||
    window.location.pathname === '/discover-shop' ||
    window.location.pathname.startsWith('/discover-shop/') ||
    window.location.pathname === '/'
  );

  readonly coverColor = computed(() =>
    this.isPublicRoute()
      ? this.cartService.company()?.coverColor
      : this.authService.company()?.coverColor
  );

  readonly navItems: NavItem[] = [
    // { label: 'Tableau de bord', icon: 'dashboard',       route: '/dashboard'     },
    { label: 'Catégories', icon: 'category', route: '/categories' },
    { label: 'Produits', icon: 'inventory_2', route: '/products' },
    { label: 'Annonces', icon: 'campaign', route: '/annonces' },
    { label: 'Mes Commandes', icon: 'receipt_long', route: '/orders' },
    { label: 'Mon Profil', icon: 'manage_accounts', route: '/profile' },
  ];

  readonly adminNavItems: NavItem[] = [
    { label: 'Boutiques', icon: 'storefront', route: '/admin/shops' },
    { label: 'Annonces', icon: 'campaign', route: '/admin/announcements' },
  ];

  readonly mobileNavItems: NavItem[] = [
    { label: 'Catégories', icon: 'category', route: '/categories' },
    { label: 'Produits', icon: 'inventory_2', route: '/products' },
    { label: 'Commandes', icon: 'receipt_long', route: '/orders' },
    { label: 'Annonces', icon: 'campaign', route: '/annonces' },
    { label: 'Profil', icon: 'manage_accounts', route: '/profile' },
  ];

  readonly isAdmin = computed(() => this.authService.company()?.role === 'admin');

  /** Nom de la page affiché sous le nom de la boutique dans l'en-tête mobile. */
  readonly currentPageLabel = computed(() => {
    const path = this.currentUrl().split('?')[0].split('#')[0];
    const pages: [string, string][] = [
      ['/admin/shops', 'Administration · Boutiques'],
      ['/admin/announcements', 'Administration · Annonces'],
      ['/admin', 'Administration'],
      ['/categories', 'Catégories'],
      ['/products', 'Produits'],
      ['/annonces', 'Annonces'],
      ['/orders', 'Mes commandes'],
      ['/profile', 'Mon profil'],
      ['/change-password', 'Mot de passe'],
    ];
    return pages.find(([prefix]) => path === prefix || path.startsWith(prefix + '/'))?.[1] ?? 'Espace vendeur';
  });

  readonly tickerVisible = signal(false);
  readonly totalHeaderOffset = computed(() => this.headerHeight() + (this.tickerVisible() ? 42 : 0));

  readonly bannerProducts = computed(() => this.cartService.previewProducts());
  readonly bannerIndex = signal(0);
  private bannerTimer?: ReturnType<typeof setInterval>;

  readonly descExpanded = signal(false);

  constructor() {
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe((e) => {
      const url = e.urlAfterRedirects;

      this.currentUrl.set(url);

      const pathname = url.split('?')[0].split('#')[0];

      // Pages publiques des boutiques
      this.isPublicRoute.set(
        pathname.startsWith('/shop/') ||
        pathname === '/cart' ||
        pathname.startsWith('/cart/')
      );
      this.isStorefrontRoute.set(pathname.startsWith('/shop/'));

      // Pages d'authentification et pages publiques sans boutique
      this.isAuthRoute.set(
        pathname.startsWith('/login') ||
        pathname.startsWith('/register') ||
        pathname.startsWith('/auth/') ||
        pathname === '/shops' ||
        pathname.startsWith('/shops/') ||
        pathname === '/discover-shop' ||
        pathname.startsWith('/discover-shop/') ||
        pathname === '/'
      );
    });
    effect(() => {
      const count = this.bannerProducts().length;
      this.bannerIndex.set(0);
      clearInterval(this.bannerTimer);
      if (count > 1) {
        this.bannerTimer = setInterval(() => {
          this.bannerIndex.update(i => (i + 1) % count);
        }, 3500);
      }
    });

    // Application Android : inscription aux notifications à la connexion, désinscription à la déconnexion.
    effect(() => {
      void this.nativePushService.sync(this.authService.isLoggedIn());
    });

    effect(() => {
      this.cartService.company()?.slug;
      this.descExpanded.set(false);
    });

    // Barre système Android (PWA/TWA) : suit la couleur de la boutique active,
    // retombe sur la couleur par défaut du manifest sur les pages neutres
    // (accueil, liste des boutiques, connexion/inscription) ou en son absence.
    // Gestion centralisée des barres système Android
    // Gestion centralisée des barres système Android
    effect(() => {
      const pathname = this.currentUrl()
        .split('?')[0]
        .split('#')[0]
        .replace(/\/+$/, '') || '/';

      // Pages publiques et pages d'authentification :
      // barre système blanche + icônes sombres.
      const isWhitePublicPage =
        pathname === '/' ||
        pathname === '/shops' ||
        pathname.startsWith('/shops/') ||
        pathname === '/discover-shop' ||
        pathname.startsWith('/discover-shop/') ||
        pathname === '/login' ||
        pathname.startsWith('/login/') ||
        pathname === '/register' ||
        pathname.startsWith('/register/') ||
        pathname === '/auth' ||
        pathname.startsWith('/auth/');

      // Les pages boutique utilisent la couleur de la boutique publique.
      // Les pages privées utilisent la couleur de la boutique connectée.
      const color = isWhitePublicPage
        ? undefined
        : this.coverColor();

      if (color) {
        document.documentElement.style.setProperty('--cover-color', color);
      } else {
        document.documentElement.style.removeProperty('--cover-color');
      }

      // Mise à jour de la couleur du navigateur.
      this.themeService.setThemeColor(color);

      // Numéro de version pour ignorer les anciennes demandes.
      const revision = ++this.statusBarRevision;

      // Exécution séquentielle pour éviter les conflits.
      this.statusBarQueue = this.statusBarQueue
        .catch(error => {
          console.error(
            'Erreur précédente de la barre système :',
            error
          );
        })
        .then(async () => {

          // Ignorer une demande devenue obsolète.
          if (revision !== this.statusBarRevision) {
            return;
          }

          try {
            if (isWhitePublicPage) {
              await this.statusBarService.setPublicPageStatusBar();
            } else {
              await this.statusBarService.setTheme(
                color || '#526E78'
              );
            }
          } catch (error) {
            console.error(
              'Erreur de mise à jour de la barre système :',
              error
            );
          }
        });
    });

    // Hauteur du ticker : injectée comme variable CSS sur <html> pour que
    // sidebar, topbar et mobile-header décalent leur position top en conséquence.
    effect(() => {
      const root = document.documentElement;

      root.style.setProperty(
        '--statusbar-inset',
        'var(--safe-area-inset-top, env(safe-area-inset-top, 0px))'


      );

      // Sans ticker : le header commence sous la barre d'état.
      // Avec ticker : il commence après la barre d'état et le ticker.
      const tickerHeight = this.tickerVisible()
        ? 'calc(42px + var(--statusbar-inset))'
        : 'var(--statusbar-inset)';

      root.style.setProperty('--ticker-h', tickerHeight);
    });
  }

  onTickerContent(hasContent: boolean): void {
    this.tickerVisible.set(hasContent);
  }

  setBannerIndex(i: number): void {
    this.bannerIndex.set(i);
  }

  openBannerProduct(productId: string): void {
    this.cartService.requestOpenProduct(productId);
  }

  async ngOnInit(): Promise<void> {
    // Commandes d'acheteurs gardées sur l'appareil faute de réseau : renvoi au
    // démarrage puis à chaque retour de connexion.
    this.orderService.retryPending();
    window.addEventListener('online', this.onlineHandler);

    // Initialiser les push notifications si l'utilisateur est déjà connecté
    if (this.authService.isLoggedIn()) {
      this.pushService.init();
    }

    // Reload data when app becomes visible after being hidden
    this.visibilityHandler = () => {
      if (!document.hidden && this.authService.isLoggedIn()) {
        this.ordersService.reload();
        this.productService.reload();
        this.categoryService.reload();
      }
    };

    document.addEventListener('visibilitychange', this.visibilityHandler);
    if (!Capacitor.isNativePlatform()) {
      return;
    }

    void this.appUpdateService.checkForUpdate();

    this.backButtonListener = App.addListener(
      'backButton',
      ({ canGoBack }) => {

        if (canGoBack) {
          // Revenir à la page précédente
          window.history.back();
        } else {
          // Quitter uniquement si aucune page précédente n'existe
          App.exitApp();
        }

      }
    );

  }

  async ngAfterViewInit(): Promise<void> {
    const el = this.mobileHeaderEl?.nativeElement;
    if (!el || typeof ResizeObserver === 'undefined') return;
    this.headerResizeObserver = new ResizeObserver(entries => {
      const height = entries[0]?.contentRect.height;
      if (height) this.headerHeight.set(Math.ceil(height));
    });
    this.headerResizeObserver.observe(el);
  }

  async ngOnDestroy(): Promise<void> {
    if (this.visibilityHandler) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
    window.removeEventListener('online', this.onlineHandler);
    clearInterval(this.bannerTimer);
    this.headerResizeObserver?.disconnect();
    if (this.backButtonListener) {
      const listener = await this.backButtonListener;
      await listener.remove();
    }
  }

  selectPublicCategory(id: string | null): void {
    this.cartService.selectCategory(id);
    const slug = this.cartService.company()?.slug;
    if (slug && !this.router.url.startsWith('/shop')) {
      this.router.navigate(['/shop', slug]);
    }
  }

  openCart(): void {
    if (window.innerWidth > 768) {
      this.cartDrawer.open();
    } else {
      this.router.navigate(['/cart']);
    }
  }

  contactWhatsApp(): void {
    const company = this.cartService.company();
    if (!company) return;
    const msg = encodeURIComponent('Bonjour, je viens de votre boutique en ligne');
    const phone = (company.fullPhone ?? company.phone);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  }

  isUrl(value?: string): boolean {
    return !!value && (value.startsWith('http') || value.startsWith('data:'));
  }
  onImgError(event: Event): void {
    const el = event.target as HTMLImageElement;
    el.style.display = 'none';
    const parent = el.parentElement;
    if (parent) {
      const span = document.createElement('span');
      span.className = 'product-emoji';
      span.textContent = '🛍️';
      parent.appendChild(span);
    }
  }
}
