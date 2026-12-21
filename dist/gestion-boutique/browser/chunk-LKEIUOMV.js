import {
  PublicShopService
} from "./chunk-WFASMJBY.js";
import {
  AdminService
} from "./chunk-7FMAV54T.js";
import {
  LandingNavComponent
} from "./chunk-K4ZB6ZON.js";
import {
  cloudinaryThumb
} from "./chunk-AEACJT2T.js";
import {
  SeoService
} from "./chunk-NWTZC5WX.js";
import "./chunk-ETQMGDTS.js";
import "./chunk-3NRS32SA.js";
import "./chunk-HDTGSNSR.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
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
import {
  Router
} from "./chunk-ZYXMN233.js";
import {
  HttpClient,
  NgTemplateOutlet
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  ViewChild,
  catchError,
  computed,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/core/services/country.service.ts
var ISO_MAP = {
  BF: { dialCode: "226", name: "Burkina Faso" },
  CI: { dialCode: "225", name: "C\xF4te d'Ivoire" },
  SN: { dialCode: "221", name: "S\xE9n\xE9gal" },
  ML: { dialCode: "223", name: "Mali" },
  GH: { dialCode: "233", name: "Ghana" },
  TG: { dialCode: "228", name: "Togo" },
  BJ: { dialCode: "229", name: "B\xE9nin" },
  NE: { dialCode: "227", name: "Niger" },
  MR: { dialCode: "222", name: "Mauritanie" },
  GN: { dialCode: "224", name: "Guin\xE9e" },
  GM: { dialCode: "220", name: "Gambie" },
  GW: { dialCode: "245", name: "Guin\xE9e-Bissau" },
  SL: { dialCode: "232", name: "Sierra Leone" },
  LR: { dialCode: "231", name: "Lib\xE9ria" },
  CV: { dialCode: "238", name: "Cap-Vert" },
  NG: { dialCode: "234", name: "Nig\xE9ria" },
  CM: { dialCode: "237", name: "Cameroun" },
  GA: { dialCode: "241", name: "Gabon" },
  CG: { dialCode: "242", name: "Congo" },
  CD: { dialCode: "243", name: "R. D. Congo" },
  CF: { dialCode: "236", name: "Centrafrique" },
  TD: { dialCode: "235", name: "Tchad" },
  GQ: { dialCode: "240", name: "Guin\xE9e \xE9quatoriale" },
  ET: { dialCode: "251", name: "\xC9thiopie" },
  KE: { dialCode: "254", name: "Kenya" },
  UG: { dialCode: "256", name: "Ouganda" },
  TZ: { dialCode: "255", name: "Tanzanie" },
  RW: { dialCode: "250", name: "Rwanda" },
  BI: { dialCode: "257", name: "Burundi" },
  MG: { dialCode: "261", name: "Madagascar" },
  MZ: { dialCode: "258", name: "Mozambique" },
  ZA: { dialCode: "27", name: "Afrique du Sud" },
  ZW: { dialCode: "263", name: "Zimbabwe" },
  ZM: { dialCode: "260", name: "Zambie" },
  BW: { dialCode: "267", name: "Botswana" },
  NA: { dialCode: "264", name: "Namibie" },
  AO: { dialCode: "244", name: "Angola" },
  MA: { dialCode: "212", name: "Maroc" },
  DZ: { dialCode: "213", name: "Alg\xE9rie" },
  TN: { dialCode: "216", name: "Tunisie" },
  EG: { dialCode: "20", name: "\xC9gypte" },
  SD: { dialCode: "249", name: "Soudan" },
  SS: { dialCode: "211", name: "Soudan du Sud" },
  FR: { dialCode: "33", name: "France" },
  BE: { dialCode: "32", name: "Belgique" },
  CH: { dialCode: "41", name: "Suisse" },
  CA: { dialCode: "1", name: "Canada" },
  US: { dialCode: "1", name: "\xC9tats-Unis" }
};
var DIAL_TO_NAME = {};
for (const { dialCode, name } of Object.values(ISO_MAP)) {
  if (!DIAL_TO_NAME[dialCode])
    DIAL_TO_NAME[dialCode] = name;
}
var DIAL_TO_ISO = {};
for (const [iso, { dialCode }] of Object.entries(ISO_MAP)) {
  if (!DIAL_TO_ISO[dialCode])
    DIAL_TO_ISO[dialCode] = iso;
}
function toFlagEmoji(iso) {
  return [...iso.toUpperCase()].map((c) => String.fromCodePoint(127462 + c.charCodeAt(0) - 65)).join("");
}
var STORAGE_KEY = "jcmb_country_code";
var CountryService = class _CountryService {
  constructor() {
    this.http = inject(HttpClient);
    this.detectedDialCode = signal(
      null,
      ...ngDevMode ? [{ debugName: "detectedDialCode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._detectedIso = signal(
      null,
      ...ngDevMode ? [{ debugName: "_detectedIso" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countryName = signal(
      null,
      ...ngDevMode ? [{ debugName: "countryName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.flagEmoji = computed(
      () => {
        const iso = this._detectedIso();
        return iso ? toFlagEmoji(iso) : null;
      },
      ...ngDevMode ? [{ debugName: "flagEmoji" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.flagImageUrl = computed(
      () => {
        const iso = this._detectedIso();
        return iso ? `https://flagcdn.com/48x36/${iso.toLowerCase()}.png` : null;
      },
      ...ngDevMode ? [{ debugName: "flagImageUrl" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allCountries = Object.entries(ISO_MAP).map(([iso, { dialCode, name }]) => ({ iso, dialCode, name })).sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }
  /**
   * Résout le pays du visiteur.
   * - Si un pays est déjà enregistré en localStorage : résolution synchrone (via `of()`).
   * - Sinon : détection par IP (asynchrone ~300-600ms).
   * Retourne un Observable qui émet le dialCode résolu (ou null en cas d'échec) puis se termine.
   */
  init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      this.applyDialCode(saved);
      return of(saved);
    }
    return this.detectFromIp();
  }
  /** Change le pays manuellement et persiste le choix dans localStorage. */
  setCountryByDialCode(dialCode) {
    localStorage.setItem(STORAGE_KEY, dialCode);
    this.applyDialCode(dialCode);
  }
  /** Conversion indicatif → nom du pays. */
  getNameForDialCode(dialCode) {
    return DIAL_TO_NAME[dialCode] ?? null;
  }
  // ── Privé ─────────────────────────────────────────────────────────────────
  applyDialCode(dialCode, iso) {
    this.detectedDialCode.set(dialCode);
    this.countryName.set(DIAL_TO_NAME[dialCode] ?? null);
    this._detectedIso.set(iso?.toUpperCase() ?? DIAL_TO_ISO[dialCode] ?? null);
  }
  /**
   * Détecte le pays via l'API publique ipapi.co (gratuit, pas de clé, CORS ouvert).
   * Fallback sur api.country.is si ipapi.co échoue.
   */
  detectFromIp() {
    return this.http.get("https://ipapi.co/json/").pipe(map((r) => r.country_code ?? null), catchError(() => (
      // Fallback : api.country.is — retourne { country: "BF" }
      this.http.get("https://api.country.is/").pipe(map((r) => r.country ?? null), catchError(() => of(null)))
    )), tap((iso) => {
      if (!iso)
        return;
      const entry = ISO_MAP[iso.toUpperCase()];
      if (entry)
        this.applyDialCode(entry.dialCode, iso);
    }), map(() => this.detectedDialCode()));
  }
  static {
    this.\u0275fac = function CountryService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CountryService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CountryService, factory: _CountryService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CountryService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/features/shop/discover-shops/discover-shops.component.ts
var _c0 = ["infiniteSentinel"];
var _c1 = () => [0, 1, 2, 3];
var _c2 = (a0, a1) => ({ $implicit: a0, eager: a1 });
var _forTrack0 = ($index, $item) => $item.iso;
var _forTrack1 = ($index, $item) => $item.name;
var _forTrack2 = ($index, $item) => $item.id;
var _forTrack3 = ($index, $item) => $item.info.id;
function DiscoverShopsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 9);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.countryFlagUrl());
  }
}
function DiscoverShopsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 10);
    \u0275\u0275text(1, "location_on");
    \u0275\u0275elementEnd();
  }
}
function DiscoverShopsComponent_Conditional_16_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 30);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function DiscoverShopsComponent_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function DiscoverShopsComponent_Conditional_16_For_2_Template_button_click_0_listener() {
      const c_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectCountry(c_r3.dialCode));
    });
    \u0275\u0275element(1, "img", 29);
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, DiscoverShopsComponent_Conditional_16_For_2_Conditional_3_Template, 2, 0, "mat-icon", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", c_r3.dialCode === ctx_r0.detectedCountryCode());
    \u0275\u0275advance();
    \u0275\u0275property("src", "https://flagcdn.com/24x18/" + c_r3.iso.toLowerCase() + ".png")("alt", c_r3.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r3.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r3.dialCode === ctx_r0.detectedCountryCode() ? 3 : -1);
  }
}
function DiscoverShopsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275repeaterCreate(1, DiscoverShopsComponent_Conditional_16_For_2_Template, 4, 6, "button", 27, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.allCountries);
  }
}
function DiscoverShopsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function DiscoverShopsComponent_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.clearSearch());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function DiscoverShopsComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275listener("click", function DiscoverShopsComponent_Conditional_23_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeCountrySelector());
    });
    \u0275\u0275elementEnd();
  }
}
function DiscoverShopsComponent_Conditional_24_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function DiscoverShopsComponent_Conditional_24_For_4_Template_button_click_0_listener() {
      const cat_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectCategory(cat_r8.name));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 35);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r0.activeCategory() === cat_r8.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r8.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r8.count);
  }
}
function DiscoverShopsComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "button", 33);
    \u0275\u0275listener("click", function DiscoverShopsComponent_Conditional_24_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectCategory("all"));
    });
    \u0275\u0275text(2, " Toutes les boutiques ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, DiscoverShopsComponent_Conditional_24_For_4_Template, 4, 4, "button", 34, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r0.activeCategory() === "all");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.allCategories());
  }
}
function DiscoverShopsComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "div", 36);
    \u0275\u0275elementEnd();
  }
}
function DiscoverShopsComponent_Conditional_27_For_2_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 49);
  }
}
function DiscoverShopsComponent_Conditional_27_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "div", 38);
    \u0275\u0275elementStart(2, "div", 39)(3, "div", 40);
    \u0275\u0275element(4, "div", 41);
    \u0275\u0275elementStart(5, "div", 42);
    \u0275\u0275element(6, "div", 43)(7, "div", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 45);
    \u0275\u0275element(9, "div", 46)(10, "div", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 48);
    \u0275\u0275repeaterCreate(12, DiscoverShopsComponent_Conditional_27_For_2_For_13_Template, 1, 0, "div", 49, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "div", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(12);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c1));
  }
}
function DiscoverShopsComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275repeaterCreate(1, DiscoverShopsComponent_Conditional_27_For_2_Template, 15, 1, "div", 37, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.skeletonRows);
  }
}
function DiscoverShopsComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "mat-icon", 51);
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function DiscoverShopsComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "mat-icon", 51);
    \u0275\u0275text(2, "search_off");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Aucune boutique trouv\xE9e");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Essayez un autre terme de recherche ou une autre cat\xE9gorie.");
    \u0275\u0275elementEnd()();
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 54);
  }
  if (rf & 2) {
    const ctx_r10 = \u0275\u0275nextContext();
    const card_r10 = ctx_r10.$implicit;
    const eager_r12 = ctx_r10.eager;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.getBannerImage(card_r10))("alt", card_r10.info.name)("loading", eager_r12 ? "eager" : "lazy");
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 75);
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("src", card_r10.info.logo)("alt", card_r10.info.name);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 76);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(card_r10.info.logo || "\u{1F3EA}");
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275conditionalCreate(1, DiscoverShopsComponent_ng_template_30_Conditional_3_Conditional_1_Template, 1, 2, "img", 75)(2, DiscoverShopsComponent_ng_template_30_Conditional_3_Conditional_2_Template, 2, 1, "span", 76);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r0.getBannerBackground(card_r10));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isUrl(card_r10.info.logo) ? 1 : 2);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 56);
    \u0275\u0275text(1, "Inactif");
    \u0275\u0275elementEnd();
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 60);
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", card_r10.info.logo)("alt", card_r10.info.name);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(card_r10.info.logo || "\u{1F3EA}");
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_13_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Conditional_13_For_2_Template_span_click_0_listener($event) {
      const cat_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.selectCategory(cat_r14.name);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r14 = ctx.$implicit;
    \u0275\u0275styleProp("--%NS%cat-color", cat_r14.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r14.name, " ");
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275repeaterCreate(1, DiscoverShopsComponent_ng_template_30_Conditional_13_For_2_Template, 2, 3, "span", 77, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(card_r10.info.categories);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66)(1, "mat-icon");
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", card_r10.info.address, " ");
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_25_For_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275text(1);
    \u0275\u0275element(2, "br");
    \u0275\u0275text(3, "produits ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" +", card_r10.info.productCount - 4);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_25_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275element(1, "img", 80);
    \u0275\u0275conditionalCreate(2, DiscoverShopsComponent_ng_template_30_Conditional_25_For_1_Conditional_2_Template, 4, 1, "div", 81);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r15 = ctx.$implicit;
    const \u0275$index_210_r16 = ctx.$index;
    const card_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.thumbUrl(p_r15.image))("alt", p_r15.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_210_r16 === 3 && card_r10.info.productCount > 4 ? 2 : -1);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DiscoverShopsComponent_ng_template_30_Conditional_25_For_1_Template, 3, 3, "div", 79, _forTrack2);
  }
  if (rf & 2) {
    const card_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275repeater(card_r10.info.previewProducts);
  }
}
function DiscoverShopsComponent_ng_template_30_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "mat-icon");
    \u0275\u0275text(2, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Aucun produit");
    \u0275\u0275elementEnd()();
  }
}
function DiscoverShopsComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Template_div_click_0_listener() {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.visitShop(card_r10.info.slug));
    });
    \u0275\u0275elementStart(1, "div", 53);
    \u0275\u0275conditionalCreate(2, DiscoverShopsComponent_ng_template_30_Conditional_2_Template, 1, 3, "img", 54)(3, DiscoverShopsComponent_ng_template_30_Conditional_3_Template, 3, 3, "div", 55);
    \u0275\u0275conditionalCreate(4, DiscoverShopsComponent_ng_template_30_Conditional_4_Template, 2, 0, "div", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 57)(6, "div", 58)(7, "div", 59);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Template_div_click_7_listener($event) {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.visitShop(card_r10.info.slug, $event));
    });
    \u0275\u0275conditionalCreate(8, DiscoverShopsComponent_ng_template_30_Conditional_8_Template, 1, 2, "img", 60)(9, DiscoverShopsComponent_ng_template_30_Conditional_9_Template, 2, 1, "span", 61);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 62)(11, "h2", 63);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Template_h2_click_11_listener($event) {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.visitShop(card_r10.info.slug, $event));
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, DiscoverShopsComponent_ng_template_30_Conditional_13_Template, 3, 0, "div", 64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 65);
    \u0275\u0275conditionalCreate(15, DiscoverShopsComponent_ng_template_30_Conditional_15_Template, 4, 1, "span", 66);
    \u0275\u0275elementStart(16, "span", 67)(17, "strong");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 68)(21, "button", 69);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Template_button_click_21_listener($event) {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.carouselPrev(card_r10.info.slug, $event));
    });
    \u0275\u0275elementStart(22, "mat-icon");
    \u0275\u0275text(23, "chevron_left");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 70);
    \u0275\u0275conditionalCreate(25, DiscoverShopsComponent_ng_template_30_Conditional_25_Template, 2, 0)(26, DiscoverShopsComponent_ng_template_30_Conditional_26_Template, 5, 0, "div", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 72);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Template_button_click_27_listener($event) {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.carouselNext(card_r10.info.slug, $event));
    });
    \u0275\u0275elementStart(28, "mat-icon");
    \u0275\u0275text(29, "chevron_right");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "button", 73);
    \u0275\u0275listener("click", function DiscoverShopsComponent_ng_template_30_Template_button_click_30_listener($event) {
      const card_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.visitShop(card_r10.info.slug, $event));
    });
    \u0275\u0275text(31, " Visiter la boutique ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const card_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.getBannerImage(card_r10) ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(card_r10.info.status === "inactive" ? 4 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.isUrl(card_r10.info.logo) ? 8 : 9);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", card_r10.info.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r10.info.categories.length > 0 ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(card_r10.info.address ? 15 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r10.info.productCount);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" produit", card_r10.info.productCount > 1 ? "s" : "", " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("id", "carousel-" + card_r10.info.slug);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r10.info.previewProducts && card_r10.info.previewProducts.length > 0 ? 25 : 26);
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 84);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", ctx_r0.countryFlagUrl())("alt", ctx_r0.countryName() || "");
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 85);
    \u0275\u0275text(1, "\u{1F3E0}");
    \u0275\u0275elementEnd();
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 88);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.countryName());
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_0_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 90);
  }
  if (rf & 2) {
    const card_r17 = ctx.$implicit;
    const \u0275$index_266_r18 = ctx.$index;
    \u0275\u0275nextContext(3);
    const shopCardTpl_r19 = \u0275\u0275reference(31);
    \u0275\u0275property("ngTemplateOutlet", shopCardTpl_r19)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c2, card_r17, \u0275$index_266_r18 < 3));
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 83);
    \u0275\u0275conditionalCreate(2, DiscoverShopsComponent_Conditional_32_Conditional_0_Conditional_2_Template, 1, 2, "img", 84)(3, DiscoverShopsComponent_Conditional_32_Conditional_0_Conditional_3_Template, 2, 0, "span", 85);
    \u0275\u0275elementStart(4, "div", 86)(5, "h2", 87);
    \u0275\u0275text(6, "Boutiques pr\xE8s de chez vous");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, DiscoverShopsComponent_Conditional_32_Conditional_0_Conditional_7_Template, 2, 1, "span", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 89);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 23);
    \u0275\u0275repeaterCreate(11, DiscoverShopsComponent_Conditional_32_Conditional_0_For_12_Template, 1, 5, "ng-container", 90, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.countryFlagUrl() ? 2 : 3);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.countryName() ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.localShops().length);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.localShops());
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 91);
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_1_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 90);
  }
  if (rf & 2) {
    const card_r20 = ctx.$implicit;
    const \u0275$index_290_r21 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext(3);
    const shopCardTpl_r19 = \u0275\u0275reference(31);
    \u0275\u0275property("ngTemplateOutlet", shopCardTpl_r19)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c2, card_r20, !ctx_r0.hasLocalShops() && \u0275$index_290_r21 < 3));
  }
}
function DiscoverShopsComponent_Conditional_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 82);
    \u0275\u0275conditionalCreate(1, DiscoverShopsComponent_Conditional_32_Conditional_1_Conditional_1_Template, 1, 0, "div", 91);
    \u0275\u0275elementStart(2, "div", 83)(3, "span", 85);
    \u0275\u0275text(4, "\u{1F30D}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 86)(6, "h2", 87);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 89);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 23);
    \u0275\u0275repeaterCreate(11, DiscoverShopsComponent_Conditional_32_Conditional_1_For_12_Template, 1, 5, "ng-container", 90, _forTrack3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.hasLocalShops() ? 1 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.hasLocalShops() ? "D\xE9couvrez d'autres boutiques" : "Toutes les boutiques", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.otherShops().length);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.otherShops());
  }
}
function DiscoverShopsComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DiscoverShopsComponent_Conditional_32_Conditional_0_Template, 13, 3, "div", 82);
    \u0275\u0275conditionalCreate(1, DiscoverShopsComponent_Conditional_32_Conditional_1_Template, 13, 3, "div", 82);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.hasLocalShops() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.otherShops().length > 0 ? 1 : -1);
  }
}
function DiscoverShopsComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "span", 92)(2, "span", 92)(3, "span", 92);
    \u0275\u0275elementEnd();
  }
}
function toPublicShopInfo(shop) {
  return {
    id: shop.id,
    name: shop.name,
    slug: shop.slug,
    address: shop.address,
    logo: shop.logo,
    coverColor: shop.coverColor,
    countryCode: "",
    country: "",
    productCount: shop.productCount,
    status: shop.status,
    categories: [],
    previewProducts: []
  };
}
var DiscoverShopsComponent = class _DiscoverShopsComponent {
  constructor() {
    this.publicShopService = inject(PublicShopService);
    this.adminService = inject(AdminService);
    this.authService = inject(AuthService);
    this.countryService = inject(CountryService);
    this.router = inject(Router);
    this.seo = inject(SeoService);
    this.loading = signal(
      true,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loadingMore = signal(
      false,
      ...ngDevMode ? [{ debugName: "loadingMore" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reloading = signal(
      false,
      ...ngDevMode ? [{ debugName: "reloading" }] : (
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
    this.shops = signal(
      [],
      ...ngDevMode ? [{ debugName: "shops" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allCategories = signal(
      [],
      ...ngDevMode ? [{ debugName: "allCategories" }] : (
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
    this.activeCategory = signal(
      "all",
      ...ngDevMode ? [{ debugName: "activeCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasMore = signal(
      false,
      ...ngDevMode ? [{ debugName: "hasMore" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.skeletonRows = Array(6).fill(0);
    this.detectedCountryCode = computed(
      () => this.countryService.detectedDialCode(),
      ...ngDevMode ? [{ debugName: "detectedCountryCode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countryName = computed(
      () => this.countryService.countryName(),
      ...ngDevMode ? [{ debugName: "countryName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countryFlag = computed(
      () => this.countryService.flagEmoji(),
      ...ngDevMode ? [{ debugName: "countryFlag" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countryFlagUrl = computed(
      () => this.countryService.flagImageUrl(),
      ...ngDevMode ? [{ debugName: "countryFlagUrl" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allCountries = this.countryService.allCountries;
    this.showCountrySelector = signal(
      false,
      ...ngDevMode ? [{ debugName: "showCountrySelector" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.localShops = computed(
      () => {
        const code = this.detectedCountryCode();
        if (!code)
          return [];
        return this.shops().filter((s) => s.info.countryCode === code);
      },
      ...ngDevMode ? [{ debugName: "localShops" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.otherShops = computed(
      () => {
        const code = this.detectedCountryCode();
        if (!code)
          return this.shops();
        return this.shops().filter((s) => s.info.countryCode !== code);
      },
      ...ngDevMode ? [{ debugName: "otherShops" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasLocalShops = computed(
      () => this.localShops().length > 0,
      ...ngDevMode ? [{ debugName: "hasLocalShops" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentPage = 1;
    this.searchTimer = null;
    this.observer = null;
  }
  ngOnInit() {
    this.seo.setTitle("D\xE9couvrir les boutiques | JeCr\xE9eMaBoutique");
    this.seo.setDescription("Parcourez toutes les boutiques en ligne disponibles sur JeCr\xE9eMaBoutique et d\xE9couvrez leurs produits.");
    this.seo.setCanonical("https://www.jecreemaboutique.com/shops");
    this.publicShopService.invalidateCategoriesCache();
    this.loadCategories();
    this.loading.set(true);
    this.countryService.init().subscribe((dialCode) => {
      if (dialCode && !this.loading()) {
        this.loadShops(false);
      }
    });
    this.loadShops(true);
  }
  ngAfterViewInit() {
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && this.hasMore() && !this.loadingMore() && !this.loading()) {
        this.loadMoreShops();
      }
    }, { rootMargin: "400px" });
    this.observer.observe(this.sentinelRef.nativeElement);
  }
  ngOnDestroy() {
    if (this.searchTimer)
      clearTimeout(this.searchTimer);
    this.observer?.disconnect();
    this.seo.reset();
  }
  // ── Catégories ────────────────────────────────────────────────────────────
  loadCategories() {
    this.publicShopService.getPublicCategories().subscribe({
      next: (cats) => this.allCategories.set(cats),
      error: () => {
      }
    });
  }
  // ── Chargement initial / rechargement (reset page 1) ─────────────────────
  loadShops(firstLoad = false) {
    this.currentPage = 1;
    firstLoad ? this.loading.set(true) : this.reloading.set(true);
    this.error.set(null);
    this.fetchPage(1).subscribe({
      next: (response) => {
        this.shops.set(response.shops.map((s) => ({ info: s })));
        this.hasMore.set(response.hasMore);
        this.loading.set(false);
        this.reloading.set(false);
      },
      error: () => {
        this.error.set("Impossible de charger les boutiques.");
        this.loading.set(false);
        this.reloading.set(false);
      }
    });
  }
  // ── Chargement page suivante ──────────────────────────────────────────────
  loadMoreShops() {
    if (!this.hasMore() || this.loadingMore())
      return;
    this.loadingMore.set(true);
    const nextPage = this.currentPage + 1;
    this.fetchPage(nextPage).subscribe({
      next: (response) => {
        this.shops.update((list) => [...list, ...response.shops.map((s) => ({ info: s }))]);
        this.hasMore.set(response.hasMore);
        this.currentPage = nextPage;
        this.loadingMore.set(false);
      },
      error: () => {
        this.loadingMore.set(false);
      }
    });
  }
  // ── Requête commune ───────────────────────────────────────────────────────
  fetchPage(page) {
    const search = this.searchQuery().trim();
    const category = this.activeCategory() !== "all" ? this.activeCategory() : "";
    const countryCode = this.detectedCountryCode() ?? void 0;
    return this.publicShopService.getShopsList({ search, category, page, limit: 25, countryCode }).pipe(catchError(() => {
      if (page === 1 && this.authService.isLoggedIn()) {
        return this.adminService.getShops({ search, status: "active", limit: 50 }).pipe(map((data) => ({
          shops: data.shops.map(toPublicShopInfo),
          page: 1,
          limit: 50,
          totalPages: 1,
          totalItems: data.shops.length,
          hasMore: false
        })));
      }
      return of({
        shops: [],
        page,
        limit: 25,
        totalPages: 0,
        totalItems: 0,
        hasMore: false
      });
    }));
  }
  // ── Actions utilisateur ───────────────────────────────────────────────────
  onSearch(value) {
    this.searchQuery.set(value);
    if (this.searchTimer)
      clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.loadShops(false), 420);
  }
  clearSearch() {
    this.searchQuery.set("");
    if (this.searchTimer)
      clearTimeout(this.searchTimer);
    this.loadShops(false);
  }
  selectCategory(cat) {
    this.activeCategory.set(cat);
    this.loadShops(false);
  }
  visitShop(slug, event) {
    event?.stopPropagation();
    this.router.navigate(["/shop", slug], { queryParams: { source: "discover" } });
  }
  carouselNext(shopSlug, event) {
    event.stopPropagation();
    document.getElementById(`carousel-${shopSlug}`)?.scrollBy({ left: 140, behavior: "smooth" });
  }
  carouselPrev(shopSlug, event) {
    event.stopPropagation();
    document.getElementById(`carousel-${shopSlug}`)?.scrollBy({ left: -140, behavior: "smooth" });
  }
  // ── Sélecteur de pays ─────────────────────────────────────────────────────
  toggleCountrySelector() {
    this.showCountrySelector.update((v) => !v);
  }
  closeCountrySelector() {
    this.showCountrySelector.set(false);
  }
  /** Change le pays manuellement : sauvegarde + rechargement des boutiques. */
  selectCountry(dialCode) {
    this.countryService.setCountryByDialCode(dialCode);
    this.showCountrySelector.set(false);
    this.loadShops(false);
  }
  // ── Helpers ───────────────────────────────────────────────────────────────
  isUrl(value) {
    return !!value && (value.startsWith("http") || value.startsWith("data:"));
  }
  getBannerImage(card) {
    const url = card.info.previewProducts?.find((p) => this.isUrl(p.image))?.image ?? "";
    return cloudinaryThumb(url, 400, 240);
  }
  thumbUrl(url) {
    return cloudinaryThumb(url, 120, 120);
  }
  getBannerBackground(card) {
    const color = card.info.coverColor || "#008060";
    return `linear-gradient(135deg, ${color}dd, ${color}88)`;
  }
  static {
    this.\u0275fac = function DiscoverShopsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DiscoverShopsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DiscoverShopsComponent, selectors: [["app-discover-shops"]], viewQuery: function DiscoverShopsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sentinelRef = _t.first);
      }
    }, decls: 36, vars: 15, consts: [["shopCardTpl", ""], ["infiniteSentinel", ""], [1, "discover-page"], [1, "page-header"], [1, "header-left"], [1, "page-title"], [1, "page-subtitle"], [1, "country-selector-wrap"], ["matRipple", "", 1, "country-selector-btn", 3, "click"], ["alt", "", "loading", "lazy", 1, "btn-flag-img", 3, "src"], [1, "loc-icon"], [1, "country-label"], [1, "arrow-icon"], ["role", "listbox", "aria-label", "Choisir un pays", 1, "country-dropdown"], [1, "header-right"], [1, "search-box"], [1, "search-icon"], ["type", "text", "placeholder", "Rechercher une boutique...", 1, "search-input", 3, "input", "value"], [1, "clear-btn"], [1, "dropdown-backdrop"], [1, "category-bar"], [1, "reload-bar-wrap"], [1, "content-area"], [1, "shops-grid"], [1, "state-center"], [1, "infinite-sentinel"], [1, "loading-more"], ["role", "option", 1, "country-option", 3, "active"], ["role", "option", 1, "country-option", 3, "click"], ["loading", "lazy", 1, "opt-flag-img", 3, "src", "alt"], [1, "check-icon"], [1, "clear-btn", 3, "click"], [1, "dropdown-backdrop", 3, "click"], ["matRipple", "", 1, "cat-tab", 3, "click"], ["matRipple", "", 1, "cat-tab", 3, "active"], [1, "cat-count"], [1, "reload-bar-inner"], [1, "skel-product-card"], [1, "skel-banner"], [1, "skel-product-info"], [1, "skel-identity"], [1, "skel-block", "skel-circle"], [1, "skel-text-col"], [1, "skel-line", "skel-prod-name"], [1, "skel-line", "skel-prod-desc"], [1, "skel-stats"], [1, "skel-line", "skel-w50"], [1, "skel-line", "skel-w30"], [1, "skel-carousel-row"], [1, "skel-block", "skel-thumb"], [1, "skel-block", "skel-btn"], [1, "state-icon"], [1, "shop-card", 3, "click"], [1, "card-banner"], [1, "banner-img", 3, "src", "alt", "loading"], [1, "banner-gradient", 3, "background"], [1, "inactive-overlay"], [1, "card-body"], [1, "card-identity"], [1, "shop-logo", 3, "click"], [3, "src", "alt"], [1, "logo-emoji"], [1, "shop-meta"], [1, "shop-name", 3, "click"], [1, "categories-row"], [1, "card-stats"], [1, "stat-loc"], [1, "stat-count"], [1, "carousel-wrapper"], [1, "carousel-btn", "carousel-prev", 3, "click"], [1, "carousel-track", 3, "id"], [1, "no-products"], [1, "carousel-btn", "carousel-next", 3, "click"], ["matRipple", "", 1, "visit-btn", 3, "click"], [1, "banner-gradient"], [1, "banner-logo-img", 3, "src", "alt"], [1, "banner-logo-big"], [1, "category-badge", 3, "--%NS%cat-color"], [1, "category-badge", 3, "click"], [1, "carousel-item"], ["loading", "lazy", 3, "src", "alt"], [1, "more-overlay"], [1, "shops-section"], [1, "section-header"], ["loading", "lazy", 1, "section-flag-img", 3, "src", "alt"], [1, "section-emoji"], [1, "section-info"], [1, "section-title"], [1, "section-subtitle"], [1, "section-count"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "section-divider"], [1, "lm-dot"]], template: function DiscoverShopsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2);
        \u0275\u0275element(1, "app-landing-nav");
        \u0275\u0275elementStart(2, "div", 3)(3, "div", 4)(4, "h1", 5);
        \u0275\u0275text(5, "D\xE9couvrir les boutiques");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "p", 6);
        \u0275\u0275text(7, "Parcourez toutes les boutiques disponibles sur notre plateforme");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 7)(9, "button", 8);
        \u0275\u0275listener("click", function DiscoverShopsComponent_Template_button_click_9_listener() {
          return ctx.toggleCountrySelector();
        });
        \u0275\u0275conditionalCreate(10, DiscoverShopsComponent_Conditional_10_Template, 1, 1, "img", 9)(11, DiscoverShopsComponent_Conditional_11_Template, 2, 0, "mat-icon", 10);
        \u0275\u0275elementStart(12, "span", 11);
        \u0275\u0275text(13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "mat-icon", 12);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(16, DiscoverShopsComponent_Conditional_16_Template, 3, 0, "div", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 14)(18, "div", 15)(19, "mat-icon", 16);
        \u0275\u0275text(20, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "input", 17);
        \u0275\u0275listener("input", function DiscoverShopsComponent_Template_input_input_21_listener($event) {
          return ctx.onSearch($event.target.value);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(22, DiscoverShopsComponent_Conditional_22_Template, 3, 0, "button", 18);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(23, DiscoverShopsComponent_Conditional_23_Template, 1, 0, "div", 19);
        \u0275\u0275conditionalCreate(24, DiscoverShopsComponent_Conditional_24_Template, 5, 2, "div", 20);
        \u0275\u0275conditionalCreate(25, DiscoverShopsComponent_Conditional_25_Template, 2, 0, "div", 21);
        \u0275\u0275elementStart(26, "div", 22);
        \u0275\u0275conditionalCreate(27, DiscoverShopsComponent_Conditional_27_Template, 3, 0, "div", 23);
        \u0275\u0275conditionalCreate(28, DiscoverShopsComponent_Conditional_28_Template, 5, 1, "div", 24);
        \u0275\u0275conditionalCreate(29, DiscoverShopsComponent_Conditional_29_Template, 7, 0, "div", 24);
        \u0275\u0275template(30, DiscoverShopsComponent_ng_template_30_Template, 32, 10, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275conditionalCreate(32, DiscoverShopsComponent_Conditional_32_Template, 2, 2);
        \u0275\u0275elementStart(33, "div", 25, 1);
        \u0275\u0275conditionalCreate(35, DiscoverShopsComponent_Conditional_35_Template, 4, 0, "div", 26);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275attribute("aria-expanded", ctx.showCountrySelector());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.countryFlagUrl() ? 10 : 11);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.countryName() || "D\xE9tecter ma position", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.showCountrySelector() ? "expand_less" : "expand_more", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showCountrySelector() ? 16 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275property("value", ctx.searchQuery());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.searchQuery() ? 22 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showCountrySelector() ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.allCategories().length > 0 ? 24 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.reloading() ? 25 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 27 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 28 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.loading() && !ctx.error() && ctx.shops().length === 0 ? 29 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.loading() && ctx.shops().length > 0 ? 32 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loadingMore() ? 35 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon, MatRippleModule, MatRipple, NgTemplateOutlet, LandingNavComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.skel-block[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.skel-line[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 6px;\n  height: 12px;\n}\n.discover-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: var(--%NS%bg-main);\n  padding: 0 0 56px;\n  font-family: var(--%NS%font-body);\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 32px 32px 20px;\n  background: var(--%NS%bg-card);\n  border-bottom: 1px solid var(--%NS%border);\n}\n@media (max-width: 768px) {\n  .page-header[_ngcontent-%COMP%] {\n    padding: 20px 16px 16px;\n    flex-direction: column;\n  }\n}\n.header-left[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.page-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--%NS%text-primary);\n  margin: 0 0 4px;\n}\n@media (max-width: 768px) {\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n.page-subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%text-secondary);\n  margin: 0;\n}\n.header-right[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.search-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--%NS%input-bg);\n  border: 1px solid var(--%NS%input-border);\n  border-radius: var(--%NS%input-radius);\n  padding: 0 14px;\n  min-height: 44px;\n  width: 280px;\n  transition: var(--%NS%input-transition);\n}\n.search-box[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover);\n}\n.search-box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%input-border-focus);\n  box-shadow: var(--%NS%input-focus-ring);\n}\n@media (max-width: 768px) {\n  .search-box[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.search-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: var(--%NS%text-muted);\n  flex-shrink: 0;\n}\n.search-input[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-size: 14px;\n  font-family: var(--%NS%font-body);\n  color: var(--%NS%text-primary);\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%text-muted);\n}\n.clear-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--%NS%text-muted);\n  padding: 0;\n}\n.clear-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.clear-btn[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-primary);\n}\n.category-bar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 16px 32px;\n  background: var(--%NS%bg-card);\n  border-bottom: 1px solid var(--%NS%border);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.category-bar[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n@media (max-width: 768px) {\n  .category-bar[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n    flex-wrap: nowrap;\n  }\n}\n.cat-tab[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 7px 16px;\n  border: 1.5px solid var(--%NS%border);\n  border-radius: 20px;\n  background: var(--%NS%bg-card);\n  font-size: 13px;\n  font-weight: 600;\n  font-family: var(--%NS%font-body);\n  color: var(--%NS%text-secondary);\n  cursor: pointer;\n  white-space: nowrap;\n  transition: var(--%NS%transition);\n  flex-shrink: 0;\n}\n.cat-tab[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary);\n  color: var(--%NS%primary);\n}\n.cat-tab.active[_ngcontent-%COMP%] {\n  background: var(--%NS%primary);\n  border-color: var(--%NS%primary);\n  color: #fff;\n  box-shadow: var(--%NS%shadow-sm);\n}\n.cat-count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  margin-left: 6px;\n  border-radius: 9px;\n  font-size: 10px;\n  font-weight: 700;\n  background: rgba(0, 0, 0, 0.08);\n  color: inherit;\n}\n.active[_ngcontent-%COMP%]   .cat-count[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.25);\n}\n.reload-bar-wrap[_ngcontent-%COMP%] {\n  height: 3px;\n  background: var(--%NS%border);\n  overflow: hidden;\n  margin: 0 32px;\n  border-radius: 2px;\n}\n@media (max-width: 768px) {\n  .reload-bar-wrap[_ngcontent-%COMP%] {\n    margin: 0 16px;\n  }\n}\n.reload-bar-inner[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--%NS%primary);\n  border-radius: 2px;\n  animation: _ngcontent-%COMP%_reload-slide 1.4s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_reload-slide {\n  0% {\n    transform: translateX(-100%);\n    width: 60%;\n  }\n  50% {\n    transform: translateX(80%);\n    width: 60%;\n  }\n  100% {\n    transform: translateX(200%);\n    width: 60%;\n  }\n}\n.content-area[_ngcontent-%COMP%] {\n  padding: 28px 32px;\n}\n@media (max-width: 768px) {\n  .content-area[_ngcontent-%COMP%] {\n    padding: 16px 5px;\n  }\n}\n.infinite-sentinel[_ngcontent-%COMP%] {\n  height: 1px;\n  margin-top: 24px;\n}\n.loading-more[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 24px 0 8px;\n}\n.lm-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--%NS%primary);\n  opacity: 0.3;\n  animation: _ngcontent-%COMP%_lm-bounce 1.2s ease-in-out infinite;\n}\n.lm-dot[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0s;\n}\n.lm-dot[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.lm-dot[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.4s;\n}\n@keyframes _ngcontent-%COMP%_lm-bounce {\n  0%, 80%, 100% {\n    transform: scale(0.7);\n    opacity: 0.3;\n  }\n  40% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n}\n.shops-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 20px;\n}\n@media (max-width: 1600px) {\n  .shops-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, 1fr);\n  }\n}\n@media (max-width: 1200px) {\n  .shops-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 860px) {\n  .shops-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n}\n@media (max-width: 480px) {\n  .shops-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 8px;\n  }\n}\n@media (max-width: 375px) {\n  .shops-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n}\n.shop-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-md);\n  box-shadow: var(--%NS%shadow-card);\n  border: 1px solid var(--%NS%border);\n  overflow: hidden;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.shop-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--%NS%shadow-md);\n}\n.card-banner[_ngcontent-%COMP%] {\n  position: relative;\n  height: 180px;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n@media (max-width: 768px) {\n  .card-banner[_ngcontent-%COMP%] {\n    height: 160px;\n  }\n}\n.banner-skel[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 0;\n}\n.banner-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.shop-card[_ngcontent-%COMP%]:hover   .banner-img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.banner-gradient[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.banner-logo-big[_ngcontent-%COMP%] {\n  font-size: 52px;\n  opacity: 0.9;\n}\n.banner-logo-img[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 3px solid rgba(255, 255, 255, 0.6);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);\n}\n.inactive-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(28, 28, 30, 0.55);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 700;\n  font-family: var(--%NS%font-display);\n  color: #fff;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  flex: 1;\n}\n.card-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: -44px;\n  position: relative;\n  z-index: 1;\n}\n.shop-logo[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--%NS%bg-card);\n  border: 3px solid var(--%NS%bg-card);\n  box-shadow: var(--%NS%shadow-card);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  cursor: pointer;\n}\n.shop-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.shop-logo[_ngcontent-%COMP%]   .logo-emoji[_ngcontent-%COMP%] {\n  font-size: 26px;\n}\n.shop-meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding-top: 20px;\n}\n.shop-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--%NS%text-primary);\n  margin: 0 0 5px;\n  cursor: pointer;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  transition: color 0.15s;\n}\n.shop-name[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%primary);\n}\n.categories-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 5px;\n  overflow-x: auto;\n  scrollbar-width: none;\n  padding-bottom: 2px;\n  flex-wrap: nowrap;\n}\n.categories-row[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.category-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 3px 10px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--%NS%cat-color, var(--%NS%primary)) 12%, transparent);\n  border: 1px solid color-mix(in srgb, var(--%NS%cat-color, var(--%NS%primary)) 30%, transparent);\n  color: var(--%NS%cat-color, var(--%NS%primary));\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.skel-badge[_ngcontent-%COMP%] {\n  height: 20px;\n  width: 68px;\n  border-radius: 12px !important;\n  flex-shrink: 0;\n}\n.skel-badge--sm[_ngcontent-%COMP%] {\n  width: 48px;\n}\n.card-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.stat-loc[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 12px;\n  color: var(--%NS%text-secondary);\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.stat-loc[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  color: var(--%NS%text-muted);\n  flex-shrink: 0;\n}\n.stat-count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--%NS%text-secondary);\n  flex-shrink: 0;\n}\n.stat-count[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%text-primary);\n  font-weight: 700;\n}\n.carousel-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.carousel-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  overflow: hidden;\n  flex: 1;\n  scroll-snap-type: x mandatory;\n  scroll-behavior: smooth;\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.carousel-track[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.carousel-item[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: var(--%NS%radius-sm);\n  overflow: hidden;\n  flex-shrink: 0;\n  scroll-snap-align: start;\n  position: relative;\n  background: var(--%NS%bg-main);\n}\n.carousel-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n@media (max-width: 640px) {\n  .carousel-item[_ngcontent-%COMP%] {\n    width: 72px;\n    height: 72px;\n  }\n}\n.more-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(28, 28, 30, 0.62);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  font-size: 11px;\n  font-weight: 800;\n  font-family: var(--%NS%font-display);\n  line-height: 1.3;\n  border-radius: var(--%NS%radius-sm);\n}\n.carousel-skel[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: var(--%NS%radius-sm) !important;\n  flex-shrink: 0;\n  scroll-snap-align: start;\n}\n@media (max-width: 640px) {\n  .carousel-skel[_ngcontent-%COMP%] {\n    width: 72px;\n    height: 72px;\n  }\n}\n.carousel-btn[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 1.5px solid var(--%NS%border);\n  background: var(--%NS%bg-card);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: var(--%NS%transition);\n  box-shadow: var(--%NS%shadow-sm);\n}\n.carousel-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: var(--%NS%text-secondary);\n}\n.carousel-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%primary);\n  border-color: var(--%NS%primary);\n}\n.carousel-btn[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.no-products[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  padding: 12px 0;\n  color: var(--%NS%text-muted);\n  font-size: 11px;\n}\n.no-products[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px !important;\n  width: 20px !important;\n  height: 20px !important;\n}\n.visit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border: none;\n  border-radius: var(--%NS%radius-sm);\n  background: var(--%NS%primary);\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n  margin-top: auto;\n  box-shadow: 0 4px 12px rgba(232, 82, 26, 0.3);\n}\n.visit-btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%primary-dark);\n  box-shadow: 0 6px 18px rgba(232, 82, 26, 0.4);\n}\n.visit-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.state-center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 80px 24px;\n  text-align: center;\n  color: var(--%NS%text-secondary);\n}\n.state-center[_ngcontent-%COMP%]   .state-icon[_ngcontent-%COMP%] {\n  font-size: 56px !important;\n  width: 56px !important;\n  height: 56px !important;\n  color: var(--%NS%border);\n  margin-bottom: 16px;\n}\n.state-center[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--%NS%text-primary);\n  margin: 0 0 8px;\n}\n.state-center[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 0;\n}\n.skel-product-card[_ngcontent-%COMP%] {\n  background: var(--%NS%bg-card);\n  border-radius: var(--%NS%radius-md);\n  border: 1px solid var(--%NS%border);\n  box-shadow: var(--%NS%shadow-card);\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.skel-banner[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 180px;\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n}\n.skel-product-info[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.skel-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: -20px;\n}\n.skel-circle[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 50% !important;\n  flex-shrink: 0;\n  border: 3px solid var(--%NS%bg-card);\n}\n.skel-text-col[_ngcontent-%COMP%] {\n  flex: 1;\n  padding-top: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-prod-name[_ngcontent-%COMP%] {\n  width: 70%;\n  height: 14px;\n}\n.skel-prod-desc[_ngcontent-%COMP%] {\n  width: 50%;\n}\n.skel-w50[_ngcontent-%COMP%] {\n  width: 50%;\n}\n.skel-w30[_ngcontent-%COMP%] {\n  width: 30%;\n}\n.skel-stats[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n.skel-carousel-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.skel-thumb[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: var(--%NS%radius-sm) !important;\n  flex-shrink: 0;\n}\n.skel-btn[_ngcontent-%COMP%] {\n  height: 42px;\n  border-radius: var(--%NS%radius-sm) !important;\n  width: 100%;\n}\n.country-selector-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  display: inline-flex;\n  margin-top: 14px;\n}\n.country-selector-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border: 1.5px solid var(--%NS%border);\n  border-radius: 24px;\n  background: var(--%NS%bg-card);\n  font-size: 13px;\n  font-weight: 600;\n  font-family: var(--%NS%font-body);\n  color: var(--%NS%text-primary);\n  cursor: pointer;\n  transition: var(--%NS%transition);\n  white-space: nowrap;\n}\n.country-selector-btn[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary);\n  color: var(--%NS%primary);\n}\n.country-selector-btn[_ngcontent-%COMP%]   .btn-flag-img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 18px;\n  border-radius: 3px;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n.country-selector-btn[_ngcontent-%COMP%]   .loc-icon[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  color: var(--%NS%primary);\n  flex-shrink: 0;\n}\n.country-selector-btn[_ngcontent-%COMP%]   .country-label[_ngcontent-%COMP%] {\n  max-width: 180px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.country-selector-btn[_ngcontent-%COMP%]   .arrow-icon[_ngcontent-%COMP%] {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: var(--%NS%text-muted);\n  flex-shrink: 0;\n  transition: transform 0.2s;\n}\n.country-selector-btn[aria-expanded=true][_ngcontent-%COMP%] {\n  border-color: var(--%NS%primary);\n  background: color-mix(in srgb, var(--%NS%primary) 6%, var(--%NS%bg-card));\n}\n.dropdown-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1;\n  background: transparent;\n}\n.country-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 0;\n  min-width: 220px;\n  max-height: 320px;\n  overflow-y: auto;\n  background: var(--%NS%bg-card);\n  border: 1.5px solid var(--%NS%border);\n  border-radius: var(--%NS%radius-md);\n  box-shadow: var(--%NS%shadow-md);\n  scrollbar-width: thin;\n  scrollbar-color: var(--%NS%border) transparent;\n}\n.country-dropdown[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.country-dropdown[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.country-dropdown[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: var(--%NS%border);\n  border-radius: 2px;\n}\n.country-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  background: transparent;\n  font-size: 13px;\n  font-family: var(--%NS%font-body);\n  color: var(--%NS%text-primary);\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.country-option[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-main);\n}\n.country-option.active[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  font-weight: 700;\n  background: color-mix(in srgb, var(--%NS%primary) 8%, transparent);\n}\n.country-option[_ngcontent-%COMP%]   .opt-flag-img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 18px;\n  border-radius: 3px;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n.country-option[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.country-option[_ngcontent-%COMP%]   .check-icon[_ngcontent-%COMP%] {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  color: var(--%NS%primary);\n  margin-left: auto;\n}\n.shops-section[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n}\n.section-emoji[_ngcontent-%COMP%] {\n  font-size: 28px;\n  flex-shrink: 0;\n  line-height: 1;\n}\n.section-flag-img[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 36px;\n  border-radius: 5px;\n  object-fit: cover;\n  flex-shrink: 0;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);\n}\n.section-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.section-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--%NS%text-primary);\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .section-title[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.section-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--%NS%text-secondary);\n  font-weight: 500;\n  margin-top: 2px;\n  display: block;\n}\n.section-count[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 28px;\n  height: 28px;\n  padding: 0 8px;\n  background: color-mix(in srgb, var(--%NS%primary) 12%, transparent);\n  color: var(--%NS%primary);\n  border-radius: 14px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.section-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: var(--%NS%border);\n  margin: 32px 0 28px;\n  border-radius: 1px;\n}\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100%;\n}\n.discover-page[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  margin: 0;\n  padding: calc(60px + var(--%NS%statusbar-inset, 0px)) 0 calc(56px + env(safe-area-inset-bottom, 0px));\n  overflow-x: clip;\n  box-sizing: border-box;\n}\napp-landing-nav[_ngcontent-%COMP%] {\n  display: block;\n  position: relative;\n  width: 100%;\n  min-height: 60px;\n  z-index: 1000;\n}\n.page-header[_ngcontent-%COMP%] {\n  position: relative;\n  margin-top: 0;\n}\n@media (max-width: 768px) {\n  .discover-page[_ngcontent-%COMP%] {\n    width: 100%;\n    overflow-x: clip;\n  }\n}\n/*# sourceMappingURL=discover-shops.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DiscoverShopsComponent, [{
    type: Component,
    args: [{ selector: "app-discover-shops", standalone: true, imports: [MatIconModule, MatRippleModule, NgTemplateOutlet, LandingNavComponent], changeDetection: ChangeDetectionStrategy.Eager, template: `
<div class="discover-page">
  <app-landing-nav></app-landing-nav>

  <!-- \u2500\u2500 PAGE HEADER \u2500\u2500 -->
  <div class="page-header">
    <div class="header-left">
      <h1 class="page-title">D\xE9couvrir les boutiques</h1>
      <p class="page-subtitle">Parcourez toutes les boutiques disponibles sur notre plateforme</p>

      <!-- \u2500\u2500 S\xE9lecteur de pays \u2500\u2500 -->
      <div class="country-selector-wrap">
        <button class="country-selector-btn" (click)="toggleCountrySelector()" matRipple
                [attr.aria-expanded]="showCountrySelector()">
          @if (countryFlagUrl()) {
            <img class="btn-flag-img" [src]="countryFlagUrl()!" alt="" loading="lazy" />
          } @else {
            <mat-icon class="loc-icon">location_on</mat-icon>
          }
          <span class="country-label">
            {{ countryName() || 'D\xE9tecter ma position' }}
          </span>
          <mat-icon class="arrow-icon">
            {{ showCountrySelector() ? 'expand_less' : 'expand_more' }}
          </mat-icon>
        </button>

        @if (showCountrySelector()) {
          <div class="country-dropdown" role="listbox" aria-label="Choisir un pays">
            @for (c of allCountries; track c.iso) {
              <button class="country-option"
                      role="option"
                      [class.active]="c.dialCode === detectedCountryCode()"
                      (click)="selectCountry(c.dialCode)">
                <img class="opt-flag-img"
                     [src]="'https://flagcdn.com/24x18/' + c.iso.toLowerCase() + '.png'"
                     [alt]="c.name"
                     loading="lazy" />
                {{ c.name }}
                @if (c.dialCode === detectedCountryCode()) {
                  <mat-icon class="check-icon">check</mat-icon>
                }
              </button>
            }
          </div>
        }
      </div>
    </div>

    <div class="header-right">
      <div class="search-box">
        <mat-icon class="search-icon">search</mat-icon>
        <input
          class="search-input"
          type="text"
          placeholder="Rechercher une boutique..."
          [value]="searchQuery()"
          (input)="onSearch($any($event.target).value)"
        />
        @if (searchQuery()) {
          <button class="clear-btn" (click)="clearSearch()">
            <mat-icon>close</mat-icon>
          </button>
        }
      </div>
    </div>
  </div>

  <!-- \u2500\u2500 Backdrop s\xE9lecteur pays \u2500\u2500 -->
  @if (showCountrySelector()) {
    <div class="dropdown-backdrop" (click)="closeCountrySelector()"></div>
  }

  <!-- \u2500\u2500 CATEGORY FILTER BAR \u2500\u2500 -->
  @if (allCategories().length > 0) {
    <div class="category-bar">
      <button
        class="cat-tab"
        [class.active]="activeCategory() === 'all'"
        (click)="selectCategory('all')"
        matRipple>
        Toutes les boutiques
      </button>
      @for (cat of allCategories(); track cat.name) {
        <button
          class="cat-tab"
          [class.active]="activeCategory() === cat.name"
          (click)="selectCategory(cat.name)"
          matRipple>
          {{ cat.name }}
          <span class="cat-count">{{ cat.count }}</span>
        </button>
      }
    </div>
  }

  <!-- \u2500\u2500 RELOADING BAR \u2500\u2500 -->
  @if (reloading()) {
    <div class="reload-bar-wrap">
      <div class="reload-bar-inner"></div>
    </div>
  }

  <!-- \u2500\u2500 CONTENT AREA \u2500\u2500 -->
  <div class="content-area">

    <!-- Skeletons (premier chargement) -->
    @if (loading()) {
      <div class="shops-grid">
        @for (row of skeletonRows; track $index) {
          <div class="skel-product-card">
            <div class="skel-banner"></div>
            <div class="skel-product-info">
              <div class="skel-identity">
                <div class="skel-block skel-circle"></div>
                <div class="skel-text-col">
                  <div class="skel-line skel-prod-name"></div>
                  <div class="skel-line skel-prod-desc"></div>
                </div>
              </div>
              <div class="skel-stats">
                <div class="skel-line skel-w50"></div>
                <div class="skel-line skel-w30"></div>
              </div>
              <div class="skel-carousel-row">
                @for (i of [0,1,2,3]; track i) {
                  <div class="skel-block skel-thumb"></div>
                }
              </div>
              <div class="skel-block skel-btn"></div>
            </div>
          </div>
        }
      </div>
    }

    <!-- Error state -->
    @if (error()) {
      <div class="state-center">
        <mat-icon class="state-icon">storefront</mat-icon>
        <h3>{{ error() }}</h3>
      </div>
    }

    <!-- Empty state -->
    @if (!loading() && !error() && shops().length === 0) {
      <div class="state-center">
        <mat-icon class="state-icon">search_off</mat-icon>
        <h3>Aucune boutique trouv\xE9e</h3>
        <p>Essayez un autre terme de recherche ou une autre cat\xE9gorie.</p>
      </div>
    }

    <!-- \u2500\u2500 Template r\xE9utilisable pour une carte boutique \u2500\u2500 -->
    <ng-template #shopCardTpl let-card let-eager="eager">
      <div class="shop-card" (click)="visitShop(card.info.slug)">

        <!-- \u2500\u2500 BANNER \u2500\u2500 -->
        <div class="card-banner">
          @if (getBannerImage(card)) {
            <img class="banner-img" [src]="getBannerImage(card)" [alt]="card.info.name" [loading]="eager ? 'eager' : 'lazy'" />
          } @else {
            <div class="banner-gradient" [style.background]="getBannerBackground(card)">
              @if (isUrl(card.info.logo)) {
                <img class="banner-logo-img" [src]="card.info.logo" [alt]="card.info.name" />
              } @else {
                <span class="banner-logo-big">{{ card.info.logo || '\u{1F3EA}' }}</span>
              }
            </div>
          }
          @if (card.info.status === 'inactive') {
            <div class="inactive-overlay">Inactif</div>
          }
        </div>

        <!-- \u2500\u2500 CARD BODY \u2500\u2500 -->
        <div class="card-body">

          <!-- Identity : logo + nom + cat\xE9gories -->
          <div class="card-identity">
            <div class="shop-logo" (click)="visitShop(card.info.slug, $event)">
              @if (isUrl(card.info.logo)) {
                <img [src]="card.info.logo" [alt]="card.info.name" />
              } @else {
                <span class="logo-emoji">{{ card.info.logo || '\u{1F3EA}' }}</span>
              }
            </div>
            <div class="shop-meta">
              <h2 class="shop-name" (click)="visitShop(card.info.slug, $event)">
                {{ card.info.name }}
              </h2>
              @if (card.info.categories.length > 0) {
                <div class="categories-row">
                  @for (cat of card.info.categories; track cat.name) {
                    <span
                      class="category-badge"
                      [style.--cat-color]="cat.color"
                      (click)="selectCategory(cat.name); $event.stopPropagation()">
                      {{ cat.name }}
                    </span>
                  }
                </div>
              }
            </div>
          </div>

          <!-- Stats -->
          <div class="card-stats">
            @if (card.info.address) {
              <span class="stat-loc">
                <mat-icon>location_on</mat-icon>
                {{ card.info.address }}
              </span>
            }
            <span class="stat-count">
              <strong>{{ card.info.productCount }}</strong>
              produit{{ card.info.productCount > 1 ? 's' : '' }}
            </span>
          </div>

          <!-- Carousel previewProducts -->
          <div class="carousel-wrapper">
            <button class="carousel-btn carousel-prev"
                    (click)="carouselPrev(card.info.slug, $event)">
              <mat-icon>chevron_left</mat-icon>
            </button>

            <div class="carousel-track" [id]="'carousel-' + card.info.slug">
              @if (card.info.previewProducts && card.info.previewProducts.length > 0) {
                @for (p of card.info.previewProducts; track p.id; let i = $index) {
                  <div class="carousel-item">
                    <img [src]="thumbUrl(p.image)" [alt]="p.name" loading="lazy" />
                    @if (i === 3 && card.info.productCount > 4) {
                      <div class="more-overlay">
                        +{{ card.info.productCount - 4 }}<br>produits
                      </div>
                    }
                  </div>
                }
              } @else {
                <div class="no-products">
                  <mat-icon>inventory_2</mat-icon>
                  <span>Aucun produit</span>
                </div>
              }
            </div>

            <button class="carousel-btn carousel-next"
                    (click)="carouselNext(card.info.slug, $event)">
              <mat-icon>chevron_right</mat-icon>
            </button>
          </div>

          <!-- Bouton visite -->
          <button class="visit-btn" (click)="visitShop(card.info.slug, $event)" matRipple>
            Visiter la boutique
          </button>

        </div>
      </div>
    </ng-template>

    <!-- \u2500\u2500 GRILLE AVEC SECTIONS PAR PAYS \u2500\u2500 -->
    @if (!loading() && shops().length > 0) {

      <!-- Section "Boutiques pr\xE8s de chez vous" -->
      @if (hasLocalShops()) {
        <div class="shops-section">
          <div class="section-header">
            @if (countryFlagUrl()) {
              <img class="section-flag-img" [src]="countryFlagUrl()!" [alt]="countryName() || ''" loading="lazy" />
            } @else {
              <span class="section-emoji">\u{1F3E0}</span>
            }
            <div class="section-info">
              <h2 class="section-title">Boutiques pr\xE8s de chez vous</h2>
              @if (countryName()) {
                <span class="section-subtitle">{{ countryName() }}</span>
              }
            </div>
            <span class="section-count">{{ localShops().length }}</span>
          </div>

          <div class="shops-grid">
            @for (card of localShops(); track card.info.id; let i = $index) {
              <ng-container
                [ngTemplateOutlet]="shopCardTpl"
                [ngTemplateOutletContext]="{ $implicit: card, eager: i < 3 }">
              </ng-container>
            }
          </div>
        </div>
      }

      <!-- Section "D\xE9couvrez d'autres boutiques" / "Toutes les boutiques" -->
      @if (otherShops().length > 0) {
        <div class="shops-section">
          @if (hasLocalShops()) {
            <div class="section-divider"></div>
          }
          <div class="section-header">
            <span class="section-emoji">\u{1F30D}</span>
            <div class="section-info">
              <h2 class="section-title">
                {{ hasLocalShops() ? 'D\xE9couvrez d\\'autres boutiques' : 'Toutes les boutiques' }}
              </h2>
            </div>
            <span class="section-count">{{ otherShops().length }}</span>
          </div>

          <div class="shops-grid">
            @for (card of otherShops(); track card.info.id; let i = $index) {
              <ng-container
                [ngTemplateOutlet]="shopCardTpl"
                [ngTemplateOutletContext]="{ $implicit: card, eager: !hasLocalShops() && i < 3 }">
              </ng-container>
            }
          </div>
        </div>
      }

    }

    <!-- \u2500\u2500 INFINITE SCROLL SENTINEL \u2500\u2500 -->
    <div #infiniteSentinel class="infinite-sentinel">
      @if (loadingMore()) {
        <div class="loading-more">
          <span class="lm-dot"></span>
          <span class="lm-dot"></span>
          <span class="lm-dot"></span>
        </div>
      }
    </div>

  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/shop/discover-shops/discover-shops.component.scss */\n:host {\n  display: block;\n}\n@keyframes shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.skel-block {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.skel-line {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 6px;\n  height: 12px;\n}\n.discover-page {\n  min-height: 100vh;\n  background: var(--bg-main);\n  padding: 0 0 56px;\n  font-family: var(--font-body);\n}\n.page-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 32px 32px 20px;\n  background: var(--bg-card);\n  border-bottom: 1px solid var(--border);\n}\n@media (max-width: 768px) {\n  .page-header {\n    padding: 20px 16px 16px;\n    flex-direction: column;\n  }\n}\n.header-left {\n  flex: 1;\n}\n.page-title {\n  font-family: var(--font-display);\n  font-size: 28px;\n  font-weight: 800;\n  color: var(--text-primary);\n  margin: 0 0 4px;\n}\n@media (max-width: 768px) {\n  .page-title {\n    font-size: 22px;\n  }\n}\n.page-subtitle {\n  font-size: 14px;\n  color: var(--text-secondary);\n  margin: 0;\n}\n.header-right {\n  flex-shrink: 0;\n}\n.search-box {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--input-bg);\n  border: 1px solid var(--input-border);\n  border-radius: var(--input-radius);\n  padding: 0 14px;\n  min-height: 44px;\n  width: 280px;\n  transition: var(--input-transition);\n}\n.search-box:hover {\n  border-color: var(--input-border-hover);\n}\n.search-box:focus-within {\n  border-color: var(--input-border-focus);\n  box-shadow: var(--input-focus-ring);\n}\n@media (max-width: 768px) {\n  .search-box {\n    width: 100%;\n  }\n}\n.search-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: var(--text-muted);\n  flex-shrink: 0;\n}\n.search-input {\n  flex: 1;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-size: 14px;\n  font-family: var(--font-body);\n  color: var(--text-primary);\n}\n.search-input::placeholder {\n  color: var(--text-muted);\n}\n.clear-btn {\n  display: flex;\n  align-items: center;\n  background: none;\n  border: none;\n  cursor: pointer;\n  color: var(--text-muted);\n  padding: 0;\n}\n.clear-btn mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n}\n.clear-btn:hover {\n  color: var(--text-primary);\n}\n.category-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 16px 32px;\n  background: var(--bg-card);\n  border-bottom: 1px solid var(--border);\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.category-bar::-webkit-scrollbar {\n  display: none;\n}\n@media (max-width: 768px) {\n  .category-bar {\n    padding: 12px 16px;\n    flex-wrap: nowrap;\n  }\n}\n.cat-tab {\n  display: inline-flex;\n  align-items: center;\n  padding: 7px 16px;\n  border: 1.5px solid var(--border);\n  border-radius: 20px;\n  background: var(--bg-card);\n  font-size: 13px;\n  font-weight: 600;\n  font-family: var(--font-body);\n  color: var(--text-secondary);\n  cursor: pointer;\n  white-space: nowrap;\n  transition: var(--transition);\n  flex-shrink: 0;\n}\n.cat-tab:hover {\n  border-color: var(--primary);\n  color: var(--primary);\n}\n.cat-tab.active {\n  background: var(--primary);\n  border-color: var(--primary);\n  color: #fff;\n  box-shadow: var(--shadow-sm);\n}\n.cat-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  margin-left: 6px;\n  border-radius: 9px;\n  font-size: 10px;\n  font-weight: 700;\n  background: rgba(0, 0, 0, 0.08);\n  color: inherit;\n}\n.active .cat-count {\n  background: rgba(255, 255, 255, 0.25);\n}\n.reload-bar-wrap {\n  height: 3px;\n  background: var(--border);\n  overflow: hidden;\n  margin: 0 32px;\n  border-radius: 2px;\n}\n@media (max-width: 768px) {\n  .reload-bar-wrap {\n    margin: 0 16px;\n  }\n}\n.reload-bar-inner {\n  height: 100%;\n  background: var(--primary);\n  border-radius: 2px;\n  animation: reload-slide 1.4s ease-in-out infinite;\n}\n@keyframes reload-slide {\n  0% {\n    transform: translateX(-100%);\n    width: 60%;\n  }\n  50% {\n    transform: translateX(80%);\n    width: 60%;\n  }\n  100% {\n    transform: translateX(200%);\n    width: 60%;\n  }\n}\n.content-area {\n  padding: 28px 32px;\n}\n@media (max-width: 768px) {\n  .content-area {\n    padding: 16px 5px;\n  }\n}\n.infinite-sentinel {\n  height: 1px;\n  margin-top: 24px;\n}\n.loading-more {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 24px 0 8px;\n}\n.lm-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--primary);\n  opacity: 0.3;\n  animation: lm-bounce 1.2s ease-in-out infinite;\n}\n.lm-dot:nth-child(1) {\n  animation-delay: 0s;\n}\n.lm-dot:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.lm-dot:nth-child(3) {\n  animation-delay: 0.4s;\n}\n@keyframes lm-bounce {\n  0%, 80%, 100% {\n    transform: scale(0.7);\n    opacity: 0.3;\n  }\n  40% {\n    transform: scale(1.2);\n    opacity: 1;\n  }\n}\n.shops-grid {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 20px;\n}\n@media (max-width: 1600px) {\n  .shops-grid {\n    grid-template-columns: repeat(4, 1fr);\n  }\n}\n@media (max-width: 1200px) {\n  .shops-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 860px) {\n  .shops-grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n}\n@media (max-width: 480px) {\n  .shops-grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 8px;\n  }\n}\n@media (max-width: 375px) {\n  .shops-grid {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n}\n.shop-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-md);\n  box-shadow: var(--shadow-card);\n  border: 1px solid var(--border);\n  overflow: hidden;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.shop-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n}\n.card-banner {\n  position: relative;\n  height: 180px;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n@media (max-width: 768px) {\n  .card-banner {\n    height: 160px;\n  }\n}\n.banner-skel {\n  width: 100%;\n  height: 100%;\n  border-radius: 0;\n}\n.banner-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.shop-card:hover .banner-img {\n  transform: scale(1.04);\n}\n.banner-gradient {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.banner-logo-big {\n  font-size: 52px;\n  opacity: 0.9;\n}\n.banner-logo-img {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 3px solid rgba(255, 255, 255, 0.6);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);\n}\n.inactive-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(28, 28, 30, 0.55);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 700;\n  font-family: var(--font-display);\n  color: #fff;\n  letter-spacing: 1px;\n  text-transform: uppercase;\n}\n.card-body {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  flex: 1;\n}\n.card-identity {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: -44px;\n  position: relative;\n  z-index: 1;\n}\n.shop-logo {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  background: var(--bg-card);\n  border: 3px solid var(--bg-card);\n  box-shadow: var(--shadow-card);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  cursor: pointer;\n}\n.shop-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.shop-logo .logo-emoji {\n  font-size: 26px;\n}\n.shop-meta {\n  flex: 1;\n  min-width: 0;\n  padding-top: 20px;\n}\n.shop-name {\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0 0 5px;\n  cursor: pointer;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  transition: color 0.15s;\n}\n.shop-name:hover {\n  color: var(--primary);\n}\n.categories-row {\n  display: flex;\n  gap: 5px;\n  overflow-x: auto;\n  scrollbar-width: none;\n  padding-bottom: 2px;\n  flex-wrap: nowrap;\n}\n.categories-row::-webkit-scrollbar {\n  display: none;\n}\n.category-badge {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  padding: 3px 10px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--cat-color, var(--primary)) 12%, transparent);\n  border: 1px solid color-mix(in srgb, var(--cat-color, var(--primary)) 30%, transparent);\n  color: var(--cat-color, var(--primary));\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.skel-badge {\n  height: 20px;\n  width: 68px;\n  border-radius: 12px !important;\n  flex-shrink: 0;\n}\n.skel-badge--sm {\n  width: 48px;\n}\n.card-stats {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.stat-loc {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 12px;\n  color: var(--text-secondary);\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.stat-loc mat-icon {\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  color: var(--text-muted);\n  flex-shrink: 0;\n}\n.stat-count {\n  font-size: 13px;\n  color: var(--text-secondary);\n  flex-shrink: 0;\n}\n.stat-count strong {\n  color: var(--text-primary);\n  font-weight: 700;\n}\n.carousel-wrapper {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.carousel-track {\n  display: flex;\n  gap: 6px;\n  overflow: hidden;\n  flex: 1;\n  scroll-snap-type: x mandatory;\n  scroll-behavior: smooth;\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.carousel-track::-webkit-scrollbar {\n  display: none;\n}\n.carousel-item {\n  width: 80px;\n  height: 80px;\n  border-radius: var(--radius-sm);\n  overflow: hidden;\n  flex-shrink: 0;\n  scroll-snap-align: start;\n  position: relative;\n  background: var(--bg-main);\n}\n.carousel-item img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n@media (max-width: 640px) {\n  .carousel-item {\n    width: 72px;\n    height: 72px;\n  }\n}\n.more-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(28, 28, 30, 0.62);\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  font-size: 11px;\n  font-weight: 800;\n  font-family: var(--font-display);\n  line-height: 1.3;\n  border-radius: var(--radius-sm);\n}\n.carousel-skel {\n  width: 80px;\n  height: 80px;\n  border-radius: var(--radius-sm) !important;\n  flex-shrink: 0;\n  scroll-snap-align: start;\n}\n@media (max-width: 640px) {\n  .carousel-skel {\n    width: 72px;\n    height: 72px;\n  }\n}\n.carousel-btn {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 1.5px solid var(--border);\n  background: var(--bg-card);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: var(--transition);\n  box-shadow: var(--shadow-sm);\n}\n.carousel-btn mat-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: var(--text-secondary);\n}\n.carousel-btn:hover {\n  background: var(--primary);\n  border-color: var(--primary);\n}\n.carousel-btn:hover mat-icon {\n  color: #fff;\n}\n.no-products {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  padding: 12px 0;\n  color: var(--text-muted);\n  font-size: 11px;\n}\n.no-products mat-icon {\n  font-size: 20px !important;\n  width: 20px !important;\n  height: 20px !important;\n}\n.visit-btn {\n  width: 100%;\n  padding: 12px;\n  border: none;\n  border-radius: var(--radius-sm);\n  background: var(--primary);\n  color: #fff;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--transition);\n  margin-top: auto;\n  box-shadow: 0 4px 12px rgba(232, 82, 26, 0.3);\n}\n.visit-btn:hover {\n  background: var(--primary-dark);\n  box-shadow: 0 6px 18px rgba(232, 82, 26, 0.4);\n}\n.visit-btn:active {\n  transform: scale(0.98);\n}\n.state-center {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 80px 24px;\n  text-align: center;\n  color: var(--text-secondary);\n}\n.state-center .state-icon {\n  font-size: 56px !important;\n  width: 56px !important;\n  height: 56px !important;\n  color: var(--border);\n  margin-bottom: 16px;\n}\n.state-center h3 {\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0 0 8px;\n}\n.state-center p {\n  font-size: 14px;\n  margin: 0;\n}\n.skel-product-card {\n  background: var(--bg-card);\n  border-radius: var(--radius-md);\n  border: 1px solid var(--border);\n  box-shadow: var(--shadow-card);\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.skel-banner {\n  width: 100%;\n  height: 180px;\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n}\n.skel-product-info {\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.skel-identity {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-top: -20px;\n}\n.skel-circle {\n  width: 56px;\n  height: 56px;\n  border-radius: 50% !important;\n  flex-shrink: 0;\n  border: 3px solid var(--bg-card);\n}\n.skel-text-col {\n  flex: 1;\n  padding-top: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-prod-name {\n  width: 70%;\n  height: 14px;\n}\n.skel-prod-desc {\n  width: 50%;\n}\n.skel-w50 {\n  width: 50%;\n}\n.skel-w30 {\n  width: 30%;\n}\n.skel-stats {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n.skel-carousel-row {\n  display: flex;\n  gap: 6px;\n}\n.skel-thumb {\n  width: 80px;\n  height: 80px;\n  border-radius: var(--radius-sm) !important;\n  flex-shrink: 0;\n}\n.skel-btn {\n  height: 42px;\n  border-radius: var(--radius-sm) !important;\n  width: 100%;\n}\n.country-selector-wrap {\n  position: relative;\n  z-index: 2;\n  display: inline-flex;\n  margin-top: 14px;\n}\n.country-selector-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border: 1.5px solid var(--border);\n  border-radius: 24px;\n  background: var(--bg-card);\n  font-size: 13px;\n  font-weight: 600;\n  font-family: var(--font-body);\n  color: var(--text-primary);\n  cursor: pointer;\n  transition: var(--transition);\n  white-space: nowrap;\n}\n.country-selector-btn:hover {\n  border-color: var(--primary);\n  color: var(--primary);\n}\n.country-selector-btn .btn-flag-img {\n  width: 24px;\n  height: 18px;\n  border-radius: 3px;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n.country-selector-btn .loc-icon {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  color: var(--primary);\n  flex-shrink: 0;\n}\n.country-selector-btn .country-label {\n  max-width: 180px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.country-selector-btn .arrow-icon {\n  font-size: 18px !important;\n  width: 18px !important;\n  height: 18px !important;\n  color: var(--text-muted);\n  flex-shrink: 0;\n  transition: transform 0.2s;\n}\n.country-selector-btn[aria-expanded=true] {\n  border-color: var(--primary);\n  background: color-mix(in srgb, var(--primary) 6%, var(--bg-card));\n}\n.dropdown-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 1;\n  background: transparent;\n}\n.country-dropdown {\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 0;\n  min-width: 220px;\n  max-height: 320px;\n  overflow-y: auto;\n  background: var(--bg-card);\n  border: 1.5px solid var(--border);\n  border-radius: var(--radius-md);\n  box-shadow: var(--shadow-md);\n  scrollbar-width: thin;\n  scrollbar-color: var(--border) transparent;\n}\n.country-dropdown::-webkit-scrollbar {\n  width: 4px;\n}\n.country-dropdown::-webkit-scrollbar-track {\n  background: transparent;\n}\n.country-dropdown::-webkit-scrollbar-thumb {\n  background: var(--border);\n  border-radius: 2px;\n}\n.country-option {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  border: none;\n  background: transparent;\n  font-size: 13px;\n  font-family: var(--font-body);\n  color: var(--text-primary);\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.country-option:hover {\n  background: var(--bg-main);\n}\n.country-option.active {\n  color: var(--primary);\n  font-weight: 700;\n  background: color-mix(in srgb, var(--primary) 8%, transparent);\n}\n.country-option .opt-flag-img {\n  width: 24px;\n  height: 18px;\n  border-radius: 3px;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n.country-option span {\n  flex: 1;\n}\n.country-option .check-icon {\n  font-size: 16px !important;\n  width: 16px !important;\n  height: 16px !important;\n  color: var(--primary);\n  margin-left: auto;\n}\n.shops-section {\n  margin-bottom: 8px;\n}\n.section-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n}\n.section-emoji {\n  font-size: 28px;\n  flex-shrink: 0;\n  line-height: 1;\n}\n.section-flag-img {\n  width: 48px;\n  height: 36px;\n  border-radius: 5px;\n  object-fit: cover;\n  flex-shrink: 0;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);\n}\n.section-info {\n  flex: 1;\n  min-width: 0;\n}\n.section-title {\n  font-family: var(--font-display);\n  font-size: 20px;\n  font-weight: 800;\n  color: var(--text-primary);\n  margin: 0;\n}\n@media (max-width: 768px) {\n  .section-title {\n    font-size: 17px;\n  }\n}\n.section-subtitle {\n  font-size: 13px;\n  color: var(--text-secondary);\n  font-weight: 500;\n  margin-top: 2px;\n  display: block;\n}\n.section-count {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 28px;\n  height: 28px;\n  padding: 0 8px;\n  background: color-mix(in srgb, var(--primary) 12%, transparent);\n  color: var(--primary);\n  border-radius: 14px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.section-divider {\n  height: 1px;\n  background: var(--border);\n  margin: 32px 0 28px;\n  border-radius: 1px;\n}\n:host {\n  display: block;\n  width: 100%;\n  min-height: 100%;\n}\n.discover-page {\n  position: relative;\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  margin: 0;\n  padding: calc(60px + var(--statusbar-inset, 0px)) 0 calc(56px + env(safe-area-inset-bottom, 0px));\n  overflow-x: clip;\n  box-sizing: border-box;\n}\napp-landing-nav {\n  display: block;\n  position: relative;\n  width: 100%;\n  min-height: 60px;\n  z-index: 1000;\n}\n.page-header {\n  position: relative;\n  margin-top: 0;\n}\n@media (max-width: 768px) {\n  .discover-page {\n    width: 100%;\n    overflow-x: clip;\n  }\n}\n/*# sourceMappingURL=discover-shops.component.css.map */\n'] }]
  }], null, { sentinelRef: [{
    type: ViewChild,
    args: ["infiniteSentinel"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DiscoverShopsComponent, { className: "DiscoverShopsComponent", filePath: "src/app/features/shop/discover-shops/discover-shops.component.ts", lineNumber: 50 });
})();
export {
  DiscoverShopsComponent
};
//# debugId=e1c1cde4-e162-568f-95ef-279441093771
//# sourceMappingURL=chunk-LKEIUOMV.js.map
