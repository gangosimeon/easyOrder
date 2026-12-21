import {
  hasRealPromotion
} from "./chunk-NUWHHGQU.js";
import {
  cloudinaryThumb
} from "./chunk-AEACJT2T.js";
import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  Input,
  Output,
  catchError,
  computed,
  inject,
  input,
  map,
  of,
  output,
  retry,
  setClassMetadata,
  signal,
  tap,
  throwError,
  timer,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/order.mapper.ts
function validateOrderItem(item) {
  if (!item.productId?.trim())
    return { field: "productId", message: "productId requis" };
  if (typeof item.price !== "number" || item.price < 0)
    return { field: "price", message: "price doit \xEAtre \u2265 0" };
  if (typeof item.quantity !== "number" || item.quantity < 1)
    return { field: "quantity", message: "quantity doit \xEAtre \u2265 1" };
  return null;
}
function validateCreateOrderInput(input2) {
  const errors = [];
  if (input2.customerPhone?.trim()) {
    if (input2.customerPhone.trim().replace(/\D/g, "").length < 8) {
      errors.push({ field: "customerPhone", message: "Num\xE9ro invalide (min 8 chiffres)" });
    }
  }
  if (input2.deliveryMode === "delivery" && (input2.deliveryAddress?.trim().length ?? 0) < 3) {
    errors.push({ field: "deliveryAddress", message: "Indiquez votre quartier ou un point de rep\xE8re" });
  }
  if (!Array.isArray(input2.items) || input2.items.length === 0) {
    errors.push({ field: "items", message: "Au moins un article requis" });
  } else {
    input2.items.forEach((item, idx) => {
      const err = validateOrderItem(item);
      if (err)
        errors.push({ field: `items[${idx}].${err.field}`, message: err.message });
    });
  }
  if (typeof input2.total !== "number" || input2.total < 0) {
    errors.push({ field: "total", message: "Total doit \xEAtre \u2265 0" });
  }
  return errors;
}
function mapCartItemToOrderItem(cartItem) {
  const { product, quantity } = cartItem;
  return {
    productId: product.id ?? "",
    productName: product.name ?? "Produit sans nom",
    price: typeof product.price === "number" ? product.price : 0,
    quantity: typeof quantity === "number" && quantity >= 1 ? quantity : 1,
    image: product.image ?? "",
    unit: product.unit ?? "pi\xE8ce"
  };
}
function mapCartToCreateOrderInput(cartItems, options) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return { success: false, errors: [{ field: "items", message: "Panier vide" }] };
  }
  const items = cartItems.map(mapCartItemToOrderItem);
  const total = items.reduce((sum, item) => {
    const lineTotal = item.price * item.quantity;
    return sum + (Number.isFinite(lineTotal) ? lineTotal : 0);
  }, 0);
  const payload = {
    customerName: options.customerName?.trim(),
    customerPhone: options.customerPhone?.trim().replace(/[\s\-]/g, ""),
    items,
    total,
    note: options.note?.trim() || void 0,
    whatsappSent: options.whatsappSent,
    deliveryMode: options.deliveryMode,
    deliveryAddress: options.deliveryMode === "delivery" ? options.deliveryAddress?.trim() : void 0,
    website: options.website ?? ""
  };
  const errors = validateCreateOrderInput(payload);
  if (errors.length > 0) {
    return { success: false, errors };
  }
  return { success: true, payload };
}

// src/app/core/services/order.service.ts
var PENDING_KEY = "burkina_shop_pending_orders";
var OrderService = class _OrderService {
  constructor() {
    this.http = inject(HttpClient);
    this.submitting = signal(
      false,
      ...ngDevMode ? [{ debugName: "submitting" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitError = signal(
      null,
      ...ngDevMode ? [{ debugName: "submitError" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  // ── Flux principal ──────────────────────────────────────────────────────
  /**
   * Enregistre la commande puis ouvre WhatsApp avec un récapitulatif complet.
   *
   * Doit être appelé directement depuis le gestionnaire de clic : l'onglet
   * WhatsApp est ouvert *avant* l'appel réseau, sinon les navigateurs mobiles
   * le bloquent comme popup (ouverture hors geste utilisateur).
   */
  checkout(items, company, form) {
    const mapped = mapCartToCreateOrderInput(items, {
      customerName: form.customerName,
      customerPhone: form.customerPhone,
      note: form.note,
      deliveryMode: form.deliveryMode,
      deliveryAddress: form.deliveryAddress,
      website: form.website,
      whatsappSent: true
    });
    if (!mapped.success) {
      const message = mapped.errors?.map((e) => e.message).join(" \xB7 ") ?? "Donn\xE9es invalides";
      this.submitError.set(message);
      return of({ status: "rejected", message });
    }
    const payload = mapped.payload;
    const waWindow = window.open("", "_blank");
    this.submitting.set(true);
    this.submitError.set(null);
    return this.postOrder(company.slug, payload).pipe(map((order) => ({ status: "saved", reference: this.reference(order.id) })), catchError((err) => {
      if (this.isNetworkError(err)) {
        this.savePending(company.slug, payload);
        return of({ status: "queued" });
      }
      return of({ status: "rejected", message: this.errorMessage(err) });
    }), tap((outcome) => {
      this.submitting.set(false);
      if (outcome.status === "rejected") {
        this.submitError.set(outcome.message);
        waWindow?.close();
        return;
      }
      const url = this.buildWhatsAppUrl(company, items, payload, outcome.status === "saved" ? outcome.reference : void 0);
      if (waWindow) {
        waWindow.location.href = url;
      } else {
        window.location.href = url;
      }
    }));
  }
  /** Référence courte affichée au client et au commerçant (même format que la liste des commandes). */
  reference(orderId) {
    return `#${orderId.slice(-6)}`;
  }
  /**
   * Message WhatsApp envoyé au commerçant : tout ce qu'il faut pour traiter la
   * commande sans ouvrir l'application (référence, articles, client, note).
   */
  buildWhatsAppUrl(company, items, payload, reference) {
    const lines = items.map((i) => `\u2022 *${i.product.name}* \xD7${i.quantity} \u2014 ${this.fmt(i.product.price * i.quantity)}`).join("\n");
    const header = reference ? `\u{1F6D2} *Commande ${reference} \u2014 ${company.name}*` : `\u{1F6D2} *Commande \u2014 ${company.name}*`;
    const msg = `${header}
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
${lines}
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F4B0} *Total : ${this.fmt(payload.total)}*

\u{1F464} ${payload.customerName}
\u{1F4DE} +${payload.customerPhone}
` + (payload.deliveryMode === "delivery" ? `\u{1F6F5} Livraison : ${payload.deliveryAddress}
` : "") + (payload.deliveryMode === "pickup" ? `\u{1F3EA} Retrait en boutique
` : "") + (payload.note ? `\u{1F4DD} ${payload.note}
` : "") + `
Merci de confirmer ma commande \u{1F64F}`;
    const phoneNumber = (company.fullPhone ?? company.phone).replace(/\D/g, "");
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;
  }
  /**
   * Renvoie les commandes gardées sur l'appareil faute de réseau.
   * Appelé au démarrage de l'application et au retour de la connexion.
   * Une commande refusée par le serveur (4xx) est abandonnée : la renvoyer
   * indéfiniment ne la ferait pas accepter.
   */
  retryPending() {
    for (const p of this.getPending()) {
      this.http.post(`${environment.apiUrl}/orders?shopSlug=${encodeURIComponent(p.shopSlug)}`, p.payload).subscribe({
        next: () => this.removePending(p),
        error: (err) => {
          if (!this.isNetworkError(err))
            this.removePending(p);
        }
      });
    }
  }
  getPending() {
    try {
      return JSON.parse(localStorage.getItem(PENDING_KEY) ?? "[]");
    } catch (e) {
      return [];
    }
  }
  fmt(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  // ── Privé ────────────────────────────────────────────────────────────────
  /** POST avec nouvelles tentatives sur erreur réseau ou serveur uniquement. */
  postOrder(shopSlug, payload) {
    return this.http.post(`${environment.apiUrl}/orders?shopSlug=${encodeURIComponent(shopSlug)}`, payload).pipe(retry({
      count: 2,
      delay: (err) => this.isNetworkError(err) ? timer(1500) : throwError(() => err)
    }));
  }
  /** Réseau coupé (status 0) ou serveur en panne : la commande vaut d'être renvoyée plus tard. */
  isNetworkError(err) {
    return err.status === 0 || err.status >= 500;
  }
  errorMessage(err) {
    if (err.status === 429)
      return "Trop de commandes en peu de temps. R\xE9essayez dans quelques minutes.";
    if (err.status === 404)
      return "Cette boutique n'est plus disponible.";
    const details = err.error?.details;
    const firstDetail = details ? Object.values(details).flat()[0] : void 0;
    return firstDetail ?? err.error?.message ?? "Commande refus\xE9e. V\xE9rifiez vos informations.";
  }
  savePending(shopSlug, payload) {
    const list = [
      ...this.getPending(),
      { shopSlug, payload, savedAt: (/* @__PURE__ */ new Date()).toISOString() }
    ];
    localStorage.setItem(PENDING_KEY, JSON.stringify(list));
  }
  removePending(order) {
    const filtered = this.getPending().filter((p) => p.savedAt !== order.savedAt || p.shopSlug !== order.shopSlug);
    localStorage.setItem(PENDING_KEY, JSON.stringify(filtered));
  }
  static {
    this.\u0275fac = function OrderService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrderService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OrderService, factory: _OrderService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/shared/cart-line/cart-line.component.ts
function CartLineComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 16);
    \u0275\u0275listener("error", function CartLineComponent_Conditional_2_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.imageFailed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.imageSrc())("alt", ctx_r1.product().name);
  }
}
function CartLineComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.emoji());
  }
}
function CartLineComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 4);
    \u0275\u0275text(1, "image");
    \u0275\u0275elementEnd();
  }
}
function CartLineComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" / ", ctx_r1.product().unit);
  }
}
function CartLineComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "s", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.product().originalPrice));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", ctx_r1.product().promotion, "%");
  }
}
function isImageUrl(value) {
  return !!value && (value.startsWith("http") || value.startsWith("data:"));
}
var CartLineComponent = class _CartLineComponent {
  constructor() {
    this.item = input.required(
      ...ngDevMode ? [{ debugName: "item" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.increment = output();
    this.decrement = output();
    this.removed = output();
    this.imageFailed = signal(
      false,
      ...ngDevMode ? [{ debugName: "imageFailed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.product = computed(
      () => this.item().product,
      ...ngDevMode ? [{ debugName: "product" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasImage = computed(
      () => isImageUrl(this.product().image) && !this.imageFailed(),
      ...ngDevMode ? [{ debugName: "hasImage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.imageSrc = computed(
      () => cloudinaryThumb(this.product().image, 160, 160),
      ...ngDevMode ? [{ debugName: "imageSrc" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.emoji = computed(
      () => {
        const img = this.product().image;
        return img && !isImageUrl(img) ? img : "";
      },
      ...ngDevMode ? [{ debugName: "emoji" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.promo = computed(
      () => hasRealPromotion(this.product()),
      ...ngDevMode ? [{ debugName: "promo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.subtotal = computed(
      () => this.product().price * this.item().quantity,
      ...ngDevMode ? [{ debugName: "subtotal" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  static {
    this.\u0275fac = function CartLineComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CartLineComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartLineComponent, selectors: [["app-cart-line"]], inputs: { item: [1, "item"] }, outputs: { increment: "increment", decrement: "decrement", removed: "removed" }, decls: 28, vars: 11, consts: [[1, "cl"], [1, "cl-thumb"], ["loading", "lazy", 3, "src", "alt"], ["aria-hidden", "true", 1, "cl-emoji"], ["aria-hidden", "true", 1, "cl-placeholder"], [1, "cl-main"], [1, "cl-top"], [1, "cl-name"], ["type", "button", "title", "Retirer", 1, "cl-remove", 3, "click"], [1, "cl-unit-price"], [1, "cl-bottom"], ["role", "group", 1, "cl-qty"], ["type", "button", 1, "cl-qty-btn", 3, "click"], ["aria-live", "polite", 1, "cl-qty-val"], ["type", "button", "aria-label", "Augmenter la quantit\xE9", 1, "cl-qty-btn", 3, "click"], [1, "cl-subtotal"], ["loading", "lazy", 3, "error", "src", "alt"], [1, "cl-old"], [1, "cl-promo"]], template: function CartLineComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "article", 0)(1, "div", 1);
        \u0275\u0275conditionalCreate(2, CartLineComponent_Conditional_2_Template, 1, 2, "img", 2)(3, CartLineComponent_Conditional_3_Template, 2, 1, "span", 3)(4, CartLineComponent_Conditional_4_Template, 2, 0, "mat-icon", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "p", 7);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "button", 8);
        \u0275\u0275listener("click", function CartLineComponent_Template_button_click_9_listener() {
          return ctx.removed.emit();
        });
        \u0275\u0275elementStart(10, "mat-icon");
        \u0275\u0275text(11, "delete_outline");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(12, "p", 9);
        \u0275\u0275text(13);
        \u0275\u0275conditionalCreate(14, CartLineComponent_Conditional_14_Template, 2, 1, "span");
        \u0275\u0275conditionalCreate(15, CartLineComponent_Conditional_15_Template, 4, 2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 10)(17, "div", 11)(18, "button", 12);
        \u0275\u0275listener("click", function CartLineComponent_Template_button_click_18_listener() {
          return ctx.decrement.emit();
        });
        \u0275\u0275elementStart(19, "mat-icon");
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "span", 13);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "button", 14);
        \u0275\u0275listener("click", function CartLineComponent_Template_button_click_23_listener() {
          return ctx.increment.emit();
        });
        \u0275\u0275elementStart(24, "mat-icon");
        \u0275\u0275text(25, "add");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(26, "span", 15);
        \u0275\u0275text(27);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.hasImage() ? 2 : ctx.emoji() ? 3 : 4);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.product().name);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", "Retirer " + ctx.product().name + " du panier");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.formatPrice(ctx.product().price));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.product().unit ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.promo() ? 15 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", "Quantit\xE9 de " + ctx.product().name);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.item().quantity <= 1 ? "Retirer du panier" : "Diminuer la quantit\xE9");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.item().quantity <= 1 ? "delete_outline" : "remove");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.item().quantity);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.formatPrice(ctx.subtotal()));
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.cl[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 12px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n  border-radius: 16px;\n  animation: _ngcontent-%COMP%_cl-in 0.25s ease;\n}\n.cl-thumb[_ngcontent-%COMP%] {\n  width: 76px;\n  height: 76px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #f3f6f5;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.cl-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.cl-emoji[_ngcontent-%COMP%] {\n  font-size: 36px;\n  line-height: 1;\n}\n.cl-placeholder[_ngcontent-%COMP%] {\n  color: #a3b1bc;\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.cl-main[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cl-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n.cl-name[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  margin: 2px 0 0;\n  font-family: var(--%NS%font-display);\n  font-size: 14.5px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #1c2b2a;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.cl-remove[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  margin: -4px -4px 0 0;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 8px;\n  background: none;\n  color: #9aa5a3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.cl-remove[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.cl-remove[_ngcontent-%COMP%]:hover {\n  background: #fdecec;\n  color: #c62828;\n}\n.cl-remove[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cover-color, #008060);\n  outline-offset: 1px;\n}\n.cl-unit-price[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 2px 6px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #6a7b79;\n}\n.cl-unit-price[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.cl-old[_ngcontent-%COMP%] {\n  color: #9aa5a3;\n  font-weight: 500;\n}\n.cl-promo[_ngcontent-%COMP%] {\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: #fdecec;\n  color: #c62828;\n  font-size: 11px;\n  font-weight: 800 !important;\n}\n.cl-bottom[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.cl-qty[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  height: 34px;\n  border: 1px solid #dfe7e4;\n  border-radius: 999px;\n  background: #f7faf9;\n}\n.cl-qty-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 100%;\n  border: none;\n  border-radius: 999px;\n  background: none;\n  color: var(--%NS%cover-color, #008060);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.cl-qty-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cl-qty-btn[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%cover-color, #008060) 12%, transparent);\n}\n.cl-qty-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cover-color, #008060);\n  outline-offset: -2px;\n}\n.cl-qty-val[_ngcontent-%COMP%] {\n  min-width: 26px;\n  text-align: center;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.cl-subtotal[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 900;\n  color: #13221f;\n  white-space: nowrap;\n}\n@keyframes _ngcontent-%COMP%_cl-in {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (max-width: 360px) {\n  .cl[_ngcontent-%COMP%] {\n    gap: 10px;\n    padding: 10px;\n  }\n  .cl-thumb[_ngcontent-%COMP%] {\n    width: 64px;\n    height: 64px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cl[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=cart-line.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartLineComponent, [{
    type: Component,
    args: [{ selector: "app-cart-line", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<article class="cl">
  <div class="cl-thumb">
    @if (hasImage()) {
      <img [src]="imageSrc()" [alt]="product().name" loading="lazy" (error)="imageFailed.set(true)" />
    } @else if (emoji()) {
      <span class="cl-emoji" aria-hidden="true">{{ emoji() }}</span>
    } @else {
      <mat-icon class="cl-placeholder" aria-hidden="true">image</mat-icon>
    }
  </div>

  <div class="cl-main">
    <div class="cl-top">
      <p class="cl-name">{{ product().name }}</p>
      <button type="button" class="cl-remove" (click)="removed.emit()"
              [attr.aria-label]="'Retirer ' + product().name + ' du panier'" title="Retirer">
        <mat-icon>delete_outline</mat-icon>
      </button>
    </div>

    <p class="cl-unit-price">
      {{ formatPrice(product().price) }}@if (product().unit) {<span> / {{ product().unit }}</span>}
      @if (promo()) {
        <s class="cl-old">{{ formatPrice(product().originalPrice!) }}</s>
        <span class="cl-promo">-{{ product().promotion }}%</span>
      }
    </p>

    <div class="cl-bottom">
      <div class="cl-qty" role="group" [attr.aria-label]="'Quantit\xE9 de ' + product().name">
        <button type="button" class="cl-qty-btn" (click)="decrement.emit()"
                [attr.aria-label]="item().quantity <= 1 ? 'Retirer du panier' : 'Diminuer la quantit\xE9'">
          <mat-icon>{{ item().quantity <= 1 ? 'delete_outline' : 'remove' }}</mat-icon>
        </button>
        <span class="cl-qty-val" aria-live="polite">{{ item().quantity }}</span>
        <button type="button" class="cl-qty-btn" (click)="increment.emit()" aria-label="Augmenter la quantit\xE9">
          <mat-icon>add</mat-icon>
        </button>
      </div>
      <span class="cl-subtotal">{{ formatPrice(subtotal()) }}</span>
    </div>
  </div>
</article>
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/cart-line/cart-line.component.scss */\n:host {\n  display: block;\n}\n.cl {\n  display: flex;\n  gap: 12px;\n  padding: 12px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n  border-radius: 16px;\n  animation: cl-in 0.25s ease;\n}\n.cl-thumb {\n  width: 76px;\n  height: 76px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #f3f6f5;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.cl-thumb img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.cl-emoji {\n  font-size: 36px;\n  line-height: 1;\n}\n.cl-placeholder {\n  color: #a3b1bc;\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.cl-main {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cl-top {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n}\n.cl-name {\n  flex: 1;\n  min-width: 0;\n  margin: 2px 0 0;\n  font-family: var(--font-display);\n  font-size: 14.5px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #1c2b2a;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.cl-remove {\n  width: 32px;\n  height: 32px;\n  margin: -4px -4px 0 0;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 8px;\n  background: none;\n  color: #9aa5a3;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.cl-remove mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.cl-remove:hover {\n  background: #fdecec;\n  color: #c62828;\n}\n.cl-remove:focus-visible {\n  outline: 2px solid var(--cover-color, #008060);\n  outline-offset: 1px;\n}\n.cl-unit-price {\n  margin: 0;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 2px 6px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #6a7b79;\n}\n.cl-unit-price span {\n  font-weight: 500;\n}\n.cl-old {\n  color: #9aa5a3;\n  font-weight: 500;\n}\n.cl-promo {\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: #fdecec;\n  color: #c62828;\n  font-size: 11px;\n  font-weight: 800 !important;\n}\n.cl-bottom {\n  margin-top: auto;\n  padding-top: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.cl-qty {\n  display: inline-flex;\n  align-items: center;\n  height: 34px;\n  border: 1px solid #dfe7e4;\n  border-radius: 999px;\n  background: #f7faf9;\n}\n.cl-qty-btn {\n  width: 34px;\n  height: 100%;\n  border: none;\n  border-radius: 999px;\n  background: none;\n  color: var(--cover-color, #008060);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.cl-qty-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cl-qty-btn:hover {\n  background: color-mix(in srgb, var(--cover-color, #008060) 12%, transparent);\n}\n.cl-qty-btn:focus-visible {\n  outline: 2px solid var(--cover-color, #008060);\n  outline-offset: -2px;\n}\n.cl-qty-val {\n  min-width: 26px;\n  text-align: center;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.cl-subtotal {\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 900;\n  color: #13221f;\n  white-space: nowrap;\n}\n@keyframes cl-in {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (max-width: 360px) {\n  .cl {\n    gap: 10px;\n    padding: 10px;\n  }\n  .cl-thumb {\n    width: 64px;\n    height: 64px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cl {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=cart-line.component.css.map */\n'] }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }], increment: [{ type: Output, args: ["increment"] }], decrement: [{ type: Output, args: ["decrement"] }], removed: [{ type: Output, args: ["removed"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartLineComponent, { className: "CartLineComponent", filePath: "src/app/shared/cart-line/cart-line.component.ts", lineNumber: 19 });
})();

export {
  OrderService,
  CartLineComponent
};
//# debugId=02fb842a-f98c-59cd-b3a7-cc5ab723e7c7
//# sourceMappingURL=chunk-WKG2KY6D.js.map
