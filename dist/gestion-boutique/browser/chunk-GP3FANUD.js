import {
  LandingNavComponent
} from "./chunk-K4ZB6ZON.js";
import {
  SEO_DEFAULTS,
  SeoService
} from "./chunk-NWTZC5WX.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router,
  RouterLink
} from "./chunk-ZYXMN233.js";
import {
  ViewportScroller
} from "./chunk-MUVCXURX.js";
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/features/landing/components/hero/hero.component.ts
var HeroComponent = class _HeroComponent {
  constructor() {
    this.scroller = inject(ViewportScroller);
  }
  scrollToDemo() {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  }
  static {
    this.\u0275fac = function HeroComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HeroComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroComponent, selectors: [["app-hero"]], decls: 79, vars: 0, consts: [[1, "lp-hero"], ["aria-hidden", "true", 1, "lp-hero__bg"], [1, "lp-hero__container"], [1, "lp-hero__content"], [1, "lp-hero__badge"], [1, "lp-hero__badge-tag"], [1, "lp-hero__title"], [1, "lp-hero__title-em"], [1, "lp-hero__subtitle"], [1, "lp-hero__checks"], [1, "lp-hero__ctas"], ["routerLink", "/register", 1, "lp-hero-btn", "lp-hero-btn--primary"], ["type", "button", 1, "lp-hero-btn", "lp-hero-btn--ghost", 3, "click"], ["routerLink", "/shops", 1, "lp-hero__shops"], [1, "lp-hero__shops-icon"], [1, "lp-hero__shops-text"], [1, "lp-hero__shops-arrow"], [1, "lp-hero__visual"], [1, "lp-hero__visual-media"], ["aria-hidden", "true", 1, "lp-hero__halo"], ["src", "assets/images/appli.png", "alt", "Aper\xE7u de l'application Je Cr\xE9e Ma Boutique", 1, "lp-hero__phone"], [1, "lp-hero__float", "lp-hero__float--ready"], [1, "lp-hero__float-icon", "lp-hero__float-icon--green"], [1, "lp-hero__float-title"], [1, "lp-hero__float-sub"], [1, "lp-hero__float", "lp-hero__float--order"], [1, "lp-hero__float-icon", "lp-hero__float-icon--wa"], ["viewBox", "0 0 24 24", "width", "18", "height", "18", "aria-hidden", "true", "fill", "currentColor"], ["d", "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.3 11.3 0 0 0 5.4 1.38h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04"], ["href", "https://play.google.com/store/apps/details?id=com.jecreemaboutique", "target", "_blank", "rel", "noopener noreferrer", "aria-label", "T\xE9l\xE9charger l'application sur Google Play", 1, "lp-hero__store"], ["viewBox", "13 9 32 35", "aria-hidden", "true", 1, "lp-hero__play-logo"], ["fill", "#3bad49", "d", "m27.727 26.668 7.3473-7.3451-15.96-9.2534c-.58012-.34746-1.2572-.54799-1.9817-.54799-1.7734 0-3.2697 1.2068-3.7051 2.8447z"], ["fill", "#5778c5", "d", "m13.426 12.37c-.08533.31466-.13018.64425-.13018.98651v26.623c0 .34162.04432.67233.13072.98587l14.684-14.681z"], ["fill", "#eb3131", "d", "m27.622 25.899-14.194 15.066c.43532 1.636 1.9296 2.8406 3.703 2.8406.70892 0 1.3745-.19166 1.9453-.52812l.04533-.02656 15.978-9.22z"], ["fill", "#f6b60b", "d", "m41.983 23.334-.0136-.0093-6.8982-3.999-7.7717 6.9156 7.7987 7.7977 6.8618-3.9592c1.203-.64945 2.0197-1.9177 2.0197-3.3802 0-1.452-.80571-2.7139-1.9968-3.3655"], [1, "lp-hero__store-text"]], template: function HeroComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0);
        \u0275\u0275element(1, "span", 1);
        \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "span", 4)(5, "span", 5);
        \u0275\u0275text(6, "Nouveau");
        \u0275\u0275elementEnd();
        \u0275\u0275text(7, " Lien de boutique personnalis\xE9 ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "h1", 6);
        \u0275\u0275text(9, " Cr\xE9ez votre boutique en ligne ");
        \u0275\u0275elementStart(10, "em", 7);
        \u0275\u0275text(11, "en\xA01\xA0minute.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "p", 8);
        \u0275\u0275text(13, " Partagez un simple lien sur WhatsApp, Facebook ou TikTok et commencez \xE0 vendre imm\xE9diatement. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "ul", 9)(15, "li")(16, "mat-icon");
        \u0275\u0275text(17, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(18, "Sans code");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "li")(20, "mat-icon");
        \u0275\u0275text(21, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(22, "Mobile-first");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "li")(24, "mat-icon");
        \u0275\u0275text(25, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(26, "Partage instantan\xE9");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div", 10)(28, "a", 11);
        \u0275\u0275text(29, " Cr\xE9er ma boutique gratuitement ");
        \u0275\u0275elementStart(30, "mat-icon");
        \u0275\u0275text(31, "arrow_forward");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "button", 12);
        \u0275\u0275listener("click", function HeroComponent_Template_button_click_32_listener() {
          return ctx.scrollToDemo();
        });
        \u0275\u0275elementStart(33, "mat-icon");
        \u0275\u0275text(34, "play_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(35, " Comment \xE7a marche\xA0? ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "a", 13)(37, "span", 14)(38, "mat-icon");
        \u0275\u0275text(39, "storefront");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "span", 15)(41, "strong");
        \u0275\u0275text(42, "Voir les boutiques disponibles");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "span");
        \u0275\u0275text(44, "D\xE9couvrez des boutiques et faites vos achats en toute simplicit\xE9");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(45, "mat-icon", 16);
        \u0275\u0275text(46, "arrow_forward");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(47, "div", 17)(48, "div", 18);
        \u0275\u0275element(49, "span", 19)(50, "img", 20);
        \u0275\u0275elementStart(51, "div", 21)(52, "span", 22)(53, "mat-icon");
        \u0275\u0275text(54, "celebration");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(55, "div")(56, "p", 23);
        \u0275\u0275text(57, "Votre boutique est pr\xEAte\xA0!");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "p", 24);
        \u0275\u0275text(59, "Partagez votre lien et commencez \xE0 vendre");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(60, "div", 25)(61, "span", 26);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(62, "svg", 27);
        \u0275\u0275element(63, "path", 28);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(64, "div")(65, "p", 23);
        \u0275\u0275text(66, "Nouvelle commande");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "p", 24);
        \u0275\u0275text(68, "Re\xE7ue directement sur WhatsApp");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(69, "a", 29);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(70, "svg", 30);
        \u0275\u0275element(71, "path", 31)(72, "path", 32)(73, "path", 33)(74, "path", 34);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(75, "span", 35)(76, "small");
        \u0275\u0275text(77, "Disponible sur");
        \u0275\u0275elementEnd();
        \u0275\u0275text(78, " Google Play ");
        \u0275\u0275elementEnd()()()()();
      }
    }, dependencies: [RouterLink, MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.lp-hero[_ngcontent-%COMP%] {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  --%NS%lp-nav-h: calc(60px + var(--%NS%statusbar-inset, 0px));\n  padding: calc(var(--%NS%lp-nav-h) + 28px) 16px 56px;\n  background: #fff;\n}\n.lp-hero__bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background:\n    radial-gradient(\n      60% 50% at 85% 20%,\n      color-mix(in srgb, var(--%NS%primary) 12%, transparent),\n      transparent 70%),\n    radial-gradient(\n      45% 40% at 0% 100%,\n      color-mix(in srgb, var(--%NS%secondary) 10%, transparent),\n      transparent 70%),\n    radial-gradient(\n      circle at 1px 1px,\n      rgba(15, 23, 42, 0.06) 1px,\n      transparent 0) 0 0/24px 24px;\n  -webkit-mask-image:\n    linear-gradient(\n      to bottom,\n      #000 70%,\n      transparent);\n  mask-image:\n    linear-gradient(\n      to bottom,\n      #000 70%,\n      transparent);\n}\n.lp-hero__container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 44px;\n}\n.lp-hero__content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n}\n.lp-hero__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 20px;\n  padding: 4px 14px 4px 4px;\n  border-radius: 999px;\n  background: #fff;\n  border: 1px solid color-mix(in srgb, var(--%NS%primary) 22%, white);\n  box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--%NS%primary) 40%, transparent);\n  color: var(--%NS%text-primary, #111827);\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.lp-hero__badge-tag[_ngcontent-%COMP%] {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: var(--%NS%primary);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.02em;\n}\n.lp-hero__title[_ngcontent-%COMP%] {\n  margin: 0 0 18px;\n  font-size: 38px;\n  font-weight: 900;\n  line-height: 1.08;\n  letter-spacing: -1px;\n  color: var(--%NS%text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-hero__title-em[_ngcontent-%COMP%] {\n  display: block;\n  font-style: normal;\n  color: var(--%NS%primary);\n  background:\n    linear-gradient(\n      120deg,\n      var(--%NS%primary-dark, var(--%NS%primary)) 0%,\n      var(--%NS%primary) 45%,\n      var(--%NS%primary-light) 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.lp-hero__subtitle[_ngcontent-%COMP%] {\n  margin: 0 0 22px;\n  max-width: 500px;\n  font-size: 16.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #4b5563);\n  text-wrap: pretty;\n}\n.lp-hero__checks[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 28px;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 20px;\n}\n.lp-hero__checks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-hero__checks[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--%NS%primary);\n}\n.lp-hero__ctas[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  margin: 0 0 28px;\n}\n.lp-hero-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 54px;\n  margin: 0;\n  padding: 0 26px;\n  border-radius: 14px;\n  font: inherit;\n  font-size: 15.5px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-decoration: none;\n  cursor: pointer;\n  transition:\n    transform 0.15s,\n    box-shadow 0.2s,\n    background 0.2s,\n    border-color 0.2s,\n    color 0.2s;\n}\n.lp-hero-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n  flex-shrink: 0;\n  transition: transform 0.2s;\n}\n.lp-hero-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.lp-hero-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%primary) 45%, transparent);\n  outline-offset: 2px;\n}\n.lp-hero-btn--primary[_ngcontent-%COMP%] {\n  border: none;\n  background: var(--%NS%primary);\n  color: #fff;\n  box-shadow: 0 14px 28px -12px color-mix(in srgb, var(--%NS%primary) 80%, transparent);\n}\n.lp-hero-btn--%NS%primary[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%primary-dark);\n  box-shadow: 0 18px 32px -12px color-mix(in srgb, var(--%NS%primary) 90%, transparent);\n}\n.lp-hero-btn--%NS%primary[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.lp-hero-btn--ghost[_ngcontent-%COMP%] {\n  border: 1px solid var(--%NS%border, #e5e7eb);\n  background: #fff;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-hero-btn--ghost[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.lp-hero-btn--%NS%ghost[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary);\n  color: var(--%NS%primary);\n}\n.lp-hero__shops[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  max-width: 520px;\n  padding: 12px 14px;\n  border-radius: 16px;\n  border: 1px solid #eef0f3;\n  background: rgba(255, 255, 255, 0.8);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  text-decoration: none;\n  color: inherit;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.lp-hero__shops[_ngcontent-%COMP%]:hover {\n  border-color: color-mix(in srgb, var(--%NS%primary) 35%, white);\n  box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);\n}\n.lp-hero__shops[_ngcontent-%COMP%]:hover   .lp-hero__shops-arrow[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n  color: var(--%NS%primary);\n}\n.lp-hero__shops[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%primary) 45%, transparent);\n  outline-offset: 2px;\n}\n.lp-hero__shops-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--%NS%secondary) 18%, white);\n  color: color-mix(in srgb, var(--%NS%secondary) 70%, black);\n}\n.lp-hero__shops-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.lp-hero__shops-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lp-hero__shops-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  font-weight: 800;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-hero__shops-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n.lp-hero__shops-arrow[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #9ca3af;\n  transition: transform 0.2s, color 0.2s;\n}\n.lp-hero__visual[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 24px;\n}\n.lp-hero__visual-media[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  justify-content: center;\n  width: 100%;\n  max-width: 420px;\n  padding: 24px 0 36px;\n}\n.lp-hero__halo[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 300px;\n  height: 300px;\n  transform: translate(-50%, -50%);\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle,\n      color-mix(in srgb, var(--%NS%primary) 28%, transparent),\n      transparent 68%);\n  filter: blur(8px);\n  pointer-events: none;\n}\n.lp-hero__phone[_ngcontent-%COMP%] {\n  position: relative;\n  width: 260px;\n  height: auto;\n  max-height: 540px;\n  object-fit: contain;\n  filter: drop-shadow(0 28px 40px rgba(15, 23, 42, 0.28));\n}\n.lp-hero__float[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  max-width: 210px;\n  padding: 10px 14px 10px 10px;\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.92);\n  border: 1px solid rgba(15, 23, 42, 0.06);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  box-shadow: 0 16px 36px -14px rgba(15, 23, 42, 0.3);\n  animation: _ngcontent-%COMP%_lpFloat 6s ease-in-out infinite;\n}\n.lp-hero__float--ready[_ngcontent-%COMP%] {\n  top: 40px;\n  right: -4px;\n}\n.lp-hero__float--order[_ngcontent-%COMP%] {\n  bottom: 64px;\n  left: -4px;\n  animation-delay: -3s;\n}\n.lp-hero__float-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n}\n.lp-hero__float-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.lp-hero__float-icon--green[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%primary) 12%, white);\n  color: var(--%NS%primary);\n}\n.lp-hero__float-icon--wa[_ngcontent-%COMP%] {\n  background: #25d366;\n  color: #fff;\n}\n.lp-hero__float-title[_ngcontent-%COMP%] {\n  margin: 0 0 1px;\n  font-size: 12.5px;\n  font-weight: 800;\n  color: var(--%NS%text-primary, #111827);\n  line-height: 1.25;\n}\n.lp-hero__float-sub[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 11px;\n  line-height: 1.35;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n.lp-hero__store[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 54px;\n  padding: 0 22px 0 16px;\n  border-radius: 14px;\n  background: #0b0f17;\n  color: #fff;\n  text-decoration: none;\n  box-shadow: 0 12px 26px -14px rgba(0, 0, 0, 0.6);\n  transition:\n    transform 0.15s,\n    box-shadow 0.2s,\n    background 0.2s;\n}\n.lp-hero__store[_ngcontent-%COMP%]:hover {\n  background: #1a1f2b;\n  transform: translateY(-1px);\n}\n.lp-hero__store[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%primary) 45%, transparent);\n  outline-offset: 2px;\n}\n.lp-hero__store-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  font-size: 17px;\n  font-weight: 700;\n  line-height: 1.1;\n  letter-spacing: -0.2px;\n}\n.lp-hero__store-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 500;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  opacity: 0.75;\n}\n.lp-hero__play-logo[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  flex: 0 0 26px;\n}\n@keyframes _ngcontent-%COMP%_lpFloat {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-hero__float[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n@media (max-width: 400px) {\n  .lp-hero__title[_ngcontent-%COMP%] {\n    font-size: 33px;\n  }\n  .lp-hero-btn[_ngcontent-%COMP%] {\n    padding: 0 16px;\n    font-size: 15px;\n    white-space: normal;\n    text-align: center;\n  }\n  .lp-hero__float[_ngcontent-%COMP%] {\n    max-width: 175px;\n  }\n}\n@media (min-width: 768px) {\n  .lp-hero[_ngcontent-%COMP%] {\n    padding: calc(var(--%NS%lp-nav-h) + 56px) 24px 88px;\n  }\n  .lp-hero__container[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: center;\n    gap: 48px;\n  }\n  .lp-hero__content[_ngcontent-%COMP%] {\n    flex: 1.1;\n    min-width: 0;\n    max-width: 600px;\n  }\n  .lp-hero__title[_ngcontent-%COMP%] {\n    font-size: 50px;\n  }\n  .lp-hero__subtitle[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .lp-hero__ctas[_ngcontent-%COMP%] {\n    flex-direction: row;\n    flex-wrap: wrap;\n    width: auto;\n  }\n  .lp-hero__visual[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 0;\n  }\n  .lp-hero__phone[_ngcontent-%COMP%] {\n    width: 270px;\n  }\n}\n@media (min-width: 1100px) {\n  .lp-hero__title[_ngcontent-%COMP%] {\n    font-size: 62px;\n  }\n  .lp-hero__float--ready[_ngcontent-%COMP%] {\n    right: -40px;\n  }\n  .lp-hero__float--order[_ngcontent-%COMP%] {\n    left: -40px;\n  }\n}\n/*# sourceMappingURL=hero.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroComponent, [{
    type: Component,
    args: [{ selector: "app-hero", standalone: true, imports: [RouterLink, MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<section class="lp-hero">
  <span class="lp-hero__bg" aria-hidden="true"></span>

  <div class="lp-hero__container">

    <!-- \u2500\u2500 Texte \u2500\u2500 -->
    <div class="lp-hero__content">
      <span class="lp-hero__badge">
        <span class="lp-hero__badge-tag">Nouveau</span>
        Lien de boutique personnalis\xE9
      </span>

      <h1 class="lp-hero__title">
        Cr\xE9ez votre boutique en ligne
        <em class="lp-hero__title-em">en&nbsp;1&nbsp;minute.</em>
      </h1>

      <p class="lp-hero__subtitle">
        Partagez un simple lien sur WhatsApp, Facebook ou TikTok
        et commencez \xE0 vendre imm\xE9diatement.
      </p>

      <ul class="lp-hero__checks">
        <li><mat-icon>check_circle</mat-icon>Sans code</li>
        <li><mat-icon>check_circle</mat-icon>Mobile-first</li>
        <li><mat-icon>check_circle</mat-icon>Partage instantan\xE9</li>
      </ul>

      <div class="lp-hero__ctas">
        <a class="lp-hero-btn lp-hero-btn--primary" routerLink="/register">
          Cr\xE9er ma boutique gratuitement
          <mat-icon>arrow_forward</mat-icon>
        </a>
        <button type="button" class="lp-hero-btn lp-hero-btn--ghost" (click)="scrollToDemo()">
          <mat-icon>play_circle</mat-icon>
          Comment \xE7a marche&nbsp;?
        </button>
      </div>

      <a class="lp-hero__shops" routerLink="/shops">
        <span class="lp-hero__shops-icon"><mat-icon>storefront</mat-icon></span>
        <span class="lp-hero__shops-text">
          <strong>Voir les boutiques disponibles</strong>
          <span>D\xE9couvrez des boutiques et faites vos achats en toute simplicit\xE9</span>
        </span>
        <mat-icon class="lp-hero__shops-arrow">arrow_forward</mat-icon>
      </a>
    </div>

    <!-- \u2500\u2500 Visuel \u2500\u2500 -->
    <div class="lp-hero__visual">
      <div class="lp-hero__visual-media">
        <span class="lp-hero__halo" aria-hidden="true"></span>
        <img src="assets/images/appli.png" class="lp-hero__phone"
             alt="Aper\xE7u de l'application Je Cr\xE9e Ma Boutique" />

        <div class="lp-hero__float lp-hero__float--ready">
          <span class="lp-hero__float-icon lp-hero__float-icon--green"><mat-icon>celebration</mat-icon></span>
          <div>
            <p class="lp-hero__float-title">Votre boutique est pr\xEAte&nbsp;!</p>
            <p class="lp-hero__float-sub">Partagez votre lien et commencez \xE0 vendre</p>
          </div>
        </div>

        <div class="lp-hero__float lp-hero__float--order">
          <span class="lp-hero__float-icon lp-hero__float-icon--wa">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.3 11.3 0 0 0 5.4 1.38h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04"/>
            </svg>
          </span>
          <div>
            <p class="lp-hero__float-title">Nouvelle commande</p>
            <p class="lp-hero__float-sub">Re\xE7ue directement sur WhatsApp</p>
          </div>
        </div>
      </div>

      <a class="lp-hero__store"
         href="https://play.google.com/store/apps/details?id=com.jecreemaboutique"
         target="_blank" rel="noopener noreferrer"
         aria-label="T\xE9l\xE9charger l'application sur Google Play">
        <svg class="lp-hero__play-logo" viewBox="13 9 32 35" aria-hidden="true">
          <path fill="#3bad49" d="m27.727 26.668 7.3473-7.3451-15.96-9.2534c-.58012-.34746-1.2572-.54799-1.9817-.54799-1.7734 0-3.2697 1.2068-3.7051 2.8447z" />
          <path fill="#5778c5" d="m13.426 12.37c-.08533.31466-.13018.64425-.13018.98651v26.623c0 .34162.04432.67233.13072.98587l14.684-14.681z" />
          <path fill="#eb3131" d="m27.622 25.899-14.194 15.066c.43532 1.636 1.9296 2.8406 3.703 2.8406.70892 0 1.3745-.19166 1.9453-.52812l.04533-.02656 15.978-9.22z" />
          <path fill="#f6b60b" d="m41.983 23.334-.0136-.0093-6.8982-3.999-7.7717 6.9156 7.7987 7.7977 6.8618-3.9592c1.203-.64945 2.0197-1.9177 2.0197-3.3802 0-1.452-.80571-2.7139-1.9968-3.3655" />
        </svg>
        <span class="lp-hero__store-text">
          <small>Disponible sur</small>
          Google Play
        </span>
      </a>
    </div>

  </div>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/hero/hero.component.scss */\n.lp-hero {\n  position: relative;\n  isolation: isolate;\n  overflow: hidden;\n  --lp-nav-h: calc(60px + var(--statusbar-inset, 0px));\n  padding: calc(var(--lp-nav-h) + 28px) 16px 56px;\n  background: #fff;\n}\n.lp-hero__bg {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background:\n    radial-gradient(\n      60% 50% at 85% 20%,\n      color-mix(in srgb, var(--primary) 12%, transparent),\n      transparent 70%),\n    radial-gradient(\n      45% 40% at 0% 100%,\n      color-mix(in srgb, var(--secondary) 10%, transparent),\n      transparent 70%),\n    radial-gradient(\n      circle at 1px 1px,\n      rgba(15, 23, 42, 0.06) 1px,\n      transparent 0) 0 0/24px 24px;\n  -webkit-mask-image:\n    linear-gradient(\n      to bottom,\n      #000 70%,\n      transparent);\n  mask-image:\n    linear-gradient(\n      to bottom,\n      #000 70%,\n      transparent);\n}\n.lp-hero__container {\n  max-width: 1200px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 44px;\n}\n.lp-hero__content {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n}\n.lp-hero__badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 20px;\n  padding: 4px 14px 4px 4px;\n  border-radius: 999px;\n  background: #fff;\n  border: 1px solid color-mix(in srgb, var(--primary) 22%, white);\n  box-shadow: 0 4px 14px -6px color-mix(in srgb, var(--primary) 40%, transparent);\n  color: var(--text-primary, #111827);\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.lp-hero__badge-tag {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: var(--primary);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.02em;\n}\n.lp-hero__title {\n  margin: 0 0 18px;\n  font-size: 38px;\n  font-weight: 900;\n  line-height: 1.08;\n  letter-spacing: -1px;\n  color: var(--text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-hero__title-em {\n  display: block;\n  font-style: normal;\n  color: var(--primary);\n  background:\n    linear-gradient(\n      120deg,\n      var(--primary-dark, var(--primary)) 0%,\n      var(--primary) 45%,\n      var(--primary-light) 100%);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n}\n.lp-hero__subtitle {\n  margin: 0 0 22px;\n  max-width: 500px;\n  font-size: 16.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #4b5563);\n  text-wrap: pretty;\n}\n.lp-hero__checks {\n  list-style: none;\n  margin: 0 0 28px;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 20px;\n}\n.lp-hero__checks li {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text-primary, #111827);\n}\n.lp-hero__checks mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--primary);\n}\n.lp-hero__ctas {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  margin: 0 0 28px;\n}\n.lp-hero-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 54px;\n  margin: 0;\n  padding: 0 26px;\n  border-radius: 14px;\n  font: inherit;\n  font-size: 15.5px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-decoration: none;\n  cursor: pointer;\n  transition:\n    transform 0.15s,\n    box-shadow 0.2s,\n    background 0.2s,\n    border-color 0.2s,\n    color 0.2s;\n}\n.lp-hero-btn mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n  flex-shrink: 0;\n  transition: transform 0.2s;\n}\n.lp-hero-btn:active {\n  transform: scale(0.98);\n}\n.lp-hero-btn:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--primary) 45%, transparent);\n  outline-offset: 2px;\n}\n.lp-hero-btn--primary {\n  border: none;\n  background: var(--primary);\n  color: #fff;\n  box-shadow: 0 14px 28px -12px color-mix(in srgb, var(--primary) 80%, transparent);\n}\n.lp-hero-btn--primary:hover {\n  background: var(--primary-dark);\n  box-shadow: 0 18px 32px -12px color-mix(in srgb, var(--primary) 90%, transparent);\n}\n.lp-hero-btn--primary:hover mat-icon {\n  transform: translateX(3px);\n}\n.lp-hero-btn--ghost {\n  border: 1px solid var(--border, #e5e7eb);\n  background: #fff;\n  color: var(--text-primary, #111827);\n}\n.lp-hero-btn--ghost mat-icon {\n  color: var(--primary);\n}\n.lp-hero-btn--ghost:hover {\n  border-color: var(--primary);\n  color: var(--primary);\n}\n.lp-hero__shops {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  max-width: 520px;\n  padding: 12px 14px;\n  border-radius: 16px;\n  border: 1px solid #eef0f3;\n  background: rgba(255, 255, 255, 0.8);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  text-decoration: none;\n  color: inherit;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.lp-hero__shops:hover {\n  border-color: color-mix(in srgb, var(--primary) 35%, white);\n  box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);\n}\n.lp-hero__shops:hover .lp-hero__shops-arrow {\n  transform: translateX(3px);\n  color: var(--primary);\n}\n.lp-hero__shops:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--primary) 45%, transparent);\n  outline-offset: 2px;\n}\n.lp-hero__shops-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--secondary) 18%, white);\n  color: color-mix(in srgb, var(--secondary) 70%, black);\n}\n.lp-hero__shops-icon mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.lp-hero__shops-text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lp-hero__shops-text strong {\n  font-size: 14.5px;\n  font-weight: 800;\n  color: var(--text-primary, #111827);\n}\n.lp-hero__shops-text span {\n  font-size: 12.5px;\n  line-height: 1.4;\n  color: var(--text-secondary, #6b7280);\n}\n.lp-hero__shops-arrow {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #9ca3af;\n  transition: transform 0.2s, color 0.2s;\n}\n.lp-hero__visual {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 24px;\n}\n.lp-hero__visual-media {\n  position: relative;\n  display: flex;\n  justify-content: center;\n  width: 100%;\n  max-width: 420px;\n  padding: 24px 0 36px;\n}\n.lp-hero__halo {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 300px;\n  height: 300px;\n  transform: translate(-50%, -50%);\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle,\n      color-mix(in srgb, var(--primary) 28%, transparent),\n      transparent 68%);\n  filter: blur(8px);\n  pointer-events: none;\n}\n.lp-hero__phone {\n  position: relative;\n  width: 260px;\n  height: auto;\n  max-height: 540px;\n  object-fit: contain;\n  filter: drop-shadow(0 28px 40px rgba(15, 23, 42, 0.28));\n}\n.lp-hero__float {\n  position: absolute;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  max-width: 210px;\n  padding: 10px 14px 10px 10px;\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.92);\n  border: 1px solid rgba(15, 23, 42, 0.06);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  box-shadow: 0 16px 36px -14px rgba(15, 23, 42, 0.3);\n  animation: lpFloat 6s ease-in-out infinite;\n}\n.lp-hero__float--ready {\n  top: 40px;\n  right: -4px;\n}\n.lp-hero__float--order {\n  bottom: 64px;\n  left: -4px;\n  animation-delay: -3s;\n}\n.lp-hero__float-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n}\n.lp-hero__float-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.lp-hero__float-icon--green {\n  background: color-mix(in srgb, var(--primary) 12%, white);\n  color: var(--primary);\n}\n.lp-hero__float-icon--wa {\n  background: #25d366;\n  color: #fff;\n}\n.lp-hero__float-title {\n  margin: 0 0 1px;\n  font-size: 12.5px;\n  font-weight: 800;\n  color: var(--text-primary, #111827);\n  line-height: 1.25;\n}\n.lp-hero__float-sub {\n  margin: 0;\n  font-size: 11px;\n  line-height: 1.35;\n  color: var(--text-secondary, #6b7280);\n}\n.lp-hero__store {\n  display: inline-flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 54px;\n  padding: 0 22px 0 16px;\n  border-radius: 14px;\n  background: #0b0f17;\n  color: #fff;\n  text-decoration: none;\n  box-shadow: 0 12px 26px -14px rgba(0, 0, 0, 0.6);\n  transition:\n    transform 0.15s,\n    box-shadow 0.2s,\n    background 0.2s;\n}\n.lp-hero__store:hover {\n  background: #1a1f2b;\n  transform: translateY(-1px);\n}\n.lp-hero__store:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--primary) 45%, transparent);\n  outline-offset: 2px;\n}\n.lp-hero__store-text {\n  display: flex;\n  flex-direction: column;\n  font-size: 17px;\n  font-weight: 700;\n  line-height: 1.1;\n  letter-spacing: -0.2px;\n}\n.lp-hero__store-text small {\n  font-size: 10.5px;\n  font-weight: 500;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  opacity: 0.75;\n}\n.lp-hero__play-logo {\n  width: 26px;\n  height: 26px;\n  flex: 0 0 26px;\n}\n@keyframes lpFloat {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-hero__float {\n    animation: none;\n  }\n}\n@media (max-width: 400px) {\n  .lp-hero__title {\n    font-size: 33px;\n  }\n  .lp-hero-btn {\n    padding: 0 16px;\n    font-size: 15px;\n    white-space: normal;\n    text-align: center;\n  }\n  .lp-hero__float {\n    max-width: 175px;\n  }\n}\n@media (min-width: 768px) {\n  .lp-hero {\n    padding: calc(var(--lp-nav-h) + 56px) 24px 88px;\n  }\n  .lp-hero__container {\n    flex-direction: row;\n    align-items: center;\n    gap: 48px;\n  }\n  .lp-hero__content {\n    flex: 1.1;\n    min-width: 0;\n    max-width: 600px;\n  }\n  .lp-hero__title {\n    font-size: 50px;\n  }\n  .lp-hero__subtitle {\n    font-size: 18px;\n  }\n  .lp-hero__ctas {\n    flex-direction: row;\n    flex-wrap: wrap;\n    width: auto;\n  }\n  .lp-hero__visual {\n    flex: 1;\n    min-width: 0;\n  }\n  .lp-hero__phone {\n    width: 270px;\n  }\n}\n@media (min-width: 1100px) {\n  .lp-hero__title {\n    font-size: 62px;\n  }\n  .lp-hero__float--ready {\n    right: -40px;\n  }\n  .lp-hero__float--order {\n    left: -40px;\n  }\n}\n/*# sourceMappingURL=hero.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroComponent, { className: "HeroComponent", filePath: "src/app/features/landing/components/hero/hero.component.ts", lineNumber: 14 });
})();

// src/app/features/landing/components/how-it-works/how-it-works.component.ts
var _forTrack0 = ($index, $item) => $item.step;
function HowItWorksComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7)(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11)(4, "span", 12)(5, "mat-icon");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 13);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "h3", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 15);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("0", s_r1.step);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\xC9tape ", s_r1.step);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r1.description);
  }
}
var HowItWorksComponent = class _HowItWorksComponent {
  constructor() {
    this.steps = [
      {
        icon: "storefront",
        step: 1,
        title: "Cr\xE9ez votre boutique",
        description: "Ajoutez votre logo, vos produits, vos prix et personnalisez votre boutique en quelques clics."
      },
      {
        icon: "link",
        step: 2,
        title: "Obtenez votre lien",
        description: "Recevez un lien unique pour votre boutique et partagez-le o\xF9 vous voulez \u2014 WhatsApp, TikTok, Instagram."
      },
      {
        icon: "shopping_bag",
        step: 3,
        title: "Recevez des commandes",
        description: "Vos clients commandent directement et vous recevez les commandes facilement."
      }
    ];
  }
  static {
    this.\u0275fac = function HowItWorksComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HowItWorksComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HowItWorksComponent, selectors: [["app-how-it-works"]], decls: 19, vars: 0, consts: [["aria-labelledby", "lp-hiw-title", 1, "lp-hiw"], [1, "lp-hiw__container"], [1, "lp-section-head"], [1, "lp-section-label"], ["id", "lp-hiw-title", 1, "lp-section-title"], [1, "lp-section-sub"], [1, "lp-hiw__steps"], [1, "lp-hiw__step"], [1, "lp-hiw__cta"], ["routerLink", "/register", 1, "lp-hiw__btn"], ["aria-hidden", "true", 1, "lp-hiw__step-bignum"], [1, "lp-hiw__step-top"], [1, "lp-hiw__step-icon"], [1, "lp-hiw__step-num"], [1, "lp-hiw__step-title"], [1, "lp-hiw__step-desc"]], template: function HowItWorksComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Comment \xE7a marche");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h2", 4);
        \u0275\u0275text(6, "3 \xE9tapes simples pour ");
        \u0275\u0275elementStart(7, "em");
        \u0275\u0275text(8, "commencer \xE0 vendre");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "De la cr\xE9ation \xE0 la premi\xE8re commande, tout se fait depuis votre t\xE9l\xE9phone.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "ol", 6);
        \u0275\u0275repeaterCreate(12, HowItWorksComponent_For_13_Template, 13, 5, "li", 7, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 8)(15, "a", 9);
        \u0275\u0275text(16, " Commencer maintenant ");
        \u0275\u0275elementStart(17, "mat-icon");
        \u0275\u0275text(18, "arrow_forward");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(12);
        \u0275\u0275repeater(ctx.steps);
      }
    }, dependencies: [MatIconModule, MatIcon, RouterLink], styles: ['\n.lp-section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%primary) 18%, white);\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--%NS%primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%primary) 20%, transparent);\n}\n.lp-section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--%NS%text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  color: var(--%NS%primary);\n}\n.lp-section-sub[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head[_ngcontent-%COMP%] {\n    margin-bottom: 52px;\n  }\n  .lp-section-title[_ngcontent-%COMP%] {\n    font-size: 38px;\n  }\n  .lp-section-sub[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.lp-hiw[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 64px 16px;\n  background: var(--%NS%bg-main, #f8fafc);\n}\n.lp-hiw__container[_ngcontent-%COMP%] {\n  max-width: 1080px;\n  margin: 0 auto;\n}\n.lp-hiw__steps[_ngcontent-%COMP%] {\n  position: relative;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.lp-hiw__steps[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 24px;\n  bottom: 24px;\n  left: 47px;\n  width: 2px;\n  background:\n    repeating-linear-gradient(\n      to bottom,\n      color-mix(in srgb, var(--%NS%primary) 35%, transparent) 0 6px,\n      transparent 6px 12px);\n}\n.lp-hiw__step[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  padding: 22px 22px 22px 20px;\n  border-radius: 20px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.lp-hiw__step[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  border-color: color-mix(in srgb, var(--%NS%primary) 25%, white);\n  box-shadow: 0 18px 36px -20px rgba(15, 23, 42, 0.3);\n}\n.lp-hiw__step-bignum[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -8px;\n  right: 12px;\n  font-size: 84px;\n  font-weight: 900;\n  line-height: 1;\n  letter-spacing: -4px;\n  color: color-mix(in srgb, var(--%NS%primary) 7%, white);\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.lp-hiw__step-top[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 0 14px;\n}\n.lp-hiw__step-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      140deg,\n      var(--%NS%primary) 0%,\n      var(--%NS%primary-light) 100%);\n  color: #fff;\n  box-shadow: 0 10px 20px -10px color-mix(in srgb, var(--%NS%primary) 90%, transparent);\n}\n.lp-hiw__step-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-hiw__step-num[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%secondary) 18%, white);\n  color: color-mix(in srgb, var(--%NS%secondary) 60%, black);\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.lp-hiw__step-title[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 0 0 6px;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-hiw__step-desc[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n.lp-hiw__cta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin: 36px 0 0;\n}\n.lp-hiw__btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 52px;\n  padding: 0 26px;\n  border-radius: 14px;\n  background: var(--%NS%primary);\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  box-shadow: 0 14px 28px -14px color-mix(in srgb, var(--%NS%primary) 85%, transparent);\n  transition: background 0.2s, transform 0.15s;\n}\n.lp-hiw__btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  transition: transform 0.2s;\n}\n.lp-hiw__btn[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%primary-dark);\n}\n.lp-hiw__btn[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.lp-hiw__btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.lp-hiw__btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%primary) 45%, transparent);\n  outline-offset: 2px;\n}\n@media (min-width: 768px) {\n  .lp-hiw[_ngcontent-%COMP%] {\n    padding: 88px 24px;\n  }\n  .lp-hiw__steps[_ngcontent-%COMP%] {\n    flex-direction: row;\n    gap: 24px;\n  }\n  .lp-hiw__steps[_ngcontent-%COMP%]::before {\n    top: 50px;\n    bottom: auto;\n    left: 12%;\n    right: 12%;\n    width: auto;\n    height: 2px;\n    background:\n      repeating-linear-gradient(\n        to right,\n        color-mix(in srgb, var(--%NS%primary) 35%, transparent) 0 6px,\n        transparent 6px 12px);\n  }\n  .lp-hiw__step[_ngcontent-%COMP%] {\n    flex: 1;\n    padding: 26px 24px 28px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-hiw__step[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .lp-hiw__step[_ngcontent-%COMP%]:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=how-it-works.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HowItWorksComponent, [{
    type: Component,
    args: [{ selector: "app-how-it-works", standalone: true, imports: [MatIconModule, RouterLink], changeDetection: ChangeDetectionStrategy.Eager, template: '<section class="lp-hiw" aria-labelledby="lp-hiw-title">\n  <div class="lp-hiw__container">\n    <div class="lp-section-head">\n      <span class="lp-section-label">Comment \xE7a marche</span>\n      <h2 class="lp-section-title" id="lp-hiw-title">3 \xE9tapes simples pour <em>commencer \xE0 vendre</em></h2>\n      <p class="lp-section-sub">De la cr\xE9ation \xE0 la premi\xE8re commande, tout se fait depuis votre t\xE9l\xE9phone.</p>\n    </div>\n\n    <ol class="lp-hiw__steps">\n      @for (s of steps; track s.step) {\n        <li class="lp-hiw__step">\n          <span class="lp-hiw__step-bignum" aria-hidden="true">0{{ s.step }}</span>\n          <div class="lp-hiw__step-top">\n            <span class="lp-hiw__step-icon"><mat-icon>{{ s.icon }}</mat-icon></span>\n            <span class="lp-hiw__step-num">\xC9tape {{ s.step }}</span>\n          </div>\n          <h3 class="lp-hiw__step-title">{{ s.title }}</h3>\n          <p class="lp-hiw__step-desc">{{ s.description }}</p>\n        </li>\n      }\n    </ol>\n\n    <div class="lp-hiw__cta">\n      <a class="lp-hiw__btn" routerLink="/register">\n        Commencer maintenant\n        <mat-icon>arrow_forward</mat-icon>\n      </a>\n    </div>\n  </div>\n</section>\n', styles: ['/* src/app/features/landing/components/how-it-works/how-it-works.component.scss */\n.lp-section-head {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--primary) 18%, white);\n  color: var(--primary-dark, var(--primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);\n}\n.lp-section-title {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title em {\n  font-style: normal;\n  color: var(--primary);\n}\n.lp-section-sub {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head {\n    margin-bottom: 52px;\n  }\n  .lp-section-title {\n    font-size: 38px;\n  }\n  .lp-section-sub {\n    font-size: 17px;\n  }\n}\n.lp-hiw {\n  position: relative;\n  padding: 64px 16px;\n  background: var(--bg-main, #f8fafc);\n}\n.lp-hiw__container {\n  max-width: 1080px;\n  margin: 0 auto;\n}\n.lp-hiw__steps {\n  position: relative;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.lp-hiw__steps::before {\n  content: "";\n  position: absolute;\n  top: 24px;\n  bottom: 24px;\n  left: 47px;\n  width: 2px;\n  background:\n    repeating-linear-gradient(\n      to bottom,\n      color-mix(in srgb, var(--primary) 35%, transparent) 0 6px,\n      transparent 6px 12px);\n}\n.lp-hiw__step {\n  position: relative;\n  overflow: hidden;\n  padding: 22px 22px 22px 20px;\n  border-radius: 20px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.lp-hiw__step:hover {\n  transform: translateY(-3px);\n  border-color: color-mix(in srgb, var(--primary) 25%, white);\n  box-shadow: 0 18px 36px -20px rgba(15, 23, 42, 0.3);\n}\n.lp-hiw__step-bignum {\n  position: absolute;\n  top: -8px;\n  right: 12px;\n  font-size: 84px;\n  font-weight: 900;\n  line-height: 1;\n  letter-spacing: -4px;\n  color: color-mix(in srgb, var(--primary) 7%, white);\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.lp-hiw__step-top {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 0 14px;\n}\n.lp-hiw__step-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 54px;\n  height: 54px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      140deg,\n      var(--primary) 0%,\n      var(--primary-light) 100%);\n  color: #fff;\n  box-shadow: 0 10px 20px -10px color-mix(in srgb, var(--primary) 90%, transparent);\n}\n.lp-hiw__step-icon mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-hiw__step-num {\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--secondary) 18%, white);\n  color: color-mix(in srgb, var(--secondary) 60%, black);\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.lp-hiw__step-title {\n  position: relative;\n  margin: 0 0 6px;\n  font-size: 18px;\n  font-weight: 800;\n  color: var(--text-primary, #111827);\n}\n.lp-hiw__step-desc {\n  position: relative;\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n}\n.lp-hiw__cta {\n  display: flex;\n  justify-content: center;\n  margin: 36px 0 0;\n}\n.lp-hiw__btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 52px;\n  padding: 0 26px;\n  border-radius: 14px;\n  background: var(--primary);\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  box-shadow: 0 14px 28px -14px color-mix(in srgb, var(--primary) 85%, transparent);\n  transition: background 0.2s, transform 0.15s;\n}\n.lp-hiw__btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  transition: transform 0.2s;\n}\n.lp-hiw__btn:hover {\n  background: var(--primary-dark);\n}\n.lp-hiw__btn:hover mat-icon {\n  transform: translateX(3px);\n}\n.lp-hiw__btn:active {\n  transform: scale(0.98);\n}\n.lp-hiw__btn:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--primary) 45%, transparent);\n  outline-offset: 2px;\n}\n@media (min-width: 768px) {\n  .lp-hiw {\n    padding: 88px 24px;\n  }\n  .lp-hiw__steps {\n    flex-direction: row;\n    gap: 24px;\n  }\n  .lp-hiw__steps::before {\n    top: 50px;\n    bottom: auto;\n    left: 12%;\n    right: 12%;\n    width: auto;\n    height: 2px;\n    background:\n      repeating-linear-gradient(\n        to right,\n        color-mix(in srgb, var(--primary) 35%, transparent) 0 6px,\n        transparent 6px 12px);\n  }\n  .lp-hiw__step {\n    flex: 1;\n    padding: 26px 24px 28px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-hiw__step {\n    transition: none;\n  }\n  .lp-hiw__step:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=how-it-works.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HowItWorksComponent, { className: "HowItWorksComponent", filePath: "src/app/features/landing/components/how-it-works/how-it-works.component.ts", lineNumber: 20 });
})();

// src/app/features/landing/components/features-section/features-section.component.ts
var _forTrack02 = ($index, $item) => $item.title;
function FeaturesSectionComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7)(1, "span", 8)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 9)(5, "h3", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 11);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r1.description);
  }
}
var FeaturesSectionComponent = class _FeaturesSectionComponent {
  constructor() {
    this.features = [
      { icon: "inventory_2", title: "Gestion des produits", description: "Ajoutez, organisez et g\xE9rez vos produits facilement avec photos et prix." },
      { icon: "link", title: "Lien partageable", description: "Un lien unique pour votre boutique \xE0 partager partout sur les r\xE9seaux sociaux." },
      // { icon: 'receipt_long',    title: 'Commandes clients',     description: 'Toutes vos commandes centralisées et accessibles depuis votre tableau de bord.' },
      { icon: "public", title: "Boutique publique", description: "Votre boutique accessible \xE0 tout moment, sur tous les appareils." },
      { icon: "smartphone", title: "Responsive mobile", description: "Interface parfaite sur tous les \xE9crans \u2014 t\xE9l\xE9phone, tablette ou ordinateur." },
      { icon: "bar_chart", title: "Statistiques", description: "Suivez les visites, les sources de trafic et les performances de votre boutique." },
      // { icon: 'payments',        title: 'Paiement mobile',       description: 'Intégration Mobile Money (Orange Money, Moov) en cours de déploiement.' },
      { icon: "chat", title: "WhatsApp int\xE9gr\xE9", description: "Vos clients passent commande directement via WhatsApp en un seul clic." }
    ];
  }
  static {
    this.\u0275fac = function FeaturesSectionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FeaturesSectionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeaturesSectionComponent, selectors: [["app-features-section"]], decls: 14, vars: 0, consts: [["aria-labelledby", "lp-features-title", 1, "lp-features"], [1, "lp-features__container"], [1, "lp-section-head"], [1, "lp-section-label"], ["id", "lp-features-title", 1, "lp-section-title"], [1, "lp-section-sub"], [1, "lp-features__grid"], [1, "lp-features__card"], [1, "lp-features__icon"], [1, "lp-features__text"], [1, "lp-features__card-title"], [1, "lp-features__card-desc"]], template: function FeaturesSectionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Fonctionnalit\xE9s");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h2", 4);
        \u0275\u0275text(6, "Tout ce dont vous avez besoin pour ");
        \u0275\u0275elementStart(7, "em");
        \u0275\u0275text(8, "vendre en ligne");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "Des outils simples, pens\xE9s pour les commer\xE7ants qui vendent depuis leur t\xE9l\xE9phone.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "ul", 6);
        \u0275\u0275repeaterCreate(12, FeaturesSectionComponent_For_13_Template, 9, 3, "li", 7, _forTrack02);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(12);
        \u0275\u0275repeater(ctx.features);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['\n.lp-section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%primary) 18%, white);\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--%NS%primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%primary) 20%, transparent);\n}\n.lp-section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--%NS%text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  color: var(--%NS%primary);\n}\n.lp-section-sub[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head[_ngcontent-%COMP%] {\n    margin-bottom: 52px;\n  }\n  .lp-section-title[_ngcontent-%COMP%] {\n    font-size: 38px;\n  }\n  .lp-section-sub[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.lp-features[_ngcontent-%COMP%] {\n  padding: 64px 16px;\n  background: #fff;\n}\n.lp-features__container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.lp-features__grid[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.lp-features__card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.lp-features__card[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  inset: auto 18px 0;\n  height: 3px;\n  border-radius: 3px 3px 0 0;\n  background:\n    linear-gradient(\n      90deg,\n      var(--%NS%primary),\n      var(--%NS%primary-light));\n  opacity: 0;\n  transform: scaleX(0.4);\n  transition: opacity 0.25s, transform 0.25s;\n}\n.lp-features__card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  border-color: color-mix(in srgb, var(--%NS%primary) 22%, white);\n  box-shadow: 0 18px 36px -22px rgba(15, 23, 42, 0.35);\n}\n.lp-features__card[_ngcontent-%COMP%]:hover::after {\n  opacity: 1;\n  transform: none;\n}\n.lp-features__card[_ngcontent-%COMP%]:hover   .lp-features__icon[_ngcontent-%COMP%] {\n  background: var(--%NS%primary);\n  color: #fff;\n}\n.lp-features__icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--%NS%primary) 10%, white);\n  color: var(--%NS%primary);\n  transition: background 0.2s, color 0.2s;\n}\n.lp-features__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.lp-features__text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.lp-features__card-title[_ngcontent-%COMP%] {\n  margin: 2px 0 4px;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-features__card-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.55;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n@media (min-width: 600px) {\n  .lp-features__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n}\n@media (min-width: 768px) {\n  .lp-features[_ngcontent-%COMP%] {\n    padding: 88px 24px;\n  }\n}\n@media (min-width: 960px) {\n  .lp-features__grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n  }\n  .lp-features__card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 18px;\n    padding: 26px 24px;\n  }\n  .lp-features__icon[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 52px;\n    border-radius: 16px;\n  }\n  .lp-features__card-title[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-features__card[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .lp-features__card[_ngcontent-%COMP%]:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=features-section.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FeaturesSectionComponent, [{
    type: Component,
    args: [{ selector: "app-features-section", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: '<section class="lp-features" aria-labelledby="lp-features-title">\n  <div class="lp-features__container">\n    <div class="lp-section-head">\n      <span class="lp-section-label">Fonctionnalit\xE9s</span>\n      <h2 class="lp-section-title" id="lp-features-title">Tout ce dont vous avez besoin pour <em>vendre en ligne</em></h2>\n      <p class="lp-section-sub">Des outils simples, pens\xE9s pour les commer\xE7ants qui vendent depuis leur t\xE9l\xE9phone.</p>\n    </div>\n\n    <ul class="lp-features__grid">\n      @for (f of features; track f.title) {\n        <li class="lp-features__card">\n          <span class="lp-features__icon"><mat-icon>{{ f.icon }}</mat-icon></span>\n          <div class="lp-features__text">\n            <h3 class="lp-features__card-title">{{ f.title }}</h3>\n            <p class="lp-features__card-desc">{{ f.description }}</p>\n          </div>\n        </li>\n      }\n    </ul>\n  </div>\n</section>\n', styles: ['/* src/app/features/landing/components/features-section/features-section.component.scss */\n.lp-section-head {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--primary) 18%, white);\n  color: var(--primary-dark, var(--primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);\n}\n.lp-section-title {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title em {\n  font-style: normal;\n  color: var(--primary);\n}\n.lp-section-sub {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head {\n    margin-bottom: 52px;\n  }\n  .lp-section-title {\n    font-size: 38px;\n  }\n  .lp-section-sub {\n    font-size: 17px;\n  }\n}\n.lp-features {\n  padding: 64px 16px;\n  background: #fff;\n}\n.lp-features__container {\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.lp-features__grid {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.lp-features__card {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.lp-features__card::after {\n  content: "";\n  position: absolute;\n  inset: auto 18px 0;\n  height: 3px;\n  border-radius: 3px 3px 0 0;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--primary-light));\n  opacity: 0;\n  transform: scaleX(0.4);\n  transition: opacity 0.25s, transform 0.25s;\n}\n.lp-features__card:hover {\n  transform: translateY(-3px);\n  border-color: color-mix(in srgb, var(--primary) 22%, white);\n  box-shadow: 0 18px 36px -22px rgba(15, 23, 42, 0.35);\n}\n.lp-features__card:hover::after {\n  opacity: 1;\n  transform: none;\n}\n.lp-features__card:hover .lp-features__icon {\n  background: var(--primary);\n  color: #fff;\n}\n.lp-features__icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--primary) 10%, white);\n  color: var(--primary);\n  transition: background 0.2s, color 0.2s;\n}\n.lp-features__icon mat-icon {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.lp-features__text {\n  min-width: 0;\n}\n.lp-features__card-title {\n  margin: 2px 0 4px;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--text-primary, #111827);\n}\n.lp-features__card-desc {\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.55;\n  color: var(--text-secondary, #6b7280);\n}\n@media (min-width: 600px) {\n  .lp-features__grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n}\n@media (min-width: 768px) {\n  .lp-features {\n    padding: 88px 24px;\n  }\n}\n@media (min-width: 960px) {\n  .lp-features__grid {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n  }\n  .lp-features__card {\n    flex-direction: column;\n    gap: 18px;\n    padding: 26px 24px;\n  }\n  .lp-features__icon {\n    width: 52px;\n    height: 52px;\n    border-radius: 16px;\n  }\n  .lp-features__card-title {\n    font-size: 17px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-features__card {\n    transition: none;\n  }\n  .lp-features__card:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=features-section.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeaturesSectionComponent, { className: "FeaturesSectionComponent", filePath: "src/app/features/landing/components/features-section/features-section.component.ts", lineNumber: 18 });
})();

// src/app/features/landing/components/for-who/for-who.component.ts
var _forTrack03 = ($index, $item) => $item.title;
function ForWhoComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 10)(1, "span", 11)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3", 12);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r1 = ctx.$implicit;
    \u0275\u0275styleProp("--%NS%c", p_r1.color);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r1.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r1.description);
  }
}
var ForWhoComponent = class _ForWhoComponent {
  constructor() {
    this.profiles = [
      { icon: "smartphone", title: "Vendeurs WhatsApp", description: "Transformez vos groupes WhatsApp en v\xE9ritable boutique professionnelle.", color: "#25D366" },
      { icon: "storefront", title: "Commer\xE7ants locaux", description: "Digitalisez votre commerce et touchez des clients bien au-del\xE0 du quartier.", color: "#F59E0B" },
      { icon: "school", title: "\xC9tudiants entrepreneurs", description: "Lancez votre activit\xE9 sans capital et vendez depuis votre t\xE9l\xE9phone.", color: "#3B82F6" },
      { icon: "music_note", title: "Influenceurs TikTok", description: "Mon\xE9tisez votre communaut\xE9 avec une boutique li\xE9e \xE0 votre profil TikTok.", color: "#010101" },
      { icon: "photo_camera", title: "Boutiques Instagram", description: "Un lien en bio qui dirige vos abonn\xE9s vers une boutique compl\xE8te.", color: "#E1306C" },
      { icon: "business", title: "PME & Marques", description: "Une solution simple et abordable pour vendre en ligne sans technicit\xE9.", color: "#5B21B6" }
    ];
  }
  static {
    this.\u0275fac = function ForWhoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ForWhoComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ForWhoComponent, selectors: [["app-for-who"]], decls: 19, vars: 0, consts: [["aria-labelledby", "lp-forw-title", 1, "lp-forw"], [1, "lp-forw__container"], [1, "lp-section-head"], [1, "lp-section-label"], ["id", "lp-forw-title", 1, "lp-section-title"], [1, "lp-section-sub"], [1, "lp-forw__scroll-track"], [1, "lp-forw__cards"], [1, "lp-forw__card", 3, "--%NS%c"], ["aria-hidden", "true", 1, "lp-forw__hint"], [1, "lp-forw__card"], [1, "lp-forw__card-avatar"], [1, "lp-forw__card-title"], [1, "lp-forw__card-desc"]], template: function ForWhoComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Pour qui ?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h2", 4);
        \u0275\u0275text(6, "Pens\xE9e pour ");
        \u0275\u0275elementStart(7, "em");
        \u0275\u0275text(8, "tous les vendeurs");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "Que vous vendiez sur WhatsApp, en boutique ou sur les r\xE9seaux sociaux, JeCr\xE9eMaBoutique s'adapte \xE0 votre activit\xE9.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 6)(12, "ul", 7);
        \u0275\u0275repeaterCreate(13, ForWhoComponent_For_14_Template, 8, 5, "li", 8, _forTrack03);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "p", 9)(16, "mat-icon");
        \u0275\u0275text(17, "swipe");
        \u0275\u0275elementEnd();
        \u0275\u0275text(18, " Faites glisser pour voir plus ");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275repeater(ctx.profiles);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.lp-section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%primary) 18%, white);\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--%NS%primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%primary) 20%, transparent);\n}\n.lp-section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--%NS%text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  color: var(--%NS%primary);\n}\n.lp-section-sub[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head[_ngcontent-%COMP%] {\n    margin-bottom: 52px;\n  }\n  .lp-section-title[_ngcontent-%COMP%] {\n    font-size: 38px;\n  }\n  .lp-section-sub[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.lp-forw[_ngcontent-%COMP%] {\n  padding: 64px 0;\n  background: var(--%NS%bg-main, #f8fafc);\n}\n.lp-forw__container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 0 16px;\n}\n.lp-forw__scroll-track[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  padding: 6px 16px 18px;\n  scroll-snap-type: x mandatory;\n  scroll-padding-inline: 16px;\n  scrollbar-width: none;\n}\n.lp-forw__scroll-track[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.lp-forw__cards[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  gap: 14px;\n  width: max-content;\n}\n.lp-forw__card[_ngcontent-%COMP%] {\n  --%NS%c: var(--%NS%primary);\n  position: relative;\n  overflow: hidden;\n  flex-shrink: 0;\n  width: 248px;\n  padding: 24px 20px 22px;\n  border-radius: 20px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  scroll-snap-align: start;\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.lp-forw__card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto;\n  height: 4px;\n  background: var(--%NS%c);\n}\n.lp-forw__card[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: -60px;\n  right: -60px;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle,\n      color-mix(in srgb, var(--%NS%c) 14%, transparent),\n      transparent 70%);\n  pointer-events: none;\n}\n.lp-forw__card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  border-color: color-mix(in srgb, var(--%NS%c) 30%, white);\n  box-shadow: 0 20px 40px -24px color-mix(in srgb, var(--%NS%c) 60%, rgba(15, 23, 42, 0.4));\n}\n.lp-forw__card-avatar[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  margin: 0 0 16px;\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--%NS%c) 13%, white);\n  color: var(--%NS%c);\n}\n.lp-forw__card-avatar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-forw__card-title[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 0 0 6px;\n  font-size: 16.5px;\n  font-weight: 800;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-forw__card-desc[_ngcontent-%COMP%] {\n  position: relative;\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.55;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n.lp-forw__hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #9ca3af;\n}\n.lp-forw__hint[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n@media (min-width: 768px) {\n  .lp-forw[_ngcontent-%COMP%] {\n    padding: 88px 0;\n  }\n  .lp-forw__scroll-track[_ngcontent-%COMP%] {\n    overflow-x: visible;\n    padding: 6px 24px;\n  }\n  .lp-forw__cards[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n    width: 100%;\n    max-width: 1100px;\n    margin: 0 auto;\n  }\n  .lp-forw__card[_ngcontent-%COMP%] {\n    width: auto;\n    padding: 28px 24px 26px;\n  }\n  .lp-forw__hint[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-forw__card[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .lp-forw__card[_ngcontent-%COMP%]:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=for-who.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForWhoComponent, [{
    type: Component,
    args: [{ selector: "app-for-who", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<section class="lp-forw" aria-labelledby="lp-forw-title">
  <div class="lp-forw__container">
    <div class="lp-section-head">
      <span class="lp-section-label">Pour qui ?</span>
      <h2 class="lp-section-title" id="lp-forw-title">Pens\xE9e pour <em>tous les vendeurs</em></h2>
      <p class="lp-section-sub">Que vous vendiez sur WhatsApp, en boutique ou sur les r\xE9seaux sociaux, JeCr\xE9eMaBoutique s'adapte \xE0 votre activit\xE9.</p>
    </div>
  </div>

  <div class="lp-forw__scroll-track">
    <ul class="lp-forw__cards">
      @for (p of profiles; track p.title) {
        <li class="lp-forw__card" [style.--c]="p.color">
          <span class="lp-forw__card-avatar"><mat-icon>{{ p.icon }}</mat-icon></span>
          <h3 class="lp-forw__card-title">{{ p.title }}</h3>
          <p class="lp-forw__card-desc">{{ p.description }}</p>
        </li>
      }
    </ul>
  </div>
  <p class="lp-forw__hint" aria-hidden="true">
    <mat-icon>swipe</mat-icon> Faites glisser pour voir plus
  </p>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/for-who/for-who.component.scss */\n.lp-section-head {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--primary) 18%, white);\n  color: var(--primary-dark, var(--primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);\n}\n.lp-section-title {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title em {\n  font-style: normal;\n  color: var(--primary);\n}\n.lp-section-sub {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head {\n    margin-bottom: 52px;\n  }\n  .lp-section-title {\n    font-size: 38px;\n  }\n  .lp-section-sub {\n    font-size: 17px;\n  }\n}\n.lp-forw {\n  padding: 64px 0;\n  background: var(--bg-main, #f8fafc);\n}\n.lp-forw__container {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 0 16px;\n}\n.lp-forw__scroll-track {\n  overflow-x: auto;\n  padding: 6px 16px 18px;\n  scroll-snap-type: x mandatory;\n  scroll-padding-inline: 16px;\n  scrollbar-width: none;\n}\n.lp-forw__scroll-track::-webkit-scrollbar {\n  display: none;\n}\n.lp-forw__cards {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  gap: 14px;\n  width: max-content;\n}\n.lp-forw__card {\n  --c: var(--primary);\n  position: relative;\n  overflow: hidden;\n  flex-shrink: 0;\n  width: 248px;\n  padding: 24px 20px 22px;\n  border-radius: 20px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  scroll-snap-align: start;\n  transition:\n    transform 0.2s,\n    box-shadow 0.2s,\n    border-color 0.2s;\n}\n.lp-forw__card::before {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto;\n  height: 4px;\n  background: var(--c);\n}\n.lp-forw__card::after {\n  content: "";\n  position: absolute;\n  top: -60px;\n  right: -60px;\n  width: 140px;\n  height: 140px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle,\n      color-mix(in srgb, var(--c) 14%, transparent),\n      transparent 70%);\n  pointer-events: none;\n}\n.lp-forw__card:hover {\n  transform: translateY(-4px);\n  border-color: color-mix(in srgb, var(--c) 30%, white);\n  box-shadow: 0 20px 40px -24px color-mix(in srgb, var(--c) 60%, rgba(15, 23, 42, 0.4));\n}\n.lp-forw__card-avatar {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  margin: 0 0 16px;\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--c) 13%, white);\n  color: var(--c);\n}\n.lp-forw__card-avatar mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-forw__card-title {\n  position: relative;\n  margin: 0 0 6px;\n  font-size: 16.5px;\n  font-weight: 800;\n  color: var(--text-primary, #111827);\n}\n.lp-forw__card-desc {\n  position: relative;\n  margin: 0;\n  font-size: 14px;\n  line-height: 1.55;\n  color: var(--text-secondary, #6b7280);\n}\n.lp-forw__hint {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #9ca3af;\n}\n.lp-forw__hint mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n@media (min-width: 768px) {\n  .lp-forw {\n    padding: 88px 0;\n  }\n  .lp-forw__scroll-track {\n    overflow-x: visible;\n    padding: 6px 24px;\n  }\n  .lp-forw__cards {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n    width: 100%;\n    max-width: 1100px;\n    margin: 0 auto;\n  }\n  .lp-forw__card {\n    width: auto;\n    padding: 28px 24px 26px;\n  }\n  .lp-forw__hint {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-forw__card {\n    transition: none;\n  }\n  .lp-forw__card:hover {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=for-who.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ForWhoComponent, { className: "ForWhoComponent", filePath: "src/app/features/landing/components/for-who/for-who.component.ts", lineNumber: 19 });
})();

// src/app/features/landing/components/video-contact/video-contact.component.ts
var _forTrack04 = ($index, $item) => $item.label;
function VideoContactComponent_For_35_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 22)(1, "span", 23)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 24)(5, "span", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 26);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "mat-icon", 27);
    \u0275\u0275text(10, "north_east");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("--%NS%c", item_r1.color);
    \u0275\u0275property("href", item_r1.href, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("target", item_r1.href.startsWith("http") ? "_blank" : null)("rel", item_r1.href.startsWith("http") ? "noopener" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.value);
  }
}
function VideoContactComponent_For_35_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "span", 23)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 24)(5, "span", 25);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 26);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("--%NS%c", item_r1.color);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.value);
  }
}
function VideoContactComponent_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, VideoContactComponent_For_35_Conditional_1_Template, 11, 8, "a", 20)(2, VideoContactComponent_For_35_Conditional_2_Template, 9, 5, "div", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.href ? 1 : 2);
  }
}
var VideoContactComponent = class _VideoContactComponent {
  constructor() {
    this.contactItems = [
      {
        icon: "chat",
        label: "WhatsApp",
        value: "+226 65 70 46 96",
        href: "https://wa.me/22665704696",
        color: "#25D366"
      },
      {
        icon: "email",
        label: "Email",
        value: "jecreemaboutique@gmail.com",
        href: "mailto:jecreemaboutique@gmail.com",
        color: "#008060"
      },
      {
        icon: "schedule",
        label: "Heures d'ouverture",
        value: "Lun - Sam : 8h - 20h",
        color: "#008060"
      }
    ];
  }
  static {
    this.\u0275fac = function VideoContactComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VideoContactComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VideoContactComponent, selectors: [["app-video-contact"]], decls: 40, vars: 0, consts: [["aria-labelledby", "lp-vc-title", 1, "lp-vc"], [1, "lp-vc__container"], [1, "lp-section-head"], [1, "lp-section-label"], ["id", "lp-vc-title", 1, "lp-section-title"], [1, "lp-section-sub"], [1, "lp-vc__grid"], [1, "lp-vc__card", "lp-vc__card--video"], [1, "lp-vc__video-wrap"], ["src", "assets/videos/demonstrating.mp4", "poster", "assets/videos/demo.png", "controls", "", "preload", "metadata", "playsinline", "", 1, "lp-vc__video"], [1, "lp-vc__video-caption"], [1, "lp-vc__caption-icon"], [1, "lp-vc__card-title"], [1, "lp-vc__card-desc"], [1, "lp-vc__card", "lp-vc__card--contact"], [1, "lp-vc__contact-badge"], [1, "lp-vc__contacts"], ["href", "https://wa.me/22665704696", "target", "_blank", "rel", "noopener", 1, "lp-vc__btn-primary"], ["viewBox", "0 0 24 24", "width", "20", "height", "20", "aria-hidden", "true", "fill", "currentColor"], ["d", "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.3 11.3 0 0 0 5.4 1.38h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04"], [1, "lp-vc__contact-row", 3, "href", "--%NS%c"], [1, "lp-vc__contact-row", 3, "--%NS%c"], [1, "lp-vc__contact-row", 3, "href"], [1, "lp-vc__contact-icon"], [1, "lp-vc__contact-info"], [1, "lp-vc__contact-label"], [1, "lp-vc__contact-value"], [1, "lp-vc__contact-go"], [1, "lp-vc__contact-row"]], template: function VideoContactComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "D\xE9mo & contact");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h2", 4);
        \u0275\u0275text(6, "D\xE9couvrez la plateforme ");
        \u0275\u0275elementStart(7, "em");
        \u0275\u0275text(8, "en vid\xE9o");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "Une d\xE9monstration rapide d'une vraie boutique, et une \xE9quipe disponible pour r\xE9pondre \xE0 vos questions.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "article", 7)(13, "div", 8)(14, "video", 9);
        \u0275\u0275text(15, " Votre navigateur ne supporte pas la lecture vid\xE9o. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 10)(17, "span", 11)(18, "mat-icon");
        \u0275\u0275text(19, "play_circle");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div")(21, "h3", 12);
        \u0275\u0275text(22, "D\xE9monstration d'une boutique d\xE9j\xE0 cr\xE9\xE9e");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 13);
        \u0275\u0275text(24, "Regardez comment \xE7a fonctionne, puis cr\xE9ez la v\xF4tre en moins de 60\xA0secondes.");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(25, "article", 14)(26, "span", 15)(27, "mat-icon");
        \u0275\u0275text(28, "support_agent");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "h3", 12);
        \u0275\u0275text(30, "Une question\xA0? Parlons-en\xA0!");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "p", 13);
        \u0275\u0275text(32, " Notre \xE9quipe est l\xE0 pour vous accompagner et r\xE9pondre \xE0 toutes vos questions. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "ul", 16);
        \u0275\u0275repeaterCreate(34, VideoContactComponent_For_35_Template, 3, 1, "li", null, _forTrack04);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "a", 17);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(37, "svg", 18);
        \u0275\u0275element(38, "path", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275text(39, " Nous \xE9crire sur WhatsApp ");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(34);
        \u0275\u0275repeater(ctx.contactItems);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.lp-section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%primary) 18%, white);\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--%NS%primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%primary) 20%, transparent);\n}\n.lp-section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--%NS%text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  color: var(--%NS%primary);\n}\n.lp-section-sub[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head[_ngcontent-%COMP%] {\n    margin-bottom: 52px;\n  }\n  .lp-section-title[_ngcontent-%COMP%] {\n    font-size: 38px;\n  }\n  .lp-section-sub[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.lp-vc[_ngcontent-%COMP%] {\n  padding: 64px 0;\n  background: #fff;\n}\n.lp-vc__container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 0 16px;\n}\n.lp-vc__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 20px;\n}\n.lp-vc__card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border-radius: 24px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  box-shadow: 0 24px 48px -32px rgba(15, 23, 42, 0.35);\n}\n.lp-vc__card-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-vc__card-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n.lp-vc__card--video[_ngcontent-%COMP%] {\n  overflow: hidden;\n  padding: 8px;\n}\n.lp-vc__video-wrap[_ngcontent-%COMP%] {\n  overflow: hidden;\n  aspect-ratio: 16/9;\n  border-radius: 18px;\n  background: #0b0f17;\n  line-height: 0;\n}\n.lp-vc__video[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.lp-vc__video-caption[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 18px 14px 14px;\n}\n.lp-vc__caption-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--%NS%primary) 10%, white);\n  color: var(--%NS%primary);\n}\n.lp-vc__caption-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.lp-vc__card--contact[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  padding: 26px 22px 22px;\n  background:\n    radial-gradient(\n      120% 60% at 100% 0%,\n      color-mix(in srgb, var(--%NS%primary) 8%, transparent),\n      transparent 60%),\n    #fff;\n}\n.lp-vc__contact-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  margin: 0 0 16px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      140deg,\n      var(--%NS%primary) 0%,\n      var(--%NS%primary-light) 100%);\n  color: #fff;\n  box-shadow: 0 10px 20px -10px color-mix(in srgb, var(--%NS%primary) 90%, transparent);\n}\n.lp-vc__contact-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-vc__contacts[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 20px 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.lp-vc__contact-row[_ngcontent-%COMP%] {\n  --%NS%c: var(--%NS%primary);\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  border: 1px solid #eceef2;\n  background: #fff;\n  color: inherit;\n  text-decoration: none;\n  transition:\n    border-color 0.2s,\n    background 0.2s,\n    transform 0.15s;\n}\n.lp-vc__contact-row[href][_ngcontent-%COMP%]:hover {\n  border-color: color-mix(in srgb, var(--%NS%c) 45%, white);\n  background: color-mix(in srgb, var(--%NS%c) 5%, white);\n}\n.lp-vc__contact-row[href][_ngcontent-%COMP%]:hover   .lp-vc__contact-go[_ngcontent-%COMP%] {\n  color: var(--%NS%c);\n  transform: translate(2px, -2px);\n}\n.lp-vc__contact-row[href][_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%c);\n  outline-offset: 2px;\n}\n.lp-vc__contact-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--%NS%c) 12%, white);\n  color: var(--%NS%c);\n}\n.lp-vc__contact-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.lp-vc__contact-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lp-vc__contact-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.lp-vc__contact-value[_ngcontent-%COMP%] {\n  overflow: hidden;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--%NS%text-primary, #111827);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.lp-vc__contact-go[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #c4c9d0;\n  transition: transform 0.2s, color 0.2s;\n}\n.lp-vc__btn-primary[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 52px;\n  margin-top: auto;\n  padding: 0 20px;\n  border-radius: 14px;\n  background: #25d366;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  box-shadow: 0 14px 26px -14px rgba(37, 211, 102, 0.9);\n  transition: background 0.2s, transform 0.15s;\n}\n.lp-vc__btn-primary[_ngcontent-%COMP%]:hover {\n  background: #1ebe5a;\n}\n.lp-vc__btn-primary[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.lp-vc__btn-primary[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid rgba(37, 211, 102, 0.45);\n  outline-offset: 2px;\n}\n@media (min-width: 768px) {\n  .lp-vc[_ngcontent-%COMP%] {\n    padding: 88px 0;\n  }\n  .lp-vc__container[_ngcontent-%COMP%] {\n    padding: 0 24px;\n  }\n}\n@media (min-width: 900px) {\n  .lp-vc__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1.45fr 1fr;\n    gap: 24px;\n    align-items: stretch;\n  }\n  .lp-vc__card--contact[_ngcontent-%COMP%] {\n    padding: 32px 28px 28px;\n  }\n  .lp-vc__card-title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n}\n/*# sourceMappingURL=video-contact.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VideoContactComponent, [{
    type: Component,
    args: [{ selector: "app-video-contact", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<section class="lp-vc" aria-labelledby="lp-vc-title">
  <div class="lp-vc__container">

    <div class="lp-section-head">
      <span class="lp-section-label">D\xE9mo &amp; contact</span>
      <h2 class="lp-section-title" id="lp-vc-title">D\xE9couvrez la plateforme <em>en vid\xE9o</em></h2>
      <p class="lp-section-sub">Une d\xE9monstration rapide d'une vraie boutique, et une \xE9quipe disponible pour r\xE9pondre \xE0 vos questions.</p>
    </div>

    <div class="lp-vc__grid">

      <!-- \u2500\u2500 Vid\xE9o \u2500\u2500 -->
      <article class="lp-vc__card lp-vc__card--video">
        <div class="lp-vc__video-wrap">
          <video
            class="lp-vc__video"
            src="assets/videos/demonstrating.mp4"
            poster="assets/videos/demo.png"
            controls
            preload="metadata"
            playsinline>
            Votre navigateur ne supporte pas la lecture vid\xE9o.
          </video>
        </div>
        <div class="lp-vc__video-caption">
          <span class="lp-vc__caption-icon"><mat-icon>play_circle</mat-icon></span>
          <div>
            <h3 class="lp-vc__card-title">D\xE9monstration d'une boutique d\xE9j\xE0 cr\xE9\xE9e</h3>
            <p class="lp-vc__card-desc">Regardez comment \xE7a fonctionne, puis cr\xE9ez la v\xF4tre en moins de 60&nbsp;secondes.</p>
          </div>
        </div>
      </article>

      <!-- \u2500\u2500 Contact \u2500\u2500 -->
      <article class="lp-vc__card lp-vc__card--contact">
        <span class="lp-vc__contact-badge">
          <mat-icon>support_agent</mat-icon>
        </span>
        <h3 class="lp-vc__card-title">Une question&nbsp;? Parlons-en&nbsp;!</h3>
        <p class="lp-vc__card-desc">
          Notre \xE9quipe est l\xE0 pour vous accompagner et r\xE9pondre \xE0 toutes vos questions.
        </p>

        <ul class="lp-vc__contacts">
          @for (item of contactItems; track item.label) {
            <li>
              @if (item.href) {
                <a [href]="item.href" class="lp-vc__contact-row" [style.--c]="item.color"
                   [attr.target]="item.href.startsWith('http') ? '_blank' : null"
                   [attr.rel]="item.href.startsWith('http') ? 'noopener' : null">
                  <span class="lp-vc__contact-icon"><mat-icon>{{ item.icon }}</mat-icon></span>
                  <span class="lp-vc__contact-info">
                    <span class="lp-vc__contact-label">{{ item.label }}</span>
                    <span class="lp-vc__contact-value">{{ item.value }}</span>
                  </span>
                  <mat-icon class="lp-vc__contact-go">north_east</mat-icon>
                </a>
              } @else {
                <div class="lp-vc__contact-row" [style.--c]="item.color">
                  <span class="lp-vc__contact-icon"><mat-icon>{{ item.icon }}</mat-icon></span>
                  <span class="lp-vc__contact-info">
                    <span class="lp-vc__contact-label">{{ item.label }}</span>
                    <span class="lp-vc__contact-value">{{ item.value }}</span>
                  </span>
                </div>
              }
            </li>
          }
        </ul>

        <a href="https://wa.me/22665704696" class="lp-vc__btn-primary" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.3 11.3 0 0 0 5.4 1.38h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04"/>
          </svg>
          Nous \xE9crire sur WhatsApp
        </a>
      </article>

    </div>
  </div>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/video-contact/video-contact.component.scss */\n.lp-section-head {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--primary) 18%, white);\n  color: var(--primary-dark, var(--primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);\n}\n.lp-section-title {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title em {\n  font-style: normal;\n  color: var(--primary);\n}\n.lp-section-sub {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head {\n    margin-bottom: 52px;\n  }\n  .lp-section-title {\n    font-size: 38px;\n  }\n  .lp-section-sub {\n    font-size: 17px;\n  }\n}\n.lp-vc {\n  padding: 64px 0;\n  background: #fff;\n}\n.lp-vc__container {\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 0 16px;\n}\n.lp-vc__grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 20px;\n}\n.lp-vc__card {\n  display: flex;\n  flex-direction: column;\n  border-radius: 24px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  box-shadow: 0 24px 48px -32px rgba(15, 23, 42, 0.35);\n}\n.lp-vc__card-title {\n  margin: 0 0 6px;\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: var(--text-primary, #111827);\n}\n.lp-vc__card-desc {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n}\n.lp-vc__card--video {\n  overflow: hidden;\n  padding: 8px;\n}\n.lp-vc__video-wrap {\n  overflow: hidden;\n  aspect-ratio: 16/9;\n  border-radius: 18px;\n  background: #0b0f17;\n  line-height: 0;\n}\n.lp-vc__video {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.lp-vc__video-caption {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 18px 14px 14px;\n}\n.lp-vc__caption-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--primary) 10%, white);\n  color: var(--primary);\n}\n.lp-vc__caption-icon mat-icon {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.lp-vc__card--contact {\n  position: relative;\n  overflow: hidden;\n  padding: 26px 22px 22px;\n  background:\n    radial-gradient(\n      120% 60% at 100% 0%,\n      color-mix(in srgb, var(--primary) 8%, transparent),\n      transparent 60%),\n    #fff;\n}\n.lp-vc__contact-badge {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  margin: 0 0 16px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      140deg,\n      var(--primary) 0%,\n      var(--primary-light) 100%);\n  color: #fff;\n  box-shadow: 0 10px 20px -10px color-mix(in srgb, var(--primary) 90%, transparent);\n}\n.lp-vc__contact-badge mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-vc__contacts {\n  list-style: none;\n  margin: 20px 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.lp-vc__contact-row {\n  --c: var(--primary);\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  border: 1px solid #eceef2;\n  background: #fff;\n  color: inherit;\n  text-decoration: none;\n  transition:\n    border-color 0.2s,\n    background 0.2s,\n    transform 0.15s;\n}\n.lp-vc__contact-row[href]:hover {\n  border-color: color-mix(in srgb, var(--c) 45%, white);\n  background: color-mix(in srgb, var(--c) 5%, white);\n}\n.lp-vc__contact-row[href]:hover .lp-vc__contact-go {\n  color: var(--c);\n  transform: translate(2px, -2px);\n}\n.lp-vc__contact-row[href]:focus-visible {\n  outline: 2px solid var(--c);\n  outline-offset: 2px;\n}\n.lp-vc__contact-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--c) 12%, white);\n  color: var(--c);\n}\n.lp-vc__contact-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.lp-vc__contact-info {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lp-vc__contact-label {\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.lp-vc__contact-value {\n  overflow: hidden;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.lp-vc__contact-go {\n  flex-shrink: 0;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #c4c9d0;\n  transition: transform 0.2s, color 0.2s;\n}\n.lp-vc__btn-primary {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 52px;\n  margin-top: auto;\n  padding: 0 20px;\n  border-radius: 14px;\n  background: #25d366;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  box-shadow: 0 14px 26px -14px rgba(37, 211, 102, 0.9);\n  transition: background 0.2s, transform 0.15s;\n}\n.lp-vc__btn-primary:hover {\n  background: #1ebe5a;\n}\n.lp-vc__btn-primary:active {\n  transform: scale(0.98);\n}\n.lp-vc__btn-primary:focus-visible {\n  outline: 3px solid rgba(37, 211, 102, 0.45);\n  outline-offset: 2px;\n}\n@media (min-width: 768px) {\n  .lp-vc {\n    padding: 88px 0;\n  }\n  .lp-vc__container {\n    padding: 0 24px;\n  }\n}\n@media (min-width: 900px) {\n  .lp-vc__grid {\n    grid-template-columns: 1.45fr 1fr;\n    gap: 24px;\n    align-items: stretch;\n  }\n  .lp-vc__card--contact {\n    padding: 32px 28px 28px;\n  }\n  .lp-vc__card-title {\n    font-size: 20px;\n  }\n}\n/*# sourceMappingURL=video-contact.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VideoContactComponent, { className: "VideoContactComponent", filePath: "src/app/features/landing/components/video-contact/video-contact.component.ts", lineNumber: 20 });
})();

// src/app/features/landing/components/faq/faq.component.ts
var _forTrack05 = ($index, $item) => $item.id;
function FaqComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function FaqComponent_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function FaqComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function FaqComponent_For_24_Template_button_click_0_listener() {
      const cat_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectCategory(cat_r4.id));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-active", ctx_r1.activeCategory() === cat_r4.id);
    \u0275\u0275attribute("aria-checked", ctx_r1.activeCategory() === cat_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r4.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r4.label, " ");
  }
}
function FaqComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r1.resultCount(), " question", ctx_r1.resultCount() > 1 ? "s" : "", " ");
  }
}
function FaqComponent_Conditional_39_For_2_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "h4", 31)(2, "button", 32);
    \u0275\u0275listener("click", function FaqComponent_Conditional_39_For_2_For_7_Template_button_click_2_listener() {
      const item_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggle(item_r6.id));
    });
    \u0275\u0275elementStart(3, "span", 33);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 34)(6, "mat-icon");
    \u0275\u0275text(7, "add");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(8, "div", 35)(9, "div", 36)(10, "p", 37);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("is-open", ctx_r1.isOpen(item_r6.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("id", "faq-q-" + item_r6.id);
    \u0275\u0275attribute("aria-expanded", ctx_r1.isOpen(item_r6.id))("aria-controls", "faq-a-" + item_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.question);
    \u0275\u0275advance(4);
    \u0275\u0275property("id", "faq-a-" + item_r6.id);
    \u0275\u0275attribute("aria-labelledby", "faq-q-" + item_r6.id)("aria-hidden", !ctx_r1.isOpen(item_r6.id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r6.answer);
  }
}
function FaqComponent_Conditional_39_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "h3", 26)(2, "mat-icon", 27);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 28);
    \u0275\u0275repeaterCreate(6, FaqComponent_Conditional_39_For_2_For_7_Template, 12, 10, "div", 29, _forTrack05);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r7 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cat_r7.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r7.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(cat_r7.items);
  }
}
function FaqComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275repeaterCreate(1, FaqComponent_Conditional_39_For_2_Template, 8, 2, "div", 25, _forTrack05);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.filteredCategories());
  }
}
function FaqComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "span", 38)(2, "mat-icon");
    \u0275\u0275text(3, "search_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 39);
    \u0275\u0275text(5, "Aucune question ne correspond \xE0 votre recherche.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 40);
    \u0275\u0275text(7, " Essayez un autre mot, ou ");
    \u0275\u0275elementStart(8, "a", 41);
    \u0275\u0275text(9, "contactez-nous");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 42);
    \u0275\u0275listener("click", function FaqComponent_Conditional_40_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resetFilters());
    });
    \u0275\u0275text(12, "R\xE9initialiser");
    \u0275\u0275elementEnd()();
  }
}
function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'");
}
var FaqComponent = class _FaqComponent {
  constructor() {
    this.categories = [
      { id: "boutique", label: "Cr\xE9er ma boutique", icon: "storefront" },
      { id: "produits", label: "Produits et cat\xE9gories", icon: "inventory_2" },
      { id: "commandes", label: "Commandes", icon: "receipt_long" },
      { id: "visibilite", label: "Visibilit\xE9 et partage", icon: "share" },
      { id: "gestion", label: "Gestion", icon: "settings" },
      { id: "assistance", label: "Assistance", icon: "support_agent" }
    ];
    this.items = [
      {
        id: "q1",
        categoryId: "boutique",
        question: "Qu\u2019est-ce que JeCr\xE9eMaBoutique ?",
        answer: "JeCr\xE9eMaBoutique est une plateforme qui permet aux commer\xE7ants de cr\xE9er facilement leur boutique en ligne, de pr\xE9senter leurs produits et de permettre \xE0 leurs clients de les d\xE9couvrir et de les contacter."
      },
      {
        id: "q2",
        categoryId: "boutique",
        question: "Comment cr\xE9er ma boutique ?",
        answer: "Cliquez sur \xAB Cr\xE9er ma boutique \xBB et renseignez les informations demand\xE9es. Vous pouvez commencer directement, sans avoir \xE0 cr\xE9er un compte au pr\xE9alable."
      },
      {
        id: "q3",
        categoryId: "boutique",
        question: "Dois-je cr\xE9er un compte avant de cr\xE9er ma boutique ?",
        answer: "Non. Vous pouvez commencer directement par la cr\xE9ation de votre boutique."
      },
      {
        id: "q4",
        categoryId: "boutique",
        question: "Quelles sont les \xE9tapes pour cr\xE9er ma boutique ?",
        answer: "Vous renseignez d\u2019abord les informations de votre boutique, puis vous cr\xE9ez vos cat\xE9gories, ajoutez vos produits, personnalisez votre boutique, configurez les options n\xE9cessaires et enfin publiez votre boutique."
      },
      {
        id: "q5",
        categoryId: "produits",
        question: "Pourquoi dois-je cr\xE9er des cat\xE9gories ?",
        answer: "Les cat\xE9gories permettent de mieux organiser vos produits et facilitent la navigation de vos clients. Par exemple : V\xEAtements, Chaussures, Accessoires, \xC9lectronique, etc."
      },
      {
        id: "q6",
        categoryId: "produits",
        question: "Comment ajouter un produit ?",
        answer: "Apr\xE8s avoir cr\xE9\xE9 vos cat\xE9gories, vous pouvez ajouter vos produits avec leur nom, leurs photos, leur prix, leur description et leur cat\xE9gorie."
      },
      {
        id: "q12",
        categoryId: "produits",
        question: "Est-ce que je peux vendre diff\xE9rents types de produits ?",
        answer: "Oui. Vous pouvez cr\xE9er des cat\xE9gories adapt\xE9es \xE0 votre activit\xE9 et y ajouter vos diff\xE9rents produits."
      },
      {
        id: "q8",
        categoryId: "commandes",
        question: "Mes clients peuvent-ils commander sur ma boutique ?",
        answer: "Oui. Votre boutique permet \xE0 vos clients de consulter vos produits et d\u2019effectuer leurs demandes ou commandes selon les fonctionnalit\xE9s configur\xE9es sur votre boutique."
      },
      {
        id: "q9",
        categoryId: "visibilite",
        question: "Comment mes clients trouvent-ils ma boutique ?",
        answer: "Votre boutique dispose d\u2019un lien que vous pouvez partager avec vos clients sur WhatsApp, Facebook, Instagram ou tout autre canal de communication."
      },
      {
        id: "q10",
        categoryId: "visibilite",
        question: "Puis-je partager ma boutique sur WhatsApp ?",
        answer: "Oui. Vous pouvez partager facilement le lien de votre boutique avec vos clients et vos contacts WhatsApp."
      },
      {
        id: "q11",
        categoryId: "visibilite",
        question: "Puis-je personnaliser ma boutique ?",
        answer: "Oui. Vous pouvez personnaliser diff\xE9rents \xE9l\xE9ments de votre boutique afin qu\u2019elle corresponde \xE0 votre activit\xE9 et \xE0 votre image."
      },
      {
        id: "q7",
        categoryId: "gestion",
        question: "Puis-je modifier ma boutique apr\xE8s sa publication ?",
        answer: "Oui. Vous pouvez mettre \xE0 jour les informations de votre boutique, vos cat\xE9gories et vos produits afin de garder votre boutique \xE0 jour."
      },
      {
        id: "q13",
        categoryId: "gestion",
        question: "Puis-je utiliser JeCr\xE9eMaBoutique depuis mon t\xE9l\xE9phone ?",
        answer: "Oui. La plateforme est con\xE7ue pour \xEAtre utilis\xE9e sur t\xE9l\xE9phone, tablette et ordinateur."
      },
      {
        id: "q14",
        categoryId: "assistance",
        question: "Que faire si j\u2019ai besoin d\u2019aide ?",
        answer: "Si vous rencontrez une difficult\xE9 lors de la cr\xE9ation ou de la gestion de votre boutique, vous pouvez contacter notre \xE9quipe afin d\u2019obtenir de l\u2019aide."
      },
      {
        id: "q15",
        categoryId: "assistance",
        question: "Pourquoi cr\xE9er une boutique en ligne ?",
        answer: "Votre boutique en ligne vous permet d\u2019am\xE9liorer votre visibilit\xE9, de pr\xE9senter vos produits \xE0 vos clients et de rester accessible m\xEAme lorsque votre boutique physique est ferm\xE9e."
      }
    ];
    this.searchQuery = signal(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.openId = signal(
      null,
      ...ngDevMode ? [{ debugName: "openId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategory = signal(
      "",
      ...ngDevMode ? [{ debugName: "activeCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredCategories = computed(
      () => {
        const q = normalize(this.searchQuery().trim());
        const active = this.activeCategory();
        return this.categories.filter((cat) => !active || cat.id === active).map((cat) => __spreadProps(__spreadValues({}, cat), {
          items: this.items.filter((item) => item.categoryId === cat.id && (!q || normalize(item.question).includes(q) || normalize(item.answer).includes(q)))
        })).filter((cat) => cat.items.length > 0);
      },
      ...ngDevMode ? [{ debugName: "filteredCategories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasResults = computed(
      () => this.filteredCategories().length > 0,
      ...ngDevMode ? [{ debugName: "hasResults" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resultCount = computed(
      () => this.filteredCategories().reduce((n, cat) => n + cat.items.length, 0),
      ...ngDevMode ? [{ debugName: "resultCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  selectCategory(id) {
    this.activeCategory.set(id);
  }
  resetFilters() {
    this.searchQuery.set("");
    this.activeCategory.set("");
  }
  toggle(id) {
    this.openId.update((current) => current === id ? null : id);
  }
  isOpen(id) {
    return this.openId() === id;
  }
  onSearch(value) {
    this.searchQuery.set(value);
  }
  clearSearch() {
    this.searchQuery.set("");
  }
  static {
    this.\u0275fac = function FaqComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FaqComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FaqComponent, selectors: [["app-faq"]], decls: 41, vars: 7, consts: [["aria-labelledby", "lp-faq-title", 1, "lp-faq"], [1, "lp-faq__container"], [1, "lp-section-head"], [1, "lp-section-label"], ["id", "lp-faq-title", 1, "lp-section-title"], [1, "lp-section-sub"], [1, "lp-faq__layout"], [1, "lp-faq__aside"], [1, "lp-faq__search"], [1, "lp-faq__search-icon"], ["type", "search", "placeholder", "Rechercher une question\u2026", "aria-label", "Rechercher une question", 1, "lp-faq__search-input", 3, "input", "value"], ["type", "button", "aria-label", "Effacer la recherche", 1, "lp-faq__search-clear"], ["role", "radiogroup", "aria-label", "Filtrer par th\xE8me", 1, "lp-faq__chips"], ["type", "button", "role", "radio", 1, "lp-faq__chip", 3, "click"], ["type", "button", "role", "radio", 1, "lp-faq__chip", 3, "is-active"], [1, "lp-faq__help"], [1, "lp-faq__help-icon"], [1, "lp-faq__help-title"], [1, "lp-faq__help-sub"], ["href", "https://wa.me/22665704696", "target", "_blank", "rel", "noopener", 1, "lp-faq__help-btn"], [1, "lp-faq__main"], ["aria-live", "polite", 1, "lp-faq__count"], [1, "lp-faq__categories"], [1, "lp-faq__empty"], ["type", "button", "aria-label", "Effacer la recherche", 1, "lp-faq__search-clear", 3, "click"], [1, "lp-faq__category"], [1, "lp-faq__category-title"], ["aria-hidden", "true", 1, "lp-faq__category-icon"], [1, "lp-faq__list"], [1, "lp-faq__item", 3, "is-open"], [1, "lp-faq__item"], [1, "lp-faq__q"], ["type", "button", 1, "lp-faq__q-btn", 3, "click", "id"], [1, "lp-faq__q-text"], ["aria-hidden", "true", 1, "lp-faq__q-toggle"], ["role", "region", 1, "lp-faq__a-wrap", 3, "id"], [1, "lp-faq__a-inner"], [1, "lp-faq__a"], [1, "lp-faq__empty-icon"], [1, "lp-faq__empty-title"], [1, "lp-faq__empty-sub"], ["href", "https://wa.me/22665704696", "target", "_blank", "rel", "noopener"], ["type", "button", 1, "lp-faq__empty-reset", 3, "click"]], template: function FaqComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "FAQ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h2", 4);
        \u0275\u0275text(6, "Questions ");
        \u0275\u0275elementStart(7, "em");
        \u0275\u0275text(8, "fr\xE9quentes");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "Tout ce qu'il faut savoir pour cr\xE9er et g\xE9rer votre boutique.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "aside", 7)(13, "label", 8)(14, "mat-icon", 9);
        \u0275\u0275text(15, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "input", 10);
        \u0275\u0275listener("input", function FaqComponent_Template_input_input_16_listener($event) {
          return ctx.onSearch($event.target.value);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, FaqComponent_Conditional_17_Template, 3, 0, "button", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 12)(19, "button", 13);
        \u0275\u0275listener("click", function FaqComponent_Template_button_click_19_listener() {
          return ctx.selectCategory("");
        });
        \u0275\u0275elementStart(20, "mat-icon");
        \u0275\u0275text(21, "apps");
        \u0275\u0275elementEnd();
        \u0275\u0275text(22, " Tous les th\xE8mes ");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(23, FaqComponent_For_24_Template, 4, 5, "button", 14, _forTrack05);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 15)(26, "span", 16)(27, "mat-icon");
        \u0275\u0275text(28, "support_agent");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "p", 17);
        \u0275\u0275text(30, "Vous ne trouvez pas votre r\xE9ponse\xA0?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "p", 18);
        \u0275\u0275text(32, "Notre \xE9quipe vous r\xE9pond sur WhatsApp.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "a", 19);
        \u0275\u0275text(34, " Contacter l'\xE9quipe ");
        \u0275\u0275elementStart(35, "mat-icon");
        \u0275\u0275text(36, "arrow_forward");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(37, "div", 20);
        \u0275\u0275conditionalCreate(38, FaqComponent_Conditional_38_Template, 2, 2, "p", 21);
        \u0275\u0275conditionalCreate(39, FaqComponent_Conditional_39_Template, 3, 0, "div", 22)(40, FaqComponent_Conditional_40_Template, 13, 0, "div", 23);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275property("value", ctx.searchQuery());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.searchQuery() ? 17 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("is-active", !ctx.activeCategory());
        \u0275\u0275attribute("aria-checked", !ctx.activeCategory());
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.categories);
        \u0275\u0275advance(15);
        \u0275\u0275conditional(ctx.searchQuery() || ctx.activeCategory() ? 38 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.hasResults() ? 39 : 40);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.lp-section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%primary) 18%, white);\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label[_ngcontent-%COMP%]::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--%NS%primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%primary) 20%, transparent);\n}\n.lp-section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--%NS%text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  color: var(--%NS%primary);\n}\n.lp-section-sub[_ngcontent-%COMP%] {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head[_ngcontent-%COMP%] {\n    margin-bottom: 52px;\n  }\n  .lp-section-title[_ngcontent-%COMP%] {\n    font-size: 38px;\n  }\n  .lp-section-sub[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n}\n.lp-faq[_ngcontent-%COMP%] {\n  padding: 64px 16px;\n  background: var(--%NS%bg-main, #f8fafc);\n}\n.lp-faq__container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.lp-faq__layout[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.lp-faq__aside[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.lp-faq__search[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.lp-faq__search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%input-icon, #9ca3af);\n  pointer-events: none;\n}\n.lp-faq__search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  height: 50px;\n  padding: 0 44px;\n  border: 1px solid var(--%NS%input-border);\n  border-radius: 14px;\n  background: #fff;\n  font: inherit;\n  font-size: 15px;\n  color: var(--%NS%text-primary);\n  transition: var(--%NS%input-transition);\n}\n.lp-faq__search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder);\n}\n.lp-faq__search-input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  display: none;\n}\n.lp-faq__search-input[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover);\n}\n.lp-faq__search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%input-border-focus);\n  box-shadow: var(--%NS%input-focus-ring);\n}\n.lp-faq__search-clear[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  cursor: pointer;\n}\n.lp-faq__search-clear[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.lp-faq__search-clear[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.lp-faq__search-clear[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 2px;\n}\n.lp-faq__chips[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin: 0 -16px;\n  padding: 2px 16px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.lp-faq__chips[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.lp-faq__chip[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 40px;\n  margin: 0;\n  padding: 0 14px 0 12px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.lp-faq__chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af;\n  transition: color 0.15s;\n}\n.lp-faq__chip[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n}\n.lp-faq__chip[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 2px;\n}\n.lp-faq__chip.is-active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%primary);\n  background: var(--%NS%primary);\n  color: #fff;\n}\n.lp-faq__chip.is-active[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.lp-faq__help[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  align-items: flex-start;\n  padding: 22px;\n  border-radius: 20px;\n  background:\n    radial-gradient(\n      circle at 1px 1px,\n      rgba(255, 255, 255, 0.09) 1px,\n      transparent 0) 0 0/18px 18px,\n    linear-gradient(\n      140deg,\n      var(--%NS%primary-dark) 0%,\n      var(--%NS%primary) 100%);\n  color: #fff;\n}\n.lp-faq__help-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  margin: 0 0 14px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.15);\n}\n.lp-faq__help-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.lp-faq__help-title[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 16px;\n  font-weight: 800;\n  line-height: 1.3;\n}\n.lp-faq__help-sub[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: rgba(255, 255, 255, 0.8);\n}\n.lp-faq__help-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 42px;\n  padding: 0 16px;\n  border-radius: 12px;\n  background: #fff;\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  font-size: 14px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: transform 0.15s;\n}\n.lp-faq__help-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  transition: transform 0.2s;\n}\n.lp-faq__help-btn[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.lp-faq__help-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.lp-faq__help-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid rgba(255, 255, 255, 0.7);\n  outline-offset: 2px;\n}\n.lp-faq__main[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.lp-faq__count[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.lp-faq__categories[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 28px;\n}\n.lp-faq__category-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #6b7280;\n}\n.lp-faq__category-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--%NS%primary);\n}\n.lp-faq__list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.lp-faq__item[_ngcontent-%COMP%] {\n  overflow: hidden;\n  border: 1px solid #eceef2;\n  border-radius: 16px;\n  background: #fff;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.lp-faq__item[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n}\n.lp-faq__item.is-open[_ngcontent-%COMP%] {\n  border-color: color-mix(in srgb, var(--%NS%primary) 35%, white);\n  box-shadow: 0 14px 30px -22px color-mix(in srgb, var(--%NS%primary) 70%, transparent);\n}\n.lp-faq__q[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.lp-faq__q-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  margin: 0;\n  padding: 16px 16px 16px 18px;\n  border: none;\n  background: none;\n  text-align: left;\n  font: inherit;\n  cursor: pointer;\n}\n.lp-faq__q-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: -2px;\n  border-radius: 16px;\n}\n.lp-faq__q-text[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  font-weight: 700;\n  line-height: 1.4;\n  color: var(--%NS%text-primary, #111827);\n}\n.lp-faq__q-toggle[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  transition:\n    transform 0.25s ease,\n    background 0.2s,\n    color 0.2s;\n}\n.lp-faq__q-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.is-open[_ngcontent-%COMP%]   .lp-faq__q-toggle[_ngcontent-%COMP%] {\n  transform: rotate(45deg);\n  background: var(--%NS%primary);\n  color: #fff;\n}\n.lp-faq__a-wrap[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows 0.25s ease;\n}\n.is-open[_ngcontent-%COMP%]   .lp-faq__a-wrap[_ngcontent-%COMP%] {\n  grid-template-rows: 1fr;\n}\n.lp-faq__a-inner[_ngcontent-%COMP%] {\n  overflow: hidden;\n  min-height: 0;\n}\n.lp-faq__a[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0 18px 18px;\n  font-size: 14px;\n  line-height: 1.65;\n  color: var(--%NS%text-secondary, #4b5563);\n}\n.lp-faq__empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 36px 20px;\n  text-align: center;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n}\n.lp-faq__empty-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  margin: 0 0 14px;\n  border-radius: 16px;\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.lp-faq__empty-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-faq__empty-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--%NS%text-primary);\n}\n.lp-faq__empty-sub[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  font-size: 13.5px;\n  color: var(--%NS%text-secondary);\n}\n.lp-faq__empty-sub[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  font-weight: 700;\n  text-decoration: none;\n}\n.lp-faq__empty-sub[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.lp-faq__empty-reset[_ngcontent-%COMP%] {\n  height: 38px;\n  margin: 0;\n  padding: 0 16px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #111827;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.lp-faq__empty-reset[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n}\n.lp-faq__empty-reset[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 2px;\n}\n@media (min-width: 768px) {\n  .lp-faq[_ngcontent-%COMP%] {\n    padding: 88px 24px;\n  }\n  .lp-faq__q-text[_ngcontent-%COMP%] {\n    font-size: 15.5px;\n  }\n  .lp-faq__q-btn[_ngcontent-%COMP%] {\n    padding: 18px 20px 18px 22px;\n  }\n  .lp-faq__a[_ngcontent-%COMP%] {\n    padding: 0 22px 20px;\n    font-size: 15px;\n  }\n}\n@media (min-width: 960px) {\n  .lp-faq__layout[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: flex-start;\n    gap: 40px;\n  }\n  .lp-faq__aside[_ngcontent-%COMP%] {\n    position: sticky;\n    top: 84px;\n    flex: 0 0 300px;\n  }\n  .lp-faq__chips[_ngcontent-%COMP%] {\n    flex-direction: column;\n    margin: 0;\n    padding: 0;\n    overflow: visible;\n  }\n  .lp-faq__chip[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n    height: 44px;\n    border-radius: 12px;\n  }\n  .lp-faq__help[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .lp-faq__main[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-faq__a-wrap[_ngcontent-%COMP%], \n   .lp-faq__q-toggle[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=faq.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FaqComponent, [{
    type: Component,
    args: [{ selector: "app-faq", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<section class="lp-faq" aria-labelledby="lp-faq-title">
  <div class="lp-faq__container">

    <div class="lp-section-head">
      <span class="lp-section-label">FAQ</span>
      <h2 class="lp-section-title" id="lp-faq-title">Questions <em>fr\xE9quentes</em></h2>
      <p class="lp-section-sub">Tout ce qu'il faut savoir pour cr\xE9er et g\xE9rer votre boutique.</p>
    </div>

    <div class="lp-faq__layout">

      <!-- \u2500\u2500 Colonne lat\xE9rale : recherche, th\xE8mes, aide \u2500\u2500 -->
      <aside class="lp-faq__aside">
        <label class="lp-faq__search">
          <mat-icon class="lp-faq__search-icon">search</mat-icon>
          <input
            type="search"
            class="lp-faq__search-input"
            placeholder="Rechercher une question\u2026"
            [value]="searchQuery()"
            (input)="onSearch($any($event.target).value)"
            aria-label="Rechercher une question"
          />
          @if (searchQuery()) {
            <button type="button" class="lp-faq__search-clear" (click)="clearSearch()" aria-label="Effacer la recherche">
              <mat-icon>close</mat-icon>
            </button>
          }
        </label>

        <div class="lp-faq__chips" role="radiogroup" aria-label="Filtrer par th\xE8me">
          <button type="button" class="lp-faq__chip" role="radio"
                  [class.is-active]="!activeCategory()" [attr.aria-checked]="!activeCategory()"
                  (click)="selectCategory('')">
            <mat-icon>apps</mat-icon>
            Tous les th\xE8mes
          </button>
          @for (cat of categories; track cat.id) {
            <button type="button" class="lp-faq__chip" role="radio"
                    [class.is-active]="activeCategory() === cat.id" [attr.aria-checked]="activeCategory() === cat.id"
                    (click)="selectCategory(cat.id)">
              <mat-icon>{{ cat.icon }}</mat-icon>
              {{ cat.label }}
            </button>
          }
        </div>

        <div class="lp-faq__help">
          <span class="lp-faq__help-icon"><mat-icon>support_agent</mat-icon></span>
          <p class="lp-faq__help-title">Vous ne trouvez pas votre r\xE9ponse&nbsp;?</p>
          <p class="lp-faq__help-sub">Notre \xE9quipe vous r\xE9pond sur WhatsApp.</p>
          <a class="lp-faq__help-btn" href="https://wa.me/22665704696" target="_blank" rel="noopener">
            Contacter l'\xE9quipe
            <mat-icon>arrow_forward</mat-icon>
          </a>
        </div>
      </aside>

      <!-- \u2500\u2500 Questions \u2500\u2500 -->
      <div class="lp-faq__main">
        @if (searchQuery() || activeCategory()) {
          <p class="lp-faq__count" aria-live="polite">
            {{ resultCount() }} question{{ resultCount() > 1 ? 's' : '' }}
          </p>
        }

        @if (hasResults()) {
          <div class="lp-faq__categories">
            @for (cat of filteredCategories(); track cat.id) {
              <div class="lp-faq__category">
                <h3 class="lp-faq__category-title">
                  <mat-icon class="lp-faq__category-icon" aria-hidden="true">{{ cat.icon }}</mat-icon>
                  {{ cat.label }}
                </h3>

                <div class="lp-faq__list">
                  @for (item of cat.items; track item.id) {
                    <div class="lp-faq__item" [class.is-open]="isOpen(item.id)">
                      <h4 class="lp-faq__q">
                        <button
                          type="button"
                          class="lp-faq__q-btn"
                          [id]="'faq-q-' + item.id"
                          [attr.aria-expanded]="isOpen(item.id)"
                          [attr.aria-controls]="'faq-a-' + item.id"
                          (click)="toggle(item.id)"
                        >
                          <span class="lp-faq__q-text">{{ item.question }}</span>
                          <span class="lp-faq__q-toggle" aria-hidden="true"><mat-icon>add</mat-icon></span>
                        </button>
                      </h4>
                      <div
                        class="lp-faq__a-wrap"
                        [id]="'faq-a-' + item.id"
                        role="region"
                        [attr.aria-labelledby]="'faq-q-' + item.id"
                        [attr.aria-hidden]="!isOpen(item.id)"
                      >
                        <div class="lp-faq__a-inner">
                          <p class="lp-faq__a">{{ item.answer }}</p>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="lp-faq__empty">
            <span class="lp-faq__empty-icon"><mat-icon>search_off</mat-icon></span>
            <p class="lp-faq__empty-title">Aucune question ne correspond \xE0 votre recherche.</p>
            <p class="lp-faq__empty-sub">
              Essayez un autre mot, ou <a href="https://wa.me/22665704696" target="_blank" rel="noopener">contactez-nous</a>.
            </p>
            <button type="button" class="lp-faq__empty-reset" (click)="resetFilters()">R\xE9initialiser</button>
          </div>
        }
      </div>
    </div>

  </div>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/faq/faq.component.scss */\n.lp-section-head {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 40px;\n}\n.lp-section-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--primary) 9%, white);\n  border: 1px solid color-mix(in srgb, var(--primary) 18%, white);\n  color: var(--primary-dark, var(--primary));\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.lp-section-label::before {\n  content: "";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);\n}\n.lp-section-title {\n  margin: 0;\n  font-size: 28px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.6px;\n  color: var(--text-primary, #111827);\n  text-wrap: balance;\n}\n.lp-section-title em {\n  font-style: normal;\n  color: var(--primary);\n}\n.lp-section-sub {\n  margin: 12px 0 0;\n  max-width: 560px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: var(--text-secondary, #6b7280);\n  text-wrap: pretty;\n}\n@media (min-width: 768px) {\n  .lp-section-head {\n    margin-bottom: 52px;\n  }\n  .lp-section-title {\n    font-size: 38px;\n  }\n  .lp-section-sub {\n    font-size: 17px;\n  }\n}\n.lp-faq {\n  padding: 64px 16px;\n  background: var(--bg-main, #f8fafc);\n}\n.lp-faq__container {\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.lp-faq__layout {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.lp-faq__aside {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n.lp-faq__search {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.lp-faq__search-icon {\n  position: absolute;\n  left: 14px;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--input-icon, #9ca3af);\n  pointer-events: none;\n}\n.lp-faq__search-input {\n  width: 100%;\n  box-sizing: border-box;\n  height: 50px;\n  padding: 0 44px;\n  border: 1px solid var(--input-border);\n  border-radius: 14px;\n  background: #fff;\n  font: inherit;\n  font-size: 15px;\n  color: var(--text-primary);\n  transition: var(--input-transition);\n}\n.lp-faq__search-input::placeholder {\n  color: var(--input-placeholder);\n}\n.lp-faq__search-input::-webkit-search-cancel-button {\n  display: none;\n}\n.lp-faq__search-input:hover {\n  border-color: var(--input-border-hover);\n}\n.lp-faq__search-input:focus {\n  outline: none;\n  border-color: var(--input-border-focus);\n  box-shadow: var(--input-focus-ring);\n}\n.lp-faq__search-clear {\n  position: absolute;\n  right: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  cursor: pointer;\n}\n.lp-faq__search-clear mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.lp-faq__search-clear:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.lp-faq__search-clear:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 2px;\n}\n.lp-faq__chips {\n  display: flex;\n  gap: 8px;\n  margin: 0 -16px;\n  padding: 2px 16px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.lp-faq__chips::-webkit-scrollbar {\n  display: none;\n}\n.lp-faq__chip {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  height: 40px;\n  margin: 0;\n  padding: 0 14px 0 12px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.lp-faq__chip mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af;\n  transition: color 0.15s;\n}\n.lp-faq__chip:hover {\n  border-color: #d1d5db;\n}\n.lp-faq__chip:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 2px;\n}\n.lp-faq__chip.is-active {\n  border-color: var(--primary);\n  background: var(--primary);\n  color: #fff;\n}\n.lp-faq__chip.is-active mat-icon {\n  color: #fff;\n}\n.lp-faq__help {\n  display: none;\n  flex-direction: column;\n  align-items: flex-start;\n  padding: 22px;\n  border-radius: 20px;\n  background:\n    radial-gradient(\n      circle at 1px 1px,\n      rgba(255, 255, 255, 0.09) 1px,\n      transparent 0) 0 0/18px 18px,\n    linear-gradient(\n      140deg,\n      var(--primary-dark) 0%,\n      var(--primary) 100%);\n  color: #fff;\n}\n.lp-faq__help-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  margin: 0 0 14px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.15);\n}\n.lp-faq__help-icon mat-icon {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.lp-faq__help-title {\n  margin: 0 0 4px;\n  font-size: 16px;\n  font-weight: 800;\n  line-height: 1.3;\n}\n.lp-faq__help-sub {\n  margin: 0 0 16px;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: rgba(255, 255, 255, 0.8);\n}\n.lp-faq__help-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 42px;\n  padding: 0 16px;\n  border-radius: 12px;\n  background: #fff;\n  color: var(--primary-dark, var(--primary));\n  font-size: 14px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: transform 0.15s;\n}\n.lp-faq__help-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  transition: transform 0.2s;\n}\n.lp-faq__help-btn:hover mat-icon {\n  transform: translateX(3px);\n}\n.lp-faq__help-btn:active {\n  transform: scale(0.98);\n}\n.lp-faq__help-btn:focus-visible {\n  outline: 3px solid rgba(255, 255, 255, 0.7);\n  outline-offset: 2px;\n}\n.lp-faq__main {\n  min-width: 0;\n}\n.lp-faq__count {\n  margin: 0 0 14px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.lp-faq__categories {\n  display: flex;\n  flex-direction: column;\n  gap: 28px;\n}\n.lp-faq__category-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0 0 12px;\n  font-size: 13px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #6b7280;\n}\n.lp-faq__category-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--primary);\n}\n.lp-faq__list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.lp-faq__item {\n  overflow: hidden;\n  border: 1px solid #eceef2;\n  border-radius: 16px;\n  background: #fff;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.lp-faq__item:hover {\n  border-color: #dfe3e8;\n}\n.lp-faq__item.is-open {\n  border-color: color-mix(in srgb, var(--primary) 35%, white);\n  box-shadow: 0 14px 30px -22px color-mix(in srgb, var(--primary) 70%, transparent);\n}\n.lp-faq__q {\n  margin: 0;\n}\n.lp-faq__q-btn {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  margin: 0;\n  padding: 16px 16px 16px 18px;\n  border: none;\n  background: none;\n  text-align: left;\n  font: inherit;\n  cursor: pointer;\n}\n.lp-faq__q-btn:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: -2px;\n  border-radius: 16px;\n}\n.lp-faq__q-text {\n  font-size: 14.5px;\n  font-weight: 700;\n  line-height: 1.4;\n  color: var(--text-primary, #111827);\n}\n.lp-faq__q-toggle {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  transition:\n    transform 0.25s ease,\n    background 0.2s,\n    color 0.2s;\n}\n.lp-faq__q-toggle mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.is-open .lp-faq__q-toggle {\n  transform: rotate(45deg);\n  background: var(--primary);\n  color: #fff;\n}\n.lp-faq__a-wrap {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows 0.25s ease;\n}\n.is-open .lp-faq__a-wrap {\n  grid-template-rows: 1fr;\n}\n.lp-faq__a-inner {\n  overflow: hidden;\n  min-height: 0;\n}\n.lp-faq__a {\n  margin: 0;\n  padding: 0 18px 18px;\n  font-size: 14px;\n  line-height: 1.65;\n  color: var(--text-secondary, #4b5563);\n}\n.lp-faq__empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 36px 20px;\n  text-align: center;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n}\n.lp-faq__empty-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  margin: 0 0 14px;\n  border-radius: 16px;\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.lp-faq__empty-icon mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.lp-faq__empty-title {\n  margin: 0 0 6px;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--text-primary);\n}\n.lp-faq__empty-sub {\n  margin: 0 0 16px;\n  font-size: 13.5px;\n  color: var(--text-secondary);\n}\n.lp-faq__empty-sub a {\n  color: var(--primary);\n  font-weight: 700;\n  text-decoration: none;\n}\n.lp-faq__empty-sub a:hover {\n  text-decoration: underline;\n}\n.lp-faq__empty-reset {\n  height: 38px;\n  margin: 0;\n  padding: 0 16px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #111827;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.lp-faq__empty-reset:hover {\n  background: #f9fafb;\n}\n.lp-faq__empty-reset:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 2px;\n}\n@media (min-width: 768px) {\n  .lp-faq {\n    padding: 88px 24px;\n  }\n  .lp-faq__q-text {\n    font-size: 15.5px;\n  }\n  .lp-faq__q-btn {\n    padding: 18px 20px 18px 22px;\n  }\n  .lp-faq__a {\n    padding: 0 22px 20px;\n    font-size: 15px;\n  }\n}\n@media (min-width: 960px) {\n  .lp-faq__layout {\n    flex-direction: row;\n    align-items: flex-start;\n    gap: 40px;\n  }\n  .lp-faq__aside {\n    position: sticky;\n    top: 84px;\n    flex: 0 0 300px;\n  }\n  .lp-faq__chips {\n    flex-direction: column;\n    margin: 0;\n    padding: 0;\n    overflow: visible;\n  }\n  .lp-faq__chip {\n    justify-content: flex-start;\n    height: 44px;\n    border-radius: 12px;\n  }\n  .lp-faq__help {\n    display: flex;\n  }\n  .lp-faq__main {\n    flex: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-faq__a-wrap,\n  .lp-faq__q-toggle {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=faq.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FaqComponent, { className: "FaqComponent", filePath: "src/app/features/landing/components/faq/faq.component.ts", lineNumber: 30 });
})();

// src/app/features/landing/components/cta-banner/cta-banner.component.ts
var CtaBannerComponent = class _CtaBannerComponent {
  scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
  static {
    this.\u0275fac = function CtaBannerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CtaBannerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CtaBannerComponent, selectors: [["app-cta-banner"]], decls: 35, vars: 0, consts: [["aria-labelledby", "lp-cta-title", 1, "lp-cta"], [1, "lp-cta__card"], ["aria-hidden", "true", 1, "lp-cta__glow", "lp-cta__glow--a"], ["aria-hidden", "true", 1, "lp-cta__glow", "lp-cta__glow--b"], [1, "lp-cta__content"], [1, "lp-cta__eyebrow"], ["id", "lp-cta-title", 1, "lp-cta__title"], [1, "lp-cta__sub"], [1, "lp-cta__perks"], [1, "lp-cta__actions"], ["routerLink", "/register", 1, "lp-cta-btn", "lp-cta-btn--white"], ["type", "button", 1, "lp-cta-btn", "lp-cta-btn--ghost", 3, "click"]], template: function CtaBannerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1);
        \u0275\u0275element(2, "span", 2)(3, "span", 3);
        \u0275\u0275elementStart(4, "div", 4)(5, "span", 5)(6, "mat-icon");
        \u0275\u0275text(7, "rocket_launch");
        \u0275\u0275elementEnd();
        \u0275\u0275text(8, " D\xE9marrez aujourd'hui ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "h2", 6);
        \u0275\u0275text(10, "Pr\xEAt \xE0 lancer votre boutique\xA0?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "p", 7);
        \u0275\u0275text(12, " Lancez votre boutique en ligne en quelques minutes et commencez \xE0 vendre partout. C'est simple, rapide et sans comp\xE9tences techniques. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "ul", 8)(14, "li")(15, "mat-icon");
        \u0275\u0275text(16, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(17, "Cr\xE9ation gratuite");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "li")(19, "mat-icon");
        \u0275\u0275text(20, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(21, "Pr\xEAte en quelques minutes");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "li")(23, "mat-icon");
        \u0275\u0275text(24, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(25, "Aucune comp\xE9tence technique");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 9)(27, "a", 10);
        \u0275\u0275text(28, " Cr\xE9er ma boutique gratuitement ");
        \u0275\u0275elementStart(29, "mat-icon");
        \u0275\u0275text(30, "arrow_forward");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "button", 11);
        \u0275\u0275listener("click", function CtaBannerComponent_Template_button_click_31_listener() {
          return ctx.scrollTo("how-it-works");
        });
        \u0275\u0275elementStart(32, "mat-icon");
        \u0275\u0275text(33, "play_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(34, " Comment \xE7a marche\xA0? ");
        \u0275\u0275elementEnd()()()()();
      }
    }, dependencies: [RouterLink, MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.lp-cta[_ngcontent-%COMP%] {\n  padding: 56px 16px;\n  background: var(--%NS%bg-main, #f8fafc);\n}\n.lp-cta__card[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  isolation: isolate;\n  max-width: 1080px;\n  margin: 0 auto;\n  padding: 44px 22px;\n  border-radius: 24px;\n  background:\n    radial-gradient(\n      circle at 1px 1px,\n      rgba(255, 255, 255, 0.09) 1px,\n      transparent 0) 0 0/22px 22px,\n    linear-gradient(\n      140deg,\n      var(--%NS%primary-dark) 0%,\n      var(--%NS%primary) 55%,\n      var(--%NS%primary-light) 100%);\n  box-shadow: 0 30px 60px -28px color-mix(in srgb, var(--%NS%primary-dark) 80%, transparent);\n}\n.lp-cta__glow[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: -1;\n  border-radius: 50%;\n  filter: blur(10px);\n  pointer-events: none;\n}\n.lp-cta__glow--a[_ngcontent-%COMP%] {\n  width: 340px;\n  height: 340px;\n  top: -170px;\n  right: -120px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.22),\n      transparent 70%);\n}\n.lp-cta__glow--b[_ngcontent-%COMP%] {\n  width: 280px;\n  height: 280px;\n  bottom: -150px;\n  left: -110px;\n  background:\n    radial-gradient(\n      circle,\n      color-mix(in srgb, var(--%NS%secondary) 45%, transparent),\n      transparent 70%);\n}\n.lp-cta__content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 640px;\n  margin: 0 auto;\n}\n.lp-cta__eyebrow[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 0 16px;\n  padding: 6px 12px 6px 10px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.lp-cta__eyebrow[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.lp-cta__title[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  font-size: 30px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.5px;\n  color: #fff;\n  text-wrap: balance;\n}\n.lp-cta__sub[_ngcontent-%COMP%] {\n  margin: 0 0 22px;\n  max-width: 520px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: rgba(255, 255, 255, 0.82);\n  text-wrap: pretty;\n}\n.lp-cta__perks[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 28px;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n}\n.lp-cta__perks[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #fff;\n}\n.lp-cta__perks[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--%NS%secondary, #fbbf24);\n}\n.lp-cta__actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n}\n.lp-cta-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 52px;\n  margin: 0;\n  padding: 0 24px;\n  border-radius: 14px;\n  font: inherit;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  transition:\n    transform 0.15s,\n    box-shadow 0.2s,\n    background 0.2s,\n    border-color 0.2s;\n}\n.lp-cta-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  transition: transform 0.2s;\n}\n.lp-cta-btn[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.lp-cta-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid rgba(255, 255, 255, 0.8);\n  outline-offset: 2px;\n}\n.lp-cta-btn--white[_ngcontent-%COMP%] {\n  border: none;\n  background: #fff;\n  color: var(--%NS%primary-dark, var(--%NS%primary));\n  box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.35);\n}\n.lp-cta-btn--%NS%white[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 16px 30px -10px rgba(0, 0, 0, 0.4);\n}\n.lp-cta-btn--%NS%white[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.lp-cta-btn--ghost[_ngcontent-%COMP%] {\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  background: rgba(255, 255, 255, 0.08);\n  color: #fff;\n}\n.lp-cta-btn--%NS%ghost[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.16);\n  border-color: rgba(255, 255, 255, 0.55);\n}\n@media (min-width: 768px) {\n  .lp-cta[_ngcontent-%COMP%] {\n    padding: 80px 24px;\n  }\n  .lp-cta__card[_ngcontent-%COMP%] {\n    padding: 64px 48px;\n    border-radius: 28px;\n  }\n  .lp-cta__title[_ngcontent-%COMP%] {\n    font-size: 42px;\n  }\n  .lp-cta__sub[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n  .lp-cta__perks[_ngcontent-%COMP%] {\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 10px 24px;\n  }\n  .lp-cta__actions[_ngcontent-%COMP%] {\n    flex-direction: row;\n    justify-content: center;\n    width: auto;\n  }\n}\n/*# sourceMappingURL=cta-banner.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CtaBannerComponent, [{
    type: Component,
    args: [{ selector: "app-cta-banner", standalone: true, imports: [RouterLink, MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<section class="lp-cta" aria-labelledby="lp-cta-title">
  <div class="lp-cta__card">
    <span class="lp-cta__glow lp-cta__glow--a" aria-hidden="true"></span>
    <span class="lp-cta__glow lp-cta__glow--b" aria-hidden="true"></span>

    <div class="lp-cta__content">
      <span class="lp-cta__eyebrow">
        <mat-icon>rocket_launch</mat-icon>
        D\xE9marrez aujourd'hui
      </span>

      <h2 class="lp-cta__title" id="lp-cta-title">Pr\xEAt \xE0 lancer votre boutique&nbsp;?</h2>

      <p class="lp-cta__sub">
        Lancez votre boutique en ligne en quelques minutes et commencez \xE0 vendre partout.
        C'est simple, rapide et sans comp\xE9tences techniques.
      </p>

      <ul class="lp-cta__perks">
        <li><mat-icon>check_circle</mat-icon>Cr\xE9ation gratuite</li>
        <li><mat-icon>check_circle</mat-icon>Pr\xEAte en quelques minutes</li>
        <li><mat-icon>check_circle</mat-icon>Aucune comp\xE9tence technique</li>
      </ul>

      <div class="lp-cta__actions">
        <a class="lp-cta-btn lp-cta-btn--white" routerLink="/register">
          Cr\xE9er ma boutique gratuitement
          <mat-icon>arrow_forward</mat-icon>
        </a>
        <button type="button" class="lp-cta-btn lp-cta-btn--ghost" (click)="scrollTo('how-it-works')">
          <mat-icon>play_circle</mat-icon>
          Comment \xE7a marche&nbsp;?
        </button>
      </div>
    </div>
  </div>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/cta-banner/cta-banner.component.scss */\n.lp-cta {\n  padding: 56px 16px;\n  background: var(--bg-main, #f8fafc);\n}\n.lp-cta__card {\n  position: relative;\n  overflow: hidden;\n  isolation: isolate;\n  max-width: 1080px;\n  margin: 0 auto;\n  padding: 44px 22px;\n  border-radius: 24px;\n  background:\n    radial-gradient(\n      circle at 1px 1px,\n      rgba(255, 255, 255, 0.09) 1px,\n      transparent 0) 0 0/22px 22px,\n    linear-gradient(\n      140deg,\n      var(--primary-dark) 0%,\n      var(--primary) 55%,\n      var(--primary-light) 100%);\n  box-shadow: 0 30px 60px -28px color-mix(in srgb, var(--primary-dark) 80%, transparent);\n}\n.lp-cta__glow {\n  position: absolute;\n  z-index: -1;\n  border-radius: 50%;\n  filter: blur(10px);\n  pointer-events: none;\n}\n.lp-cta__glow--a {\n  width: 340px;\n  height: 340px;\n  top: -170px;\n  right: -120px;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.22),\n      transparent 70%);\n}\n.lp-cta__glow--b {\n  width: 280px;\n  height: 280px;\n  bottom: -150px;\n  left: -110px;\n  background:\n    radial-gradient(\n      circle,\n      color-mix(in srgb, var(--secondary) 45%, transparent),\n      transparent 70%);\n}\n.lp-cta__content {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  max-width: 640px;\n  margin: 0 auto;\n}\n.lp-cta__eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 0 16px;\n  padding: 6px 12px 6px 10px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.lp-cta__eyebrow mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.lp-cta__title {\n  margin: 0 0 12px;\n  font-size: 30px;\n  font-weight: 900;\n  line-height: 1.15;\n  letter-spacing: -0.5px;\n  color: #fff;\n  text-wrap: balance;\n}\n.lp-cta__sub {\n  margin: 0 0 22px;\n  max-width: 520px;\n  font-size: 15.5px;\n  line-height: 1.6;\n  color: rgba(255, 255, 255, 0.82);\n  text-wrap: pretty;\n}\n.lp-cta__perks {\n  list-style: none;\n  margin: 0 0 28px;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n}\n.lp-cta__perks li {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #fff;\n}\n.lp-cta__perks mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--secondary, #fbbf24);\n}\n.lp-cta__actions {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n}\n.lp-cta-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 52px;\n  margin: 0;\n  padding: 0 24px;\n  border-radius: 14px;\n  font: inherit;\n  font-size: 15px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  transition:\n    transform 0.15s,\n    box-shadow 0.2s,\n    background 0.2s,\n    border-color 0.2s;\n}\n.lp-cta-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  transition: transform 0.2s;\n}\n.lp-cta-btn:active {\n  transform: scale(0.98);\n}\n.lp-cta-btn:focus-visible {\n  outline: 3px solid rgba(255, 255, 255, 0.8);\n  outline-offset: 2px;\n}\n.lp-cta-btn--white {\n  border: none;\n  background: #fff;\n  color: var(--primary-dark, var(--primary));\n  box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.35);\n}\n.lp-cta-btn--white:hover {\n  box-shadow: 0 16px 30px -10px rgba(0, 0, 0, 0.4);\n}\n.lp-cta-btn--white:hover mat-icon {\n  transform: translateX(3px);\n}\n.lp-cta-btn--ghost {\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  background: rgba(255, 255, 255, 0.08);\n  color: #fff;\n}\n.lp-cta-btn--ghost:hover {\n  background: rgba(255, 255, 255, 0.16);\n  border-color: rgba(255, 255, 255, 0.55);\n}\n@media (min-width: 768px) {\n  .lp-cta {\n    padding: 80px 24px;\n  }\n  .lp-cta__card {\n    padding: 64px 48px;\n    border-radius: 28px;\n  }\n  .lp-cta__title {\n    font-size: 42px;\n  }\n  .lp-cta__sub {\n    font-size: 17px;\n  }\n  .lp-cta__perks {\n    flex-direction: row;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 10px 24px;\n  }\n  .lp-cta__actions {\n    flex-direction: row;\n    justify-content: center;\n    width: auto;\n  }\n}\n/*# sourceMappingURL=cta-banner.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CtaBannerComponent, { className: "CtaBannerComponent", filePath: "src/app/features/landing/components/cta-banner/cta-banner.component.ts", lineNumber: 13 });
})();

// src/app/features/landing/components/landing-footer/landing-footer.component.ts
var _forTrack06 = ($index, $item) => $item.title;
var _forTrack1 = ($index, $item) => $item.label;
function LandingFooterComponent_For_15_For_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", link_r4.route);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r4.label);
  }
}
function LandingFooterComponent_For_15_For_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 22);
    \u0275\u0275listener("click", function LandingFooterComponent_For_15_For_8_Conditional_2_Template_a_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const link_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToAnchor(link_r4.anchor, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", "#" + link_r4.anchor, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(link_r4.label);
  }
}
function LandingFooterComponent_For_15_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, LandingFooterComponent_For_15_For_8_Conditional_1_Template, 2, 2, "a", 20)(2, LandingFooterComponent_For_15_For_8_Conditional_2_Template, 2, 2, "a", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const link_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(link_r4.route ? 1 : 2);
  }
}
function LandingFooterComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "button", 18);
    \u0275\u0275listener("click", function LandingFooterComponent_For_15_Template_button_click_1_listener() {
      const \u0275$index_26_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSection(\u0275$index_26_r2));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-icon", 13);
    \u0275\u0275text(5, "expand_more");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "ul", 19);
    \u0275\u0275repeaterCreate(7, LandingFooterComponent_For_15_For_8_Template, 3, 1, "li", null, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sec_r6 = ctx.$implicit;
    const \u0275$index_26_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-open", ctx_r2.openSection() === \u0275$index_26_r2);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", ctx_r2.openSection() === \u0275$index_26_r2)("aria-controls", "lp-footer-sec-" + \u0275$index_26_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sec_r6.title);
    \u0275\u0275advance(3);
    \u0275\u0275property("id", "lp-footer-sec-" + \u0275$index_26_r2);
    \u0275\u0275advance();
    \u0275\u0275repeater(sec_r6.links);
  }
}
function LandingFooterComponent_For_24_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 23)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span")(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", c_r7.href, \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("target", c_r7.external ? "_blank" : null)("rel", c_r7.external ? "noopener" : null);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r7.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r7.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r7.value);
  }
}
function LandingFooterComponent_For_24_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span")(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r7.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r7.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r7.value);
  }
}
function LandingFooterComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, LandingFooterComponent_For_24_Conditional_1_Template, 7, 6, "a", 23)(2, LandingFooterComponent_For_24_Conditional_2_Template, 7, 3, "span", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(c_r7.href ? 1 : 2);
  }
}
var SUPPORT_WHATSAPP = "https://wa.me/22665704696";
var SUPPORT_EMAIL = "jecreemaboutique@gmail.com";
var LandingFooterComponent = class _LandingFooterComponent {
  constructor() {
    this.router = inject(Router);
    this.currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    this.openSection = signal(
      -1,
      ...ngDevMode ? [{ debugName: "openSection" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.sections = [
      {
        title: "Plateforme",
        links: [
          { label: "Fonctionnalit\xE9s", anchor: "features" },
          { label: "Comment \xE7a marche ?", anchor: "how-it-works" },
          { label: "Pour qui ?", anchor: "for-who" },
          { label: "Questions fr\xE9quentes", anchor: "faq" }
        ]
      },
      {
        title: "Boutiques",
        links: [
          { label: "D\xE9couvrir les boutiques", route: "/shops" },
          { label: "Cr\xE9er ma boutique", route: "/register" },
          { label: "Se connecter", route: "/login" }
        ]
      }
    ];
    this.contacts = [
      { icon: "chat", label: "WhatsApp", value: "+226 65 70 46 96", href: SUPPORT_WHATSAPP, external: true },
      { icon: "mail", label: "Email", value: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}`, external: false },
      { icon: "schedule", label: "Horaires", value: "Lun \u2013 Sam : 8h \u2013 20h", href: null, external: false }
    ];
    this.whatsappUrl = SUPPORT_WHATSAPP;
  }
  toggleSection(index) {
    this.openSection.update((current) => current === index ? -1 : index);
  }
  goToAnchor(id, event) {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      this.router.navigate(["/"], { fragment: id });
    }
  }
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  static {
    this.\u0275fac = function LandingFooterComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LandingFooterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingFooterComponent, selectors: [["app-landing-footer"]], decls: 32, vars: 5, consts: [[1, "lp-footer"], [1, "lp-footer__container"], [1, "lp-footer__brand"], ["routerLink", "/", "aria-label", "Je Cr\xE9e Ma Boutique \u2014 accueil", 1, "lp-footer__logo"], ["src", "assets/favicon-96x96.png", "alt", "", "width", "36", "height", "36"], [1, "lp-footer__tagline"], ["target", "_blank", "rel", "noopener", 1, "lp-footer__wa", 3, "href"], ["viewBox", "0 0 24 24", "width", "18", "height", "18", "aria-hidden", "true", "fill", "currentColor"], ["d", "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.3 11.3 0 0 0 5.4 1.38h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04"], [1, "lp-footer__sections"], [1, "lp-footer__section", 3, "is-open"], [1, "lp-footer__section", "lp-footer__section--contact"], ["type", "button", "aria-controls", "lp-footer-sec-contact", 1, "lp-footer__section-head", 3, "click"], [1, "lp-footer__chevron"], ["id", "lp-footer-sec-contact", 1, "lp-footer__links", "lp-footer__contacts"], [1, "lp-footer__bottom"], ["type", "button", "aria-label", "Revenir en haut de la page", 1, "lp-footer__top", 3, "click"], [1, "lp-footer__section"], ["type", "button", 1, "lp-footer__section-head", 3, "click"], [1, "lp-footer__links", 3, "id"], [1, "lp-footer__link", 3, "routerLink"], [1, "lp-footer__link", 3, "href"], [1, "lp-footer__link", 3, "click", "href"], [1, "lp-footer__contact", 3, "href"], [1, "lp-footer__contact"]], template: function LandingFooterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "a", 3);
        \u0275\u0275element(4, "img", 4);
        \u0275\u0275elementStart(5, "span");
        \u0275\u0275text(6, "Je Cr\xE9e Ma Boutique");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "p", 5);
        \u0275\u0275text(8, " La plateforme simple pour cr\xE9er, partager et vendre en ligne en Afrique. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "a", 6);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(10, "svg", 7);
        \u0275\u0275element(11, "path", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275text(12, " Discuter avec nous sur WhatsApp ");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(13, "div", 9);
        \u0275\u0275repeaterCreate(14, LandingFooterComponent_For_15_Template, 9, 6, "div", 10, _forTrack06);
        \u0275\u0275elementStart(16, "div", 11)(17, "button", 12);
        \u0275\u0275listener("click", function LandingFooterComponent_Template_button_click_17_listener() {
          return ctx.toggleSection(ctx.sections.length);
        });
        \u0275\u0275elementStart(18, "span");
        \u0275\u0275text(19, "Contact");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "mat-icon", 13);
        \u0275\u0275text(21, "expand_more");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "ul", 14);
        \u0275\u0275repeaterCreate(23, LandingFooterComponent_For_24_Template, 3, 1, "li", null, _forTrack1);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(25, "div", 15)(26, "p");
        \u0275\u0275text(27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "button", 16);
        \u0275\u0275listener("click", function LandingFooterComponent_Template_button_click_28_listener() {
          return ctx.scrollToTop();
        });
        \u0275\u0275elementStart(29, "mat-icon");
        \u0275\u0275text(30, "arrow_upward");
        \u0275\u0275elementEnd();
        \u0275\u0275text(31, " Haut de page ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("href", ctx.whatsappUrl, \u0275\u0275sanitizeUrl);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.sections);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("is-open", ctx.openSection() === ctx.sections.length);
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-expanded", ctx.openSection() === ctx.sections.length);
        \u0275\u0275advance(6);
        \u0275\u0275repeater(ctx.contacts);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1("\xA9 ", ctx.currentYear, " Je Cr\xE9e Ma Boutique. Tous droits r\xE9serv\xE9s.");
      }
    }, dependencies: [RouterLink, MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n.lp-footer[_ngcontent-%COMP%] {\n  position: relative;\n  background: var(--%NS%bg-sidebar, #111827);\n  color: #9ca3af;\n}\n.lp-footer[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--%NS%primary),\n      var(--%NS%primary-light),\n      var(--%NS%secondary));\n}\n.lp-footer__container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 44px 20px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 28px;\n}\n.lp-footer__brand[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 14px;\n}\n.lp-footer__logo[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n  font-size: 19px;\n  font-weight: 900;\n  letter-spacing: -0.3px;\n  color: #fff;\n}\n.lp-footer__logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  padding: 4px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-footer__tagline[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 300px;\n  font-size: 14px;\n  line-height: 1.6;\n  color: #9ca3af;\n}\n.lp-footer__wa[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 2px 0 0;\n  padding: 10px 16px;\n  border-radius: 12px;\n  background: rgba(37, 211, 102, 0.12);\n  border: 1px solid rgba(37, 211, 102, 0.3);\n  color: #4ade80;\n  font-size: 13.5px;\n  font-weight: 700;\n  text-decoration: none;\n  transition:\n    background 0.2s,\n    border-color 0.2s,\n    color 0.2s;\n}\n.lp-footer__wa[_ngcontent-%COMP%]:hover {\n  background: #25d366;\n  border-color: #25d366;\n  color: #fff;\n}\n.lp-footer__wa[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #25d366;\n  outline-offset: 2px;\n}\n.lp-footer__sections[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-footer__section[_ngcontent-%COMP%] {\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-footer__section-head[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin: 0;\n  padding: 16px 2px;\n  background: none;\n  border: none;\n  cursor: pointer;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #f3f4f6;\n}\n.lp-footer__section-head[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary-light);\n  outline-offset: 2px;\n  border-radius: 6px;\n}\n.lp-footer__chevron[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: #6b7280;\n  transition: transform 0.25s ease, color 0.2s;\n}\n.is-open[_ngcontent-%COMP%]   .lp-footer__chevron[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n  color: #e5e7eb;\n}\n.lp-footer__links[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0 2px 16px;\n  display: none;\n  flex-direction: column;\n  gap: 12px;\n}\n.is-open[_ngcontent-%COMP%]   .lp-footer__links[_ngcontent-%COMP%] {\n  display: flex;\n  animation: _ngcontent-%COMP%_lpFooterIn 0.2s ease;\n}\n.lp-footer__link[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 14px;\n  color: #9ca3af;\n  text-decoration: none;\n  transition: color 0.15s, transform 0.15s;\n}\n.lp-footer__link[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  transform: translateX(2px);\n}\n.lp-footer__link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary-light);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.lp-footer__contact[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  color: #d1d5db;\n  font-size: 14px;\n  text-decoration: none;\n  word-break: break-word;\n}\n.lp-footer__contact[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  font-size: 18px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--%NS%primary-light);\n}\n.lp-footer__contact[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11.5px;\n  color: #6b7280;\n  line-height: 1.3;\n}\na.lp-footer__contact[_ngcontent-%COMP%]:hover {\n  color: #fff;\n}\na.lp-footer__contact[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%primary);\n  color: #fff;\n}\n.lp-footer__bottom[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 18px 20px calc(18px + env(safe-area-inset-bottom, 0px));\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.lp-footer__bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.lp-footer__top[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin: 0;\n  padding: 7px 12px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 999px;\n  background: transparent;\n  color: #d1d5db;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s, color 0.2s;\n}\n.lp-footer__top[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.lp-footer__top[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: #fff;\n}\n.lp-footer__top[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary-light);\n  outline-offset: 2px;\n}\n@keyframes _ngcontent-%COMP%_lpFooterIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (min-width: 768px) {\n  .lp-footer__container[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: flex-start;\n    gap: 56px;\n    padding: 64px 24px 40px;\n  }\n  .lp-footer__brand[_ngcontent-%COMP%] {\n    flex: 0 0 300px;\n  }\n  .lp-footer__sections[_ngcontent-%COMP%] {\n    flex: 1;\n    flex-direction: row;\n    gap: 32px;\n    border-top: none;\n  }\n  .lp-footer__section[_ngcontent-%COMP%] {\n    flex: 1;\n    border-bottom: none;\n  }\n  .lp-footer__section--contact[_ngcontent-%COMP%] {\n    flex: 1.4;\n  }\n  .lp-footer__section-head[_ngcontent-%COMP%] {\n    pointer-events: none;\n    padding: 0 0 18px;\n    font-size: 12px;\n    color: #fff;\n  }\n  .lp-footer__chevron[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .lp-footer__links[_ngcontent-%COMP%] {\n    display: flex;\n    padding: 0;\n  }\n  .lp-footer__bottom[_ngcontent-%COMP%] {\n    border-top: 1px solid rgba(255, 255, 255, 0.08);\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 767px) {\n  .lp-footer__bottom[_ngcontent-%COMP%] {\n    border-top: none;\n    flex-direction: column-reverse;\n    text-align: center;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-footer__links[_ngcontent-%COMP%], \n   .lp-footer__chevron[_ngcontent-%COMP%], \n   .lp-footer__link[_ngcontent-%COMP%] {\n    animation: none;\n    transition: none;\n  }\n}\n/*# sourceMappingURL=landing-footer.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingFooterComponent, [{
    type: Component,
    args: [{ selector: "app-landing-footer", standalone: true, imports: [RouterLink, MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<footer class="lp-footer">
  <div class="lp-footer__container">

    <!-- Marque -->
    <div class="lp-footer__brand">
      <a class="lp-footer__logo" routerLink="/" aria-label="Je Cr\xE9e Ma Boutique \u2014 accueil">
        <img src="assets/favicon-96x96.png" alt="" width="36" height="36" />
        <span>Je Cr\xE9e Ma Boutique</span>
      </a>
      <p class="lp-footer__tagline">
        La plateforme simple pour cr\xE9er, partager et vendre en ligne en Afrique.
      </p>
      <a class="lp-footer__wa" [href]="whatsappUrl" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.68L.57 23.7l6.08-1.6a11.3 11.3 0 0 0 5.4 1.38h.01c6.26 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04"/>
        </svg>
        Discuter avec nous sur WhatsApp
      </a>
    </div>

    <!-- Rubriques : accord\xE9on sur mobile, colonnes sur ordinateur -->
    <div class="lp-footer__sections">
      @for (sec of sections; track sec.title; let i = $index) {
        <div class="lp-footer__section" [class.is-open]="openSection() === i">
          <button type="button" class="lp-footer__section-head" (click)="toggleSection(i)"
                  [attr.aria-expanded]="openSection() === i" [attr.aria-controls]="'lp-footer-sec-' + i">
            <span>{{ sec.title }}</span>
            <mat-icon class="lp-footer__chevron">expand_more</mat-icon>
          </button>
          <ul class="lp-footer__links" [id]="'lp-footer-sec-' + i">
            @for (link of sec.links; track link.label) {
              <li>
                @if (link.route) {
                  <a class="lp-footer__link" [routerLink]="link.route">{{ link.label }}</a>
                } @else {
                  <a class="lp-footer__link" [href]="'#' + link.anchor" (click)="goToAnchor(link.anchor!, $event)">{{ link.label }}</a>
                }
              </li>
            }
          </ul>
        </div>
      }

      <!-- Contact -->
      <div class="lp-footer__section lp-footer__section--contact" [class.is-open]="openSection() === sections.length">
        <button type="button" class="lp-footer__section-head" (click)="toggleSection(sections.length)"
                [attr.aria-expanded]="openSection() === sections.length" aria-controls="lp-footer-sec-contact">
          <span>Contact</span>
          <mat-icon class="lp-footer__chevron">expand_more</mat-icon>
        </button>
        <ul class="lp-footer__links lp-footer__contacts" id="lp-footer-sec-contact">
          @for (c of contacts; track c.label) {
            <li>
              @if (c.href) {
                <a class="lp-footer__contact" [href]="c.href"
                   [attr.target]="c.external ? '_blank' : null" [attr.rel]="c.external ? 'noopener' : null">
                  <mat-icon>{{ c.icon }}</mat-icon>
                  <span><small>{{ c.label }}</small>{{ c.value }}</span>
                </a>
              } @else {
                <span class="lp-footer__contact">
                  <mat-icon>{{ c.icon }}</mat-icon>
                  <span><small>{{ c.label }}</small>{{ c.value }}</span>
                </span>
              }
            </li>
          }
        </ul>
      </div>
    </div>
  </div>

  <div class="lp-footer__bottom">
    <p>\xA9 {{ currentYear }} Je Cr\xE9e Ma Boutique. Tous droits r\xE9serv\xE9s.</p>
    <button type="button" class="lp-footer__top" (click)="scrollToTop()" aria-label="Revenir en haut de la page">
      <mat-icon>arrow_upward</mat-icon>
      Haut de page
    </button>
  </div>
</footer>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/landing-footer/landing-footer.component.scss */\n.lp-footer {\n  position: relative;\n  background: var(--bg-sidebar, #111827);\n  color: #9ca3af;\n}\n.lp-footer::before {\n  content: "";\n  position: absolute;\n  inset: 0 0 auto;\n  height: 3px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      var(--primary-light),\n      var(--secondary));\n}\n.lp-footer__container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 44px 20px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 28px;\n}\n.lp-footer__brand {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 14px;\n}\n.lp-footer__logo {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n  font-size: 19px;\n  font-weight: 900;\n  letter-spacing: -0.3px;\n  color: #fff;\n}\n.lp-footer__logo img {\n  width: 36px;\n  height: 36px;\n  padding: 4px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-footer__tagline {\n  margin: 0;\n  max-width: 300px;\n  font-size: 14px;\n  line-height: 1.6;\n  color: #9ca3af;\n}\n.lp-footer__wa {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin: 2px 0 0;\n  padding: 10px 16px;\n  border-radius: 12px;\n  background: rgba(37, 211, 102, 0.12);\n  border: 1px solid rgba(37, 211, 102, 0.3);\n  color: #4ade80;\n  font-size: 13.5px;\n  font-weight: 700;\n  text-decoration: none;\n  transition:\n    background 0.2s,\n    border-color 0.2s,\n    color 0.2s;\n}\n.lp-footer__wa:hover {\n  background: #25d366;\n  border-color: #25d366;\n  color: #fff;\n}\n.lp-footer__wa:focus-visible {\n  outline: 2px solid #25d366;\n  outline-offset: 2px;\n}\n.lp-footer__sections {\n  display: flex;\n  flex-direction: column;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-footer__section {\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.lp-footer__section-head {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin: 0;\n  padding: 16px 2px;\n  background: none;\n  border: none;\n  cursor: pointer;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #f3f4f6;\n}\n.lp-footer__section-head:focus-visible {\n  outline: 2px solid var(--primary-light);\n  outline-offset: 2px;\n  border-radius: 6px;\n}\n.lp-footer__chevron {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: #6b7280;\n  transition: transform 0.25s ease, color 0.2s;\n}\n.is-open .lp-footer__chevron {\n  transform: rotate(180deg);\n  color: #e5e7eb;\n}\n.lp-footer__links {\n  list-style: none;\n  margin: 0;\n  padding: 0 2px 16px;\n  display: none;\n  flex-direction: column;\n  gap: 12px;\n}\n.is-open .lp-footer__links {\n  display: flex;\n  animation: lpFooterIn 0.2s ease;\n}\n.lp-footer__link {\n  display: inline-block;\n  font-size: 14px;\n  color: #9ca3af;\n  text-decoration: none;\n  transition: color 0.15s, transform 0.15s;\n}\n.lp-footer__link:hover {\n  color: #fff;\n  transform: translateX(2px);\n}\n.lp-footer__link:focus-visible {\n  outline: 2px solid var(--primary-light);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.lp-footer__contact {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  color: #d1d5db;\n  font-size: 14px;\n  text-decoration: none;\n  word-break: break-word;\n}\n.lp-footer__contact mat-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  font-size: 18px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.06);\n  color: var(--primary-light);\n}\n.lp-footer__contact small {\n  display: block;\n  font-size: 11.5px;\n  color: #6b7280;\n  line-height: 1.3;\n}\na.lp-footer__contact:hover {\n  color: #fff;\n}\na.lp-footer__contact:hover mat-icon {\n  background: var(--primary);\n  color: #fff;\n}\n.lp-footer__bottom {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 18px 20px calc(18px + env(safe-area-inset-bottom, 0px));\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.lp-footer__bottom p {\n  margin: 0;\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.lp-footer__top {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin: 0;\n  padding: 7px 12px;\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 999px;\n  background: transparent;\n  color: #d1d5db;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s, color 0.2s;\n}\n.lp-footer__top mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.lp-footer__top:hover {\n  background: rgba(255, 255, 255, 0.08);\n  color: #fff;\n}\n.lp-footer__top:focus-visible {\n  outline: 2px solid var(--primary-light);\n  outline-offset: 2px;\n}\n@keyframes lpFooterIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (min-width: 768px) {\n  .lp-footer__container {\n    flex-direction: row;\n    align-items: flex-start;\n    gap: 56px;\n    padding: 64px 24px 40px;\n  }\n  .lp-footer__brand {\n    flex: 0 0 300px;\n  }\n  .lp-footer__sections {\n    flex: 1;\n    flex-direction: row;\n    gap: 32px;\n    border-top: none;\n  }\n  .lp-footer__section {\n    flex: 1;\n    border-bottom: none;\n  }\n  .lp-footer__section--contact {\n    flex: 1.4;\n  }\n  .lp-footer__section-head {\n    pointer-events: none;\n    padding: 0 0 18px;\n    font-size: 12px;\n    color: #fff;\n  }\n  .lp-footer__chevron {\n    display: none;\n  }\n  .lp-footer__links {\n    display: flex;\n    padding: 0;\n  }\n  .lp-footer__bottom {\n    border-top: 1px solid rgba(255, 255, 255, 0.08);\n    padding: 20px 24px;\n  }\n}\n@media (max-width: 767px) {\n  .lp-footer__bottom {\n    border-top: none;\n    flex-direction: column-reverse;\n    text-align: center;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-footer__links,\n  .lp-footer__chevron,\n  .lp-footer__link {\n    animation: none;\n    transition: none;\n  }\n}\n/*# sourceMappingURL=landing-footer.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingFooterComponent, { className: "LandingFooterComponent", filePath: "src/app/features/landing/components/landing-footer/landing-footer.component.ts", lineNumber: 29 });
})();

// src/app/features/landing/landing.component.ts
var LandingComponent = class _LandingComponent {
  constructor() {
    this.seo = inject(SeoService);
    this.seo.setTitle(SEO_DEFAULTS.title);
    this.seo.setDescription(SEO_DEFAULTS.description);
    this.seo.setCanonical(SEO_DEFAULTS.canonical);
    this.seo.setSocial({
      title: SEO_DEFAULTS.title,
      description: SEO_DEFAULTS.description,
      url: SEO_DEFAULTS.canonical,
      image: SEO_DEFAULTS.image
    });
  }
  static {
    this.\u0275fac = function LandingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LandingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingComponent, selectors: [["app-landing"]], decls: 14, vars: 0, consts: [["id", "how-it-works"], ["id", "features"], ["id", "for-who"], ["id", "faq"]], template: function LandingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "app-landing-nav");
        \u0275\u0275elementStart(1, "main");
        \u0275\u0275element(2, "app-hero");
        \u0275\u0275elementStart(3, "div", 0);
        \u0275\u0275element(4, "app-how-it-works");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 1);
        \u0275\u0275element(6, "app-features-section");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "div", 2);
        \u0275\u0275element(8, "app-for-who");
        \u0275\u0275elementEnd();
        \u0275\u0275element(9, "app-video-contact");
        \u0275\u0275elementStart(10, "div", 3);
        \u0275\u0275element(11, "app-faq");
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "app-cta-banner");
        \u0275\u0275elementEnd();
        \u0275\u0275element(13, "app-landing-footer");
      }
    }, dependencies: [
      LandingNavComponent,
      HeroComponent,
      HowItWorksComponent,
      FeaturesSectionComponent,
      ForWhoComponent,
      VideoContactComponent,
      // TestimonialsComponent,
      // PricingComponent,
      FaqComponent,
      CtaBannerComponent,
      LandingFooterComponent
    ], styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    "Helvetica Neue",\n    sans-serif;\n  color: var(--%NS%text-primary);\n}\nmain[_ngcontent-%COMP%] {\n  display: block;\n}\nmain[_ngcontent-%COMP%]    > [id][_ngcontent-%COMP%] {\n  scroll-margin-top: calc(60px + var(--%NS%statusbar-inset, 0px));\n}\n.header-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(0, 0, 0, 0.35),\n      rgba(0, 0, 0, 0.1));\n  pointer-events: none;\n}\n/*# sourceMappingURL=landing.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingComponent, [{
    type: Component,
    args: [{ selector: "app-landing", standalone: true, imports: [
      LandingNavComponent,
      HeroComponent,
      HowItWorksComponent,
      FeaturesSectionComponent,
      ForWhoComponent,
      VideoContactComponent,
      // TestimonialsComponent,
      // PricingComponent,
      FaqComponent,
      CtaBannerComponent,
      LandingFooterComponent
    ], changeDetection: ChangeDetectionStrategy.Eager, template: '<app-landing-nav></app-landing-nav>\r\n<main>\r\n  <app-hero></app-hero>\r\n  <div id="how-it-works"><app-how-it-works></app-how-it-works></div>\r\n  <div id="features"><app-features-section></app-features-section></div>\r\n  <div id="for-who"><app-for-who></app-for-who></div>\r\n  <!-- <app-testimonials></app-testimonials> -->\r\n  <!-- <app-pricing></app-pricing> -->\r\n  <app-video-contact></app-video-contact>\r\n  <div id="faq"><app-faq></app-faq></div>\r\n  <app-cta-banner></app-cta-banner>\r\n</main>\r\n<app-landing-footer></app-landing-footer>\r\n', styles: ['/* src/app/features/landing/landing.component.scss */\n:host {\n  display: block;\n  font-family:\n    -apple-system,\n    BlinkMacSystemFont,\n    "Segoe UI",\n    Roboto,\n    "Helvetica Neue",\n    sans-serif;\n  color: var(--text-primary);\n}\nmain {\n  display: block;\n}\nmain > [id] {\n  scroll-margin-top: calc(60px + var(--statusbar-inset, 0px));\n}\n.header-bg {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(0, 0, 0, 0.35),\n      rgba(0, 0, 0, 0.1));\n  pointer-events: none;\n}\n/*# sourceMappingURL=landing.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingComponent, { className: "LandingComponent", filePath: "src/app/features/landing/landing.component.ts", lineNumber: 35 });
})();

// src/app/features/landing/landing.routes.ts
var LANDING_ROUTES = [
  { path: "", component: LandingComponent }
];
export {
  LANDING_ROUTES
};
//# debugId=2f74cf89-9948-54ed-b464-5061fcd46fcf
//# sourceMappingURL=chunk-GP3FANUD.js.map
