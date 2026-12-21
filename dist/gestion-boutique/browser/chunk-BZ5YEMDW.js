import {
  BehaviorSubject,
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/core/services/cart.service.ts
var CartService = class _CartService {
  constructor() {
    this.COMPANY_KEY = "shop_company_ref";
    this.CART_KEY = "shop_cart_items";
    this._items = new BehaviorSubject(this._restoreItems());
    this.items$ = this._items.asObservable();
    this._company = signal(
      this._restoreCompany(),
      ...ngDevMode ? [{ debugName: "_company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.company = this._company.asReadonly();
    this.CATEGORIES_KEY = "shop_categories";
    this._categories = signal(
      this._restoreCategories(),
      ...ngDevMode ? [{ debugName: "_categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categories = this._categories.asReadonly();
    this._selectedCategoryId = signal(
      null,
      ...ngDevMode ? [{ debugName: "_selectedCategoryId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedCategoryId = this._selectedCategoryId.asReadonly();
    this.PREVIEW_KEY = "shop_preview_products";
    this._previewProducts = signal(
      this._restorePreviewProducts(),
      ...ngDevMode ? [{ debugName: "_previewProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.previewProducts = this._previewProducts.asReadonly();
    this._openProductRequest = signal(
      null,
      ...ngDevMode ? [{ debugName: "_openProductRequest" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.openProductRequest = this._openProductRequest.asReadonly();
    this._items.subscribe((items) => {
      try {
        localStorage.setItem(this.CART_KEY, JSON.stringify(items));
      } catch (e) {
      }
    });
  }
  _restoreItems() {
    try {
      const raw = localStorage.getItem(this.CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  _restoreCompany() {
    try {
      const raw = localStorage.getItem(this.COMPANY_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }
  setCompany(info) {
    const current = this._company();
    if (current && current.slug !== info.slug) {
      this._items.next([]);
      this._categories.set([]);
      try {
        localStorage.removeItem(this.CATEGORIES_KEY);
      } catch (e) {
      }
      this._clearPreviewProducts();
    }
    this._company.set(info);
    try {
      localStorage.setItem(this.COMPANY_KEY, JSON.stringify(info));
    } catch (e) {
    }
  }
  /**
   * À appeler avant de charger une boutique différente : efface immédiatement
   * les traces de la précédente (nom, logo, catégories, aperçu produits) pour
   * éviter d'afficher son contenu pendant le chargement de la nouvelle.
   * `newSlug` permet de décider ici si le panier doit être vidé — une fois
   * `_company` mis à null plus bas, `setCompany()` ne peut plus faire cette
   * comparaison lui-même.
   */
  clearShopContext(newSlug) {
    const current = this._company();
    if (current && current.slug !== newSlug) {
      this._items.next([]);
    }
    this._company.set(null);
    try {
      localStorage.removeItem(this.COMPANY_KEY);
    } catch (e) {
    }
    this._categories.set([]);
    try {
      localStorage.removeItem(this.CATEGORIES_KEY);
    } catch (e) {
    }
    this._clearPreviewProducts();
  }
  _restoreCategories() {
    try {
      const raw = localStorage.getItem(this.CATEGORIES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  setCategories(cats) {
    this._categories.set(cats);
    try {
      localStorage.setItem(this.CATEGORIES_KEY, JSON.stringify(cats));
    } catch (e) {
    }
  }
  selectCategory(id) {
    this._selectedCategoryId.set(id);
  }
  _restorePreviewProducts() {
    try {
      const raw = localStorage.getItem(this.PREVIEW_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }
  setPreviewProducts(products) {
    this._previewProducts.set(products);
    try {
      localStorage.setItem(this.PREVIEW_KEY, JSON.stringify(products));
    } catch (e) {
    }
  }
  _clearPreviewProducts() {
    this._previewProducts.set([]);
    try {
      localStorage.removeItem(this.PREVIEW_KEY);
    } catch (e) {
    }
  }
  requestOpenProduct(productId) {
    this._openProductRequest.set(productId);
  }
  clearOpenProductRequest() {
    this._openProductRequest.set(null);
  }
  getItems() {
    return this._items.getValue();
  }
  getTotal() {
    return this._items.getValue().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
  addProduct(product) {
    const current = this._items.getValue();
    const existing = current.find((i) => i.product.id === product.id);
    if (existing) {
      this._items.next(current.map((i) => i.product.id === product.id ? __spreadProps(__spreadValues({}, i), { quantity: i.quantity + 1 }) : i));
    } else {
      this._items.next([...current, { product, quantity: 1 }]);
    }
  }
  removeProduct(productId) {
    this._items.next(this._items.getValue().filter((i) => i.product.id !== productId));
  }
  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeProduct(productId);
      return;
    }
    this._items.next(this._items.getValue().map((i) => i.product.id === productId ? __spreadProps(__spreadValues({}, i), { quantity }) : i));
  }
  clearCart() {
    this._items.next([]);
  }
  isInCart(productId) {
    return this._items.getValue().some((i) => i.product.id === productId);
  }
  getItemQuantity(productId) {
    return this._items.getValue().find((i) => i.product.id === productId)?.quantity ?? 0;
  }
  formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  static {
    this.\u0275fac = function CartService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CartService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartService, factory: _CartService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  CartService
};
//# debugId=a9f3e862-feff-5d20-bd1c-99ef0c0854ab
//# sourceMappingURL=chunk-BZ5YEMDW.js.map
