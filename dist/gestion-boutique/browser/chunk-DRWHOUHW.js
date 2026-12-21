import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  DOCUMENT,
  Injectable,
  InjectionToken,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/geststock-link.service.ts
var GeststockLinkService = class _GeststockLinkService {
  constructor() {
    this.http = inject(HttpClient);
    this.base = `${environment.apiUrl}/integrations/geststock`;
  }
  getLink() {
    return this.http.get(`${this.base}/link`);
  }
  start() {
    return this.http.post(`${this.base}/start`, {});
  }
  complete(body) {
    return this.http.post(`${this.base}/complete`, body);
  }
  revoke(reason) {
    return this.http.post(`${this.base}/revoke`, reason === void 0 ? {} : { reason });
  }
  static {
    this.\u0275fac = function GeststockLinkService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockLinkService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GeststockLinkService, factory: _GeststockLinkService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockLinkService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var BROWSER_NAVIGATE = new InjectionToken("BROWSER_NAVIGATE", {
  providedIn: "root",
  factory: () => {
    const document = inject(DOCUMENT);
    return (url) => document.location.assign(url);
  }
});

export {
  GeststockLinkService,
  BROWSER_NAVIGATE
};
//# debugId=98fcbf9a-db1f-53e0-8600-547b6ba6c52d
//# sourceMappingURL=chunk-DRWHOUHW.js.map
