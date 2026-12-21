import {
  AuthService
} from "./chunk-WCEDHS25.js";
import {
  MatCard,
  MatCardModule
} from "./chunk-QSH62S3M.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-2V4D5XJH.js";
import {
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatLabel,
  MatPrefix
} from "./chunk-W4ZTFQBR.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-5WXYXENV.js";
import "./chunk-LZKIVSNC.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
  ɵNgNoValidate
} from "./chunk-7NHOTCMK.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
import "./chunk-JSDHMHAJ.js";
import "./chunk-VD5ELKUQ.js";
import "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-ZYXMN233.js";
import {
  CommonModule,
  NgIf
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/features/auth/pages/forgot-password/forgot-password.component.ts
function ForgotPasswordComponent_mat_error_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.getEmailError(), " ");
  }
}
function ForgotPasswordComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 16);
  }
}
function ForgotPasswordComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Envoyer le code");
    \u0275\u0275elementEnd();
  }
}
var ForgotPasswordComponent = class _ForgotPasswordComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.router = inject(Router);
    this.authService = inject(AuthService);
    this.snackBar = inject(MatSnackBar);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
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
    this.form = this.fb.group({
      email: ["", [Validators.required, Validators.email]]
    });
  }
  get emailControl() {
    return this.form.get("email");
  }
  getEmailError() {
    if (this.emailControl.hasError("required")) {
      return "Email requis";
    }
    if (this.emailControl.hasError("email")) {
      return "Email invalide";
    }
    return "";
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const email = this.emailControl.value.trim();
    if (!email)
      return;
    this.loading.set(true);
    this.submitted.set(true);
    this.authService.forgotPassword(email).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.snackBar.open(res.message || "Code envoy\xE9 avec succ\xE8s", "", {
            duration: 3e3,
            panelClass: ["snack-success"]
          });
          this.router.navigate(["/auth/verify-otp"], { queryParams: { email } });
        } else {
          this.snackBar.open(res.message || "Erreur lors de l'envoi", "", {
            duration: 3e3,
            panelClass: ["snack-error"]
          });
        }
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open("Erreur serveur. R\xE9essayez.", "", {
          duration: 3e3,
          panelClass: ["snack-error"]
        });
      }
    });
  }
  goBack() {
    this.router.navigate(["/login"]);
  }
  static {
    this.\u0275fac = function ForgotPasswordComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ForgotPasswordComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ForgotPasswordComponent, selectors: [["app-forgot-password"]], decls: 29, vars: 4, consts: [[1, "auth-container"], [1, "auth-card-wrapper"], [1, "auth-card"], [1, "logo-section"], [1, "logo-circle"], [1, "logo-icon"], [1, "header-section"], [1, "title"], [1, "subtitle"], [1, "auth-form", 3, "ngSubmit", "formGroup"], [1, "form-field"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "email", "type", "email", "placeholder", "votre@email.com", "autocomplete", "email", "required", ""], ["matPrefix", "", 1, "input-icon"], [4, "ngIf"], ["mat-flat-button", "", "type", "submit", "color", "primary", 1, "submit-btn", 3, "disabled"], ["diameter", "20", 1, "spinner"], [1, "back-link"], ["routerLink", "/login", 1, "link"], [1, "back-icon"]], template: function ForgotPasswordComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-card", 2)(3, "div", 3)(4, "div", 4)(5, "mat-icon", 5);
        \u0275\u0275text(6, "lock_open");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(7, "div", 6)(8, "h1", 7);
        \u0275\u0275text(9, "Mot de passe oubli\xE9 ?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 8);
        \u0275\u0275text(11, " Entrez votre adresse email et nous vous enverrons un code pour r\xE9initialiser votre mot de passe. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "form", 9);
        \u0275\u0275listener("ngSubmit", function ForgotPasswordComponent_Template_form_ngSubmit_12_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(13, "div", 10)(14, "mat-form-field", 11)(15, "mat-label");
        \u0275\u0275text(16, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "input", 12);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "mat-icon", 13);
        \u0275\u0275text(19, "email");
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, ForgotPasswordComponent_mat_error_20_Template, 2, 1, "mat-error", 14);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "button", 15);
        \u0275\u0275conditionalCreate(22, ForgotPasswordComponent_Conditional_22_Template, 1, 0, "mat-spinner", 16)(23, ForgotPasswordComponent_Conditional_23_Template, 2, 0, "span");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 17)(25, "a", 18)(26, "mat-icon", 19);
        \u0275\u0275text(27, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275text(28, " Retour \xE0 la connexion ");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(12);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.emailControl.touched && ctx.emailControl.invalid);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading() || ctx.form.invalid);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 22 : 23);
      }
    }, dependencies: [
      CommonModule,
      NgIf,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      RouterModule,
      RouterLink,
      MatCardModule,
      MatCard,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatError,
      MatPrefix,
      MatInputModule,
      MatInput,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ['@charset "UTF-8";\n\n\n@media (prefers-color-scheme: dark) {\n  [_ngcontent-%COMP%]:root {\n    --%NS%text-primary: #f9fafb;\n    --%NS%text-secondary: #d1d5db;\n    --%NS%text-muted: #9ca3af;\n    --%NS%bg-color: #111827;\n    --%NS%card-bg: #1f2937;\n    --%NS%border-color: #374151;\n  }\n}\n.auth-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container[_ngcontent-%COMP%] {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper[_ngcontent-%COMP%] {\n    max-width: 440px;\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 32px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n}\n@media (min-width: 768px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: 40px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.logo-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .logo-section[_ngcontent-%COMP%] {\n    margin-bottom: 32px;\n  }\n}\n.logo-circle[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #008060 0%,\n      #004C3F 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(232, 82, 26, 0.25);\n}\n@media (min-width: 768px) {\n  .logo-circle[_ngcontent-%COMP%] {\n    width: 72px;\n    height: 72px;\n    border-radius: 24px;\n  }\n}\n.logo-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: white;\n}\n@media (min-width: 768px) {\n  .logo-icon[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n}\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n}\n@media (min-width: 768px) {\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 40px;\n  }\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--%NS%text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 28px;\n    margin-bottom: 14px;\n  }\n}\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n.auth-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .auth-form[_ngcontent-%COMP%] {\n    gap: 24px;\n    margin-bottom: 32px;\n  }\n}\n.form-field[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.form-field[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #9ca3af);\n  font-size: 20px;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-text-field-wrapper {\n  padding: 0 !important;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-outline {\n  transition: all 0.2s ease;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-flex {\n  padding: 16px 14px !important;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-infix {\n  min-height: 24px;\n  padding: 0 !important;\n  font-size: 15px;\n}\n@media (min-width: 768px) {\n  .form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-infix {\n    font-size: 16px;\n  }\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-label {\n  font-size: 15px;\n  top: 20px;\n}\n@media (min-width: 768px) {\n  .form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-label {\n    font-size: 16px;\n  }\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-mdc-form-field-focused .mat-mdc-form-field-outline {\n  border-color: #008060 !important;\n  border-width: 2px;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-error {\n  font-size: 12px;\n  margin-top: 4px;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n}\n@media (min-width: 768px) {\n  .submit-btn[_ngcontent-%COMP%] {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n  }\n}\n.submit-btn[_ngcontent-%COMP%]:not([disabled]) {\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n.submit-btn[_ngcontent-%COMP%]:not([disabled]):hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.submit-btn[_ngcontent-%COMP%]:not([disabled]):active {\n  transform: translateY(0);\n}\n.submit-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.submit-btn[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n.back-link[_ngcontent-%COMP%] {\n  text-align: center;\n  padding-top: 16px;\n  border-top: 1px solid var(--%NS%border-color, #e5e7eb);\n}\n@media (min-width: 768px) {\n  .back-link[_ngcontent-%COMP%] {\n    padding-top: 20px;\n  }\n}\n.link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--%NS%text-secondary, #6b7280);\n  text-decoration: none;\n  font-size: 14px;\n  font-weight: 500;\n  transition: color 0.2s ease;\n}\n@media (min-width: 768px) {\n  .link[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n.link[_ngcontent-%COMP%]:hover {\n  color: #008060;\n}\n.back-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n  .snack-success {\n  background: #22c55e !important;\n  color: white !important;\n  border-radius: 12px;\n}\n  .snack-error {\n  background: #ef4444 !important;\n  color: white !important;\n  border-radius: 12px;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=forgot-password.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForgotPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-forgot-password", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      RouterModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatSnackBarModule,
      MatProgressSpinnerModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: '<div class="auth-container">\n  <div class="auth-card-wrapper">\n    <mat-card class="auth-card">\n      <!-- Logo -->\n      <div class="logo-section">\n        <div class="logo-circle">\n          <mat-icon class="logo-icon">lock_open</mat-icon>\n        </div>\n      </div>\n\n      <!-- Header -->\n      <div class="header-section">\n        <h1 class="title">Mot de passe oubli\xE9 ?</h1>\n        <p class="subtitle">\n          Entrez votre adresse email et nous vous enverrons un code pour r\xE9initialiser votre mot de passe.\n        </p>\n      </div>\n\n      <!-- Form -->\n      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">\n        <!-- Email Input -->\n        <div class="form-field">\n          <mat-form-field appearance="outline" class="full-width">\n            <mat-label>Email</mat-label>\n            <input\n              matInput\n              formControlName="email"\n              type="email"\n              placeholder="votre@email.com"\n              autocomplete="email"\n              required\n            />\n            <mat-icon matPrefix class="input-icon">email</mat-icon>\n            <mat-error *ngIf="emailControl.touched && emailControl.invalid">\n              {{ getEmailError() }}\n            </mat-error>\n          </mat-form-field>\n        </div>\n\n        <!-- Submit Button -->\n        <button\n          mat-flat-button\n          type="submit"\n          class="submit-btn"\n          [disabled]="loading() || form.invalid"\n          color="primary"\n        >\n          @if (loading()) {\n            <mat-spinner diameter="20" class="spinner"></mat-spinner>\n          } @else {\n            <span>Envoyer le code</span>\n          }\n        </button>\n      </form>\n\n      <!-- Back to Login -->\n      <div class="back-link">\n        <a routerLink="/login" class="link">\n          <mat-icon class="back-icon">arrow_back</mat-icon>\n          Retour \xE0 la connexion\n        </a>\n      </div>\n    </mat-card>\n  </div>\n</div>\n', styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/pages/forgot-password/forgot-password.component.scss */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --text-primary: #f9fafb;\n    --text-secondary: #d1d5db;\n    --text-muted: #9ca3af;\n    --bg-color: #111827;\n    --card-bg: #1f2937;\n    --border-color: #374151;\n  }\n}\n.auth-container {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper {\n    max-width: 440px;\n  }\n}\n.auth-card {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 32px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n}\n@media (min-width: 768px) {\n  .auth-card {\n    padding: 40px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.logo-section {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .logo-section {\n    margin-bottom: 32px;\n  }\n}\n.logo-circle {\n  width: 64px;\n  height: 64px;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #008060 0%,\n      #004C3F 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(232, 82, 26, 0.25);\n}\n@media (min-width: 768px) {\n  .logo-circle {\n    width: 72px;\n    height: 72px;\n    border-radius: 24px;\n  }\n}\n.logo-icon {\n  font-size: 32px;\n  color: white;\n}\n@media (min-width: 768px) {\n  .logo-icon {\n    font-size: 36px;\n  }\n}\n.header-section {\n  text-align: center;\n  margin-bottom: 32px;\n}\n@media (min-width: 768px) {\n  .header-section {\n    margin-bottom: 40px;\n  }\n}\n.title {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title {\n    font-size: 28px;\n    margin-bottom: 14px;\n  }\n}\n.subtitle {\n  font-size: 14px;\n  color: var(--text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle {\n    font-size: 15px;\n  }\n}\n.auth-form {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .auth-form {\n    gap: 24px;\n    margin-bottom: 32px;\n  }\n}\n.form-field .full-width {\n  width: 100%;\n}\n.form-field .input-icon {\n  color: var(--text-muted, #9ca3af);\n  font-size: 20px;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-text-field-wrapper {\n  padding: 0 !important;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-outline {\n  transition: all 0.2s ease;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-flex {\n  padding: 16px 14px !important;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-infix {\n  min-height: 24px;\n  padding: 0 !important;\n  font-size: 15px;\n}\n@media (min-width: 768px) {\n  .form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-infix {\n    font-size: 16px;\n  }\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-label {\n  font-size: 15px;\n  top: 20px;\n}\n@media (min-width: 768px) {\n  .form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-label {\n    font-size: 16px;\n  }\n}\n.form-field ::ng-deep .mat-mdc-form-field.mat-mdc-form-field-focused .mat-mdc-form-field-outline {\n  border-color: #008060 !important;\n  border-width: 2px;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-error {\n  font-size: 12px;\n  margin-top: 4px;\n}\n.submit-btn {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n}\n@media (min-width: 768px) {\n  .submit-btn {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n  }\n}\n.submit-btn:not([disabled]) {\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n.submit-btn:not([disabled]):hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.submit-btn:not([disabled]):active {\n  transform: translateY(0);\n}\n.submit-btn:disabled {\n  opacity: 0.6;\n}\n.submit-btn .spinner {\n  margin-right: 8px;\n}\n.back-link {\n  text-align: center;\n  padding-top: 16px;\n  border-top: 1px solid var(--border-color, #e5e7eb);\n}\n@media (min-width: 768px) {\n  .back-link {\n    padding-top: 20px;\n  }\n}\n.link {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-secondary, #6b7280);\n  text-decoration: none;\n  font-size: 14px;\n  font-weight: 500;\n  transition: color 0.2s ease;\n}\n@media (min-width: 768px) {\n  .link {\n    font-size: 15px;\n  }\n}\n.link:hover {\n  color: #008060;\n}\n.back-icon {\n  font-size: 18px;\n}\n::ng-deep .snack-success {\n  background: #22c55e !important;\n  color: white !important;\n  border-radius: 12px;\n}\n::ng-deep .snack-error {\n  background: #ef4444 !important;\n  color: white !important;\n  border-radius: 12px;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card {\n  animation: fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=forgot-password.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ForgotPasswordComponent, { className: "ForgotPasswordComponent", filePath: "src/app/features/auth/pages/forgot-password/forgot-password.component.ts", lineNumber: 34 });
})();
export {
  ForgotPasswordComponent
};
//# debugId=2a6ef649-f48c-537a-b2bf-fe103f3e7dbe
//# sourceMappingURL=chunk-JXEGRT7V.js.map
