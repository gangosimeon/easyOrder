import {
  MERCHANT_STATUSES,
  ORDER_STATUS_META,
  ShopOrdersService,
  orderId,
  orderReference,
  orderStatusMeta
} from "./chunk-RSWWVAPJ.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-2V4D5XJH.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-7NHOTCMK.js";
import {
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
import "./chunk-ETQMGDTS.js";
import "./chunk-3NRS32SA.js";
import "./chunk-HDTGSNSR.js";
import "./chunk-JSDHMHAJ.js";
import "./chunk-VD5ELKUQ.js";
import {
  MatRipple,
  MatRippleModule
} from "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  computed,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/shared/order-card/order-card.component.ts
function OrderCardComponent_Conditional_2_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 20);
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r1.image)("alt", item_r1.productName);
  }
}
function OrderCardComponent_Conditional_2_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21)(1, "mat-icon");
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd()();
  }
}
function OrderCardComponent_Conditional_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, OrderCardComponent_Conditional_2_For_2_Conditional_0_Template, 1, 2, "img", 20)(1, OrderCardComponent_Conditional_2_For_2_Conditional_1_Template, 3, 0, "span", 21);
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275conditional(item_r1.image ? 0 : 1);
  }
}
function OrderCardComponent_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r1.order().items.length - 4);
  }
}
function OrderCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275repeaterCreate(1, OrderCardComponent_Conditional_2_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, OrderCardComponent_Conditional_2_Conditional_3_Template, 2, 1, "span", 19);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.order().items.slice(0, 4));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.order().items.length > 4 ? 3 : -1);
  }
}
function OrderCardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.order().items[0].image)("alt", ctx_r1.order().items[0].productName);
  }
}
function OrderCardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3)(1, "mat-icon");
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd()();
  }
}
function OrderCardComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 23);
    \u0275\u0275text(3, "\xB7");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.reference());
  }
}
function OrderCardComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 24);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_17_Template_a_click_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.callClient();
      return \u0275\u0275resetView($event.stopPropagation());
    })("keydown.enter", function OrderCardComponent_Conditional_17_Template_a_keydown_enter_2_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "call");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Appeler " + ctx_r1.order().customerPhone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.order().customerPhone, " ");
  }
}
function OrderCardComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9)(1, "mat-icon");
    \u0275\u0275text(2, "two_wheeler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.order().deliveryAddress || "Livraison");
  }
}
function OrderCardComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9)(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Retrait en boutique");
    \u0275\u0275elementEnd()();
  }
}
function OrderCardComponent_Conditional_20_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "em");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("+ ", ctx_r1.order().items.length - 3, " autre", ctx_r1.order().items.length - 3 > 1 ? "s" : "");
  }
}
function OrderCardComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 10)(1, "mat-icon");
    \u0275\u0275text(2, "shopping_bag");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, OrderCardComponent_Conditional_20_Conditional_5_Template, 2, 2, "em");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.itemsPreview(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.order().items.length > 3 ? 5 : -1);
  }
}
function OrderCardComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_27_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    })("keydown.enter", function OrderCardComponent_Conditional_27_Template_div_keydown_enter_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "span", 26)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 27);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_27_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r1.confirmChange());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "check");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 28);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_27_Template_button_click_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r1.cancelChange());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.pendingMeta().color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.pendingMeta().icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.pendingMeta().actionLabel || ctx_r1.pendingMeta().label, " ? ");
  }
}
function OrderCardComponent_Conditional_28_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 35);
    \u0275\u0275text(1, "autorenew");
    \u0275\u0275elementEnd();
  }
}
function OrderCardComponent_Conditional_28_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "done_all");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Livrer");
    \u0275\u0275elementEnd();
  }
}
function OrderCardComponent_Conditional_28_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_28_Conditional_4_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.requestSpecificChange("delivered");
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275conditionalCreate(1, OrderCardComponent_Conditional_28_Conditional_4_Conditional_1_Template, 2, 0, "mat-icon", 35)(2, OrderCardComponent_Conditional_28_Conditional_4_Conditional_2_Template, 4, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 36);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_28_Conditional_4_Template_button_click_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.requestSpecificChange("cancelled");
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.statusUpdating());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.statusUpdating() ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.statusUpdating());
  }
}
function OrderCardComponent_Conditional_28_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 35);
    \u0275\u0275text(1, "autorenew");
    \u0275\u0275elementEnd();
  }
}
function OrderCardComponent_Conditional_28_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.nextMeta().icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.currentMeta().actionLabel);
  }
}
function OrderCardComponent_Conditional_28_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_28_Conditional_5_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.requestChange();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275conditionalCreate(1, OrderCardComponent_Conditional_28_Conditional_5_Conditional_1_Template, 2, 0, "mat-icon", 35)(2, OrderCardComponent_Conditional_28_Conditional_5_Conditional_2_Template, 4, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%pill", ctx_r1.nextMeta().color);
    \u0275\u0275property("disabled", ctx_r1.statusUpdating());
    \u0275\u0275attribute("aria-label", ctx_r1.currentMeta().actionLabel);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.statusUpdating() ? 1 : 2);
  }
}
function OrderCardComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_28_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    })("keydown.enter", function OrderCardComponent_Conditional_28_Template_div_keydown_enter_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "button", 30);
    \u0275\u0275listener("click", function OrderCardComponent_Conditional_28_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openWhatsApp();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 31);
    \u0275\u0275element(3, "path", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, OrderCardComponent_Conditional_28_Conditional_4_Template, 6, 3)(5, OrderCardComponent_Conditional_28_Conditional_5_Template, 3, 5, "button", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.showTwoActions() ? 4 : !ctx_r1.isTerminal() ? 5 : -1);
  }
}
var STATUS_META = ORDER_STATUS_META;
var OrderCardComponent = class _OrderCardComponent {
  constructor() {
    this.order = input.required(
      ...ngDevMode ? [{ debugName: "order" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusColor = input.required(
      ...ngDevMode ? [{ debugName: "statusColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusLabel = input.required(
      ...ngDevMode ? [{ debugName: "statusLabel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.formatDate = input.required(
      ...ngDevMode ? [{ debugName: "formatDate" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fmtPrice = input.required(
      ...ngDevMode ? [{ debugName: "fmtPrice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusUpdating = input(
      false,
      ...ngDevMode ? [{ debugName: "statusUpdating" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.onCall = output();
    this.onWhatsApp = output();
    this.onOpenDetail = output();
    this.onChangeStatus = output();
    this.pendingAction = signal(
      null,
      ...ngDevMode ? [{ debugName: "pendingAction" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirming = computed(
      () => this.pendingAction() !== null,
      ...ngDevMode ? [{ debugName: "confirming" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showTwoActions = computed(
      () => this.order().status === "confirmed",
      ...ngDevMode ? [{ debugName: "showTwoActions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentMeta = computed(
      () => STATUS_META[this.order().status] ?? STATUS_META.pending,
      ...ngDevMode ? [{ debugName: "currentMeta" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.itemsPreview = computed(
      () => this.order().items.slice(0, 3).map((i) => i.quantity > 1 ? `${i.productName} \xD7${i.quantity}` : i.productName).join(", "),
      ...ngDevMode ? [{ debugName: "itemsPreview" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reference = computed(
      () => orderReference(this.order()),
      ...ngDevMode ? [{ debugName: "reference" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unitCount = computed(
      () => this.order().items.reduce((n, i) => n + i.quantity, 0),
      ...ngDevMode ? [{ debugName: "unitCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.nextStatus = computed(
      () => this.currentMeta().next,
      ...ngDevMode ? [{ debugName: "nextStatus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.nextMeta = computed(
      () => {
        const n = this.nextStatus();
        return n ? STATUS_META[n] : null;
      },
      ...ngDevMode ? [{ debugName: "nextMeta" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isTerminal = computed(
      () => !this.showTwoActions() && this.nextStatus() === null,
      ...ngDevMode ? [{ debugName: "isTerminal" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pendingMeta = computed(
      () => {
        const p = this.pendingAction();
        return p ? STATUS_META[p] : null;
      },
      ...ngDevMode ? [{ debugName: "pendingMeta" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  callClient() {
    const phone = this.order().customerPhone;
    if (phone)
      this.onCall.emit(phone);
  }
  openWhatsApp() {
    this.onWhatsApp.emit(this.order());
  }
  openDetail() {
    if (this.pendingAction()) {
      this.pendingAction.set(null);
      return;
    }
    this.onOpenDetail.emit(this.order());
  }
  requestChange() {
    if (this.isTerminal() || this.statusUpdating())
      return;
    this.pendingAction.set(this.nextStatus());
  }
  requestSpecificChange(target) {
    if (this.statusUpdating())
      return;
    this.pendingAction.set(target);
  }
  confirmChange() {
    const id = orderId(this.order());
    const target = this.pendingAction();
    if (!id || !target)
      return;
    this.pendingAction.set(null);
    this.onChangeStatus.emit({ orderId: id, status: target });
  }
  cancelChange() {
    this.pendingAction.set(null);
  }
  static {
    this.\u0275fac = function OrderCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrderCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrderCardComponent, selectors: [["app-order-card"]], inputs: { order: [1, "order"], statusColor: [1, "statusColor"], statusLabel: [1, "statusLabel"], formatDate: [1, "formatDate"], fmtPrice: [1, "fmtPrice"], statusUpdating: [1, "statusUpdating"] }, outputs: { onCall: "onCall", onWhatsApp: "onWhatsApp", onOpenDetail: "onOpenDetail", onChangeStatus: "onChangeStatus" }, decls: 31, vars: 18, consts: [["tabindex", "0", "role", "button", 1, "oc", 3, "click", "keydown.enter"], [1, "oc-thumb"], ["loading", "lazy", 1, "oc-thumb-single", 3, "src", "alt"], [1, "oc-thumb-ph", "oc-thumb-ph--single"], [1, "oc-main"], [1, "oc-title-row"], [1, "oc-name"], [1, "oc-status"], [1, "oc-meta"], [1, "oc-line"], [1, "oc-line", "oc-items"], [1, "oc-side"], [1, "oc-amount"], [1, "oc-amount-value"], [1, "oc-amount-label"], [1, "oc-confirm"], [1, "oc-actions"], ["aria-hidden", "true", 1, "oc-chevron"], [1, "oc-thumb-grid"], [1, "oc-thumb-more"], ["loading", "lazy", 3, "src", "alt"], [1, "oc-thumb-ph"], [1, "oc-ref"], ["aria-hidden", "true", 1, "oc-dot"], [1, "oc-phone", 3, "click", "keydown.enter"], [1, "oc-confirm", 3, "click", "keydown.enter"], [1, "oc-confirm-text"], ["type", "button", "aria-label", "Confirmer", 1, "oc-round", "oc-round--yes", 3, "click"], ["type", "button", "aria-label", "Annuler le changement", 1, "oc-round", "oc-round--no", 3, "click"], [1, "oc-actions", 3, "click", "keydown.enter"], ["type", "button", "matRipple", "", "aria-label", "\xC9crire au client sur WhatsApp", "title", "WhatsApp", 1, "oc-round", "oc-round--wa", 3, "click"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true"], ["d", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"], ["type", "button", "matRipple", "", 1, "oc-pill", 3, "--%NS%pill", "disabled"], ["type", "button", "matRipple", "", "aria-label", "Marquer comme livr\xE9e", 1, "oc-pill", 2, "--pill", "#059669", 3, "click", "disabled"], [1, "oc-spin"], ["type", "button", "matRipple", "", "aria-label", "Annuler la commande", "title", "Annuler la commande", 1, "oc-pill", "oc-pill--ghost", 2, "--pill", "#dc2626", 3, "click", "disabled"], ["type", "button", "matRipple", "", 1, "oc-pill", 3, "click", "disabled"]], template: function OrderCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "article", 0);
        \u0275\u0275listener("click", function OrderCardComponent_Template_article_click_0_listener() {
          return ctx.openDetail();
        })("keydown.enter", function OrderCardComponent_Template_article_keydown_enter_0_listener() {
          return ctx.openDetail();
        });
        \u0275\u0275elementStart(1, "div", 1);
        \u0275\u0275conditionalCreate(2, OrderCardComponent_Conditional_2_Template, 4, 1)(3, OrderCardComponent_Conditional_3_Template, 1, 2, "img", 2)(4, OrderCardComponent_Conditional_4_Template, 3, 0, "span", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 4)(6, "div", 5)(7, "h3", 6);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 7)(10, "mat-icon");
        \u0275\u0275text(11);
        \u0275\u0275elementEnd();
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "p", 8);
        \u0275\u0275conditionalCreate(14, OrderCardComponent_Conditional_14_Template, 4, 1);
        \u0275\u0275elementStart(15, "span");
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, OrderCardComponent_Conditional_17_Template, 6, 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(18, OrderCardComponent_Conditional_18_Template, 5, 1, "p", 9)(19, OrderCardComponent_Conditional_19_Template, 5, 0, "p", 9);
        \u0275\u0275conditionalCreate(20, OrderCardComponent_Conditional_20_Template, 6, 2, "p", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 11)(22, "div", 12)(23, "span", 13);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span", 14);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(27, OrderCardComponent_Conditional_27_Template, 11, 4, "div", 15)(28, OrderCardComponent_Conditional_28_Template, 6, 1, "div", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "mat-icon", 17);
        \u0275\u0275text(30, "chevron_right");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%st", ctx.currentMeta().color)("--%NS%st-soft", ctx.currentMeta().soft);
        \u0275\u0275attribute("aria-label", "Commande " + ctx.reference() + " de " + (ctx.order().customerName || "client") + ", " + ctx.currentMeta().label);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.order().items.length > 1 ? 2 : ctx.order().items[0]?.image ? 3 : 4);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.order().customerName || "Client");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.currentMeta().icon);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.currentMeta().label, " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.reference() ? 14 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.formatDate()(ctx.order().createdAt));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.order().customerPhone ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.order().deliveryMode === "delivery" ? 18 : ctx.order().deliveryMode === "pickup" ? 19 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.order().items.length > 0 ? 20 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.fmtPrice()(ctx.order().total));
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2("", ctx.unitCount(), " article", ctx.unitCount() > 1 ? "s" : "");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.confirming() ? 27 : 28);
      }
    }, dependencies: [MatIconModule, MatIcon, MatButtonModule, MatRippleModule, MatRipple], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.oc[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: 72px minmax(0, 1fr) auto 20px;\n  align-items: center;\n  gap: 16px;\n  padding: 14px 14px 14px 18px;\n  background: #fff;\n  border: 1px solid #e8edf0;\n  border-radius: 16px;\n  cursor: pointer;\n  overflow: hidden;\n  transition:\n    box-shadow 0.2s ease,\n    border-color 0.2s ease,\n    transform 0.2s ease;\n}\n.oc[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 10px 26px -16px rgba(16, 24, 40, 0.35);\n}\n.oc[_ngcontent-%COMP%]:hover   .oc-chevron[_ngcontent-%COMP%] {\n  transform: translateX(2px);\n  color: #6b7a80;\n}\n.oc[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%st);\n  outline-offset: 2px;\n}\n.oc-thumb[_ngcontent-%COMP%] {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #f3f6f7;\n}\n.oc-thumb-single[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.oc-thumb-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-auto-rows: 1fr;\n  gap: 2px;\n  width: 100%;\n  height: 100%;\n}\n.oc-thumb-grid[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.oc-thumb-ph[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #eef2f4;\n  color: #a3b1bc;\n}\n.oc-thumb-ph[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.oc-thumb-ph--single[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n.oc-thumb-ph--single[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.oc-thumb-more[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 4px;\n  bottom: 4px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: rgba(16, 24, 40, 0.75);\n  color: #fff;\n  font-size: 10.5px;\n  font-weight: 800;\n}\n.oc-main[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.oc-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.oc-name[_ngcontent-%COMP%] {\n  margin: 0;\n  min-width: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 900;\n  color: #14232a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.oc-status[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 24px;\n  padding: 0 9px 0 7px;\n  border-radius: 999px;\n  background: var(--%NS%st-soft);\n  color: var(--%NS%st);\n  font-size: 12px;\n  font-weight: 800;\n}\n.oc-status[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.oc-meta[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 6px;\n  font-size: 12.5px;\n  color: #7a878d;\n}\n.oc-ref[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    "SF Mono",\n    Consolas,\n    monospace;\n  font-weight: 700;\n  color: #4b5a60;\n}\n.oc-dot[_ngcontent-%COMP%] {\n  color: #c5ced2;\n}\n.oc-phone[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  color: #0f7a55;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n}\n.oc-phone[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.oc-phone[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.oc-line[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  min-width: 0;\n  font-size: 13px;\n  color: #4b5a60;\n}\n.oc-line[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n  color: #98a5ab;\n}\n.oc-line[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.oc-line[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  font-weight: 700;\n  color: #7a878d;\n}\n.oc-side[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.oc-amount[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  min-width: 112px;\n}\n.oc-amount-value[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 900;\n  color: #14232a;\n  white-space: nowrap;\n}\n.oc-amount-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #8a969b;\n}\n.oc-actions[_ngcontent-%COMP%], \n.oc-confirm[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 156px;\n  justify-content: flex-end;\n}\n.oc-round[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  border: 1px solid #e3e9ec;\n  background: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n}\n.oc-round[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n}\n.oc-round[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.oc-round--wa[_ngcontent-%COMP%] {\n  color: #1fa855;\n}\n.oc-round--%NS%wa[_ngcontent-%COMP%]:hover {\n  background: #e9f9ef;\n  border-color: #bfe9cf;\n}\n.oc-round--yes[_ngcontent-%COMP%] {\n  background: #059669;\n  border-color: #059669;\n  color: #fff;\n}\n.oc-round--%NS%yes[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n}\n.oc-round--no[_ngcontent-%COMP%] {\n  color: #5b6a70;\n}\n.oc-round--%NS%no[_ngcontent-%COMP%]:hover {\n  background: #f3f6f7;\n}\n.oc-round[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%st);\n  outline-offset: 2px;\n}\n.oc-pill[_ngcontent-%COMP%] {\n  height: 40px;\n  padding: 0 14px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border: none;\n  border-radius: 999px;\n  background: var(--%NS%pill);\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: filter 0.15s ease;\n}\n.oc-pill[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.oc-pill[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.93);\n}\n.oc-pill[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: progress;\n}\n.oc-pill[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%pill);\n  outline-offset: 2px;\n}\n.oc-pill--ghost[_ngcontent-%COMP%] {\n  width: 40px;\n  padding: 0;\n  justify-content: center;\n  background: #fff;\n  color: var(--%NS%pill);\n  border: 1px solid color-mix(in srgb, var(--%NS%pill) 35%, #fff);\n}\n.oc-pill--%NS%ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: none;\n  background: color-mix(in srgb, var(--%NS%pill) 8%, #fff);\n}\n.oc-confirm-text[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.oc-confirm-text[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.oc-chevron[_ngcontent-%COMP%] {\n  color: #b7c2c7;\n  transition: transform 0.15s ease, color 0.15s ease;\n}\n.oc-spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_oc-spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_oc-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 1100px) {\n  .oc-amount[_ngcontent-%COMP%] {\n    min-width: 0;\n  }\n  .oc-actions[_ngcontent-%COMP%], \n   .oc-confirm[_ngcontent-%COMP%] {\n    min-width: 0;\n  }\n  .oc-side[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n}\n@media (max-width: 720px) {\n  .oc[_ngcontent-%COMP%] {\n    grid-template-columns: 60px minmax(0, 1fr);\n    gap: 10px 12px;\n    padding: 12px 12px 12px 16px;\n  }\n  .oc-thumb[_ngcontent-%COMP%] {\n    width: 60px;\n    height: 60px;\n    align-self: start;\n  }\n  .oc-chevron[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .oc-side[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n    justify-content: space-between;\n    padding-top: 10px;\n    border-top: 1px dashed #e3e9ec;\n  }\n  .oc-amount[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .oc-amount-value[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n  .oc-name[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n@media (max-width: 380px) {\n  .oc-pill[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .oc-pill[_ngcontent-%COMP%] {\n    width: 40px;\n    padding: 0;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=order-card.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderCardComponent, [{
    type: Component,
    args: [{ selector: "app-order-card", standalone: true, imports: [MatIconModule, MatButtonModule, MatRippleModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<article class="oc" [style.--st]="currentMeta().color" [style.--st-soft]="currentMeta().soft"
         (click)="openDetail()" (keydown.enter)="openDetail()" tabindex="0" role="button"
         [attr.aria-label]="'Commande ' + reference() + ' de ' + (order().customerName || 'client') + ', ' + currentMeta().label">

  <!-- Miniature(s) -->
  <div class="oc-thumb">
    @if (order().items.length > 1) {
      <div class="oc-thumb-grid">
        @for (item of order().items.slice(0, 4); track $index) {
          @if (item.image) {
            <img [src]="item.image" [alt]="item.productName" loading="lazy" />
          } @else {
            <span class="oc-thumb-ph"><mat-icon>inventory_2</mat-icon></span>
          }
        }
      </div>
      @if (order().items.length > 4) {
        <span class="oc-thumb-more">+{{ order().items.length - 4 }}</span>
      }
    } @else if (order().items[0]?.image) {
      <img class="oc-thumb-single" [src]="order().items[0].image" [alt]="order().items[0].productName" loading="lazy" />
    } @else {
      <span class="oc-thumb-ph oc-thumb-ph--single"><mat-icon>inventory_2</mat-icon></span>
    }
  </div>

  <!-- Client, r\xE9f\xE9rence, r\xE9ception, articles -->
  <div class="oc-main">
    <div class="oc-title-row">
      <h3 class="oc-name">{{ order().customerName || 'Client' }}</h3>
      <span class="oc-status">
        <mat-icon>{{ currentMeta().icon }}</mat-icon>
        {{ currentMeta().label }}
      </span>
    </div>

    <p class="oc-meta">
      @if (reference()) {
        <span class="oc-ref">{{ reference() }}</span>
        <span class="oc-dot" aria-hidden="true">\xB7</span>
      }
      <span>{{ formatDate()(order().createdAt) }}</span>
      @if (order().customerPhone) {
        <span class="oc-dot" aria-hidden="true">\xB7</span>
        <a class="oc-phone" (click)="callClient(); $event.stopPropagation()" (keydown.enter)="$event.stopPropagation()"
           [attr.aria-label]="'Appeler ' + order().customerPhone">
          <mat-icon>call</mat-icon>{{ order().customerPhone }}
        </a>
      }
    </p>

    @if (order().deliveryMode === 'delivery') {
      <p class="oc-line"><mat-icon>two_wheeler</mat-icon><span>{{ order().deliveryAddress || 'Livraison' }}</span></p>
    } @else if (order().deliveryMode === 'pickup') {
      <p class="oc-line"><mat-icon>storefront</mat-icon><span>Retrait en boutique</span></p>
    }

    @if (order().items.length > 0) {
      <p class="oc-line oc-items">
        <mat-icon>shopping_bag</mat-icon>
        <span>
          {{ itemsPreview() }}
          @if (order().items.length > 3) {
            <em>+ {{ order().items.length - 3 }} autre{{ order().items.length - 3 > 1 ? 's' : '' }}</em>
          }
        </span>
      </p>
    }
  </div>

  <!-- Montant + actions -->
  <div class="oc-side">
    <div class="oc-amount">
      <span class="oc-amount-value">{{ fmtPrice()(order().total) }}</span>
      <span class="oc-amount-label">{{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }}</span>
    </div>

    @if (confirming()) {
      <!-- Confirmation du changement de statut -->
      <div class="oc-confirm" (click)="$event.stopPropagation()" (keydown.enter)="$event.stopPropagation()">
        <span class="oc-confirm-text" [style.color]="pendingMeta()!.color">
          <mat-icon>{{ pendingMeta()!.icon }}</mat-icon>
          {{ pendingMeta()!.actionLabel || pendingMeta()!.label }} ?
        </span>
        <button type="button" class="oc-round oc-round--yes" (click)="$event.stopPropagation(); confirmChange()" aria-label="Confirmer">
          <mat-icon>check</mat-icon>
        </button>
        <button type="button" class="oc-round oc-round--no" (click)="$event.stopPropagation(); cancelChange()" aria-label="Annuler le changement">
          <mat-icon>close</mat-icon>
        </button>
      </div>
    } @else {
      <div class="oc-actions" (click)="$event.stopPropagation()" (keydown.enter)="$event.stopPropagation()">
        <button type="button" class="oc-round oc-round--wa" matRipple
                (click)="openWhatsApp(); $event.stopPropagation()" aria-label="\xC9crire au client sur WhatsApp" title="WhatsApp">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </button>

        @if (showTwoActions()) {
          <button type="button" class="oc-pill" matRipple style="--pill: #059669"
                  [disabled]="statusUpdating()"
                  (click)="requestSpecificChange('delivered'); $event.stopPropagation()"
                  aria-label="Marquer comme livr\xE9e">
            @if (statusUpdating()) {
              <mat-icon class="oc-spin">autorenew</mat-icon>
            } @else {
              <mat-icon>done_all</mat-icon><span>Livrer</span>
            }
          </button>
          <button type="button" class="oc-pill oc-pill--ghost" matRipple style="--pill: #dc2626"
                  [disabled]="statusUpdating()"
                  (click)="requestSpecificChange('cancelled'); $event.stopPropagation()"
                  aria-label="Annuler la commande" title="Annuler la commande">
            <mat-icon>close</mat-icon>
          </button>
        } @else if (!isTerminal()) {
          <button type="button" class="oc-pill" matRipple
                  [style.--pill]="nextMeta()!.color"
                  [disabled]="statusUpdating()"
                  (click)="requestChange(); $event.stopPropagation()"
                  [attr.aria-label]="currentMeta().actionLabel">
            @if (statusUpdating()) {
              <mat-icon class="oc-spin">autorenew</mat-icon>
            } @else {
              <mat-icon>{{ nextMeta()!.icon }}</mat-icon><span>{{ currentMeta().actionLabel }}</span>
            }
          </button>
        }
      </div>
    }
  </div>

  <mat-icon class="oc-chevron" aria-hidden="true">chevron_right</mat-icon>
</article>
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/order-card/order-card.component.scss */\n:host {\n  display: block;\n}\n.oc {\n  position: relative;\n  display: grid;\n  grid-template-columns: 72px minmax(0, 1fr) auto 20px;\n  align-items: center;\n  gap: 16px;\n  padding: 14px 14px 14px 18px;\n  background: #fff;\n  border: 1px solid #e8edf0;\n  border-radius: 16px;\n  cursor: pointer;\n  overflow: hidden;\n  transition:\n    box-shadow 0.2s ease,\n    border-color 0.2s ease,\n    transform 0.2s ease;\n}\n.oc:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 10px 26px -16px rgba(16, 24, 40, 0.35);\n}\n.oc:hover .oc-chevron {\n  transform: translateX(2px);\n  color: #6b7a80;\n}\n.oc:focus-visible {\n  outline: 2px solid var(--st);\n  outline-offset: 2px;\n}\n.oc-thumb {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #f3f6f7;\n}\n.oc-thumb-single {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.oc-thumb-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-auto-rows: 1fr;\n  gap: 2px;\n  width: 100%;\n  height: 100%;\n}\n.oc-thumb-grid img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.oc-thumb-ph {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #eef2f4;\n  color: #a3b1bc;\n}\n.oc-thumb-ph mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.oc-thumb-ph--single {\n  width: 100%;\n  height: 100%;\n}\n.oc-thumb-ph--single mat-icon {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.oc-thumb-more {\n  position: absolute;\n  right: 4px;\n  bottom: 4px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: rgba(16, 24, 40, 0.75);\n  color: #fff;\n  font-size: 10.5px;\n  font-weight: 800;\n}\n.oc-main {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.oc-title-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.oc-name {\n  margin: 0;\n  min-width: 0;\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 900;\n  color: #14232a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.oc-status {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 24px;\n  padding: 0 9px 0 7px;\n  border-radius: 999px;\n  background: var(--st-soft);\n  color: var(--st);\n  font-size: 12px;\n  font-weight: 800;\n}\n.oc-status mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.oc-meta {\n  margin: 0;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 6px;\n  font-size: 12.5px;\n  color: #7a878d;\n}\n.oc-ref {\n  font-family:\n    ui-monospace,\n    "SF Mono",\n    Consolas,\n    monospace;\n  font-weight: 700;\n  color: #4b5a60;\n}\n.oc-dot {\n  color: #c5ced2;\n}\n.oc-phone {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  color: #0f7a55;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n}\n.oc-phone mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.oc-phone:hover {\n  text-decoration: underline;\n}\n.oc-line {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  min-width: 0;\n  font-size: 13px;\n  color: #4b5a60;\n}\n.oc-line mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n  color: #98a5ab;\n}\n.oc-line span {\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.oc-line em {\n  font-style: normal;\n  font-weight: 700;\n  color: #7a878d;\n}\n.oc-side {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.oc-amount {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  min-width: 112px;\n}\n.oc-amount-value {\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 900;\n  color: #14232a;\n  white-space: nowrap;\n}\n.oc-amount-label {\n  font-size: 12px;\n  color: #8a969b;\n}\n.oc-actions,\n.oc-confirm {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 156px;\n  justify-content: flex-end;\n}\n.oc-round {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  border: 1px solid #e3e9ec;\n  background: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n}\n.oc-round svg {\n  width: 20px;\n  height: 20px;\n}\n.oc-round mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.oc-round--wa {\n  color: #1fa855;\n}\n.oc-round--wa:hover {\n  background: #e9f9ef;\n  border-color: #bfe9cf;\n}\n.oc-round--yes {\n  background: #059669;\n  border-color: #059669;\n  color: #fff;\n}\n.oc-round--yes:hover {\n  filter: brightness(0.94);\n}\n.oc-round--no {\n  color: #5b6a70;\n}\n.oc-round--no:hover {\n  background: #f3f6f7;\n}\n.oc-round:focus-visible {\n  outline: 2px solid var(--st);\n  outline-offset: 2px;\n}\n.oc-pill {\n  height: 40px;\n  padding: 0 14px;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border: none;\n  border-radius: 999px;\n  background: var(--pill);\n  color: #fff;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: filter 0.15s ease;\n}\n.oc-pill mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.oc-pill:hover:not(:disabled) {\n  filter: brightness(0.93);\n}\n.oc-pill:disabled {\n  opacity: 0.6;\n  cursor: progress;\n}\n.oc-pill:focus-visible {\n  outline: 2px solid var(--pill);\n  outline-offset: 2px;\n}\n.oc-pill--ghost {\n  width: 40px;\n  padding: 0;\n  justify-content: center;\n  background: #fff;\n  color: var(--pill);\n  border: 1px solid color-mix(in srgb, var(--pill) 35%, #fff);\n}\n.oc-pill--ghost:hover:not(:disabled) {\n  filter: none;\n  background: color-mix(in srgb, var(--pill) 8%, #fff);\n}\n.oc-confirm-text {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.oc-confirm-text mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.oc-chevron {\n  color: #b7c2c7;\n  transition: transform 0.15s ease, color 0.15s ease;\n}\n.oc-spin {\n  animation: oc-spin 1s linear infinite;\n}\n@keyframes oc-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 1100px) {\n  .oc-amount {\n    min-width: 0;\n  }\n  .oc-actions,\n  .oc-confirm {\n    min-width: 0;\n  }\n  .oc-side {\n    gap: 12px;\n  }\n}\n@media (max-width: 720px) {\n  .oc {\n    grid-template-columns: 60px minmax(0, 1fr);\n    gap: 10px 12px;\n    padding: 12px 12px 12px 16px;\n  }\n  .oc-thumb {\n    width: 60px;\n    height: 60px;\n    align-self: start;\n  }\n  .oc-chevron {\n    display: none;\n  }\n  .oc-side {\n    grid-column: 1/-1;\n    justify-content: space-between;\n    padding-top: 10px;\n    border-top: 1px dashed #e3e9ec;\n  }\n  .oc-amount {\n    align-items: flex-start;\n  }\n  .oc-amount-value {\n    font-size: 17px;\n  }\n  .oc-name {\n    font-size: 15px;\n  }\n}\n@media (max-width: 380px) {\n  .oc-pill span {\n    display: none;\n  }\n  .oc-pill {\n    width: 40px;\n    padding: 0;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=order-card.component.css.map */\n'] }]
  }], null, { order: [{ type: Input, args: [{ isSignal: true, alias: "order", required: true }] }], statusColor: [{ type: Input, args: [{ isSignal: true, alias: "statusColor", required: true }] }], statusLabel: [{ type: Input, args: [{ isSignal: true, alias: "statusLabel", required: true }] }], formatDate: [{ type: Input, args: [{ isSignal: true, alias: "formatDate", required: true }] }], fmtPrice: [{ type: Input, args: [{ isSignal: true, alias: "fmtPrice", required: true }] }], statusUpdating: [{ type: Input, args: [{ isSignal: true, alias: "statusUpdating", required: false }] }], onCall: [{ type: Output, args: ["onCall"] }], onWhatsApp: [{ type: Output, args: ["onWhatsApp"] }], onOpenDetail: [{ type: Output, args: ["onOpenDetail"] }], onChangeStatus: [{ type: Output, args: ["onChangeStatus"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrderCardComponent, { className: "OrderCardComponent", filePath: "src/app/shared/order-card/order-card.component.ts", lineNumber: 20 });
})();

// src/app/core/utils/geststock-order.util.ts
var ERROR_CODE = /^[A-Z][A-Z0-9_]{0,63}$/;
function geststockOrderNotice(g, now = /* @__PURE__ */ new Date()) {
  if (!g)
    return null;
  switch (g.transmission) {
    case "TO_SEND":
      return { label: "Envoi \xE0 GestStock en cours", tone: "info" };
    case "ABANDONED":
      return { label: "Non transmise \xE0 GestStock (annul\xE9e avant l\u2019envoi)", tone: "neutral" };
    case "FAILED": {
      const code = g.lastError && ERROR_CODE.test(g.lastError) ? ` (${g.lastError})` : "";
      return { label: `Refus\xE9e par GestStock${code}`, tone: "danger" };
    }
  }
  if (g.cancelRequested && g.status === "RESERVED") {
    return { label: "Annulation en cours dans GestStock", tone: "info" };
  }
  switch (g.status) {
    case null:
    case void 0:
      return { label: "Transmise \xE0 GestStock", tone: "info" };
    case "RESERVED": {
      const expires = g.reservationExpiresAt ? new Date(g.reservationExpiresAt) : null;
      if (expires && !isNaN(expires.getTime())) {
        if (expires.getTime() <= now.getTime()) {
          return { label: "R\xE9servation GestStock expir\xE9e", tone: "warning" };
        }
        const time = expires.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
        return { label: `Stock r\xE9serv\xE9 dans GestStock jusqu\u2019\xE0 ${time}`, tone: "success" };
      }
      return { label: "Stock r\xE9serv\xE9 dans GestStock", tone: "success" };
    }
    case "REJECTED_STOCK":
      return { label: "Rupture de stock confirm\xE9e par GestStock", tone: "danger" };
    case "CANCELLED":
      return { label: "Annul\xE9e dans GestStock", tone: "neutral" };
    case "EXPIRED":
      return { label: "R\xE9servation GestStock expir\xE9e", tone: "warning" };
    case "CONVERTED":
      return { label: "Vente enregistr\xE9e dans GestStock", tone: "success" };
    case "NOT_FOUND":
      return { label: "Introuvable dans GestStock", tone: "danger" };
    default:
      return { label: `\xC9tat GestStock : ${g.status}`, tone: "neutral" };
  }
}

// src/app/shared/order-detail-drawer/order-detail-drawer.component.ts
var _forTrack0 = ($index, $item) => $item.value;
function OrderDetailDrawerComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.fullDate);
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon");
    \u0275\u0275text(2, "two_wheeler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5, "Livraison");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" \xB7 ", ctx_r1.order.deliveryAddress || "adresse non pr\xE9cis\xE9e");
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5, "Retrait en boutique");
    \u0275\u0275elementEnd()()();
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "mat-icon");
    \u0275\u0275text(2, "sticky_note_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.order.note);
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31)(1, "mat-icon");
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const notice_r3 = ctx;
    \u0275\u0275classMap(notice_r3.tone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", notice_r3.label, " ");
  }
}
function OrderDetailDrawerComponent_Conditional_0_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_For_48_Template_button_click_0_listener() {
      const s_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectStatus(s_r5.value));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%tile", s_r5.color)("--%NS%tile-soft", s_r5.soft);
    \u0275\u0275classProp("active", ctx_r1.order.status === s_r5.value);
    \u0275\u0275property("disabled", ctx_r1.order.status === s_r5.value);
    \u0275\u0275attribute("aria-checked", ctx_r1.order.status === s_r5.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r5.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r5.label);
  }
}
function OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 39);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const item_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openZoom(item_r7.image));
    });
    \u0275\u0275element(1, "img", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", "Agrandir la photo de " + item_r7.productName);
    \u0275\u0275advance();
    \u0275\u0275property("src", item_r7.image)("alt", item_r7.productName);
  }
}
function OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34)(1, "mat-icon");
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd()();
  }
}
function OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("/ ", item_r7.unit);
  }
}
function OrderDetailDrawerComponent_Conditional_0_For_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 27);
    \u0275\u0275conditionalCreate(1, OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_1_Template, 2, 3, "button", 33)(2, OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_2_Template, 3, 0, "span", 34);
    \u0275\u0275elementStart(3, "div", 35)(4, "span", 36);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 37);
    \u0275\u0275text(7);
    \u0275\u0275conditionalCreate(8, OrderDetailDrawerComponent_Conditional_0_For_57_Conditional_8_Template, 2, 1, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 38);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.image ? 1 : 2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r7.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", item_r7.quantity, " \xD7 ", ctx_r1.fmtPrice(item_r7.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.unit ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.fmtPrice(item_r7.price * item_r7.quantity));
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_4_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.prevImage($event));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "chevron_left");
    \u0275\u0275elementEnd()();
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_6_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.nextImage($event));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "chevron_right");
    \u0275\u0275elementEnd()();
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_7_For_2_Template_span_click_0_listener() {
      const $index_r12 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.zoomedIndex = $index_r12);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const $index_r12 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("od-lightbox-dot--active", $index_r12 === ctx_r1.zoomedIndex);
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_7_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275repeaterCreate(1, OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_7_For_2_Template, 1, 2, "span", 50, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.zoomedImages);
  }
}
function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeZoom());
    });
    \u0275\u0275elementStart(1, "button", 42);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeZoom());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_4_Template, 3, 0, "button", 43);
    \u0275\u0275elementStart(5, "img", 44);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Conditional_63_Template_img_click_5_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_6_Template, 3, 0, "button", 45);
    \u0275\u0275conditionalCreate(7, OrderDetailDrawerComponent_Conditional_0_Conditional_63_Conditional_7_Template, 3, 0, "div", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.zoomedIndex > 0 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.zoomedImage);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.zoomedIndex < ctx_r1.zoomedImages.length - 1 ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.zoomedImages.length > 1 ? 7 : -1);
  }
}
function OrderDetailDrawerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 1);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.stopProp($event));
    });
    \u0275\u0275elementStart(2, "header", 2)(3, "div", 3)(4, "p", 4)(5, "mat-icon");
    \u0275\u0275text(6, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, OrderDetailDrawerComponent_Conditional_0_Conditional_9_Template, 4, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "h2", 5);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 6)(13, "mat-icon");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 7);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(17, "mat-icon");
    \u0275\u0275text(18, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 8)(20, "div", 9)(21, "section", 10)(22, "div", 11)(23, "p", 12);
    \u0275\u0275text(24, "Client");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 13)(26, "mat-icon");
    \u0275\u0275text(27, "call");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "a", 14);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Template_a_click_28_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.callClient());
    });
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(30, OrderDetailDrawerComponent_Conditional_0_Conditional_30_Template, 7, 1, "div", 13)(31, OrderDetailDrawerComponent_Conditional_0_Conditional_31_Template, 6, 0, "div", 13);
    \u0275\u0275conditionalCreate(32, OrderDetailDrawerComponent_Conditional_0_Conditional_32_Template, 5, 1, "div", 15);
    \u0275\u0275elementStart(33, "div", 16)(34, "button", 17);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Template_button_click_34_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.callClient());
    });
    \u0275\u0275elementStart(35, "mat-icon");
    \u0275\u0275text(36, "call");
    \u0275\u0275elementEnd();
    \u0275\u0275text(37, " Appeler ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 18);
    \u0275\u0275listener("click", function OrderDetailDrawerComponent_Conditional_0_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openWhatsApp());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(39, "svg", 19);
    \u0275\u0275element(40, "path", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275text(41, " WhatsApp ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(42, OrderDetailDrawerComponent_Conditional_0_Conditional_42_Template, 4, 3, "p", 21);
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(43, "div", 11)(44, "p", 12);
    \u0275\u0275text(45, "Changer le statut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 22);
    \u0275\u0275repeaterCreate(47, OrderDetailDrawerComponent_Conditional_0_For_48_Template, 5, 10, "button", 23, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "section", 10)(50, "div", 24)(51, "p", 12);
    \u0275\u0275text(52, " Articles ");
    \u0275\u0275elementStart(53, "span", 25);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(55, "ul", 26);
    \u0275\u0275repeaterCreate(56, OrderDetailDrawerComponent_Conditional_0_For_57_Template, 11, 6, "li", 27, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "div", 28)(59, "span");
    \u0275\u0275text(60, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "strong");
    \u0275\u0275text(62);
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275conditionalCreate(63, OrderDetailDrawerComponent_Conditional_0_Conditional_63_Template, 8, 4, "div", 29);
  }
  if (rf & 2) {
    let tmp_12_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%st", ctx_r1.meta.color)("--%NS%st-soft", ctx_r1.meta.soft);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Commande ", ctx_r1.displayOrderId || "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.fullDate ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.order.customerName || "Client");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.meta.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.statusLabel || ctx_r1.meta.label, " ");
    \u0275\u0275advance(13);
    \u0275\u0275property("href", "tel:" + (ctx_r1.order.customerPhone || ""), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.order.customerPhone || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.order.deliveryMode === "delivery" ? 30 : ctx_r1.order.deliveryMode === "pickup" ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.order.note ? 32 : -1);
    \u0275\u0275advance(10);
    \u0275\u0275conditional((tmp_12_0 = ctx_r1.geststockNotice) ? 42 : -1, tmp_12_0);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.statuses);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.unitCount);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.order.items);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.fmtPrice(ctx_r1.order.total));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.zoomedImage ? 63 : -1);
  }
}
var OrderDetailDrawerComponent = class _OrderDetailDrawerComponent {
  constructor() {
    this._order = null;
    this.statusColor = "";
    this.statusLabel = "";
    this.formatDate = () => "";
    this.fmtPrice = () => "";
    this.closed = new EventEmitter();
    this.statusChanged = new EventEmitter();
    this.zoomedImages = [];
    this.zoomedIndex = 0;
    this.selectedItemIndex = 0;
    this.statuses = MERCHANT_STATUSES.map((value) => __spreadValues({ value }, ORDER_STATUS_META[value]));
  }
  set order(val) {
    this._order = val;
    this.selectedItemIndex = 0;
  }
  get order() {
    return this._order;
  }
  get zoomedImage() {
    return this.zoomedImages.length > 0 ? this.zoomedImages[this.zoomedIndex] : null;
  }
  get itemImages() {
    return this.order?.items.filter((i) => !!i.image).map((i) => i.image) ?? [];
  }
  get heroImage() {
    const images = this.itemImages;
    return images[this.selectedItemIndex] ?? images[0] ?? null;
  }
  selectHeroImage(i) {
    this.selectedItemIndex = i;
  }
  openZoom(src) {
    this.zoomedImages = this.itemImages;
    this.zoomedIndex = Math.max(0, this.zoomedImages.indexOf(src));
  }
  closeZoom() {
    this.zoomedImages = [];
    this.zoomedIndex = 0;
  }
  prevImage(e) {
    e.stopPropagation();
    if (this.zoomedIndex > 0)
      this.zoomedIndex--;
  }
  nextImage(e) {
    e.stopPropagation();
    if (this.zoomedIndex < this.zoomedImages.length - 1)
      this.zoomedIndex++;
  }
  get geststockNotice() {
    return geststockOrderNotice(this.order?.geststock);
  }
  /** Référence courte : l'API renvoie l'identifiant en `_id` ou en `id`. */
  get displayOrderId() {
    return orderReference(this.order);
  }
  get meta() {
    return orderStatusMeta(this.order?.status);
  }
  get unitCount() {
    return this.order?.items.reduce((n, i) => n + i.quantity, 0) ?? 0;
  }
  /** Date et heure complètes de la commande. */
  get fullDate() {
    const d = this.order ? new Date(this.order.createdAt) : null;
    return d && !Number.isNaN(d.getTime()) ? d.toLocaleString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
  }
  close() {
    this.closed.emit();
  }
  stopProp(e) {
    e.stopPropagation();
  }
  callClient() {
    const phone = this.order?.customerPhone;
    if (!phone)
      return;
    window.open(`tel:${phone.replace(/[\s\-\+]/g, "")}`, "_self");
  }
  openWhatsApp() {
    const order = this.order;
    if (!order)
      return;
    const id = orderId(order);
    const lines = order.items.map((i) => `\u2022 *${i.productName}* \xD7${i.quantity} \u2014 ${this.fmtPrice(i.price * i.quantity)}`).join("\n");
    const msg = `\u{1F6D2} *Commande #${id.slice(-6)}*
Client : ${order.customerName}
T\xE9l : ${order.customerPhone}
` + (order.deliveryMode === "delivery" ? `Livraison : ${order.deliveryAddress}
` : "") + (order.deliveryMode === "pickup" ? `Retrait en boutique
` : "") + `\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
${lines}
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F4B0} *Total : ${this.fmtPrice(order.total)}*
Statut : ${this.statusLabel}`;
    window.open(`https://wa.me/${order.customerPhone?.replace(/[\s\-\+]/g, "") ?? ""}?text=${encodeURIComponent(msg)}`, "_blank");
  }
  selectStatus(status) {
    if (this.order?.status === status)
      return;
    const id = orderId(this.order);
    if (!id)
      return;
    this.statusChanged.emit({ orderId: id, status });
    this.closed.emit();
  }
  static {
    this.\u0275fac = function OrderDetailDrawerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrderDetailDrawerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrderDetailDrawerComponent, selectors: [["app-order-detail-drawer"]], inputs: { order: "order", statusColor: "statusColor", statusLabel: "statusLabel", formatDate: "formatDate", fmtPrice: "fmtPrice" }, outputs: { closed: "closed", statusChanged: "statusChanged" }, decls: 1, vars: 1, consts: [["aria-hidden", "true", 1, "od-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "od-title", 1, "od-sheet", 3, "click"], [1, "od-head"], [1, "od-head-text"], [1, "od-ref"], ["id", "od-title", 1, "od-title"], [1, "od-status"], ["type", "button", "aria-label", "Fermer", 1, "od-close", 3, "click"], [1, "od-scroll"], [1, "od-grid"], [1, "od-col"], [1, "od-card"], [1, "od-card-title"], [1, "od-info"], [1, "od-info-link", 3, "click", "href"], [1, "od-info", "od-info--note"], [1, "od-contact"], ["type", "button", 1, "od-btn", "od-btn--call", 3, "click"], ["type", "button", 1, "od-btn", "od-btn--wa", 3, "click"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true"], ["d", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"], ["data-test", "geststock-order", 1, "od-geststock", 3, "class"], ["role", "radiogroup", "aria-label", "Statut de la commande", 1, "od-status-grid"], ["type", "button", "role", "radio", 1, "od-tile", 3, "active", "--%NS%tile", "--%NS%tile-soft", "disabled"], [1, "od-card", "od-card--items"], [1, "od-count"], [1, "od-items"], [1, "od-item"], [1, "od-total"], [1, "od-lightbox"], ["aria-hidden", "true", 1, "od-sep"], ["data-test", "geststock-order", 1, "od-geststock"], ["type", "button", "role", "radio", 1, "od-tile", 3, "click", "disabled"], ["type", "button", 1, "od-item-img"], [1, "od-item-img", "od-item-img--ph"], [1, "od-item-info"], [1, "od-item-name"], [1, "od-item-meta"], [1, "od-item-price"], ["type", "button", 1, "od-item-img", 3, "click"], ["loading", "lazy", 3, "src", "alt"], [1, "od-lightbox", 3, "click"], ["aria-label", "Fermer l'aper\xE7u", 1, "od-lightbox-close", 3, "click"], ["aria-label", "Photo pr\xE9c\xE9dente", 1, "od-lightbox-nav", "od-lightbox-nav--prev"], ["alt", "Aper\xE7u", 1, "od-lightbox-img", 3, "click", "src"], ["aria-label", "Photo suivante", 1, "od-lightbox-nav", "od-lightbox-nav--next"], [1, "od-lightbox-dots"], ["aria-label", "Photo pr\xE9c\xE9dente", 1, "od-lightbox-nav", "od-lightbox-nav--prev", 3, "click"], ["aria-label", "Photo suivante", 1, "od-lightbox-nav", "od-lightbox-nav--next", 3, "click"], [1, "od-lightbox-dots", 3, "click"], [1, "od-lightbox-dot", 3, "od-lightbox-dot--active"], [1, "od-lightbox-dot", 3, "click"]], template: function OrderDetailDrawerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, OrderDetailDrawerComponent_Conditional_0_Template, 64, 17);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.order ? 0 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon, MatButtonModule, MatRippleModule], styles: ['@charset "UTF-8";\n\n\n.od-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  background: rgba(16, 24, 40, 0.48);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: _ngcontent-%COMP%_od-fade-in 0.2s ease;\n}\n.od-sheet[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 1001;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-height: 92dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #f5f7f8;\n  border-radius: 24px 24px 0 0;\n  box-shadow: 0 -12px 40px rgba(16, 24, 40, 0.22);\n  font-family: var(--%NS%font-body);\n  animation: _ngcontent-%COMP%_od-slide-up 0.32s cubic-bezier(0.32, 0.72, 0.24, 1);\n}\n.od-head[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 18px 16px 16px 20px;\n  background: #fff;\n  border-bottom: 1px solid #e8edf0;\n}\n.od-head-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.od-ref[_ngcontent-%COMP%] {\n  margin: 0 0 2px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 6px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #7a878d;\n}\n.od-ref[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.od-sep[_ngcontent-%COMP%] {\n  color: #c5ced2;\n}\n.od-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 900;\n  line-height: 1.2;\n  color: #14232a;\n  overflow-wrap: anywhere;\n}\n.od-status[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 12px 0 9px;\n  border-radius: 999px;\n  background: var(--%NS%st-soft);\n  color: var(--%NS%st);\n  font-size: 13px;\n  font-weight: 800;\n}\n.od-status[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.od-close[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f1f4f5;\n  color: #3a474c;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease, transform 0.15s ease;\n}\n.od-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.od-close[_ngcontent-%COMP%]:hover {\n  background: #e6ebed;\n  transform: rotate(90deg);\n}\n.od-close[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%st);\n  outline-offset: 2px;\n}\n.od-scroll[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 16px;\n  scrollbar-width: thin;\n  scrollbar-color: #d3dbdf transparent;\n}\n.od-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 14px;\n}\n.od-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  min-width: 0;\n}\n.od-card[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e8edf0;\n}\n.od-card-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: #7a878d;\n}\n.od-count[_ngcontent-%COMP%] {\n  min-width: 22px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  background: #eef2f4;\n  color: #4b5a60;\n  font-size: 11.5px;\n  letter-spacing: 0;\n  text-align: center;\n}\n.od-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 10px;\n  font-size: 14px;\n  line-height: 1.45;\n  color: #2c3a40;\n  overflow-wrap: anywhere;\n}\n.od-info[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n  color: #98a5ab;\n  margin-top: 1px;\n}\n.od-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.od-info--note[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #fff9e8;\n  color: #6b5313;\n}\n.od-info--note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #c59a1c;\n}\n.od-info-link[_ngcontent-%COMP%] {\n  color: #0f7a55;\n  font-weight: 700;\n  text-decoration: none;\n}\n.od-info-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.od-contact[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-top: 14px;\n}\n.od-btn[_ngcontent-%COMP%] {\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  border-radius: 12px;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease, background 0.15s ease;\n}\n.od-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.od-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 19px;\n  height: 19px;\n}\n.od-btn--call[_ngcontent-%COMP%] {\n  border: 1px solid #dfe6e9;\n  background: #fff;\n  color: #2c3a40;\n}\n.od-btn--%NS%call[_ngcontent-%COMP%]:hover {\n  background: #f3f6f7;\n}\n.od-btn--wa[_ngcontent-%COMP%] {\n  border: none;\n  background: #25d366;\n  color: #fff;\n}\n.od-btn--%NS%wa[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n}\n.od-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%st);\n  outline-offset: 2px;\n}\n.od-geststock[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.od-geststock[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.od-geststock.info[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n.od-geststock.success[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n}\n.od-geststock.warning[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #b45309;\n}\n.od-geststock.danger[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n.od-status-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.od-tile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 46px;\n  padding: 0 12px;\n  border: 1.5px solid #e3e9ec;\n  border-radius: 12px;\n  background: #fff;\n  color: #3a474c;\n  font-family: var(--%NS%font-body);\n  font-size: 14px;\n  font-weight: 700;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    color 0.15s ease;\n}\n.od-tile[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--%NS%tile);\n}\n.od-tile[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%tile);\n  background: var(--%NS%tile-soft);\n}\n.od-tile[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%tile);\n  outline-offset: 2px;\n}\n.od-tile.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%tile);\n  background: var(--%NS%tile);\n  color: #fff;\n  cursor: default;\n}\n.od-tile.active[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: inherit;\n}\n.od-items[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n}\n.od-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid #eef2f4;\n}\n.od-item[_ngcontent-%COMP%]:first-child {\n  padding-top: 0;\n}\n.od-item-img[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  flex-shrink: 0;\n  padding: 0;\n  border: none;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #f1f4f5;\n  cursor: zoom-in;\n}\n.od-item-img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.2s ease;\n}\n.od-item-img[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n}\n.od-item-img[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%st);\n  outline-offset: 2px;\n}\n.od-item-img--ph[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #a3b1bc;\n  cursor: default;\n}\n.od-item-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.od-item-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #14232a;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.od-item-meta[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #7a878d;\n}\n.od-item-price[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 14.5px;\n  font-weight: 900;\n  color: #14232a;\n  white-space: nowrap;\n}\n.od-total[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  padding-top: 14px;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: #3a474c;\n}\n.od-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 900;\n  color: #14232a;\n}\n@media (min-width: 720px) {\n  .od-sheet[_ngcontent-%COMP%] {\n    top: 50%;\n    left: 50%;\n    right: auto;\n    bottom: auto;\n    transform: translate(-50%, -50%);\n    width: min(920px, 94vw);\n    max-height: min(720px, 90dvh);\n    border-radius: 22px;\n    box-shadow: 0 30px 80px -20px rgba(16, 24, 40, 0.45);\n    animation: _ngcontent-%COMP%_od-pop-in 0.24s ease;\n  }\n  .od-head[_ngcontent-%COMP%] {\n    padding: 20px 20px 18px 24px;\n  }\n  .od-scroll[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .od-grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);\n    gap: 16px;\n  }\n}\n@media (max-width: 420px) {\n  .od-head[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .od-head-text[_ngcontent-%COMP%] {\n    flex-basis: calc(100% - 52px);\n  }\n  .od-status[_ngcontent-%COMP%] {\n    order: 3;\n  }\n  .od-title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .od-sheet[_ngcontent-%COMP%], \n   .od-backdrop[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.od-lightbox[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 2000;\n  background: rgba(10, 10, 18, 0.62);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: _ngcontent-%COMP%_od-fade-in 0.18s ease;\n  cursor: zoom-out;\n}\n.od-lightbox-img[_ngcontent-%COMP%] {\n  max-width: min(88vw, 580px);\n  max-height: 78vh;\n  border-radius: 20px;\n  object-fit: contain;\n  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.45);\n  animation: _ngcontent-%COMP%_od-zoom-in 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);\n  cursor: default;\n}\n.od-lightbox-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  right: 16px;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.od-lightbox-close[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.32);\n}\n.od-lightbox-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.od-lightbox-nav[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 46px;\n  height: 46px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s, transform 0.15s;\n}\n.od-lightbox-nav[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.32);\n}\n.od-lightbox-nav[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.od-lightbox-nav--prev[_ngcontent-%COMP%] {\n  left: 16px;\n}\n.od-lightbox-nav--%NS%prev[_ngcontent-%COMP%]:hover {\n  transform: translateY(-50%) translateX(-2px);\n}\n.od-lightbox-nav--next[_ngcontent-%COMP%] {\n  right: 16px;\n}\n.od-lightbox-nav--%NS%next[_ngcontent-%COMP%]:hover {\n  transform: translateY(-50%) translateX(2px);\n}\n.od-lightbox-dots[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.od-lightbox-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.4);\n  cursor: pointer;\n  transition: background 0.2s, transform 0.2s;\n}\n.od-lightbox-dot--active[_ngcontent-%COMP%] {\n  background: #fff;\n  transform: scale(1.35);\n}\n@keyframes _ngcontent-%COMP%_od-zoom-in {\n  from {\n    transform: scale(0.65);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_od-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_od-slide-up {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_od-pop-in {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -47%) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n/*# sourceMappingURL=order-detail-drawer.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderDetailDrawerComponent, [{
    type: Component,
    args: [{ selector: "app-order-detail-drawer", standalone: true, imports: [MatIconModule, MatButtonModule, MatRippleModule], changeDetection: ChangeDetectionStrategy.Eager, template: `@if (order) {
  <!-- Fond -->
  <div class="od-backdrop" (click)="close()" aria-hidden="true"></div>

  <!-- Fiche -->
  <div class="od-sheet" (click)="stopProp($event)" role="dialog" aria-modal="true" aria-labelledby="od-title"
       [style.--st]="meta.color" [style.--st-soft]="meta.soft">

    <!-- En-t\xEAte -->
    <header class="od-head">
      <div class="od-head-text">
        <p class="od-ref">
          <mat-icon>receipt_long</mat-icon>
          <span>Commande {{ displayOrderId || '' }}</span>
          @if (fullDate) {
            <span class="od-sep" aria-hidden="true">\xB7</span>
            <span>{{ fullDate }}</span>
          }
        </p>
        <h2 class="od-title" id="od-title">{{ order.customerName || 'Client' }}</h2>
      </div>
      <span class="od-status">
        <mat-icon>{{ meta.icon }}</mat-icon>
        {{ statusLabel || meta.label }}
      </span>
      <button type="button" class="od-close" (click)="close()" aria-label="Fermer">
        <mat-icon>close</mat-icon>
      </button>
    </header>

    <!-- Contenu d\xE9filant -->
    <div class="od-scroll">
      <div class="od-grid">

        <!-- Colonne client -->
        <section class="od-col">
          <div class="od-card">
            <p class="od-card-title">Client</p>
            <div class="od-info">
              <mat-icon>call</mat-icon>
              <a class="od-info-link" [href]="'tel:' + (order.customerPhone || '')"
                 (click)="$event.preventDefault(); callClient()">{{ order.customerPhone || '\u2014' }}</a>
            </div>
            @if (order.deliveryMode === 'delivery') {
              <div class="od-info">
                <mat-icon>two_wheeler</mat-icon>
                <span><strong>Livraison</strong> \xB7 {{ order.deliveryAddress || 'adresse non pr\xE9cis\xE9e' }}</span>
              </div>
            } @else if (order.deliveryMode === 'pickup') {
              <div class="od-info">
                <mat-icon>storefront</mat-icon>
                <span><strong>Retrait en boutique</strong></span>
              </div>
            }
            @if (order.note) {
              <div class="od-info od-info--note">
                <mat-icon>sticky_note_2</mat-icon>
                <span>{{ order.note }}</span>
              </div>
            }
            <div class="od-contact">
              <button type="button" class="od-btn od-btn--call" (click)="callClient()">
                <mat-icon>call</mat-icon> Appeler
              </button>
              <button type="button" class="od-btn od-btn--wa" (click)="openWhatsApp()">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </button>
            </div>
          </div>

          @if (geststockNotice; as notice) {
            <p class="od-geststock" [class]="notice.tone" data-test="geststock-order">
              <mat-icon>inventory_2</mat-icon>
              {{ notice.label }}
            </p>
          }

          <!-- Statut -->
          <div class="od-card">
            <p class="od-card-title">Changer le statut</p>
            <div class="od-status-grid" role="radiogroup" aria-label="Statut de la commande">
              @for (s of statuses; track s.value) {
                <button type="button" class="od-tile" role="radio"
                        [class.active]="order.status === s.value"
                        [attr.aria-checked]="order.status === s.value"
                        [style.--tile]="s.color" [style.--tile-soft]="s.soft"
                        [disabled]="order.status === s.value"
                        (click)="selectStatus(s.value)">
                  <mat-icon>{{ s.icon }}</mat-icon>
                  <span>{{ s.label }}</span>
                </button>
              }
            </div>
          </div>
        </section>

        <!-- Colonne articles -->
        <section class="od-col">
          <div class="od-card od-card--items">
            <p class="od-card-title">
              Articles
              <span class="od-count">{{ unitCount }}</span>
            </p>
            <ul class="od-items">
              @for (item of order.items; track $index) {
                <li class="od-item">
                  @if (item.image) {
                    <button type="button" class="od-item-img" (click)="openZoom(item.image)"
                            [attr.aria-label]="'Agrandir la photo de ' + item.productName">
                      <img [src]="item.image" [alt]="item.productName" loading="lazy" />
                    </button>
                  } @else {
                    <span class="od-item-img od-item-img--ph"><mat-icon>inventory_2</mat-icon></span>
                  }
                  <div class="od-item-info">
                    <span class="od-item-name">{{ item.productName }}</span>
                    <span class="od-item-meta">
                      {{ item.quantity }} \xD7 {{ fmtPrice(item.price) }}@if (item.unit) { <span>/ {{ item.unit }}</span>}
                    </span>
                  </div>
                  <span class="od-item-price">{{ fmtPrice(item.price * item.quantity) }}</span>
                </li>
              }
            </ul>
            <div class="od-total">
              <span>Total</span>
              <strong>{{ fmtPrice(order.total) }}</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Agrandissement des photos \u2500\u2500 -->
  @if (zoomedImage) {
    <div class="od-lightbox" (click)="closeZoom()">
      <button class="od-lightbox-close" (click)="closeZoom()" aria-label="Fermer l'aper\xE7u">
        <mat-icon>close</mat-icon>
      </button>

      @if (zoomedIndex > 0) {
        <button class="od-lightbox-nav od-lightbox-nav--prev" (click)="prevImage($event)" aria-label="Photo pr\xE9c\xE9dente">
          <mat-icon>chevron_left</mat-icon>
        </button>
      }

      <img class="od-lightbox-img" [src]="zoomedImage" alt="Aper\xE7u" (click)="$event.stopPropagation()" />

      @if (zoomedIndex < zoomedImages.length - 1) {
        <button class="od-lightbox-nav od-lightbox-nav--next" (click)="nextImage($event)" aria-label="Photo suivante">
          <mat-icon>chevron_right</mat-icon>
        </button>
      }

      @if (zoomedImages.length > 1) {
        <div class="od-lightbox-dots" (click)="$event.stopPropagation()">
          @for (img of zoomedImages; track $index) {
            <span class="od-lightbox-dot" [class.od-lightbox-dot--active]="$index === zoomedIndex"
              (click)="zoomedIndex = $index"></span>
          }
        </div>
      }
    </div>
  }
}
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/order-detail-drawer/order-detail-drawer.component.scss */\n.od-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  background: rgba(16, 24, 40, 0.48);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: od-fade-in 0.2s ease;\n}\n.od-sheet {\n  position: fixed;\n  z-index: 1001;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-height: 92dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #f5f7f8;\n  border-radius: 24px 24px 0 0;\n  box-shadow: 0 -12px 40px rgba(16, 24, 40, 0.22);\n  font-family: var(--font-body);\n  animation: od-slide-up 0.32s cubic-bezier(0.32, 0.72, 0.24, 1);\n}\n.od-head {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 18px 16px 16px 20px;\n  background: #fff;\n  border-bottom: 1px solid #e8edf0;\n}\n.od-head-text {\n  flex: 1;\n  min-width: 0;\n}\n.od-ref {\n  margin: 0 0 2px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 6px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #7a878d;\n}\n.od-ref mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.od-sep {\n  color: #c5ced2;\n}\n.od-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 900;\n  line-height: 1.2;\n  color: #14232a;\n  overflow-wrap: anywhere;\n}\n.od-status {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 12px 0 9px;\n  border-radius: 999px;\n  background: var(--st-soft);\n  color: var(--st);\n  font-size: 13px;\n  font-weight: 800;\n}\n.od-status mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.od-close {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f1f4f5;\n  color: #3a474c;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease, transform 0.15s ease;\n}\n.od-close mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.od-close:hover {\n  background: #e6ebed;\n  transform: rotate(90deg);\n}\n.od-close:focus-visible {\n  outline: 2px solid var(--st);\n  outline-offset: 2px;\n}\n.od-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 16px;\n  scrollbar-width: thin;\n  scrollbar-color: #d3dbdf transparent;\n}\n.od-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 14px;\n}\n.od-col {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  min-width: 0;\n}\n.od-card {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e8edf0;\n}\n.od-card-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: #7a878d;\n}\n.od-count {\n  min-width: 22px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  background: #eef2f4;\n  color: #4b5a60;\n  font-size: 11.5px;\n  letter-spacing: 0;\n  text-align: center;\n}\n.od-info {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-bottom: 10px;\n  font-size: 14px;\n  line-height: 1.45;\n  color: #2c3a40;\n  overflow-wrap: anywhere;\n}\n.od-info mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n  color: #98a5ab;\n  margin-top: 1px;\n}\n.od-info strong {\n  font-weight: 700;\n}\n.od-info--note {\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #fff9e8;\n  color: #6b5313;\n}\n.od-info--note mat-icon {\n  color: #c59a1c;\n}\n.od-info-link {\n  color: #0f7a55;\n  font-weight: 700;\n  text-decoration: none;\n}\n.od-info-link:hover {\n  text-decoration: underline;\n}\n.od-contact {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-top: 14px;\n}\n.od-btn {\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  border-radius: 12px;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease, background 0.15s ease;\n}\n.od-btn mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.od-btn svg {\n  width: 19px;\n  height: 19px;\n}\n.od-btn--call {\n  border: 1px solid #dfe6e9;\n  background: #fff;\n  color: #2c3a40;\n}\n.od-btn--call:hover {\n  background: #f3f6f7;\n}\n.od-btn--wa {\n  border: none;\n  background: #25d366;\n  color: #fff;\n}\n.od-btn--wa:hover {\n  filter: brightness(0.94);\n}\n.od-btn:focus-visible {\n  outline: 2px solid var(--st);\n  outline-offset: 2px;\n}\n.od-geststock {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.od-geststock mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.od-geststock.info {\n  background: #eff6ff;\n  color: #1d4ed8;\n}\n.od-geststock.success {\n  background: #ecfdf5;\n  color: #047857;\n}\n.od-geststock.warning {\n  background: #fffbeb;\n  color: #b45309;\n}\n.od-geststock.danger {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n.od-status-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.od-tile {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 46px;\n  padding: 0 12px;\n  border: 1.5px solid #e3e9ec;\n  border-radius: 12px;\n  background: #fff;\n  color: #3a474c;\n  font-family: var(--font-body);\n  font-size: 14px;\n  font-weight: 700;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    color 0.15s ease;\n}\n.od-tile mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--tile);\n}\n.od-tile:hover:not(:disabled) {\n  border-color: var(--tile);\n  background: var(--tile-soft);\n}\n.od-tile:focus-visible {\n  outline: 2px solid var(--tile);\n  outline-offset: 2px;\n}\n.od-tile.active {\n  border-color: var(--tile);\n  background: var(--tile);\n  color: #fff;\n  cursor: default;\n}\n.od-tile.active mat-icon {\n  color: inherit;\n}\n.od-items {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n}\n.od-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid #eef2f4;\n}\n.od-item:first-child {\n  padding-top: 0;\n}\n.od-item-img {\n  width: 56px;\n  height: 56px;\n  flex-shrink: 0;\n  padding: 0;\n  border: none;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #f1f4f5;\n  cursor: zoom-in;\n}\n.od-item-img img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.2s ease;\n}\n.od-item-img:hover img {\n  transform: scale(1.06);\n}\n.od-item-img:focus-visible {\n  outline: 2px solid var(--st);\n  outline-offset: 2px;\n}\n.od-item-img--ph {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #a3b1bc;\n  cursor: default;\n}\n.od-item-info {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.od-item-name {\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #14232a;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.od-item-meta {\n  font-size: 12.5px;\n  color: #7a878d;\n}\n.od-item-price {\n  font-family: var(--font-display);\n  font-size: 14.5px;\n  font-weight: 900;\n  color: #14232a;\n  white-space: nowrap;\n}\n.od-total {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  padding-top: 14px;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: #3a474c;\n}\n.od-total strong {\n  font-size: 22px;\n  font-weight: 900;\n  color: #14232a;\n}\n@media (min-width: 720px) {\n  .od-sheet {\n    top: 50%;\n    left: 50%;\n    right: auto;\n    bottom: auto;\n    transform: translate(-50%, -50%);\n    width: min(920px, 94vw);\n    max-height: min(720px, 90dvh);\n    border-radius: 22px;\n    box-shadow: 0 30px 80px -20px rgba(16, 24, 40, 0.45);\n    animation: od-pop-in 0.24s ease;\n  }\n  .od-head {\n    padding: 20px 20px 18px 24px;\n  }\n  .od-scroll {\n    padding: 20px;\n  }\n  .od-grid {\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);\n    gap: 16px;\n  }\n}\n@media (max-width: 420px) {\n  .od-head {\n    flex-wrap: wrap;\n  }\n  .od-head-text {\n    flex-basis: calc(100% - 52px);\n  }\n  .od-status {\n    order: 3;\n  }\n  .od-title {\n    font-size: 20px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .od-sheet,\n  .od-backdrop {\n    animation: none;\n  }\n}\n.od-lightbox {\n  position: fixed;\n  inset: 0;\n  z-index: 2000;\n  background: rgba(10, 10, 18, 0.62);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: od-fade-in 0.18s ease;\n  cursor: zoom-out;\n}\n.od-lightbox-img {\n  max-width: min(88vw, 580px);\n  max-height: 78vh;\n  border-radius: 20px;\n  object-fit: contain;\n  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.45);\n  animation: od-zoom-in 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);\n  cursor: default;\n}\n.od-lightbox-close {\n  position: absolute;\n  top: 16px;\n  right: 16px;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.od-lightbox-close:hover {\n  background: rgba(255, 255, 255, 0.32);\n}\n.od-lightbox-close mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.od-lightbox-nav {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 46px;\n  height: 46px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s, transform 0.15s;\n}\n.od-lightbox-nav:hover {\n  background: rgba(255, 255, 255, 0.32);\n}\n.od-lightbox-nav mat-icon {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.od-lightbox-nav--prev {\n  left: 16px;\n}\n.od-lightbox-nav--prev:hover {\n  transform: translateY(-50%) translateX(-2px);\n}\n.od-lightbox-nav--next {\n  right: 16px;\n}\n.od-lightbox-nav--next:hover {\n  transform: translateY(-50%) translateX(2px);\n}\n.od-lightbox-dots {\n  position: absolute;\n  bottom: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.od-lightbox-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.4);\n  cursor: pointer;\n  transition: background 0.2s, transform 0.2s;\n}\n.od-lightbox-dot--active {\n  background: #fff;\n  transform: scale(1.35);\n}\n@keyframes od-zoom-in {\n  from {\n    transform: scale(0.65);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@keyframes od-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes od-slide-up {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n@keyframes od-pop-in {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -47%) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n/*# sourceMappingURL=order-detail-drawer.component.css.map */\n'] }]
  }], null, { order: [{
    type: Input
  }], statusColor: [{
    type: Input
  }], statusLabel: [{
    type: Input
  }], formatDate: [{
    type: Input
  }], fmtPrice: [{
    type: Input
  }], closed: [{
    type: Output
  }], statusChanged: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrderDetailDrawerComponent, { className: "OrderDetailDrawerComponent", filePath: "src/app/shared/order-detail-drawer/order-detail-drawer.component.ts", lineNumber: 19 });
})();

// src/app/features/admin/shop-orders/shop-orders.component.ts
var _forTrack02 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item._id || $index;
function ShopOrdersComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function ShopOrdersComponent_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSearchChange(""));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ShopOrdersComponent_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function ShopOrdersComponent_For_20_Template_button_click_0_listener() {
      const s_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusChange(s_r4.value));
    });
    \u0275\u0275element(1, "span", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%chip", s_r4.color)("--%NS%chip-soft", s_r4.soft);
    \u0275\u0275classProp("active", ctx_r1.statusValue === s_r4.value);
    \u0275\u0275attribute("aria-checked", ctx_r1.statusValue === s_r4.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r4.plural, " ");
  }
}
function ShopOrdersComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "mat-icon", 20);
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 21);
    \u0275\u0275listener("click", function ShopOrdersComponent_Conditional_21_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.manualRefresh());
    });
    \u0275\u0275text(5, "R\xE9essayer");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function ShopOrdersComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "mat-spinner", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Chargement...");
    \u0275\u0275elementEnd()();
  }
}
function ShopOrdersComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "mat-icon", 23);
    \u0275\u0275text(2, "search_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 24);
    \u0275\u0275listener("click", function ShopOrdersComponent_Conditional_23_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(6, "Effacer la recherche");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Aucune commande ne correspond \xE0 \xAB ", ctx_r1.searchValue, " \xBB");
  }
}
function ShopOrdersComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "mat-icon", 25);
    \u0275\u0275text(2, "receipt_long");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Aucune commande");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Vos commandes WhatsApp appara\xEEtront ici.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 26);
    \u0275\u0275listener("click", function ShopOrdersComponent_Conditional_24_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.manualRefresh());
    });
    \u0275\u0275elementStart(8, "mat-icon");
    \u0275\u0275text(9, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " Actualiser ");
    \u0275\u0275elementEnd()();
  }
}
function ShopOrdersComponent_Conditional_25_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-order-card", 31);
    \u0275\u0275listener("onCall", function ShopOrdersComponent_Conditional_25_For_2_Template_app_order_card_onCall_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onCallClient($event));
    })("onWhatsApp", function ShopOrdersComponent_Conditional_25_For_2_Template_app_order_card_onWhatsApp_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onOpenWhatsApp($event));
    })("onOpenDetail", function ShopOrdersComponent_Conditional_25_For_2_Template_app_order_card_onOpenDetail_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onOpenDetail($event));
    })("onChangeStatus", function ShopOrdersComponent_Conditional_25_For_2_Template_app_order_card_onChangeStatus_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onChangeStatus($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("order", order_r9)("statusColor", ctx_r1.getStatusColor(order_r9.status))("statusLabel", ctx_r1.getStatusLabel(order_r9.status))("formatDate", ctx_r1.formatDate)("fmtPrice", ctx_r1.fmtPrice);
  }
}
function ShopOrdersComponent_Conditional_25_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "mat-spinner", 32);
    \u0275\u0275elementEnd();
  }
}
function ShopOrdersComponent_Conditional_25_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "button", 33);
    \u0275\u0275listener("click", function ShopOrdersComponent_Conditional_25_Conditional_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadNext());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "expand_more");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" Charger plus (", ctx_r1.orders().length, " / ", ctx_r1.totalCount(), ") ");
  }
}
function ShopOrdersComponent_Conditional_25_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "span");
    \u0275\u0275text(2, "Fin des commandes");
    \u0275\u0275elementEnd()();
  }
}
function ShopOrdersComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275repeaterCreate(1, ShopOrdersComponent_Conditional_25_For_2_Template, 1, 5, "app-order-card", 28, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ShopOrdersComponent_Conditional_25_Conditional_3_Template, 2, 0, "div", 29)(4, ShopOrdersComponent_Conditional_25_Conditional_4_Template, 5, 2, "div", 29);
    \u0275\u0275conditionalCreate(5, ShopOrdersComponent_Conditional_25_Conditional_5_Template, 3, 0, "div", 30);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredOrders());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.loading() ? 3 : ctx_r1.hasMore() ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.loading() && !ctx_r1.hasMore() && ctx_r1.filteredOrders().length > 0 ? 5 : -1);
  }
}
function ShopOrdersComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "mat-icon", 23);
    \u0275\u0275text(2, "search_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Aucun r\xE9sultat pour cette recherche");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 24);
    \u0275\u0275listener("click", function ShopOrdersComponent_Conditional_26_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearFilters());
    });
    \u0275\u0275text(6, "R\xE9initialiser les filtres");
    \u0275\u0275elementEnd()();
  }
}
var ShopOrdersComponent = class _ShopOrdersComponent {
  constructor() {
    this.ordersService = inject(ShopOrdersService);
    this.searchValue = "";
    this.statusValue = "";
    this.loading = this.ordersService.loading;
    this.error = this.ordersService.error;
    this.orders = this.ordersService.orders;
    this.filteredOrders = this.ordersService.filteredOrders;
    this.hasMore = this.ordersService.hasMore;
    this.totalCount = this.ordersService.totalCount;
    this.displayCount = this.ordersService.displayCount;
    this.statusFilters = MERCHANT_STATUSES.map((value) => __spreadValues({ value }, ORDER_STATUS_META[value]));
    this.selectedOrder = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedOrder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedOrderStatusColor = computed(
      () => {
        const o = this.selectedOrder();
        return o ? this.ordersService.getStatusColor(o.status) : "";
      },
      ...ngDevMode ? [{ debugName: "selectedOrderStatusColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedOrderStatusLabel = computed(
      () => {
        const o = this.selectedOrder();
        return o ? this.ordersService.getStatusLabel(o.status) : "";
      },
      ...ngDevMode ? [{ debugName: "selectedOrderStatusLabel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.getStatusColor = (status) => {
      return this.ordersService.getStatusColor(status);
    };
    this.getStatusLabel = (status) => {
      return this.ordersService.getStatusLabel(status);
    };
    this.formatDate = (dateStr) => {
      return this.ordersService.formatDate(dateStr);
    };
    this.fmtPrice = (price) => {
      return this.ordersService.fmt(price);
    };
  }
  // ── Initialization ───────────────────────────────────────────────────────
  ngOnInit() {
  }
  // ── Load More ─────────────────────────────────────────────────────────
  loadNext() {
    this.ordersService.loadNext();
  }
  // ── Filter Actions ─────────────────────────────────────────────────────
  onSearchChange(value) {
    this.searchValue = value;
    this.ordersService.onSearchChange(value);
  }
  onStatusChange(value) {
    this.statusValue = value;
    this.ordersService.onStatusChange(value);
  }
  clearFilters() {
    this.searchValue = "";
    this.statusValue = "";
    this.ordersService.clearFilters();
  }
  manualRefresh() {
    this.ordersService.manualRefresh();
  }
  // ── Order Actions ───────────────────────────────────────────────────────
  onCallClient(phone) {
    window.open(this.ordersService.buildCallUrl(phone), "_self");
  }
  onOpenWhatsApp(order) {
    const url = this.ordersService.buildWhatsAppUrl(order);
    window.open(url, "_blank");
  }
  onOpenDetail(order) {
    this.selectedOrder.set(order);
  }
  closeOrderDetail() {
    this.selectedOrder.set(null);
  }
  // Le service met la commande à jour dans la liste : pas de rechargement
  // complet, qui renverrait le commerçant en haut de la liste.
  onStatusChangedFromDrawer(data) {
    this.ordersService.updateOrderStatus(data.orderId, data.status).subscribe((updated) => {
      this.selectedOrder.update((o) => o ? __spreadValues(__spreadValues({}, o), updated) : o);
    });
  }
  onChangeStatus(data) {
    this.ordersService.updateOrderStatus(data.orderId, data.status).subscribe();
  }
  static {
    this.\u0275fac = function ShopOrdersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopOrdersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShopOrdersComponent, selectors: [["app-shop-orders"]], decls: 28, vars: 21, consts: [[1, "shop-orders-container"], [1, "orders-header"], [1, "page-title"], [1, "stats"], ["type", "button", "matRipple", "", "aria-label", "Actualiser les commandes", "title", "Actualiser", 1, "refresh-btn", 3, "click"], [1, "filters-bar"], [1, "filter-item"], ["type", "search", "placeholder", "Rechercher un client, un t\xE9l\xE9phone\u2026", "aria-label", "Rechercher une commande", 1, "search-input", 3, "ngModelChange", "ngModel"], ["type", "button", "aria-label", "Effacer la recherche", 1, "search-clear"], ["role", "radiogroup", "aria-label", "Filtrer par statut", 1, "status-chips"], ["type", "button", "role", "radio", 1, "status-chip", "status-chip--all", 3, "click"], ["type", "button", "role", "radio", 1, "status-chip", 3, "active", "--%NS%chip", "--%NS%chip-soft"], [1, "error-banner"], [1, "loading-state"], [1, "no-results"], [1, "empty-state"], [3, "closed", "statusChanged", "order", "statusColor", "statusLabel", "formatDate", "fmtPrice"], ["type", "button", "aria-label", "Effacer la recherche", 1, "search-clear", 3, "click"], ["type", "button", "role", "radio", 1, "status-chip", 3, "click"], [1, "status-dot"], [1, "error-icon"], [1, "retry-btn", 3, "click"], ["diameter", "32", "strokeWidth", "3"], [1, "no-results-icon"], [1, "reset-btn", 3, "click"], [1, "empty-icon"], [1, "refresh-btn-primary", 3, "click"], [1, "orders-list"], [3, "order", "statusColor", "statusLabel", "formatDate", "fmtPrice"], [1, "loading-more"], [1, "end-list"], [3, "onCall", "onWhatsApp", "onOpenDetail", "onChangeStatus", "order", "statusColor", "statusLabel", "formatDate", "fmtPrice"], ["diameter", "24", "strokeWidth", "3"], [1, "load-more-btn", 3, "click"]], template: function ShopOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1", 2);
        \u0275\u0275text(4, "Mes commandes");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "button", 4);
        \u0275\u0275listener("click", function ShopOrdersComponent_Template_button_click_7_listener() {
          return ctx.manualRefresh();
        });
        \u0275\u0275elementStart(8, "mat-icon");
        \u0275\u0275text(9, "refresh");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 5)(11, "label", 6)(12, "mat-icon");
        \u0275\u0275text(13, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "input", 7);
        \u0275\u0275controlCreate();
        \u0275\u0275twoWayListener("ngModelChange", function ShopOrdersComponent_Template_input_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.searchValue, $event) || (ctx.searchValue = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function ShopOrdersComponent_Template_input_ngModelChange_14_listener($event) {
          return ctx.onSearchChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(15, ShopOrdersComponent_Conditional_15_Template, 3, 0, "button", 8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 9)(17, "button", 10);
        \u0275\u0275listener("click", function ShopOrdersComponent_Template_button_click_17_listener() {
          return ctx.onStatusChange("");
        });
        \u0275\u0275text(18, " Toutes ");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(19, ShopOrdersComponent_For_20_Template, 3, 8, "button", 11, _forTrack02);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(21, ShopOrdersComponent_Conditional_21_Template, 6, 1, "div", 12);
        \u0275\u0275conditionalCreate(22, ShopOrdersComponent_Conditional_22_Template, 4, 0, "div", 13);
        \u0275\u0275conditionalCreate(23, ShopOrdersComponent_Conditional_23_Template, 7, 1, "div", 14);
        \u0275\u0275conditionalCreate(24, ShopOrdersComponent_Conditional_24_Template, 11, 0, "div", 15);
        \u0275\u0275conditionalCreate(25, ShopOrdersComponent_Conditional_25_Template, 6, 2);
        \u0275\u0275conditionalCreate(26, ShopOrdersComponent_Conditional_26_Template, 7, 0, "div", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "app-order-detail-drawer", 16);
        \u0275\u0275listener("closed", function ShopOrdersComponent_Template_app_order_detail_drawer_closed_27_listener() {
          return ctx.closeOrderDetail();
        })("statusChanged", function ShopOrdersComponent_Template_app_order_detail_drawer_statusChanged_27_listener($event) {
          return ctx.onStatusChangedFromDrawer($event);
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate3(" ", ctx.displayCount(), " sur ", ctx.totalCount(), " commande", ctx.totalCount() > 1 ? "s" : "", " ");
        \u0275\u0275advance();
        \u0275\u0275classProp("spinning", ctx.loading());
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.searchValue);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.searchValue ? 15 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("active", !ctx.statusValue);
        \u0275\u0275attribute("aria-checked", !ctx.statusValue);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.statusFilters);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 21 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() && ctx.orders().length === 0 ? 22 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() && ctx.orders().length === 0 && ctx.searchValue ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() && ctx.orders().length === 0 && !ctx.searchValue ? 24 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.orders().length > 0 ? 25 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() && ctx.orders().length > 0 && ctx.filteredOrders().length === 0 ? 26 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("order", ctx.selectedOrder())("statusColor", ctx.selectedOrderStatusColor())("statusLabel", ctx.selectedOrderStatusLabel())("formatDate", ctx.formatDate)("fmtPrice", ctx.fmtPrice);
      }
    }, dependencies: [
      FormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      NgModel,
      MatIconModule,
      MatIcon,
      MatButtonModule,
      MatProgressSpinnerModule,
      MatProgressSpinner,
      OrderCardComponent,
      OrderDetailDrawerComponent
    ], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.shop-orders-container[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  padding: 16px;\n}\n.orders-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 16px;\n}\n.page-title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #111827;\n  margin: 0;\n  letter-spacing: -0.3px;\n  line-height: 1.2;\n}\n.stats[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n  font-weight: 500;\n}\n.refresh-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 50%;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    transform 0.1s,\n    border-color 0.15s;\n}\n.refresh-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.92);\n}\n.refresh-btn[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.refresh-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #008060;\n  outline-offset: 2px;\n}\n.refresh-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #4b5563;\n}\n.refresh-btn.spinning[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_so-spin 0.9s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_so-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.filters-bar[_ngcontent-%COMP%] {\n  display: flex;\n  margin: 0 0 12px;\n}\n.filter-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  min-height: 44px;\n  background: var(--%NS%input-bg);\n  border: 1px solid var(--%NS%input-border);\n  border-radius: var(--%NS%input-radius);\n  padding: 0 6px 0 12px;\n  cursor: text;\n  transition: var(--%NS%input-transition);\n}\n.filter-item[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover);\n}\n.filter-item[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%input-border-focus);\n  box-shadow: var(--%NS%input-focus-ring);\n}\n.filter-item[_ngcontent-%COMP%]:focus-within    > mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%input-border-focus);\n}\n.filter-item[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%input-icon);\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.search-input[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  outline: none;\n  font-size: 14px;\n  color: #111827;\n  background: transparent;\n  min-width: 0;\n  padding: 11px 0;\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder);\n}\n.search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  display: none;\n}\n.search-clear[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  cursor: pointer;\n}\n.search-clear[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.search-clear[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.status-chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin: 0 -16px 18px;\n  padding: 2px 16px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.status-chips[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.status-chip[_ngcontent-%COMP%] {\n  --%NS%chip: #111827;\n  --%NS%chip-soft: #f3f4f6;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 36px;\n  padding: 0 14px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.status-chip[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n  background: #f9fafb;\n}\n.status-chip[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%chip);\n  outline-offset: 2px;\n}\n.status-chip.active[_ngcontent-%COMP%] {\n  background: var(--%NS%chip-soft);\n  border-color: var(--%NS%chip);\n  color: var(--%NS%chip);\n}\n.status-chip.status-chip--all.active[_ngcontent-%COMP%] {\n  background: #111827;\n  border-color: #111827;\n  color: #fff;\n}\n.status-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--%NS%chip);\n}\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 12px;\n  padding: 12px 16px;\n  margin-bottom: 16px;\n  color: #991b1b;\n  font-size: 14px;\n}\n.error-banner[_ngcontent-%COMP%]   .error-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.error-banner[_ngcontent-%COMP%]   .retry-btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n  background: #dc2626;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  padding: 6px 12px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.loading-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  gap: 16px;\n}\n.loading-state[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6b7280;\n}\n.loading-more[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 20px;\n}\n.load-more-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border: 1.5px solid #d1d5db;\n  border-radius: 12px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.load-more-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.end-list[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 24px;\n  color: #9ca3af;\n  font-size: 13px;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  text-align: center;\n}\n.empty-state[_ngcontent-%COMP%]   .empty-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  color: #d1d5db;\n  margin-bottom: 16px;\n}\n.empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  color: #111827;\n  margin: 0 0 8px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6b7280;\n  margin: 0 0 20px;\n}\n.empty-state[_ngcontent-%COMP%]   .refresh-btn-primary[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background: #059669;\n  color: #fff;\n  border: none;\n  border-radius: 12px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.empty-state[_ngcontent-%COMP%]   .refresh-btn-primary[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.orders-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.no-results[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 20px;\n  text-align: center;\n}\n.no-results[_ngcontent-%COMP%]   .no-results-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #d1d5db;\n  margin-bottom: 12px;\n}\n.no-results[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6b7280;\n  margin: 0 0 16px;\n}\n.no-results[_ngcontent-%COMP%]   .reset-btn[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  background: #059669;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n@media (min-width: 768px) {\n  .shop-orders-container[_ngcontent-%COMP%] {\n    max-width: 960px;\n    margin: 0 auto;\n    padding: 24px;\n  }\n  .status-chips[_ngcontent-%COMP%] {\n    margin: 0 0 20px;\n    padding: 2px 0;\n    flex-wrap: wrap;\n  }\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n}\n@supports (padding-bottom: env(safe-area-inset-bottom)) {\n  .shop-orders-container[_ngcontent-%COMP%] {\n    padding-bottom: calc(16px + env(safe-area-inset-bottom));\n  }\n}\n/*# sourceMappingURL=shop-orders.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopOrdersComponent, [{
    type: Component,
    args: [{ selector: "app-shop-orders", standalone: true, imports: [
      FormsModule,
      MatIconModule,
      MatButtonModule,
      MatProgressSpinnerModule,
      OrderCardComponent,
      OrderDetailDrawerComponent
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="shop-orders-container">
  <!-- Header -->
  <div class="orders-header">
    <div>
      <h1 class="page-title">Mes commandes</h1>
      <p class="stats">
        {{ displayCount() }} sur {{ totalCount() }} commande{{ totalCount() > 1 ? 's' : '' }}
      </p>
    </div>
    <button type="button" class="refresh-btn" [class.spinning]="loading()" (click)="manualRefresh()"
            matRipple aria-label="Actualiser les commandes" title="Actualiser">
      <mat-icon>refresh</mat-icon>
    </button>
  </div>

  <!-- Recherche -->
  <div class="filters-bar">
    <label class="filter-item">
      <mat-icon>search</mat-icon>
      <input
        type="search"
        placeholder="Rechercher un client, un t\xE9l\xE9phone\u2026"
        aria-label="Rechercher une commande"
        [(ngModel)]="searchValue"
        (ngModelChange)="onSearchChange($event)"
        class="search-input"
      />
      @if (searchValue) {
        <button type="button" class="search-clear" (click)="onSearchChange('')" aria-label="Effacer la recherche">
          <mat-icon>close</mat-icon>
        </button>
      }
    </label>
  </div>

  <!-- Filtre par statut -->
  <div class="status-chips" role="radiogroup" aria-label="Filtrer par statut">
    <button type="button" class="status-chip status-chip--all" role="radio"
            [class.active]="!statusValue" [attr.aria-checked]="!statusValue"
            (click)="onStatusChange('')">
      Toutes
    </button>
    @for (s of statusFilters; track s.value) {
      <button type="button" class="status-chip" role="radio"
              [class.active]="statusValue === s.value" [attr.aria-checked]="statusValue === s.value"
              [style.--chip]="s.color" [style.--chip-soft]="s.soft"
              (click)="onStatusChange(s.value)">
        <span class="status-dot"></span>
        {{ s.plural }}
      </button>
    }
  </div>

  <!-- Error Banner -->
  @if (error()) {
    <div class="error-banner">
      <mat-icon class="error-icon">error_outline</mat-icon>
      {{ error() }}
      <button class="retry-btn" (click)="manualRefresh()">R\xE9essayer</button>
    </div>
  }

  <!-- Loading State (Initial) -->
  @if (loading() && orders().length === 0) {
    <div class="loading-state">
      <mat-spinner diameter="32" strokeWidth="3" />
      <span>Chargement...</span>
    </div>
  }

  <!-- Recherche sans r\xE9sultat (la recherche porte sur toutes les commandes) -->
  @if (!loading() && orders().length === 0 && searchValue) {
    <div class="no-results">
      <mat-icon class="no-results-icon">search_off</mat-icon>
      <p>Aucune commande ne correspond \xE0 \xAB {{ searchValue }} \xBB</p>
      <button class="reset-btn" (click)="clearFilters()">Effacer la recherche</button>
    </div>
  }

  <!-- Empty State -->
  @if (!loading() && orders().length === 0 && !searchValue) {
    <div class="empty-state">
      <mat-icon class="empty-icon">receipt_long</mat-icon>
      <h2>Aucune commande</h2>
      <p>Vos commandes WhatsApp appara\xEEtront ici.</p>
      <button class="refresh-btn-primary" (click)="manualRefresh()">
        <mat-icon>refresh</mat-icon>
        Actualiser
      </button>
    </div>
  }

  <!-- Orders List -->
  @if (orders().length > 0) {
    <div class="orders-list">
      @for (order of filteredOrders(); track order._id || $index) {
        <app-order-card
          [order]="order"
          [statusColor]="getStatusColor(order.status)"
          [statusLabel]="getStatusLabel(order.status)"
          [formatDate]="formatDate"
          [fmtPrice]="fmtPrice"
          (onCall)="onCallClient($event)"
          (onWhatsApp)="onOpenWhatsApp($event)"
          (onOpenDetail)="onOpenDetail($event)"
          (onChangeStatus)="onChangeStatus($event)"
        />
      }
    </div>

    <!-- Charger plus -->
    @if (loading()) {
      <div class="loading-more">
        <mat-spinner diameter="24" strokeWidth="3" />
      </div>
    } @else if (hasMore()) {
      <div class="loading-more">
        <button class="load-more-btn" (click)="loadNext()">
          <mat-icon>expand_more</mat-icon>
          Charger plus ({{ orders().length }} / {{ totalCount() }})
        </button>
      </div>
    }

    <!-- End of List -->
    @if (!loading() && !hasMore() && filteredOrders().length > 0) {
      <div class="end-list">
        <span>Fin des commandes</span>
      </div>
    }
  }

  <!-- No Results (Filtered) -->
  @if (!loading() && orders().length > 0 && filteredOrders().length === 0) {
    <div class="no-results">
      <mat-icon class="no-results-icon">search_off</mat-icon>
      <p>Aucun r\xE9sultat pour cette recherche</p>
      <button class="reset-btn" (click)="clearFilters()">R\xE9initialiser les filtres</button>
    </div>
  }
</div>

<app-order-detail-drawer
  [order]="selectedOrder()"
  [statusColor]="selectedOrderStatusColor()"
  [statusLabel]="selectedOrderStatusLabel()"
  [formatDate]="formatDate"
  [fmtPrice]="fmtPrice"
  (closed)="closeOrderDetail()"
  (statusChanged)="onStatusChangedFromDrawer($event)">
</app-order-detail-drawer>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/admin/shop-orders/shop-orders.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.shop-orders-container {\n  background: #f8fafc;\n  padding: 16px;\n}\n.orders-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 16px;\n}\n.page-title {\n  font-size: 22px;\n  font-weight: 800;\n  color: #111827;\n  margin: 0;\n  letter-spacing: -0.3px;\n  line-height: 1.2;\n}\n.stats {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n  font-weight: 500;\n}\n.refresh-btn {\n  flex-shrink: 0;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 50%;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    transform 0.1s,\n    border-color 0.15s;\n}\n.refresh-btn:active {\n  transform: scale(0.92);\n}\n.refresh-btn:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.refresh-btn:focus-visible {\n  outline: 2px solid #008060;\n  outline-offset: 2px;\n}\n.refresh-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #4b5563;\n}\n.refresh-btn.spinning mat-icon {\n  animation: so-spin 0.9s linear infinite;\n}\n@keyframes so-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.filters-bar {\n  display: flex;\n  margin: 0 0 12px;\n}\n.filter-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  min-height: 44px;\n  background: var(--input-bg);\n  border: 1px solid var(--input-border);\n  border-radius: var(--input-radius);\n  padding: 0 6px 0 12px;\n  cursor: text;\n  transition: var(--input-transition);\n}\n.filter-item:hover {\n  border-color: var(--input-border-hover);\n}\n.filter-item:focus-within {\n  border-color: var(--input-border-focus);\n  box-shadow: var(--input-focus-ring);\n}\n.filter-item:focus-within > mat-icon {\n  color: var(--input-border-focus);\n}\n.filter-item > mat-icon {\n  color: var(--input-icon);\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.search-input {\n  flex: 1;\n  border: none;\n  outline: none;\n  font-size: 14px;\n  color: #111827;\n  background: transparent;\n  min-width: 0;\n  padding: 11px 0;\n}\n.search-input::placeholder {\n  color: var(--input-placeholder);\n}\n.search-input::-webkit-search-cancel-button {\n  display: none;\n}\n.search-clear {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  cursor: pointer;\n}\n.search-clear:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.search-clear mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.status-chips {\n  display: flex;\n  gap: 8px;\n  margin: 0 -16px 18px;\n  padding: 2px 16px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.status-chips::-webkit-scrollbar {\n  display: none;\n}\n.status-chip {\n  --chip: #111827;\n  --chip-soft: #f3f4f6;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 36px;\n  padding: 0 14px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.status-chip:hover {\n  border-color: #d1d5db;\n  background: #f9fafb;\n}\n.status-chip:focus-visible {\n  outline: 2px solid var(--chip);\n  outline-offset: 2px;\n}\n.status-chip.active {\n  background: var(--chip-soft);\n  border-color: var(--chip);\n  color: var(--chip);\n}\n.status-chip.status-chip--all.active {\n  background: #111827;\n  border-color: #111827;\n  color: #fff;\n}\n.status-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--chip);\n}\n.error-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  border-radius: 12px;\n  padding: 12px 16px;\n  margin-bottom: 16px;\n  color: #991b1b;\n  font-size: 14px;\n}\n.error-banner .error-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.error-banner .retry-btn {\n  margin-left: auto;\n  background: #dc2626;\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  padding: 6px 12px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.loading-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  gap: 16px;\n}\n.loading-state span {\n  font-size: 14px;\n  color: #6b7280;\n}\n.loading-more {\n  display: flex;\n  justify-content: center;\n  padding: 20px;\n}\n.load-more-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 10px 20px;\n  border: 1.5px solid #d1d5db;\n  border-radius: 12px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.load-more-btn:active {\n  transform: scale(0.98);\n}\n.end-list {\n  text-align: center;\n  padding: 24px;\n  color: #9ca3af;\n  font-size: 13px;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  text-align: center;\n}\n.empty-state .empty-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  color: #d1d5db;\n  margin-bottom: 16px;\n}\n.empty-state h2 {\n  font-size: 20px;\n  font-weight: 700;\n  color: #111827;\n  margin: 0 0 8px;\n}\n.empty-state p {\n  font-size: 14px;\n  color: #6b7280;\n  margin: 0 0 20px;\n}\n.empty-state .refresh-btn-primary {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 20px;\n  background: #059669;\n  color: #fff;\n  border: none;\n  border-radius: 12px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.empty-state .refresh-btn-primary mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.orders-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.no-results {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 40px 20px;\n  text-align: center;\n}\n.no-results .no-results-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #d1d5db;\n  margin-bottom: 12px;\n}\n.no-results p {\n  font-size: 14px;\n  color: #6b7280;\n  margin: 0 0 16px;\n}\n.no-results .reset-btn {\n  padding: 10px 20px;\n  background: #059669;\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n@media (min-width: 768px) {\n  .shop-orders-container {\n    max-width: 960px;\n    margin: 0 auto;\n    padding: 24px;\n  }\n  .status-chips {\n    margin: 0 0 20px;\n    padding: 2px 0;\n    flex-wrap: wrap;\n  }\n  .page-title {\n    font-size: 26px;\n  }\n}\n@supports (padding-bottom: env(safe-area-inset-bottom)) {\n  .shop-orders-container {\n    padding-bottom: calc(16px + env(safe-area-inset-bottom));\n  }\n}\n/*# sourceMappingURL=shop-orders.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShopOrdersComponent, { className: "ShopOrdersComponent", filePath: "src/app/features/admin/shop-orders/shop-orders.component.ts", lineNumber: 26 });
})();
export {
  ShopOrdersComponent
};
//# debugId=b98bbd6b-1613-5132-a5ae-8aa0f81afc28
//# sourceMappingURL=chunk-IO732LAR.js.map
