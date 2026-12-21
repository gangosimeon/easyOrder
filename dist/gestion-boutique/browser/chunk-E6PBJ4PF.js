import {
  CartService
} from "./chunk-BZ5YEMDW.js";
import {
  toSignal
} from "./chunk-Z5BC34SG.js";
import {
  cloudinaryThumb
} from "./chunk-AEACJT2T.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";

// src/app/shared/product-detail-modal/product-detail-modal.component.ts
var _c0 = ["scrollArea"];
var _c1 = (a0) => ({ "--pd-accent": a0 });
var _forTrack0 = ($index, $item) => $item.id;
function ProductDetailModalComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.onCartClick();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Panier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.cartTotalItems());
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onShare());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "share");
    \u0275\u0275elementEnd()();
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 10);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.product.image)("alt", ctx_r1.product.name);
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.product.image || "\u{1F6CD}\uFE0F");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "mat-icon");
    \u0275\u0275text(2, "local_offer");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" -", ctx_r1.product.promotion, "% ");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background", ctx_r1.category.color + "20")("color", ctx_r1.category.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.category.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.category.name, " ");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.product.originalPrice));
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("/ ", ctx_r1.product.unit);
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_29_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_29_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleDesc());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r1.accentColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.descExpanded() ? "Voir moins" : "Voir plus", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.descExpanded() ? "expand_less" : "expand_more");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "p", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ProductDetailModalComponent_Conditional_0_Conditional_29_Conditional_3_Template, 4, 4, "button", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("pd-description--collapsed", ctx_r1.isDescLong() && !ctx_r1.descExpanded());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.product.description, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isDescLong() ? 3 : -1);
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24)(1, "mat-icon");
    \u0275\u0275text(2, "warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Stock : ", ctx_r1.product.stock, " ");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24)(1, "mat-icon");
    \u0275\u0275text(2, "straighten");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.product.unit, " ");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25)(1, "mat-icon");
    \u0275\u0275text(2, "local_offer");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Promo ", ctx_r1.product.promotion, "% ");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_34_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_34_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onViewCategory());
    });
    \u0275\u0275text(1, " Voir plus ");
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 47);
  }
  if (rf & 2) {
    const p_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r1.thumbUrl(p_r8.image))("alt", p_r8.name);
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r8.image || "\u{1F6CD}\uFE0F");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1, "\xC9puis\xE9");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Template_button_click_0_listener() {
      const p_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectRelated(p_r8));
    });
    \u0275\u0275elementStart(1, "div", 46);
    \u0275\u0275conditionalCreate(2, ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Conditional_2_Template, 1, 2, "img", 47)(3, ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Conditional_3_Template, 2, 1, "span", 48);
    \u0275\u0275conditionalCreate(4, ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Conditional_4_Template, 2, 0, "span", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 50)(6, "span", 51);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 52);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("aria-label", p_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isUrl(p_r8.image) ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!p_r8.inStock ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r8.name);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accentColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(p_r8.price));
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 39)(2, "h3", 40);
    \u0275\u0275text(3, "Vous aimerez aussi");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ProductDetailModalComponent_Conditional_0_Conditional_34_Conditional_4_Template, 4, 0, "button", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 42);
    \u0275\u0275repeaterCreate(6, ProductDetailModalComponent_Conditional_0_Conditional_34_For_7_Template, 10, 7, "button", 43, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.category ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.relatedProducts);
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "button", 54);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_39_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.decrement());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 55);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 54);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_39_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.increment());
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "add");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("border-color", ctx_r1.accentColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accentColor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.cartQuantity() === 1 ? "delete_outline" : "remove");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accentColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cartQuantity());
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r1.accentColor);
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 56);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_40_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addToCart());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background", ctx_r1.buyerActions && ctx_r1.product.inStock ? "#fff" : ctx_r1.product.inStock ? ctx_r1.accentColor : "#9ca3af")("color", ctx_r1.buyerActions && ctx_r1.product.inStock ? ctx_r1.accentColor : null)("border-color", ctx_r1.buyerActions && ctx_r1.product.inStock ? ctx_r1.accentColor : null);
    \u0275\u0275classProp("pd-btn-cart--secondary", ctx_r1.buyerActions && ctx_r1.product.inStock);
    \u0275\u0275property("disabled", !ctx_r1.product.inStock);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.addedFeedback() ? "check_circle" : "shopping_cart");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.addedFeedback() ? "Ajout\xE9 !" : ctx_r1.buyerActions ? "Ajouter" : "Ajouter au panier", " ");
  }
}
function ProductDetailModalComponent_Conditional_0_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Conditional_41_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onOrderNow());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "bolt");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Commander ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background", ctx_r1.accentColor);
  }
}
function ProductDetailModalComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275conditionalCreate(1, ProductDetailModalComponent_Conditional_0_Conditional_1_Template, 7, 1, "button", 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 3);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.stopProp($event));
    });
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275conditionalCreate(4, ProductDetailModalComponent_Conditional_0_Conditional_4_Template, 3, 0, "button", 5);
    \u0275\u0275elementStart(5, "button", 6);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 7, 0)(10, "div", 8)(11, "div", 9);
    \u0275\u0275conditionalCreate(12, ProductDetailModalComponent_Conditional_0_Conditional_12_Template, 1, 2, "img", 10)(13, ProductDetailModalComponent_Conditional_0_Conditional_13_Template, 2, 1, "span", 11);
    \u0275\u0275conditionalCreate(14, ProductDetailModalComponent_Conditional_0_Conditional_14_Template, 4, 1, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 13)(16, "div", 14)(17, "mat-icon");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(20, ProductDetailModalComponent_Conditional_0_Conditional_20_Template, 4, 6, "div", 15);
    \u0275\u0275elementStart(21, "div", 16)(22, "h2", 17);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 18)(25, "span", 19);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, ProductDetailModalComponent_Conditional_0_Conditional_27_Template, 2, 1, "span", 20);
    \u0275\u0275conditionalCreate(28, ProductDetailModalComponent_Conditional_0_Conditional_28_Template, 2, 1, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(29, ProductDetailModalComponent_Conditional_0_Conditional_29_Template, 4, 4, "div", 22);
    \u0275\u0275elementStart(30, "div", 23);
    \u0275\u0275conditionalCreate(31, ProductDetailModalComponent_Conditional_0_Conditional_31_Template, 4, 1, "span", 24);
    \u0275\u0275conditionalCreate(32, ProductDetailModalComponent_Conditional_0_Conditional_32_Template, 4, 1, "span", 24);
    \u0275\u0275conditionalCreate(33, ProductDetailModalComponent_Conditional_0_Conditional_33_Template, 4, 1, "span", 25);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(34, ProductDetailModalComponent_Conditional_0_Conditional_34_Template, 8, 1, "div", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 27)(36, "button", 28);
    \u0275\u0275listener("click", function ProductDetailModalComponent_Conditional_0_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementStart(37, "mat-icon");
    \u0275\u0275text(38, "arrow_back");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(39, ProductDetailModalComponent_Conditional_0_Conditional_39_Template, 9, 10, "div", 29)(40, ProductDetailModalComponent_Conditional_0_Conditional_40_Template, 4, 11, "button", 30);
    \u0275\u0275conditionalCreate(41, ProductDetailModalComponent_Conditional_0_Conditional_41_Template, 4, 2, "button", 31);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.buyerActions && ctx_r1.cartTotalItems() > 0 ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleMap(\u0275\u0275pureFunction1(24, _c1, ctx_r1.accentColor));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.buyerActions ? 4 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r1.isUrl(ctx_r1.product.image) ? 12 : 13);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.product.promotion ? 14 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("unavailable", !ctx_r1.product.inStock);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.product.inStock ? "check_circle" : "cancel");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.product.inStock ? "En stock" : "\xC9puis\xE9", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.category ? 20 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.accentColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatPrice(ctx_r1.product.price), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.product.originalPrice && ctx_r1.product.originalPrice !== ctx_r1.product.price ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.product.unit ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.product.description ? 29 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.product.stock !== void 0 && ctx_r1.product.stock !== 0 ? 31 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.product.unit ? 32 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.product.promotion ? 33 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.relatedProducts.length ? 34 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.isInCart() ? 39 : 40);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.buyerActions && ctx_r1.product.inStock ? 41 : -1);
  }
}
var ProductDetailModalComponent = class _ProductDetailModalComponent {
  set product(val) {
    this._product.set(val);
  }
  get product() {
    return this._product();
  }
  set category(val) {
    this._category.set(val);
  }
  get category() {
    return this._category();
  }
  set coverColor(val) {
    this._coverColor.set(val);
  }
  get coverColor() {
    return this._coverColor();
  }
  set relatedProducts(val) {
    this._relatedProducts.set(val ?? []);
  }
  get relatedProducts() {
    return this._relatedProducts();
  }
  constructor() {
    this._product = signal(
      null,
      ...ngDevMode ? [{ debugName: "_product" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._category = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "_category" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._coverColor = signal(
      void 0,
      ...ngDevMode ? [{ debugName: "_coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._relatedProducts = signal(
      [],
      ...ngDevMode ? [{ debugName: "_relatedProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.buyerActions = false;
    this.closed = new EventEmitter();
    this.share = new EventEmitter();
    this.orderNow = new EventEmitter();
    this.productSelected = new EventEmitter();
    this.viewCategory = new EventEmitter();
    this.cartClicked = new EventEmitter();
    this.cartService = inject(CartService);
    this.cartItems = toSignal(this.cartService.items$, { initialValue: [] });
    this.isInCart = computed(
      () => this._product() ? this.cartItems().some((i) => i.product.id === this._product().id) : false,
      ...ngDevMode ? [{ debugName: "isInCart" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartQuantity = computed(
      () => this._product() ? this.cartItems().find((i) => i.product.id === this._product().id)?.quantity ?? 0 : 0,
      ...ngDevMode ? [{ debugName: "cartQuantity" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartTotalItems = computed(
      () => this.cartItems().reduce((sum, i) => sum + i.quantity, 0),
      ...ngDevMode ? [{ debugName: "cartTotalItems" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.addedFeedback = signal(
      false,
      ...ngDevMode ? [{ debugName: "addedFeedback" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.descExpanded = signal(
      false,
      ...ngDevMode ? [{ debugName: "descExpanded" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isDescLong = computed(
      () => (this._product()?.description?.length ?? 0) > 160,
      ...ngDevMode ? [{ debugName: "isDescLong" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      this._product();
      this.descExpanded.set(false);
      this.scrollAreaRef?.nativeElement.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  toggleDesc() {
    this.descExpanded.update((v) => !v);
  }
  addToCart() {
    const p = this._product();
    if (!p || !p.inStock)
      return;
    this.cartService.addProduct(p);
    this.addedFeedback.set(true);
    setTimeout(() => this.addedFeedback.set(false), 1500);
  }
  increment() {
    const p = this._product();
    if (!p)
      return;
    this.cartService.addProduct(p);
  }
  decrement() {
    const p = this._product();
    if (!p)
      return;
    this.cartService.updateQuantity(p.id, this.cartQuantity() - 1);
  }
  onShare() {
    const p = this._product();
    if (p)
      this.share.emit(p);
  }
  onOrderNow() {
    const p = this._product();
    if (p?.inStock)
      this.orderNow.emit(p);
  }
  close() {
    this.closed.emit();
  }
  stopProp(e) {
    e.stopPropagation();
  }
  onCartClick() {
    this.cartClicked.emit();
  }
  selectRelated(product) {
    this.productSelected.emit(product);
  }
  onViewCategory() {
    const catId = this._product()?.categoryId;
    if (catId)
      this.viewCategory.emit(catId);
  }
  isUrl(value) {
    return !!value && (value.startsWith("http") || value.startsWith("data:"));
  }
  thumbUrl(url) {
    return cloudinaryThumb(url, 160, 160);
  }
  formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  get accentColor() {
    return this._coverColor() ?? this._category()?.color ?? "#4f46e5";
  }
  get discountedPrice() {
    const p = this._product();
    if (!p?.promotion || !p?.originalPrice)
      return null;
    return p.originalPrice * (1 - p.promotion / 100);
  }
  static {
    this.\u0275fac = function ProductDetailModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductDetailModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductDetailModalComponent, selectors: [["app-product-detail-modal"]], viewQuery: function ProductDetailModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.scrollAreaRef = _t.first);
      }
    }, inputs: { product: "product", category: "category", coverColor: "coverColor", relatedProducts: "relatedProducts", buyerActions: "buyerActions" }, outputs: { closed: "closed", share: "share", orderNow: "orderNow", productSelected: "productSelected", viewCategory: "viewCategory", cartClicked: "cartClicked" }, decls: 1, vars: 1, consts: [["scrollArea", ""], [1, "pd-backdrop", 3, "click"], ["aria-label", "Voir le panier", 1, "pd-cart-pill"], ["role", "dialog", "aria-modal", "true", 1, "pd-sheet", 3, "click"], [1, "pd-modal-header"], ["aria-label", "Partager ce produit", 1, "pd-share"], ["aria-label", "Fermer", 1, "pd-close", 3, "click"], [1, "pd-scroll-area"], [1, "pd-content"], [1, "pd-hero"], [1, "pd-img", 3, "src", "alt"], [1, "pd-emoji"], [1, "pd-promo-ribbon"], [1, "pd-details"], [1, "pd-stock-dot"], [1, "pd-cat-pill", 3, "background", "color"], [1, "pd-body"], [1, "pd-name"], [1, "pd-prices"], [1, "pd-price-main"], [1, "pd-price-old"], [1, "pd-unit"], [1, "pd-desc-block"], [1, "pd-meta"], [1, "pd-chip"], [1, "pd-chip", "promo"], [1, "pd-related"], [1, "pd-footer"], ["aria-label", "Retour", 1, "pd-btn-back", 3, "click"], [1, "pd-qty-control", 3, "border-color"], [1, "pd-btn-cart", 3, "disabled", "pd-btn-cart--secondary", "background", "color", "border-color"], [1, "pd-btn-order", 3, "background"], ["aria-label", "Voir le panier", 1, "pd-cart-pill", 3, "click"], [1, "pd-cart-pill-badge"], ["aria-label", "Partager ce produit", 1, "pd-share", 3, "click"], [1, "pd-cat-pill"], [1, "pd-description"], [1, "pd-desc-toggle", 3, "color"], [1, "pd-desc-toggle", 3, "click"], [1, "pd-related-header"], [1, "pd-related-title"], ["aria-label", "Voir plus de produits dans cette cat\xE9gorie", 1, "pd-related-more"], ["role", "list", 1, "pd-related-grid"], ["role", "listitem", 1, "pd-related-card"], ["aria-label", "Voir plus de produits dans cette cat\xE9gorie", 1, "pd-related-more", 3, "click"], ["role", "listitem", 1, "pd-related-card", 3, "click"], [1, "pd-related-thumb"], ["loading", "lazy", 1, "pd-related-img", 3, "src", "alt"], [1, "pd-related-emoji"], [1, "pd-related-out-badge"], [1, "pd-related-info"], [1, "pd-related-name"], [1, "pd-related-price"], [1, "pd-qty-control"], [1, "pd-qty-btn", 3, "click"], [1, "pd-qty-count"], [1, "pd-btn-cart", 3, "click", "disabled"], [1, "pd-btn-order", 3, "click"]], template: function ProductDetailModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, ProductDetailModalComponent_Conditional_0_Template, 42, 26);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.product ? 0 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.pd-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  animation: _ngcontent-%COMP%_pd-fade-in 0.22s ease;\n}\n.pd-sheet[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 1001;\n  background: #fff;\n  border-radius: 24px 24px 0 0;\n  max-height: 92dvh;\n  overflow: hidden;\n  box-shadow: 0 -8px 48px rgba(0, 0, 0, 0.22);\n  animation: _ngcontent-%COMP%_pd-slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  display: flex;\n  flex-direction: column;\n}\n.pd-modal-header[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  z-index: 2;\n}\n.pd-modal-header[_ngcontent-%COMP%]::before {\n  content: "";\n  display: block;\n  width: 44px;\n  height: 4px;\n  border-radius: 2px;\n  background: #ddd;\n  margin: 12px auto 0;\n}\n.pd-scroll-area[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: var(--%NS%pd-accent, #008060) transparent;\n}\n[_nghost-%COMP%]     .pd-scroll-area::-webkit-scrollbar {\n  width: 4px;\n}\n[_nghost-%COMP%]     .pd-scroll-area::-webkit-scrollbar-track {\n  background: transparent;\n}\n[_nghost-%COMP%]     .pd-scroll-area::-webkit-scrollbar-thumb {\n  background: var(--%NS%pd-accent, #008060);\n  border-radius: 4px;\n}\n.pd-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.pd-hero[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 220px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border-radius: 20px 20px 0 0;\n  margin-top: 8px;\n  flex-shrink: 0;\n}\n.pd-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: auto;\n  object-fit: cover;\n  display: block;\n}\n.pd-emoji[_ngcontent-%COMP%] {\n  font-size: 90px;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.pd-promo-ribbon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #ff4444,\n      #ff8c00);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 4px 10px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  box-shadow: 0 2px 8px rgba(255, 68, 68, 0.4);\n}\n.pd-promo-ribbon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.pd-stock-dot[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  width: fit-content;\n  background: #22c55e;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin: 16px 20px 0;\n}\n.pd-stock-dot[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.pd-stock-dot.unavailable[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n.pd-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 12px;\n  z-index: 2;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.92);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);\n  transition: transform 0.15s;\n}\n.pd-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #374151;\n}\n.pd-close[_ngcontent-%COMP%]:hover {\n  transform: scale(1.1);\n}\n.pd-close[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.pd-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n.pd-cat-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin: 10px 20px 0;\n  width: fit-content;\n}\n.pd-cat-pill[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.pd-body[_ngcontent-%COMP%] {\n  padding: 12px 20px 8px;\n  flex: 1;\n}\n.pd-name[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n  color: #111827;\n  margin: 0 0 10px;\n  line-height: 1.25;\n}\n.pd-prices[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 14px;\n}\n.pd-price-main[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 900;\n  letter-spacing: -0.5px;\n}\n.pd-price-old[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #9ca3af;\n  text-decoration: line-through;\n}\n.pd-unit[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n  font-weight: 500;\n}\n.pd-desc-block[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n}\n.pd-description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #4b5563;\n  line-height: 1.75;\n  margin: 0;\n  white-space: pre-line;\n  word-break: break-word;\n}\n.pd-description--collapsed[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pd-desc-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  margin-top: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  transition: opacity 0.15s;\n}\n.pd-desc-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pd-desc-toggle[_ngcontent-%COMP%]:hover {\n  opacity: 0.75;\n}\n.pd-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.pd-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #374151;\n  background: #f3f4f6;\n  border-radius: 20px;\n  padding: 5px 12px;\n}\n.pd-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #6b7280;\n}\n.pd-chip.promo[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.pd-chip.promo[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #ea580c;\n}\n.pd-footer[_ngcontent-%COMP%] {\n  padding: 12px 20px 24px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n  border-top: 1px solid #f0f0f0;\n  background: #fff;\n}\n.pd-related[_ngcontent-%COMP%] {\n  padding: 20px 20px 12px;\n  border-top: 1px solid #f3f4f6;\n}\n.pd-related-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n}\n.pd-related-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: #111827;\n  margin: 0;\n}\n.pd-related-more[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--%NS%pd-accent, #008060);\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 8px;\n  transition: background 0.15s;\n}\n.pd-related-more[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.pd-related-more[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 128, 96, 0.08);\n}\n.pd-related-more[_ngcontent-%COMP%]:active {\n  opacity: 0.7;\n}\n.pd-related-grid[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  padding-bottom: 8px;\n  scrollbar-width: none;\n}\n.pd-related-grid[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.pd-related-card[_ngcontent-%COMP%] {\n  flex: 0 0 140px;\n  display: flex;\n  flex-direction: column;\n  border-radius: 14px;\n  border: 1.5px solid #f0f0f0;\n  overflow: hidden;\n  cursor: pointer;\n  transition:\n    transform 0.18s,\n    box-shadow 0.18s,\n    border-color 0.18s;\n  background: #fff;\n  text-align: left;\n  padding: 0;\n}\n.pd-related-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);\n  border-color: #d1d5db;\n}\n.pd-related-card[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n.pd-related-thumb[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  background: #f9fafb;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.pd-related-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.pd-related-emoji[_ngcontent-%COMP%] {\n  font-size: 48px;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.pd-related-out-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 6px;\n  left: 6px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 10px;\n  background: rgba(239, 68, 68, 0.9);\n  color: #fff;\n}\n.pd-related-info[_ngcontent-%COMP%] {\n  padding: 8px 10px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.pd-related-name[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  line-height: 1.35;\n}\n.pd-related-price[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n}\n.pd-btn-back[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  border: 2px solid #e5e7eb;\n  background: #fff;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s, transform 0.15s;\n  color: #374151;\n}\n.pd-btn-back[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.pd-btn-back[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n.pd-btn-back[_ngcontent-%COMP%]:active {\n  transform: scale(0.94);\n}\n.pd-btn-cart[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 14px;\n  border: none;\n  border-radius: 14px;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: opacity 0.15s, transform 0.15s;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);\n}\n.pd-btn-cart[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.pd-btn-cart[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.88;\n}\n.pd-btn-cart[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.97);\n}\n.pd-btn-cart[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  box-shadow: none;\n}\n.pd-qty-control[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border: 2px solid currentColor;\n  border-radius: 14px;\n  padding: 6px 8px;\n  height: 48px;\n  box-sizing: border-box;\n}\n.pd-qty-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  transition: background 0.12s, transform 0.12s;\n}\n.pd-qty-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.pd-qty-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n.pd-qty-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.88);\n}\n.pd-qty-count[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  min-width: 28px;\n  text-align: center;\n}\n.pd-cart-pill[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 14px;\n  right: 16px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 16px;\n  border-radius: 50px;\n  border: 1.5px solid rgba(255, 255, 255, 0.35);\n  background: rgba(255, 255, 255, 0.18);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  color: #fff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.18s, transform 0.15s;\n  white-space: nowrap;\n  animation: _ngcontent-%COMP%_pd-fade-in 0.25s ease;\n}\n.pd-cart-pill[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pd-cart-pill[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.28);\n}\n.pd-cart-pill[_ngcontent-%COMP%]:active {\n  transform: scale(0.95);\n}\n.pd-cart-pill-badge[_ngcontent-%COMP%] {\n  min-width: 20px;\n  height: 20px;\n  background: #fff;\n  color: #111827;\n  font-size: 11px;\n  font-weight: 800;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n}\n@keyframes _ngcontent-%COMP%_pd-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_pd-slide-up {\n  from {\n    transform: translateY(100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@media (min-width: 640px) {\n  .pd-backdrop[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n  .pd-sheet[_ngcontent-%COMP%] {\n    position: fixed;\n    bottom: auto;\n    left: 50%;\n    top: 50%;\n    transform: translate(-50%, -50%);\n    width: 100%;\n    max-width: 480px;\n    border-radius: 24px;\n    max-height: 88dvh;\n    animation: _ngcontent-%COMP%_pd-pop-in 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .pd-modal-header[_ngcontent-%COMP%]::before {\n    display: none;\n  }\n  .pd-hero[_ngcontent-%COMP%] {\n    border-radius: 20px 20px 0 0;\n  }\n  .pd-img[_ngcontent-%COMP%] {\n    height: auto;\n  }\n}\n@keyframes _ngcontent-%COMP%_pd-pop-in {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -48%) scale(0.92);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@media (min-width: 769px) {\n  .pd-sheet[_ngcontent-%COMP%] {\n    max-width: 920px;\n  }\n  .pd-content[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: stretch;\n  }\n  .pd-hero[_ngcontent-%COMP%] {\n    flex: 1 1 50%;\n    min-height: 420px;\n    margin-top: 0;\n    padding: 32px;\n    border-radius: 24px 0 0 24px;\n  }\n  .pd-img[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n  }\n  .pd-details[_ngcontent-%COMP%] {\n    flex: 1 1 50%;\n    justify-content: center;\n    padding: 8px 8px 8px 0;\n  }\n  .pd-body[_ngcontent-%COMP%] {\n    padding: 12px 40px 8px 20px;\n  }\n  .pd-footer[_ngcontent-%COMP%] {\n    padding: 12px 32px 32px;\n  }\n  .pd-related[_ngcontent-%COMP%] {\n    padding: 20px 32px 12px;\n  }\n  .pd-related-card[_ngcontent-%COMP%] {\n    flex: 0 0 160px;\n  }\n}\n.pd-share[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  left: 12px;\n  z-index: 2;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.92);\n  color: #374151;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);\n}\n.pd-share[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pd-btn-cart--secondary[_ngcontent-%COMP%] {\n  border: 2px solid;\n}\n.pd-btn-order[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 14px;\n  border: none;\n  border-radius: 14px;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.pd-btn-order[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pd-btn-order[_ngcontent-%COMP%]:active {\n  transform: scale(0.97);\n}\n/*# sourceMappingURL=product-detail-modal.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductDetailModalComponent, [{
    type: Component,
    args: [{ selector: "app-product-detail-modal", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `@if (product) {\r
  <!-- Backdrop -->\r
  <div class="pd-backdrop" (click)="close()">\r
    @if (buyerActions && cartTotalItems() > 0) {\r
      <button class="pd-cart-pill" (click)="onCartClick(); $event.stopPropagation()" aria-label="Voir le panier">\r
        <mat-icon>shopping_cart</mat-icon>\r
        <span>Panier</span>\r
        <span class="pd-cart-pill-badge">{{ cartTotalItems() }}</span>\r
      </button>\r
    }\r
  </div>\r
\r
  <!-- Sheet / Modal -->\r
  <div class="pd-sheet" (click)="stopProp($event)" role="dialog" aria-modal="true" [style]="{'--pd-accent': accentColor}">\r
\r
    <!-- Fixed header: stays put while the body below scrolls -->\r
    <div class="pd-modal-header">\r
      @if (buyerActions) {\r
        <button class="pd-share" (click)="onShare()" aria-label="Partager ce produit">\r
          <mat-icon>share</mat-icon>\r
        </button>\r
      }\r
      <button class="pd-close" (click)="close()" aria-label="Fermer">\r
        <mat-icon>close</mat-icon>\r
      </button>\r
    </div>\r
\r
    <!-- Scrollable body -->\r
    <div class="pd-scroll-area" #scrollArea>\r
      <div class="pd-content">\r
\r
        <!-- LEFT: Hero image -->\r
        <div class="pd-hero">\r
          @if (isUrl(product.image)) {\r
            <img [src]="product.image" [alt]="product.name" class="pd-img" />\r
          } @else {\r
            <span class="pd-emoji">{{ product.image || '\u{1F6CD}\uFE0F' }}</span>\r
          }\r
\r
          <!-- Promo ribbon -->\r
          @if (product.promotion) {\r
            <div class="pd-promo-ribbon">\r
              <mat-icon>local_offer</mat-icon>\r
              -{{ product.promotion }}%\r
            </div>\r
          }\r
        </div>\r
\r
        <!-- RIGHT: Details -->\r
        <div class="pd-details">\r
\r
          <!-- Stock badge -->\r
          <div class="pd-stock-dot" [class.unavailable]="!product.inStock">\r
            <mat-icon>{{ product.inStock ? 'check_circle' : 'cancel' }}</mat-icon>\r
            {{ product.inStock ? 'En stock' : '\xC9puis\xE9' }}\r
          </div>\r
\r
          <!-- Category pill -->\r
          @if (category) {\r
            <div class="pd-cat-pill" [style.background]="category.color + '20'" [style.color]="category.color">\r
              <mat-icon>{{ category.icon }}</mat-icon>\r
              {{ category.name }}\r
            </div>\r
          }\r
\r
          <!-- Body -->\r
          <div class="pd-body">\r
\r
            <h2 class="pd-name">{{ product.name }}</h2>\r
\r
            <!-- Prices -->\r
            <div class="pd-prices">\r
              <span class="pd-price-main" [style.color]="accentColor">\r
                {{ formatPrice(product.price) }}\r
              </span>\r
              @if (product.originalPrice && product.originalPrice !== product.price) {\r
                <span class="pd-price-old">{{ formatPrice(product.originalPrice) }}</span>\r
              }\r
              @if (product.unit) {\r
                <span class="pd-unit">/ {{ product.unit }}</span>\r
              }\r
            </div>\r
\r
            <!-- Description -->\r
            @if (product.description) {\r
              <div class="pd-desc-block">\r
                <p class="pd-description" [class.pd-description--collapsed]="isDescLong() && !descExpanded()">\r
                  {{ product.description }}\r
                </p>\r
                @if (isDescLong()) {\r
                  <button class="pd-desc-toggle" (click)="toggleDesc()" [style.color]="accentColor">\r
                    {{ descExpanded() ? 'Voir moins' : 'Voir plus' }}\r
                    <mat-icon>{{ descExpanded() ? 'expand_less' : 'expand_more' }}</mat-icon>\r
                  </button>\r
                }\r
              </div>\r
            }\r
\r
            <!-- Meta chips -->\r
            <div class="pd-meta">\r
              @if (product.stock !== undefined && product.stock !==0) {\r
                <span class="pd-chip">\r
                  <mat-icon>warehouse</mat-icon>\r
                  Stock : {{ product.stock }}\r
                </span>\r
              }\r
              @if (product.unit) {\r
                <span class="pd-chip">\r
                  <mat-icon>straighten</mat-icon>\r
                  {{ product.unit }}\r
                </span>\r
              }\r
              @if (product.promotion) {\r
                <span class="pd-chip promo">\r
                  <mat-icon>local_offer</mat-icon>\r
                  Promo {{ product.promotion }}%\r
                </span>\r
              }\r
            </div>\r
\r
          </div>\r
\r
        </div>\r
      </div>\r
\r
      <!-- \u2500\u2500 Vous aimerez aussi \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
      @if (relatedProducts.length) {\r
        <div class="pd-related">\r
          <div class="pd-related-header">\r
            <h3 class="pd-related-title">Vous aimerez aussi</h3>\r
            @if (category) {\r
              <button class="pd-related-more" (click)="onViewCategory()" aria-label="Voir plus de produits dans cette cat\xE9gorie">\r
                Voir plus\r
                <mat-icon>arrow_forward</mat-icon>\r
              </button>\r
            }\r
          </div>\r
\r
          <div class="pd-related-grid" role="list">\r
            @for (p of relatedProducts; track p.id) {\r
              <button class="pd-related-card" (click)="selectRelated(p)" [attr.aria-label]="p.name" role="listitem">\r
                <div class="pd-related-thumb">\r
                  @if (isUrl(p.image)) {\r
                    <img [src]="thumbUrl(p.image)" [alt]="p.name" class="pd-related-img" loading="lazy" />\r
                  } @else {\r
                    <span class="pd-related-emoji">{{ p.image || '\u{1F6CD}\uFE0F' }}</span>\r
                  }\r
                  @if (!p.inStock) {\r
                    <span class="pd-related-out-badge">\xC9puis\xE9</span>\r
                  }\r
                </div>\r
                <div class="pd-related-info">\r
                  <span class="pd-related-name">{{ p.name }}</span>\r
                  <span class="pd-related-price" [style.color]="accentColor">{{ formatPrice(p.price) }}</span>\r
                </div>\r
              </button>\r
            }\r
          </div>\r
        </div>\r
      }\r
\r
    </div><!-- /pd-scroll-area -->\r
\r
    <!-- Footer: always visible at bottom of modal -->\r
    <div class="pd-footer">\r
      <button class="pd-btn-back" (click)="close()" aria-label="Retour">\r
        <mat-icon>arrow_back</mat-icon>\r
      </button>\r
\r
      @if (isInCart()) {\r
        <div class="pd-qty-control" [style.border-color]="accentColor">\r
          <button class="pd-qty-btn" (click)="decrement()" [style.color]="accentColor">\r
            <mat-icon>{{ cartQuantity() === 1 ? 'delete_outline' : 'remove' }}</mat-icon>\r
          </button>\r
          <span class="pd-qty-count" [style.color]="accentColor">{{ cartQuantity() }}</span>\r
          <button class="pd-qty-btn" (click)="increment()" [style.color]="accentColor">\r
            <mat-icon>add</mat-icon>\r
          </button>\r
        </div>\r
      } @else {\r
        <button\r
          class="pd-btn-cart"\r
          (click)="addToCart()"\r
          [disabled]="!product.inStock"\r
          [class.pd-btn-cart--secondary]="buyerActions && product.inStock"\r
          [style.background]="buyerActions && product.inStock ? '#fff' : (product.inStock ? accentColor : '#9ca3af')"\r
          [style.color]="buyerActions && product.inStock ? accentColor : null"\r
          [style.border-color]="buyerActions && product.inStock ? accentColor : null"\r
        >\r
          <mat-icon>{{ addedFeedback() ? 'check_circle' : 'shopping_cart' }}</mat-icon>\r
          {{ addedFeedback() ? 'Ajout\xE9 !' : (buyerActions ? 'Ajouter' : 'Ajouter au panier') }}\r
        </button>\r
      }\r
\r
      @if (buyerActions && product.inStock) {\r
        <button class="pd-btn-order" (click)="onOrderNow()" [style.background]="accentColor">\r
          <mat-icon>bolt</mat-icon>\r
          Commander\r
        </button>\r
      }\r
    </div>\r
\r
  </div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/product-detail-modal/product-detail-modal.component.scss */\n.pd-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.55);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  z-index: 1000;\n  animation: pd-fade-in 0.22s ease;\n}\n.pd-sheet {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 1001;\n  background: #fff;\n  border-radius: 24px 24px 0 0;\n  max-height: 92dvh;\n  overflow: hidden;\n  box-shadow: 0 -8px 48px rgba(0, 0, 0, 0.22);\n  animation: pd-slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  display: flex;\n  flex-direction: column;\n}\n.pd-modal-header {\n  position: relative;\n  flex-shrink: 0;\n  z-index: 2;\n}\n.pd-modal-header::before {\n  content: "";\n  display: block;\n  width: 44px;\n  height: 4px;\n  border-radius: 2px;\n  background: #ddd;\n  margin: 12px auto 0;\n}\n.pd-scroll-area {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: var(--pd-accent, #008060) transparent;\n}\n:host ::ng-deep .pd-scroll-area::-webkit-scrollbar {\n  width: 4px;\n}\n:host ::ng-deep .pd-scroll-area::-webkit-scrollbar-track {\n  background: transparent;\n}\n:host ::ng-deep .pd-scroll-area::-webkit-scrollbar-thumb {\n  background: var(--pd-accent, #008060);\n  border-radius: 4px;\n}\n.pd-content {\n  display: flex;\n  flex-direction: column;\n}\n.pd-hero {\n  position: relative;\n  min-height: 220px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border-radius: 20px 20px 0 0;\n  margin-top: 8px;\n  flex-shrink: 0;\n}\n.pd-img {\n  width: 100%;\n  height: auto;\n  object-fit: cover;\n  display: block;\n}\n.pd-emoji {\n  font-size: 90px;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.pd-promo-ribbon {\n  position: absolute;\n  top: 14px;\n  left: 14px;\n  background:\n    linear-gradient(\n      135deg,\n      #ff4444,\n      #ff8c00);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 4px 10px;\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  box-shadow: 0 2px 8px rgba(255, 68, 68, 0.4);\n}\n.pd-promo-ribbon mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.pd-stock-dot {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  width: fit-content;\n  background: #22c55e;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin: 16px 20px 0;\n}\n.pd-stock-dot mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.pd-stock-dot.unavailable {\n  background: #ef4444;\n}\n.pd-close {\n  position: absolute;\n  top: 8px;\n  right: 12px;\n  z-index: 2;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.92);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);\n  transition: transform 0.15s;\n}\n.pd-close mat-icon {\n  font-size: 20px;\n  color: #374151;\n}\n.pd-close:hover {\n  transform: scale(1.1);\n}\n.pd-close:active {\n  transform: scale(0.95);\n}\n.pd-details {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n.pd-cat-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 12px;\n  border-radius: 20px;\n  margin: 10px 20px 0;\n  width: fit-content;\n}\n.pd-cat-pill mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.pd-body {\n  padding: 12px 20px 8px;\n  flex: 1;\n}\n.pd-name {\n  font-size: 22px;\n  font-weight: 800;\n  color: #111827;\n  margin: 0 0 10px;\n  line-height: 1.25;\n}\n.pd-prices {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 14px;\n}\n.pd-price-main {\n  font-size: 26px;\n  font-weight: 900;\n  letter-spacing: -0.5px;\n}\n.pd-price-old {\n  font-size: 15px;\n  color: #9ca3af;\n  text-decoration: line-through;\n}\n.pd-unit {\n  font-size: 13px;\n  color: #6b7280;\n  font-weight: 500;\n}\n.pd-desc-block {\n  margin: 0 0 16px;\n}\n.pd-description {\n  font-size: 14px;\n  color: #4b5563;\n  line-height: 1.75;\n  margin: 0;\n  white-space: pre-line;\n  word-break: break-word;\n}\n.pd-description--collapsed {\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pd-desc-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  margin-top: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  transition: opacity 0.15s;\n}\n.pd-desc-toggle mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pd-desc-toggle:hover {\n  opacity: 0.75;\n}\n.pd-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.pd-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #374151;\n  background: #f3f4f6;\n  border-radius: 20px;\n  padding: 5px 12px;\n}\n.pd-chip mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #6b7280;\n}\n.pd-chip.promo {\n  background: #fff7ed;\n  color: #ea580c;\n}\n.pd-chip.promo mat-icon {\n  color: #ea580c;\n}\n.pd-footer {\n  padding: 12px 20px 24px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-shrink: 0;\n  border-top: 1px solid #f0f0f0;\n  background: #fff;\n}\n.pd-related {\n  padding: 20px 20px 12px;\n  border-top: 1px solid #f3f4f6;\n}\n.pd-related-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n}\n.pd-related-title {\n  font-size: 15px;\n  font-weight: 800;\n  color: #111827;\n  margin: 0;\n}\n.pd-related-more {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--pd-accent, #008060);\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 8px;\n  transition: background 0.15s;\n}\n.pd-related-more mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.pd-related-more:hover {\n  background: rgba(0, 128, 96, 0.08);\n}\n.pd-related-more:active {\n  opacity: 0.7;\n}\n.pd-related-grid {\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  padding-bottom: 8px;\n  scrollbar-width: none;\n}\n.pd-related-grid::-webkit-scrollbar {\n  display: none;\n}\n.pd-related-card {\n  flex: 0 0 140px;\n  display: flex;\n  flex-direction: column;\n  border-radius: 14px;\n  border: 1.5px solid #f0f0f0;\n  overflow: hidden;\n  cursor: pointer;\n  transition:\n    transform 0.18s,\n    box-shadow 0.18s,\n    border-color 0.18s;\n  background: #fff;\n  text-align: left;\n  padding: 0;\n}\n.pd-related-card:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);\n  border-color: #d1d5db;\n}\n.pd-related-card:active {\n  transform: scale(0.97);\n}\n.pd-related-thumb {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  background: #f9fafb;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.pd-related-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.pd-related-emoji {\n  font-size: 48px;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.pd-related-out-badge {\n  position: absolute;\n  bottom: 6px;\n  left: 6px;\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 10px;\n  background: rgba(239, 68, 68, 0.9);\n  color: #fff;\n}\n.pd-related-info {\n  padding: 8px 10px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.pd-related-name {\n  font-size: 12px;\n  font-weight: 700;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  line-height: 1.35;\n}\n.pd-related-price {\n  font-size: 12px;\n  font-weight: 800;\n}\n.pd-btn-back {\n  flex-shrink: 0;\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  border: 2px solid #e5e7eb;\n  background: #fff;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.15s, transform 0.15s;\n  color: #374151;\n}\n.pd-btn-back mat-icon {\n  font-size: 22px;\n}\n.pd-btn-back:hover {\n  background: #f3f4f6;\n}\n.pd-btn-back:active {\n  transform: scale(0.94);\n}\n.pd-btn-cart {\n  flex: 1;\n  padding: 14px;\n  border: none;\n  border-radius: 14px;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  transition: opacity 0.15s, transform 0.15s;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);\n}\n.pd-btn-cart mat-icon {\n  font-size: 20px;\n}\n.pd-btn-cart:hover:not(:disabled) {\n  opacity: 0.88;\n}\n.pd-btn-cart:active:not(:disabled) {\n  transform: scale(0.97);\n}\n.pd-btn-cart:disabled {\n  cursor: not-allowed;\n  box-shadow: none;\n}\n.pd-qty-control {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border: 2px solid currentColor;\n  border-radius: 14px;\n  padding: 6px 8px;\n  height: 48px;\n  box-sizing: border-box;\n}\n.pd-qty-btn {\n  width: 36px;\n  height: 36px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 10px;\n  transition: background 0.12s, transform 0.12s;\n}\n.pd-qty-btn mat-icon {\n  font-size: 20px;\n}\n.pd-qty-btn:hover {\n  background: rgba(0, 0, 0, 0.06);\n}\n.pd-qty-btn:active {\n  transform: scale(0.88);\n}\n.pd-qty-count {\n  font-size: 18px;\n  font-weight: 800;\n  min-width: 28px;\n  text-align: center;\n}\n.pd-cart-pill {\n  position: absolute;\n  top: 14px;\n  right: 16px;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 9px 16px;\n  border-radius: 50px;\n  border: 1.5px solid rgba(255, 255, 255, 0.35);\n  background: rgba(255, 255, 255, 0.18);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  color: #fff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.18s, transform 0.15s;\n  white-space: nowrap;\n  animation: pd-fade-in 0.25s ease;\n}\n.pd-cart-pill mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pd-cart-pill:hover {\n  background: rgba(255, 255, 255, 0.28);\n}\n.pd-cart-pill:active {\n  transform: scale(0.95);\n}\n.pd-cart-pill-badge {\n  min-width: 20px;\n  height: 20px;\n  background: #fff;\n  color: #111827;\n  font-size: 11px;\n  font-weight: 800;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n}\n@keyframes pd-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes pd-slide-up {\n  from {\n    transform: translateY(100%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@media (min-width: 640px) {\n  .pd-backdrop {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n  .pd-sheet {\n    position: fixed;\n    bottom: auto;\n    left: 50%;\n    top: 50%;\n    transform: translate(-50%, -50%);\n    width: 100%;\n    max-width: 480px;\n    border-radius: 24px;\n    max-height: 88dvh;\n    animation: pd-pop-in 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);\n  }\n  .pd-modal-header::before {\n    display: none;\n  }\n  .pd-hero {\n    border-radius: 20px 20px 0 0;\n  }\n  .pd-img {\n    height: auto;\n  }\n}\n@keyframes pd-pop-in {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -48%) scale(0.92);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@media (min-width: 769px) {\n  .pd-sheet {\n    max-width: 920px;\n  }\n  .pd-content {\n    flex-direction: row;\n    align-items: stretch;\n  }\n  .pd-hero {\n    flex: 1 1 50%;\n    min-height: 420px;\n    margin-top: 0;\n    padding: 32px;\n    border-radius: 24px 0 0 24px;\n  }\n  .pd-img {\n    width: 100%;\n    height: 100%;\n    object-fit: contain;\n  }\n  .pd-details {\n    flex: 1 1 50%;\n    justify-content: center;\n    padding: 8px 8px 8px 0;\n  }\n  .pd-body {\n    padding: 12px 40px 8px 20px;\n  }\n  .pd-footer {\n    padding: 12px 32px 32px;\n  }\n  .pd-related {\n    padding: 20px 32px 12px;\n  }\n  .pd-related-card {\n    flex: 0 0 160px;\n  }\n}\n.pd-share {\n  position: absolute;\n  top: 8px;\n  left: 12px;\n  z-index: 2;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(255, 255, 255, 0.92);\n  color: #374151;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);\n}\n.pd-share mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pd-btn-cart--secondary {\n  border: 2px solid;\n}\n.pd-btn-order {\n  flex: 1;\n  padding: 14px;\n  border: none;\n  border-radius: 14px;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.pd-btn-order mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pd-btn-order:active {\n  transform: scale(0.97);\n}\n/*# sourceMappingURL=product-detail-modal.component.css.map */\n'] }]
  }], () => [], { product: [{
    type: Input
  }], category: [{
    type: Input
  }], coverColor: [{
    type: Input
  }], relatedProducts: [{
    type: Input
  }], buyerActions: [{
    type: Input
  }], closed: [{
    type: Output
  }], share: [{
    type: Output
  }], orderNow: [{
    type: Output
  }], productSelected: [{
    type: Output
  }], viewCategory: [{
    type: Output
  }], cartClicked: [{
    type: Output
  }], scrollAreaRef: [{
    type: ViewChild,
    args: ["scrollArea"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductDetailModalComponent, { className: "ProductDetailModalComponent", filePath: "src/app/shared/product-detail-modal/product-detail-modal.component.ts", lineNumber: 17 });
})();

export {
  ProductDetailModalComponent
};
//# debugId=f62e0126-2400-5c97-bd21-96d8b7009eb2
//# sourceMappingURL=chunk-E6PBJ4PF.js.map
