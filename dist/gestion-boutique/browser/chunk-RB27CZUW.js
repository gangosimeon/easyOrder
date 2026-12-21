import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  Injectable,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/upload.service.ts
var UploadService = class _UploadService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiUrl = environment.apiUrl;
  }
  upload(file) {
    const formData = new FormData();
    formData.append("file", file);
    return this.http.post(`${this.apiUrl}/upload`, formData).pipe(map((r) => r.url));
  }
  static {
    this.\u0275fac = function UploadService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UploadService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UploadService, factory: _UploadService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UploadService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  UploadService
};
//# debugId=9d86d2d6-afc0-5ee3-97a3-c4c2fd9770dc
//# sourceMappingURL=chunk-RB27CZUW.js.map
