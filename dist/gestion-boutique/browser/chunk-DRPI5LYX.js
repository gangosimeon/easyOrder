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
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/geststock-sync.service.ts
var GeststockSyncService = class _GeststockSyncService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = `${environment.apiUrl}/integrations/geststock`;
    this.productsBase = `${environment.apiUrl}/products`;
  }
  /** Catégories non encore rapprochées des deux côtés. */
  getUnmatched() {
    return this.http.get(`${this.base}/unmatched`);
  }
  /** Fusionne une catégorie locale dans une catégorie GestStock. */
  matchCategory(geststockCategoryId, localCategoryId) {
    return this.http.post(`${this.base}/match-category`, { geststockCategoryId, localCategoryId });
  }
  /** Produits dont le prix GestStock diffère du prix de vente en boutique. */
  getPriceSuggestions() {
    return this.http.get(`${this.productsBase}/price-suggestions`);
  }
  /** Applique le prix de référence GestStock comme prix de vente (produit sans liaison active). */
  acceptExternalPrice(productId) {
    return this.http.post(`${this.productsBase}/${productId}/accept-external-price`, {});
  }
  /**
   * Propose un prix à GestStock (lot 3, G22 ; D2) ; vendable seulement une fois validé dans GestStock. La clé
   * d'idempotence est à garder pour un nouvel essai de la même proposition.
   */
  proposePrice(productId, price, idempotencyKey) {
    return this.http.post(`${this.base}/products/${productId}/price`, { price }, {
      headers: { "Idempotency-Key": idempotencyKey }
    });
  }
  /** Produits GestStock dont le nom ou la référence contient `q` (2 à 100 caractères). */
  searchProductsToMatch(q) {
    return this.http.get(`${this.base}/products/search`, { params: new HttpParams().set("q", q) });
  }
  /** Associe un produit de la boutique au produit GestStock trouvé par la recherche `q`. */
  matchProduct(productId, geststockProductId, q) {
    return this.http.post(`${this.base}/products/${productId}/match`, { geststockProductId, q });
  }
  /** Rend indépendant un produit associé par rapprochement. */
  detachProduct(productId) {
    return this.http.delete(`${this.base}/products/${productId}/match`);
  }
  /** Retire la proposition de prix encore en attente. */
  withdrawPriceProposal(productId) {
    return this.http.delete(`${this.base}/products/${productId}/price`);
  }
  static {
    this.\u0275fac = function GeststockSyncService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockSyncService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GeststockSyncService, factory: _GeststockSyncService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockSyncService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  GeststockSyncService
};
//# debugId=1a829214-de65-5e5c-b96a-0f1fad05daeb
//# sourceMappingURL=chunk-DRPI5LYX.js.map
