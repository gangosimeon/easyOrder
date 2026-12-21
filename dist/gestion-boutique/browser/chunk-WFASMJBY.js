import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-MUVCXURX.js";
import {
  Injectable,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/core/services/public-shop.service.ts
var PublicShopService = class _PublicShopService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  getShop(slug, productPage = 1, productLimit = 20) {
    let p = new HttpParams();
    if (productPage > 1)
      p = p.set("productPage", String(productPage));
    if (productLimit !== 20)
      p = p.set("productLimit", String(productLimit));
    return this.http.get(`${this.apiUrl}/public/shop/${slug}`, { params: p }).pipe(map((data) => __spreadProps(__spreadValues({}, data), {
      products: data.products.map((pr) => __spreadProps(__spreadValues({}, pr), { createdAt: new Date(pr.createdAt) })),
      announcements: data.announcements.map((a) => __spreadProps(__spreadValues({}, a), {
        createdAt: new Date(a.createdAt),
        dateDebut: new Date(a.dateDebut),
        dateFin: a.dateFin ? new Date(a.dateFin) : void 0
      }))
    })));
  }
  /** Un produit précis (lien partagé `?p=`), même s'il n'est pas dans la page déjà chargée. */
  getProduct(slug, productId) {
    return this.http.get(`${this.apiUrl}/public/shop/${slug}/products/${encodeURIComponent(productId)}`).pipe(map((pr) => __spreadProps(__spreadValues({}, pr), { createdAt: new Date(pr.createdAt) })));
  }
  getShopsList(params = {}) {
    let p = new HttpParams();
    if (params.search)
      p = p.set("search", params.search);
    if (params.category)
      p = p.set("category", params.category);
    if (params.limit)
      p = p.set("limit", String(params.limit));
    if (params.page && params.page > 1)
      p = p.set("page", String(params.page));
    if (params.countryCode)
      p = p.set("countryCode", params.countryCode);
    return this.http.get(`${this.apiUrl}/public/shops`, { params: p });
  }
  getPublicCategories() {
    return this.http.get(`${this.apiUrl}/public/categories`);
  }
  invalidateCategoriesCache() {
  }
  static {
    this.\u0275fac = function PublicShopService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PublicShopService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PublicShopService, factory: _PublicShopService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PublicShopService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  PublicShopService
};
//# debugId=1503949a-37a0-5037-af3a-11041aae3694
//# sourceMappingURL=chunk-WFASMJBY.js.map
