import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/cart-drawer.service.ts
var CartDrawerService = class _CartDrawerService {
  constructor() {
    this.isOpen = signal(
      false,
      ...ngDevMode ? [{ debugName: "isOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  open() {
    this.isOpen.set(true);
    document.body.style.overflow = "hidden";
  }
  close() {
    this.isOpen.set(false);
    document.body.style.overflow = "";
  }
  toggle() {
    this.isOpen() ? this.close() : this.open();
  }
  static {
    this.\u0275fac = function CartDrawerService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CartDrawerService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartDrawerService, factory: _CartDrawerService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartDrawerService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  CartDrawerService
};
//# debugId=5eb99ad1-8400-5331-b81d-1c3d51470259
//# sourceMappingURL=chunk-AB3M6PCF.js.map
