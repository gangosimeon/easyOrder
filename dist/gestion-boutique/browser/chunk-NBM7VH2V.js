import {
  MatCard,
  MatCardModule
} from "./chunk-QSH62S3M.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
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
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/features/auth/pages/success/success.component.ts
var SuccessComponent = class _SuccessComponent {
  constructor() {
    this.router = inject(Router);
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.goToLogin();
    }, 3e3);
  }
  goToLogin() {
    this.router.navigate(["/login"]);
  }
  static {
    this.\u0275fac = function SuccessComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SuccessComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SuccessComponent, selectors: [["app-success"]], decls: 15, vars: 0, consts: [[1, "auth-container"], [1, "auth-card-wrapper"], [1, "auth-card"], [1, "success-icon-wrapper"], [1, "success-icon"], [1, "header-section"], [1, "title"], [1, "subtitle"], ["mat-flat-button", "", "color", "primary", 1, "submit-btn", 3, "click"], [1, "redirect-notice"]], template: function SuccessComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-card", 2)(3, "div", 3)(4, "mat-icon", 4);
        \u0275\u0275text(5, "check_circle");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 5)(7, "h1", 6);
        \u0275\u0275text(8, "Mot de passe r\xE9initialis\xE9 !");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 7);
        \u0275\u0275text(10, " Votre mot de passe a \xE9t\xE9 modifi\xE9 avec succ\xE8s. Vous pouvez maintenant vous connecter avec votre nouveau mot de passe. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "button", 8);
        \u0275\u0275listener("click", function SuccessComponent_Template_button_click_11_listener() {
          return ctx.goToLogin();
        });
        \u0275\u0275text(12, " Se connecter ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "p", 9);
        \u0275\u0275text(14, " Redirection automatique dans 3 secondes... ");
        \u0275\u0275elementEnd()()()();
      }
    }, dependencies: [MatCardModule, MatCard, MatButtonModule, MatButton, MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n@media (prefers-color-scheme: dark) {\n  [_ngcontent-%COMP%]:root {\n    --%NS%text-primary: #f9fafb;\n    --%NS%text-secondary: #d1d5db;\n    --%NS%text-muted: #9ca3af;\n    --%NS%bg-color: #111827;\n    --%NS%card-bg: #1f2937;\n  }\n}\n.auth-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container[_ngcontent-%COMP%] {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper[_ngcontent-%COMP%] {\n    max-width: 440px;\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 40px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n  text-align: center;\n}\n@media (min-width: 768px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: 48px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.success-icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n  animation: _ngcontent-%COMP%_scaleIn 0.5s ease-out;\n}\n@media (min-width: 768px) {\n  .success-icon-wrapper[_ngcontent-%COMP%] {\n    margin-bottom: 32px;\n  }\n}\n.success-icon[_ngcontent-%COMP%] {\n  font-size: 80px;\n  color: #22c55e;\n}\n@media (min-width: 768px) {\n  .success-icon[_ngcontent-%COMP%] {\n    font-size: 96px;\n  }\n}\n.header-section[_ngcontent-%COMP%] {\n  margin-bottom: 32px;\n}\n@media (min-width: 768px) {\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 40px;\n  }\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--%NS%text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n.submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n  margin-bottom: 16px;\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n@media (min-width: 768px) {\n  .submit-btn[_ngcontent-%COMP%] {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n    margin-bottom: 20px;\n  }\n}\n.submit-btn[_ngcontent-%COMP%]:hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.submit-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.redirect-notice[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--%NS%text-muted, #9ca3af);\n  margin: 0;\n}\n@media (min-width: 768px) {\n  .redirect-notice[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleIn {\n  0% {\n    transform: scale(0);\n    opacity: 0;\n  }\n  50% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=success.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SuccessComponent, [{
    type: Component,
    args: [{ selector: "app-success", standalone: true, imports: [MatCardModule, MatButtonModule, MatIconModule], changeDetection: ChangeDetectionStrategy.Eager, template: '<div class="auth-container">\n  <div class="auth-card-wrapper">\n    <mat-card class="auth-card">\n      <!-- Success Icon -->\n      <div class="success-icon-wrapper">\n        <mat-icon class="success-icon">check_circle</mat-icon>\n      </div>\n\n      <!-- Header -->\n      <div class="header-section">\n        <h1 class="title">Mot de passe r\xE9initialis\xE9 !</h1>\n        <p class="subtitle">\n          Votre mot de passe a \xE9t\xE9 modifi\xE9 avec succ\xE8s. Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.\n        </p>\n      </div>\n\n      <!-- Button -->\n      <button\n        mat-flat-button\n        class="submit-btn"\n        (click)="goToLogin()"\n        color="primary"\n      >\n        Se connecter\n      </button>\n\n      <!-- Auto-redirect notice -->\n      <p class="redirect-notice">\n        Redirection automatique dans 3 secondes...\n      </p>\n    </mat-card>\n  </div>\n</div>\n', styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/pages/success/success.component.scss */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --text-primary: #f9fafb;\n    --text-secondary: #d1d5db;\n    --text-muted: #9ca3af;\n    --bg-color: #111827;\n    --card-bg: #1f2937;\n  }\n}\n.auth-container {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper {\n    max-width: 440px;\n  }\n}\n.auth-card {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 40px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n  text-align: center;\n}\n@media (min-width: 768px) {\n  .auth-card {\n    padding: 48px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.success-icon-wrapper {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n  animation: scaleIn 0.5s ease-out;\n}\n@media (min-width: 768px) {\n  .success-icon-wrapper {\n    margin-bottom: 32px;\n  }\n}\n.success-icon {\n  font-size: 80px;\n  color: #22c55e;\n}\n@media (min-width: 768px) {\n  .success-icon {\n    font-size: 96px;\n  }\n}\n.header-section {\n  margin-bottom: 32px;\n}\n@media (min-width: 768px) {\n  .header-section {\n    margin-bottom: 40px;\n  }\n}\n.title {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title {\n    font-size: 28px;\n  }\n}\n.subtitle {\n  font-size: 14px;\n  color: var(--text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle {\n    font-size: 15px;\n  }\n}\n.submit-btn {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n  margin-bottom: 16px;\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n@media (min-width: 768px) {\n  .submit-btn {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n    margin-bottom: 20px;\n  }\n}\n.submit-btn:hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.submit-btn:active {\n  transform: translateY(0);\n}\n.redirect-notice {\n  font-size: 12px;\n  color: var(--text-muted, #9ca3af);\n  margin: 0;\n}\n@media (min-width: 768px) {\n  .redirect-notice {\n    font-size: 13px;\n  }\n}\n@keyframes scaleIn {\n  0% {\n    transform: scale(0);\n    opacity: 0;\n  }\n  50% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card {\n  animation: fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=success.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SuccessComponent, { className: "SuccessComponent", filePath: "src/app/features/auth/pages/success/success.component.ts", lineNumber: 15 });
})();
export {
  SuccessComponent
};
//# debugId=4c5ff4c9-d74a-5143-a10a-975340a197cd
//# sourceMappingURL=chunk-NBM7VH2V.js.map
