import {
  PublicShopService
} from "./chunk-WFASMJBY.js";
import {
  CartDrawerService
} from "./chunk-AB3M6PCF.js";
import {
  hasRealPromotion,
  readableTextOn
} from "./chunk-NUWHHGQU.js";
import {
  ProductDetailModalComponent
} from "./chunk-E6PBJ4PF.js";
import {
  productShareUrl,
  shareLink,
  shopShareUrl
} from "./chunk-UCWV5CPY.js";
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
  ANNONCE_TYPE_CONFIG
} from "./chunk-XV7HLYQD.js";
import {
  SeoService
} from "./chunk-NWTZC5WX.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-5WXYXENV.js";
import "./chunk-LZKIVSNC.js";
import {
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
import "./chunk-ETQMGDTS.js";
import "./chunk-3NRS32SA.js";
import "./chunk-HDTGSNSR.js";
import "./chunk-JSDHMHAJ.js";
import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  MatRipple,
  MatRippleModule
} from "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-ZYXMN233.js";
import {
  HttpClient,
  registerLocaleData
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  Injectable,
  Input,
  Output,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  model,
  output,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery,
  ɵɵviewQuerySignal
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// node_modules/@angular/common/locales/fr.js
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var u = void 0;
function plural(val) {
  const n = val, i = Math.floor(Math.abs(val)), v = val.toString().replace(/^[^.]*\.?/, "").length, e = parseInt(val.toString().replace(/^[^e]*(e([-+]?\d+))?/, "$2")) || 0;
  if (i === 0 || i === 1)
    return 1;
  if (e === 0 && (!(i === 0) && (i % 1e6 === 0 && v === 0)) || !(e >= 0 && e <= 5))
    return 4;
  return 5;
}
var fr_default = ["fr", [["AM", "PM"]], u, [["D", "L", "M", "M", "J", "V", "S"], ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."], ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], ["di", "lu", "ma", "me", "je", "ve", "sa"]], u, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["janv.", "f\xE9vr.", "mars", "avr.", "mai", "juin", "juil.", "ao\xFBt", "sept.", "oct.", "nov.", "d\xE9c."], ["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"]], u, [["av. J.-C.", "ap. J.-C."], u, ["avant J\xE9sus-Christ", "apr\xE8s J\xE9sus-Christ"]], 1, [6, 0], ["dd/MM/y", "d MMM y", "d MMMM y", "EEEE d MMMM y"], ["HH:mm", "HH:mm:ss", "HH:mm:ss z", "HH:mm:ss zzzz"], ["{1} {0}", "{1}, {0}", u, u], [",", "\u202F", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0\xA0%", "#,##0.00\xA0\xA4", "#E0"], "EUR", "\u20AC", "euro", { "ARS": ["$AR", "$"], "AUD": ["$AU", "$"], "BEF": ["FB"], "BMD": ["$BM", "$"], "BND": ["$BN", "$"], "BYN": [u, "\u0440."], "BZD": ["$BZ", "$"], "CAD": ["$CA", "$"], "CLP": ["$CL", "$"], "CNY": [u, "\xA5"], "COP": ["$CO", "$"], "CYP": ["\xA3CY"], "EGP": [u, "\xA3E"], "FJD": ["$FJ", "$"], "FKP": ["\xA3FK", "\xA3"], "FRF": ["F"], "GBP": ["\xA3GB", "\xA3"], "GIP": ["\xA3GI", "\xA3"], "HKD": [u, "$"], "IEP": ["\xA3IE"], "ILP": ["\xA3IL"], "ITL": ["\u20A4IT"], "JPY": [u, "\xA5"], "KMF": [u, "FC"], "LBP": ["\xA3LB", "\xA3L"], "MTP": ["\xA3MT"], "MXN": ["$MX", "$"], "NAD": ["$NA", "$"], "NIO": [u, "$C"], "NZD": ["$NZ", "$"], "PHP": [u, "\u20B1"], "RHD": ["$RH"], "RON": [u, "L"], "RWF": [u, "FR"], "SBD": ["$SB", "$"], "SGD": ["$SG", "$"], "SRD": ["$SR", "$"], "TOP": [u, "$T"], "TTD": ["$TT", "$"], "TWD": [u, "NT$"], "USD": ["$US", "$"], "UYU": ["$UY", "$"], "WST": ["$WS"], "XCD": [u, "$"], "XPF": ["FCFP"], "ZMW": [u, "Kw"] }, "ltr", plural];

// src/app/core/services/visitor.service.ts
var STORAGE_KEY = "bk_visitor_id";
var VisitorService = class _VisitorService {
  getVisitorId() {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing)
      return existing;
    const id = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, id);
    return id;
  }
  static {
    this.\u0275fac = function VisitorService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisitorService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _VisitorService, factory: _VisitorService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisitorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/core/utils/linkify.util.ts
var URL_PATTERN = /https?:\/\/[^\s<>"'`]+/g;
function splitLinks(text) {
  if (!text)
    return [];
  const segments = [];
  let last = 0;
  for (const match of text.matchAll(URL_PATTERN)) {
    const start = match.index ?? 0;
    const candidate = match[0];
    if (start > last)
      segments.push({ text: text.slice(last, start) });
    segments.push(isHttpUrl(candidate) ? { text: candidate, url: candidate } : { text: candidate });
    last = start + candidate.length;
  }
  if (last < text.length)
    segments.push({ text: text.slice(last) });
  return segments;
}
function isHttpUrl(value) {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch (e) {
    return false;
  }
}

// src/app/features/shop/public-shop/storefront.utils.ts
var DEFAULT_SHOP_ACCENT = "#008060";
var NEW_PRODUCT_DAYS = 7;
var LOW_STOCK_THRESHOLD = 5;
var SORT_OPTIONS = [
  { value: "recent", label: "Plus r\xE9cents" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix d\xE9croissant" },
  { value: "name", label: "Nom A-Z" }
];
var priceFormatter = new Intl.NumberFormat("fr-FR");
function formatPrice(price) {
  return priceFormatter.format(price) + " FCFA";
}
function createdTime(p) {
  const t = new Date(p.createdAt).getTime();
  return Number.isNaN(t) ? 0 : t;
}
function isNewProduct(product, now = Date.now()) {
  const t = createdTime(product);
  return t > 0 && (now - t) / 864e5 <= NEW_PRODUCT_DAYS;
}
function isLowStock(product) {
  return product.inStock !== false && typeof product.stock === "number" && product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;
}
function productBadges(product, now = Date.now()) {
  if (product.inStock === false)
    return [{ kind: "out", label: "\xC9puis\xE9" }];
  const badges = [];
  if (hasRealPromotion(product))
    badges.push({ kind: "promo", label: `-${product.promotion}%` });
  if (isNewProduct(product, now))
    badges.push({ kind: "new", label: "Nouveau" });
  if (isLowStock(product))
    badges.push({ kind: "low-stock", label: "Stock limit\xE9" });
  return badges;
}
function matchesPrice(price, filter) {
  if (!filter)
    return true;
  if (filter.min !== null && price < filter.min)
    return false;
  if (filter.max !== null) {
    if (filter.maxExclusive ? price >= filter.max : price > filter.max)
      return false;
  }
  return true;
}
function normalize(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function matchesSearch(product, search) {
  const q = normalize(search);
  if (!q)
    return true;
  return normalize(product.name).includes(q) || !!product.description && normalize(product.description).includes(q);
}
function filterProducts(products, query) {
  return products.filter((p) => (!query.categoryId || p.categoryId === query.categoryId) && matchesPrice(p.price, query.price) && matchesSearch(p, query.search));
}
function sortProducts(products, sort) {
  const list = [...products];
  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name, "fr", { sensitivity: "base" }));
    default:
      return list.sort((a, b) => createdTime(b) - createdTime(a));
  }
}
function niceRound(value) {
  if (value < 100)
    return Math.max(1, Math.round(value / 5) * 5 || Math.round(value));
  const step = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / step) * step;
}
function buildPriceRanges(prices) {
  const sorted = prices.filter((p) => Number.isFinite(p) && p >= 0).sort((a, b) => a - b);
  if (new Set(sorted).size < 2)
    return [];
  const at = (q) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];
  const bounds = [...new Set([at(0.25), at(0.5), at(0.75)].map(niceRound))].filter((b) => b > sorted[0] && b <= sorted[sorted.length - 1]).sort((a, b) => a - b);
  if (bounds.length === 0)
    return [];
  const ranges = [];
  const count = (f) => sorted.filter((p) => matchesPrice(p, f)).length;
  const first = { min: null, max: bounds[0], maxExclusive: true };
  ranges.push(__spreadProps(__spreadValues({ id: `lt-${bounds[0]}`, label: `Moins de ${formatPrice(bounds[0])}` }, first), { count: count(first) }));
  for (let i = 0; i < bounds.length - 1; i++) {
    const f = { min: bounds[i], max: bounds[i + 1], maxExclusive: true };
    ranges.push(__spreadProps(__spreadValues({
      id: `${bounds[i]}-${bounds[i + 1]}`,
      label: `${priceFormatter.format(bounds[i])} \u2013 ${formatPrice(bounds[i + 1])}`
    }, f), {
      count: count(f)
    }));
  }
  const lastBound = bounds[bounds.length - 1];
  const last = { min: lastBound, max: null };
  ranges.push(__spreadProps(__spreadValues({ id: `gte-${lastBound}`, label: `${formatPrice(lastBound)} et plus` }, last), { count: count(last) }));
  return ranges.filter((r) => r.count > 0);
}
function samePriceFilter(a, b) {
  if (!a || !b)
    return a === b;
  return a.min === b.min && a.max === b.max && !!a.maxExclusive === !!b.maxExclusive;
}
function describePriceFilter(f) {
  if (f.min !== null && f.max !== null) {
    return `${priceFormatter.format(f.min)} \u2013 ${formatPrice(f.max)}`;
  }
  if (f.min !== null)
    return `D\xE8s ${formatPrice(f.min)}`;
  if (f.max !== null)
    return `${f.maxExclusive ? "Moins de" : "Jusqu'\xE0"} ${formatPrice(f.max)}`;
  return "";
}
function whatsappUrl(company, message = "Bonjour, je viens de votre boutique en ligne") {
  const phone = (company?.fullPhone || company?.phone || "").replace(/\D/g, "");
  if (!phone)
    return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
function isImageUrl(value) {
  return !!value && (value.startsWith("http") || value.startsWith("data:"));
}

// src/app/features/shop/public-shop/components/wa-icon.component.ts
var WaIconComponent = class _WaIconComponent {
  static {
    this.\u0275fac = function WaIconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WaIconComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WaIconComponent, selectors: [["app-wa-icon"]], decls: 2, vars: 0, consts: [["viewBox", "0 0 32 32", "aria-hidden", "true", "focusable", "false", "fill", "currentColor"], ["d", "M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.822 6.51L4 29l7.695-1.793A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22a9.940 9.940 0 0 1-5.090-1.396l-.364-.216-4.566 1.064 1.088-4.440-.237-.373A9.960 9.960 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.470-7.470c-.3-.15-1.770-.873-2.044-.972-.273-.1-.472-.15-.67.15-.2.298-.772.972-.946 1.170-.174.2-.348.224-.647.075-.3-.15-1.265-.466-2.410-1.485-.89-.794-1.491-1.774-1.665-2.073-.175-.3-.019-.462.131-.61.135-.134.3-.35.45-.524.15-.175.2-.3.3-.498.1-.2.05-.374-.025-.524-.075-.15-.67-1.614-.917-2.210-.242-.58-.488-.5-.67-.51l-.57-.01c-.2 0-.524.075-.798.374-.273.3-1.040 1.017-1.040 2.480s1.065 2.877 1.213 3.075c.15.2 2.096 3.2 5.077 4.487.71.307 1.263.49 1.695.627.712.227 1.360.195 1.872.118.571-.085 1.770-.724 2.020-1.422.248-.698.248-1.297.174-1.422-.075-.124-.273-.2-.572-.348z"]], template: function WaIconComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElementStart(0, "svg", 0);
        \u0275\u0275domElement(1, "path", 1);
        \u0275\u0275domElementEnd();
      }
    }, styles: ["\n[_nghost-%COMP%] {\n  display: inline-flex;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\nsvg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=wa-icon.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WaIconComponent, [{
    type: Component,
    args: [{ selector: "app-wa-icon", standalone: true, template: `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.822 6.51L4 29l7.695-1.793A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22a9.940 9.940 0 0 1-5.090-1.396l-.364-.216-4.566 1.064 1.088-4.440-.237-.373A9.960 9.960 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.470-7.470c-.3-.15-1.770-.873-2.044-.972-.273-.1-.472-.15-.67.15-.2.298-.772.972-.946 1.170-.174.2-.348.224-.647.075-.3-.15-1.265-.466-2.410-1.485-.89-.794-1.491-1.774-1.665-2.073-.175-.3-.019-.462.131-.61.135-.134.3-.35.45-.524.15-.175.2-.3.3-.498.1-.2.05-.374-.025-.524-.075-.15-.67-1.614-.917-2.210-.242-.58-.488-.5-.67-.51l-.57-.01c-.2 0-.524.075-.798.374-.273.3-1.040 1.017-1.040 2.480s1.065 2.877 1.213 3.075c.15.2 2.096 3.2 5.077 4.487.71.307 1.263.49 1.695.627.712.227 1.360.195 1.872.118.571-.085 1.770-.724 2.020-1.422.248-.698.248-1.297.174-1.422-.075-.124-.273-.2-.572-.348z"/>
    </svg>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;721fba69772bcae1;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\shop\\public-shop\\components\\wa-icon.component.ts */\n:host {\n  display: inline-flex;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\nsvg {\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=wa-icon.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WaIconComponent, { className: "WaIconComponent", filePath: "src/app/features/shop/public-shop/components/wa-icon.component.ts", lineNumber: 18 });
})();

// src/app/features/shop/public-shop/components/shop-sidebar/shop-sidebar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ShopSidebarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 22);
    \u0275\u0275listener("error", function ShopSidebarComponent_Conditional_4_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logoFailed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.company().logo)("alt", "Logo " + ctx_r1.company().name);
  }
}
function ShopSidebarComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.company().logo && !ctx_r1.isImageUrl(ctx_r1.company().logo) ? ctx_r1.company().logo : "\u{1F3EA}");
  }
}
function ShopSidebarComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("title", ctx_r1.company().description);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.company().description);
  }
}
function ShopSidebarComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 9)(1, "mat-icon", 5);
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.company().address);
  }
}
function ShopSidebarComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.totalCount());
  }
}
function ShopSidebarComponent_For_22_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx.get(cat_r4.id) ?? 0);
  }
}
function ShopSidebarComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function ShopSidebarComponent_For_22_Template_button_click_0_listener() {
      const cat_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.categorySelected.emit(cat_r4.id));
    });
    \u0275\u0275elementStart(1, "span", 13)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, ShopSidebarComponent_For_22_Conditional_6_Template, 2, 1, "span", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    const cat_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%cat-color", cat_r4.color);
    \u0275\u0275classProp("active", ctx_r1.activeCategoryId() === cat_r4.id);
    \u0275\u0275property("title", cat_r4.name);
    \u0275\u0275attribute("aria-current", ctx_r1.activeCategoryId() === cat_r4.id ? "true" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cat_r4.icon || "category");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r4.name);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_16_0 = ctx_r1.categoryCounts()) ? 6 : -1, tmp_16_0);
  }
}
function ShopSidebarComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "p", 19);
    \u0275\u0275text(2, "Besoin d'aide ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 20);
    \u0275\u0275text(4, "Contactez-nous, nous vous r\xE9pondons sur WhatsApp.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 24);
    \u0275\u0275listener("click", function ShopSidebarComponent_Conditional_32_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.contact.emit());
    });
    \u0275\u0275element(6, "app-wa-icon");
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "\xC9crire sur WhatsApp");
    \u0275\u0275elementEnd()()();
  }
}
var ShopSidebarComponent = class _ShopSidebarComponent {
  constructor() {
    this.company = input.required(
      ...ngDevMode ? [{ debugName: "company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categories = input(
      [],
      ...ngDevMode ? [{ debugName: "categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategoryId = input(
      null,
      ...ngDevMode ? [{ debugName: "activeCategoryId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalCount = input(
      null,
      ...ngDevMode ? [{ debugName: "totalCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryCounts = input(
      null,
      ...ngDevMode ? [{ debugName: "categoryCounts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasWhatsapp = input(
      false,
      ...ngDevMode ? [{ debugName: "hasWhatsapp" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categorySelected = output();
    this.contact = output();
    this.logoFailed = signal(
      false,
      ...ngDevMode ? [{ debugName: "logoFailed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isImageUrl = isImageUrl;
  }
  static {
    this.\u0275fac = function ShopSidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopSidebarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShopSidebarComponent, selectors: [["app-shop-sidebar"]], inputs: { company: [1, "company"], categories: [1, "categories"], activeCategoryId: [1, "activeCategoryId"], totalCount: [1, "totalCount"], categoryCounts: [1, "categoryCounts"], hasWhatsapp: [1, "hasWhatsapp"] }, outputs: { categorySelected: "categorySelected", contact: "contact" }, decls: 33, vars: 10, consts: [["aria-label", "Boutique et cat\xE9gories", 1, "sb"], [1, "sb-scroll"], [1, "sb-shop"], [1, "sb-logo"], [3, "src", "alt"], ["aria-hidden", "true"], [1, "sb-shop-text"], [1, "sb-name", 3, "title"], [1, "sb-desc", 3, "title"], [1, "sb-loc"], ["aria-label", "Cat\xE9gories", 1, "sb-nav"], [1, "sb-nav-title"], ["type", "button", "title", "Tous les produits", 1, "sb-item", 3, "click"], [1, "sb-item-icon"], [1, "sb-item-label"], [1, "sb-count"], ["type", "button", 1, "sb-item", 3, "active", "--%NS%cat-color", "title"], [1, "sb-card", "sb-card--trust"], [1, "sb-card-icon"], [1, "sb-card-title"], [1, "sb-card-text"], [1, "sb-card", "sb-card--help"], [3, "error", "src", "alt"], ["type", "button", 1, "sb-item", 3, "click", "title"], ["type", "button", "aria-label", "Contacter la boutique sur WhatsApp", "title", "Contacter la boutique sur WhatsApp", 1, "sb-wa", 3, "click"]], template: function ShopSidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "aside", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
        \u0275\u0275conditionalCreate(4, ShopSidebarComponent_Conditional_4_Template, 1, 2, "img", 4)(5, ShopSidebarComponent_Conditional_5_Template, 2, 1, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 6)(7, "p", 7);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(9, ShopSidebarComponent_Conditional_9_Template, 2, 2, "p", 8);
        \u0275\u0275conditionalCreate(10, ShopSidebarComponent_Conditional_10_Template, 5, 1, "p", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "nav", 10)(12, "p", 11);
        \u0275\u0275text(13, "Cat\xE9gories");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "button", 12);
        \u0275\u0275listener("click", function ShopSidebarComponent_Template_button_click_14_listener() {
          return ctx.categorySelected.emit(null);
        });
        \u0275\u0275elementStart(15, "span", 13)(16, "mat-icon");
        \u0275\u0275text(17, "storefront");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "span", 14);
        \u0275\u0275text(19, "Tous les produits");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(20, ShopSidebarComponent_Conditional_20_Template, 2, 1, "span", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(21, ShopSidebarComponent_For_22_Template, 7, 9, "button", 16, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 17)(24, "span", 18)(25, "mat-icon");
        \u0275\u0275text(26, "verified_user");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div")(28, "p", 19);
        \u0275\u0275text(29, "Boutique fiable");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "p", 20);
        \u0275\u0275text(31, "Achetez en toute confiance : votre commande est transmise directement au commer\xE7ant.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(32, ShopSidebarComponent_Conditional_32_Template, 9, 0, "div", 21);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.isImageUrl(ctx.company().logo) && !ctx.logoFailed() ? 4 : 5);
        \u0275\u0275advance(3);
        \u0275\u0275property("title", ctx.company().name);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.company().name);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.company().description ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.company().address ? 10 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.activeCategoryId() === null);
        \u0275\u0275attribute("aria-current", ctx.activeCategoryId() === null ? "true" : null);
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.totalCount() !== null ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.categories());
        \u0275\u0275advance(11);
        \u0275\u0275conditional(ctx.hasWhatsapp() ? 32 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon, WaIconComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.sb[_ngcontent-%COMP%] {\n  height: 100%;\n  background: #fff;\n  border-right: 1px solid var(--%NS%shop-line, #e6ece9);\n}\n.sb-scroll[_ngcontent-%COMP%] {\n  height: 100%;\n  overflow-y: auto;\n  padding: 22px 16px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  scrollbar-width: thin;\n  scrollbar-color: #d5dedb transparent;\n}\n.sb-shop[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 16px;\n  border-radius: 16px;\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n}\n.sb-logo[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 4px 14px -6px rgba(16, 24, 40, 0.25);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.sb-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.sb-logo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 34px;\n  line-height: 1;\n}\n.sb-shop-text[_ngcontent-%COMP%] {\n  min-width: 0;\n  width: 100%;\n}\n.sb-name[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 900;\n  line-height: 1.25;\n  color: #1c2b2a;\n  overflow-wrap: anywhere;\n}\n.sb-desc[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 13px;\n  line-height: 1.5;\n  color: #546563;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.sb-loc[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 4px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.sb-loc[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.sb-loc[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n.sb-nav[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sb-nav-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px 10px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  color: #8a9896;\n}\n.sb-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 44px;\n  padding: 6px 10px;\n  border: none;\n  border-radius: 12px;\n  background: transparent;\n  color: #3a4a48;\n  font-family: var(--%NS%font-body);\n  font-size: 14px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.sb-item[_ngcontent-%COMP%]:hover {\n  background: #f3f6f5;\n}\n.sb-item[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: -2px;\n}\n.sb-item.active[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n.sb-item.active[_ngcontent-%COMP%]   .sb-item-icon[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: inherit;\n}\n.sb-item.active[_ngcontent-%COMP%]   .sb-count[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: inherit;\n}\n.sb-item-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: color-mix(in srgb, var(--%NS%cat-color, var(--%NS%shop-accent)) 13%, #fff);\n  color: var(--%NS%cat-color, var(--%NS%shop-accent));\n}\n.sb-item-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.sb-item-label[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sb-count[_ngcontent-%COMP%] {\n  min-width: 26px;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: #eef2f1;\n  color: #5d6e6c;\n  font-size: 11.5px;\n  font-weight: 800;\n  text-align: center;\n}\n.sb-card[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 16px;\n  border: 1px solid var(--%NS%shop-line, #e6ece9);\n}\n.sb-card--trust[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: flex-start;\n}\n.sb-card-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.sb-card-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.sb-card-title[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n  color: #1c2b2a;\n}\n.sb-card-text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: #627371;\n}\n.sb-card--help[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      160deg,\n      color-mix(in srgb, var(--%NS%shop-accent) 9%, #fff),\n      #fff 70%);\n}\n.sb-wa[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  width: 100%;\n  height: 42px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none;\n  border-radius: 10px;\n  background: #25d366;\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease;\n}\n.sb-wa[_ngcontent-%COMP%]   app-wa-icon[_ngcontent-%COMP%] {\n  width: 19px;\n  height: 19px;\n}\n.sb-wa[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n}\n.sb-wa[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #128c7e;\n  outline-offset: 2px;\n}\n@media (max-width: 1099px) {\n  .sb-scroll[_ngcontent-%COMP%] {\n    padding: 16px 10px;\n    gap: 14px;\n    align-items: center;\n  }\n  .sb-shop[_ngcontent-%COMP%] {\n    padding: 0;\n    background: none;\n    align-items: center;\n  }\n  .sb-logo[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 52px;\n    border-radius: 14px;\n  }\n  .sb-shop-text[_ngcontent-%COMP%], \n   .sb-nav-title[_ngcontent-%COMP%], \n   .sb-item-label[_ngcontent-%COMP%], \n   .sb-count[_ngcontent-%COMP%], \n   .sb-card--trust[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .sb-nav[_ngcontent-%COMP%] {\n    align-items: center;\n    width: 100%;\n  }\n  .sb-item[_ngcontent-%COMP%] {\n    justify-content: center;\n    padding: 6px;\n    width: 52px;\n    min-height: 48px;\n  }\n  .sb-card--help[_ngcontent-%COMP%] {\n    padding: 0;\n    border: none;\n    background: none;\n  }\n  .sb-card--help[_ngcontent-%COMP%]   .sb-card-title[_ngcontent-%COMP%], \n   .sb-card--help[_ngcontent-%COMP%]   .sb-card-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .sb-wa[_ngcontent-%COMP%] {\n    width: 48px;\n    height: 48px;\n    margin: 0;\n    border-radius: 50%;\n  }\n  .sb-wa[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .sb-wa[_ngcontent-%COMP%]   app-wa-icon[_ngcontent-%COMP%] {\n    width: 22px;\n    height: 22px;\n  }\n}\n/*# sourceMappingURL=shop-sidebar.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopSidebarComponent, [{
    type: Component,
    args: [{ selector: "app-shop-sidebar", standalone: true, imports: [MatIconModule, WaIconComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<aside class="sb" aria-label="Boutique et cat\xE9gories">
  <div class="sb-scroll">
    <!-- Identit\xE9 de la boutique -->
    <div class="sb-shop">
      <div class="sb-logo">
        @if (isImageUrl(company().logo) && !logoFailed()) {
          <img [src]="company().logo" [alt]="'Logo ' + company().name" (error)="logoFailed.set(true)" />
        } @else {
          <span aria-hidden="true">{{ company().logo && !isImageUrl(company().logo) ? company().logo : '\u{1F3EA}' }}</span>
        }
      </div>
      <div class="sb-shop-text">
        <p class="sb-name" [title]="company().name">{{ company().name }}</p>
        @if (company().description) {
          <p class="sb-desc" [title]="company().description">{{ company().description }}</p>
        }
        @if (company().address) {
          <p class="sb-loc">
            <mat-icon aria-hidden="true">location_on</mat-icon>
            <span>{{ company().address }}</span>
          </p>
        }
      </div>
    </div>

    <!-- Cat\xE9gories -->
    <nav class="sb-nav" aria-label="Cat\xE9gories">
      <p class="sb-nav-title">Cat\xE9gories</p>
      <button type="button" class="sb-item" [class.active]="activeCategoryId() === null"
              [attr.aria-current]="activeCategoryId() === null ? 'true' : null"
              (click)="categorySelected.emit(null)" title="Tous les produits">
        <span class="sb-item-icon"><mat-icon>storefront</mat-icon></span>
        <span class="sb-item-label">Tous les produits</span>
        @if (totalCount() !== null) {
          <span class="sb-count">{{ totalCount() }}</span>
        }
      </button>
      @for (cat of categories(); track cat.id) {
        <button type="button" class="sb-item" [class.active]="activeCategoryId() === cat.id"
                [attr.aria-current]="activeCategoryId() === cat.id ? 'true' : null"
                [style.--cat-color]="cat.color"
                (click)="categorySelected.emit(cat.id)" [title]="cat.name">
          <span class="sb-item-icon"><mat-icon>{{ cat.icon || 'category' }}</mat-icon></span>
          <span class="sb-item-label">{{ cat.name }}</span>
          @if (categoryCounts(); as counts) {
            <span class="sb-count">{{ counts.get(cat.id) ?? 0 }}</span>
          }
        </button>
      }
    </nav>

    <!-- Confiance -->
    <div class="sb-card sb-card--trust">
      <span class="sb-card-icon"><mat-icon>verified_user</mat-icon></span>
      <div>
        <p class="sb-card-title">Boutique fiable</p>
        <p class="sb-card-text">Achetez en toute confiance : votre commande est transmise directement au commer\xE7ant.</p>
      </div>
    </div>

    <!-- Aide -->
    @if (hasWhatsapp()) {
      <div class="sb-card sb-card--help">
        <p class="sb-card-title">Besoin d'aide ?</p>
        <p class="sb-card-text">Contactez-nous, nous vous r\xE9pondons sur WhatsApp.</p>
        <button type="button" class="sb-wa" (click)="contact.emit()"
                aria-label="Contacter la boutique sur WhatsApp" title="Contacter la boutique sur WhatsApp">
          <app-wa-icon />
          <span>\xC9crire sur WhatsApp</span>
        </button>
      </div>
    }
  </div>
</aside>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/components/shop-sidebar/shop-sidebar.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.sb {\n  height: 100%;\n  background: #fff;\n  border-right: 1px solid var(--shop-line, #e6ece9);\n}\n.sb-scroll {\n  height: 100%;\n  overflow-y: auto;\n  padding: 22px 16px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  scrollbar-width: thin;\n  scrollbar-color: #d5dedb transparent;\n}\n.sb-shop {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 16px;\n  border-radius: 16px;\n  background: var(--shop-accent-soft, #e6f4ef);\n}\n.sb-logo {\n  width: 64px;\n  height: 64px;\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 4px 14px -6px rgba(16, 24, 40, 0.25);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.sb-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.sb-logo span {\n  font-size: 34px;\n  line-height: 1;\n}\n.sb-shop-text {\n  min-width: 0;\n  width: 100%;\n}\n.sb-name {\n  margin: 0 0 4px;\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 900;\n  line-height: 1.25;\n  color: #1c2b2a;\n  overflow-wrap: anywhere;\n}\n.sb-desc {\n  margin: 0 0 8px;\n  font-size: 13px;\n  line-height: 1.5;\n  color: #546563;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.sb-loc {\n  margin: 0;\n  display: flex;\n  align-items: flex-start;\n  gap: 4px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.sb-loc mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.sb-loc span {\n  overflow-wrap: anywhere;\n}\n.sb-nav {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sb-nav-title {\n  margin: 0 0 6px 10px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  color: #8a9896;\n}\n.sb-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 44px;\n  padding: 6px 10px;\n  border: none;\n  border-radius: 12px;\n  background: transparent;\n  color: #3a4a48;\n  font-family: var(--font-body);\n  font-size: 14px;\n  font-weight: 600;\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.sb-item:hover {\n  background: #f3f6f5;\n}\n.sb-item:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: -2px;\n}\n.sb-item.active {\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n.sb-item.active .sb-item-icon {\n  background: rgba(255, 255, 255, 0.2);\n  color: inherit;\n}\n.sb-item.active .sb-count {\n  background: rgba(255, 255, 255, 0.22);\n  color: inherit;\n}\n.sb-item-icon {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: color-mix(in srgb, var(--cat-color, var(--shop-accent)) 13%, #fff);\n  color: var(--cat-color, var(--shop-accent));\n}\n.sb-item-icon mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.sb-item-label {\n  flex: 1;\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.sb-count {\n  min-width: 26px;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: #eef2f1;\n  color: #5d6e6c;\n  font-size: 11.5px;\n  font-weight: 800;\n  text-align: center;\n}\n.sb-card {\n  padding: 16px;\n  border-radius: 16px;\n  border: 1px solid var(--shop-line, #e6ece9);\n}\n.sb-card--trust {\n  display: flex;\n  gap: 12px;\n  align-items: flex-start;\n}\n.sb-card-icon {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: var(--shop-accent-soft, #e6f4ef);\n  color: var(--shop-accent-text, var(--shop-accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.sb-card-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.sb-card-title {\n  margin: 0 0 4px;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n  color: #1c2b2a;\n}\n.sb-card-text {\n  margin: 0;\n  font-size: 12.5px;\n  line-height: 1.5;\n  color: #627371;\n}\n.sb-card--help {\n  background:\n    linear-gradient(\n      160deg,\n      color-mix(in srgb, var(--shop-accent) 9%, #fff),\n      #fff 70%);\n}\n.sb-wa {\n  margin-top: 12px;\n  width: 100%;\n  height: 42px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none;\n  border-radius: 10px;\n  background: #25d366;\n  color: #fff;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease;\n}\n.sb-wa app-wa-icon {\n  width: 19px;\n  height: 19px;\n}\n.sb-wa:hover {\n  filter: brightness(0.94);\n}\n.sb-wa:focus-visible {\n  outline: 2px solid #128c7e;\n  outline-offset: 2px;\n}\n@media (max-width: 1099px) {\n  .sb-scroll {\n    padding: 16px 10px;\n    gap: 14px;\n    align-items: center;\n  }\n  .sb-shop {\n    padding: 0;\n    background: none;\n    align-items: center;\n  }\n  .sb-logo {\n    width: 52px;\n    height: 52px;\n    border-radius: 14px;\n  }\n  .sb-shop-text,\n  .sb-nav-title,\n  .sb-item-label,\n  .sb-count,\n  .sb-card--trust {\n    display: none;\n  }\n  .sb-nav {\n    align-items: center;\n    width: 100%;\n  }\n  .sb-item {\n    justify-content: center;\n    padding: 6px;\n    width: 52px;\n    min-height: 48px;\n  }\n  .sb-card--help {\n    padding: 0;\n    border: none;\n    background: none;\n  }\n  .sb-card--help .sb-card-title,\n  .sb-card--help .sb-card-text {\n    display: none;\n  }\n  .sb-wa {\n    width: 48px;\n    height: 48px;\n    margin: 0;\n    border-radius: 50%;\n  }\n  .sb-wa span {\n    display: none;\n  }\n  .sb-wa app-wa-icon {\n    width: 22px;\n    height: 22px;\n  }\n}\n/*# sourceMappingURL=shop-sidebar.component.css.map */\n'] }]
  }], null, { company: [{ type: Input, args: [{ isSignal: true, alias: "company", required: true }] }], categories: [{ type: Input, args: [{ isSignal: true, alias: "categories", required: false }] }], activeCategoryId: [{ type: Input, args: [{ isSignal: true, alias: "activeCategoryId", required: false }] }], totalCount: [{ type: Input, args: [{ isSignal: true, alias: "totalCount", required: false }] }], categoryCounts: [{ type: Input, args: [{ isSignal: true, alias: "categoryCounts", required: false }] }], hasWhatsapp: [{ type: Input, args: [{ isSignal: true, alias: "hasWhatsapp", required: false }] }], categorySelected: [{ type: Output, args: ["categorySelected"] }], contact: [{ type: Output, args: ["contact"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShopSidebarComponent, { className: "ShopSidebarComponent", filePath: "src/app/features/shop/public-shop/components/shop-sidebar/shop-sidebar.component.ts", lineNumber: 16 });
})();

// src/app/features/shop/public-shop/components/shop-header/shop-header.component.ts
var _c0 = ["searchInput"];
function ShopHeaderComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ShopHeaderComponent_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.back.emit());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "arrow_back");
    \u0275\u0275elementEnd()();
  }
}
function ShopHeaderComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 22);
    \u0275\u0275listener("error", function ShopHeaderComponent_Conditional_8_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logoFailed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.company().logo);
  }
}
function ShopHeaderComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.company().logo && !ctx_r1.isImageUrl(ctx_r1.company().logo) ? ctx_r1.company().logo : "\u{1F3EA}");
  }
}
function ShopHeaderComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function ShopHeaderComponent_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clear());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ShopHeaderComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function ShopHeaderComponent_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.contact.emit());
    });
    \u0275\u0275element(1, "app-wa-icon");
    \u0275\u0275elementStart(2, "span", 20);
    \u0275\u0275text(3, "WhatsApp");
    \u0275\u0275elementEnd()();
  }
}
function ShopHeaderComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cartCount());
  }
}
var ShopHeaderComponent = class _ShopHeaderComponent {
  constructor() {
    this.company = input.required(
      ...ngDevMode ? [{ debugName: "company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.search = model(
      "",
      ...ngDevMode ? [{ debugName: "search" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartCount = input(
      0,
      ...ngDevMode ? [{ debugName: "cartCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasWhatsapp = input(
      false,
      ...ngDevMode ? [{ debugName: "hasWhatsapp" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showBack = input(
      false,
      ...ngDevMode ? [{ debugName: "showBack" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sidebarCollapsed = input(
      false,
      ...ngDevMode ? [{ debugName: "sidebarCollapsed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sidebarToggled = output();
    this.cartOpened = output();
    this.contact = output();
    this.shared = output();
    this.back = output();
    this.logoFailed = signal(
      false,
      ...ngDevMode ? [{ debugName: "logoFailed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isImageUrl = isImageUrl;
    this.searchInput = viewChild(
      "searchInput",
      ...ngDevMode ? [{ debugName: "searchInput" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  clear() {
    this.search.set("");
    this.searchInput()?.nativeElement.focus();
  }
  static {
    this.\u0275fac = function ShopHeaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopHeaderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShopHeaderComponent, selectors: [["app-shop-header"]], viewQuery: function ShopHeaderComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.searchInput, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { company: [1, "company"], search: [1, "search"], cartCount: [1, "cartCount"], hasWhatsapp: [1, "hasWhatsapp"], showBack: [1, "showBack"], sidebarCollapsed: [1, "sidebarCollapsed"] }, outputs: { search: "searchChange", sidebarToggled: "sidebarToggled", cartOpened: "cartOpened", contact: "contact", shared: "shared", back: "back" }, decls: 30, vars: 14, consts: [["searchInput", ""], [1, "hd"], [1, "hd-top"], ["type", "button", "aria-controls", "vs-sidebar", 1, "hd-icon", "hd-toggle", 3, "click", "title"], ["type", "button", "aria-label", "Toutes les boutiques", "title", "Toutes les boutiques", 1, "hd-icon", "hd-back"], [1, "hd-brand"], [1, "hd-logo"], ["alt", "", 3, "src"], ["aria-hidden", "true"], [1, "hd-name"], [1, "hd-search"], ["aria-hidden", "true", 1, "hd-search-icon"], ["type", "search", "placeholder", "Rechercher un produit...", "aria-label", "Rechercher un produit", "autocomplete", "off", "enterkeyhint", "search", 1, "hd-search-input", 3, "input", "value"], ["type", "button", "aria-label", "Effacer la recherche", 1, "hd-search-clear"], [1, "hd-actions"], ["type", "button", "aria-label", "Partager la boutique", "title", "Partager la boutique", 1, "hd-icon", "hd-share", 3, "click"], ["type", "button", "aria-label", "Contacter la boutique sur WhatsApp", 1, "hd-btn", "hd-wa"], ["type", "button", 1, "hd-btn", "hd-cart", 3, "click"], [1, "hd-cart-icon"], [1, "hd-badge"], [1, "hd-btn-label"], ["type", "button", "aria-label", "Toutes les boutiques", "title", "Toutes les boutiques", 1, "hd-icon", "hd-back", 3, "click"], ["alt", "", 3, "error", "src"], ["type", "button", "aria-label", "Effacer la recherche", 1, "hd-search-clear", 3, "click"], ["type", "button", "aria-label", "Contacter la boutique sur WhatsApp", 1, "hd-btn", "hd-wa", 3, "click"]], template: function ShopHeaderComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "div", 2)(2, "button", 3);
        \u0275\u0275listener("click", function ShopHeaderComponent_Template_button_click_2_listener() {
          return ctx.sidebarToggled.emit();
        });
        \u0275\u0275elementStart(3, "mat-icon");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(5, ShopHeaderComponent_Conditional_5_Template, 3, 0, "button", 4);
        \u0275\u0275elementStart(6, "div", 5)(7, "span", 6);
        \u0275\u0275conditionalCreate(8, ShopHeaderComponent_Conditional_8_Template, 1, 1, "img", 7)(9, ShopHeaderComponent_Conditional_9_Template, 2, 1, "span", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "span", 9);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "label", 10)(13, "mat-icon", 11);
        \u0275\u0275text(14, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "input", 12, 0);
        \u0275\u0275listener("input", function ShopHeaderComponent_Template_input_input_15_listener($event) {
          return ctx.search.set($event.target.value);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, ShopHeaderComponent_Conditional_17_Template, 3, 0, "button", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 14)(19, "button", 15);
        \u0275\u0275listener("click", function ShopHeaderComponent_Template_button_click_19_listener() {
          return ctx.shared.emit();
        });
        \u0275\u0275elementStart(20, "mat-icon");
        \u0275\u0275text(21, "share");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(22, ShopHeaderComponent_Conditional_22_Template, 4, 0, "button", 16);
        \u0275\u0275elementStart(23, "button", 17);
        \u0275\u0275listener("click", function ShopHeaderComponent_Template_button_click_23_listener() {
          return ctx.cartOpened.emit();
        });
        \u0275\u0275elementStart(24, "span", 18)(25, "mat-icon");
        \u0275\u0275text(26, "shopping_cart");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(27, ShopHeaderComponent_Conditional_27_Template, 2, 1, "span", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "span", 20);
        \u0275\u0275text(29, "Panier");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("hd--collapsed", ctx.sidebarCollapsed());
        \u0275\u0275advance(2);
        \u0275\u0275property("title", ctx.sidebarCollapsed() ? "Afficher le menu" : "Masquer le menu");
        \u0275\u0275attribute("aria-expanded", !ctx.sidebarCollapsed())("aria-label", ctx.sidebarCollapsed() ? "Afficher le menu de la boutique" : "Masquer le menu de la boutique");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.sidebarCollapsed() ? "menu" : "menu_open");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showBack() ? 5 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isImageUrl(ctx.company().logo) && !ctx.logoFailed() ? 8 : 9);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.company().name);
        \u0275\u0275advance(4);
        \u0275\u0275property("value", ctx.search());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.search() ? 17 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.hasWhatsapp() ? 22 : -1);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.cartCount() > 0 ? "Panier, " + ctx.cartCount() + " article" + (ctx.cartCount() > 1 ? "s" : "") : "Panier vide");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.cartCount() > 0 ? 27 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon, WaIconComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.hd[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.92);\n  backdrop-filter: saturate(1.4) blur(10px);\n  -webkit-backdrop-filter: saturate(1.4) blur(10px);\n  border-bottom: 1px solid var(--%NS%shop-line, #e6ece9);\n}\n.hd-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 72px;\n  padding: 12px clamp(16px, 2.4vw, 32px);\n}\n.hd-brand[_ngcontent-%COMP%] {\n  display: none;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.hd-logo[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 11px;\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.hd-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.hd-logo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 21px;\n  line-height: 1;\n}\n.hd-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 900;\n  color: #1c2b2a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.hd-search[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  max-width: 640px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: var(--%NS%input-height, 48px);\n  padding: 0 6px 0 14px;\n  background: var(--%NS%input-bg, #fff);\n  border: 1px solid var(--%NS%input-border, #c9d6df);\n  border-radius: var(--%NS%input-radius, 8px);\n  transition: var(--%NS%input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n  cursor: text;\n}\n.hd-search[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover, #a7bac7);\n}\n.hd-search[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%shop-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%shop-accent) 14%, transparent);\n}\n.hd-search-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%input-icon, #94a3b0);\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  flex-shrink: 0;\n}\n.hd-search-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--%NS%font-body);\n  font-size: 15px;\n  color: #1c2b2a;\n  appearance: none;\n}\n.hd-search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder, #a3b1bc);\n}\n.hd-search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  appearance: none;\n}\n.hd-search-clear[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  background: transparent;\n  color: #7a8a88;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.hd-search-clear[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.hd-search-clear[_ngcontent-%COMP%]:hover {\n  background: #f1f5f4;\n  color: #1c2b2a;\n}\n.hd-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.hd-icon[_ngcontent-%COMP%], \n.hd-btn[_ngcontent-%COMP%] {\n  height: 46px;\n  border-radius: 12px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  cursor: pointer;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n  transition:\n    background 0.15s ease,\n    border-color 0.15s ease,\n    filter 0.15s ease;\n}\n.hd-icon[_ngcontent-%COMP%]:focus-visible, \n.hd-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.hd-icon[_ngcontent-%COMP%] {\n  width: 46px;\n  flex-shrink: 0;\n  border: 1px solid var(--%NS%shop-line, #e6ece9);\n  background: #fff;\n  color: #3a4a48;\n}\n.hd-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.hd-icon[_ngcontent-%COMP%]:hover {\n  background: #f3f6f5;\n}\n.hd-btn[_ngcontent-%COMP%] {\n  padding: 0 16px;\n  border: 1px solid transparent;\n}\n.hd-wa[_ngcontent-%COMP%] {\n  background: #25d366;\n  color: #fff;\n}\n.hd-wa[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n}\n.hd-cart[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n.hd-cart[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.93);\n}\n.hd-cart-icon[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n}\n.hd-cart-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.hd-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -8px;\n  right: -10px;\n  min-width: 19px;\n  height: 19px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: #e5484d;\n  color: #fff;\n  border: 2px solid var(--%NS%shop-accent);\n  font-family: var(--%NS%font-body);\n  font-size: 10.5px;\n  font-weight: 800;\n  line-height: 15px;\n  text-align: center;\n  box-sizing: border-box;\n  animation: _ngcontent-%COMP%_hd-bump 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_hd-bump {\n  0% {\n    transform: scale(0.6);\n  }\n  70% {\n    transform: scale(1.15);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.hd--collapsed[_ngcontent-%COMP%]   .hd-brand[_ngcontent-%COMP%] {\n  display: flex;\n  max-width: 260px;\n}\n@media (max-width: 1099px) {\n  .hd-brand[_ngcontent-%COMP%] {\n    display: flex;\n    max-width: 220px;\n  }\n  .hd-wa[_ngcontent-%COMP%]   .hd-btn-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hd-wa[_ngcontent-%COMP%] {\n    width: 46px;\n    padding: 0;\n  }\n}\n@media (max-width: 768px) {\n  .hd-top[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 10px 8px;\n    min-height: 0;\n    padding: 10px 14px 12px;\n  }\n  .hd-brand[_ngcontent-%COMP%] {\n    flex: 1;\n    max-width: none;\n  }\n  .hd-toggle[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hd-actions[_ngcontent-%COMP%] {\n    gap: 6px;\n  }\n  .hd-search[_ngcontent-%COMP%] {\n    order: 3;\n    flex-basis: 100%;\n    max-width: none;\n    height: 44px;\n  }\n  .hd-icon[_ngcontent-%COMP%], \n   .hd-btn[_ngcontent-%COMP%] {\n    height: 40px;\n    border-radius: 11px;\n  }\n  .hd-icon[_ngcontent-%COMP%], \n   .hd-wa[_ngcontent-%COMP%] {\n    width: 40px;\n  }\n  .hd-cart[_ngcontent-%COMP%] {\n    padding: 0;\n    width: 40px;\n  }\n  .hd-cart[_ngcontent-%COMP%]   .hd-btn-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hd-badge[_ngcontent-%COMP%] {\n    top: -7px;\n    right: -9px;\n  }\n}\n@media (max-width: 360px) {\n  .hd-share[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=shop-header.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopHeaderComponent, [{
    type: Component,
    args: [{ selector: "app-shop-header", standalone: true, imports: [MatIconModule, WaIconComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<header class="hd" [class.hd--collapsed]="sidebarCollapsed()">
  <div class="hd-top">
    <button type="button" class="hd-icon hd-toggle" (click)="sidebarToggled.emit()"
            aria-controls="vs-sidebar" [attr.aria-expanded]="!sidebarCollapsed()"
            [attr.aria-label]="sidebarCollapsed() ? 'Afficher le menu de la boutique' : 'Masquer le menu de la boutique'"
            [title]="sidebarCollapsed() ? 'Afficher le menu' : 'Masquer le menu'">
      <mat-icon>{{ sidebarCollapsed() ? 'menu' : 'menu_open' }}</mat-icon>
    </button>

    @if (showBack()) {
      <button type="button" class="hd-icon hd-back" (click)="back.emit()"
              aria-label="Toutes les boutiques" title="Toutes les boutiques">
        <mat-icon>arrow_back</mat-icon>
      </button>
    }

    <!-- Identit\xE9 compacte (tablette et mobile, la sidebar est r\xE9duite ou masqu\xE9e) -->
    <div class="hd-brand">
      <span class="hd-logo">
        @if (isImageUrl(company().logo) && !logoFailed()) {
          <img [src]="company().logo" alt="" (error)="logoFailed.set(true)" />
        } @else {
          <span aria-hidden="true">{{ company().logo && !isImageUrl(company().logo) ? company().logo : '\u{1F3EA}' }}</span>
        }
      </span>
      <span class="hd-name">{{ company().name }}</span>
    </div>

    <label class="hd-search">
      <mat-icon class="hd-search-icon" aria-hidden="true">search</mat-icon>
      <input #searchInput type="search" class="hd-search-input" placeholder="Rechercher un produit..."
             aria-label="Rechercher un produit" autocomplete="off" enterkeyhint="search"
             [value]="search()" (input)="search.set($any($event.target).value)" />
      @if (search()) {
        <button type="button" class="hd-search-clear" (click)="clear()" aria-label="Effacer la recherche">
          <mat-icon>close</mat-icon>
        </button>
      }
    </label>

    <div class="hd-actions">
      <button type="button" class="hd-icon hd-share" (click)="shared.emit()"
              aria-label="Partager la boutique" title="Partager la boutique">
        <mat-icon>share</mat-icon>
      </button>

      @if (hasWhatsapp()) {
        <button type="button" class="hd-btn hd-wa" (click)="contact.emit()"
                aria-label="Contacter la boutique sur WhatsApp">
          <app-wa-icon />
          <span class="hd-btn-label">WhatsApp</span>
        </button>
      }

      <button type="button" class="hd-btn hd-cart" (click)="cartOpened.emit()"
              [attr.aria-label]="cartCount() > 0 ? 'Panier, ' + cartCount() + ' article' + (cartCount() > 1 ? 's' : '') : 'Panier vide'">
        <span class="hd-cart-icon">
          <mat-icon>shopping_cart</mat-icon>
          @if (cartCount() > 0) {
            <span class="hd-badge">{{ cartCount() }}</span>
          }
        </span>
        <span class="hd-btn-label">Panier</span>
      </button>
    </div>
  </div>
</header>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/components/shop-header/shop-header.component.scss */\n:host {\n  display: block;\n}\n.hd {\n  background: rgba(255, 255, 255, 0.92);\n  backdrop-filter: saturate(1.4) blur(10px);\n  -webkit-backdrop-filter: saturate(1.4) blur(10px);\n  border-bottom: 1px solid var(--shop-line, #e6ece9);\n}\n.hd-top {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 72px;\n  padding: 12px clamp(16px, 2.4vw, 32px);\n}\n.hd-brand {\n  display: none;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.hd-logo {\n  width: 38px;\n  height: 38px;\n  border-radius: 11px;\n  background: var(--shop-accent-soft, #e6f4ef);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.hd-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.hd-logo span {\n  font-size: 21px;\n  line-height: 1;\n}\n.hd-name {\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 900;\n  color: #1c2b2a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.hd-search {\n  flex: 1;\n  min-width: 0;\n  max-width: 640px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: var(--input-height, 48px);\n  padding: 0 6px 0 14px;\n  background: var(--input-bg, #fff);\n  border: 1px solid var(--input-border, #c9d6df);\n  border-radius: var(--input-radius, 8px);\n  transition: var(--input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n  cursor: text;\n}\n.hd-search:hover {\n  border-color: var(--input-border-hover, #a7bac7);\n}\n.hd-search:focus-within {\n  border-color: var(--shop-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--shop-accent) 14%, transparent);\n}\n.hd-search-icon {\n  color: var(--input-icon, #94a3b0);\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  flex-shrink: 0;\n}\n.hd-search-input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--font-body);\n  font-size: 15px;\n  color: #1c2b2a;\n  appearance: none;\n}\n.hd-search-input::placeholder {\n  color: var(--input-placeholder, #a3b1bc);\n}\n.hd-search-input::-webkit-search-cancel-button {\n  appearance: none;\n}\n.hd-search-clear {\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 8px;\n  background: transparent;\n  color: #7a8a88;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.hd-search-clear mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.hd-search-clear:hover {\n  background: #f1f5f4;\n  color: #1c2b2a;\n}\n.hd-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-left: auto;\n  flex-shrink: 0;\n}\n.hd-icon,\n.hd-btn {\n  height: 46px;\n  border-radius: 12px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  cursor: pointer;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n  transition:\n    background 0.15s ease,\n    border-color 0.15s ease,\n    filter 0.15s ease;\n}\n.hd-icon:focus-visible,\n.hd-btn:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.hd-icon {\n  width: 46px;\n  flex-shrink: 0;\n  border: 1px solid var(--shop-line, #e6ece9);\n  background: #fff;\n  color: #3a4a48;\n}\n.hd-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.hd-icon:hover {\n  background: #f3f6f5;\n}\n.hd-btn {\n  padding: 0 16px;\n  border: 1px solid transparent;\n}\n.hd-wa {\n  background: #25d366;\n  color: #fff;\n}\n.hd-wa:hover {\n  filter: brightness(0.94);\n}\n.hd-cart {\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n.hd-cart:hover {\n  filter: brightness(0.93);\n}\n.hd-cart-icon {\n  position: relative;\n  display: inline-flex;\n}\n.hd-cart-icon mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.hd-badge {\n  position: absolute;\n  top: -8px;\n  right: -10px;\n  min-width: 19px;\n  height: 19px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: #e5484d;\n  color: #fff;\n  border: 2px solid var(--shop-accent);\n  font-family: var(--font-body);\n  font-size: 10.5px;\n  font-weight: 800;\n  line-height: 15px;\n  text-align: center;\n  box-sizing: border-box;\n  animation: hd-bump 0.3s ease;\n}\n@keyframes hd-bump {\n  0% {\n    transform: scale(0.6);\n  }\n  70% {\n    transform: scale(1.15);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.hd--collapsed .hd-brand {\n  display: flex;\n  max-width: 260px;\n}\n@media (max-width: 1099px) {\n  .hd-brand {\n    display: flex;\n    max-width: 220px;\n  }\n  .hd-wa .hd-btn-label {\n    display: none;\n  }\n  .hd-wa {\n    width: 46px;\n    padding: 0;\n  }\n}\n@media (max-width: 768px) {\n  .hd-top {\n    flex-wrap: wrap;\n    gap: 10px 8px;\n    min-height: 0;\n    padding: 10px 14px 12px;\n  }\n  .hd-brand {\n    flex: 1;\n    max-width: none;\n  }\n  .hd-toggle {\n    display: none;\n  }\n  .hd-actions {\n    gap: 6px;\n  }\n  .hd-search {\n    order: 3;\n    flex-basis: 100%;\n    max-width: none;\n    height: 44px;\n  }\n  .hd-icon,\n  .hd-btn {\n    height: 40px;\n    border-radius: 11px;\n  }\n  .hd-icon,\n  .hd-wa {\n    width: 40px;\n  }\n  .hd-cart {\n    padding: 0;\n    width: 40px;\n  }\n  .hd-cart .hd-btn-label {\n    display: none;\n  }\n  .hd-badge {\n    top: -7px;\n    right: -9px;\n  }\n}\n@media (max-width: 360px) {\n  .hd-share {\n    display: none;\n  }\n}\n/*# sourceMappingURL=shop-header.component.css.map */\n'] }]
  }], null, { company: [{ type: Input, args: [{ isSignal: true, alias: "company", required: true }] }], search: [{ type: Input, args: [{ isSignal: true, alias: "search", required: false }] }, { type: Output, args: ["searchChange"] }], cartCount: [{ type: Input, args: [{ isSignal: true, alias: "cartCount", required: false }] }], hasWhatsapp: [{ type: Input, args: [{ isSignal: true, alias: "hasWhatsapp", required: false }] }], showBack: [{ type: Input, args: [{ isSignal: true, alias: "showBack", required: false }] }], sidebarCollapsed: [{ type: Input, args: [{ isSignal: true, alias: "sidebarCollapsed", required: false }] }], sidebarToggled: [{ type: Output, args: ["sidebarToggled"] }], cartOpened: [{ type: Output, args: ["cartOpened"] }], contact: [{ type: Output, args: ["contact"] }], shared: [{ type: Output, args: ["shared"] }], back: [{ type: Output, args: ["back"] }], searchInput: [{ type: ViewChild, args: ["searchInput", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShopHeaderComponent, { className: "ShopHeaderComponent", filePath: "src/app/features/shop/public-shop/components/shop-header/shop-header.component.ts", lineNumber: 15 });
})();

// src/app/features/shop/public-shop/components/shop-hero/shop-hero.component.ts
var _forTrack02 = ($index, $item) => $item.icon;
var _forTrack1 = ($index, $item) => $item.product.id;
function ShopHeroComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7)(1, "mat-icon", 10);
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.company().address);
  }
}
function ShopHeroComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "mat-icon", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r2.label);
  }
}
function ShopHeroComponent_Conditional_20_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function ShopHeroComponent_Conditional_20_For_2_Template_button_click_0_listener() {
      const s_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.productOpened.emit(s_r4.product));
    });
    \u0275\u0275elementStart(1, "img", 21);
    \u0275\u0275listener("error", function ShopHeroComponent_Conditional_20_For_2_Template_img_error_1_listener() {
      const s_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onImageError(s_r4.product));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const \u0275$index_49_r5 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", \u0275$index_49_r5 === ctx_r0.index() % ctx_r0.slides().length);
    \u0275\u0275property("tabindex", \u0275$index_49_r5 === ctx_r0.index() % ctx_r0.slides().length ? 0 : -1);
    \u0275\u0275attribute("aria-hidden", \u0275$index_49_r5 !== ctx_r0.index() % ctx_r0.slides().length)("aria-label", "Voir " + s_r4.product.name);
    \u0275\u0275advance();
    \u0275\u0275property("src", s_r4.src);
    \u0275\u0275attribute("loading", \u0275$index_49_r5 === 0 ? "eager" : "lazy")("fetchpriority", \u0275$index_49_r5 === 0 ? "high" : null);
  }
}
function ShopHeroComponent_Conditional_20_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx.product.name);
  }
}
function ShopHeroComponent_Conditional_20_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function ShopHeroComponent_Conditional_20_Conditional_4_For_2_Template_button_click_0_listener() {
      const \u0275$index_61_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.goTo(\u0275$index_61_r7));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const \u0275$index_61_r7 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", \u0275$index_61_r7 === ctx_r0.index() % ctx_r0.slides().length);
    \u0275\u0275attribute("aria-label", "Afficher " + s_r8.product.name);
  }
}
function ShopHeroComponent_Conditional_20_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275repeaterCreate(1, ShopHeroComponent_Conditional_20_Conditional_4_For_2_Template, 1, 3, "button", 22, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.slides());
  }
}
function ShopHeroComponent_Conditional_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 21);
    \u0275\u0275listener("error", function ShopHeroComponent_Conditional_20_Conditional_6_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.logoFailed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.logoImage());
  }
}
function ShopHeroComponent_Conditional_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.logoEmoji());
  }
}
function ShopHeroComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, ShopHeroComponent_Conditional_20_For_2_Template, 2, 8, "button", 15, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ShopHeroComponent_Conditional_20_Conditional_3_Template, 2, 1, "span", 16);
    \u0275\u0275conditionalCreate(4, ShopHeroComponent_Conditional_20_Conditional_4_Template, 3, 0, "div", 17);
    \u0275\u0275elementStart(5, "span", 18);
    \u0275\u0275conditionalCreate(6, ShopHeroComponent_Conditional_20_Conditional_6_Template, 1, 1, "img", 19)(7, ShopHeroComponent_Conditional_20_Conditional_7_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.slides());
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r0.current()) ? 3 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.slides().length > 1 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.logoImage() ? 6 : 7);
  }
}
function ShopHeroComponent_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 21);
    \u0275\u0275listener("error", function ShopHeroComponent_Conditional_21_Conditional_1_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.logoFailed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.logoImage());
  }
}
function ShopHeroComponent_Conditional_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.logoEmoji());
  }
}
function ShopHeroComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275conditionalCreate(1, ShopHeroComponent_Conditional_21_Conditional_1_Template, 1, 1, "img", 19)(2, ShopHeroComponent_Conditional_21_Conditional_2_Template, 2, 1, "span", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.logoImage() ? 1 : 2);
  }
}
var HERO_SLIDE_MS = 3500;
var HERO_MAX_SLIDES = 5;
var ShopHeroComponent = class _ShopHeroComponent {
  constructor() {
    this.company = input.required(
      ...ngDevMode ? [{ debugName: "company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productCount = input(
      null,
      ...ngDevMode ? [{ debugName: "productCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.products = input(
      [],
      ...ngDevMode ? [{ debugName: "products" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasWhatsapp = input(
      false,
      ...ngDevMode ? [{ debugName: "hasWhatsapp" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.discover = output();
    this.productOpened = output();
    this.failedIds = signal(
      /* @__PURE__ */ new Set(),
      ...ngDevMode ? [{ debugName: "failedIds" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logoFailed = signal(
      false,
      ...ngDevMode ? [{ debugName: "logoFailed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.index = signal(
      0,
      ...ngDevMode ? [{ debugName: "index" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.paused = signal(
      false,
      ...ngDevMode ? [{ debugName: "paused" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.slides = computed(
      () => this.products().filter((p) => isImageUrl(p.image) && !this.failedIds().has(p.id)).slice(0, HERO_MAX_SLIDES).map((p) => ({ product: p, src: cloudinaryThumb(p.image, 720, 720) })),
      ...ngDevMode ? [{ debugName: "slides" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.current = computed(
      () => {
        const list = this.slides();
        return list.length ? list[this.index() % list.length] : null;
      },
      ...ngDevMode ? [{ debugName: "current" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logoImage = computed(
      () => {
        const logo = this.company().logo;
        return isImageUrl(logo) && !this.logoFailed() ? logo : null;
      },
      ...ngDevMode ? [{ debugName: "logoImage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logoEmoji = computed(
      () => {
        const logo = this.company().logo;
        return logo && !isImageUrl(logo) ? logo : "\u{1F3EA}";
      },
      ...ngDevMode ? [{ debugName: "logoEmoji" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.advantages = computed(
      () => {
        const list = [];
        const count = this.productCount();
        if (count && count > 0) {
          list.push({ icon: "inventory_2", label: `${count} produit${count > 1 ? "s" : ""} disponible${count > 1 ? "s" : ""}` });
        }
        list.push({ icon: "local_shipping", label: "Livraison ou retrait" });
        if (this.hasWhatsapp())
          list.push({ icon: "forum", label: "Contact direct WhatsApp" });
        return list;
      },
      ...ngDevMode ? [{ debugName: "advantages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reducedMotion = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
    effect(() => {
      const count = this.slides().length;
      const paused = this.paused();
      clearInterval(timer);
      if (count < 2 || paused || this.reducedMotion)
        return;
      timer = setInterval(() => this.index.update((i) => (i + 1) % count), HERO_SLIDE_MS);
    });
    effect(() => {
      const count = this.slides().length;
      if (count && this.index() >= count)
        this.index.set(0);
    });
  }
  goTo(i) {
    this.index.set(i);
  }
  onImageError(product) {
    this.failedIds.update((set) => new Set(set).add(product.id));
  }
  static {
    this.\u0275fac = function ShopHeroComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopHeroComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShopHeroComponent, selectors: [["app-shop-hero"]], inputs: { company: [1, "company"], productCount: [1, "productCount"], products: [1, "products"], hasWhatsapp: [1, "hasWhatsapp"] }, outputs: { discover: "discover", productOpened: "productOpened" }, decls: 22, vars: 4, consts: [["aria-labelledby", "hero-title", 1, "hero"], ["aria-hidden", "true", 1, "hero-blob", "hero-blob--a"], ["aria-hidden", "true", 1, "hero-blob", "hero-blob--b"], [1, "hero-text"], [1, "hero-kicker"], ["id", "hero-title", 1, "hero-title"], [1, "hero-desc"], [1, "hero-loc"], [1, "hero-perks"], ["type", "button", 1, "hero-cta", 3, "click"], ["aria-hidden", "true"], [1, "hero-visual", 3, "mouseenter", "mouseleave", "focusin", "focusout"], ["aria-hidden", "true", 1, "hero-ring"], ["aria-hidden", "true", 1, "hero-photo", "hero-photo--logo"], ["role", "group", "aria-roledescription", "carrousel", "aria-label", "Produits de la boutique", 1, "hero-photo"], ["type", "button", 1, "hero-slide", 3, "active", "tabindex"], ["aria-hidden", "true", 1, "hero-caption"], [1, "hero-dots"], ["aria-hidden", "true", 1, "hero-logo-badge"], ["alt", "", 3, "src"], ["type", "button", 1, "hero-slide", 3, "click", "tabindex"], ["alt", "", 3, "error", "src"], ["type", "button", 1, "hero-dot", 3, "active"], ["type", "button", 1, "hero-dot", 3, "click"], [1, "hero-emoji"]], template: function ShopHeroComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0);
        \u0275\u0275element(1, "span", 1)(2, "span", 2);
        \u0275\u0275elementStart(3, "div", 3)(4, "p", 4);
        \u0275\u0275text(5, "Bienvenue chez");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "h1", 5);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 6);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(10, ShopHeroComponent_Conditional_10_Template, 5, 1, "p", 7);
        \u0275\u0275elementStart(11, "ul", 8);
        \u0275\u0275repeaterCreate(12, ShopHeroComponent_For_13_Template, 4, 2, "li", null, _forTrack02);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "button", 9);
        \u0275\u0275listener("click", function ShopHeroComponent_Template_button_click_14_listener() {
          return ctx.discover.emit();
        });
        \u0275\u0275text(15, " D\xE9couvrir nos produits ");
        \u0275\u0275elementStart(16, "mat-icon", 10);
        \u0275\u0275text(17, "arrow_downward");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(18, "div", 11);
        \u0275\u0275listener("mouseenter", function ShopHeroComponent_Template_div_mouseenter_18_listener() {
          return ctx.paused.set(true);
        })("mouseleave", function ShopHeroComponent_Template_div_mouseleave_18_listener() {
          return ctx.paused.set(false);
        })("focusin", function ShopHeroComponent_Template_div_focusin_18_listener() {
          return ctx.paused.set(true);
        })("focusout", function ShopHeroComponent_Template_div_focusout_18_listener() {
          return ctx.paused.set(false);
        });
        \u0275\u0275element(19, "span", 12);
        \u0275\u0275conditionalCreate(20, ShopHeroComponent_Conditional_20_Template, 8, 3)(21, ShopHeroComponent_Conditional_21_Template, 3, 1, "div", 13);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.company().name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.company().description || "D\xE9couvrez notre catalogue et commandez en quelques clics.", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.company().address ? 10 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.advantages());
        \u0275\u0275advance(8);
        \u0275\u0275conditional(ctx.slides().length ? 20 : 21);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  display: grid;\n  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\n  align-items: center;\n  gap: 24px;\n  min-height: 300px;\n  padding: clamp(24px, 3.4vw, 44px);\n  border-radius: 24px;\n  background:\n    radial-gradient(\n      120% 140% at 0% 0%,\n      color-mix(in srgb, var(--%NS%shop-accent) 16%, #fff) 0%,\n      transparent 60%),\n    linear-gradient(\n      135deg,\n      color-mix(in srgb, var(--%NS%shop-accent) 11%, #fff),\n      color-mix(in srgb, var(--%NS%shop-accent) 22%, #fff));\n}\n.hero-blob[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: -1;\n  pointer-events: none;\n  background: color-mix(in srgb, var(--%NS%shop-accent) 18%, transparent);\n}\n.hero-blob--a[_ngcontent-%COMP%] {\n  width: 460px;\n  height: 460px;\n  right: -120px;\n  top: -170px;\n  border-radius: 42% 58% 63% 37%/41% 44% 56% 59%;\n}\n.hero-blob--b[_ngcontent-%COMP%] {\n  width: 300px;\n  height: 220px;\n  left: 38%;\n  bottom: -150px;\n  border-radius: 60% 40% 30% 70%/60% 30% 70% 40%;\n  background: color-mix(in srgb, var(--%NS%shop-accent) 10%, transparent);\n}\n.hero-text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.hero-kicker[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.hero-title[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  font-family: var(--%NS%font-display);\n  font-size: clamp(26px, 3.2vw, 40px);\n  font-weight: 900;\n  line-height: 1.12;\n  color: #13221f;\n  overflow-wrap: anywhere;\n}\n.hero-desc[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  max-width: 52ch;\n  font-size: clamp(14px, 1.2vw, 16px);\n  line-height: 1.55;\n  color: #41524f;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.hero-loc[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #41524f;\n}\n.hero-loc[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.hero-perks[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 20px;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.hero-perks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 12px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.78);\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #2b3c39;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05);\n}\n.hero-perks[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.hero-cta[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 50px;\n  padding: 0 24px;\n  border: none;\n  border-radius: 12px;\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 10px 22px -10px color-mix(in srgb, var(--%NS%shop-accent) 80%, #000);\n  transition: transform 0.15s ease, filter 0.15s ease;\n}\n.hero-cta[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.hero-cta[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n  transform: translateY(-1px);\n}\n.hero-cta[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%shop-accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.hero-visual[_ngcontent-%COMP%] {\n  position: relative;\n  justify-self: center;\n  width: min(100%, 300px);\n  aspect-ratio: 1/1;\n  margin-bottom: 36px;\n}\n.hero-ring[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: -6%;\n  border-radius: 46% 54% 52% 48%/55% 45% 55% 45%;\n  border: 2px dashed color-mix(in srgb, var(--%NS%shop-accent) 35%, transparent);\n}\n.hero-photo[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  border-radius: 58% 42% 55% 45%/48% 55% 45% 52%;\n  background: #fff;\n  box-shadow: 0 24px 48px -24px rgba(16, 24, 40, 0.45);\n}\n.hero-photo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.hero-photo--logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.85);\n}\n.hero-photo--logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 70%;\n  height: 70%;\n  object-fit: contain;\n  border-radius: 24px;\n}\n.hero-slide[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  padding: 0;\n  border: none;\n  background: #fff;\n  cursor: pointer;\n  opacity: 0;\n  visibility: hidden;\n  transition: opacity 0.7s ease, visibility 0s linear 0.7s;\n}\n.hero-slide[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n  transition: transform 3.5s ease-out;\n}\n.hero-slide.active[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  transition: opacity 0.7s ease, visibility 0s;\n}\n.hero-slide.active[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1);\n}\n.hero-slide[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--%NS%shop-accent);\n  outline-offset: -3px;\n}\n.hero-caption[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  bottom: -14px;\n  transform: translateX(-50%);\n  max-width: 88%;\n  padding: 6px 14px;\n  border-radius: 999px;\n  background: #fff;\n  box-shadow: 0 6px 16px -8px rgba(16, 24, 40, 0.35);\n  font-family: var(--%NS%font-display);\n  font-size: 13px;\n  font-weight: 800;\n  color: #1c2b2a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.hero-dots[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -40px;\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n}\n.hero-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  padding: 0;\n  border: none;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%shop-accent) 30%, #fff);\n  cursor: pointer;\n  transition: width 0.25s ease, background 0.25s ease;\n}\n.hero-dot.active[_ngcontent-%COMP%] {\n  width: 22px;\n  background: var(--%NS%shop-accent);\n}\n.hero-dot[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.hero-emoji[_ngcontent-%COMP%] {\n  font-size: clamp(72px, 9vw, 120px);\n  line-height: 1;\n}\n.hero-logo-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 2;\n  pointer-events: none;\n  left: -4%;\n  bottom: 6%;\n  width: 72px;\n  height: 72px;\n  border-radius: 20px;\n  background: #fff;\n  border: 4px solid #fff;\n  box-shadow: 0 10px 24px -10px rgba(16, 24, 40, 0.4);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hero-logo-badge[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 14px;\n}\n.hero-logo-badge[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 36px;\n  line-height: 1;\n}\n@media (max-width: 900px) {\n  .hero[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) 200px;\n    min-height: 0;\n  }\n  .hero-logo-badge[_ngcontent-%COMP%] {\n    width: 56px;\n    height: 56px;\n    border-radius: 16px;\n  }\n  .hero-logo-badge[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n@media (max-width: 600px) {\n  .hero[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) 96px;\n    gap: 14px;\n    padding: 20px 18px;\n    border-radius: 20px;\n  }\n  .hero-visual[_ngcontent-%COMP%] {\n    align-self: start;\n    margin: 6px 0 14px;\n  }\n  .hero-caption[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hero-dots[_ngcontent-%COMP%] {\n    bottom: -16px;\n    gap: 4px;\n  }\n  .hero-dot[_ngcontent-%COMP%] {\n    width: 6px;\n    height: 6px;\n  }\n  .hero-dot.active[_ngcontent-%COMP%] {\n    width: 14px;\n  }\n  .hero-ring[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hero-logo-badge[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .hero-kicker[_ngcontent-%COMP%] {\n    font-size: 11.5px;\n  }\n  .hero-desc[_ngcontent-%COMP%] {\n    -webkit-line-clamp: 2;\n    line-clamp: 2;\n    font-size: 13.5px;\n  }\n  .hero-loc[_ngcontent-%COMP%] {\n    font-size: 12.5px;\n    margin-bottom: 12px;\n  }\n  .hero-perks[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n    margin-bottom: 16px;\n    gap: 6px;\n  }\n  .hero-perks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    padding: 6px 10px;\n    font-size: 11.5px;\n  }\n  .hero-cta[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n    height: 46px;\n    font-size: 14px;\n  }\n  .hero-blob--a[_ngcontent-%COMP%] {\n    width: 260px;\n    height: 260px;\n    right: -110px;\n    top: -120px;\n  }\n}\n/*# sourceMappingURL=shop-hero.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopHeroComponent, [{
    type: Component,
    args: [{ selector: "app-shop-hero", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="hero" aria-labelledby="hero-title">
  <span class="hero-blob hero-blob--a" aria-hidden="true"></span>
  <span class="hero-blob hero-blob--b" aria-hidden="true"></span>

  <div class="hero-text">
    <p class="hero-kicker">Bienvenue chez</p>
    <h1 class="hero-title" id="hero-title">{{ company().name }}</h1>
    <p class="hero-desc">
      {{ company().description || 'D\xE9couvrez notre catalogue et commandez en quelques clics.' }}
    </p>
    @if (company().address) {
      <p class="hero-loc">
        <mat-icon aria-hidden="true">location_on</mat-icon>
        <span>{{ company().address }}</span>
      </p>
    }

    <ul class="hero-perks">
      @for (a of advantages(); track a.icon) {
        <li><mat-icon aria-hidden="true">{{ a.icon }}</mat-icon>{{ a.label }}</li>
      }
    </ul>

    <button type="button" class="hero-cta" (click)="discover.emit()">
      D\xE9couvrir nos produits
      <mat-icon aria-hidden="true">arrow_downward</mat-icon>
    </button>
  </div>

  <div class="hero-visual"
       (mouseenter)="paused.set(true)" (mouseleave)="paused.set(false)"
       (focusin)="paused.set(true)" (focusout)="paused.set(false)">
    <span class="hero-ring" aria-hidden="true"></span>
    @if (slides().length) {
      <div class="hero-photo" role="group" aria-roledescription="carrousel" aria-label="Produits de la boutique">
        @for (s of slides(); track s.product.id; let i = $index) {
          <button type="button" class="hero-slide" [class.active]="i === index() % slides().length"
                  [attr.aria-hidden]="i !== index() % slides().length"
                  [tabindex]="i === index() % slides().length ? 0 : -1"
                  [attr.aria-label]="'Voir ' + s.product.name"
                  (click)="productOpened.emit(s.product)">
            <img [src]="s.src" alt="" [attr.loading]="i === 0 ? 'eager' : 'lazy'"
                 [attr.fetchpriority]="i === 0 ? 'high' : null"
                 (error)="onImageError(s.product)" />
          </button>
        }
      </div>
      @if (current(); as c) {
        <span class="hero-caption" aria-hidden="true">{{ c.product.name }}</span>
      }
      @if (slides().length > 1) {
        <div class="hero-dots">
          @for (s of slides(); track s.product.id; let i = $index) {
            <button type="button" class="hero-dot" [class.active]="i === index() % slides().length"
                    [attr.aria-label]="'Afficher ' + s.product.name" (click)="goTo(i)"></button>
          }
        </div>
      }
      <span class="hero-logo-badge" aria-hidden="true">
        @if (logoImage()) {
          <img [src]="logoImage()" alt="" (error)="logoFailed.set(true)" />
        } @else {
          <span>{{ logoEmoji() }}</span>
        }
      </span>
    } @else {
      <div class="hero-photo hero-photo--logo" aria-hidden="true">
        @if (logoImage()) {
          <img [src]="logoImage()" alt="" (error)="logoFailed.set(true)" />
        } @else {
          <span class="hero-emoji">{{ logoEmoji() }}</span>
        }
      </div>
    }
  </div>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/components/shop-hero/shop-hero.component.scss */\n:host {\n  display: block;\n}\n.hero {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  display: grid;\n  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\n  align-items: center;\n  gap: 24px;\n  min-height: 300px;\n  padding: clamp(24px, 3.4vw, 44px);\n  border-radius: 24px;\n  background:\n    radial-gradient(\n      120% 140% at 0% 0%,\n      color-mix(in srgb, var(--shop-accent) 16%, #fff) 0%,\n      transparent 60%),\n    linear-gradient(\n      135deg,\n      color-mix(in srgb, var(--shop-accent) 11%, #fff),\n      color-mix(in srgb, var(--shop-accent) 22%, #fff));\n}\n.hero-blob {\n  position: absolute;\n  z-index: -1;\n  pointer-events: none;\n  background: color-mix(in srgb, var(--shop-accent) 18%, transparent);\n}\n.hero-blob--a {\n  width: 460px;\n  height: 460px;\n  right: -120px;\n  top: -170px;\n  border-radius: 42% 58% 63% 37%/41% 44% 56% 59%;\n}\n.hero-blob--b {\n  width: 300px;\n  height: 220px;\n  left: 38%;\n  bottom: -150px;\n  border-radius: 60% 40% 30% 70%/60% 30% 70% 40%;\n  background: color-mix(in srgb, var(--shop-accent) 10%, transparent);\n}\n.hero-text {\n  min-width: 0;\n}\n.hero-kicker {\n  margin: 0 0 6px;\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.hero-title {\n  margin: 0 0 10px;\n  font-family: var(--font-display);\n  font-size: clamp(26px, 3.2vw, 40px);\n  font-weight: 900;\n  line-height: 1.12;\n  color: #13221f;\n  overflow-wrap: anywhere;\n}\n.hero-desc {\n  margin: 0 0 10px;\n  max-width: 52ch;\n  font-size: clamp(14px, 1.2vw, 16px);\n  line-height: 1.55;\n  color: #41524f;\n  display: -webkit-box;\n  -webkit-line-clamp: 3;\n  line-clamp: 3;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.hero-loc {\n  margin: 0 0 14px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #41524f;\n}\n.hero-loc mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.hero-perks {\n  list-style: none;\n  margin: 0 0 20px;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.hero-perks li {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 7px 12px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.78);\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #2b3c39;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.05);\n}\n.hero-perks mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.hero-cta {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 50px;\n  padding: 0 24px;\n  border: none;\n  border-radius: 12px;\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 10px 22px -10px color-mix(in srgb, var(--shop-accent) 80%, #000);\n  transition: transform 0.15s ease, filter 0.15s ease;\n}\n.hero-cta mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.hero-cta:hover {\n  filter: brightness(0.94);\n  transform: translateY(-1px);\n}\n.hero-cta:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--shop-accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.hero-visual {\n  position: relative;\n  justify-self: center;\n  width: min(100%, 300px);\n  aspect-ratio: 1/1;\n  margin-bottom: 36px;\n}\n.hero-ring {\n  position: absolute;\n  inset: -6%;\n  border-radius: 46% 54% 52% 48%/55% 45% 55% 45%;\n  border: 2px dashed color-mix(in srgb, var(--shop-accent) 35%, transparent);\n}\n.hero-photo {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  border-radius: 58% 42% 55% 45%/48% 55% 45% 52%;\n  background: #fff;\n  box-shadow: 0 24px 48px -24px rgba(16, 24, 40, 0.45);\n}\n.hero-photo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.hero-photo--logo {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.85);\n}\n.hero-photo--logo img {\n  width: 70%;\n  height: 70%;\n  object-fit: contain;\n  border-radius: 24px;\n}\n.hero-slide {\n  position: absolute;\n  inset: 0;\n  padding: 0;\n  border: none;\n  background: #fff;\n  cursor: pointer;\n  opacity: 0;\n  visibility: hidden;\n  transition: opacity 0.7s ease, visibility 0s linear 0.7s;\n}\n.hero-slide img {\n  transform: scale(1.06);\n  transition: transform 3.5s ease-out;\n}\n.hero-slide.active {\n  opacity: 1;\n  visibility: visible;\n  transition: opacity 0.7s ease, visibility 0s;\n}\n.hero-slide.active img {\n  transform: scale(1);\n}\n.hero-slide:focus-visible {\n  outline: 3px solid var(--shop-accent);\n  outline-offset: -3px;\n}\n.hero-caption {\n  position: absolute;\n  left: 50%;\n  bottom: -14px;\n  transform: translateX(-50%);\n  max-width: 88%;\n  padding: 6px 14px;\n  border-radius: 999px;\n  background: #fff;\n  box-shadow: 0 6px 16px -8px rgba(16, 24, 40, 0.35);\n  font-family: var(--font-display);\n  font-size: 13px;\n  font-weight: 800;\n  color: #1c2b2a;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.hero-dots {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -40px;\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n}\n.hero-dot {\n  width: 8px;\n  height: 8px;\n  padding: 0;\n  border: none;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--shop-accent) 30%, #fff);\n  cursor: pointer;\n  transition: width 0.25s ease, background 0.25s ease;\n}\n.hero-dot.active {\n  width: 22px;\n  background: var(--shop-accent);\n}\n.hero-dot:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.hero-emoji {\n  font-size: clamp(72px, 9vw, 120px);\n  line-height: 1;\n}\n.hero-logo-badge {\n  position: absolute;\n  z-index: 2;\n  pointer-events: none;\n  left: -4%;\n  bottom: 6%;\n  width: 72px;\n  height: 72px;\n  border-radius: 20px;\n  background: #fff;\n  border: 4px solid #fff;\n  box-shadow: 0 10px 24px -10px rgba(16, 24, 40, 0.4);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hero-logo-badge img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 14px;\n}\n.hero-logo-badge span {\n  font-size: 36px;\n  line-height: 1;\n}\n@media (max-width: 900px) {\n  .hero {\n    grid-template-columns: minmax(0, 1fr) 200px;\n    min-height: 0;\n  }\n  .hero-logo-badge {\n    width: 56px;\n    height: 56px;\n    border-radius: 16px;\n  }\n  .hero-logo-badge span {\n    font-size: 28px;\n  }\n}\n@media (max-width: 600px) {\n  .hero {\n    grid-template-columns: minmax(0, 1fr) 96px;\n    gap: 14px;\n    padding: 20px 18px;\n    border-radius: 20px;\n  }\n  .hero-visual {\n    align-self: start;\n    margin: 6px 0 14px;\n  }\n  .hero-caption {\n    display: none;\n  }\n  .hero-dots {\n    bottom: -16px;\n    gap: 4px;\n  }\n  .hero-dot {\n    width: 6px;\n    height: 6px;\n  }\n  .hero-dot.active {\n    width: 14px;\n  }\n  .hero-ring {\n    display: none;\n  }\n  .hero-logo-badge {\n    display: none;\n  }\n  .hero-kicker {\n    font-size: 11.5px;\n  }\n  .hero-desc {\n    -webkit-line-clamp: 2;\n    line-clamp: 2;\n    font-size: 13.5px;\n  }\n  .hero-loc {\n    font-size: 12.5px;\n    margin-bottom: 12px;\n  }\n  .hero-perks {\n    grid-column: 1/-1;\n    margin-bottom: 16px;\n    gap: 6px;\n  }\n  .hero-perks li {\n    padding: 6px 10px;\n    font-size: 11.5px;\n  }\n  .hero-cta {\n    width: 100%;\n    justify-content: center;\n    height: 46px;\n    font-size: 14px;\n  }\n  .hero-blob--a {\n    width: 260px;\n    height: 260px;\n    right: -110px;\n    top: -120px;\n  }\n}\n/*# sourceMappingURL=shop-hero.component.css.map */\n'] }]
  }], () => [], { company: [{ type: Input, args: [{ isSignal: true, alias: "company", required: true }] }], productCount: [{ type: Input, args: [{ isSignal: true, alias: "productCount", required: false }] }], products: [{ type: Input, args: [{ isSignal: true, alias: "products", required: false }] }], hasWhatsapp: [{ type: Input, args: [{ isSignal: true, alias: "hasWhatsapp", required: false }] }], discover: [{ type: Output, args: ["discover"] }], productOpened: [{ type: Output, args: ["productOpened"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShopHeroComponent, { className: "ShopHeroComponent", filePath: "src/app/features/shop/public-shop/components/shop-hero/shop-hero.component.ts", lineNumber: 28 });
})();

// src/app/features/shop/public-shop/components/category-nav/category-nav.component.ts
var _forTrack03 = ($index, $item) => $item.value;
var _forTrack12 = ($index, $item) => $item.id;
function CategoryNavComponent_Conditional_1_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function CategoryNavComponent_Conditional_1_For_6_Template_button_click_0_listener() {
      const cat_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.categorySelected.emit(cat_r4.id));
    });
    \u0275\u0275elementStart(1, "mat-icon", 4);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%cat-color", cat_r4.color);
    \u0275\u0275classProp("active", ctx_r1.activeCategoryId() === cat_r4.id);
    \u0275\u0275attribute("aria-pressed", ctx_r1.activeCategoryId() === cat_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r4.icon || "category");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r4.name, " ");
  }
}
function CategoryNavComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "button", 11);
    \u0275\u0275listener("click", function CategoryNavComponent_Conditional_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.categorySelected.emit(null));
    });
    \u0275\u0275elementStart(2, "mat-icon", 4);
    \u0275\u0275text(3, "apps");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Tous ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(5, CategoryNavComponent_Conditional_1_For_6_Template, 4, 7, "button", 12, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activeCategoryId() === null);
    \u0275\u0275attribute("aria-pressed", ctx_r1.activeCategoryId() === null);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.categories());
  }
}
function CategoryNavComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.activeFilterCount());
  }
}
function CategoryNavComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", o_r5.value)("selected", o_r5.value === ctx_r1.sort());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(o_r5.label);
  }
}
var CategoryNavComponent = class _CategoryNavComponent {
  constructor() {
    this.categories = input(
      [],
      ...ngDevMode ? [{ debugName: "categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategoryId = input(
      null,
      ...ngDevMode ? [{ debugName: "activeCategoryId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sort = model(
      "recent",
      ...ngDevMode ? [{ debugName: "sort" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeFilterCount = input(
      0,
      ...ngDevMode ? [{ debugName: "activeFilterCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categorySelected = output();
    this.filtersOpened = output();
    this.sortOptions = SORT_OPTIONS;
  }
  onSort(value) {
    if (SORT_OPTIONS.some((o) => o.value === value))
      this.sort.set(value);
  }
  static {
    this.\u0275fac = function CategoryNavComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryNavComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryNavComponent, selectors: [["app-category-nav"]], inputs: { categories: [1, "categories"], activeCategoryId: [1, "activeCategoryId"], sort: [1, "sort"], activeFilterCount: [1, "activeFilterCount"] }, outputs: { sort: "sortChange", categorySelected: "categorySelected", filtersOpened: "filtersOpened" }, decls: 18, vars: 3, consts: [[1, "cn"], ["role", "toolbar", "aria-label", "Filtrer par cat\xE9gorie", 1, "cn-chips"], [1, "cn-tools"], ["type", "button", "aria-haspopup", "dialog", 1, "cn-filter-btn", 3, "click"], ["aria-hidden", "true"], [1, "cn-filter-count"], [1, "cn-sort"], [1, "cn-sort-label"], ["aria-label", "Trier les produits", 1, "cn-sort-select", 3, "change", "value"], [3, "value", "selected"], ["aria-hidden", "true", 1, "cn-sort-caret"], ["type", "button", 1, "cn-chip", 3, "click"], ["type", "button", 1, "cn-chip", 3, "active", "--%NS%cat-color"]], template: function CategoryNavComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, CategoryNavComponent_Conditional_1_Template, 7, 3, "div", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "button", 3);
        \u0275\u0275listener("click", function CategoryNavComponent_Template_button_click_3_listener() {
          return ctx.filtersOpened.emit();
        });
        \u0275\u0275elementStart(4, "mat-icon", 4);
        \u0275\u0275text(5, "tune");
        \u0275\u0275elementEnd();
        \u0275\u0275text(6, " Filtres ");
        \u0275\u0275conditionalCreate(7, CategoryNavComponent_Conditional_7_Template, 2, 1, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "label", 6)(9, "mat-icon", 4);
        \u0275\u0275text(10, "swap_vert");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "span", 7);
        \u0275\u0275text(12, "Trier :");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "select", 8);
        \u0275\u0275listener("change", function CategoryNavComponent_Template_select_change_13_listener($event) {
          return ctx.onSort($event.target.value);
        });
        \u0275\u0275repeaterCreate(14, CategoryNavComponent_For_15_Template, 2, 3, "option", 9, _forTrack03);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "mat-icon", 10);
        \u0275\u0275text(17, "expand_more");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.categories().length > 0 ? 1 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.activeFilterCount() > 0 ? 7 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275property("value", ctx.sort());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.sortOptions);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.cn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.cn-chips[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding: 4px 2px;\n  scroll-snap-type: x proximity;\n  scrollbar-width: none;\n  -webkit-mask-image:\n    linear-gradient(\n      90deg,\n      #000 calc(100% - 28px),\n      transparent);\n  mask-image:\n    linear-gradient(\n      90deg,\n      #000 calc(100% - 28px),\n      transparent);\n}\n.cn-chips[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.cn-chip[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  scroll-snap-align: start;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 40px;\n  padding: 0 16px 0 12px;\n  border: 1px solid var(--%NS%shop-line, #e2e9e6);\n  border-radius: 999px;\n  background: #fff;\n  color: #3a4a48;\n  font-family: var(--%NS%font-body);\n  font-size: 13.5px;\n  font-weight: 700;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.cn-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--%NS%cat-color, var(--%NS%shop-accent));\n}\n.cn-chip[_ngcontent-%COMP%]:hover {\n  border-color: color-mix(in srgb, var(--%NS%shop-accent) 45%, #e2e9e6);\n}\n.cn-chip[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.cn-chip.active[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent);\n  border-color: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n.cn-chip.active[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: inherit;\n}\n.cn-tools[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  margin-left: auto;\n}\n.cn-filter-btn[_ngcontent-%COMP%], \n.cn-sort[_ngcontent-%COMP%] {\n  height: 40px;\n  border: 1px solid var(--%NS%shop-line, #e2e9e6);\n  border-radius: 10px;\n  background: #fff;\n  color: #3a4a48;\n  font-family: var(--%NS%font-body);\n  font-size: 13.5px;\n  font-weight: 700;\n}\n.cn-filter-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.cn-sort[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cn-filter-btn[_ngcontent-%COMP%] {\n  display: none;\n  align-items: center;\n  gap: 6px;\n  padding: 0 14px 0 12px;\n  cursor: pointer;\n}\n.cn-filter-btn[_ngcontent-%COMP%]:hover {\n  background: #f3f6f5;\n}\n.cn-filter-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.cn-filter-count[_ngcontent-%COMP%] {\n  min-width: 20px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n  font-size: 11px;\n  font-weight: 800;\n  line-height: 20px;\n  text-align: center;\n}\n.cn-sort[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 34px 0 12px;\n  cursor: pointer;\n}\n.cn-sort[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%shop-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%shop-accent) 14%, transparent);\n}\n.cn-sort[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%]:first-child {\n  color: #7a8a88;\n}\n.cn-sort-label[_ngcontent-%COMP%] {\n  color: #7a8a88;\n  font-weight: 600;\n}\n.cn-sort-select[_ngcontent-%COMP%] {\n  appearance: none;\n  border: none;\n  outline: none;\n  background: transparent;\n  font: inherit;\n  color: #1c2b2a;\n  cursor: pointer;\n  padding: 0;\n  height: 100%;\n}\n.cn-sort-select[_ngcontent-%COMP%]::after {\n  content: none;\n}\n.cn-sort-caret[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  pointer-events: none;\n  color: #7a8a88;\n}\n@media (max-width: 1279px) {\n  .cn-filter-btn[_ngcontent-%COMP%] {\n    display: inline-flex;\n  }\n}\n@media (max-width: 900px) {\n  .cn[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 10px;\n  }\n  .cn-chips[_ngcontent-%COMP%] {\n    flex-basis: 100%;\n    -webkit-mask-image:\n      linear-gradient(\n        90deg,\n        #000 calc(100% - 20px),\n        transparent);\n    mask-image:\n      linear-gradient(\n        90deg,\n        #000 calc(100% - 20px),\n        transparent);\n  }\n  .cn-tools[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: space-between;\n    margin-left: 0;\n  }\n}\n@media (max-width: 400px) {\n  .cn-sort-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .cn-chip[_ngcontent-%COMP%] {\n    height: 38px;\n    padding: 0 14px 0 10px;\n    font-size: 13px;\n  }\n}\n/*# sourceMappingURL=category-nav.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryNavComponent, [{
    type: Component,
    args: [{ selector: "app-category-nav", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="cn">
  @if (categories().length > 0) {
    <div class="cn-chips" role="toolbar" aria-label="Filtrer par cat\xE9gorie">
      <button type="button" class="cn-chip" [class.active]="activeCategoryId() === null"
              [attr.aria-pressed]="activeCategoryId() === null" (click)="categorySelected.emit(null)">
        <mat-icon aria-hidden="true">apps</mat-icon>
        Tous
      </button>
      @for (cat of categories(); track cat.id) {
        <button type="button" class="cn-chip" [class.active]="activeCategoryId() === cat.id"
                [attr.aria-pressed]="activeCategoryId() === cat.id"
                [style.--cat-color]="cat.color" (click)="categorySelected.emit(cat.id)">
          <mat-icon aria-hidden="true">{{ cat.icon || 'category' }}</mat-icon>
          {{ cat.name }}
        </button>
      }
    </div>
  }

  <div class="cn-tools">
    <button type="button" class="cn-filter-btn" (click)="filtersOpened.emit()" aria-haspopup="dialog">
      <mat-icon aria-hidden="true">tune</mat-icon>
      Filtres
      @if (activeFilterCount() > 0) {
        <span class="cn-filter-count">{{ activeFilterCount() }}</span>
      }
    </button>

    <label class="cn-sort">
      <mat-icon aria-hidden="true">swap_vert</mat-icon>
      <span class="cn-sort-label">Trier :</span>
      <select class="cn-sort-select" aria-label="Trier les produits"
              [value]="sort()" (change)="onSort($any($event.target).value)">
        @for (o of sortOptions; track o.value) {
          <option [value]="o.value" [selected]="o.value === sort()">{{ o.label }}</option>
        }
      </select>
      <mat-icon class="cn-sort-caret" aria-hidden="true">expand_more</mat-icon>
    </label>
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/components/category-nav/category-nav.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n}\n.cn {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.cn-chips {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  gap: 8px;\n  overflow-x: auto;\n  padding: 4px 2px;\n  scroll-snap-type: x proximity;\n  scrollbar-width: none;\n  -webkit-mask-image:\n    linear-gradient(\n      90deg,\n      #000 calc(100% - 28px),\n      transparent);\n  mask-image:\n    linear-gradient(\n      90deg,\n      #000 calc(100% - 28px),\n      transparent);\n}\n.cn-chips::-webkit-scrollbar {\n  display: none;\n}\n.cn-chip {\n  flex-shrink: 0;\n  scroll-snap-align: start;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 40px;\n  padding: 0 16px 0 12px;\n  border: 1px solid var(--shop-line, #e2e9e6);\n  border-radius: 999px;\n  background: #fff;\n  color: #3a4a48;\n  font-family: var(--font-body);\n  font-size: 13.5px;\n  font-weight: 700;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    border-color 0.15s ease,\n    color 0.15s ease;\n}\n.cn-chip mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--cat-color, var(--shop-accent));\n}\n.cn-chip:hover {\n  border-color: color-mix(in srgb, var(--shop-accent) 45%, #e2e9e6);\n}\n.cn-chip:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.cn-chip.active {\n  background: var(--shop-accent);\n  border-color: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n.cn-chip.active mat-icon {\n  color: inherit;\n}\n.cn-tools {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n  margin-left: auto;\n}\n.cn-filter-btn,\n.cn-sort {\n  height: 40px;\n  border: 1px solid var(--shop-line, #e2e9e6);\n  border-radius: 10px;\n  background: #fff;\n  color: #3a4a48;\n  font-family: var(--font-body);\n  font-size: 13.5px;\n  font-weight: 700;\n}\n.cn-filter-btn mat-icon,\n.cn-sort mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cn-filter-btn {\n  display: none;\n  align-items: center;\n  gap: 6px;\n  padding: 0 14px 0 12px;\n  cursor: pointer;\n}\n.cn-filter-btn:hover {\n  background: #f3f6f5;\n}\n.cn-filter-btn:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.cn-filter-count {\n  min-width: 20px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n  font-size: 11px;\n  font-weight: 800;\n  line-height: 20px;\n  text-align: center;\n}\n.cn-sort {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 34px 0 12px;\n  cursor: pointer;\n}\n.cn-sort:focus-within {\n  border-color: var(--shop-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--shop-accent) 14%, transparent);\n}\n.cn-sort > mat-icon:first-child {\n  color: #7a8a88;\n}\n.cn-sort-label {\n  color: #7a8a88;\n  font-weight: 600;\n}\n.cn-sort-select {\n  appearance: none;\n  border: none;\n  outline: none;\n  background: transparent;\n  font: inherit;\n  color: #1c2b2a;\n  cursor: pointer;\n  padding: 0;\n  height: 100%;\n}\n.cn-sort-select::after {\n  content: none;\n}\n.cn-sort-caret {\n  position: absolute;\n  right: 10px;\n  pointer-events: none;\n  color: #7a8a88;\n}\n@media (max-width: 1279px) {\n  .cn-filter-btn {\n    display: inline-flex;\n  }\n}\n@media (max-width: 900px) {\n  .cn {\n    flex-wrap: wrap;\n    gap: 10px;\n  }\n  .cn-chips {\n    flex-basis: 100%;\n    -webkit-mask-image:\n      linear-gradient(\n        90deg,\n        #000 calc(100% - 20px),\n        transparent);\n    mask-image:\n      linear-gradient(\n        90deg,\n        #000 calc(100% - 20px),\n        transparent);\n  }\n  .cn-tools {\n    width: 100%;\n    justify-content: space-between;\n    margin-left: 0;\n  }\n}\n@media (max-width: 400px) {\n  .cn-sort-label {\n    display: none;\n  }\n  .cn-chip {\n    height: 38px;\n    padding: 0 14px 0 10px;\n    font-size: 13px;\n  }\n}\n/*# sourceMappingURL=category-nav.component.css.map */\n'] }]
  }], null, { categories: [{ type: Input, args: [{ isSignal: true, alias: "categories", required: false }] }], activeCategoryId: [{ type: Input, args: [{ isSignal: true, alias: "activeCategoryId", required: false }] }], sort: [{ type: Input, args: [{ isSignal: true, alias: "sort", required: false }] }, { type: Output, args: ["sortChange"] }], activeFilterCount: [{ type: Input, args: [{ isSignal: true, alias: "activeFilterCount", required: false }] }], categorySelected: [{ type: Output, args: ["categorySelected"] }], filtersOpened: [{ type: Output, args: ["filtersOpened"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryNavComponent, { className: "CategoryNavComponent", filePath: "src/app/features/shop/public-shop/components/category-nav/category-nav.component.ts", lineNumber: 14 });
})();

// src/app/features/shop/public-shop/components/shop-filters/shop-filters.component.ts
var _forTrack04 = ($index, $item) => $item.id;
function ShopFiltersComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function ShopFiltersComponent_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resetAll.emit());
    });
    \u0275\u0275text(1, "R\xE9initialiser");
    \u0275\u0275elementEnd();
  }
}
function ShopFiltersComponent_Conditional_11_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.totalCount());
  }
}
function ShopFiltersComponent_Conditional_11_For_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx.get(cat_r5.id) ?? 0);
  }
}
function ShopFiltersComponent_Conditional_11_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function ShopFiltersComponent_Conditional_11_For_9_Template_button_click_0_listener() {
      const cat_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.categorySelected.emit(cat_r5.id));
    });
    \u0275\u0275element(1, "span", 24);
    \u0275\u0275elementStart(2, "span", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ShopFiltersComponent_Conditional_11_For_9_Conditional_4_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const cat_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("checked", ctx_r1.activeCategoryId() === cat_r5.id);
    \u0275\u0275attribute("aria-checked", ctx_r1.activeCategoryId() === cat_r5.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cat_r5.name);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = ctx_r1.categoryCounts()) ? 4 : -1, tmp_14_0);
  }
}
function ShopFiltersComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "fieldset", 7)(1, "legend", 9);
    \u0275\u0275text(2, "Cat\xE9gories");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 23);
    \u0275\u0275listener("click", function ShopFiltersComponent_Conditional_11_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.categorySelected.emit(null));
    });
    \u0275\u0275element(4, "span", 24);
    \u0275\u0275elementStart(5, "span", 25);
    \u0275\u0275text(6, "Toutes");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ShopFiltersComponent_Conditional_11_Conditional_7_Template, 2, 1, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(8, ShopFiltersComponent_Conditional_11_For_9_Template, 5, 5, "button", 27, _forTrack04);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classProp("checked", ctx_r1.activeCategoryId() === null);
    \u0275\u0275attribute("aria-checked", ctx_r1.activeCategoryId() === null);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.totalCount() !== null ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.categories());
  }
}
function ShopFiltersComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function ShopFiltersComponent_For_16_Template_button_click_0_listener() {
      const range_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleRange(range_r7));
    });
    \u0275\u0275elementStart(1, "span", 29)(2, "mat-icon");
    \u0275\u0275text(3, "check");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 25);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 26);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const range_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("checked", ctx_r1.selectedRangeId() === range_r7.id);
    \u0275\u0275attribute("aria-checked", ctx_r1.selectedRangeId() === range_r7.id);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(range_r7.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(range_r7.count);
  }
}
function ShopFiltersComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "Le minimum doit \xEAtre inf\xE9rieur au maximum.");
    \u0275\u0275elementEnd();
  }
}
var ShopFiltersComponent = class _ShopFiltersComponent {
  constructor() {
    this.categories = input(
      [],
      ...ngDevMode ? [{ debugName: "categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategoryId = input(
      null,
      ...ngDevMode ? [{ debugName: "activeCategoryId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryCounts = input(
      null,
      ...ngDevMode ? [{ debugName: "categoryCounts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalCount = input(
      null,
      ...ngDevMode ? [{ debugName: "totalCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.priceRanges = input(
      [],
      ...ngDevMode ? [{ debugName: "priceRanges" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.price = input(
      null,
      ...ngDevMode ? [{ debugName: "price" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resultCount = input(
      0,
      ...ngDevMode ? [{ debugName: "resultCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasActiveFilters = input(
      false,
      ...ngDevMode ? [{ debugName: "hasActiveFilters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categorySelected = output();
    this.priceChange = output();
    this.resetAll = output();
    this.closed = output();
    this.selectedRangeId = computed(
      () => {
        const p = this.price();
        return this.priceRanges().find((r) => samePriceFilter(r, p))?.id ?? null;
      },
      ...ngDevMode ? [{ debugName: "selectedRangeId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isCustom = computed(
      () => !!this.price() && this.selectedRangeId() === null,
      ...ngDevMode ? [{ debugName: "isCustom" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.minDraft = linkedSignal(
      () => this.isCustom() && this.price()?.min != null ? String(this.price().min) : "",
      ...ngDevMode ? [{ debugName: "minDraft" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.maxDraft = linkedSignal(
      () => this.isCustom() && this.price()?.max != null ? String(this.price().max) : "",
      ...ngDevMode ? [{ debugName: "maxDraft" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.draftMin = computed(
      () => this.parse(this.minDraft()),
      ...ngDevMode ? [{ debugName: "draftMin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.draftMax = computed(
      () => this.parse(this.maxDraft()),
      ...ngDevMode ? [{ debugName: "draftMax" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.draftInvalid = computed(
      () => {
        const min = this.draftMin(), max = this.draftMax();
        return min !== null && max !== null && min > max;
      },
      ...ngDevMode ? [{ debugName: "draftInvalid" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.canApply = computed(
      () => !this.draftInvalid() && (this.draftMin() !== null || this.draftMax() !== null),
      ...ngDevMode ? [{ debugName: "canApply" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  toggleRange(range) {
    this.priceChange.emit(this.selectedRangeId() === range.id ? null : { min: range.min, max: range.max, maxExclusive: range.maxExclusive });
  }
  applyCustom() {
    if (!this.canApply())
      return;
    this.priceChange.emit({ min: this.draftMin(), max: this.draftMax() });
  }
  parse(value) {
    const cleaned = value.replace(/[\s\u00a0\u202f]/g, "").replace(",", ".");
    if (cleaned === "")
      return null;
    const n = Number(cleaned);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
  static {
    this.\u0275fac = function ShopFiltersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopFiltersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShopFiltersComponent, selectors: [["app-shop-filters"]], inputs: { categories: [1, "categories"], activeCategoryId: [1, "activeCategoryId"], categoryCounts: [1, "categoryCounts"], totalCount: [1, "totalCount"], priceRanges: [1, "priceRanges"], price: [1, "price"], resultCount: [1, "resultCount"], hasActiveFilters: [1, "hasActiveFilters"] }, outputs: { categorySelected: "categorySelected", priceChange: "priceChange", resetAll: "resetAll", closed: "closed" }, decls: 37, vars: 9, consts: [[1, "sf"], [1, "sf-head"], ["id", "sf-title", 1, "sf-title"], ["aria-hidden", "true"], ["type", "button", 1, "sf-reset"], ["type", "button", "aria-label", "Fermer les filtres", 1, "sf-close", 3, "click"], [1, "sf-body"], ["role", "radiogroup", "aria-label", "Cat\xE9gories", 1, "sf-group"], [1, "sf-group"], [1, "sf-legend"], ["type", "button", "role", "checkbox", 1, "sf-option", 3, "checked"], [1, "sf-custom", 3, "submit"], [1, "sf-custom-row"], [1, "sf-input"], ["type", "text", "inputmode", "numeric", "placeholder", "0", "aria-label", "Prix minimum en FCFA", 3, "input", "value"], ["aria-hidden", "true", 1, "sf-dash"], ["type", "text", "inputmode", "numeric", "placeholder", "\u221E", "aria-label", "Prix maximum en FCFA", 3, "input", "value"], ["role", "alert", 1, "sf-error"], ["type", "submit", 1, "sf-apply", 3, "disabled"], [1, "sf-foot"], ["type", "button", 1, "sf-foot-reset", 3, "click", "disabled"], ["type", "button", 1, "sf-foot-show", 3, "click"], ["type", "button", 1, "sf-reset", 3, "click"], ["type", "button", "role", "radio", 1, "sf-option", 3, "click"], [1, "sf-radio"], [1, "sf-option-label"], [1, "sf-count"], ["type", "button", "role", "radio", 1, "sf-option", 3, "checked"], ["type", "button", "role", "checkbox", 1, "sf-option", 3, "click"], [1, "sf-check"]], template: function ShopFiltersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2)(3, "mat-icon", 3);
        \u0275\u0275text(4, "tune");
        \u0275\u0275elementEnd();
        \u0275\u0275text(5, "Filtres");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, ShopFiltersComponent_Conditional_6_Template, 2, 0, "button", 4);
        \u0275\u0275elementStart(7, "button", 5);
        \u0275\u0275listener("click", function ShopFiltersComponent_Template_button_click_7_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275elementStart(8, "mat-icon");
        \u0275\u0275text(9, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 6);
        \u0275\u0275conditionalCreate(11, ShopFiltersComponent_Conditional_11_Template, 10, 4, "fieldset", 7);
        \u0275\u0275elementStart(12, "fieldset", 8)(13, "legend", 9);
        \u0275\u0275text(14, "Prix");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(15, ShopFiltersComponent_For_16_Template, 8, 5, "button", 10, _forTrack04);
        \u0275\u0275elementStart(17, "form", 11);
        \u0275\u0275listener("submit", function ShopFiltersComponent_Template_form_submit_17_listener($event) {
          $event.preventDefault();
          return ctx.applyCustom();
        });
        \u0275\u0275elementStart(18, "div", 12)(19, "label", 13)(20, "span");
        \u0275\u0275text(21, "Min");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "input", 14);
        \u0275\u0275listener("input", function ShopFiltersComponent_Template_input_input_22_listener($event) {
          return ctx.minDraft.set($event.target.value);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "span", 15);
        \u0275\u0275text(24, "\u2013");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "label", 13)(26, "span");
        \u0275\u0275text(27, "Max");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "input", 16);
        \u0275\u0275listener("input", function ShopFiltersComponent_Template_input_input_28_listener($event) {
          return ctx.maxDraft.set($event.target.value);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(29, ShopFiltersComponent_Conditional_29_Template, 2, 0, "p", 17);
        \u0275\u0275elementStart(30, "button", 18);
        \u0275\u0275text(31, "Appliquer");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(32, "div", 19)(33, "button", 20);
        \u0275\u0275listener("click", function ShopFiltersComponent_Template_button_click_33_listener() {
          return ctx.resetAll.emit();
        });
        \u0275\u0275text(34, " R\xE9initialiser ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "button", 21);
        \u0275\u0275listener("click", function ShopFiltersComponent_Template_button_click_35_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.hasActiveFilters() ? 6 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.categories().length > 0 ? 11 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.priceRanges());
        \u0275\u0275advance(7);
        \u0275\u0275property("value", ctx.minDraft());
        \u0275\u0275advance(6);
        \u0275\u0275property("value", ctx.maxDraft());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.draftInvalid() ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", !ctx.canApply());
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", !ctx.hasActiveFilters());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" Voir ", ctx.resultCount(), " produit", ctx.resultCount() > 1 ? "s" : "", " ");
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.sf[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: #fff;\n  border: 1px solid var(--%NS%shop-line, #e6ece9);\n  border-radius: 16px;\n}\n.sf-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 16px 12px;\n  border-bottom: 1px solid #eef2f1;\n}\n.sf-title[_ngcontent-%COMP%] {\n  flex: 1;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.sf-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.sf-reset[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 6px 4px;\n  font-family: var(--%NS%font-body);\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  cursor: pointer;\n}\n.sf-reset[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.sf-close[_ngcontent-%COMP%] {\n  display: none;\n  width: 38px;\n  height: 38px;\n  border: none;\n  border-radius: 50%;\n  background: #f1f5f4;\n  color: #3a4a48;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.sf-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.sf-body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 6px 16px 16px;\n}\n.sf-group[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 12px 0 14px;\n  border: none;\n  border-bottom: 1px solid #eef2f1;\n  min-width: 0;\n}\n.sf-group[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.sf-legend[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0 0 8px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: #7a8a88;\n}\n.sf-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 38px;\n  padding: 4px 6px;\n  border: none;\n  border-radius: 8px;\n  background: none;\n  font-family: var(--%NS%font-body);\n  font-size: 14px;\n  font-weight: 600;\n  color: #3a4a48;\n  text-align: left;\n  cursor: pointer;\n}\n.sf-option[_ngcontent-%COMP%]:hover {\n  background: #f5f8f7;\n}\n.sf-option[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: -2px;\n}\n.sf-option.checked[_ngcontent-%COMP%] {\n  color: #13221f;\n  font-weight: 700;\n}\n.sf-option.checked[_ngcontent-%COMP%]   .sf-radio[_ngcontent-%COMP%] {\n  border-color: var(--%NS%shop-accent);\n  box-shadow: inset 0 0 0 4px #fff;\n  background: var(--%NS%shop-accent);\n}\n.sf-option.checked[_ngcontent-%COMP%]   .sf-check[_ngcontent-%COMP%] {\n  border-color: var(--%NS%shop-accent);\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n.sf-option.checked[_ngcontent-%COMP%]   .sf-count[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.sf-radio[_ngcontent-%COMP%], \n.sf-check[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n  border: 1.5px solid #b8c6c3;\n  background: #fff;\n  transition: all 0.15s ease;\n}\n.sf-radio[_ngcontent-%COMP%] {\n  border-radius: 50%;\n}\n.sf-check[_ngcontent-%COMP%] {\n  border-radius: 5px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: transparent;\n}\n.sf-check[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.sf-option-label[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sf-count[_ngcontent-%COMP%] {\n  min-width: 26px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  background: #f1f5f4;\n  color: #6a7b79;\n  font-size: 11.5px;\n  font-weight: 800;\n  text-align: center;\n}\n.sf-custom[_ngcontent-%COMP%] {\n  margin-top: 10px;\n}\n.sf-custom-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.sf-dash[_ngcontent-%COMP%] {\n  color: #9aa5a3;\n}\n.sf-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 42px;\n  padding: 0 10px;\n  border: 1px solid var(--%NS%input-border, #c9d6df);\n  border-radius: var(--%NS%input-radius, 8px);\n  background: var(--%NS%input-bg, #fff);\n  transition: var(--%NS%input-transition, border-color 0.15s ease);\n}\n.sf-input[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #8a9896;\n}\n.sf-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  width: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--%NS%font-body);\n  font-size: 14px;\n  color: #1c2b2a;\n}\n.sf-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder, #a3b1bc);\n}\n.sf-input[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover, #a7bac7);\n}\n.sf-input[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%shop-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%shop-accent) 14%, transparent);\n}\n.sf-error[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 12px;\n  color: #c62828;\n}\n.sf-apply[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  width: 100%;\n  height: 40px;\n  border: 1.5px solid var(--%NS%shop-accent);\n  border-radius: 10px;\n  background: #fff;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.sf-apply[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n}\n.sf-apply[_ngcontent-%COMP%]:disabled {\n  border-color: #d5dedb;\n  color: #a3b1bc;\n  cursor: not-allowed;\n}\n.sf-foot[_ngcontent-%COMP%] {\n  display: none;\n  gap: 10px;\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid #eef2f1;\n}\n.sf-foot[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  height: 46px;\n  border-radius: 12px;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.sf-foot-reset[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  padding: 0 16px;\n  border: 1px solid var(--%NS%shop-line, #e2e9e6);\n  background: #fff;\n  color: #3a4a48;\n}\n.sf-foot-reset[_ngcontent-%COMP%]:disabled {\n  color: #a3b1bc;\n  cursor: not-allowed;\n}\n.sf-foot-show[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n@media (max-width: 1279px) {\n  .sf[_ngcontent-%COMP%] {\n    border: none;\n    border-radius: 0;\n  }\n  .sf-head[_ngcontent-%COMP%] {\n    padding: 14px 16px;\n  }\n  .sf-head[_ngcontent-%COMP%]   .sf-reset[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .sf-close[_ngcontent-%COMP%] {\n    display: inline-flex;\n  }\n  .sf-foot[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n/*# sourceMappingURL=shop-filters.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopFiltersComponent, [{
    type: Component,
    args: [{ selector: "app-shop-filters", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="sf">
  <div class="sf-head">
    <h2 class="sf-title" id="sf-title"><mat-icon aria-hidden="true">tune</mat-icon>Filtres</h2>
    @if (hasActiveFilters()) {
      <button type="button" class="sf-reset" (click)="resetAll.emit()">R\xE9initialiser</button>
    }
    <button type="button" class="sf-close" (click)="closed.emit()" aria-label="Fermer les filtres">
      <mat-icon>close</mat-icon>
    </button>
  </div>

  <div class="sf-body">
    <!-- Cat\xE9gories -->
    @if (categories().length > 0) {
      <fieldset class="sf-group" role="radiogroup" aria-label="Cat\xE9gories">
        <legend class="sf-legend">Cat\xE9gories</legend>
        <button type="button" class="sf-option" role="radio"
                [attr.aria-checked]="activeCategoryId() === null"
                [class.checked]="activeCategoryId() === null" (click)="categorySelected.emit(null)">
          <span class="sf-radio"></span>
          <span class="sf-option-label">Toutes</span>
          @if (totalCount() !== null) {
            <span class="sf-count">{{ totalCount() }}</span>
          }
        </button>
        @for (cat of categories(); track cat.id) {
          <button type="button" class="sf-option" role="radio"
                  [attr.aria-checked]="activeCategoryId() === cat.id"
                  [class.checked]="activeCategoryId() === cat.id" (click)="categorySelected.emit(cat.id)">
            <span class="sf-radio"></span>
            <span class="sf-option-label">{{ cat.name }}</span>
            @if (categoryCounts(); as counts) {
              <span class="sf-count">{{ counts.get(cat.id) ?? 0 }}</span>
            }
          </button>
        }
      </fieldset>
    }

    <!-- Prix -->
    <fieldset class="sf-group">
      <legend class="sf-legend">Prix</legend>
      @for (range of priceRanges(); track range.id) {
        <button type="button" class="sf-option" role="checkbox"
                [attr.aria-checked]="selectedRangeId() === range.id"
                [class.checked]="selectedRangeId() === range.id" (click)="toggleRange(range)">
          <span class="sf-check"><mat-icon>check</mat-icon></span>
          <span class="sf-option-label">{{ range.label }}</span>
          <span class="sf-count">{{ range.count }}</span>
        </button>
      }

      <form class="sf-custom" (submit)="$event.preventDefault(); applyCustom()">
        <div class="sf-custom-row">
          <label class="sf-input">
            <span>Min</span>
            <input type="text" inputmode="numeric" placeholder="0" aria-label="Prix minimum en FCFA"
                   [value]="minDraft()" (input)="minDraft.set($any($event.target).value)" />
          </label>
          <span class="sf-dash" aria-hidden="true">\u2013</span>
          <label class="sf-input">
            <span>Max</span>
            <input type="text" inputmode="numeric" placeholder="\u221E" aria-label="Prix maximum en FCFA"
                   [value]="maxDraft()" (input)="maxDraft.set($any($event.target).value)" />
          </label>
        </div>
        @if (draftInvalid()) {
          <p class="sf-error" role="alert">Le minimum doit \xEAtre inf\xE9rieur au maximum.</p>
        }
        <button type="submit" class="sf-apply" [disabled]="!canApply()">Appliquer</button>
      </form>
    </fieldset>
  </div>

  <!-- Pied du panneau (tablette / mobile) -->
  <div class="sf-foot">
    <button type="button" class="sf-foot-reset" (click)="resetAll.emit()" [disabled]="!hasActiveFilters()">
      R\xE9initialiser
    </button>
    <button type="button" class="sf-foot-show" (click)="closed.emit()">
      Voir {{ resultCount() }} produit{{ resultCount() > 1 ? 's' : '' }}
    </button>
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/components/shop-filters/shop-filters.component.scss */\n:host {\n  display: block;\n  height: 100%;\n}\n.sf {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: #fff;\n  border: 1px solid var(--shop-line, #e6ece9);\n  border-radius: 16px;\n}\n.sf-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 16px 12px;\n  border-bottom: 1px solid #eef2f1;\n}\n.sf-title {\n  flex: 1;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-family: var(--font-display);\n  font-size: 17px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.sf-title mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.sf-reset {\n  border: none;\n  background: none;\n  padding: 6px 4px;\n  font-family: var(--font-body);\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--shop-accent-text, var(--shop-accent));\n  cursor: pointer;\n}\n.sf-reset:hover {\n  text-decoration: underline;\n}\n.sf-close {\n  display: none;\n  width: 38px;\n  height: 38px;\n  border: none;\n  border-radius: 50%;\n  background: #f1f5f4;\n  color: #3a4a48;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.sf-close mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.sf-body {\n  flex: 1;\n  overflow-y: auto;\n  padding: 6px 16px 16px;\n}\n.sf-group {\n  margin: 0;\n  padding: 12px 0 14px;\n  border: none;\n  border-bottom: 1px solid #eef2f1;\n  min-width: 0;\n}\n.sf-group:last-child {\n  border-bottom: none;\n}\n.sf-legend {\n  padding: 0;\n  margin: 0 0 8px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.6px;\n  text-transform: uppercase;\n  color: #7a8a88;\n}\n.sf-option {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 38px;\n  padding: 4px 6px;\n  border: none;\n  border-radius: 8px;\n  background: none;\n  font-family: var(--font-body);\n  font-size: 14px;\n  font-weight: 600;\n  color: #3a4a48;\n  text-align: left;\n  cursor: pointer;\n}\n.sf-option:hover {\n  background: #f5f8f7;\n}\n.sf-option:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: -2px;\n}\n.sf-option.checked {\n  color: #13221f;\n  font-weight: 700;\n}\n.sf-option.checked .sf-radio {\n  border-color: var(--shop-accent);\n  box-shadow: inset 0 0 0 4px #fff;\n  background: var(--shop-accent);\n}\n.sf-option.checked .sf-check {\n  border-color: var(--shop-accent);\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n.sf-option.checked .sf-count {\n  background: var(--shop-accent-soft, #e6f4ef);\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.sf-radio,\n.sf-check {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n  border: 1.5px solid #b8c6c3;\n  background: #fff;\n  transition: all 0.15s ease;\n}\n.sf-radio {\n  border-radius: 50%;\n}\n.sf-check {\n  border-radius: 5px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: transparent;\n}\n.sf-check mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.sf-option-label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sf-count {\n  min-width: 26px;\n  padding: 1px 7px;\n  border-radius: 999px;\n  background: #f1f5f4;\n  color: #6a7b79;\n  font-size: 11.5px;\n  font-weight: 800;\n  text-align: center;\n}\n.sf-custom {\n  margin-top: 10px;\n}\n.sf-custom-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.sf-dash {\n  color: #9aa5a3;\n}\n.sf-input {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 42px;\n  padding: 0 10px;\n  border: 1px solid var(--input-border, #c9d6df);\n  border-radius: var(--input-radius, 8px);\n  background: var(--input-bg, #fff);\n  transition: var(--input-transition, border-color 0.15s ease);\n}\n.sf-input span {\n  font-size: 12px;\n  font-weight: 700;\n  color: #8a9896;\n}\n.sf-input input {\n  flex: 1;\n  min-width: 0;\n  width: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--font-body);\n  font-size: 14px;\n  color: #1c2b2a;\n}\n.sf-input input::placeholder {\n  color: var(--input-placeholder, #a3b1bc);\n}\n.sf-input:hover {\n  border-color: var(--input-border-hover, #a7bac7);\n}\n.sf-input:focus-within {\n  border-color: var(--shop-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--shop-accent) 14%, transparent);\n}\n.sf-error {\n  margin: 6px 0 0;\n  font-size: 12px;\n  color: #c62828;\n}\n.sf-apply {\n  margin-top: 10px;\n  width: 100%;\n  height: 40px;\n  border: 1.5px solid var(--shop-accent);\n  border-radius: 10px;\n  background: #fff;\n  color: var(--shop-accent-text, var(--shop-accent));\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.sf-apply:hover:not(:disabled) {\n  background: var(--shop-accent-soft, #e6f4ef);\n}\n.sf-apply:disabled {\n  border-color: #d5dedb;\n  color: #a3b1bc;\n  cursor: not-allowed;\n}\n.sf-foot {\n  display: none;\n  gap: 10px;\n  padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid #eef2f1;\n}\n.sf-foot button {\n  height: 46px;\n  border-radius: 12px;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.sf-foot-reset {\n  flex: 0 0 auto;\n  padding: 0 16px;\n  border: 1px solid var(--shop-line, #e2e9e6);\n  background: #fff;\n  color: #3a4a48;\n}\n.sf-foot-reset:disabled {\n  color: #a3b1bc;\n  cursor: not-allowed;\n}\n.sf-foot-show {\n  flex: 1;\n  border: none;\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n@media (max-width: 1279px) {\n  .sf {\n    border: none;\n    border-radius: 0;\n  }\n  .sf-head {\n    padding: 14px 16px;\n  }\n  .sf-head .sf-reset {\n    display: none;\n  }\n  .sf-close {\n    display: inline-flex;\n  }\n  .sf-foot {\n    display: flex;\n  }\n}\n/*# sourceMappingURL=shop-filters.component.css.map */\n'] }]
  }], null, { categories: [{ type: Input, args: [{ isSignal: true, alias: "categories", required: false }] }], activeCategoryId: [{ type: Input, args: [{ isSignal: true, alias: "activeCategoryId", required: false }] }], categoryCounts: [{ type: Input, args: [{ isSignal: true, alias: "categoryCounts", required: false }] }], totalCount: [{ type: Input, args: [{ isSignal: true, alias: "totalCount", required: false }] }], priceRanges: [{ type: Input, args: [{ isSignal: true, alias: "priceRanges", required: false }] }], price: [{ type: Input, args: [{ isSignal: true, alias: "price", required: false }] }], resultCount: [{ type: Input, args: [{ isSignal: true, alias: "resultCount", required: false }] }], hasActiveFilters: [{ type: Input, args: [{ isSignal: true, alias: "hasActiveFilters", required: false }] }], categorySelected: [{ type: Output, args: ["categorySelected"] }], priceChange: [{ type: Output, args: ["priceChange"] }], resetAll: [{ type: Output, args: ["resetAll"] }], closed: [{ type: Output, args: ["closed"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShopFiltersComponent, { className: "ShopFiltersComponent", filePath: "src/app/features/shop/public-shop/components/shop-filters/shop-filters.component.ts", lineNumber: 14 });
})();

// src/app/features/shop/public-shop/components/product-card/product-card.component.ts
var _forTrack05 = ($index, $item) => $item.kind;
function ProductCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 22);
    \u0275\u0275listener("error", function ProductCardComponent_Conditional_2_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.imageFailed.set(true));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.imageSrc())("alt", ctx_r1.product().name);
    \u0275\u0275attribute("loading", ctx_r1.eager() ? "eager" : "lazy");
  }
}
function ProductCardComponent_Conditional_3_Template(rf, ctx) {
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
function ProductCardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4)(1, "mat-icon");
    \u0275\u0275text(2, "image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4, "Image indisponible");
    \u0275\u0275elementEnd()();
  }
}
function ProductCardComponent_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r3 = ctx.$implicit;
    \u0275\u0275classMap(\u0275\u0275interpolate1("pc-badge pc-badge--", b_r3.kind));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(b_r3.label);
  }
}
function ProductCardComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275repeaterCreate(1, ProductCardComponent_Conditional_5_For_2_Template, 2, 4, "span", 23, _forTrack05);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.badges());
  }
}
function ProductCardComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.categoryName());
  }
}
function ProductCardComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Prix par ", ctx_r1.product().unit);
  }
}
function ProductCardComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.product().originalPrice));
  }
}
function ProductCardComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 18)(1, "mat-icon");
    \u0275\u0275text(2, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Indisponible");
    \u0275\u0275elementEnd()();
  }
}
function ProductCardComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function ProductCardComponent_Conditional_24_Template_button_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Ajout\xE9 au panier");
    \u0275\u0275elementEnd()();
  }
}
function ProductCardComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "button", 25);
    \u0275\u0275listener("click", function ProductCardComponent_Conditional_25_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.change($event, -1));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7, "au panier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 27);
    \u0275\u0275listener("click", function ProductCardComponent_Conditional_25_Template_button_click_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.change($event, 1));
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", "Quantit\xE9 de " + ctx_r1.product().name);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.quantity() === 1 ? "Retirer du panier" : "Diminuer la quantit\xE9");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.quantity() === 1 ? "delete_outline" : "remove");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.quantity(), " ");
  }
}
function ProductCardComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function ProductCardComponent_Conditional_26_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.add($event));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "add_shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Ajouter au panier");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", "Ajouter " + ctx_r1.product().name + " au panier");
  }
}
var ADDED_FEEDBACK_MS = 1400;
var ProductCardComponent = class _ProductCardComponent {
  constructor() {
    this.product = input.required(
      ...ngDevMode ? [{ debugName: "product" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quantity = input(
      0,
      ...ngDevMode ? [{ debugName: "quantity" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryName = input(
      ...ngDevMode ? [void 0, { debugName: "categoryName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.eager = input(
      false,
      ...ngDevMode ? [{ debugName: "eager" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.opened = output();
    this.added = output();
    this.quantityChange = output();
    this.shared = output();
    this.imageFailed = signal(
      false,
      ...ngDevMode ? [{ debugName: "imageFailed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.justAdded = signal(
      false,
      ...ngDevMode ? [{ debugName: "justAdded" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.badges = computed(
      () => productBadges(this.product()),
      ...ngDevMode ? [{ debugName: "badges" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.promotion = computed(
      () => hasRealPromotion(this.product()),
      ...ngDevMode ? [{ debugName: "promotion" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.outOfStock = computed(
      () => this.product().inStock === false,
      ...ngDevMode ? [{ debugName: "outOfStock" }] : (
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
      () => cloudinaryThumb(this.product().image, 400, 400),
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
    this.formatPrice = formatPrice;
  }
  open() {
    this.opened.emit(this.product());
  }
  add(event) {
    event.stopPropagation();
    if (this.outOfStock())
      return;
    this.added.emit(this.product());
    this.justAdded.set(true);
    clearTimeout(this.feedbackTimer);
    this.feedbackTimer = setTimeout(() => this.justAdded.set(false), ADDED_FEEDBACK_MS);
  }
  change(event, delta) {
    event.stopPropagation();
    this.quantityChange.emit(Math.max(0, this.quantity() + delta));
  }
  share(event) {
    event.stopPropagation();
    this.shared.emit(this.product());
  }
  ngOnDestroy() {
    clearTimeout(this.feedbackTimer);
  }
  static {
    this.\u0275fac = function ProductCardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductCardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductCardComponent, selectors: [["app-product-card"]], inputs: { product: [1, "product"], quantity: [1, "quantity"], categoryName: [1, "categoryName"], eager: [1, "eager"] }, outputs: { opened: "opened", added: "added", quantityChange: "quantityChange", shared: "shared" }, decls: 27, vars: 15, consts: [[1, "pc"], [1, "pc-media"], ["decoding", "async", 3, "src", "alt"], ["aria-hidden", "true", 1, "pc-emoji"], ["aria-hidden", "true", 1, "pc-placeholder"], [1, "pc-badges"], ["type", "button", "aria-label", "Partager ce produit", 1, "pc-share", 3, "click"], [1, "pc-body"], [1, "pc-cat"], [1, "pc-name"], ["type", "button", 1, "pc-open", 3, "click"], [1, "pc-unit"], [1, "pc-price"], [1, "pc-price-now"], [1, "pc-price-old"], [1, "pc-stock"], [1, "pc-stock-dot"], [1, "pc-actions"], ["type", "button", "disabled", "", 1, "pc-btn", "pc-btn--disabled"], ["type", "button", 1, "pc-btn", "pc-btn--added"], ["role", "group", 1, "pc-stepper"], ["type", "button", 1, "pc-btn", "pc-btn--add"], ["decoding", "async", 3, "error", "src", "alt"], [3, "class"], ["type", "button", 1, "pc-btn", "pc-btn--added", 3, "click"], ["type", "button", 1, "pc-step", 3, "click"], ["aria-live", "polite", 1, "pc-qty"], ["type", "button", "aria-label", "Augmenter la quantit\xE9", 1, "pc-step", 3, "click"], ["type", "button", 1, "pc-btn", "pc-btn--add", 3, "click"]], template: function ProductCardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "article", 0)(1, "div", 1);
        \u0275\u0275conditionalCreate(2, ProductCardComponent_Conditional_2_Template, 1, 3, "img", 2)(3, ProductCardComponent_Conditional_3_Template, 2, 1, "span", 3)(4, ProductCardComponent_Conditional_4_Template, 5, 0, "span", 4);
        \u0275\u0275conditionalCreate(5, ProductCardComponent_Conditional_5_Template, 3, 0, "div", 5);
        \u0275\u0275elementStart(6, "button", 6);
        \u0275\u0275listener("click", function ProductCardComponent_Template_button_click_6_listener($event) {
          return ctx.share($event);
        });
        \u0275\u0275elementStart(7, "mat-icon");
        \u0275\u0275text(8, "share");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275conditionalCreate(10, ProductCardComponent_Conditional_10_Template, 2, 1, "span", 8);
        \u0275\u0275elementStart(11, "h3", 9)(12, "button", 10);
        \u0275\u0275listener("click", function ProductCardComponent_Template_button_click_12_listener() {
          return ctx.open();
        });
        \u0275\u0275text(13);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(14, ProductCardComponent_Conditional_14_Template, 2, 1, "span", 11);
        \u0275\u0275elementStart(15, "div", 12)(16, "span", 13);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(18, ProductCardComponent_Conditional_18_Template, 2, 1, "span", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 15);
        \u0275\u0275element(20, "span", 16);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 17);
        \u0275\u0275conditionalCreate(23, ProductCardComponent_Conditional_23_Template, 5, 0, "button", 18)(24, ProductCardComponent_Conditional_24_Template, 5, 0, "button", 19)(25, ProductCardComponent_Conditional_25_Template, 11, 4, "div", 20)(26, ProductCardComponent_Conditional_26_Template, 5, 1, "button", 21);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("pc--out", ctx.outOfStock())("pc--in-cart", ctx.quantity() > 0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.hasImage() ? 2 : ctx.emoji() ? 3 : 4);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.badges().length ? 5 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.categoryName() ? 10 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.product().name);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.product().unit ? 14 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.formatPrice(ctx.product().price));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.promotion() ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("pc-stock--out", ctx.outOfStock());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.outOfStock() ? "\xC9puis\xE9" : "En stock", " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.outOfStock() ? 23 : ctx.justAdded() && ctx.quantity() > 0 ? 24 : ctx.quantity() > 0 ? 25 : 26);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 0;\n}\n.pc[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: #fff;\n  border: 1px solid var(--%NS%shop-line, #e6ece9);\n  border-radius: 16px;\n  overflow: hidden;\n  transition:\n    box-shadow 0.2s ease,\n    transform 0.2s ease,\n    border-color 0.2s ease;\n}\n.pc[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 12px 28px -12px rgba(16, 24, 40, 0.22);\n  transform: translateY(-2px);\n  border-color: color-mix(in srgb, var(--%NS%shop-accent) 30%, #e6ece9);\n}\n.pc[_ngcontent-%COMP%]:hover   .pc-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.pc[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%shop-accent);\n}\n.pc--in-cart[_ngcontent-%COMP%] {\n  border-color: color-mix(in srgb, var(--%NS%shop-accent) 45%, #e6ece9);\n}\n.pc-media[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 1/1;\n  background: var(--%NS%shop-surface, #f4f7f6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.pc-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.35s ease;\n}\n.pc--out[_ngcontent-%COMP%]   .pc-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.pc--out[_ngcontent-%COMP%]   .pc-media[_ngcontent-%COMP%]   .pc-emoji[_ngcontent-%COMP%] {\n  filter: grayscale(0.6);\n  opacity: 0.7;\n}\n.pc-emoji[_ngcontent-%COMP%] {\n  font-size: clamp(48px, 9vw, 72px);\n  line-height: 1;\n}\n.pc-placeholder[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  color: #a3b1bc;\n}\n.pc-placeholder[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 36px;\n  width: 36px;\n  height: 36px;\n}\n.pc-placeholder[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n}\n.pc-badges[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  left: 10px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n  max-width: calc(100% - 56px);\n  pointer-events: none;\n}\n.pc-badge[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 11px;\n  font-weight: 800;\n  line-height: 1;\n  padding: 5px 9px;\n  border-radius: 999px;\n  white-space: nowrap;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n}\n.pc-badge--promo[_ngcontent-%COMP%] {\n  background: #e5484d;\n  color: #fff;\n}\n.pc-badge--new[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n.pc-badge--low-stock[_ngcontent-%COMP%] {\n  background: #fff4e5;\n  color: #a24a00;\n}\n.pc-badge--out[_ngcontent-%COMP%] {\n  background: rgba(28, 28, 30, 0.78);\n  color: #fff;\n}\n.pc-share[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 2;\n  top: 8px;\n  right: 8px;\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.92);\n  color: #374151;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 0.15s ease, color 0.15s ease;\n}\n.pc-share[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.pc-share[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%shop-accent);\n}\n.pc-share[_ngcontent-%COMP%]:active {\n  transform: scale(0.92);\n}\n.pc-share[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.pc-body[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px 14px;\n}\n.pc-cat[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pc-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #1c2b2a;\n}\n.pc-open[_ngcontent-%COMP%] {\n  all: unset;\n  cursor: pointer;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  min-height: 2.6em;\n}\n.pc-open[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n}\n.pc-open[_ngcontent-%COMP%]:focus-visible::after {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: -2px;\n  border-radius: 16px;\n}\n.pc-unit[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #7a8a88;\n}\n.pc-price[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 2px 8px;\n  margin-top: 4px;\n}\n.pc-price-now[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.pc-price-old[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #8a9896;\n  text-decoration: line-through;\n}\n.pc-stock[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #1a7f4b;\n}\n.pc-stock--out[_ngcontent-%COMP%] {\n  color: #9aa5a3;\n}\n.pc-stock-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.pc-actions[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  margin-top: auto;\n  padding-top: 10px;\n}\n.pc-btn[_ngcontent-%COMP%], \n.pc-stepper[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  border-radius: 10px;\n}\n.pc-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  border: none;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition:\n    filter 0.15s ease,\n    transform 0.1s ease,\n    background 0.2s ease;\n}\n.pc-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.pc-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pc-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.pc-btn--add[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n}\n.pc-btn--%NS%add[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.93);\n}\n.pc-btn--%NS%add[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.pc-btn--added[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  cursor: default;\n  animation: _ngcontent-%COMP%_pc-pop 0.3s ease;\n}\n.pc-btn--disabled[_ngcontent-%COMP%] {\n  background: #eef1f0;\n  color: #9aa5a3;\n  cursor: not-allowed;\n}\n.pc-stepper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border: 1.5px solid var(--%NS%shop-accent);\n  background: var(--%NS%shop-accent-soft, #e6f4ef);\n  overflow: hidden;\n}\n.pc-step[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 100%;\n  border: none;\n  background: transparent;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.pc-step[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pc-step[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%shop-accent) 14%, transparent);\n}\n.pc-step[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: -2px;\n}\n.pc-qty[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 900;\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  white-space: nowrap;\n}\n.pc-qty[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 700;\n}\n@keyframes _ngcontent-%COMP%_pc-pop {\n  0% {\n    transform: scale(0.96);\n  }\n  60% {\n    transform: scale(1.02);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n@media (max-width: 600px) {\n  .pc[_ngcontent-%COMP%] {\n    border-radius: 14px;\n  }\n  .pc-body[_ngcontent-%COMP%] {\n    padding: 10px 10px 12px;\n    gap: 3px;\n  }\n  .pc-name[_ngcontent-%COMP%] {\n    font-size: 13.5px;\n  }\n  .pc-price-now[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n  .pc-stock[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .pc-badge[_ngcontent-%COMP%] {\n    font-size: 10px;\n    padding: 4px 7px;\n  }\n  .pc-btn[_ngcontent-%COMP%], \n   .pc-stepper[_ngcontent-%COMP%] {\n    height: 38px;\n  }\n  .pc-btn[_ngcontent-%COMP%] {\n    font-size: 12px;\n    gap: 5px;\n  }\n  .pc-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 16px;\n    width: 16px;\n    height: 16px;\n  }\n  .pc-step[_ngcontent-%COMP%] {\n    width: 34px;\n  }\n  .pc-qty[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 360px) {\n  .pc-btn--add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=product-card.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductCardComponent, [{
    type: Component,
    args: [{ selector: "app-product-card", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<article class="pc" [class.pc--out]="outOfStock()" [class.pc--in-cart]="quantity() > 0">
  <div class="pc-media">
    @if (hasImage()) {
      <img [src]="imageSrc()" [alt]="product().name"
           [attr.loading]="eager() ? 'eager' : 'lazy'" decoding="async"
           (error)="imageFailed.set(true)" />
    } @else if (emoji()) {
      <span class="pc-emoji" aria-hidden="true">{{ emoji() }}</span>
    } @else {
      <span class="pc-placeholder" aria-hidden="true">
        <mat-icon>image</mat-icon>
        <small>Image indisponible</small>
      </span>
    }

    @if (badges().length) {
      <div class="pc-badges">
        @for (b of badges(); track b.kind) {
          <span class="pc-badge pc-badge--{{ b.kind }}">{{ b.label }}</span>
        }
      </div>
    }

    <button type="button" class="pc-share" aria-label="Partager ce produit" (click)="share($event)">
      <mat-icon>share</mat-icon>
    </button>
  </div>

  <div class="pc-body">
    @if (categoryName()) {
      <span class="pc-cat">{{ categoryName() }}</span>
    }
    <h3 class="pc-name">
      <!-- Lien \xE9tir\xE9 : rend toute la carte cliquable et accessible au clavier -->
      <button type="button" class="pc-open" (click)="open()">{{ product().name }}</button>
    </h3>
    @if (product().unit) {
      <span class="pc-unit">Prix par {{ product().unit }}</span>
    }

    <div class="pc-price">
      <span class="pc-price-now">{{ formatPrice(product().price) }}</span>
      @if (promotion()) {
        <span class="pc-price-old">{{ formatPrice(product().originalPrice!) }}</span>
      }
    </div>

    <div class="pc-stock" [class.pc-stock--out]="outOfStock()">
      <span class="pc-stock-dot"></span>
      {{ outOfStock() ? '\xC9puis\xE9' : 'En stock' }}
    </div>

    <div class="pc-actions">
      @if (outOfStock()) {
        <button type="button" class="pc-btn pc-btn--disabled" disabled>
          <mat-icon>block</mat-icon>
          <span>Indisponible</span>
        </button>
      } @else if (justAdded() && quantity() > 0) {
        <button type="button" class="pc-btn pc-btn--added" (click)="$event.stopPropagation()">
          <mat-icon>check_circle</mat-icon>
          <span>Ajout\xE9 au panier</span>
        </button>
      } @else if (quantity() > 0) {
        <div class="pc-stepper" role="group" [attr.aria-label]="'Quantit\xE9 de ' + product().name">
          <button type="button" class="pc-step" (click)="change($event, -1)"
                  [attr.aria-label]="quantity() === 1 ? 'Retirer du panier' : 'Diminuer la quantit\xE9'">
            <mat-icon>{{ quantity() === 1 ? 'delete_outline' : 'remove' }}</mat-icon>
          </button>
          <span class="pc-qty" aria-live="polite">{{ quantity() }} <small>au panier</small></span>
          <button type="button" class="pc-step" (click)="change($event, 1)" aria-label="Augmenter la quantit\xE9">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      } @else {
        <button type="button" class="pc-btn pc-btn--add" (click)="add($event)"
                [attr.aria-label]="'Ajouter ' + product().name + ' au panier'">
          <mat-icon>add_shopping_cart</mat-icon>
          <span>Ajouter au panier</span>
        </button>
      }
    </div>
  </div>
</article>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/components/product-card/product-card.component.scss */\n:host {\n  display: block;\n  min-width: 0;\n}\n.pc {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  background: #fff;\n  border: 1px solid var(--shop-line, #e6ece9);\n  border-radius: 16px;\n  overflow: hidden;\n  transition:\n    box-shadow 0.2s ease,\n    transform 0.2s ease,\n    border-color 0.2s ease;\n}\n.pc:hover {\n  box-shadow: 0 12px 28px -12px rgba(16, 24, 40, 0.22);\n  transform: translateY(-2px);\n  border-color: color-mix(in srgb, var(--shop-accent) 30%, #e6ece9);\n}\n.pc:hover .pc-media img {\n  transform: scale(1.04);\n}\n.pc:focus-within {\n  border-color: var(--shop-accent);\n}\n.pc--in-cart {\n  border-color: color-mix(in srgb, var(--shop-accent) 45%, #e6ece9);\n}\n.pc-media {\n  position: relative;\n  aspect-ratio: 1/1;\n  background: var(--shop-surface, #f4f7f6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.pc-media img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.35s ease;\n}\n.pc--out .pc-media img,\n.pc--out .pc-media .pc-emoji {\n  filter: grayscale(0.6);\n  opacity: 0.7;\n}\n.pc-emoji {\n  font-size: clamp(48px, 9vw, 72px);\n  line-height: 1;\n}\n.pc-placeholder {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  color: #a3b1bc;\n}\n.pc-placeholder mat-icon {\n  font-size: 36px;\n  width: 36px;\n  height: 36px;\n}\n.pc-placeholder small {\n  font-size: 11px;\n  font-weight: 600;\n}\n.pc-badges {\n  position: absolute;\n  top: 10px;\n  left: 10px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n  max-width: calc(100% - 56px);\n  pointer-events: none;\n}\n.pc-badge {\n  font-family: var(--font-display);\n  font-size: 11px;\n  font-weight: 800;\n  line-height: 1;\n  padding: 5px 9px;\n  border-radius: 999px;\n  white-space: nowrap;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n}\n.pc-badge--promo {\n  background: #e5484d;\n  color: #fff;\n}\n.pc-badge--new {\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n.pc-badge--low-stock {\n  background: #fff4e5;\n  color: #a24a00;\n}\n.pc-badge--out {\n  background: rgba(28, 28, 30, 0.78);\n  color: #fff;\n}\n.pc-share {\n  position: absolute;\n  z-index: 2;\n  top: 8px;\n  right: 8px;\n  width: 34px;\n  height: 34px;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.92);\n  color: #374151;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 0.15s ease, color 0.15s ease;\n}\n.pc-share mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.pc-share:hover {\n  color: var(--shop-accent);\n}\n.pc-share:active {\n  transform: scale(0.92);\n}\n.pc-share:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.pc-body {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px 14px;\n}\n.pc-cat {\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  color: var(--shop-accent-text, var(--shop-accent));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pc-name {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #1c2b2a;\n}\n.pc-open {\n  all: unset;\n  cursor: pointer;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  min-height: 2.6em;\n}\n.pc-open::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n}\n.pc-open:focus-visible::after {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: -2px;\n  border-radius: 16px;\n}\n.pc-unit {\n  font-size: 12px;\n  color: #7a8a88;\n}\n.pc-price {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 2px 8px;\n  margin-top: 4px;\n}\n.pc-price-now {\n  font-family: var(--font-display);\n  font-size: 17px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.pc-price-old {\n  font-size: 12.5px;\n  color: #8a9896;\n  text-decoration: line-through;\n}\n.pc-stock {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #1a7f4b;\n}\n.pc-stock--out {\n  color: #9aa5a3;\n}\n.pc-stock-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.pc-actions {\n  position: relative;\n  z-index: 2;\n  margin-top: auto;\n  padding-top: 10px;\n}\n.pc-btn,\n.pc-stepper {\n  width: 100%;\n  height: 42px;\n  border-radius: 10px;\n}\n.pc-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  border: none;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition:\n    filter 0.15s ease,\n    transform 0.1s ease,\n    background 0.2s ease;\n}\n.pc-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.pc-btn span {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.pc-btn:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.pc-btn--add {\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n}\n.pc-btn--add:hover {\n  filter: brightness(0.93);\n}\n.pc-btn--add:active {\n  transform: scale(0.98);\n}\n.pc-btn--added {\n  background: var(--shop-accent-soft, #e6f4ef);\n  color: var(--shop-accent-text, var(--shop-accent));\n  cursor: default;\n  animation: pc-pop 0.3s ease;\n}\n.pc-btn--disabled {\n  background: #eef1f0;\n  color: #9aa5a3;\n  cursor: not-allowed;\n}\n.pc-stepper {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border: 1.5px solid var(--shop-accent);\n  background: var(--shop-accent-soft, #e6f4ef);\n  overflow: hidden;\n}\n.pc-step {\n  width: 40px;\n  height: 100%;\n  border: none;\n  background: transparent;\n  color: var(--shop-accent-text, var(--shop-accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.pc-step mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pc-step:hover {\n  background: color-mix(in srgb, var(--shop-accent) 14%, transparent);\n}\n.pc-step:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: -2px;\n}\n.pc-qty {\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 900;\n  color: var(--shop-accent-text, var(--shop-accent));\n  white-space: nowrap;\n}\n.pc-qty small {\n  font-size: 11.5px;\n  font-weight: 700;\n}\n@keyframes pc-pop {\n  0% {\n    transform: scale(0.96);\n  }\n  60% {\n    transform: scale(1.02);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n@media (max-width: 600px) {\n  .pc {\n    border-radius: 14px;\n  }\n  .pc-body {\n    padding: 10px 10px 12px;\n    gap: 3px;\n  }\n  .pc-name {\n    font-size: 13.5px;\n  }\n  .pc-price-now {\n    font-size: 15px;\n  }\n  .pc-stock {\n    font-size: 11px;\n  }\n  .pc-badge {\n    font-size: 10px;\n    padding: 4px 7px;\n  }\n  .pc-btn,\n  .pc-stepper {\n    height: 38px;\n  }\n  .pc-btn {\n    font-size: 12px;\n    gap: 5px;\n  }\n  .pc-btn mat-icon {\n    font-size: 16px;\n    width: 16px;\n    height: 16px;\n  }\n  .pc-step {\n    width: 34px;\n  }\n  .pc-qty small {\n    display: none;\n  }\n}\n@media (max-width: 360px) {\n  .pc-btn--add span {\n    display: none;\n  }\n}\n/*# sourceMappingURL=product-card.component.css.map */\n'] }]
  }], null, { product: [{ type: Input, args: [{ isSignal: true, alias: "product", required: true }] }], quantity: [{ type: Input, args: [{ isSignal: true, alias: "quantity", required: false }] }], categoryName: [{ type: Input, args: [{ isSignal: true, alias: "categoryName", required: false }] }], eager: [{ type: Input, args: [{ isSignal: true, alias: "eager", required: false }] }], opened: [{ type: Output, args: ["opened"] }], added: [{ type: Output, args: ["added"] }], quantityChange: [{ type: Output, args: ["quantityChange"] }], shared: [{ type: Output, args: ["shared"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductCardComponent, { className: "ProductCardComponent", filePath: "src/app/features/shop/public-shop/components/product-card/product-card.component.ts", lineNumber: 20 });
})();

// src/app/features/shop/public-shop/public-shop.component.ts
var _c02 = ["productSentinel"];
var _c1 = ["annTrack"];
var _c2 = ["productsAnchor"];
var _forTrack06 = ($index, $item) => $item.id;
function PublicShopComponent_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 10);
  }
}
function PublicShopComponent_Conditional_0_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 18);
  }
}
function PublicShopComponent_Conditional_0_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "div", 21);
    \u0275\u0275elementStart(2, "div", 22);
    \u0275\u0275element(3, "div", 23)(4, "div", 24)(5, "div", 25);
    \u0275\u0275elementEnd()();
  }
}
function PublicShopComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 7)(2, "div", 8);
    \u0275\u0275element(3, "div", 9);
    \u0275\u0275repeaterCreate(4, PublicShopComponent_Conditional_0_For_5_Template, 1, 0, "div", 10, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 11)(7, "div", 12);
    \u0275\u0275element(8, "div", 13)(9, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 15);
    \u0275\u0275element(11, "div", 16);
    \u0275\u0275elementStart(12, "div", 17);
    \u0275\u0275repeaterCreate(13, PublicShopComponent_Conditional_0_For_14_Template, 1, 0, "div", 18, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 19);
    \u0275\u0275repeaterCreate(16, PublicShopComponent_Conditional_0_For_17_Template, 6, 0, "div", 20, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.skeletonCats);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.skeletonCats);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.skeletonProducts);
  }
}
function PublicShopComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "span", 26)(2, "mat-icon");
    \u0275\u0275text(3, "store_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "V\xE9rifiez l'adresse de la boutique ou votre connexion, puis r\xE9essayez.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 27)(9, "button", 28);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.retry());
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " R\xE9essayer ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 29);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_1_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToShops());
    });
    \u0275\u0275text(14, " Voir les boutiques ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_7_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.scrollAnnBy(-1));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "chevron_left");
    \u0275\u0275elementEnd()();
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_For_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1, "\u{1F4CC}");
    \u0275\u0275elementEnd();
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_For_11_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 70);
  }
  if (rf & 2) {
    const ann_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", ann_r7.image);
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_For_11_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 72);
    \u0275\u0275text(1, " shopping_bag ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("color", ctx_r0.ANNONCE_TYPE_CONFIG[ann_r7.type].color);
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_7_For_11_Template_div_click_0_listener() {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openAnn(ann_r7));
    })("keydown.enter", function PublicShopComponent_Conditional_2_Conditional_7_For_11_Template_div_keydown_enter_0_listener() {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openAnn(ann_r7));
    });
    \u0275\u0275conditionalCreate(1, PublicShopComponent_Conditional_2_Conditional_7_For_11_Conditional_1_Template, 2, 0, "span", 62);
    \u0275\u0275elementStart(2, "div", 63)(3, "span", 64);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3", 65);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 66);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 67);
    \u0275\u0275text(10, "Lire plus \u2192");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 68)(12, "mat-icon");
    \u0275\u0275text(13, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 69);
    \u0275\u0275conditionalCreate(16, PublicShopComponent_Conditional_2_Conditional_7_For_11_Conditional_16_Template, 1, 1, "img", 70)(17, PublicShopComponent_Conditional_2_Conditional_7_For_11_Conditional_17_Template, 2, 2, "mat-icon", 71);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ann_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275conditional(ann_r7.epinglee ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.ANNONCE_TYPE_CONFIG[ann_r7.type].label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r7.titre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r7.message);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.annDateLabel(ann_r7), " ");
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r0.ANNONCE_TYPE_CONFIG[ann_r7.type].bgColor);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isUrl(ann_r7.image ?? "") ? 16 : 17);
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_7_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.scrollAnnBy(1));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "chevron_right");
    \u0275\u0275elementEnd()();
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 75);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_7_Conditional_13_For_2_Template_button_click_0_listener() {
      const \u0275$index_151_r10 = \u0275\u0275restoreView(_r9).$index;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.goToAnn(\u0275$index_151_r10));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const \u0275$index_151_r10 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("active", ctx_r0.annCarouselIndex() === \u0275$index_151_r10);
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275repeaterCreate(1, PublicShopComponent_Conditional_2_Conditional_7_Conditional_13_For_2_Template, 1, 2, "button", 74, _forTrack06);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.announcements());
  }
}
function PublicShopComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 35)(1, "div", 52)(2, "h2", 53)(3, "mat-icon");
    \u0275\u0275text(4, "campaign");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Annonces");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 54);
    \u0275\u0275conditionalCreate(7, PublicShopComponent_Conditional_2_Conditional_7_Conditional_7_Template, 3, 0, "button", 55);
    \u0275\u0275elementStart(8, "div", 56, 2);
    \u0275\u0275listener("scroll", function PublicShopComponent_Conditional_2_Conditional_7_Template_div_scroll_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onAnnScroll());
    });
    \u0275\u0275repeaterCreate(10, PublicShopComponent_Conditional_2_Conditional_7_For_11_Template, 18, 8, "div", 57, _forTrack06);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, PublicShopComponent_Conditional_2_Conditional_7_Conditional_12_Template, 3, 0, "button", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, PublicShopComponent_Conditional_2_Conditional_7_Conditional_13_Template, 3, 0, "div", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r0.announcements().length > 1 ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.announcements());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.announcements().length > 1 ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.announcements().length > 1 ? 13 : -1);
  }
}
function PublicShopComponent_Conditional_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate2(" ", ctx_r0.filteredProducts().length, " r\xE9sultat", ctx_r0.filteredProducts().length > 1 ? "s" : "", " ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate2(" ", ctx_r0.productTotal(), " produit", ctx_r0.productTotal() > 1 ? "s" : "", " ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 79);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_17_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.selectCategory(null));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r13 = ctx;
    \u0275\u0275attribute("aria-label", "Retirer le filtre " + cat_r13.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r13.name, " ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 79);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_17_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.setPriceFilter(null));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275attribute("aria-label", "Retirer le filtre de prix " + ctx_r0.priceFilterLabel());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.priceFilterLabel(), " ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_17_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 80);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_17_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.clearSearch());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "close");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xAB ", ctx_r0.searchQuery().trim(), " \xBB ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275conditionalCreate(1, PublicShopComponent_Conditional_2_Conditional_17_Conditional_1_Template, 4, 2, "button", 76);
    \u0275\u0275conditionalCreate(2, PublicShopComponent_Conditional_2_Conditional_17_Conditional_2_Template, 4, 2, "button", 76);
    \u0275\u0275conditionalCreate(3, PublicShopComponent_Conditional_2_Conditional_17_Conditional_3_Template, 4, 1, "button", 77);
    \u0275\u0275elementStart(4, "button", 78);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_17_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.resetFilters());
    });
    \u0275\u0275text(5, "Tout effacer");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r0.activeCategory()) ? 1 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.priceFilter() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.searchQuery().trim() ? 3 : -1);
  }
}
function PublicShopComponent_Conditional_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_19_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeFilters());
    });
    \u0275\u0275elementEnd();
  }
}
function PublicShopComponent_Conditional_2_Conditional_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "button", 82);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_23_Conditional_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.contactViaWhatsApp());
    });
    \u0275\u0275text(2, " Contacter la boutique ");
    \u0275\u0275elementEnd()();
  }
}
function PublicShopComponent_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "span", 26)(2, "mat-icon");
    \u0275\u0275text(3, "inventory_2");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Aucun produit pour le moment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Cette boutique n'a pas encore publi\xE9 de produits. Revenez bient\xF4t ou contactez-la directement.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, PublicShopComponent_Conditional_2_Conditional_23_Conditional_8_Template, 3, 0, "div", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.hasWhatsapp() ? 8 : -1);
  }
}
function PublicShopComponent_Conditional_2_Conditional_24_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "V\xE9rifiez l'orthographe ou essayez un autre mot-cl\xE9.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Aucun r\xE9sultat pour \xAB ", ctx_r0.searchQuery().trim(), " \xBB");
  }
}
function PublicShopComponent_Conditional_2_Conditional_24_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1, "Aucun produit ne correspond");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Modifiez ou r\xE9initialisez les filtres pour voir plus de produits.");
    \u0275\u0275elementEnd();
  }
}
function PublicShopComponent_Conditional_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "span", 26)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, PublicShopComponent_Conditional_2_Conditional_24_Conditional_4_Template, 4, 1)(5, PublicShopComponent_Conditional_2_Conditional_24_Conditional_5_Template, 4, 0);
    \u0275\u0275elementStart(6, "div", 27)(7, "button", 28);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_24_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.resetFilters());
    });
    \u0275\u0275text(8, "R\xE9initialiser les filtres");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.searchQuery().trim() ? "search_off" : "filter_alt_off");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.searchQuery().trim() ? 4 : 5);
  }
}
function PublicShopComponent_Conditional_2_Conditional_25_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-product-card", 84);
    \u0275\u0275listener("opened", function PublicShopComponent_Conditional_2_Conditional_25_For_2_Template_app_product_card_opened_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openProductDetail($event));
    })("added", function PublicShopComponent_Conditional_2_Conditional_25_For_2_Template_app_product_card_added_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.addToCart($event));
    })("quantityChange", function PublicShopComponent_Conditional_2_Conditional_25_For_2_Template_app_product_card_quantityChange_0_listener($event) {
      const product_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.setQuantity(product_r20, $event));
    })("shared", function PublicShopComponent_Conditional_2_Conditional_25_For_2_Template_app_product_card_shared_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.shareProduct($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r20 = ctx.$implicit;
    const \u0275$index_257_r21 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("product", product_r20)("quantity", ctx_r0.cartQuantities().get(product_r20.id) ?? 0)("categoryName", ctx_r0.activeCategoryId() ? void 0 : ctx_r0.categoryNames().get(product_r20.categoryId))("eager", \u0275$index_257_r21 < 4);
  }
}
function PublicShopComponent_Conditional_2_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275repeaterCreate(1, PublicShopComponent_Conditional_2_Conditional_25_For_2_Template, 1, 4, "app-product-card", 83, _forTrack06);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.filteredProducts());
  }
}
function PublicShopComponent_Conditional_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "span");
    \u0275\u0275text(2, "Impossible de charger la suite du catalogue.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 85);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_26_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.retryLoadMore());
    });
    \u0275\u0275text(4, "R\xE9essayer");
    \u0275\u0275elementEnd()();
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275element(1, "img", 102)(2, "img", 103);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r24 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ann_r24.image);
    \u0275\u0275advance();
    \u0275\u0275property("src", ann_r24.image)("alt", ann_r24.titre);
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 95)(1, "mat-icon", 94);
    \u0275\u0275text(2, "push_pin");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "\xC9pingl\xE9e");
    \u0275\u0275elementEnd();
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r24 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ann_r24.emoji);
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_For_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 104);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const seg_r25 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", seg_r25.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(seg_r25.text);
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_For_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const seg_r25 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(seg_r25.text);
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, PublicShopComponent_Conditional_2_Conditional_29_For_19_Conditional_0_Template, 2, 2, "a", 104)(1, PublicShopComponent_Conditional_2_Conditional_29_For_19_Conditional_1_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const seg_r25 = ctx.$implicit;
    \u0275\u0275conditional(seg_r25.url ? 0 : 1);
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ann_r24 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" Valable jusqu'au ", ctx_r0.formatDate(ann_r24.dateFin), " ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Annonce permanente ");
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 101)(1, "button", 105);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_29_Conditional_26_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.contactViaWhatsApp());
    });
    \u0275\u0275element(2, "app-wa-icon");
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Contacter via WhatsApp");
    \u0275\u0275elementEnd()()();
  }
}
function PublicShopComponent_Conditional_2_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 86);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_29_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeAnn());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 87)(2, "button", 88);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_29_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeAnn());
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, PublicShopComponent_Conditional_2_Conditional_29_Conditional_5_Template, 3, 3, "div", 89);
    \u0275\u0275elementStart(6, "div", 90)(7, "div", 91)(8, "div", 92)(9, "span", 93)(10, "mat-icon", 94);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, PublicShopComponent_Conditional_2_Conditional_29_Conditional_13_Template, 4, 0, "span", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "h2", 96);
    \u0275\u0275conditionalCreate(15, PublicShopComponent_Conditional_2_Conditional_29_Conditional_15_Template, 2, 1, "span", 97);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 98);
    \u0275\u0275repeaterCreate(18, PublicShopComponent_Conditional_2_Conditional_29_For_19_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 99)(21, "span", 100)(22, "mat-icon", 94);
    \u0275\u0275text(23, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(24, PublicShopComponent_Conditional_2_Conditional_29_Conditional_24_Template, 1, 1)(25, PublicShopComponent_Conditional_2_Conditional_29_Conditional_25_Template, 1, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(26, PublicShopComponent_Conditional_2_Conditional_29_Conditional_26_Template, 5, 0, "div", 101);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ann_r24 = ctx;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("am--no-media", !ctx_r0.isUrl(ann_r24.image ?? ""));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.isUrl(ann_r24.image ?? "") ? 5 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.ANNONCE_TYPE_CONFIG[ann_r24.type].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.ANNONCE_TYPE_CONFIG[ann_r24.type].label, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ann_r24.epinglee ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ann_r24.emoji ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ann_r24.titre, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.selectedAnnSegments());
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ann_r24.dateFin ? 24 : 25);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hasWhatsapp() ? 26 : -1);
  }
}
function PublicShopComponent_Conditional_2_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "button", 106);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_31_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goToCart());
    });
    \u0275\u0275elementStart(2, "span", 107)(3, "mat-icon");
    \u0275\u0275text(4, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 108);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 109)(8, "small");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "strong");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 110);
    \u0275\u0275listener("click", function PublicShopComponent_Conditional_2_Conditional_31_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goToCart());
    });
    \u0275\u0275text(13, " Commander ");
    \u0275\u0275elementStart(14, "mat-icon");
    \u0275\u0275text(15, "arrow_forward");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.cartCount());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r0.cartCount(), " article", ctx_r0.cartCount() > 1 ? "s" : "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatPrice(ctx_r0.cartTotal()));
  }
}
function PublicShopComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 31)(2, "app-shop-sidebar", 32);
    \u0275\u0275listener("categorySelected", function PublicShopComponent_Conditional_2_Template_app_shop_sidebar_categorySelected_2_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectCategory($event));
    })("contact", function PublicShopComponent_Conditional_2_Template_app_shop_sidebar_contact_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.contactViaWhatsApp());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 11)(4, "app-shop-header", 33);
    \u0275\u0275listener("searchChange", function PublicShopComponent_Conditional_2_Template_app_shop_header_searchChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSearch($event));
    })("sidebarToggled", function PublicShopComponent_Conditional_2_Template_app_shop_header_sidebarToggled_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleSidebar());
    })("cartOpened", function PublicShopComponent_Conditional_2_Template_app_shop_header_cartOpened_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.goToCart());
    })("contact", function PublicShopComponent_Conditional_2_Template_app_shop_header_contact_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.contactViaWhatsApp());
    })("shared", function PublicShopComponent_Conditional_2_Template_app_shop_header_shared_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.shareShop());
    })("back", function PublicShopComponent_Conditional_2_Template_app_shop_header_back_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.backToShops());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 15)(6, "app-shop-hero", 34);
    \u0275\u0275listener("discover", function PublicShopComponent_Conditional_2_Template_app_shop_hero_discover_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.scrollToProducts());
    })("productOpened", function PublicShopComponent_Conditional_2_Template_app_shop_hero_productOpened_6_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openProductDetail($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, PublicShopComponent_Conditional_2_Conditional_7_Template, 14, 3, "section", 35);
    \u0275\u0275elementStart(8, "section", 36, 1)(10, "div", 37)(11, "h2", 38);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 39);
    \u0275\u0275conditionalCreate(14, PublicShopComponent_Conditional_2_Conditional_14_Template, 1, 2)(15, PublicShopComponent_Conditional_2_Conditional_15_Template, 1, 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "app-category-nav", 40);
    \u0275\u0275listener("sortChange", function PublicShopComponent_Conditional_2_Template_app_category_nav_sortChange_16_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.sort.set($event));
    })("categorySelected", function PublicShopComponent_Conditional_2_Template_app_category_nav_categorySelected_16_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectCategory($event));
    })("filtersOpened", function PublicShopComponent_Conditional_2_Template_app_category_nav_filtersOpened_16_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openFilters());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, PublicShopComponent_Conditional_2_Conditional_17_Template, 6, 3, "div", 41);
    \u0275\u0275elementStart(18, "div", 42);
    \u0275\u0275conditionalCreate(19, PublicShopComponent_Conditional_2_Conditional_19_Template, 1, 0, "div", 43);
    \u0275\u0275elementStart(20, "div", 44)(21, "app-shop-filters", 45);
    \u0275\u0275listener("categorySelected", function PublicShopComponent_Conditional_2_Template_app_shop_filters_categorySelected_21_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectCategory($event));
    })("priceChange", function PublicShopComponent_Conditional_2_Template_app_shop_filters_priceChange_21_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setPriceFilter($event));
    })("resetAll", function PublicShopComponent_Conditional_2_Template_app_shop_filters_resetAll_21_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.resetFilters());
    })("closed", function PublicShopComponent_Conditional_2_Template_app_shop_filters_closed_21_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeFilters());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 46);
    \u0275\u0275conditionalCreate(23, PublicShopComponent_Conditional_2_Conditional_23_Template, 9, 1, "div", 47)(24, PublicShopComponent_Conditional_2_Conditional_24_Template, 9, 2, "div", 47)(25, PublicShopComponent_Conditional_2_Conditional_25_Template, 3, 0, "div", 19);
    \u0275\u0275conditionalCreate(26, PublicShopComponent_Conditional_2_Conditional_26_Template, 5, 0, "div", 48);
    \u0275\u0275elementEnd()()()()()();
    \u0275\u0275elementStart(27, "p", 49);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(29, PublicShopComponent_Conditional_2_Conditional_29_Template, 27, 10);
    \u0275\u0275elementStart(30, "app-product-detail-modal", 50);
    \u0275\u0275listener("share", function PublicShopComponent_Conditional_2_Template_app_product_detail_modal_share_30_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.shareProduct($event));
    })("orderNow", function PublicShopComponent_Conditional_2_Template_app_product_detail_modal_orderNow_30_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.orderProductNow($event));
    })("closed", function PublicShopComponent_Conditional_2_Template_app_product_detail_modal_closed_30_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeProductDetail());
    })("productSelected", function PublicShopComponent_Conditional_2_Template_app_product_detail_modal_productSelected_30_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openRelatedProduct($event));
    })("viewCategory", function PublicShopComponent_Conditional_2_Template_app_product_detail_modal_viewCategory_30_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.viewCategoryFromModal($event));
    })("cartClicked", function PublicShopComponent_Conditional_2_Template_app_product_detail_modal_cartClicked_30_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.closeProductDetail();
      return \u0275\u0275resetView(ctx_r0.goToCart());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(31, PublicShopComponent_Conditional_2_Conditional_31_Template, 16, 4, "div", 51);
  }
  if (rf & 2) {
    let tmp_45_0;
    const shop_r28 = ctx;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("vs--collapsed", ctx_r0.sidebarCollapsed());
    \u0275\u0275advance();
    \u0275\u0275attribute("inert", ctx_r0.sidebarCollapsed() ? "" : null);
    \u0275\u0275advance();
    \u0275\u0275property("company", shop_r28)("categories", ctx_r0.categories())("activeCategoryId", ctx_r0.activeCategoryId())("totalCount", ctx_r0.productTotal())("categoryCounts", ctx_r0.categoryCounts())("hasWhatsapp", ctx_r0.hasWhatsapp());
    \u0275\u0275advance(2);
    \u0275\u0275property("company", shop_r28)("search", ctx_r0.searchQuery())("cartCount", ctx_r0.cartCount())("hasWhatsapp", ctx_r0.hasWhatsapp())("showBack", ctx_r0.cameFromDiscover())("sidebarCollapsed", ctx_r0.sidebarCollapsed());
    \u0275\u0275advance(2);
    \u0275\u0275property("company", shop_r28)("productCount", ctx_r0.productTotal())("products", ctx_r0.heroProducts())("hasWhatsapp", ctx_r0.hasWhatsapp());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.announcements().length > 0 ? 7 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.activeCategory()?.name ?? "Nos produits", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hasActiveFilters() ? 14 : ctx_r0.productTotal() !== null ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("categories", ctx_r0.categories())("activeCategoryId", ctx_r0.activeCategoryId())("sort", ctx_r0.sort())("activeFilterCount", ctx_r0.priceFilter() ? 1 : 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.hasActiveFilters() ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.filtersOpen() ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("open", ctx_r0.filtersOpen());
    \u0275\u0275attribute("role", ctx_r0.filtersOpen() ? "dialog" : null)("aria-modal", ctx_r0.filtersOpen() ? "true" : null);
    \u0275\u0275advance();
    \u0275\u0275property("categories", ctx_r0.categories())("activeCategoryId", ctx_r0.activeCategoryId())("categoryCounts", ctx_r0.categoryCounts())("totalCount", ctx_r0.productTotal())("priceRanges", ctx_r0.priceRanges())("price", ctx_r0.priceFilter())("resultCount", ctx_r0.filteredProducts().length)("hasActiveFilters", ctx_r0.hasActiveFilters());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.hasNoProducts() ? 23 : ctx_r0.filteredProducts().length === 0 && !ctx_r0.loadingMoreProducts() && !ctx_r0.productHasMore() ? 24 : 25);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.loadMoreError() && ctx_r0.productHasMore() ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.liveMessage());
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_45_0 = ctx_r0.selectedAnn()) ? 29 : -1, tmp_45_0);
    \u0275\u0275advance();
    \u0275\u0275property("product", ctx_r0.selectedDetailProduct())("category", ctx_r0.getCategoryFor(ctx_r0.selectedDetailProduct()))("coverColor", ctx_r0.accent())("buyerActions", true)("relatedProducts", ctx_r0.selectedDetailRelatedProducts());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.cartCount() > 0 ? 31 : -1);
  }
}
function PublicShopComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "span", 111)(2, "span", 111)(3, "span", 111);
    \u0275\u0275elementEnd();
  }
}
registerLocaleData(fr_default);
var FILTERS_COLUMN_QUERY = "(min-width: 1280px)";
var SIDEBAR_PREF_KEY = "vs_sidebar_collapsed";
function readSidebarPref() {
  try {
    return localStorage.getItem(SIDEBAR_PREF_KEY) === "1";
  } catch (e) {
    return false;
  }
}
var PublicShopComponent = class _PublicShopComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.shopService = inject(PublicShopService);
    this.cartService = inject(CartService);
    this.cartDrawer = inject(CartDrawerService);
    this.snackBar = inject(MatSnackBar);
    this.http = inject(HttpClient);
    this.visitorService = inject(VisitorService);
    this.seo = inject(SeoService);
    this.ANNONCE_TYPE_CONFIG = ANNONCE_TYPE_CONFIG;
    this.skeletonCats = Array(5).fill(0);
    this.skeletonProducts = Array(8).fill(0);
    this.loading = signal(
      true,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      null,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.shopData = signal(
      null,
      ...ngDevMode ? [{ debugName: "shopData" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allProducts = signal(
      [],
      ...ngDevMode ? [{ debugName: "allProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productHasMore = signal(
      false,
      ...ngDevMode ? [{ debugName: "productHasMore" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productTotal = signal(
      null,
      ...ngDevMode ? [{ debugName: "productTotal" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadingMoreProducts = signal(
      false,
      ...ngDevMode ? [{ debugName: "loadingMoreProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadMoreFailed = signal(
      false,
      ...ngDevMode ? [{ debugName: "loadMoreFailed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedAnn = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedAnn" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.annCarouselIndex = signal(
      0,
      ...ngDevMode ? [{ debugName: "annCarouselIndex" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedDetailProduct = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedDetailProduct" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sort = signal(
      "recent",
      ...ngDevMode ? [{ debugName: "sort" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.priceFilter = signal(
      null,
      ...ngDevMode ? [{ debugName: "priceFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filtersOpen = signal(
      false,
      ...ngDevMode ? [{ debugName: "filtersOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sidebarCollapsed = signal(
      readSidebarPref(),
      ...ngDevMode ? [{ debugName: "sidebarCollapsed" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cameFromDiscover = signal(
      false,
      ...ngDevMode ? [{ debugName: "cameFromDiscover" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.liveMessage = signal(
      "",
      ...ngDevMode ? [{ debugName: "liveMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentProductPage = 1;
    this.shopSlug = "";
    this.observer = null;
    this.onFiltersMediaChange = (e) => {
      if (e.matches)
        this.filtersOpen.set(false);
    };
    this.accent = computed(
      () => this.company()?.coverColor || DEFAULT_SHOP_ACCENT,
      ...ngDevMode ? [{ debugName: "accent" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.onAccent = computed(
      () => readableTextOn(this.accent()),
      ...ngDevMode ? [{ debugName: "onAccent" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.accentText = computed(
      () => this.onAccent() === "#ffffff" ? this.accent() : `color-mix(in srgb, ${this.accent()} 45%, #000)`,
      ...ngDevMode ? [{ debugName: "accentText" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedDetailRelatedProducts = computed(
      () => {
        const p = this.selectedDetailProduct();
        if (!p)
          return [];
        return this.allProducts().filter((r) => r.categoryId === p.categoryId && r.id !== p.id).slice(0, 4);
      },
      ...ngDevMode ? [{ debugName: "selectedDetailRelatedProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartItems = toSignal(this.cartService.items$, { initialValue: [] });
    this.cartQuantities = computed(
      () => new Map(this.cartItems().map((i) => [i.product.id, i.quantity])),
      ...ngDevMode ? [{ debugName: "cartQuantities" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartCount = computed(
      () => this.cartItems().length,
      ...ngDevMode ? [{ debugName: "cartCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartTotal = computed(
      () => this.cartItems().reduce((s, i) => s + i.product.price * i.quantity, 0),
      ...ngDevMode ? [{ debugName: "cartTotal" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.company = computed(
      () => this.shopData()?.company ?? null,
      ...ngDevMode ? [{ debugName: "company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categories = computed(
      () => this.shopData()?.categories ?? [],
      ...ngDevMode ? [{ debugName: "categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryNames = computed(
      () => new Map(this.categories().map((c) => [c.id, c.name])),
      ...ngDevMode ? [{ debugName: "categoryNames" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasWhatsapp = computed(
      () => whatsappUrl(this.company()) !== null,
      ...ngDevMode ? [{ debugName: "hasWhatsapp" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategoryId = computed(
      () => this.cartService.selectedCategoryId(),
      ...ngDevMode ? [{ debugName: "activeCategoryId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategory = computed(
      () => this.categories().find((c) => c.id === this.activeCategoryId()) ?? null,
      ...ngDevMode ? [{ debugName: "activeCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.announcements = computed(
      () => {
        const today = /* @__PURE__ */ new Date();
        today.setHours(0, 0, 0, 0);
        const list = (this.shopData()?.announcements ?? []).filter((a) => {
          if (!a.active)
            return false;
          const debut = new Date(a.dateDebut);
          debut.setHours(0, 0, 0, 0);
          if (debut > today)
            return false;
          if (a.dateFin) {
            const fin = new Date(a.dateFin);
            fin.setHours(23, 59, 59, 999);
            if (fin < today)
              return false;
          }
          return true;
        });
        return list.sort((a, b) => (b.epinglee ? 1 : 0) - (a.epinglee ? 1 : 0));
      },
      ...ngDevMode ? [{ debugName: "announcements" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.query = computed(
      () => ({
        categoryId: this.activeCategoryId(),
        search: this.searchQuery(),
        price: this.priceFilter()
      }),
      ...ngDevMode ? [{ debugName: "query" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredProducts = computed(
      () => sortProducts(filterProducts(this.allProducts(), this.query()), this.sort()),
      ...ngDevMode ? [{ debugName: "filteredProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasActiveFilters = computed(
      () => !!this.activeCategoryId() || !!this.priceFilter() || !!this.searchQuery().trim(),
      ...ngDevMode ? [{ debugName: "hasActiveFilters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryCounts = computed(
      () => {
        if (this.productHasMore())
          return null;
        const counts = /* @__PURE__ */ new Map();
        for (const p of this.allProducts())
          counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
        return counts;
      },
      ...ngDevMode ? [{ debugName: "categoryCounts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.priceRanges = computed(
      () => {
        const scope = filterProducts(this.allProducts(), __spreadProps(__spreadValues({}, this.query()), { price: null }));
        return buildPriceRanges(scope.map((p) => p.price));
      },
      ...ngDevMode ? [{ debugName: "priceRanges" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.priceFilterLabel = computed(
      () => {
        const f = this.priceFilter();
        return f ? describePriceFilter(f) : "";
      },
      ...ngDevMode ? [{ debugName: "priceFilterLabel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.heroProducts = computed(
      () => {
        const withImage = sortProducts(this.allProducts().filter((p) => isImageUrl(p.image)), "recent");
        const available = withImage.filter((p) => p.inStock !== false);
        return (available.length ? available : withImage).slice(0, 5);
      },
      ...ngDevMode ? [{ debugName: "heroProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasNoProducts = computed(
      () => this.allProducts().length === 0 && !this.productHasMore(),
      ...ngDevMode ? [{ debugName: "hasNoProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.paramMapSub = null;
    this.loadMoreError = this.loadMoreFailed.asReadonly();
    this.selectedAnnSegments = computed(
      () => splitLinks(this.selectedAnn()?.message),
      ...ngDevMode ? [{ debugName: "selectedAnnSegments" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      const productId = this.cartService.openProductRequest();
      if (!productId)
        return;
      const product = this.allProducts().find((p) => p.id === productId);
      if (product)
        this.selectedDetailProduct.set(product);
      this.cartService.clearOpenProductRequest();
    });
    effect(() => {
      if (this.hasActiveFilters() && this.productHasMore() && !this.loadingMoreProducts() && !this.loading() && !this.loadMoreFailed()) {
        untracked(() => this.loadMoreProducts());
      }
    });
    effect(() => {
      document.body.style.overflow = this.filtersOpen() || this.selectedAnn() ? "hidden" : "";
    });
  }
  onEscape() {
    if (this.selectedAnn())
      this.closeAnn();
    else if (this.filtersOpen())
      this.filtersOpen.set(false);
  }
  openAnn(ann) {
    this.selectedAnn.set(ann);
  }
  closeAnn() {
    this.selectedAnn.set(null);
  }
  annDateLabel(ann) {
    if (!ann.dateFin)
      return "Permanent";
    const sameYear = ann.dateDebut.getFullYear() === ann.dateFin.getFullYear();
    const startFmt = new Intl.DateTimeFormat("fr-FR", __spreadValues({
      day: "numeric",
      month: "long"
    }, sameYear ? {} : { year: "numeric" }));
    const endFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    const startStr = startFmt.format(ann.dateDebut);
    const endStr = endFmt.format(ann.dateFin);
    return startStr === endStr ? endStr : `${startStr} - ${endStr}`;
  }
  annCardStep() {
    const track = this.annTrackRef?.nativeElement;
    const card = track?.querySelector(".ann-card");
    return card ? card.offsetWidth + 12 : 260;
  }
  scrollAnnBy(dir) {
    this.annTrackRef?.nativeElement.scrollBy({ left: dir * this.annCardStep(), behavior: "smooth" });
  }
  onAnnScroll() {
    const track = this.annTrackRef?.nativeElement;
    if (!track)
      return;
    this.annCarouselIndex.set(Math.round(track.scrollLeft / this.annCardStep()));
  }
  goToAnn(i) {
    this.annTrackRef?.nativeElement.scrollTo({ left: i * this.annCardStep(), behavior: "smooth" });
  }
  openProductDetail(product) {
    this.selectedDetailProduct.set(product);
    this.setProductInUrl(product.id);
  }
  /** Ouvre un produit recommandé dans le même popup. */
  openRelatedProduct(product) {
    this.selectedDetailProduct.set(product);
    this.setProductInUrl(product.id);
  }
  /** « Voir plus » depuis le popup : filtre la boutique sur la catégorie et ferme la fiche. */
  viewCategoryFromModal(categoryId) {
    this.closeProductDetail();
    this.selectCategory(categoryId);
  }
  closeProductDetail() {
    this.selectedDetailProduct.set(null);
    this.setProductInUrl(null);
  }
  /**
   * Reflète le produit ouvert dans l'URL (`?p=`) : l'adresse copiée depuis le
   * navigateur pointe alors sur ce produit, comme le lien de partage.
   */
  setProductInUrl(productId) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { p: productId },
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  /** Lien partagé `/shop/:slug?p=:id` : ouvre la fiche, en la chargeant si elle n'est pas dans la 1re page. */
  openSharedProduct(slug) {
    const productId = this.route.snapshot.queryParamMap.get("p");
    if (!productId)
      return;
    const loaded = this.allProducts().find((p) => p.id === productId);
    if (loaded) {
      this.selectedDetailProduct.set(loaded);
      return;
    }
    this.shopService.getProduct(slug, productId).subscribe({
      next: (product) => this.selectedDetailProduct.set(product),
      error: () => this.setProductInUrl(null)
      // produit supprimé : on reste sur la boutique
    });
  }
  shareProduct(product) {
    const slug = this.company()?.slug;
    if (!slug)
      return;
    shareLink(product.name, `${product.name} \u2014 ${this.formatPrice(product.price)}`, productShareUrl(slug, product.id));
  }
  /** « Commander » depuis la fiche : ajoute le produit s'il n'est pas déjà au panier, puis ouvre la commande. */
  orderProductNow(product) {
    if (!product.inStock)
      return;
    if (this.cartService.getItemQuantity(product.id) === 0)
      this.cartService.addProduct(product);
    this.closeProductDetail();
    this.goToCart();
  }
  getCategoryFor(product) {
    if (!product)
      return void 0;
    return this.categories().find((c) => c.id === product.categoryId);
  }
  formatDate(date) {
    return new Date(date).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
  }
  onSearch(value) {
    this.searchQuery.set(value);
  }
  clearSearch() {
    this.searchQuery.set("");
  }
  setPriceFilter(filter) {
    this.priceFilter.set(filter);
  }
  resetFilters() {
    this.cartService.selectCategory(null);
    this.priceFilter.set(null);
    this.searchQuery.set("");
  }
  toggleSidebar() {
    const collapsed = !this.sidebarCollapsed();
    this.sidebarCollapsed.set(collapsed);
    try {
      localStorage.setItem(SIDEBAR_PREF_KEY, collapsed ? "1" : "0");
    } catch (e) {
    }
  }
  openFilters() {
    this.filtersOpen.set(true);
  }
  closeFilters() {
    this.filtersOpen.set(false);
  }
  scrollToProducts() {
    this.productsAnchor?.nativeElement.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  ngOnInit() {
    this.cartService.selectCategory(null);
    this.paramMapSub = this.route.paramMap.subscribe((params) => {
      const slug = params.get("slug") ?? "";
      const source = this.route.snapshot.queryParamMap.get("source") ?? void 0;
      const shopChanged = !!this.shopSlug && slug !== this.shopSlug;
      this.shopSlug = slug;
      this.source = source;
      this.cameFromDiscover.set(source === "discover");
      if (this.cartService.company()?.slug !== slug) {
        this.cartService.clearShopContext(slug);
      }
      if (shopChanged) {
        this.shopData.set(null);
        this.allProducts.set([]);
        this.productHasMore.set(false);
        this.productTotal.set(null);
        this.currentProductPage = 1;
        this.selectedAnn.set(null);
        this.annCarouselIndex.set(0);
        this.selectedDetailProduct.set(null);
        this.searchQuery.set("");
        this.priceFilter.set(null);
        this.sort.set("recent");
        this.cartService.selectCategory(null);
        this.error.set(null);
      }
      this.loading.set(true);
      this.loadShop(slug, source);
    });
    if (typeof window.matchMedia === "function") {
      this.filtersMedia = window.matchMedia(FILTERS_COLUMN_QUERY);
      this.filtersMedia.addEventListener?.("change", this.onFiltersMediaChange);
    }
  }
  /** Nouvel essai après une erreur de chargement. */
  retry() {
    this.error.set(null);
    this.loading.set(true);
    this.loadShop(this.shopSlug, this.source);
  }
  loadShop(slug, source) {
    this.shopService.getShop(slug).subscribe({
      next: (data) => {
        this.shopData.set(data);
        this.allProducts.set(data.products);
        this.productHasMore.set(data.productHasMore ?? false);
        this.productTotal.set(typeof data.productTotal === "number" ? data.productTotal : null);
        this.loadMoreFailed.set(false);
        this.currentProductPage = 1;
        this.cartService.setCompany({
          name: data.company.name,
          phone: data.company.phone,
          fullPhone: data.company.fullPhone,
          countryCode: data.company.countryCode,
          slug: data.company.slug,
          coverColor: data.company.coverColor,
          description: data.company.description,
          address: data.company.address,
          logo: data.company.logo
        });
        this.cartService.setCategories(data.categories);
        this.cartService.setPreviewProducts(data.products.filter((p) => this.isUrl(p.image)).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6).map((p) => ({ id: p.id, image: p.image, name: p.name })));
        this.loading.set(false);
        this.trackVisit(data.company.id, source);
        this.updateOgTags(data);
        this.openSharedProduct(slug);
      },
      error: () => {
        this.error.set("Boutique introuvable ou erreur de chargement.");
        this.loading.set(false);
      }
    });
  }
  ngAfterViewInit() {
    if (typeof IntersectionObserver === "undefined")
      return;
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && this.productHasMore() && !this.loadingMoreProducts() && !this.loading()) {
        this.loadMoreProducts();
      }
    }, { rootMargin: "400px" });
    this.observer.observe(this.sentinelRef.nativeElement);
  }
  ngOnDestroy() {
    this.observer?.disconnect();
    this.paramMapSub?.unsubscribe();
    this.filtersMedia?.removeEventListener?.("change", this.onFiltersMediaChange);
    document.body.style.overflow = "";
    this.resetOgTags();
  }
  loadMoreProducts() {
    if (!this.productHasMore() || this.loadingMoreProducts())
      return;
    this.loadingMoreProducts.set(true);
    const nextPage = this.currentProductPage + 1;
    const slug = this.shopSlug;
    this.shopService.getShop(slug, nextPage).subscribe({
      next: (data) => {
        if (slug !== this.shopSlug)
          return;
        this.allProducts.update((list) => {
          const known = new Set(list.map((p) => p.id));
          return [...list, ...data.products.filter((p) => !known.has(p.id))];
        });
        this.productHasMore.set(data.productHasMore ?? false);
        this.currentProductPage = nextPage;
        this.loadingMoreProducts.set(false);
      },
      error: () => {
        this.loadingMoreProducts.set(false);
        this.loadMoreFailed.set(true);
      }
    });
  }
  /** Nouvel essai du chargement de la suite du catalogue. */
  retryLoadMore() {
    this.loadMoreFailed.set(false);
    this.loadMoreProducts();
  }
  trackVisit(shopId, source) {
    if (!shopId)
      return;
    const visitorId = this.visitorService.getVisitorId();
    this.http.post(`${environment.apiUrl}/shops/visit`, { shopId, visitorId, source }).subscribe({});
  }
  updateOgTags(data) {
    const base = "https://www.jecreemaboutique.com";
    const slug = data.company.slug;
    const name = data.company.name?.trim() || "Boutique";
    const desc = data.company.description?.trim() || `D\xE9couvrez les produits de ${name} sur JeCr\xE9eMaBoutique. Consultez son catalogue et contactez facilement le commer\xE7ant.`;
    const url = `${base}/shop/${slug}`;
    const image = this.resolveOgImage(data, base);
    const title = `${name} | JeCr\xE9eMaBoutique`;
    this.seo.setTitle(title);
    this.seo.setDescription(desc);
    this.seo.setCanonical(url);
    this.seo.setSocial({ title, description: desc, url, image });
  }
  resolveOgImage(data, base) {
    const fallback = `${base}/assets/icons/web-app-manifest-512x512.png`;
    const firstWithImg = data.products.find((p) => p.image?.startsWith("http"));
    if (firstWithImg)
      return firstWithImg.image;
    if (data.company.logo?.startsWith("http"))
      return data.company.logo;
    return fallback;
  }
  resetOgTags() {
    this.seo.reset();
  }
  selectCategory(id) {
    this.cartService.selectCategory(id);
    const anchor = this.productsAnchor?.nativeElement;
    if (anchor && anchor.getBoundingClientRect().top < 0)
      this.scrollToProducts();
  }
  addToCart(product) {
    if (product.inStock === false)
      return;
    this.cartService.addProduct(product);
    this.liveMessage.set(`${product.name} ajout\xE9 au panier`);
  }
  setQuantity(product, quantity) {
    this.cartService.updateQuantity(product.id, quantity);
    this.liveMessage.set(quantity > 0 ? `${product.name} : quantit\xE9 ${quantity}` : `${product.name} retir\xE9 du panier`);
  }
  goToCart() {
    if (window.innerWidth > 768) {
      this.cartDrawer.open();
    } else {
      this.router.navigate(["/cart"]);
    }
  }
  backToShops() {
    this.router.navigate(["/shops"]);
  }
  contactViaWhatsApp() {
    const url = whatsappUrl(this.company());
    if (url)
      window.open(url, "_blank");
  }
  formatPrice(price) {
    return formatPrice(price);
  }
  getShareUrl(slug) {
    return shopShareUrl(slug);
  }
  shareShop() {
    const slug = this.company()?.slug;
    if (!slug)
      return;
    const url = this.getShareUrl(slug);
    if (navigator.share) {
      navigator.share({ title: this.company()?.name ?? "", url }).catch(() => {
      });
    } else {
      navigator.clipboard?.writeText(url);
      this.snackBar.open("\u{1F517} Lien copi\xE9 !", "", { duration: 2e3 });
    }
  }
  isUrl(value) {
    return isImageUrl(value);
  }
  static {
    this.\u0275fac = function PublicShopComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PublicShopComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PublicShopComponent, selectors: [["app-public-shop"]], viewQuery: function PublicShopComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 5)(_c1, 5)(_c2, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sentinelRef = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.annTrackRef = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.productsAnchor = _t.first);
      }
    }, hostVars: 8, hostBindings: function PublicShopComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function PublicShopComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, \u0275\u0275resolveDocument);
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%shop-accent", ctx.accent())("--%NS%shop-on-accent", ctx.onAccent())("--%NS%shop-accent-text", ctx.accentText())("--%NS%cover-color", ctx.accent());
      }
    }, decls: 6, vars: 4, consts: [["productSentinel", ""], ["productsAnchor", ""], ["annTrack", ""], ["aria-busy", "true", "aria-label", "Chargement de la boutique", 1, "vs", "vs--loading"], ["role", "alert", 1, "state", "state--page"], [1, "product-sentinel"], ["aria-label", "Chargement de produits suppl\xE9mentaires", 1, "loading-more-products"], [1, "vs-side"], [1, "skel-side"], [1, "skel", "skel-side-card"], [1, "skel", "skel-side-item"], [1, "vs-main"], [1, "skel-header"], [1, "skel", "skel-search"], [1, "skel", "skel-btn"], [1, "vs-content"], [1, "skel", "skel-hero"], [1, "skel-chips"], [1, "skel", "skel-chip"], [1, "vs-grid"], [1, "skel-card"], [1, "skel", "skel-card-img"], [1, "skel-card-body"], [1, "skel", "skel-line"], [1, "skel", "skel-line", "skel-line--short"], [1, "skel", "skel-line", "skel-line--btn"], [1, "state-icon"], [1, "state-actions"], ["type", "button", 1, "state-btn", 3, "click"], ["type", "button", 1, "state-btn", "state-btn--ghost", 3, "click"], [1, "vs"], ["id", "vs-sidebar", 1, "vs-side"], [3, "categorySelected", "contact", "company", "categories", "activeCategoryId", "totalCount", "categoryCounts", "hasWhatsapp"], [1, "vs-header", 3, "searchChange", "sidebarToggled", "cartOpened", "contact", "shared", "back", "company", "search", "cartCount", "hasWhatsapp", "showBack", "sidebarCollapsed"], [3, "discover", "productOpened", "company", "productCount", "products", "hasWhatsapp"], ["id", "announcements", "aria-labelledby", "ann-title", 1, "announcements-section"], ["id", "produits", "aria-labelledby", "products-title", 1, "vs-products"], [1, "vs-products-head"], ["id", "products-title", 1, "vs-products-title"], [1, "vs-products-count"], [3, "sortChange", "categorySelected", "filtersOpened", "categories", "activeCategoryId", "sort", "activeFilterCount"], ["aria-label", "Filtres actifs", 1, "vs-active"], [1, "vs-catalog"], ["aria-hidden", "true", 1, "vs-filters-backdrop"], ["aria-labelledby", "sf-title", 1, "vs-filters"], [3, "categorySelected", "priceChange", "resetAll", "closed", "categories", "activeCategoryId", "categoryCounts", "totalCount", "priceRanges", "price", "resultCount", "hasActiveFilters"], [1, "vs-results"], [1, "state"], ["role", "alert", 1, "vs-load-error"], ["aria-live", "polite", 1, "sr-only"], [3, "share", "orderNow", "closed", "productSelected", "viewCategory", "cartClicked", "product", "category", "coverColor", "buyerActions", "relatedProducts"], [1, "cart-bar"], [1, "ann-header"], ["id", "ann-title", 1, "ann-section-title"], [1, "ann-carousel"], ["aria-label", "Pr\xE9c\xE9dent", 1, "ann-nav", "prev"], [1, "ann-track", 3, "scroll"], ["role", "button", "tabindex", "0", "matRipple", "", 1, "ann-card"], ["aria-label", "Suivant", 1, "ann-nav", "next"], [1, "ann-dots"], ["aria-label", "Pr\xE9c\xE9dent", 1, "ann-nav", "prev", 3, "click"], ["role", "button", "tabindex", "0", "matRipple", "", 1, "ann-card", 3, "click", "keydown.enter"], [1, "ann-pin"], [1, "ann-card-content"], [1, "ann-badge"], [1, "ann-card-title"], [1, "ann-card-message"], [1, "ann-card-cta"], [1, "ann-card-date"], [1, "ann-card-visual"], ["alt", "", 3, "src"], [1, "ann-visual-fallback", 3, "color"], [1, "ann-visual-fallback"], ["aria-label", "Suivant", 1, "ann-nav", "next", 3, "click"], ["aria-label", "Aller \xE0 l'annonce", 1, "ann-dot", 3, "active"], ["aria-label", "Aller \xE0 l'annonce", 1, "ann-dot", 3, "click"], ["type", "button", 1, "vs-active-chip"], ["type", "button", "aria-label", "Effacer la recherche", 1, "vs-active-chip"], ["type", "button", 1, "vs-active-clear", 3, "click"], ["type", "button", 1, "vs-active-chip", 3, "click"], ["type", "button", "aria-label", "Effacer la recherche", 1, "vs-active-chip", 3, "click"], ["aria-hidden", "true", 1, "vs-filters-backdrop", 3, "click"], ["type", "button", 1, "state-btn", "state-btn--wa", 3, "click"], [3, "product", "quantity", "categoryName", "eager"], [3, "opened", "added", "quantityChange", "shared", "product", "quantity", "categoryName", "eager"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "am-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "am-title", 1, "am"], ["type", "button", "aria-label", "Fermer l'annonce", 1, "am-close", 3, "click"], [1, "am-media"], [1, "am-body"], [1, "am-scroll"], [1, "am-meta"], [1, "am-type"], ["aria-hidden", "true"], [1, "am-pin"], ["id", "am-title", 1, "am-title"], ["aria-hidden", "true", 1, "am-emoji"], [1, "am-message"], [1, "am-foot-meta"], [1, "am-date"], [1, "am-footer"], ["alt", "", "aria-hidden", "true", 1, "am-media-bg", 3, "src"], [1, "am-media-img", 3, "src", "alt"], ["target", "_blank", "rel", "noopener noreferrer", 1, "ann-link", 3, "href"], ["type", "button", 1, "am-wa", 3, "click"], ["type", "button", 1, "cart-bar-summary", 3, "click"], [1, "cart-bar-icon"], [1, "cart-bar-badge"], [1, "cart-bar-text"], ["type", "button", 1, "cart-bar-order", 3, "click"], [1, "lmp-dot"]], template: function PublicShopComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, PublicShopComponent_Conditional_0_Template, 18, 0, "div", 3);
        \u0275\u0275conditionalCreate(1, PublicShopComponent_Conditional_1_Template, 15, 1, "div", 4);
        \u0275\u0275conditionalCreate(2, PublicShopComponent_Conditional_2_Template, 32, 50);
        \u0275\u0275elementStart(3, "div", 5, 0);
        \u0275\u0275conditionalCreate(5, PublicShopComponent_Conditional_5_Template, 4, 0, "div", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_3_0;
        \u0275\u0275conditional(ctx.loading() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_3_0 = !ctx.loading() && !ctx.error() && ctx.company()) ? 2 : -1, tmp_3_0);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loadingMoreProducts() ? 5 : -1);
      }
    }, dependencies: [
      MatIconModule,
      MatIcon,
      MatButtonModule,
      MatSnackBarModule,
      MatRippleModule,
      MatRipple,
      ProductDetailModalComponent,
      ShopSidebarComponent,
      ShopHeaderComponent,
      ShopHeroComponent,
      CategoryNavComponent,
      ShopFiltersComponent,
      ProductCardComponent,
      WaIconComponent
    ], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  --%NS%shop-accent-soft: color-mix(in srgb, var(--%NS%shop-accent, #008060) 10%, #fff);\n  --%NS%shop-line: #e4ebe8;\n  --%NS%shop-surface: #f3f6f5;\n  --%NS%vs-side-w: 280px;\n  --%NS%vs-header-h: 72px;\n  --%NS%vs-top: var(--%NS%ticker-h, 0px);\n  display: block;\n  min-height: 100vh;\n  padding-top: var(--%NS%vs-top);\n  background: #f6f8f7;\n  font-family: var(--%NS%font-body);\n  color: #1c2b2a;\n}\n.sr-only[_ngcontent-%COMP%] {\n  position: absolute !important;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  border: 0;\n}\n.vs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: var(--%NS%vs-side-w) minmax(0, 1fr);\n  min-height: calc(100vh - var(--%NS%vs-top));\n  transition: grid-template-columns 0.28s cubic-bezier(0.32, 0.72, 0.24, 1);\n}\n.vs--collapsed[_ngcontent-%COMP%] {\n  grid-template-columns: 0 minmax(0, 1fr);\n}\n.vs--collapsed[_ngcontent-%COMP%]   .vs-side[_ngcontent-%COMP%] {\n  overflow: hidden;\n  visibility: hidden;\n  transition: visibility 0s linear 0.28s;\n}\n@media (prefers-reduced-motion: reduce) {\n  .vs[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n.vs-side[_ngcontent-%COMP%] {\n  position: sticky;\n  top: var(--%NS%vs-top);\n  height: calc(100vh - var(--%NS%vs-top));\n  height: calc(100dvh - var(--%NS%vs-top));\n  z-index: 40;\n}\n.vs-main[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.vs-header[_ngcontent-%COMP%] {\n  position: sticky;\n  top: var(--%NS%vs-top);\n  z-index: 50;\n}\n.vs-content[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 1480px;\n  margin: 0 auto;\n  padding: 24px clamp(16px, 2.4vw, 32px) 56px;\n  display: flex;\n  flex-direction: column;\n  gap: 28px;\n}\n.vs-products[_ngcontent-%COMP%] {\n  scroll-margin-top: calc(var(--%NS%vs-top) + var(--%NS%vs-header-h) + 12px);\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.vs-products-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.vs-products-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: clamp(20px, 2vw, 24px);\n  font-weight: 900;\n  color: #13221f;\n}\n.vs-products-count[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #7a8a88;\n}\n.vs-active[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.vs-active-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  height: 32px;\n  padding: 0 8px 0 12px;\n  border: none;\n  border-radius: 999px;\n  background: var(--%NS%shop-accent-soft);\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  font-family: var(--%NS%font-body);\n  font-size: 13px;\n  font-weight: 700;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n.vs-active-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n}\n.vs-active-chip[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.97);\n}\n.vs-active-chip[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.vs-active-clear[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 4px;\n  font-family: var(--%NS%font-body);\n  font-size: 13px;\n  font-weight: 700;\n  color: #5d6e6c;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.vs-catalog[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 260px minmax(0, 1fr);\n  gap: 24px;\n  align-items: start;\n}\n.vs-filters[_ngcontent-%COMP%] {\n  position: sticky;\n  top: calc(var(--%NS%vs-top) + var(--%NS%vs-header-h) + 16px);\n  max-height: calc(100vh - var(--%NS%vs-top) - var(--%NS%vs-header-h) - 32px);\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.vs-filters[_ngcontent-%COMP%]   app-shop-filters[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n}\n.vs-filters-backdrop[_ngcontent-%COMP%] {\n  display: none;\n}\n.vs-results[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.vs-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(212px, 1fr));\n  gap: 18px;\n}\n.vs-load-error[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background: #fff4f4;\n  color: #8c2a2a;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.vs-load-error[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: none;\n  border-radius: 8px;\n  padding: 7px 14px;\n  background: #fff;\n  color: #8c2a2a;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\n}\n.state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 56px 24px;\n  border: 1px dashed #d5dedb;\n  border-radius: 20px;\n  background: #fff;\n}\n.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 44ch;\n  font-size: 14px;\n  line-height: 1.55;\n  color: #627371;\n}\n.state--page[_ngcontent-%COMP%] {\n  min-height: calc(100vh - var(--%NS%vs-top));\n  justify-content: center;\n  border: none;\n  border-radius: 0;\n  background: transparent;\n}\n.state-icon[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  margin-bottom: 16px;\n  border-radius: 50%;\n  background: var(--%NS%shop-accent-soft);\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.state-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 34px;\n  width: 34px;\n  height: 34px;\n}\n.state-actions[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 10px;\n}\n.state-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  padding: 0 20px;\n  border: none;\n  border-radius: 10px;\n  background: var(--%NS%shop-accent);\n  color: var(--%NS%shop-on-accent, #fff);\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.state-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.state-btn[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n}\n.state-btn--ghost[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #3a4a48;\n  border: 1px solid var(--%NS%shop-line);\n}\n.state-btn--wa[_ngcontent-%COMP%] {\n  background: #25d366;\n  color: #fff;\n}\n@keyframes _ngcontent-%COMP%_vs-shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.skel[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #edf1f0 25%,\n      #e3e9e7 50%,\n      #edf1f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_vs-shimmer 1.4s infinite linear;\n  border-radius: 10px;\n}\n.skel-side[_ngcontent-%COMP%] {\n  height: 100%;\n  padding: 22px 16px;\n  background: #fff;\n  border-right: 1px solid var(--%NS%shop-line);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.skel-side-card[_ngcontent-%COMP%] {\n  height: 180px;\n  border-radius: 16px;\n  margin-bottom: 12px;\n}\n.skel-side-item[_ngcontent-%COMP%] {\n  height: 40px;\n}\n.skel-header[_ngcontent-%COMP%] {\n  height: var(--%NS%vs-header-h);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 0 clamp(16px, 2.4vw, 32px);\n  background: #fff;\n  border-bottom: 1px solid var(--%NS%shop-line);\n}\n.skel-search[_ngcontent-%COMP%] {\n  flex: 1;\n  max-width: 640px;\n  height: 48px;\n}\n.skel-btn[_ngcontent-%COMP%] {\n  width: 120px;\n  height: 46px;\n  margin-left: auto;\n}\n.skel-hero[_ngcontent-%COMP%] {\n  height: 300px;\n  border-radius: 24px;\n}\n.skel-chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  overflow: hidden;\n}\n.skel-chip[_ngcontent-%COMP%] {\n  flex: 0 0 110px;\n  height: 40px;\n  border-radius: 999px;\n}\n.skel-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid var(--%NS%shop-line);\n  border-radius: 16px;\n  overflow: hidden;\n}\n.skel-card-img[_ngcontent-%COMP%] {\n  aspect-ratio: 1/1;\n  border-radius: 0;\n}\n.skel-card-body[_ngcontent-%COMP%] {\n  padding: 12px 14px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.skel-line[_ngcontent-%COMP%] {\n  height: 13px;\n  width: 80%;\n}\n.skel-line--short[_ngcontent-%COMP%] {\n  width: 50%;\n}\n.skel-line--btn[_ngcontent-%COMP%] {\n  height: 40px;\n  width: 100%;\n  margin-top: 6px;\n}\n.cart-bar[_ngcontent-%COMP%] {\n  display: none;\n}\n.announcements-section[_ngcontent-%COMP%] {\n  padding: 14px 0 6px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.ann-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ann-section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--%NS%text-primary);\n  margin: 0;\n}\n.ann-section-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%primary);\n}\n.ann-carousel[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ann-nav[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 1px solid var(--%NS%border);\n  background: var(--%NS%bg-card);\n  box-shadow: var(--%NS%shadow-sm);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--%NS%text-secondary);\n  transition: var(--%NS%transition);\n  padding: 0;\n}\n.ann-nav[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary);\n  color: var(--%NS%primary);\n}\n@media (max-width: 768px) {\n  .ann-nav[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.ann-track[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  scrollbar-width: none;\n  padding: 2px;\n}\n.ann-track[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.ann-card[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 0 0 280px;\n  scroll-snap-align: start;\n  display: flex;\n  background: var(--%NS%bg-card);\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius-md);\n  box-shadow: var(--%NS%shadow-sm);\n  overflow: hidden;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n  animation: fadeInUp 0.4s ease forwards;\n}\n.ann-card[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--%NS%shadow-md);\n  transform: translateY(-2px);\n}\n@media (min-width: 769px) {\n  .ann-card[_ngcontent-%COMP%] {\n    flex: 0 0 300px;\n  }\n}\n.ann-card[_ngcontent-%COMP%]   .ann-pin[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  font-size: 13px;\n  z-index: 2;\n}\n.ann-card-content[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px;\n}\n.ann-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-family: var(--%NS%font-display);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n  color: #fff;\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.ann-card-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--%NS%text-primary);\n  margin: 2px 0 0;\n  line-height: 1.3;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.ann-card-message[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--%NS%text-secondary);\n  line-height: 1.5;\n  margin: 0;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.ann-card-cta[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  margin-top: 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 12px;\n  font-weight: 700;\n  color: #fff;\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  padding: 6px 14px;\n  border-radius: 20px;\n}\n.ann-card-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-top: auto;\n  padding-top: 8px;\n  font-size: 11px;\n  color: var(--%NS%text-muted);\n}\n.ann-card-date[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 13px !important;\n  width: 13px !important;\n  height: 13px !important;\n}\n.ann-card-visual[_ngcontent-%COMP%] {\n  flex: 0 0 92px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.ann-card-visual[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.ann-card-visual[_ngcontent-%COMP%]   .ann-visual-fallback[_ngcontent-%COMP%] {\n  font-size: 42px !important;\n  width: 42px !important;\n  height: 42px !important;\n  opacity: 0.55;\n}\n.ann-dots[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n  padding-top: 2px;\n}\n.ann-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  border: none;\n  background: var(--%NS%border);\n  padding: 0;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n}\n.ann-dot.active[_ngcontent-%COMP%] {\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  width: 18px;\n  border-radius: 4px;\n}\n.am-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 300;\n  background: rgba(16, 24, 40, 0.5);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n.am[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 301;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-height: 92dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #fff;\n  border-radius: 24px 24px 0 0;\n  box-shadow: 0 -12px 40px rgba(16, 24, 40, 0.22);\n  animation: _ngcontent-%COMP%_am-sheet 0.34s cubic-bezier(0.32, 0.72, 0.24, 1);\n}\n.am-close[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 3;\n  top: 12px;\n  right: 12px;\n  width: 38px;\n  height: 38px;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.92);\n  color: #1c2b2a;\n  box-shadow: 0 4px 12px rgba(16, 24, 40, 0.16);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 0.15s ease, background 0.15s ease;\n}\n.am-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.am-close[_ngcontent-%COMP%]:hover {\n  background: #fff;\n  transform: rotate(90deg);\n}\n.am-close[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%shop-accent);\n  outline-offset: 2px;\n}\n.am-media[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  height: min(40dvh, 320px);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--%NS%shop-accent-soft);\n}\n.am-media-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  filter: blur(26px) saturate(1.2);\n  transform: scale(1.25);\n  opacity: 0.55;\n}\n.am-media-img[_ngcontent-%COMP%] {\n  position: relative;\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n  animation: _ngcontent-%COMP%_am-zoom 0.6s ease;\n}\n.am-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.am-scroll[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 20px 22px 8px;\n  scrollbar-width: thin;\n  scrollbar-color: #d5dedb transparent;\n}\n.am-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n  padding-right: 48px;\n}\n.am-type[_ngcontent-%COMP%], \n.am-pin[_ngcontent-%COMP%], \n.am-date[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 28px;\n  padding: 0 11px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.am-type[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.am-pin[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.am-date[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.am-type[_ngcontent-%COMP%] {\n  background: var(--%NS%shop-accent-soft);\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n}\n.am-pin[_ngcontent-%COMP%] {\n  background: #fff4e5;\n  color: #a24a00;\n}\n.am-date[_ngcontent-%COMP%] {\n  background: #f3f6f5;\n  color: #5d6e6c;\n  font-weight: 700;\n}\n.am-title[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 900;\n  line-height: 1.25;\n  color: #13221f;\n  overflow-wrap: anywhere;\n}\n.am-emoji[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.am-message[_ngcontent-%COMP%] {\n  font-size: 15px;\n  line-height: 1.65;\n  color: #41524f;\n  white-space: pre-line;\n  overflow-wrap: anywhere;\n}\n.am-message[_ngcontent-%COMP%]   .ann-link[_ngcontent-%COMP%] {\n  color: var(--%NS%shop-accent-text, var(--%NS%shop-accent));\n  font-weight: 700;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.am-message[_ngcontent-%COMP%]   .ann-link[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.am-foot-meta[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.am-footer[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 12px 22px calc(16px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid #eef2f1;\n}\n.am-wa[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  border: none;\n  border-radius: 14px;\n  background: #25d366;\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 10px 22px -12px rgba(18, 140, 126, 0.8);\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.am-wa[_ngcontent-%COMP%]   app-wa-icon[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n}\n.am-wa[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n.am-wa[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.am-wa[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #128c7e;\n  outline-offset: 2px;\n}\n@media (min-width: 720px) {\n  .am[_ngcontent-%COMP%] {\n    top: 50%;\n    left: 50%;\n    right: auto;\n    bottom: auto;\n    transform: translate(-50%, -50%);\n    width: min(840px, 92vw);\n    max-height: min(540px, 88dvh);\n    flex-direction: row;\n    border-radius: 24px;\n    box-shadow: 0 30px 80px -20px rgba(16, 24, 40, 0.45);\n    animation: _ngcontent-%COMP%_am-pop 0.26s ease;\n  }\n  .am--no-media[_ngcontent-%COMP%] {\n    width: min(560px, 92vw);\n  }\n  .am-media[_ngcontent-%COMP%] {\n    flex: 0 0 46%;\n    height: auto;\n  }\n  .am-scroll[_ngcontent-%COMP%] {\n    padding: 30px 30px 8px;\n  }\n  .am-title[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n  .am-footer[_ngcontent-%COMP%] {\n    border-top: none;\n    padding: 12px 30px 26px;\n  }\n}\n@keyframes _ngcontent-%COMP%_am-sheet {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_am-pop {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -47%) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_am-zoom {\n  from {\n    transform: scale(1.04);\n    opacity: 0.6;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .am[_ngcontent-%COMP%], \n   .am-media-img[_ngcontent-%COMP%], \n   .am-backdrop[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n.product-sentinel[_ngcontent-%COMP%] {\n  height: 1px;\n  margin: 16px 0;\n}\n.loading-more-products[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 20px 0;\n}\n.lmp-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--%NS%primary, #008060);\n  opacity: 0.3;\n  animation: _ngcontent-%COMP%_lmp-bounce 1.2s ease-in-out infinite;\n}\n.lmp-dot[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0s;\n}\n.lmp-dot[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.lmp-dot[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.4s;\n}\n@keyframes _ngcontent-%COMP%_lmp-bounce {\n  0%, 80%, 100% {\n    transform: scale(0.7);\n    opacity: 0.3;\n  }\n  40% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUpModal {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInScale {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -48%) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@media (max-width: 1279px) {\n  .vs-catalog[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .vs-filters[_ngcontent-%COMP%] {\n    position: fixed;\n    z-index: 320;\n    top: var(--%NS%vs-top);\n    right: 0;\n    bottom: 0;\n    width: min(400px, 92vw);\n    max-height: none;\n    background: #fff;\n    box-shadow: -16px 0 40px -12px rgba(16, 24, 40, 0.3);\n    transform: translateX(105%);\n    visibility: hidden;\n    transition: transform 0.28s cubic-bezier(0.32, 0.72, 0.24, 1), visibility 0s linear 0.28s;\n  }\n  .vs-filters.open[_ngcontent-%COMP%] {\n    transform: none;\n    visibility: visible;\n    transition: transform 0.28s cubic-bezier(0.32, 0.72, 0.24, 1), visibility 0s;\n  }\n  .vs-filters-backdrop[_ngcontent-%COMP%] {\n    display: block;\n    position: fixed;\n    inset: 0;\n    z-index: 310;\n    background: rgba(16, 24, 40, 0.42);\n    animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n  }\n}\n@media (max-width: 1099px) {\n  [_nghost-%COMP%] {\n    --%NS%vs-side-w: 84px;\n  }\n  .skel-side-card[_ngcontent-%COMP%] {\n    height: 52px;\n    width: 52px;\n    margin: 0 auto 12px;\n  }\n  .skel-side-item[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 48px;\n    margin: 0 auto;\n  }\n  .vs-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(196px, 1fr));\n    gap: 16px;\n  }\n}\n@media (max-width: 768px) {\n  [_nghost-%COMP%] {\n    --%NS%vs-header-h: 118px;\n    background: #f6f8f7;\n  }\n  .vs[_ngcontent-%COMP%], \n   .vs--collapsed[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .vs-side[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .vs-content[_ngcontent-%COMP%] {\n    padding: 14px 12px 104px;\n    gap: 22px;\n  }\n  .vs-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n  .skel-header[_ngcontent-%COMP%] {\n    height: 118px;\n    flex-wrap: wrap;\n    align-content: center;\n    padding: 0 14px;\n  }\n  .skel-search[_ngcontent-%COMP%] {\n    flex-basis: 100%;\n    order: 2;\n    height: 44px;\n  }\n  .skel-btn[_ngcontent-%COMP%] {\n    width: 40%;\n    height: 38px;\n    margin-left: 0;\n  }\n  .skel-hero[_ngcontent-%COMP%] {\n    height: 240px;\n    border-radius: 20px;\n  }\n  .state[_ngcontent-%COMP%] {\n    padding: 40px 18px;\n  }\n  .cart-bar[_ngcontent-%COMP%] {\n    position: fixed;\n    z-index: 200;\n    left: 10px;\n    right: 10px;\n    bottom: calc(10px + env(safe-area-inset-bottom, 0px));\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 8px;\n    border-radius: 16px;\n    background: #13221f;\n    color: #fff;\n    box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.5);\n    animation: _ngcontent-%COMP%_vs-slide-up 0.3s ease;\n  }\n  .cart-bar-summary[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 0 6px;\n    border: none;\n    background: none;\n    color: inherit;\n    text-align: left;\n    cursor: pointer;\n  }\n  .cart-bar-icon[_ngcontent-%COMP%] {\n    position: relative;\n    display: inline-flex;\n  }\n  .cart-bar-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n    width: 24px;\n    height: 24px;\n  }\n  .cart-bar-badge[_ngcontent-%COMP%] {\n    position: absolute;\n    top: -7px;\n    right: -9px;\n    min-width: 18px;\n    height: 18px;\n    padding: 0 4px;\n    border-radius: 999px;\n    background: var(--%NS%shop-accent);\n    color: var(--%NS%shop-on-accent, #fff);\n    font-size: 10.5px;\n    font-weight: 800;\n    line-height: 18px;\n    text-align: center;\n  }\n  .cart-bar-text[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    line-height: 1.2;\n  }\n  .cart-bar-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    font-size: 11.5px;\n    opacity: 0.75;\n  }\n  .cart-bar-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-family: var(--%NS%font-display);\n    font-size: 15px;\n    font-weight: 900;\n    white-space: nowrap;\n  }\n  .cart-bar-order[_ngcontent-%COMP%] {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    height: 44px;\n    padding: 0 16px;\n    border: none;\n    border-radius: 12px;\n    background: var(--%NS%shop-accent);\n    color: var(--%NS%shop-on-accent, #fff);\n    font-family: var(--%NS%font-display);\n    font-size: 14px;\n    font-weight: 800;\n    cursor: pointer;\n  }\n  .cart-bar-order[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 18px;\n    width: 18px;\n    height: 18px;\n  }\n}\n@keyframes _ngcontent-%COMP%_vs-slide-up {\n  from {\n    transform: translateY(120%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n  .vs-filters[_ngcontent-%COMP%], \n   .vs-filters.open[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=public-shop.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PublicShopComponent, [{
    type: Component,
    args: [{ selector: "app-public-shop", standalone: true, imports: [
      MatIconModule,
      MatButtonModule,
      MatSnackBarModule,
      MatRippleModule,
      ProductDetailModalComponent,
      ShopSidebarComponent,
      ShopHeaderComponent,
      ShopHeroComponent,
      CategoryNavComponent,
      ShopFiltersComponent,
      ProductCardComponent,
      WaIconComponent
    ], changeDetection: ChangeDetectionStrategy.Eager, host: {
      "[style.--shop-accent]": "accent()",
      "[style.--shop-on-accent]": "onAccent()",
      "[style.--shop-accent-text]": "accentText()",
      "[style.--cover-color]": "accent()"
    }, template: `<!-- ===== CHARGEMENT ===== -->\r
@if (loading()) {\r
  <div class="vs vs--loading" aria-busy="true" aria-label="Chargement de la boutique">\r
    <div class="vs-side">\r
      <div class="skel-side">\r
        <div class="skel skel-side-card"></div>\r
        @for (i of skeletonCats; track $index) {\r
          <div class="skel skel-side-item"></div>\r
        }\r
      </div>\r
    </div>\r
    <div class="vs-main">\r
      <div class="skel-header"><div class="skel skel-search"></div><div class="skel skel-btn"></div></div>\r
      <div class="vs-content">\r
        <div class="skel skel-hero"></div>\r
        <div class="skel-chips">\r
          @for (i of skeletonCats; track $index) {\r
            <div class="skel skel-chip"></div>\r
          }\r
        </div>\r
        <div class="vs-grid">\r
          @for (i of skeletonProducts; track $index) {\r
            <div class="skel-card">\r
              <div class="skel skel-card-img"></div>\r
              <div class="skel-card-body">\r
                <div class="skel skel-line"></div>\r
                <div class="skel skel-line skel-line--short"></div>\r
                <div class="skel skel-line skel-line--btn"></div>\r
              </div>\r
            </div>\r
          }\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
}\r
\r
<!-- ===== ERREUR ===== -->\r
@if (error()) {\r
  <div class="state state--page" role="alert">\r
    <span class="state-icon"><mat-icon>store_off</mat-icon></span>\r
    <h2>{{ error() }}</h2>\r
    <p>V\xE9rifiez l'adresse de la boutique ou votre connexion, puis r\xE9essayez.</p>\r
    <div class="state-actions">\r
      <button type="button" class="state-btn" (click)="retry()">\r
        <mat-icon>refresh</mat-icon> R\xE9essayer\r
      </button>\r
      <button type="button" class="state-btn state-btn--ghost" (click)="backToShops()">\r
        Voir les boutiques\r
      </button>\r
    </div>\r
  </div>\r
}\r
\r
<!-- ===== VITRINE ===== -->\r
@if (!loading() && !error() && company(); as shop) {\r
  <div class="vs" [class.vs--collapsed]="sidebarCollapsed()">\r
    <div class="vs-side" id="vs-sidebar" [attr.inert]="sidebarCollapsed() ? '' : null">\r
      <app-shop-sidebar\r
        [company]="shop"\r
        [categories]="categories()"\r
        [activeCategoryId]="activeCategoryId()"\r
        [totalCount]="productTotal()"\r
        [categoryCounts]="categoryCounts()"\r
        [hasWhatsapp]="hasWhatsapp()"\r
        (categorySelected)="selectCategory($event)"\r
        (contact)="contactViaWhatsApp()" />\r
    </div>\r
\r
    <div class="vs-main">\r
      <app-shop-header\r
        class="vs-header"\r
        [company]="shop"\r
        [search]="searchQuery()"\r
        (searchChange)="onSearch($event)"\r
        [cartCount]="cartCount()"\r
        [hasWhatsapp]="hasWhatsapp()"\r
        [showBack]="cameFromDiscover()"\r
        [sidebarCollapsed]="sidebarCollapsed()"\r
        (sidebarToggled)="toggleSidebar()"\r
        (cartOpened)="goToCart()"\r
        (contact)="contactViaWhatsApp()"\r
        (shared)="shareShop()"\r
        (back)="backToShops()" />\r
\r
      <div class="vs-content">\r
        <app-shop-hero\r
          [company]="shop"\r
          [productCount]="productTotal()"\r
          [products]="heroProducts()"\r
          [hasWhatsapp]="hasWhatsapp()"\r
          (discover)="scrollToProducts()"\r
          (productOpened)="openProductDetail($event)" />\r
\r
        <!-- ANNONCES -->\r
        @if (announcements().length > 0) {\r
          <section class="announcements-section" id="announcements" aria-labelledby="ann-title">\r
            <div class="ann-header">\r
              <h2 class="ann-section-title" id="ann-title"><mat-icon>campaign</mat-icon> Annonces</h2>\r
            </div>\r
\r
            <div class="ann-carousel">\r
              @if (announcements().length > 1) {\r
                <button class="ann-nav prev" (click)="scrollAnnBy(-1)" aria-label="Pr\xE9c\xE9dent">\r
                  <mat-icon>chevron_left</mat-icon>\r
                </button>\r
              }\r
\r
              <div class="ann-track" #annTrack (scroll)="onAnnScroll()">\r
                @for (ann of announcements(); track ann.id) {\r
                  <div class="ann-card" (click)="openAnn(ann)" (keydown.enter)="openAnn(ann)" role="button" tabindex="0" matRipple>\r
                    @if (ann.epinglee) {\r
                      <span class="ann-pin">\u{1F4CC}</span>\r
                    }\r
                    <div class="ann-card-content">\r
                      <span class="ann-badge">{{ ANNONCE_TYPE_CONFIG[ann.type].label }}</span>\r
                      <h3 class="ann-card-title">{{ ann.titre }}</h3>\r
                      <p class="ann-card-message">{{ ann.message }}</p>\r
                      <span class="ann-card-cta">Lire plus \u2192</span>\r
                      <span class="ann-card-date">\r
                        <mat-icon>event</mat-icon>\r
                        {{ annDateLabel(ann) }}\r
                      </span>\r
                    </div>\r
                    <div class="ann-card-visual" [style.background]="ANNONCE_TYPE_CONFIG[ann.type].bgColor">\r
                      @if (isUrl(ann.image ?? '')) {\r
                        <img [src]="ann.image" alt="" />\r
                      } @else {\r
                        <mat-icon class="ann-visual-fallback" [style.color]="ANNONCE_TYPE_CONFIG[ann.type].color">\r
                          shopping_bag\r
                        </mat-icon>\r
                      }\r
                    </div>\r
                  </div>\r
                }\r
              </div>\r
\r
              @if (announcements().length > 1) {\r
                <button class="ann-nav next" (click)="scrollAnnBy(1)" aria-label="Suivant">\r
                  <mat-icon>chevron_right</mat-icon>\r
                </button>\r
              }\r
            </div>\r
\r
            @if (announcements().length > 1) {\r
              <div class="ann-dots">\r
                @for (ann of announcements(); track ann.id; let i = $index) {\r
                  <button class="ann-dot" [class.active]="annCarouselIndex() === i"\r
                          (click)="goToAnn(i)" aria-label="Aller \xE0 l'annonce"></button>\r
                }\r
              </div>\r
            }\r
          </section>\r
        }\r
\r
        <!-- PRODUITS -->\r
        <section class="vs-products" id="produits" #productsAnchor aria-labelledby="products-title">\r
          <div class="vs-products-head">\r
            <h2 class="vs-products-title" id="products-title">\r
              {{ activeCategory()?.name ?? 'Nos produits' }}\r
            </h2>\r
            <span class="vs-products-count">\r
              @if (hasActiveFilters()) {\r
                {{ filteredProducts().length }} r\xE9sultat{{ filteredProducts().length > 1 ? 's' : '' }}\r
              } @else if (productTotal() !== null) {\r
                {{ productTotal() }} produit{{ productTotal()! > 1 ? 's' : '' }}\r
              }\r
            </span>\r
          </div>\r
\r
          <app-category-nav\r
            [categories]="categories()"\r
            [activeCategoryId]="activeCategoryId()"\r
            [sort]="sort()"\r
            (sortChange)="sort.set($event)"\r
            [activeFilterCount]="priceFilter() ? 1 : 0"\r
            (categorySelected)="selectCategory($event)"\r
            (filtersOpened)="openFilters()" />\r
\r
          <!-- Filtres actifs -->\r
          @if (hasActiveFilters()) {\r
            <div class="vs-active" aria-label="Filtres actifs">\r
              @if (activeCategory(); as cat) {\r
                <button type="button" class="vs-active-chip" (click)="selectCategory(null)"\r
                        [attr.aria-label]="'Retirer le filtre ' + cat.name">\r
                  {{ cat.name }} <mat-icon>close</mat-icon>\r
                </button>\r
              }\r
              @if (priceFilter()) {\r
                <button type="button" class="vs-active-chip" (click)="setPriceFilter(null)"\r
                        [attr.aria-label]="'Retirer le filtre de prix ' + priceFilterLabel()">\r
                  {{ priceFilterLabel() }} <mat-icon>close</mat-icon>\r
                </button>\r
              }\r
              @if (searchQuery().trim()) {\r
                <button type="button" class="vs-active-chip" (click)="clearSearch()"\r
                        aria-label="Effacer la recherche">\r
                  \xAB {{ searchQuery().trim() }} \xBB <mat-icon>close</mat-icon>\r
                </button>\r
              }\r
              <button type="button" class="vs-active-clear" (click)="resetFilters()">Tout effacer</button>\r
            </div>\r
          }\r
\r
          <div class="vs-catalog">\r
            <!-- Filtres : colonne (\u2265 1280px) ou panneau coulissant -->\r
            @if (filtersOpen()) {\r
              <div class="vs-filters-backdrop" (click)="closeFilters()" aria-hidden="true"></div>\r
            }\r
            <div class="vs-filters" [class.open]="filtersOpen()"\r
                 [attr.role]="filtersOpen() ? 'dialog' : null"\r
                 [attr.aria-modal]="filtersOpen() ? 'true' : null"\r
                 aria-labelledby="sf-title">\r
              <app-shop-filters\r
                [categories]="categories()"\r
                [activeCategoryId]="activeCategoryId()"\r
                [categoryCounts]="categoryCounts()"\r
                [totalCount]="productTotal()"\r
                [priceRanges]="priceRanges()"\r
                [price]="priceFilter()"\r
                [resultCount]="filteredProducts().length"\r
                [hasActiveFilters]="hasActiveFilters()"\r
                (categorySelected)="selectCategory($event)"\r
                (priceChange)="setPriceFilter($event)"\r
                (resetAll)="resetFilters()"\r
                (closed)="closeFilters()" />\r
            </div>\r
\r
            <div class="vs-results">\r
              @if (hasNoProducts()) {\r
                <div class="state">\r
                  <span class="state-icon"><mat-icon>inventory_2</mat-icon></span>\r
                  <h3>Aucun produit pour le moment</h3>\r
                  <p>Cette boutique n'a pas encore publi\xE9 de produits. Revenez bient\xF4t ou contactez-la directement.</p>\r
                  @if (hasWhatsapp()) {\r
                    <div class="state-actions">\r
                      <button type="button" class="state-btn state-btn--wa" (click)="contactViaWhatsApp()">\r
                        Contacter la boutique\r
                      </button>\r
                    </div>\r
                  }\r
                </div>\r
              } @else if (filteredProducts().length === 0 && !loadingMoreProducts() && !productHasMore()) {\r
                <div class="state">\r
                  <span class="state-icon"><mat-icon>{{ searchQuery().trim() ? 'search_off' : 'filter_alt_off' }}</mat-icon></span>\r
                  @if (searchQuery().trim()) {\r
                    <h3>Aucun r\xE9sultat pour \xAB {{ searchQuery().trim() }} \xBB</h3>\r
                    <p>V\xE9rifiez l'orthographe ou essayez un autre mot-cl\xE9.</p>\r
                  } @else {\r
                    <h3>Aucun produit ne correspond</h3>\r
                    <p>Modifiez ou r\xE9initialisez les filtres pour voir plus de produits.</p>\r
                  }\r
                  <div class="state-actions">\r
                    <button type="button" class="state-btn" (click)="resetFilters()">R\xE9initialiser les filtres</button>\r
                  </div>\r
                </div>\r
              } @else {\r
                <div class="vs-grid">\r
                  @for (product of filteredProducts(); track product.id; let i = $index) {\r
                    <app-product-card\r
                      [product]="product"\r
                      [quantity]="cartQuantities().get(product.id) ?? 0"\r
                      [categoryName]="activeCategoryId() ? undefined : categoryNames().get(product.categoryId)"\r
                      [eager]="i < 4"\r
                      (opened)="openProductDetail($event)"\r
                      (added)="addToCart($event)"\r
                      (quantityChange)="setQuantity(product, $event)"\r
                      (shared)="shareProduct($event)" />\r
                  }\r
                </div>\r
              }\r
\r
              @if (loadMoreError() && productHasMore()) {\r
                <div class="vs-load-error" role="alert">\r
                  <span>Impossible de charger la suite du catalogue.</span>\r
                  <button type="button" (click)="retryLoadMore()">R\xE9essayer</button>\r
                </div>\r
              }\r
            </div>\r
          </div>\r
        </section>\r
      </div>\r
    </div>\r
  </div>\r
\r
  <!-- Annonces vocales (lecteurs d'\xE9cran) -->\r
  <p class="sr-only" aria-live="polite">{{ liveMessage() }}</p>\r
\r
  <!-- ANNOUNCEMENT DETAIL MODAL -->\r
  @if (selectedAnn(); as ann) {\r
    <div class="am-backdrop" (click)="closeAnn()" aria-hidden="true"></div>\r
    <div class="am" [class.am--no-media]="!isUrl(ann.image ?? '')"\r
         role="dialog" aria-modal="true" aria-labelledby="am-title">\r
      <button type="button" class="am-close" (click)="closeAnn()" aria-label="Fermer l'annonce">\r
        <mat-icon>close</mat-icon>\r
      </button>\r
\r
      @if (isUrl(ann.image ?? '')) {\r
        <div class="am-media">\r
          <img class="am-media-bg" [src]="ann.image" alt="" aria-hidden="true" />\r
          <img class="am-media-img" [src]="ann.image" [alt]="ann.titre" />\r
        </div>\r
      }\r
\r
      <div class="am-body">\r
        <div class="am-scroll">\r
          <div class="am-meta">\r
            <span class="am-type">\r
              <mat-icon aria-hidden="true">{{ ANNONCE_TYPE_CONFIG[ann.type].icon }}</mat-icon>\r
              {{ ANNONCE_TYPE_CONFIG[ann.type].label }}\r
            </span>\r
            @if (ann.epinglee) {\r
              <span class="am-pin"><mat-icon aria-hidden="true">push_pin</mat-icon>\xC9pingl\xE9e</span>\r
            }\r
          </div>\r
\r
          <h2 class="am-title" id="am-title">\r
            @if (ann.emoji) {\r
              <span class="am-emoji" aria-hidden="true">{{ ann.emoji }}</span>\r
            }{{ ann.titre }}\r
          </h2>\r
\r
          <div class="am-message">@for (seg of selectedAnnSegments(); track $index) {@if (seg.url) {<a class="ann-link" [href]="seg.url" target="_blank" rel="noopener noreferrer">{{ seg.text }}</a>} @else {<span>{{ seg.text }}</span>}}</div>\r
\r
          <div class="am-foot-meta">\r
            <span class="am-date">\r
              <mat-icon aria-hidden="true">event</mat-icon>\r
              @if (ann.dateFin) {\r
                Valable jusqu'au {{ formatDate(ann.dateFin) }}\r
              } @else {\r
                Annonce permanente\r
              }\r
            </span>\r
          </div>\r
        </div>\r
\r
        @if (hasWhatsapp()) {\r
          <div class="am-footer">\r
            <button type="button" class="am-wa" (click)="contactViaWhatsApp()">\r
              <app-wa-icon />\r
              <span>Contacter via WhatsApp</span>\r
            </button>\r
          </div>\r
        }\r
      </div>\r
    </div>\r
  }\r
\r
  <!-- PRODUCT DETAIL MODAL -->\r
  <app-product-detail-modal\r
    [product]="selectedDetailProduct()"\r
    [category]="getCategoryFor(selectedDetailProduct())"\r
    [coverColor]="accent()"\r
    [buyerActions]="true"\r
    [relatedProducts]="selectedDetailRelatedProducts()"\r
    (share)="shareProduct($event)"\r
    (orderNow)="orderProductNow($event)"\r
    (closed)="closeProductDetail()"\r
    (productSelected)="openRelatedProduct($event)"\r
    (viewCategory)="viewCategoryFromModal($event)"\r
    (cartClicked)="closeProductDetail(); goToCart()">\r
  </app-product-detail-modal>\r
\r
  <!-- BARRE PANIER (mobile) -->\r
  @if (cartCount() > 0) {\r
    <div class="cart-bar">\r
      <button type="button" class="cart-bar-summary" (click)="goToCart()">\r
        <span class="cart-bar-icon">\r
          <mat-icon>shopping_cart</mat-icon>\r
          <span class="cart-bar-badge">{{ cartCount() }}</span>\r
        </span>\r
        <span class="cart-bar-text">\r
          <small>{{ cartCount() }} article{{ cartCount() > 1 ? 's' : '' }}</small>\r
          <strong>{{ formatPrice(cartTotal()) }}</strong>\r
        </span>\r
      </button>\r
      <button type="button" class="cart-bar-order" (click)="goToCart()">\r
        Commander <mat-icon>arrow_forward</mat-icon>\r
      </button>\r
    </div>\r
  }\r
}\r
\r
<!-- \u2500\u2500 INFINITE SCROLL SENTINEL (toujours dans le DOM) \u2500\u2500 -->\r
<div #productSentinel class="product-sentinel">\r
  @if (loadingMoreProducts()) {\r
    <div class="loading-more-products" aria-label="Chargement de produits suppl\xE9mentaires">\r
      <span class="lmp-dot"></span>\r
      <span class="lmp-dot"></span>\r
      <span class="lmp-dot"></span>\r
    </div>\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/public-shop/public-shop.component.scss */\n:host {\n  --shop-accent-soft: color-mix(in srgb, var(--shop-accent, #008060) 10%, #fff);\n  --shop-line: #e4ebe8;\n  --shop-surface: #f3f6f5;\n  --vs-side-w: 280px;\n  --vs-header-h: 72px;\n  --vs-top: var(--ticker-h, 0px);\n  display: block;\n  min-height: 100vh;\n  padding-top: var(--vs-top);\n  background: #f6f8f7;\n  font-family: var(--font-body);\n  color: #1c2b2a;\n}\n.sr-only {\n  position: absolute !important;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  border: 0;\n}\n.vs {\n  display: grid;\n  grid-template-columns: var(--vs-side-w) minmax(0, 1fr);\n  min-height: calc(100vh - var(--vs-top));\n  transition: grid-template-columns 0.28s cubic-bezier(0.32, 0.72, 0.24, 1);\n}\n.vs--collapsed {\n  grid-template-columns: 0 minmax(0, 1fr);\n}\n.vs--collapsed .vs-side {\n  overflow: hidden;\n  visibility: hidden;\n  transition: visibility 0s linear 0.28s;\n}\n@media (prefers-reduced-motion: reduce) {\n  .vs {\n    transition: none;\n  }\n}\n.vs-side {\n  position: sticky;\n  top: var(--vs-top);\n  height: calc(100vh - var(--vs-top));\n  height: calc(100dvh - var(--vs-top));\n  z-index: 40;\n}\n.vs-main {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.vs-header {\n  position: sticky;\n  top: var(--vs-top);\n  z-index: 50;\n}\n.vs-content {\n  width: 100%;\n  max-width: 1480px;\n  margin: 0 auto;\n  padding: 24px clamp(16px, 2.4vw, 32px) 56px;\n  display: flex;\n  flex-direction: column;\n  gap: 28px;\n}\n.vs-products {\n  scroll-margin-top: calc(var(--vs-top) + var(--vs-header-h) + 12px);\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.vs-products-head {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.vs-products-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: clamp(20px, 2vw, 24px);\n  font-weight: 900;\n  color: #13221f;\n}\n.vs-products-count {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: #7a8a88;\n}\n.vs-active {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.vs-active-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  height: 32px;\n  padding: 0 8px 0 12px;\n  border: none;\n  border-radius: 999px;\n  background: var(--shop-accent-soft);\n  color: var(--shop-accent-text, var(--shop-accent));\n  font-family: var(--font-body);\n  font-size: 13px;\n  font-weight: 700;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n}\n.vs-active-chip mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n}\n.vs-active-chip:hover {\n  filter: brightness(0.97);\n}\n.vs-active-chip:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.vs-active-clear {\n  border: none;\n  background: none;\n  padding: 4px;\n  font-family: var(--font-body);\n  font-size: 13px;\n  font-weight: 700;\n  color: #5d6e6c;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.vs-catalog {\n  display: grid;\n  grid-template-columns: 260px minmax(0, 1fr);\n  gap: 24px;\n  align-items: start;\n}\n.vs-filters {\n  position: sticky;\n  top: calc(var(--vs-top) + var(--vs-header-h) + 16px);\n  max-height: calc(100vh - var(--vs-top) - var(--vs-header-h) - 32px);\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.vs-filters app-shop-filters {\n  flex: 1;\n  min-height: 0;\n}\n.vs-filters-backdrop {\n  display: none;\n}\n.vs-results {\n  min-width: 0;\n}\n.vs-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(212px, 1fr));\n  gap: 18px;\n}\n.vs-load-error {\n  margin-top: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 10px;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background: #fff4f4;\n  color: #8c2a2a;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.vs-load-error button {\n  border: none;\n  border-radius: 8px;\n  padding: 7px 14px;\n  background: #fff;\n  color: #8c2a2a;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\n}\n.state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 56px 24px;\n  border: 1px dashed #d5dedb;\n  border-radius: 20px;\n  background: #fff;\n}\n.state h2,\n.state h3 {\n  margin: 0 0 6px;\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.state p {\n  margin: 0;\n  max-width: 44ch;\n  font-size: 14px;\n  line-height: 1.55;\n  color: #627371;\n}\n.state--page {\n  min-height: calc(100vh - var(--vs-top));\n  justify-content: center;\n  border: none;\n  border-radius: 0;\n  background: transparent;\n}\n.state-icon {\n  width: 72px;\n  height: 72px;\n  margin-bottom: 16px;\n  border-radius: 50%;\n  background: var(--shop-accent-soft);\n  color: var(--shop-accent-text, var(--shop-accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.state-icon mat-icon {\n  font-size: 34px;\n  width: 34px;\n  height: 34px;\n}\n.state-actions {\n  margin-top: 20px;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 10px;\n}\n.state-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  padding: 0 20px;\n  border: none;\n  border-radius: 10px;\n  background: var(--shop-accent);\n  color: var(--shop-on-accent, #fff);\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.state-btn mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.state-btn:hover {\n  filter: brightness(0.94);\n}\n.state-btn--ghost {\n  background: #fff;\n  color: #3a4a48;\n  border: 1px solid var(--shop-line);\n}\n.state-btn--wa {\n  background: #25d366;\n  color: #fff;\n}\n@keyframes vs-shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.skel {\n  background:\n    linear-gradient(\n      90deg,\n      #edf1f0 25%,\n      #e3e9e7 50%,\n      #edf1f0 75%);\n  background-size: 1200px 100%;\n  animation: vs-shimmer 1.4s infinite linear;\n  border-radius: 10px;\n}\n.skel-side {\n  height: 100%;\n  padding: 22px 16px;\n  background: #fff;\n  border-right: 1px solid var(--shop-line);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.skel-side-card {\n  height: 180px;\n  border-radius: 16px;\n  margin-bottom: 12px;\n}\n.skel-side-item {\n  height: 40px;\n}\n.skel-header {\n  height: var(--vs-header-h);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 0 clamp(16px, 2.4vw, 32px);\n  background: #fff;\n  border-bottom: 1px solid var(--shop-line);\n}\n.skel-search {\n  flex: 1;\n  max-width: 640px;\n  height: 48px;\n}\n.skel-btn {\n  width: 120px;\n  height: 46px;\n  margin-left: auto;\n}\n.skel-hero {\n  height: 300px;\n  border-radius: 24px;\n}\n.skel-chips {\n  display: flex;\n  gap: 8px;\n  overflow: hidden;\n}\n.skel-chip {\n  flex: 0 0 110px;\n  height: 40px;\n  border-radius: 999px;\n}\n.skel-card {\n  background: #fff;\n  border: 1px solid var(--shop-line);\n  border-radius: 16px;\n  overflow: hidden;\n}\n.skel-card-img {\n  aspect-ratio: 1/1;\n  border-radius: 0;\n}\n.skel-card-body {\n  padding: 12px 14px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.skel-line {\n  height: 13px;\n  width: 80%;\n}\n.skel-line--short {\n  width: 50%;\n}\n.skel-line--btn {\n  height: 40px;\n  width: 100%;\n  margin-top: 6px;\n}\n.cart-bar {\n  display: none;\n}\n.announcements-section {\n  padding: 14px 0 6px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.ann-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ann-section-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-primary);\n  margin: 0;\n}\n.ann-section-title mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--primary);\n}\n.ann-carousel {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ann-nav {\n  flex-shrink: 0;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 1px solid var(--border);\n  background: var(--bg-card);\n  box-shadow: var(--shadow-sm);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--text-secondary);\n  transition: var(--transition);\n  padding: 0;\n}\n.ann-nav:hover {\n  border-color: var(--primary);\n  color: var(--primary);\n}\n@media (max-width: 768px) {\n  .ann-nav {\n    display: none;\n  }\n}\n.ann-track {\n  flex: 1;\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  scrollbar-width: none;\n  padding: 2px;\n}\n.ann-track::-webkit-scrollbar {\n  display: none;\n}\n.ann-card {\n  position: relative;\n  flex: 0 0 280px;\n  scroll-snap-align: start;\n  display: flex;\n  background: var(--bg-card);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-md);\n  box-shadow: var(--shadow-sm);\n  overflow: hidden;\n  cursor: pointer;\n  transition: var(--transition);\n  animation: fadeInUp 0.4s ease forwards;\n}\n.ann-card:hover {\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n@media (min-width: 769px) {\n  .ann-card {\n    flex: 0 0 300px;\n  }\n}\n.ann-card .ann-pin {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  font-size: 13px;\n  z-index: 2;\n}\n.ann-card-content {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px;\n}\n.ann-badge {\n  align-self: flex-start;\n  font-family: var(--font-display);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n  color: #fff;\n  background: var(--cover-color, var(--primary));\n  padding: 3px 10px;\n  border-radius: 20px;\n}\n.ann-card-title {\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: var(--text-primary);\n  margin: 2px 0 0;\n  line-height: 1.3;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.ann-card-message {\n  font-size: 12.5px;\n  color: var(--text-secondary);\n  line-height: 1.5;\n  margin: 0;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.ann-card-cta {\n  align-self: flex-start;\n  margin-top: 4px;\n  font-family: var(--font-display);\n  font-size: 12px;\n  font-weight: 700;\n  color: #fff;\n  background: var(--cover-color, var(--primary));\n  padding: 6px 14px;\n  border-radius: 20px;\n}\n.ann-card-date {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-top: auto;\n  padding-top: 8px;\n  font-size: 11px;\n  color: var(--text-muted);\n}\n.ann-card-date mat-icon {\n  font-size: 13px !important;\n  width: 13px !important;\n  height: 13px !important;\n}\n.ann-card-visual {\n  flex: 0 0 92px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.ann-card-visual img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.ann-card-visual .ann-visual-fallback {\n  font-size: 42px !important;\n  width: 42px !important;\n  height: 42px !important;\n  opacity: 0.55;\n}\n.ann-dots {\n  display: flex;\n  justify-content: center;\n  gap: 6px;\n  padding-top: 2px;\n}\n.ann-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  border: none;\n  background: var(--border);\n  padding: 0;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.ann-dot.active {\n  background: var(--cover-color, var(--primary));\n  width: 18px;\n  border-radius: 4px;\n}\n.am-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 300;\n  background: rgba(16, 24, 40, 0.5);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: fadeIn 0.2s ease;\n}\n.am {\n  position: fixed;\n  z-index: 301;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  max-height: 92dvh;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #fff;\n  border-radius: 24px 24px 0 0;\n  box-shadow: 0 -12px 40px rgba(16, 24, 40, 0.22);\n  animation: am-sheet 0.34s cubic-bezier(0.32, 0.72, 0.24, 1);\n}\n.am-close {\n  position: absolute;\n  z-index: 3;\n  top: 12px;\n  right: 12px;\n  width: 38px;\n  height: 38px;\n  border: none;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.92);\n  color: #1c2b2a;\n  box-shadow: 0 4px 12px rgba(16, 24, 40, 0.16);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: transform 0.15s ease, background 0.15s ease;\n}\n.am-close mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.am-close:hover {\n  background: #fff;\n  transform: rotate(90deg);\n}\n.am-close:focus-visible {\n  outline: 2px solid var(--shop-accent);\n  outline-offset: 2px;\n}\n.am-media {\n  position: relative;\n  flex-shrink: 0;\n  height: min(40dvh, 320px);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--shop-accent-soft);\n}\n.am-media-bg {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  filter: blur(26px) saturate(1.2);\n  transform: scale(1.25);\n  opacity: 0.55;\n}\n.am-media-img {\n  position: relative;\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n  animation: am-zoom 0.6s ease;\n}\n.am-body {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.am-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 20px 22px 8px;\n  scrollbar-width: thin;\n  scrollbar-color: #d5dedb transparent;\n}\n.am-meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 12px;\n  padding-right: 48px;\n}\n.am-type,\n.am-pin,\n.am-date {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 28px;\n  padding: 0 11px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 800;\n}\n.am-type mat-icon,\n.am-pin mat-icon,\n.am-date mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.am-type {\n  background: var(--shop-accent-soft);\n  color: var(--shop-accent-text, var(--shop-accent));\n}\n.am-pin {\n  background: #fff4e5;\n  color: #a24a00;\n}\n.am-date {\n  background: #f3f6f5;\n  color: #5d6e6c;\n  font-weight: 700;\n}\n.am-title {\n  margin: 0 0 10px;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 900;\n  line-height: 1.25;\n  color: #13221f;\n  overflow-wrap: anywhere;\n}\n.am-emoji {\n  margin-right: 6px;\n}\n.am-message {\n  font-size: 15px;\n  line-height: 1.65;\n  color: #41524f;\n  white-space: pre-line;\n  overflow-wrap: anywhere;\n}\n.am-message .ann-link {\n  color: var(--shop-accent-text, var(--shop-accent));\n  font-weight: 700;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.am-message .ann-link:hover {\n  opacity: 0.8;\n}\n.am-foot-meta {\n  margin-top: 16px;\n}\n.am-footer {\n  flex-shrink: 0;\n  padding: 12px 22px calc(16px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid #eef2f1;\n}\n.am-wa {\n  width: 100%;\n  height: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  border: none;\n  border-radius: 14px;\n  background: #25d366;\n  color: #fff;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  cursor: pointer;\n  box-shadow: 0 10px 22px -12px rgba(18, 140, 126, 0.8);\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.am-wa app-wa-icon {\n  width: 22px;\n  height: 22px;\n}\n.am-wa:hover {\n  filter: brightness(0.95);\n}\n.am-wa:active {\n  transform: scale(0.98);\n}\n.am-wa:focus-visible {\n  outline: 2px solid #128c7e;\n  outline-offset: 2px;\n}\n@media (min-width: 720px) {\n  .am {\n    top: 50%;\n    left: 50%;\n    right: auto;\n    bottom: auto;\n    transform: translate(-50%, -50%);\n    width: min(840px, 92vw);\n    max-height: min(540px, 88dvh);\n    flex-direction: row;\n    border-radius: 24px;\n    box-shadow: 0 30px 80px -20px rgba(16, 24, 40, 0.45);\n    animation: am-pop 0.26s ease;\n  }\n  .am--no-media {\n    width: min(560px, 92vw);\n  }\n  .am-media {\n    flex: 0 0 46%;\n    height: auto;\n  }\n  .am-scroll {\n    padding: 30px 30px 8px;\n  }\n  .am-title {\n    font-size: 26px;\n  }\n  .am-footer {\n    border-top: none;\n    padding: 12px 30px 26px;\n  }\n}\n@keyframes am-sheet {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n@keyframes am-pop {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -47%) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@keyframes am-zoom {\n  from {\n    transform: scale(1.04);\n    opacity: 0.6;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .am,\n  .am-media-img,\n  .am-backdrop {\n    animation: none;\n  }\n}\n.product-sentinel {\n  height: 1px;\n  margin: 16px 0;\n}\n.loading-more-products {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 20px 0;\n}\n.lmp-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--primary, #008060);\n  opacity: 0.3;\n  animation: lmp-bounce 1.2s ease-in-out infinite;\n}\n.lmp-dot:nth-child(1) {\n  animation-delay: 0s;\n}\n.lmp-dot:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.lmp-dot:nth-child(3) {\n  animation-delay: 0.4s;\n}\n@keyframes lmp-bounce {\n  0%, 80%, 100% {\n    transform: scale(0.7);\n    opacity: 0.3;\n  }\n  40% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes slideUpModal {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n@keyframes fadeInScale {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -48%) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@media (max-width: 1279px) {\n  .vs-catalog {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .vs-filters {\n    position: fixed;\n    z-index: 320;\n    top: var(--vs-top);\n    right: 0;\n    bottom: 0;\n    width: min(400px, 92vw);\n    max-height: none;\n    background: #fff;\n    box-shadow: -16px 0 40px -12px rgba(16, 24, 40, 0.3);\n    transform: translateX(105%);\n    visibility: hidden;\n    transition: transform 0.28s cubic-bezier(0.32, 0.72, 0.24, 1), visibility 0s linear 0.28s;\n  }\n  .vs-filters.open {\n    transform: none;\n    visibility: visible;\n    transition: transform 0.28s cubic-bezier(0.32, 0.72, 0.24, 1), visibility 0s;\n  }\n  .vs-filters-backdrop {\n    display: block;\n    position: fixed;\n    inset: 0;\n    z-index: 310;\n    background: rgba(16, 24, 40, 0.42);\n    animation: fadeIn 0.2s ease;\n  }\n}\n@media (max-width: 1099px) {\n  :host {\n    --vs-side-w: 84px;\n  }\n  .skel-side-card {\n    height: 52px;\n    width: 52px;\n    margin: 0 auto 12px;\n  }\n  .skel-side-item {\n    width: 52px;\n    height: 48px;\n    margin: 0 auto;\n  }\n  .vs-grid {\n    grid-template-columns: repeat(auto-fill, minmax(196px, 1fr));\n    gap: 16px;\n  }\n}\n@media (max-width: 768px) {\n  :host {\n    --vs-header-h: 118px;\n    background: #f6f8f7;\n  }\n  .vs,\n  .vs--collapsed {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .vs-side {\n    display: none;\n  }\n  .vs-content {\n    padding: 14px 12px 104px;\n    gap: 22px;\n  }\n  .vs-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n  .skel-header {\n    height: 118px;\n    flex-wrap: wrap;\n    align-content: center;\n    padding: 0 14px;\n  }\n  .skel-search {\n    flex-basis: 100%;\n    order: 2;\n    height: 44px;\n  }\n  .skel-btn {\n    width: 40%;\n    height: 38px;\n    margin-left: 0;\n  }\n  .skel-hero {\n    height: 240px;\n    border-radius: 20px;\n  }\n  .state {\n    padding: 40px 18px;\n  }\n  .cart-bar {\n    position: fixed;\n    z-index: 200;\n    left: 10px;\n    right: 10px;\n    bottom: calc(10px + env(safe-area-inset-bottom, 0px));\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 8px;\n    border-radius: 16px;\n    background: #13221f;\n    color: #fff;\n    box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.5);\n    animation: vs-slide-up 0.3s ease;\n  }\n  .cart-bar-summary {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 0 6px;\n    border: none;\n    background: none;\n    color: inherit;\n    text-align: left;\n    cursor: pointer;\n  }\n  .cart-bar-icon {\n    position: relative;\n    display: inline-flex;\n  }\n  .cart-bar-icon mat-icon {\n    font-size: 24px;\n    width: 24px;\n    height: 24px;\n  }\n  .cart-bar-badge {\n    position: absolute;\n    top: -7px;\n    right: -9px;\n    min-width: 18px;\n    height: 18px;\n    padding: 0 4px;\n    border-radius: 999px;\n    background: var(--shop-accent);\n    color: var(--shop-on-accent, #fff);\n    font-size: 10.5px;\n    font-weight: 800;\n    line-height: 18px;\n    text-align: center;\n  }\n  .cart-bar-text {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    line-height: 1.2;\n  }\n  .cart-bar-text small {\n    font-size: 11.5px;\n    opacity: 0.75;\n  }\n  .cart-bar-text strong {\n    font-family: var(--font-display);\n    font-size: 15px;\n    font-weight: 900;\n    white-space: nowrap;\n  }\n  .cart-bar-order {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    height: 44px;\n    padding: 0 16px;\n    border: none;\n    border-radius: 12px;\n    background: var(--shop-accent);\n    color: var(--shop-on-accent, #fff);\n    font-family: var(--font-display);\n    font-size: 14px;\n    font-weight: 800;\n    cursor: pointer;\n  }\n  .cart-bar-order mat-icon {\n    font-size: 18px;\n    width: 18px;\n    height: 18px;\n  }\n}\n@keyframes vs-slide-up {\n  from {\n    transform: translateY(120%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel {\n    animation: none;\n  }\n  .vs-filters,\n  .vs-filters.open {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=public-shop.component.css.map */\n'] }]
  }], () => [], { sentinelRef: [{
    type: ViewChild,
    args: ["productSentinel"]
  }], annTrackRef: [{
    type: ViewChild,
    args: ["annTrack"]
  }], productsAnchor: [{
    type: ViewChild,
    args: ["productsAnchor"]
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PublicShopComponent, { className: "PublicShopComponent", filePath: "src/app/features/shop/public-shop/public-shop.component.ts", lineNumber: 75 });
})();
export {
  PublicShopComponent
};
//# debugId=9aed3556-505f-5d9d-936a-bc4e4391f6a6
//# sourceMappingURL=chunk-PK4REDRH.js.map
