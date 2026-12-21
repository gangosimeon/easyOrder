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

// src/app/core/services/admin-announcement.service.ts
var AdminAnnouncementService = class _AdminAnnouncementService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  list(page = 1, limit = 20) {
    const params = new HttpParams().set("page", String(page)).set("limit", String(limit));
    return this.http.get(`${this.apiUrl}/admin/announcements`, { params });
  }
  create(data) {
    return this.http.post(`${this.apiUrl}/admin/announcements`, data);
  }
  update(id, data) {
    return this.http.put(`${this.apiUrl}/admin/announcements/${id}`, data);
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/admin/announcements/${id}`);
  }
  toggle(id) {
    return this.http.patch(`${this.apiUrl}/admin/announcements/${id}/toggle`, {});
  }
  getActiveForShop() {
    return this.http.get(`${this.apiUrl}/shop/announcements`);
  }
  /** Annonces globales (targetShops vide) — pas d'authentification requise */
  getActiveGlobal() {
    return this.http.get(`${this.apiUrl}/announcements/active`);
  }
  static {
    this.\u0275fac = function AdminAnnouncementService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminAnnouncementService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AdminAnnouncementService, factory: _AdminAnnouncementService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminAnnouncementService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AdminAnnouncementService
};
//# debugId=6c61f9be-1aec-5b1d-b787-445ba5601a56
//# sourceMappingURL=chunk-5G7IYWBO.js.map
