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

// src/app/core/services/admin.service.ts
var AdminService = class _AdminService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  getShops(params = {}) {
    let p = new HttpParams();
    if (params.search)
      p = p.set("search", params.search);
    if (params.page != null)
      p = p.set("page", String(params.page + 1));
    if (params.limit)
      p = p.set("limit", String(params.limit));
    if (params.sortField)
      p = p.set("sortField", params.sortField);
    if (params.sortDir)
      p = p.set("sortDir", params.sortDir);
    if (params.status)
      p = p.set("status", params.status);
    if (params.dateFrom)
      p = p.set("dateFrom", params.dateFrom);
    if (params.dateTo)
      p = p.set("dateTo", params.dateTo);
    return this.http.get(`${this.apiUrl}/admin/shops`, { params: p });
  }
  getStats() {
    return this.http.get(`${this.apiUrl}/admin/stats`);
  }
  getShopById(id) {
    return this.http.get(`${this.apiUrl}/admin/shops/${id}`);
  }
  getShopStats(id) {
    return this.http.get(`${this.apiUrl}/admin/shops/${id}/stats`);
  }
  getAggregateShopStats() {
    return this.http.get(`${this.apiUrl}/admin/shops/stats`);
  }
  toggleShopVisibility(shopId, isActive) {
    return this.http.patch(`${this.apiUrl}/admin/shops/${shopId}/toggle-visibility`, { isActive });
  }
  toggleShopBan(shopId, banned) {
    return this.http.patch(`${this.apiUrl}/admin/shops/${shopId}/toggle-ban`, { banned });
  }
  toggleGeststockAccess(shopId, geststockEnabled) {
    return this.http.patch(`${this.apiUrl}/admin/shops/${shopId}/toggle-geststock`, { geststockEnabled });
  }
  static {
    this.\u0275fac = function AdminService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminService, factory: _AdminService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AdminService
};
//# debugId=380f9ab2-8239-5892-8cd3-5cf41cda7f42
//# sourceMappingURL=chunk-7FMAV54T.js.map
