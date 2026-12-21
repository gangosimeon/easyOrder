import {
  LandingNavComponent
} from "./chunk-K4ZB6ZON.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  RouterLink
} from "./chunk-ZYXMN233.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  Input,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-XPLQ4PMQ.js";
import {
  __async
} from "./chunk-FMGVFGPW.js";

// src/app/core/services/pwa-install.service.ts
var DISMISSED_KEY = "bs_pwa_install_dismissed";
var PwaInstallService = class _PwaInstallService {
  constructor() {
    this.deferredEvent = null;
    this._canInstall = signal(
      false,
      ...ngDevMode ? [{ debugName: "_canInstall" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.canInstall = this._canInstall.asReadonly();
    if (this.isStandalone() || this.isDismissed())
      return;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      this.deferredEvent = event;
      this._canInstall.set(true);
    });
    window.addEventListener("appinstalled", () => {
      this.deferredEvent = null;
      this._canInstall.set(false);
    });
  }
  isStandalone() {
    return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  isDismissed() {
    try {
      return localStorage.getItem(DISMISSED_KEY) === "1";
    } catch (e) {
      return false;
    }
  }
  promptInstall() {
    return __async(this, null, function* () {
      if (!this.deferredEvent)
        return;
      const event = this.deferredEvent;
      this.deferredEvent = null;
      this._canInstall.set(false);
      yield event.prompt();
      yield event.userChoice;
    });
  }
  dismiss() {
    this._canInstall.set(false);
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch (e) {
    }
  }
  static {
    this.\u0275fac = function PwaInstallService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PwaInstallService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PwaInstallService, factory: _PwaInstallService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PwaInstallService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/shared/install-prompt/install-prompt.component.ts
function InstallPromptComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "img", 1);
    \u0275\u0275elementStart(2, "div", 2)(3, "strong");
    \u0275\u0275text(4, "Installer JeCreeMaBoutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Acc\xE8s rapide depuis l'\xE9cran d'accueil");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 3);
    \u0275\u0275listener("click", function InstallPromptComponent_Conditional_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pwaInstall.promptInstall());
    });
    \u0275\u0275text(8, "Installer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 4);
    \u0275\u0275listener("click", function InstallPromptComponent_Conditional_0_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pwaInstall.dismiss());
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "close");
    \u0275\u0275elementEnd()()();
  }
}
var InstallPromptComponent = class _InstallPromptComponent {
  constructor() {
    this.pwaInstall = inject(PwaInstallService);
  }
  static {
    this.\u0275fac = function InstallPromptComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InstallPromptComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InstallPromptComponent, selectors: [["app-install-prompt"]], decls: 1, vars: 1, consts: [["role", "status", 1, "install-prompt"], ["src", "assets/icons/web-app-manifest-192x192.png", "alt", "", 1, "install-icon"], [1, "install-text"], ["type", "button", 1, "install-btn", 3, "click"], ["type", "button", "aria-label", "Fermer", 1, "install-close", 3, "click"]], template: function InstallPromptComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, InstallPromptComponent_Conditional_0_Template, 12, 0, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.pwaInstall.canInstall() ? 0 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.install-prompt[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  max-width: 420px;\n  margin: 14px auto;\n  padding: 10px 12px;\n  background: #fff;\n  border-radius: 16px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  animation: _ngcontent-%COMP%_installSlide 0.25s ease;\n}\n@keyframes _ngcontent-%COMP%_installSlide {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.install-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.install-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.install-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #1a1a2e;\n  line-height: 1.3;\n}\n.install-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #6b7280;\n  line-height: 1.3;\n}\n.install-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  height: 34px;\n  padding: 0 16px;\n  border: none;\n  border-radius: 10px;\n  background: var(--%NS%primary, #008060);\n  color: #fff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: opacity 0.15s;\n}\n.install-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n.install-close[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 28px;\n  height: 28px;\n  border: none;\n  background: none;\n  color: #9ca3af;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  border-radius: 50%;\n  transition: background 0.15s;\n}\n.install-close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.install-close[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n/*# sourceMappingURL=install-prompt.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InstallPromptComponent, [{
    type: Component,
    args: [{ selector: "app-install-prompt", standalone: true, imports: [MatIconModule], template: `
    @if (pwaInstall.canInstall()) {
      <div class="install-prompt" role="status">
        <img class="install-icon" src="assets/icons/web-app-manifest-192x192.png" alt="" />
        <div class="install-text">
          <strong>Installer JeCreeMaBoutique</strong>
          <span>Acc\xE8s rapide depuis l'\xE9cran d'accueil</span>
        </div>
        <button type="button" class="install-btn" (click)="pwaInstall.promptInstall()">Installer</button>
        <button type="button" class="install-close" (click)="pwaInstall.dismiss()" aria-label="Fermer">
          <mat-icon>close</mat-icon>
        </button>
      </div>
    }
  `, changeDetection: ChangeDetectionStrategy.Eager, styles: ["/* angular:styles/component:scss;32308ef439d1e0d3;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\shared\\install-prompt\\install-prompt.component.ts */\n:host {\n  display: block;\n}\n.install-prompt {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  max-width: 420px;\n  margin: 14px auto;\n  padding: 10px 12px;\n  background: #fff;\n  border-radius: 16px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);\n  animation: installSlide 0.25s ease;\n}\n@keyframes installSlide {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.install-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.install-text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.install-text strong {\n  font-size: 13px;\n  font-weight: 700;\n  color: #1a1a2e;\n  line-height: 1.3;\n}\n.install-text span {\n  font-size: 11.5px;\n  color: #6b7280;\n  line-height: 1.3;\n}\n.install-btn {\n  flex-shrink: 0;\n  height: 34px;\n  padding: 0 16px;\n  border: none;\n  border-radius: 10px;\n  background: var(--primary, #008060);\n  color: #fff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: opacity 0.15s;\n}\n.install-btn:hover {\n  opacity: 0.9;\n}\n.install-close {\n  flex-shrink: 0;\n  width: 28px;\n  height: 28px;\n  border: none;\n  background: none;\n  color: #9ca3af;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  border-radius: 50%;\n  transition: background 0.15s;\n}\n.install-close mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.install-close:hover {\n  background: #f3f4f6;\n}\n/*# sourceMappingURL=install-prompt.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InstallPromptComponent, { className: "InstallPromptComponent", filePath: "src/app/shared/install-prompt/install-prompt.component.ts", lineNumber: 98 });
})();

// src/app/features/auth/components/auth-shell/auth-shell.component.ts
var _c0 = ["*"];
function AuthShellComponent_Conditional_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.ctaQuestion());
  }
}
function AuthShellComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, AuthShellComponent_Conditional_17_Conditional_1_Template, 2, 1, "p");
    \u0275\u0275elementStart(2, "a", 14);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ctaQuestion() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.ctaLink());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.ctaLabel());
  }
}
var AuthShellComponent = class _AuthShellComponent {
  constructor() {
    this.panelTitle = input.required(
      ...ngDevMode ? [{ debugName: "panelTitle" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.panelText = input.required(
      ...ngDevMode ? [{ debugName: "panelText" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ctaQuestion = input(
      "",
      ...ngDevMode ? [{ debugName: "ctaQuestion" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ctaLabel = input(
      "",
      ...ngDevMode ? [{ debugName: "ctaLabel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ctaLink = input(
      "",
      ...ngDevMode ? [{ debugName: "ctaLink" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function AuthShellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuthShellComponent, selectors: [["app-auth-shell"]], inputs: { panelTitle: [1, "panelTitle"], panelText: [1, "panelText"], ctaQuestion: [1, "ctaQuestion"], ctaLabel: [1, "ctaLabel"], ctaLink: [1, "ctaLink"] }, ngContentSelectors: _c0, decls: 20, vars: 3, consts: [[1, "auth-page"], [1, "auth-card"], [1, "auth-panel"], ["aria-hidden", "true", 1, "panel-shape", "panel-shape--a"], ["aria-hidden", "true", 1, "panel-shape", "panel-shape--b"], [1, "panel-inner"], [1, "brand"], [1, "brand-logo"], ["src", "assets/favicon-96x96.png", "alt", ""], [1, "brand-name"], [1, "panel-title"], [1, "panel-text"], [1, "panel-cta"], [1, "auth-content"], [1, "btn-ghost", 3, "routerLink"]], template: function AuthShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275element(0, "app-landing-nav")(1, "app-install-prompt");
        \u0275\u0275elementStart(2, "main", 0)(3, "div", 1)(4, "aside", 2);
        \u0275\u0275element(5, "span", 3)(6, "span", 4);
        \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "span", 7);
        \u0275\u0275element(10, "img", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "span", 9);
        \u0275\u0275text(12, "Je Cr\xE9e Ma Boutique");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "h2", 10);
        \u0275\u0275text(14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 11);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(17, AuthShellComponent_Conditional_17_Template, 4, 3, "div", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "section", 13);
        \u0275\u0275projection(19);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate(ctx.panelTitle());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.panelText());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.ctaLink() ? 17 : -1);
      }
    }, dependencies: [RouterLink, LandingNavComponent, InstallPromptComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  --%NS%auth-green: var(--%NS%primary, #008060);\n  --%NS%auth-green-dark: var(--%NS%primary-dark, #004C3F);\n  --%NS%auth-green-light: #E4F4EE;\n}\n.auth-page[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: calc(60px + var(--%NS%statusbar-inset, 0px) + 28px) 24px calc(32px + var(--%NS%bottom-safe-area, 0px));\n  background:\n    radial-gradient(\n      circle at 12% 18%,\n      rgba(0, 128, 96, 0.07) 0,\n      transparent 42%),\n    radial-gradient(\n      circle at 88% 85%,\n      rgba(0, 128, 96, 0.06) 0,\n      transparent 40%),\n    #F5F8F7;\n}\n.auth-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 1040px;\n  min-height: 620px;\n  display: grid;\n  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);\n  background: #fff;\n  border-radius: 28px;\n  overflow: hidden;\n  overflow: clip;\n  box-shadow: 0 18px 50px -18px rgba(0, 76, 63, 0.28), 0 2px 8px rgba(0, 0, 0, 0.04);\n}\n.auth-panel[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  overflow: clip;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding: 76px 44px 56px;\n  color: #fff;\n  text-align: center;\n  background:\n    linear-gradient(\n      160deg,\n      var(--%NS%auth-green) 0%,\n      var(--%NS%auth-green-dark) 100%);\n  border-radius: 0 160px 160px 0/0 50% 50% 0;\n}\n.panel-shape[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n  background: rgba(255, 255, 255, 0.07);\n}\n.panel-shape--a[_ngcontent-%COMP%] {\n  width: 320px;\n  height: 320px;\n  top: -120px;\n  left: -110px;\n}\n.panel-shape--b[_ngcontent-%COMP%] {\n  width: 220px;\n  height: 220px;\n  bottom: -80px;\n  right: 10px;\n  background: rgba(255, 255, 255, 0.05);\n}\n.panel-inner[_ngcontent-%COMP%] {\n  position: sticky;\n  top: calc(60px + var(--%NS%statusbar-inset, 0px) + 48px);\n  max-width: 320px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 36px;\n}\n.brand-logo[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: #fff;\n  color: var(--%NS%auth-green);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);\n}\n.brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  object-fit: contain;\n}\n.brand-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 800;\n  font-size: 17px;\n  letter-spacing: 0.2px;\n}\n.panel-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.2;\n  margin: 0 0 14px;\n}\n.panel-text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.6;\n  opacity: 0.88;\n}\n.panel-cta[_ngcontent-%COMP%] {\n  margin-top: 40px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n}\n.panel-cta[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  opacity: 0.8;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 200px;\n  height: 46px;\n  padding: 0 28px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n  border-radius: 999px;\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 14px;\n  letter-spacing: 0.4px;\n  text-decoration: none;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n.btn-ghost[_ngcontent-%COMP%]:hover {\n  background: #fff;\n  color: var(--%NS%auth-green-dark);\n}\n.btn-ghost[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid rgba(255, 255, 255, 0.55);\n  outline-offset: 3px;\n}\n.auth-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  min-width: 0;\n  padding: 48px 56px;\n}\n@media (max-width: 1023px) {\n  .auth-card[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);\n  }\n  .auth-panel[_ngcontent-%COMP%] {\n    padding: 48px 28px;\n  }\n  .panel-title[_ngcontent-%COMP%] {\n    font-size: 25px;\n  }\n  .auth-content[_ngcontent-%COMP%] {\n    padding: 40px 36px;\n  }\n}\n@media (max-width: 767px) {\n  .auth-page[_ngcontent-%COMP%] {\n    align-items: stretch;\n    padding: calc(60px + var(--%NS%statusbar-inset, 0px)) 0 0;\n    background: #fff;\n  }\n  .auth-card[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    min-height: 0;\n    max-width: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n  .auth-panel[_ngcontent-%COMP%] {\n    align-items: center;\n    padding: 28px 24px 44px;\n    border-radius: 0 0 50% 50%/0 0 36px 36px;\n  }\n  .panel-inner[_ngcontent-%COMP%] {\n    position: relative;\n    top: auto;\n  }\n  .panel-shape--a[_ngcontent-%COMP%] {\n    width: 200px;\n    height: 200px;\n    top: -90px;\n    left: -70px;\n  }\n  .panel-shape--b[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .brand[_ngcontent-%COMP%] {\n    flex-direction: row;\n    gap: 10px;\n    margin-bottom: 14px;\n  }\n  .brand-logo[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n  }\n  .brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 28px;\n    height: 28px;\n  }\n  .brand-name[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n  .panel-title[_ngcontent-%COMP%] {\n    font-size: 22px;\n    margin: 0 0 6px;\n  }\n  .panel-text[_ngcontent-%COMP%] {\n    font-size: 13.5px;\n  }\n  .panel-cta[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .auth-content[_ngcontent-%COMP%] {\n    padding: 28px 20px calc(32px + var(--%NS%bottom-safe-area, 0px));\n  }\n}\n@media (max-width: 359px) {\n  .auth-content[_ngcontent-%COMP%] {\n    padding-left: 14px;\n    padding-right: 14px;\n  }\n}\n/*# sourceMappingURL=auth-shell.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthShellComponent, [{
    type: Component,
    args: [{ selector: "app-auth-shell", standalone: true, imports: [RouterLink, LandingNavComponent, InstallPromptComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: '<app-landing-nav></app-landing-nav>\n<app-install-prompt></app-install-prompt>\n\n<main class="auth-page">\n  <div class="auth-card">\n\n    <aside class="auth-panel">\n      <span class="panel-shape panel-shape--a" aria-hidden="true"></span>\n      <span class="panel-shape panel-shape--b" aria-hidden="true"></span>\n\n      <div class="panel-inner">\n        <div class="brand">\n          <span class="brand-logo"><img src="assets/favicon-96x96.png" alt="" /></span>\n          <span class="brand-name">Je Cr\xE9e Ma Boutique</span>\n        </div>\n\n        <h2 class="panel-title">{{ panelTitle() }}</h2>\n        <p class="panel-text">{{ panelText() }}</p>\n\n        @if (ctaLink()) {\n          <div class="panel-cta">\n            @if (ctaQuestion()) { <p>{{ ctaQuestion() }}</p> }\n            <a class="btn-ghost" [routerLink]="ctaLink()">{{ ctaLabel() }}</a>\n          </div>\n        }\n      </div>\n    </aside>\n\n    <section class="auth-content">\n      <ng-content />\n    </section>\n\n  </div>\n</main>\n', styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/components/auth-shell/auth-shell.component.scss */\n:host {\n  display: block;\n  --auth-green: var(--primary, #008060);\n  --auth-green-dark: var(--primary-dark, #004C3F);\n  --auth-green-light: #E4F4EE;\n}\n.auth-page {\n  min-height: 100dvh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: calc(60px + var(--statusbar-inset, 0px) + 28px) 24px calc(32px + var(--bottom-safe-area, 0px));\n  background:\n    radial-gradient(\n      circle at 12% 18%,\n      rgba(0, 128, 96, 0.07) 0,\n      transparent 42%),\n    radial-gradient(\n      circle at 88% 85%,\n      rgba(0, 128, 96, 0.06) 0,\n      transparent 40%),\n    #F5F8F7;\n}\n.auth-card {\n  width: 100%;\n  max-width: 1040px;\n  min-height: 620px;\n  display: grid;\n  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);\n  background: #fff;\n  border-radius: 28px;\n  overflow: hidden;\n  overflow: clip;\n  box-shadow: 0 18px 50px -18px rgba(0, 76, 63, 0.28), 0 2px 8px rgba(0, 0, 0, 0.04);\n}\n.auth-panel {\n  position: relative;\n  overflow: hidden;\n  overflow: clip;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding: 76px 44px 56px;\n  color: #fff;\n  text-align: center;\n  background:\n    linear-gradient(\n      160deg,\n      var(--auth-green) 0%,\n      var(--auth-green-dark) 100%);\n  border-radius: 0 160px 160px 0/0 50% 50% 0;\n}\n.panel-shape {\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n  background: rgba(255, 255, 255, 0.07);\n}\n.panel-shape--a {\n  width: 320px;\n  height: 320px;\n  top: -120px;\n  left: -110px;\n}\n.panel-shape--b {\n  width: 220px;\n  height: 220px;\n  bottom: -80px;\n  right: 10px;\n  background: rgba(255, 255, 255, 0.05);\n}\n.panel-inner {\n  position: sticky;\n  top: calc(60px + var(--statusbar-inset, 0px) + 48px);\n  max-width: 320px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.brand {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 36px;\n}\n.brand-logo {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: #fff;\n  color: var(--auth-green);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);\n}\n.brand-logo img {\n  width: 42px;\n  height: 42px;\n  object-fit: contain;\n}\n.brand-name {\n  font-family: var(--font-display);\n  font-weight: 800;\n  font-size: 17px;\n  letter-spacing: 0.2px;\n}\n.panel-title {\n  font-family: var(--font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.2;\n  margin: 0 0 14px;\n}\n.panel-text {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.6;\n  opacity: 0.88;\n}\n.panel-cta {\n  margin-top: 40px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n}\n.panel-cta p {\n  margin: 0;\n  font-size: 13px;\n  opacity: 0.8;\n}\n.btn-ghost {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 200px;\n  height: 46px;\n  padding: 0 28px;\n  border: 1.5px solid rgba(255, 255, 255, 0.85);\n  border-radius: 999px;\n  color: #fff;\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 14px;\n  letter-spacing: 0.4px;\n  text-decoration: none;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n.btn-ghost:hover {\n  background: #fff;\n  color: var(--auth-green-dark);\n}\n.btn-ghost:focus-visible {\n  outline: 3px solid rgba(255, 255, 255, 0.55);\n  outline-offset: 3px;\n}\n.auth-content {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  min-width: 0;\n  padding: 48px 56px;\n}\n@media (max-width: 1023px) {\n  .auth-card {\n    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);\n  }\n  .auth-panel {\n    padding: 48px 28px;\n  }\n  .panel-title {\n    font-size: 25px;\n  }\n  .auth-content {\n    padding: 40px 36px;\n  }\n}\n@media (max-width: 767px) {\n  .auth-page {\n    align-items: stretch;\n    padding: calc(60px + var(--statusbar-inset, 0px)) 0 0;\n    background: #fff;\n  }\n  .auth-card {\n    display: flex;\n    flex-direction: column;\n    min-height: 0;\n    max-width: none;\n    border-radius: 0;\n    box-shadow: none;\n  }\n  .auth-panel {\n    align-items: center;\n    padding: 28px 24px 44px;\n    border-radius: 0 0 50% 50%/0 0 36px 36px;\n  }\n  .panel-inner {\n    position: relative;\n    top: auto;\n  }\n  .panel-shape--a {\n    width: 200px;\n    height: 200px;\n    top: -90px;\n    left: -70px;\n  }\n  .panel-shape--b {\n    display: none;\n  }\n  .brand {\n    flex-direction: row;\n    gap: 10px;\n    margin-bottom: 14px;\n  }\n  .brand-logo {\n    width: 42px;\n    height: 42px;\n  }\n  .brand-logo img {\n    width: 28px;\n    height: 28px;\n  }\n  .brand-name {\n    font-size: 15px;\n  }\n  .panel-title {\n    font-size: 22px;\n    margin: 0 0 6px;\n  }\n  .panel-text {\n    font-size: 13.5px;\n  }\n  .panel-cta {\n    display: none;\n  }\n  .auth-content {\n    padding: 28px 20px calc(32px + var(--bottom-safe-area, 0px));\n  }\n}\n@media (max-width: 359px) {\n  .auth-content {\n    padding-left: 14px;\n    padding-right: 14px;\n  }\n}\n/*# sourceMappingURL=auth-shell.component.css.map */\n'] }]
  }], null, { panelTitle: [{ type: Input, args: [{ isSignal: true, alias: "panelTitle", required: true }] }], panelText: [{ type: Input, args: [{ isSignal: true, alias: "panelText", required: true }] }], ctaQuestion: [{ type: Input, args: [{ isSignal: true, alias: "ctaQuestion", required: false }] }], ctaLabel: [{ type: Input, args: [{ isSignal: true, alias: "ctaLabel", required: false }] }], ctaLink: [{ type: Input, args: [{ isSignal: true, alias: "ctaLink", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuthShellComponent, { className: "AuthShellComponent", filePath: "src/app/features/auth/components/auth-shell/auth-shell.component.ts", lineNumber: 18 });
})();

export {
  AuthShellComponent
};
//# debugId=25b3dcac-5497-50b7-9fd4-248a241c5d7f
//# sourceMappingURL=chunk-UXTAAH62.js.map
