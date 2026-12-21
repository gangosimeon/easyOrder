import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { PreviewProduct } from './public-shop.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CompanyRef {
  name: string;
  phone: string;
  fullPhone?: string;
  countryCode?: string;   // indicatif du pays de la boutique (ex. '226')
  slug: string;
  coverColor: string;
  description?: string;
  address?: string;
  logo?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly COMPANY_KEY = 'shop_company_ref';
  private readonly CART_KEY    = 'shop_cart_items';

  private _items = new BehaviorSubject<CartItem[]>(this._restoreItems());
  readonly items$ = this._items.asObservable();

  constructor() {
    this._items.subscribe(items => {
      try { localStorage.setItem(this.CART_KEY, JSON.stringify(items)); } catch { /* ignore */ }
    });
  }

  private _restoreItems(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private _company = signal<CompanyRef | null>(this._restoreCompany());
  readonly company = this._company.asReadonly();

  private _restoreCompany(): CompanyRef | null {
    try {
      const raw = localStorage.getItem(this.COMPANY_KEY);
      return raw ? (JSON.parse(raw) as CompanyRef) : null;
    } catch {
      return null;
    }
  }

  setCompany(info: CompanyRef): void {
    const current = this._company();
    // Boutique différente → le panier et les catégories affichées n'appartiennent plus à cette boutique
    if (current && current.slug !== info.slug) {
      this._items.next([]);
      this._categories.set([]);
      try { localStorage.removeItem(this.CATEGORIES_KEY); } catch { /* ignore */ }
      this._clearPreviewProducts();
    }
    this._company.set(info);
    try { localStorage.setItem(this.COMPANY_KEY, JSON.stringify(info)); } catch { /* ignore */ }
  }

  /**
   * À appeler avant de charger une boutique différente : efface immédiatement
   * les traces de la précédente (nom, logo, catégories, aperçu produits) pour
   * éviter d'afficher son contenu pendant le chargement de la nouvelle.
   * `newSlug` permet de décider ici si le panier doit être vidé — une fois
   * `_company` mis à null plus bas, `setCompany()` ne peut plus faire cette
   * comparaison lui-même.
   */
  clearShopContext(newSlug?: string): void {
    const current = this._company();
    if (current && current.slug !== newSlug) {
      this._items.next([]);
    }
    this._company.set(null);
    try { localStorage.removeItem(this.COMPANY_KEY); } catch { /* ignore */ }
    this._categories.set([]);
    try { localStorage.removeItem(this.CATEGORIES_KEY); } catch { /* ignore */ }
    this._clearPreviewProducts();
  }

  private readonly CATEGORIES_KEY = 'shop_categories';

  private _categories = signal<Category[]>(this._restoreCategories());
  readonly categories = this._categories.asReadonly();

  private _restoreCategories(): Category[] {
    try {
      const raw = localStorage.getItem(this.CATEGORIES_KEY);
      return raw ? (JSON.parse(raw) as Category[]) : [];
    } catch {
      return [];
    }
  }

  private _selectedCategoryId = signal<string | null>(null);
  readonly selectedCategoryId = this._selectedCategoryId.asReadonly();

  setCategories(cats: Category[]): void {
    this._categories.set(cats);
    try { localStorage.setItem(this.CATEGORIES_KEY, JSON.stringify(cats)); } catch { /* ignore */ }
  }

  selectCategory(id: string | null): void {
    this._selectedCategoryId.set(id);
  }

  private readonly PREVIEW_KEY = 'shop_preview_products';

  /** Aperçu produits (bandeau mobile du panier) : conservé pour survivre à un rafraîchissement de /cart. */
  private _previewProducts = signal<PreviewProduct[]>(this._restorePreviewProducts());
  readonly previewProducts = this._previewProducts.asReadonly();

  private _restorePreviewProducts(): PreviewProduct[] {
    try {
      const raw = localStorage.getItem(this.PREVIEW_KEY);
      const list = raw ? (JSON.parse(raw) as PreviewProduct[]) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  setPreviewProducts(products: PreviewProduct[]): void {
    this._previewProducts.set(products);
    try { localStorage.setItem(this.PREVIEW_KEY, JSON.stringify(products)); } catch { /* ignore */ }
  }

  private _clearPreviewProducts(): void {
    this._previewProducts.set([]);
    try { localStorage.removeItem(this.PREVIEW_KEY); } catch { /* ignore */ }
  }

  private _openProductRequest = signal<string | null>(null);
  readonly openProductRequest = this._openProductRequest.asReadonly();

  requestOpenProduct(productId: string): void {
    this._openProductRequest.set(productId);
  }

  clearOpenProductRequest(): void {
    this._openProductRequest.set(null);
  }

  getItems(): CartItem[] {
    return this._items.getValue();
  }

  getTotal(): number {
    return this._items.getValue().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  addProduct(product: Product): void {
    const current = this._items.getValue();
    const existing = current.find(i => i.product.id === product.id);
    if (existing) {
      this._items.next(
        current.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      this._items.next([...current, { product, quantity: 1 }]);
    }
  }

  removeProduct(productId: string): void {
    this._items.next(this._items.getValue().filter(i => i.product.id !== productId));
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeProduct(productId);
      return;
    }
    this._items.next(
      this._items.getValue().map(i =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  }

  clearCart(): void {
    this._items.next([]);
  }

  isInCart(productId: string): boolean {
    return this._items.getValue().some(i => i.product.id === productId);
  }

  getItemQuantity(productId: string): number {
    return this._items.getValue().find(i => i.product.id === productId)?.quantity ?? 0;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  }
}
