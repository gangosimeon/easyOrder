import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  Injectable,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/core/services/product.service.ts
function parseProduct(p) {
  return __spreadProps(__spreadValues({}, p), { createdAt: new Date(p.createdAt) });
}
var ProductService = class _ProductService {
  constructor() {
    this.http = inject(HttpClient);
    this.auth = inject(AuthService);
    this._products = signal(
      [],
      ...ngDevMode ? [{ debugName: "_products" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.apiUrl = environment.apiUrl;
    this.products = this._products.asReadonly();
    this.loading = this._loading.asReadonly();
    this.countByCategory = computed(
      () => {
        const map = /* @__PURE__ */ new Map();
        for (const p of this._products()) {
          map.set(p.categoryId, (map.get(p.categoryId) ?? 0) + 1);
        }
        return map;
      },
      ...ngDevMode ? [{ debugName: "countByCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      if (this.auth.isLoggedIn()) {
        this.loadAll();
      } else {
        this._products.set([]);
      }
    });
  }
  loadAll() {
    this._loading.set(true);
    this.http.get(`${this.apiUrl}/products`).subscribe({
      next: (prods) => {
        this._products.set(prods.map(parseProduct));
        this._loading.set(false);
      },
      error: () => {
        this._products.set([]);
        this._loading.set(false);
      }
    });
  }
  reload() {
    if (this.auth.isLoggedIn()) {
      this.loadAll();
    }
  }
  getByCategory(categoryId) {
    return this._products().filter((p) => p.categoryId === categoryId);
  }
  countForCategory(categoryId) {
    return this.countByCategory().get(categoryId) ?? 0;
  }
  add(data) {
    return this.http.post(`${this.apiUrl}/products`, data).pipe(tap((prod) => this._products.update((list) => [...list, parseProduct(prod)])));
  }
  update(id, changes) {
    return this.http.put(`${this.apiUrl}/products/${id}`, changes).pipe(tap((prod) => this._products.update((list) => list.map((p) => p.id === id ? parseProduct(prod) : p))));
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/products/${id}`).pipe(tap(() => this._products.update((list) => list.filter((p) => p.id !== id))));
  }
  deleteByCategory(categoryId) {
    this._products.update((list) => list.filter((p) => p.categoryId !== categoryId));
  }
  formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  static {
    this.\u0275fac = function ProductService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProductService, factory: _ProductService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/core/services/category.service.ts
function parseCategory(c) {
  return __spreadProps(__spreadValues({}, c), { createdAt: new Date(c.createdAt) });
}
var CategoryService = class _CategoryService {
  constructor() {
    this.http = inject(HttpClient);
    this.auth = inject(AuthService);
    this._categories = signal(
      [],
      ...ngDevMode ? [{ debugName: "_categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.apiUrl = environment.apiUrl;
    this.categories = this._categories.asReadonly();
    this.loading = this._loading.asReadonly();
    this.count = computed(
      () => this._categories().length,
      ...ngDevMode ? [{ debugName: "count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      if (this.auth.isLoggedIn()) {
        this.loadAll();
      } else {
        this._categories.set([]);
      }
    });
  }
  loadAll() {
    this._loading.set(true);
    this.http.get(`${this.apiUrl}/categories`).subscribe({
      next: (cats) => {
        this._categories.set(cats.map(parseCategory));
        this._loading.set(false);
      },
      error: () => {
        this._categories.set([]);
        this._loading.set(false);
      }
    });
  }
  reload() {
    if (this.auth.isLoggedIn()) {
      this.loadAll();
    }
  }
  getById(id) {
    return this._categories().find((c) => c.id === id);
  }
  add(data) {
    return this.http.post(`${this.apiUrl}/categories`, data).pipe(tap((cat) => this._categories.update((list) => [...list, parseCategory(cat)])));
  }
  update(id, changes) {
    return this.http.put(`${this.apiUrl}/categories/${id}`, changes).pipe(tap((cat) => this._categories.update((list) => list.map((c) => c.id === id ? parseCategory(cat) : c))));
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/categories/${id}`).pipe(tap(() => this._categories.update((list) => list.filter((c) => c.id !== id))));
  }
  /**
   * Vérification côté client (UX rapide) : le backend reste la seule
   * source de vérité — voir POST/PUT /api/categories, contrainte d'unicité
   * {shopId, normalizedName}.
   */
  isNameTaken(name, excludeId) {
    const normalized = name.trim().toLowerCase();
    if (!normalized)
      return false;
    return this._categories().some((c) => c.id !== excludeId && c.name.trim().toLowerCase() === normalized);
  }
  static {
    this.\u0275fac = function CategoryService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CategoryService, factory: _CategoryService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  ProductService,
  CategoryService
};
//# debugId=434b0af8-3e0c-59d6-ab09-7f6e245d025d
//# sourceMappingURL=chunk-RZMEMERV.js.map
