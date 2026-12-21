import {
  CartLineComponent,
  OrderService
} from "./chunk-WKG2KY6D.js";
import {
  cartSavings,
  cartUnitCount,
  readableTextOn
} from "./chunk-NUWHHGQU.js";
import {
  PhoneInputComponent,
  isValidPhone
} from "./chunk-6XFF7HIV.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-2V4D5XJH.js";
import {
  CartService
} from "./chunk-BZ5YEMDW.js";
import {
  toSignal
} from "./chunk-Z5BC34SG.js";
import "./chunk-AEACJT2T.js";
import {
  ConfirmDialogComponent
} from "./chunk-S7X547SJ.js";
import {
  MatDialog,
  MatDialogModule
} from "./chunk-4I7Z42KS.js";
import {
  MatSnackBar
} from "./chunk-5WXYXENV.js";
import "./chunk-LZKIVSNC.js";
import {
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-7NHOTCMK.js";
import {
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
import "./chunk-VD5ELKUQ.js";
import "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router
} from "./chunk-ZYXMN233.js";
import "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/features/shop/cart/cart.component.ts
var _c0 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item.product.id;
function CartComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" \xC9tape 2 sur 2 \xB7 ", ctx_r0.company()?.name ?? "la boutique", " ");
  }
}
function CartComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate3(" ", ctx_r0.unitCount(), " article", ctx_r0.unitCount() > 1 ? "s" : "", " \xB7 ", ctx_r0.company()?.name ?? "la boutique", " ");
  }
}
function CartComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r0.company()?.name ?? "", " ");
  }
}
function CartComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function CartComponent_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearCart());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "delete_sweep");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Vider");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 10)(2, "mat-icon");
    \u0275\u0275text(3, "shopping_cart");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5, "Votre panier est vide");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Parcourez la boutique et ajoutez vos produits pr\xE9f\xE9r\xE9s pour passer commande.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 11);
    \u0275\u0275listener("click", function CartComponent_Conditional_13_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goBack());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Aller \xE0 la boutique ");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_14_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-cart-line", 25);
    \u0275\u0275listener("increment", function CartComponent_Conditional_14_Conditional_2_For_2_Template_app_cart_line_increment_0_listener() {
      const item_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.updateQty(item_r6.product.id, 1));
    })("decrement", function CartComponent_Conditional_14_Conditional_2_For_2_Template_app_cart_line_decrement_0_listener() {
      const item_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.updateQty(item_r6.product.id, -1));
    })("removed", function CartComponent_Conditional_14_Conditional_2_For_2_Template_app_cart_line_removed_0_listener() {
      const item_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.remove(item_r6.product.id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275property("item", item_r6);
  }
}
function CartComponent_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275repeaterCreate(1, CartComponent_Conditional_14_Conditional_2_For_2_Template, 1, 1, "app-cart-line", 23, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 24);
    \u0275\u0275listener("click", function CartComponent_Conditional_14_Conditional_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goBack());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Ajouter d'autres produits ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.cartItems());
  }
}
function CartComponent_Conditional_14_Conditional_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "Indiquez votre nom (2 caract\xE8res minimum)");
    \u0275\u0275elementEnd();
  }
}
function CartComponent_Conditional_14_Conditional_3_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "Num\xE9ro invalide pour le pays s\xE9lectionn\xE9");
    \u0275\u0275elementEnd();
  }
}
function CartComponent_Conditional_14_Conditional_3_Conditional_33_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "Indiquez votre quartier ou un point de rep\xE8re");
    \u0275\u0275elementEnd();
  }
}
function CartComponent_Conditional_14_Conditional_3_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 43);
    \u0275\u0275text(1, "Quartier et point de rep\xE8re");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 31)(3, "mat-icon");
    \u0275\u0275text(4, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 44);
    \u0275\u0275listener("input", function CartComponent_Conditional_14_Conditional_3_Conditional_33_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.deliveryAddress.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, CartComponent_Conditional_14_Conditional_3_Conditional_33_Conditional_6_Template, 2, 0, "span", 33);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("invalid", ctx_r0.submitted() && !ctx_r0.isAddressValid);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r0.deliveryAddress());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.submitted() && !ctx_r0.isAddressValid ? 6 : -1);
  }
}
function CartComponent_Conditional_14_Conditional_3_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.orderService.submitError(), " ");
  }
}
function CartComponent_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 26)(2, "mat-icon");
    \u0275\u0275text(3, "shopping_bag");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 28);
    \u0275\u0275listener("click", function CartComponent_Conditional_14_Conditional_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.cancelOrderForm());
    });
    \u0275\u0275text(9, "Modifier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "form", 29);
    \u0275\u0275listener("submit", function CartComponent_Conditional_14_Conditional_3_Template_form_submit_10_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r0.submitOrder());
    });
    \u0275\u0275elementStart(11, "label", 30);
    \u0275\u0275text(12, "Nom complet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 31)(14, "mat-icon");
    \u0275\u0275text(15, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 32);
    \u0275\u0275listener("input", function CartComponent_Conditional_14_Conditional_3_Template_input_input_16_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.customerName.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, CartComponent_Conditional_14_Conditional_3_Conditional_17_Template, 2, 0, "span", 33);
    \u0275\u0275elementStart(18, "span", 34);
    \u0275\u0275text(19, "Num\xE9ro WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "app-phone-input", 35);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function CartComponent_Conditional_14_Conditional_3_Template_app_phone_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onPhoneChange($event));
    })("countryCodeChange", function CartComponent_Conditional_14_Conditional_3_Template_app_phone_input_countryCodeChange_20_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.countryCode.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, CartComponent_Conditional_14_Conditional_3_Conditional_21_Template, 2, 0, "span", 33);
    \u0275\u0275elementStart(22, "span", 34);
    \u0275\u0275text(23, "R\xE9ception");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 36)(25, "button", 37);
    \u0275\u0275listener("click", function CartComponent_Conditional_14_Conditional_3_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deliveryMode.set("delivery"));
    });
    \u0275\u0275elementStart(26, "mat-icon");
    \u0275\u0275text(27, "two_wheeler");
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Livraison ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 37);
    \u0275\u0275listener("click", function CartComponent_Conditional_14_Conditional_3_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deliveryMode.set("pickup"));
    });
    \u0275\u0275elementStart(30, "mat-icon");
    \u0275\u0275text(31, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275text(32, " Retrait en boutique ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(33, CartComponent_Conditional_14_Conditional_3_Conditional_33_Template, 7, 4);
    \u0275\u0275elementStart(34, "label", 38);
    \u0275\u0275text(35, "Note ");
    \u0275\u0275elementStart(36, "small");
    \u0275\u0275text(37, "(optionnel)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 31)(39, "mat-icon");
    \u0275\u0275text(40, "edit_note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 39);
    \u0275\u0275listener("input", function CartComponent_Conditional_14_Conditional_3_Template_input_input_41_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.customerNote.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "input", 40);
    \u0275\u0275listener("input", function CartComponent_Conditional_14_Conditional_3_Template_input_input_42_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.honeypot.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(43, CartComponent_Conditional_14_Conditional_3_Conditional_43_Template, 4, 1, "div", 41);
    \u0275\u0275element(44, "button", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", ctx_r0.unitCount(), " article", ctx_r0.unitCount() > 1 ? "s" : "", " \xB7 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatPrice(ctx_r0.getTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275classProp("invalid", ctx_r0.submitted() && ctx_r0.customerName().trim().length < 2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r0.customerName());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.submitted() && ctx_r0.customerName().trim().length < 2 ? 17 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r0.customerPhone())("ngModelOptions", \u0275\u0275pureFunction0(21, _c0))("defaultDialCode", (tmp_9_0 = ctx_r0.company()) == null ? null : tmp_9_0.countryCode);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.submitted() && !ctx_r0.isPhoneValid ? 21 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r0.deliveryMode() === "delivery");
    \u0275\u0275attribute("aria-checked", ctx_r0.deliveryMode() === "delivery");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r0.deliveryMode() === "pickup");
    \u0275\u0275attribute("aria-checked", ctx_r0.deliveryMode() === "pickup");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.deliveryMode() === "delivery" ? 33 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("value", ctx_r0.customerNote());
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r0.honeypot());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.orderService.submitError() ? 43 : -1);
  }
}
function CartComponent_Conditional_14_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17)(1, "span");
    \u0275\u0275text(2, "\xC9conomies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u2212", ctx_r0.formatPrice(ctx_r0.savings()));
  }
}
function CartComponent_Conditional_14_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function CartComponent_Conditional_14_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.orderViaWhatsApp());
    });
    \u0275\u0275text(1, " Passer la commande ");
    \u0275\u0275elementStart(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatPrice(ctx_r0.getTotal()));
  }
}
function CartComponent_Conditional_14_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 48);
    \u0275\u0275text(1, " Envoi en cours\u2026 ");
  }
}
function CartComponent_Conditional_14_Conditional_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 49);
    \u0275\u0275element(1, "path", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Confirmer la commande ");
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "span", 45);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.formatPrice(ctx_r0.getTotal()));
  }
}
function CartComponent_Conditional_14_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function CartComponent_Conditional_14_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.submitOrder());
    });
    \u0275\u0275conditionalCreate(1, CartComponent_Conditional_14_Conditional_23_Conditional_1_Template, 2, 0)(2, CartComponent_Conditional_14_Conditional_23_Conditional_2_Template, 5, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 47)(4, "mat-icon");
    \u0275\u0275text(5, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Vos donn\xE9es servent uniquement \xE0 traiter votre commande. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r0.orderService.submitting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.orderService.submitting() ? 1 : 2);
  }
}
function CartComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 12);
    \u0275\u0275conditionalCreate(2, CartComponent_Conditional_14_Conditional_2_Template, 7, 0)(3, CartComponent_Conditional_14_Conditional_3_Template, 45, 22, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "aside", 14)(5, "div", 15)(6, "p", 16)(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, CartComponent_Conditional_14_Conditional_11_Template, 5, 1, "p", 17);
    \u0275\u0275elementStart(12, "div", 18)(13, "span");
    \u0275\u0275text(14, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "p", 19)(18, "mat-icon");
    \u0275\u0275text(19, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20, " Les frais de livraison \xE9ventuels sont \xE0 convenir avec la boutique. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 20);
    \u0275\u0275conditionalCreate(22, CartComponent_Conditional_14_Conditional_22_Template, 4, 1, "button", 21)(23, CartComponent_Conditional_14_Conditional_23_Template, 7, 2);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.showOrderForm() ? 2 : 3);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("Sous-total (", ctx_r0.unitCount(), " article", ctx_r0.unitCount() > 1 ? "s" : "", ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatPrice(ctx_r0.getTotal() + ctx_r0.savings()));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.savings() > 0 ? 11 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.formatPrice(ctx_r0.getTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(!ctx_r0.showOrderForm() ? 22 : 23);
  }
}
var CartComponent = class _CartComponent {
  constructor() {
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.cartService = inject(CartService);
    this.orderService = inject(OrderService);
    this.snackBar = inject(MatSnackBar);
    this.cartItems = toSignal(this.cartService.items$, { initialValue: [] });
    this.company = this.cartService.company;
    this.showOrderForm = signal(
      false,
      ...ngDevMode ? [{ debugName: "showOrderForm" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.customerName = signal(
      "",
      ...ngDevMode ? [{ debugName: "customerName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.customerPhone = signal(
      "",
      ...ngDevMode ? [{ debugName: "customerPhone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countryCode = signal(
      this.cartService.company()?.countryCode || "226",
      ...ngDevMode ? [{ debugName: "countryCode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.customerNote = signal(
      "",
      ...ngDevMode ? [{ debugName: "customerNote" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitted = signal(
      false,
      ...ngDevMode ? [{ debugName: "submitted" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.honeypot = signal(
      "",
      ...ngDevMode ? [{ debugName: "honeypot" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deliveryMode = signal(
      "delivery",
      ...ngDevMode ? [{ debugName: "deliveryMode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deliveryAddress = signal(
      "",
      ...ngDevMode ? [{ debugName: "deliveryAddress" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unitCount = computed(
      () => cartUnitCount(this.cartItems()),
      ...ngDevMode ? [{ debugName: "unitCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.savings = computed(
      () => cartSavings(this.cartItems()),
      ...ngDevMode ? [{ debugName: "savings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.onAccent = computed(
      () => readableTextOn(this.company()?.coverColor || "#008060"),
      ...ngDevMode ? [{ debugName: "onAccent" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.accentText = computed(
      () => {
        const color = this.company()?.coverColor || "#008060";
        return this.onAccent() === "#ffffff" ? color : `color-mix(in srgb, ${color} 45%, #000)`;
      },
      ...ngDevMode ? [{ debugName: "accentText" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onPhoneChange(val) {
    this.customerPhone.set(val);
    this.submitted.set(false);
  }
  get isPhoneValid() {
    return isValidPhone(this.countryCode(), this.customerPhone());
  }
  /** En livraison, un quartier ou repère est indispensable : les adresses postales sont rares. */
  get isAddressValid() {
    return this.deliveryMode() === "pickup" || this.deliveryAddress().trim().length >= 3;
  }
  get formValid() {
    return this.customerName().trim().length >= 2 && this.isPhoneValid && this.isAddressValid;
  }
  getTotal() {
    return this.cartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
  openOrderForm() {
    this.showOrderForm.set(true);
    setTimeout(() => {
      document.querySelector(".cp-form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }
  cancelOrderForm() {
    this.showOrderForm.set(false);
    this.orderService.submitError.set(null);
  }
  submitOrder() {
    this.submitted.set(true);
    const company = this.cartService.company();
    const items = this.cartItems();
    if (!company || items.length === 0 || !this.formValid)
      return;
    this.orderService.checkout(items, company, {
      customerName: this.customerName().trim(),
      customerPhone: this.countryCode() + this.customerPhone(),
      note: this.customerNote(),
      deliveryMode: this.deliveryMode(),
      deliveryAddress: this.deliveryAddress(),
      website: this.honeypot()
    }).subscribe((outcome) => {
      if (outcome.status === "rejected")
        return;
      this.snack(outcome.status === "saved" ? `\u2705 Commande ${outcome.reference} enregistr\xE9e` : "\u{1F4F6} Connexion faible : commande gard\xE9e sur votre t\xE9l\xE9phone, elle sera envoy\xE9e automatiquement");
      this.cartService.clearCart();
      this.showOrderForm.set(false);
    });
  }
  clearCart() {
    this.dialog.open(ConfirmDialogComponent, { data: { title: "Vider le panier", message: "Supprimer tous les articles du panier ?", confirmLabel: "Confirmer", icon: "delete_sweep", color: "#c62828" }, width: "360px", autoFocus: false }).afterClosed().subscribe((ok) => {
      if (!ok)
        return;
      this.cartService.clearCart();
    });
  }
  orderViaWhatsApp() {
    this.openOrderForm();
  }
  goBack() {
    const slug = this.cartService.company()?.slug;
    if (slug) {
      this.router.navigate(["/shop", slug]);
    } else {
      this.router.navigate(["/"]);
    }
  }
  updateQty(productId, delta) {
    const current = this.cartService.getItemQuantity(productId);
    this.cartService.updateQuantity(productId, current + delta);
  }
  remove(productId) {
    this.cartService.removeProduct(productId);
  }
  formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  snack(msg) {
    this.snackBar.open(msg, "", { duration: 4e3, horizontalPosition: "center", verticalPosition: "top" });
  }
  isUrl(value) {
    return !!value && (value.startsWith("http") || value.startsWith("data:"));
  }
  onImgError(event) {
    const el = event.target;
    el.style.display = "none";
    const parent = el.parentElement;
    if (parent) {
      const span = document.createElement("span");
      span.className = "product-emoji";
      span.textContent = "\u{1F6CD}\uFE0F";
      parent.appendChild(span);
    }
  }
  static {
    this.\u0275fac = function CartComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CartComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], decls: 15, vars: 9, consts: [[1, "cp"], [1, "cp-head"], ["type", "button", 1, "cp-icon-btn", 3, "click"], [1, "cp-heading"], [1, "cp-title"], [1, "cp-subtitle"], ["type", "button", 1, "cp-clear"], [1, "cp-card", "ck-empty"], [1, "cp-layout"], ["type", "button", 1, "cp-clear", 3, "click"], [1, "ck-empty-icon"], ["type", "button", 1, "ck-btn", "ck-btn--primary", 3, "click"], [1, "cp-main"], [1, "cp-card", "cp-form-card"], [1, "cp-side"], [1, "ck-summary"], [1, "ck-summary-row"], [1, "ck-summary-row", "ck-summary-row--save"], [1, "ck-summary-total"], [1, "ck-note"], [1, "cp-cta"], ["type", "button", 1, "ck-btn", "ck-btn--primary"], [1, "ck-lines"], [3, "item"], ["type", "button", 1, "ck-btn", "ck-btn--ghost", "cp-continue", 3, "click"], [3, "increment", "decrement", "removed", "item"], [1, "ck-recap"], [1, "ck-recap-text"], ["type", "button", 1, "ck-link", 3, "click"], ["novalidate", "", 1, "ck-form", 3, "submit"], ["for", "cust-name", 1, "ck-label"], [1, "ck-field"], ["id", "cust-name", "type", "text", "placeholder", "Ex : Aminata Traor\xE9", "autocomplete", "name", "inputmode", "text", 3, "input", "value"], [1, "ck-error"], [1, "ck-label"], [3, "ngModelChange", "countryCodeChange", "ngModel", "ngModelOptions", "defaultDialCode"], ["role", "radiogroup", "aria-label", "Mode de r\xE9ception", 1, "delivery-toggle"], ["type", "button", "role", "radio", 1, "delivery-option", 3, "click"], ["for", "cust-note", 1, "ck-label"], ["id", "cust-note", "type", "text", "placeholder", "Heure souhait\xE9e, pr\xE9cisions\u2026", 3, "input", "value"], ["type", "text", "name", "website", "tabindex", "-1", "autocomplete", "off", "aria-hidden", "true", 1, "hp-field", 3, "input", "value"], ["role", "alert", 1, "ck-alert"], ["type", "submit", "hidden", "", "aria-hidden", "true", "tabindex", "-1"], ["for", "form-input-address", 1, "ck-label"], ["id", "form-input-address", "type", "text", "maxlength", "200", "placeholder", "Ex : Patte d'Oie, pr\xE8s de la pharmacie", "autocomplete", "street-address", 3, "input", "value"], [1, "ck-btn-total"], ["type", "button", 1, "ck-btn", "ck-btn--wa", 3, "click", "disabled"], [1, "ck-privacy"], ["diameter", "20", "strokeWidth", "3"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true"], ["d", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"]], template: function CartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "button", 2);
        \u0275\u0275listener("click", function CartComponent_Template_button_click_2_listener() {
          return ctx.showOrderForm() ? ctx.cancelOrderForm() : ctx.goBack();
        });
        \u0275\u0275elementStart(3, "mat-icon");
        \u0275\u0275text(4, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 3)(6, "h1", 4);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 5);
        \u0275\u0275conditionalCreate(9, CartComponent_Conditional_9_Template, 1, 1)(10, CartComponent_Conditional_10_Template, 1, 3)(11, CartComponent_Conditional_11_Template, 1, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(12, CartComponent_Conditional_12_Template, 5, 0, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(13, CartComponent_Conditional_13_Template, 12, 0, "div", 7)(14, CartComponent_Conditional_14_Template, 24, 7, "div", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%ck-on-accent", ctx.onAccent())("--%NS%ck-accent-text", ctx.accentText());
        \u0275\u0275advance(2);
        \u0275\u0275attribute("aria-label", ctx.showOrderForm() ? "Retour au panier" : "Retour \xE0 la boutique");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.showOrderForm() ? "Vos coordonn\xE9es" : "Mon panier");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showOrderForm() ? 9 : ctx.cartItems().length ? 10 : 11);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.cartItems().length > 0 && !ctx.showOrderForm() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.cartItems().length === 0 ? 13 : 14);
      }
    }, dependencies: [MatIconModule, MatIcon, MatButtonModule, MatDialogModule, MatProgressSpinnerModule, MatProgressSpinner, FormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, PhoneInputComponent, CartLineComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  font-family: var(--%NS%font-body);\n}\n.cp[_ngcontent-%COMP%] {\n  --%NS%ck-accent: var(--%NS%cover-color, #008060);\n  --%NS%ck-accent-soft: color-mix(in srgb, var(--%NS%ck-accent) 10%, #fff);\n  --%NS%ck-on-accent: #fff;\n  --%NS%ck-accent-text: var(--%NS%ck-accent);\n}\n.cp[_ngcontent-%COMP%]   .ck-summary[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n}\n.cp[_ngcontent-%COMP%]   .ck-summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 8px;\n  font-size: 14px;\n  color: #546563;\n}\n.cp[_ngcontent-%COMP%]   .ck-summary-row--save[_ngcontent-%COMP%] {\n  color: #1a7f4b;\n  font-weight: 700;\n}\n.cp[_ngcontent-%COMP%]   .ck-summary-total[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 12px;\n  margin-top: 10px;\n  padding-top: 12px;\n  border-top: 1px dashed #dfe7e4;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: #1c2b2a;\n}\n.cp[_ngcontent-%COMP%]   .ck-summary-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 21px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cp[_ngcontent-%COMP%]   .ck-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0 0;\n  font-size: 12.5px;\n  line-height: 1.45;\n  color: #7a8a88;\n}\n.cp[_ngcontent-%COMP%]   .ck-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.cp[_ngcontent-%COMP%] {\n}\n.cp[_ngcontent-%COMP%]   .ck-recap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: var(--%NS%ck-accent-soft);\n  color: #1c2b2a;\n  font-size: 14px;\n}\n.cp[_ngcontent-%COMP%]   .ck-recap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ck-accent-text);\n}\n.cp[_ngcontent-%COMP%]   .ck-recap[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 900;\n}\n.cp[_ngcontent-%COMP%]   .ck-recap-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.cp[_ngcontent-%COMP%]   .ck-link[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 4px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--%NS%ck-accent-text);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.cp[_ngcontent-%COMP%] {\n}\n.cp[_ngcontent-%COMP%]   .ck-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.cp[_ngcontent-%COMP%]   .ck-label[_ngcontent-%COMP%] {\n  display: block;\n  margin: 14px 0 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #3a4a48;\n}\n.cp[_ngcontent-%COMP%]   .ck-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #8a9896;\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: var(--%NS%input-height, 48px);\n  padding: 0 12px;\n  background: var(--%NS%input-bg, #fff);\n  border: 1px solid var(--%NS%input-border, #c9d6df);\n  border-radius: var(--%NS%input-radius, 8px);\n  transition: var(--%NS%input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%input-icon, #94a3b0);\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--%NS%font-body);\n  font-size: 15px;\n  color: #1c2b2a;\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder, #a3b1bc);\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover, #a7bac7);\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%ck-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%ck-accent) 14%, transparent);\n}\n.cp[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]:focus-within   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ck-accent);\n}\n.cp[_ngcontent-%COMP%]   .ck-field.invalid[_ngcontent-%COMP%] {\n  border-color: var(--%NS%input-border-error, #d32f2f);\n}\n.cp[_ngcontent-%COMP%]   .ck-error[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 6px;\n  font-size: 12.5px;\n  color: #c62828;\n}\n.cp[_ngcontent-%COMP%]   .delivery-option.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%ck-accent);\n  background: var(--%NS%ck-accent-soft);\n  color: var(--%NS%ck-accent-text);\n}\n.cp[_ngcontent-%COMP%]   .ck-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-top: 14px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #fdecec;\n  color: #8c2a2a;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.cp[_ngcontent-%COMP%]   .ck-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n}\n.cp[_ngcontent-%COMP%]   .ck-privacy[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  margin: 8px 0 0;\n  font-size: 12px;\n  color: #8a9896;\n  text-align: center;\n}\n.cp[_ngcontent-%COMP%]   .ck-privacy[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.cp[_ngcontent-%COMP%] {\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 52px;\n  padding: 0 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  border: none;\n  border-radius: 14px;\n  font-family: var(--%NS%font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 21px;\n  height: 21px;\n  flex-shrink: 0;\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.985);\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: progress;\n}\n.cp[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%ck-accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.cp[_ngcontent-%COMP%]   .ck-btn--primary[_ngcontent-%COMP%] {\n  background: var(--%NS%ck-accent);\n  color: var(--%NS%ck-on-accent);\n}\n.cp[_ngcontent-%COMP%]   .ck-btn--wa[_ngcontent-%COMP%] {\n  background: #25d366;\n  color: #fff;\n  box-shadow: 0 10px 22px -12px rgba(18, 140, 126, 0.9);\n}\n.cp[_ngcontent-%COMP%]   .ck-btn--ghost[_ngcontent-%COMP%] {\n  min-height: 46px;\n  background: #fff;\n  color: #3a4a48;\n  border: 1px solid #dfe7e4;\n  font-size: 14.5px;\n}\n.cp[_ngcontent-%COMP%]   .ck-btn-total[_ngcontent-%COMP%] {\n  margin-left: auto;\n  padding-left: 12px;\n  border-left: 1px solid rgba(255, 255, 255, 0.35);\n  white-space: nowrap;\n}\n.cp[_ngcontent-%COMP%] {\n}\n.cp[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 48px 24px;\n}\n.cp[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.cp[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-family: var(--%NS%font-display);\n  font-size: 19px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.cp[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 22px;\n  max-width: 32ch;\n  font-size: 14px;\n  line-height: 1.55;\n  color: #627371;\n}\n.cp[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%] {\n  width: auto;\n}\n.cp[_ngcontent-%COMP%]   .ck-empty-icon[_ngcontent-%COMP%] {\n  width: 88px;\n  height: 88px;\n  margin-bottom: 18px;\n  border-radius: 50%;\n  background: var(--%NS%ck-accent-soft);\n  color: var(--%NS%ck-accent-text);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.cp[_ngcontent-%COMP%]   .ck-empty-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 42px;\n  width: 42px;\n  height: 42px;\n}\n.cp[_ngcontent-%COMP%]   .ck-lines[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.cp[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 1080px;\n  margin: 0 auto;\n  padding: 8px 0 32px;\n}\n.cp-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 16px;\n}\n.cp-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.cp-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cp-subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: #7a8a88;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cp-icon-btn[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  border: 1px solid #e6ece9;\n  border-radius: 50%;\n  background: #fff;\n  color: #3a4a48;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.cp-icon-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.cp-icon-btn[_ngcontent-%COMP%]:hover {\n  background: #f3f6f5;\n}\n.cp-icon-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%ck-accent);\n  outline-offset: 2px;\n}\n.cp-clear[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 38px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 10px;\n  background: none;\n  color: #7a8a88;\n  font-family: var(--%NS%font-body);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.cp-clear[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.cp-clear[_ngcontent-%COMP%]:hover {\n  background: #fdecec;\n  color: #c62828;\n}\n.cp-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 340px;\n  gap: 20px;\n  align-items: start;\n}\n.cp-main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n.cp-card[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n}\n.cp-form-card[_ngcontent-%COMP%] {\n  scroll-margin-top: 90px;\n}\n.cp-continue[_ngcontent-%COMP%] {\n  margin-top: 2px;\n}\n.cp-side[_ngcontent-%COMP%] {\n  position: sticky;\n  top: calc(var(--%NS%ticker-h, 0px) + 84px);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cp-cta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n@media (max-width: 860px) {\n  .cp[_ngcontent-%COMP%] {\n    padding-bottom: 96px;\n  }\n  .cp-layout[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .cp-side[_ngcontent-%COMP%] {\n    position: static;\n  }\n  .cp-cta[_ngcontent-%COMP%] {\n    position: fixed;\n    z-index: 90;\n    left: 12px;\n    right: 12px;\n    bottom: calc(72px + env(safe-area-inset-bottom, 0px));\n    padding: 8px;\n    border-radius: 18px;\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(8px);\n    -webkit-backdrop-filter: blur(8px);\n    box-shadow: 0 12px 32px -12px rgba(16, 24, 40, 0.35);\n    animation: _ngcontent-%COMP%_cp-up 0.3s ease;\n  }\n  .cp-cta[_ngcontent-%COMP%]   .ck-privacy[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (min-width: 769px) and (max-width: 860px) {\n  .cp-cta[_ngcontent-%COMP%] {\n    bottom: 16px;\n  }\n}\n@media (max-width: 400px) {\n  .cp-title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .cp-clear[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@keyframes _ngcontent-%COMP%_cp-up {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cp-cta[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartComponent, [{
    type: Component,
    args: [{ selector: "app-cart", standalone: true, imports: [MatIconModule, MatButtonModule, MatDialogModule, MatProgressSpinnerModule, FormsModule, PhoneInputComponent, CartLineComponent], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="cp" [style.--ck-on-accent]="onAccent()" [style.--ck-accent-text]="accentText()">

  <!-- En-t\xEAte -->
  <header class="cp-head">
    <button type="button" class="cp-icon-btn" (click)="showOrderForm() ? cancelOrderForm() : goBack()"
            [attr.aria-label]="showOrderForm() ? 'Retour au panier' : 'Retour \xE0 la boutique'">
      <mat-icon>arrow_back</mat-icon>
    </button>
    <div class="cp-heading">
      <h1 class="cp-title">{{ showOrderForm() ? 'Vos coordonn\xE9es' : 'Mon panier' }}</h1>
      <p class="cp-subtitle">
        @if (showOrderForm()) {
          \xC9tape 2 sur 2 \xB7 {{ company()?.name ?? 'la boutique' }}
        } @else if (cartItems().length) {
          {{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }} \xB7 {{ company()?.name ?? 'la boutique' }}
        } @else {
          {{ company()?.name ?? '' }}
        }
      </p>
    </div>
    @if (cartItems().length > 0 && !showOrderForm()) {
      <button type="button" class="cp-clear" (click)="clearCart()">
        <mat-icon>delete_sweep</mat-icon>
        <span>Vider</span>
      </button>
    }
  </header>

  @if (cartItems().length === 0) {
    <!-- Panier vide -->
    <div class="cp-card ck-empty">
      <span class="ck-empty-icon"><mat-icon>shopping_cart</mat-icon></span>
      <h2>Votre panier est vide</h2>
      <p>Parcourez la boutique et ajoutez vos produits pr\xE9f\xE9r\xE9s pour passer commande.</p>
      <button type="button" class="ck-btn ck-btn--primary" (click)="goBack()">
        <mat-icon>storefront</mat-icon>
        Aller \xE0 la boutique
      </button>
    </div>

  } @else {
    <div class="cp-layout">

      <!-- Colonne principale -->
      <div class="cp-main">
        @if (!showOrderForm()) {
          <div class="ck-lines">
            @for (item of cartItems(); track item.product.id) {
              <app-cart-line
                [item]="item"
                (increment)="updateQty(item.product.id, 1)"
                (decrement)="updateQty(item.product.id, -1)"
                (removed)="remove(item.product.id)" />
            }
          </div>
          <button type="button" class="ck-btn ck-btn--ghost cp-continue" (click)="goBack()">
            <mat-icon>add</mat-icon>
            Ajouter d'autres produits
          </button>

        } @else {
          <div class="cp-card cp-form-card">
            <div class="ck-recap">
              <mat-icon>shopping_bag</mat-icon>
              <span class="ck-recap-text">
                {{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }} \xB7 <strong>{{ formatPrice(getTotal()) }}</strong>
              </span>
              <button type="button" class="ck-link" (click)="cancelOrderForm()">Modifier</button>
            </div>

            <form class="ck-form" (submit)="$event.preventDefault(); submitOrder()" novalidate>
              <label class="ck-label" for="cust-name">Nom complet</label>
              <div class="ck-field" [class.invalid]="submitted() && customerName().trim().length < 2">
                <mat-icon>badge</mat-icon>
                <input id="cust-name" type="text" placeholder="Ex : Aminata Traor\xE9"
                       autocomplete="name" inputmode="text" [value]="customerName()"
                       (input)="customerName.set($any($event.target).value)" />
              </div>
              @if (submitted() && customerName().trim().length < 2) {
                <span class="ck-error">Indiquez votre nom (2 caract\xE8res minimum)</span>
              }

              <span class="ck-label">Num\xE9ro WhatsApp</span>
              <app-phone-input
                [ngModel]="customerPhone()" [ngModelOptions]="{ standalone: true }"
                [defaultDialCode]="$safeNavigationMigration(company()?.countryCode)"
                (ngModelChange)="onPhoneChange($event)"
                (countryCodeChange)="countryCode.set($event)" />
              @if (submitted() && !isPhoneValid) {
                <span class="ck-error">Num\xE9ro invalide pour le pays s\xE9lectionn\xE9</span>
              }

              <span class="ck-label">R\xE9ception</span>
              <div class="delivery-toggle" role="radiogroup" aria-label="Mode de r\xE9ception">
                <button type="button" role="radio" class="delivery-option" [class.active]="deliveryMode() === 'delivery'"
                        [attr.aria-checked]="deliveryMode() === 'delivery'" (click)="deliveryMode.set('delivery')">
                  <mat-icon>two_wheeler</mat-icon> Livraison
                </button>
                <button type="button" role="radio" class="delivery-option" [class.active]="deliveryMode() === 'pickup'"
                        [attr.aria-checked]="deliveryMode() === 'pickup'" (click)="deliveryMode.set('pickup')">
                  <mat-icon>storefront</mat-icon> Retrait en boutique
                </button>
              </div>

              @if (deliveryMode() === 'delivery') {
                <label class="ck-label" for="form-input-address">Quartier et point de rep\xE8re</label>
                <div class="ck-field" [class.invalid]="submitted() && !isAddressValid">
                  <mat-icon>location_on</mat-icon>
                  <input id="form-input-address" type="text" maxlength="200"
                         placeholder="Ex : Patte d'Oie, pr\xE8s de la pharmacie"
                         autocomplete="street-address" [value]="deliveryAddress()"
                         (input)="deliveryAddress.set($any($event.target).value)" />
                </div>
                @if (submitted() && !isAddressValid) {
                  <span class="ck-error">Indiquez votre quartier ou un point de rep\xE8re</span>
                }
              }

              <label class="ck-label" for="cust-note">Note <small>(optionnel)</small></label>
              <div class="ck-field">
                <mat-icon>edit_note</mat-icon>
                <input id="cust-note" type="text" placeholder="Heure souhait\xE9e, pr\xE9cisions\u2026"
                       [value]="customerNote()"
                       (input)="customerNote.set($any($event.target).value)" />
              </div>

              <!-- Champ pi\xE8ge anti-robot : invisible et ignor\xE9 par les humains -->
              <input class="hp-field" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"
                     [value]="honeypot()" (input)="honeypot.set($any($event.target).value)" />

              @if (orderService.submitError()) {
                <div class="ck-alert" role="alert">
                  <mat-icon>error_outline</mat-icon>
                  {{ orderService.submitError() }}
                </div>
              }

              <button type="submit" hidden aria-hidden="true" tabindex="-1"></button>
            </form>
          </div>
        }
      </div>

      <!-- R\xE9capitulatif + action (colonne lat\xE9rale sur grand \xE9cran, barre collante sur mobile) -->
      <aside class="cp-side">
        <div class="ck-summary">
          <p class="ck-summary-row">
            <span>Sous-total ({{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }})</span>
            <span>{{ formatPrice(getTotal() + savings()) }}</span>
          </p>
          @if (savings() > 0) {
            <p class="ck-summary-row ck-summary-row--save">
              <span>\xC9conomies</span>
              <span>\u2212{{ formatPrice(savings()) }}</span>
            </p>
          }
          <div class="ck-summary-total">
            <span>Total</span>
            <strong>{{ formatPrice(getTotal()) }}</strong>
          </div>
          <p class="ck-note">
            <mat-icon>info_outline</mat-icon>
            Les frais de livraison \xE9ventuels sont \xE0 convenir avec la boutique.
          </p>
        </div>

        <div class="cp-cta">
          @if (!showOrderForm()) {
            <button type="button" class="ck-btn ck-btn--primary" (click)="orderViaWhatsApp()">
              Passer la commande
              <span class="ck-btn-total">{{ formatPrice(getTotal()) }}</span>
            </button>
          } @else {
            <button type="button" class="ck-btn ck-btn--wa" (click)="submitOrder()" [disabled]="orderService.submitting()">
              @if (orderService.submitting()) {
                <mat-spinner diameter="20" strokeWidth="3" />
                Envoi en cours\u2026
              } @else {
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Confirmer la commande
                <span class="ck-btn-total">{{ formatPrice(getTotal()) }}</span>
              }
            </button>
            <p class="ck-privacy">
              <mat-icon>lock</mat-icon>
              Vos donn\xE9es servent uniquement \xE0 traiter votre commande.
            </p>
          }
        </div>
      </aside>
    </div>
  }
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/cart/cart.component.scss */\n:host {\n  display: block;\n  font-family: var(--font-body);\n}\n.cp {\n  --ck-accent: var(--cover-color, #008060);\n  --ck-accent-soft: color-mix(in srgb, var(--ck-accent) 10%, #fff);\n  --ck-on-accent: #fff;\n  --ck-accent-text: var(--ck-accent);\n}\n.cp .ck-summary {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n}\n.cp .ck-summary-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 8px;\n  font-size: 14px;\n  color: #546563;\n}\n.cp .ck-summary-row--save {\n  color: #1a7f4b;\n  font-weight: 700;\n}\n.cp .ck-summary-total {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 12px;\n  margin-top: 10px;\n  padding-top: 12px;\n  border-top: 1px dashed #dfe7e4;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: #1c2b2a;\n}\n.cp .ck-summary-total strong {\n  font-size: 21px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cp .ck-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0 0;\n  font-size: 12.5px;\n  line-height: 1.45;\n  color: #7a8a88;\n}\n.cp .ck-note mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.cp {\n}\n.cp .ck-recap {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: var(--ck-accent-soft);\n  color: #1c2b2a;\n  font-size: 14px;\n}\n.cp .ck-recap mat-icon {\n  color: var(--ck-accent-text);\n}\n.cp .ck-recap strong {\n  font-family: var(--font-display);\n  font-weight: 900;\n}\n.cp .ck-recap-text {\n  flex: 1;\n  min-width: 0;\n}\n.cp .ck-link {\n  border: none;\n  background: none;\n  padding: 4px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--ck-accent-text);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.cp {\n}\n.cp .ck-form {\n  display: flex;\n  flex-direction: column;\n}\n.cp .ck-label {\n  display: block;\n  margin: 14px 0 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #3a4a48;\n}\n.cp .ck-label small {\n  font-weight: 500;\n  color: #8a9896;\n}\n.cp .ck-field {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: var(--input-height, 48px);\n  padding: 0 12px;\n  background: var(--input-bg, #fff);\n  border: 1px solid var(--input-border, #c9d6df);\n  border-radius: var(--input-radius, 8px);\n  transition: var(--input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n}\n.cp .ck-field mat-icon {\n  color: var(--input-icon, #94a3b0);\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.cp .ck-field input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--font-body);\n  font-size: 15px;\n  color: #1c2b2a;\n}\n.cp .ck-field input::placeholder {\n  color: var(--input-placeholder, #a3b1bc);\n}\n.cp .ck-field:hover {\n  border-color: var(--input-border-hover, #a7bac7);\n}\n.cp .ck-field:focus-within {\n  border-color: var(--ck-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ck-accent) 14%, transparent);\n}\n.cp .ck-field:focus-within mat-icon {\n  color: var(--ck-accent);\n}\n.cp .ck-field.invalid {\n  border-color: var(--input-border-error, #d32f2f);\n}\n.cp .ck-error {\n  display: block;\n  margin-top: 6px;\n  font-size: 12.5px;\n  color: #c62828;\n}\n.cp .delivery-option.active {\n  border-color: var(--ck-accent);\n  background: var(--ck-accent-soft);\n  color: var(--ck-accent-text);\n}\n.cp .ck-alert {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-top: 14px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #fdecec;\n  color: #8c2a2a;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.cp .ck-alert mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n}\n.cp .ck-privacy {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  margin: 8px 0 0;\n  font-size: 12px;\n  color: #8a9896;\n  text-align: center;\n}\n.cp .ck-privacy mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.cp {\n}\n.cp .ck-btn {\n  width: 100%;\n  min-height: 52px;\n  padding: 0 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  border: none;\n  border-radius: 14px;\n  font-family: var(--font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.cp .ck-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cp .ck-btn svg {\n  width: 21px;\n  height: 21px;\n  flex-shrink: 0;\n}\n.cp .ck-btn:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.cp .ck-btn:active:not(:disabled) {\n  transform: scale(0.985);\n}\n.cp .ck-btn:disabled {\n  opacity: 0.7;\n  cursor: progress;\n}\n.cp .ck-btn:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--ck-accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.cp .ck-btn--primary {\n  background: var(--ck-accent);\n  color: var(--ck-on-accent);\n}\n.cp .ck-btn--wa {\n  background: #25d366;\n  color: #fff;\n  box-shadow: 0 10px 22px -12px rgba(18, 140, 126, 0.9);\n}\n.cp .ck-btn--ghost {\n  min-height: 46px;\n  background: #fff;\n  color: #3a4a48;\n  border: 1px solid #dfe7e4;\n  font-size: 14.5px;\n}\n.cp .ck-btn-total {\n  margin-left: auto;\n  padding-left: 12px;\n  border-left: 1px solid rgba(255, 255, 255, 0.35);\n  white-space: nowrap;\n}\n.cp {\n}\n.cp .ck-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 48px 24px;\n}\n.cp .ck-empty h2,\n.cp .ck-empty h3 {\n  margin: 0 0 6px;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.cp .ck-empty p {\n  margin: 0 0 22px;\n  max-width: 32ch;\n  font-size: 14px;\n  line-height: 1.55;\n  color: #627371;\n}\n.cp .ck-empty .ck-btn {\n  width: auto;\n}\n.cp .ck-empty-icon {\n  width: 88px;\n  height: 88px;\n  margin-bottom: 18px;\n  border-radius: 50%;\n  background: var(--ck-accent-soft);\n  color: var(--ck-accent-text);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.cp .ck-empty-icon mat-icon {\n  font-size: 42px;\n  width: 42px;\n  height: 42px;\n}\n.cp .ck-lines {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.cp {\n  width: 100%;\n  max-width: 1080px;\n  margin: 0 auto;\n  padding: 8px 0 32px;\n}\n.cp-head {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 16px;\n}\n.cp-heading {\n  flex: 1;\n  min-width: 0;\n}\n.cp-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cp-subtitle {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: #7a8a88;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cp-icon-btn {\n  width: 42px;\n  height: 42px;\n  flex-shrink: 0;\n  border: 1px solid #e6ece9;\n  border-radius: 50%;\n  background: #fff;\n  color: #3a4a48;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.cp-icon-btn mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.cp-icon-btn:hover {\n  background: #f3f6f5;\n}\n.cp-icon-btn:focus-visible {\n  outline: 2px solid var(--ck-accent);\n  outline-offset: 2px;\n}\n.cp-clear {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 38px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 10px;\n  background: none;\n  color: #7a8a88;\n  font-family: var(--font-body);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.cp-clear mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.cp-clear:hover {\n  background: #fdecec;\n  color: #c62828;\n}\n.cp-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 340px;\n  gap: 20px;\n  align-items: start;\n}\n.cp-main {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  min-width: 0;\n}\n.cp-card {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n}\n.cp-form-card {\n  scroll-margin-top: 90px;\n}\n.cp-continue {\n  margin-top: 2px;\n}\n.cp-side {\n  position: sticky;\n  top: calc(var(--ticker-h, 0px) + 84px);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cp-cta {\n  display: flex;\n  flex-direction: column;\n}\n@media (max-width: 860px) {\n  .cp {\n    padding-bottom: 96px;\n  }\n  .cp-layout {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .cp-side {\n    position: static;\n  }\n  .cp-cta {\n    position: fixed;\n    z-index: 90;\n    left: 12px;\n    right: 12px;\n    bottom: calc(72px + env(safe-area-inset-bottom, 0px));\n    padding: 8px;\n    border-radius: 18px;\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(8px);\n    -webkit-backdrop-filter: blur(8px);\n    box-shadow: 0 12px 32px -12px rgba(16, 24, 40, 0.35);\n    animation: cp-up 0.3s ease;\n  }\n  .cp-cta .ck-privacy {\n    display: none;\n  }\n}\n@media (min-width: 769px) and (max-width: 860px) {\n  .cp-cta {\n    bottom: 16px;\n  }\n}\n@media (max-width: 400px) {\n  .cp-title {\n    font-size: 20px;\n  }\n  .cp-clear span {\n    display: none;\n  }\n}\n@keyframes cp-up {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cp-cta {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "src/app/features/shop/cart/cart.component.ts", lineNumber: 27 });
})();
export {
  CartComponent
};
//# debugId=e69761f2-16db-5235-a5ed-21814c5d0321
//# sourceMappingURL=chunk-DJSGMB2I.js.map
