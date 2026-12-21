import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router,
  RouterLink
} from "./chunk-ZYXMN233.js";
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  HostListener,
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
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-XPLQ4PMQ.js";

// src/app/features/landing/components/landing-nav/landing-nav.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function LandingNavComponent_Conditional_33_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 22);
    \u0275\u0275listener("click", function LandingNavComponent_Conditional_33_For_6_Template_button_click_1_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(item_r4.id === "shops" ? ctx_r1.goToShops() : ctx_r1.scrollTo(item_r4.id));
    });
    \u0275\u0275elementStart(2, "span", 23)(3, "mat-icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 24)(6, "span", 25);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 26);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-icon", 27);
    \u0275\u0275text(11, "chevron_right");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const \u0275$index_69_r5 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%i", \u0275$index_69_r5);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-active", ctx_r1.activeTab() === item_r4.id);
    \u0275\u0275attribute("aria-current", ctx_r1.activeTab() === item_r4.id ? "true" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.desc);
  }
}
function LandingNavComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275listener("click", function LandingNavComponent_Conditional_33_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275elementStart(1, "div", 15);
    \u0275\u0275listener("click", function LandingNavComponent_Conditional_33_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "p", 16);
    \u0275\u0275text(3, "D\xE9couvrir");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 17);
    \u0275\u0275repeaterCreate(5, LandingNavComponent_Conditional_33_For_6_Template, 12, 8, "li", 18, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 19)(8, "a", 20);
    \u0275\u0275listener("click", function LandingNavComponent_Conditional_33_Template_a_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Cr\xE9er ma boutique ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "a", 21);
    \u0275\u0275listener("click", function LandingNavComponent_Conditional_33_Template_a_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "login");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Se connecter ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.menuItems);
  }
}
var LandingNavComponent = class _LandingNavComponent {
  constructor() {
    this.router = inject(Router);
    this.document = inject(DOCUMENT);
    this.menuOpen = signal(
      false,
      ...ngDevMode ? [{ debugName: "menuOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.scrolled = signal(
      false,
      ...ngDevMode ? [{ debugName: "scrolled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeTab = signal(
      "",
      ...ngDevMode ? [{ debugName: "activeTab" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.menuItems = [
      { id: "features", label: "Fonctionnalit\xE9s", desc: "Tout ce que la plateforme vous offre", icon: "auto_awesome" },
      { id: "how-it-works", label: "Comment \xE7a marche ?", desc: "Votre boutique en quelques \xE9tapes", icon: "route" },
      { id: "for-who", label: "Ressources", desc: "Pour qui et comment en profiter", icon: "menu_book" },
      { id: "faq", label: "FAQ", desc: "Les r\xE9ponses \xE0 vos questions", icon: "help_outline" },
      { id: "shops", label: "Boutiques", desc: "D\xE9couvrir les boutiques en ligne", icon: "storefront" }
    ];
    const fromUrl = this.router.url.startsWith("/shops") ? "shops" : "";
    const fromStorage = sessionStorage.getItem("landing_active_tab") ?? "";
    const initial = fromUrl || fromStorage;
    this.activeTab.set(initial);
    if (fromUrl)
      sessionStorage.setItem("landing_active_tab", "shops");
    effect(() => {
      this.document.body.style.overflow = this.menuOpen() ? "hidden" : "";
    });
  }
  ngOnDestroy() {
    this.document.body.style.overflow = "";
  }
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
  }
  onEscape() {
    if (this.menuOpen())
      this.closeMenu();
  }
  onResize() {
    if (this.menuOpen() && window.innerWidth >= 768)
      this.closeMenu();
  }
  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }
  closeMenu() {
    this.menuOpen.set(false);
  }
  scrollTo(id) {
    this.closeMenu();
    this.activeTab.set(id);
    sessionStorage.setItem("landing_active_tab", id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      this.router.navigate(["/"], { fragment: id });
    }
  }
  goToShops() {
    this.closeMenu();
    this.activeTab.set("shops");
    sessionStorage.setItem("landing_active_tab", "shops");
    setTimeout(() => this.router.navigate(["/shops"]));
  }
  static {
    this.\u0275fac = function LandingNavComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LandingNavComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingNavComponent, selectors: [["app-landing-nav"]], hostBindings: function LandingNavComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("scroll", function LandingNavComponent_scroll_HostBindingHandler() {
          return ctx.onScroll();
        }, \u0275\u0275resolveWindow)("keydown.escape", function LandingNavComponent_keydown_escape_HostBindingHandler() {
          return ctx.onEscape();
        }, \u0275\u0275resolveDocument)("resize", function LandingNavComponent_resize_HostBindingHandler() {
          return ctx.onResize();
        }, \u0275\u0275resolveWindow);
      }
    }, decls: 34, vars: 17, consts: [[1, "lp-nav"], [1, "lp-nav__inner"], ["routerLink", "/", 1, "lp-nav__logo"], [1, "lp-nav__logo-bolt"], ["src", "assets/favicon-96x96.png", "alt", "Logo"], [1, "lp-nav__logo-text"], [1, "lp-nav__links"], [1, "lp-nav__link", 3, "click"], [1, "lp-nav__actions"], ["routerLink", "/login", 1, "lp-btn", "lp-btn--outline"], ["routerLink", "/register", 1, "lp-btn", "lp-btn--primary"], ["type", "button", "aria-controls", "lp-mobile-menu", 1, "lp-nav__burger", 3, "click"], ["aria-hidden", "true", 1, "lp-nav__burger-lines"], [1, "lp-nav__overlay"], [1, "lp-nav__overlay", 3, "click"], ["id", "lp-mobile-menu", "role", "dialog", "aria-modal", "true", "aria-label", "Menu principal", 1, "lp-nav__drawer", 3, "click"], [1, "lp-nav__drawer-label"], [1, "lp-nav__drawer-links"], [3, "--%NS%i"], [1, "lp-nav__drawer-actions"], ["routerLink", "/register", 1, "lp-btn", "lp-btn--primary", "lp-btn--full", "lp-btn--lg", 3, "click"], ["routerLink", "/login", 1, "lp-btn", "lp-btn--ghost", "lp-btn--full", "lp-btn--lg", 3, "click"], ["type", "button", 1, "lp-menu-item", 3, "click"], [1, "lp-menu-item__icon"], [1, "lp-menu-item__text"], [1, "lp-menu-item__title"], [1, "lp-menu-item__desc"], [1, "lp-menu-item__chevron"]], template: function LandingNavComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
        \u0275\u0275element(4, "img", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 5);
        \u0275\u0275text(6, "Je Cr\xE9e Ma Boutique");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "ul", 6)(8, "li")(9, "button", 7);
        \u0275\u0275listener("click", function LandingNavComponent_Template_button_click_9_listener() {
          return ctx.scrollTo("features");
        });
        \u0275\u0275text(10, "Fonctionnalit\xE9s");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "li")(12, "button", 7);
        \u0275\u0275listener("click", function LandingNavComponent_Template_button_click_12_listener() {
          return ctx.scrollTo("how-it-works");
        });
        \u0275\u0275text(13, "Comment \xE7a marche ?");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "li")(15, "button", 7);
        \u0275\u0275listener("click", function LandingNavComponent_Template_button_click_15_listener() {
          return ctx.scrollTo("for-who");
        });
        \u0275\u0275text(16, "Ressources");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "li")(18, "button", 7);
        \u0275\u0275listener("click", function LandingNavComponent_Template_button_click_18_listener() {
          return ctx.scrollTo("faq");
        });
        \u0275\u0275text(19, "FAQ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "li")(21, "button", 7);
        \u0275\u0275listener("click", function LandingNavComponent_Template_button_click_21_listener() {
          return ctx.goToShops();
        });
        \u0275\u0275text(22, "Boutiques");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(23, "div", 8)(24, "a", 9);
        \u0275\u0275text(25, "Se connecter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "a", 10);
        \u0275\u0275text(27, "Cr\xE9er ma boutique");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "button", 11);
        \u0275\u0275listener("click", function LandingNavComponent_Template_button_click_28_listener() {
          return ctx.toggleMenu();
        });
        \u0275\u0275elementStart(29, "span", 12);
        \u0275\u0275element(30, "span")(31, "span")(32, "span");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(33, LandingNavComponent_Conditional_33_Template, 16, 0, "div", 13);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("lp-nav--scrolled", ctx.scrolled());
        \u0275\u0275advance(9);
        \u0275\u0275classProp("is-active", ctx.activeTab() === "features");
        \u0275\u0275advance(3);
        \u0275\u0275classProp("is-active", ctx.activeTab() === "how-it-works");
        \u0275\u0275advance(3);
        \u0275\u0275classProp("is-active", ctx.activeTab() === "for-who");
        \u0275\u0275advance(3);
        \u0275\u0275classProp("is-active", ctx.activeTab() === "faq");
        \u0275\u0275advance(3);
        \u0275\u0275classProp("is-active", ctx.activeTab() === "shops");
        \u0275\u0275advance(7);
        \u0275\u0275classProp("is-open", ctx.menuOpen());
        \u0275\u0275attribute("aria-label", ctx.menuOpen() ? "Fermer le menu" : "Ouvrir le menu")("aria-expanded", ctx.menuOpen());
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.menuOpen() ? 33 : -1);
      }
    }, dependencies: [RouterLink, MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.lp-nav[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  width: 100%;\n  padding-top: var(--%NS%statusbar-inset, 0px);\n  box-sizing: border-box;\n  background: #fff;\n  border-bottom: 1px solid transparent;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.lp-nav--scrolled[_ngcontent-%COMP%] {\n  border-color: #e5e7eb;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);\n}\n.lp-nav__inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 16px;\n  height: 60px;\n}\n.lp-nav__logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  text-decoration: none;\n  font-weight: 900;\n  font-size: 18px;\n  color: var(--%NS%text-primary);\n  letter-spacing: -0.3px;\n}\n.lp-nav__logo-bolt[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--%NS%primary);\n}\n.lp-nav__logo-text[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.lp-nav__logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n}\n.lp-nav__links[_ngcontent-%COMP%] {\n  display: none;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  gap: 4px;\n}\n.lp-nav__link[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--%NS%text-secondary);\n  padding: 6px 10px;\n  border-radius: 6px;\n  transition: color 0.15s, background 0.15s;\n}\n.lp-nav__link[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-primary);\n  background: var(--%NS%bg-main);\n}\n.lp-nav__link.is-active[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  background: color-mix(in srgb, var(--%NS%primary) 10%, white);\n  font-weight: 700;\n}\n.lp-nav__actions[_ngcontent-%COMP%] {\n  display: none;\n  gap: 8px;\n}\n.lp-nav__burger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  cursor: pointer;\n  color: var(--%NS%text-primary);\n  transition:\n    background 0.2s,\n    border-color 0.2s,\n    color 0.2s;\n}\n.lp-nav__burger[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 2px;\n}\n.lp-nav__burger-lines[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n  width: 18px;\n  height: 14px;\n}\n.lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  width: 100%;\n  height: 2px;\n  border-radius: 2px;\n  background: currentColor;\n  transition:\n    transform 0.25s ease,\n    opacity 0.2s ease,\n    top 0.25s ease;\n}\n.lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(1) {\n  top: 0;\n}\n.lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  top: 6px;\n}\n.lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  top: 12px;\n}\n.lp-nav__burger.is-open[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%primary) 10%, white);\n  border-color: color-mix(in srgb, var(--%NS%primary) 30%, white);\n  color: var(--%NS%primary);\n}\n.lp-nav__burger.is-open[_ngcontent-%COMP%]   .lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(1) {\n  top: 6px;\n  transform: rotate(45deg);\n}\n.lp-nav__burger.is-open[_ngcontent-%COMP%]   .lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) {\n  opacity: 0;\n}\n.lp-nav__burger.is-open[_ngcontent-%COMP%]   .lp-nav__burger-lines[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) {\n  top: 6px;\n  transform: rotate(-45deg);\n}\n.lp-nav__overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  height: calc(100dvh - 60px - var(--%NS%statusbar-inset, 0px));\n  background: rgba(15, 23, 42, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 99;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.lp-nav__drawer[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 18px 16px calc(20px + env(safe-area-inset-bottom, 0px));\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  border-radius: 0 0 24px 24px;\n  border-top: 1px solid #eef0f3;\n  box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.28);\n  animation: _ngcontent-%COMP%_lpSlideDown 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);\n  max-width: 560px;\n  margin: 0 auto;\n}\n.lp-nav__drawer-label[_ngcontent-%COMP%] {\n  margin: 0 0 -8px;\n  padding: 0 6px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.lp-nav__drawer-links[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.lp-nav__drawer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_lpItemIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;\n  animation-delay: calc(var(--%NS%i, 0) * 35ms + 40ms);\n}\n.lp-nav__drawer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding-top: 16px;\n  border-top: 1px solid #f1f3f5;\n}\n.lp-menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  margin: 0;\n  padding: 10px;\n  text-align: left;\n  background: none;\n  border: 1px solid transparent;\n  border-radius: 14px;\n  cursor: pointer;\n  font: inherit;\n  color: var(--%NS%text-primary);\n  transition: background 0.15s, border-color 0.15s;\n}\n.lp-menu-item[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.lp-menu-item[_ngcontent-%COMP%]:active {\n  background: #f1f5f9;\n}\n.lp-menu-item[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 1px;\n}\n.lp-menu-item__icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  background: #f3f4f6;\n  color: #4b5563;\n  transition: background 0.15s, color 0.15s;\n}\n.lp-menu-item__icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.lp-menu-item__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lp-menu-item__title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  line-height: 1.25;\n  color: #111827;\n}\n.lp-menu-item__desc[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  line-height: 1.3;\n  color: #6b7280;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.lp-menu-item__chevron[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #c4c9d0;\n  transition: transform 0.15s, color 0.15s;\n}\n.lp-menu-item[_ngcontent-%COMP%]:hover   .lp-menu-item__chevron[_ngcontent-%COMP%] {\n  transform: translateX(2px);\n  color: #9ca3af;\n}\n.lp-menu-item.is-active[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%primary) 7%, white);\n  border-color: color-mix(in srgb, var(--%NS%primary) 18%, white);\n}\n.lp-menu-item.is-active[_ngcontent-%COMP%]   .lp-menu-item__icon[_ngcontent-%COMP%] {\n  background: var(--%NS%primary);\n  color: #fff;\n}\n.lp-menu-item.is-active[_ngcontent-%COMP%]   .lp-menu-item__title[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.lp-menu-item.is-active[_ngcontent-%COMP%]   .lp-menu-item__chevron[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.lp-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  text-decoration: none;\n  transition: all 0.2s;\n  white-space: nowrap;\n  border: 2px solid transparent;\n}\n.lp-btn--primary[_ngcontent-%COMP%] {\n  background: var(--%NS%primary);\n  color: #fff;\n}\n.lp-btn--%NS%primary[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%primary-dark);\n}\n.lp-btn--outline[_ngcontent-%COMP%] {\n  background: transparent;\n  border-color: var(--%NS%primary);\n  color: var(--%NS%primary);\n}\n.lp-btn--%NS%outline[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%bg-main);\n}\n.lp-btn--full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.lp-btn--lg[_ngcontent-%COMP%] {\n  min-height: 50px;\n  border-radius: 14px;\n  font-size: 15px;\n}\n.lp-btn--ghost[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #111827;\n}\n.lp-btn--%NS%ghost[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n}\n.lp-btn--primary[_ngcontent-%COMP%] {\n  box-shadow: 0 8px 20px -8px color-mix(in srgb, var(--%NS%primary) 70%, transparent);\n}\n.lp-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 2px;\n}\n.lp-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_lpSlideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-12px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@keyframes _ngcontent-%COMP%_lpItemIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-nav__overlay[_ngcontent-%COMP%], \n   .lp-nav__drawer[_ngcontent-%COMP%], \n   .lp-nav__drawer-links[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n@media (min-width: 768px) {\n  .lp-nav__links[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .lp-nav__actions[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .lp-nav__burger[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=landing-nav.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingNavComponent, [{
    type: Component,
    args: [{ selector: "app-landing-nav", standalone: true, imports: [RouterLink, MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<nav class="lp-nav" [class.lp-nav--scrolled]="scrolled()">\r
  <div class="lp-nav__inner">\r
\r
    <a class="lp-nav__logo" routerLink="/">\r
      <span class="lp-nav__logo-bolt"><img src="assets/favicon-96x96.png" alt="Logo" /></span>\r
      <span class="lp-nav__logo-text">Je Cr\xE9e Ma Boutique</span>\r
    </a>\r
\r
    <ul class="lp-nav__links">\r
      <li><button class="lp-nav__link" [class.is-active]="activeTab() === 'features'"    (click)="scrollTo('features')">Fonctionnalit\xE9s</button></li>\r
      <li><button class="lp-nav__link" [class.is-active]="activeTab() === 'how-it-works'" (click)="scrollTo('how-it-works')">Comment \xE7a marche ?</button></li>\r
      <li><button class="lp-nav__link" [class.is-active]="activeTab() === 'for-who'"     (click)="scrollTo('for-who')">Ressources</button></li>\r
      <li><button class="lp-nav__link" [class.is-active]="activeTab() === 'faq'"         (click)="scrollTo('faq')">FAQ</button></li>\r
      <li><button class="lp-nav__link" [class.is-active]="activeTab() === 'shops'"       (click)="goToShops()">Boutiques</button></li>\r
    </ul>\r
\r
    <div class="lp-nav__actions">\r
      <a class="lp-btn lp-btn--outline" routerLink="/login">Se connecter</a>\r
      <a class="lp-btn lp-btn--primary" routerLink="/register">Cr\xE9er ma boutique</a>\r
    </div>\r
\r
    <button type="button" class="lp-nav__burger" [class.is-open]="menuOpen()" (click)="toggleMenu()"\r
            [attr.aria-label]="menuOpen() ? 'Fermer le menu' : 'Ouvrir le menu'"\r
            [attr.aria-expanded]="menuOpen()" aria-controls="lp-mobile-menu">\r
      <span class="lp-nav__burger-lines" aria-hidden="true"><span></span><span></span><span></span></span>\r
    </button>\r
  </div>\r
\r
  @if (menuOpen()) {\r
    <div class="lp-nav__overlay" (click)="closeMenu()">\r
      <div class="lp-nav__drawer" id="lp-mobile-menu" role="dialog" aria-modal="true" aria-label="Menu principal"\r
           (click)="$event.stopPropagation()">\r
        <p class="lp-nav__drawer-label">D\xE9couvrir</p>\r
        <ul class="lp-nav__drawer-links">\r
          @for (item of menuItems; track item.id; let i = $index) {\r
            <li [style.--i]="i">\r
              <button type="button" class="lp-menu-item" [class.is-active]="activeTab() === item.id"\r
                      [attr.aria-current]="activeTab() === item.id ? 'true' : null"\r
                      (click)="item.id === 'shops' ? goToShops() : scrollTo(item.id)">\r
                <span class="lp-menu-item__icon"><mat-icon>{{ item.icon }}</mat-icon></span>\r
                <span class="lp-menu-item__text">\r
                  <span class="lp-menu-item__title">{{ item.label }}</span>\r
                  <span class="lp-menu-item__desc">{{ item.desc }}</span>\r
                </span>\r
                <mat-icon class="lp-menu-item__chevron">chevron_right</mat-icon>\r
              </button>\r
            </li>\r
          }\r
        </ul>\r
\r
        <div class="lp-nav__drawer-actions">\r
          <a class="lp-btn lp-btn--primary lp-btn--full lp-btn--lg" routerLink="/register" (click)="closeMenu()">\r
            <mat-icon>storefront</mat-icon>\r
            Cr\xE9er ma boutique\r
          </a>\r
          <a class="lp-btn lp-btn--ghost lp-btn--full lp-btn--lg" routerLink="/login" (click)="closeMenu()">\r
            <mat-icon>login</mat-icon>\r
            Se connecter\r
          </a>\r
        </div>\r
      </div>\r
    </div>\r
  }\r
</nav>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/landing/components/landing-nav/landing-nav.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.lp-nav {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  width: 100%;\n  padding-top: var(--statusbar-inset, 0px);\n  box-sizing: border-box;\n  background: #fff;\n  border-bottom: 1px solid transparent;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.lp-nav--scrolled {\n  border-color: #e5e7eb;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);\n}\n.lp-nav__inner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 16px;\n  height: 60px;\n}\n.lp-nav__logo {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  text-decoration: none;\n  font-weight: 900;\n  font-size: 18px;\n  color: var(--text-primary);\n  letter-spacing: -0.3px;\n}\n.lp-nav__logo-bolt {\n  font-size: 20px;\n  color: var(--primary);\n}\n.lp-nav__logo-text {\n  color: var(--primary);\n}\n.lp-nav__logo img {\n  width: 32px;\n  height: 32px;\n}\n.lp-nav__links {\n  display: none;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  gap: 4px;\n}\n.lp-nav__link {\n  background: none;\n  border: none;\n  cursor: pointer;\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text-secondary);\n  padding: 6px 10px;\n  border-radius: 6px;\n  transition: color 0.15s, background 0.15s;\n}\n.lp-nav__link:hover {\n  color: var(--text-primary);\n  background: var(--bg-main);\n}\n.lp-nav__link.is-active {\n  color: var(--primary);\n  background: color-mix(in srgb, var(--primary) 10%, white);\n  font-weight: 700;\n}\n.lp-nav__actions {\n  display: none;\n  gap: 8px;\n}\n.lp-nav__burger {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  cursor: pointer;\n  color: var(--text-primary);\n  transition:\n    background 0.2s,\n    border-color 0.2s,\n    color 0.2s;\n}\n.lp-nav__burger:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 2px;\n}\n.lp-nav__burger-lines {\n  position: relative;\n  display: block;\n  width: 18px;\n  height: 14px;\n}\n.lp-nav__burger-lines span {\n  position: absolute;\n  left: 0;\n  width: 100%;\n  height: 2px;\n  border-radius: 2px;\n  background: currentColor;\n  transition:\n    transform 0.25s ease,\n    opacity 0.2s ease,\n    top 0.25s ease;\n}\n.lp-nav__burger-lines span:nth-child(1) {\n  top: 0;\n}\n.lp-nav__burger-lines span:nth-child(2) {\n  top: 6px;\n}\n.lp-nav__burger-lines span:nth-child(3) {\n  top: 12px;\n}\n.lp-nav__burger.is-open {\n  background: color-mix(in srgb, var(--primary) 10%, white);\n  border-color: color-mix(in srgb, var(--primary) 30%, white);\n  color: var(--primary);\n}\n.lp-nav__burger.is-open .lp-nav__burger-lines span:nth-child(1) {\n  top: 6px;\n  transform: rotate(45deg);\n}\n.lp-nav__burger.is-open .lp-nav__burger-lines span:nth-child(2) {\n  opacity: 0;\n}\n.lp-nav__burger.is-open .lp-nav__burger-lines span:nth-child(3) {\n  top: 6px;\n  transform: rotate(-45deg);\n}\n.lp-nav__overlay {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  height: calc(100dvh - 60px - var(--statusbar-inset, 0px));\n  background: rgba(15, 23, 42, 0.45);\n  backdrop-filter: blur(4px);\n  -webkit-backdrop-filter: blur(4px);\n  z-index: 99;\n  animation: fadeIn 0.2s ease;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.lp-nav__drawer {\n  background: #fff;\n  padding: 18px 16px calc(20px + env(safe-area-inset-bottom, 0px));\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  border-radius: 0 0 24px 24px;\n  border-top: 1px solid #eef0f3;\n  box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.28);\n  animation: lpSlideDown 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);\n  max-width: 560px;\n  margin: 0 auto;\n}\n.lp-nav__drawer-label {\n  margin: 0 0 -8px;\n  padding: 0 6px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.lp-nav__drawer-links {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.lp-nav__drawer-links li {\n  animation: lpItemIn 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;\n  animation-delay: calc(var(--i, 0) * 35ms + 40ms);\n}\n.lp-nav__drawer-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding-top: 16px;\n  border-top: 1px solid #f1f3f5;\n}\n.lp-menu-item {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  margin: 0;\n  padding: 10px;\n  text-align: left;\n  background: none;\n  border: 1px solid transparent;\n  border-radius: 14px;\n  cursor: pointer;\n  font: inherit;\n  color: var(--text-primary);\n  transition: background 0.15s, border-color 0.15s;\n}\n.lp-menu-item:hover {\n  background: #f8fafc;\n}\n.lp-menu-item:active {\n  background: #f1f5f9;\n}\n.lp-menu-item:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 1px;\n}\n.lp-menu-item__icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  background: #f3f4f6;\n  color: #4b5563;\n  transition: background 0.15s, color 0.15s;\n}\n.lp-menu-item__icon mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.lp-menu-item__text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.lp-menu-item__title {\n  font-size: 15px;\n  font-weight: 700;\n  line-height: 1.25;\n  color: #111827;\n}\n.lp-menu-item__desc {\n  font-size: 12.5px;\n  line-height: 1.3;\n  color: #6b7280;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.lp-menu-item__chevron {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #c4c9d0;\n  transition: transform 0.15s, color 0.15s;\n}\n.lp-menu-item:hover .lp-menu-item__chevron {\n  transform: translateX(2px);\n  color: #9ca3af;\n}\n.lp-menu-item.is-active {\n  background: color-mix(in srgb, var(--primary) 7%, white);\n  border-color: color-mix(in srgb, var(--primary) 18%, white);\n}\n.lp-menu-item.is-active .lp-menu-item__icon {\n  background: var(--primary);\n  color: #fff;\n}\n.lp-menu-item.is-active .lp-menu-item__title {\n  color: var(--primary);\n}\n.lp-menu-item.is-active .lp-menu-item__chevron {\n  color: var(--primary);\n}\n.lp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 9px 18px;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  text-decoration: none;\n  transition: all 0.2s;\n  white-space: nowrap;\n  border: 2px solid transparent;\n}\n.lp-btn--primary {\n  background: var(--primary);\n  color: #fff;\n}\n.lp-btn--primary:hover {\n  background: var(--primary-dark);\n}\n.lp-btn--outline {\n  background: transparent;\n  border-color: var(--primary);\n  color: var(--primary);\n}\n.lp-btn--outline:hover {\n  background: var(--bg-main);\n}\n.lp-btn--full {\n  width: 100%;\n}\n.lp-btn--lg {\n  min-height: 50px;\n  border-radius: 14px;\n  font-size: 15px;\n}\n.lp-btn--ghost {\n  background: #f3f4f6;\n  color: #111827;\n}\n.lp-btn--ghost:hover {\n  background: #e5e7eb;\n}\n.lp-btn--primary {\n  box-shadow: 0 8px 20px -8px color-mix(in srgb, var(--primary) 70%, transparent);\n}\n.lp-btn:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 2px;\n}\n.lp-btn mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes lpSlideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-12px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@keyframes lpItemIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .lp-nav__overlay,\n  .lp-nav__drawer,\n  .lp-nav__drawer-links li {\n    animation: none;\n  }\n}\n@media (min-width: 768px) {\n  .lp-nav__links {\n    display: flex;\n  }\n  .lp-nav__actions {\n    display: flex;\n  }\n  .lp-nav__burger {\n    display: none;\n  }\n}\n/*# sourceMappingURL=landing-nav.component.css.map */\n'] }]
  }], () => [], { onScroll: [{
    type: HostListener,
    args: ["window:scroll"]
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }], onResize: [{
    type: HostListener,
    args: ["window:resize"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingNavComponent, { className: "LandingNavComponent", filePath: "src/app/features/landing/components/landing-nav/landing-nav.component.ts", lineNumber: 20 });
})();

export {
  LandingNavComponent
};
//# debugId=3695bba3-46ea-577b-a51a-73a241e4bc4c
//# sourceMappingURL=chunk-K4ZB6ZON.js.map
