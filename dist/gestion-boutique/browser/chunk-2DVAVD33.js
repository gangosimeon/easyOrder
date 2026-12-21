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
  MatPrefix,
  MatSuffix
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
  MatButtonModule,
  MatIconButton
} from "./chunk-2P43YVJ5.js";
import "./chunk-JSDHMHAJ.js";
import "./chunk-VD5ELKUQ.js";
import "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router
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

// src/app/features/auth/pages/reset-password/reset-password.component.ts
function ResetPasswordComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " visibility_off ");
  }
}
function ResetPasswordComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " visibility ");
  }
}
function ResetPasswordComponent_mat_error_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.getNewPasswordError(), " ");
  }
}
function ResetPasswordComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " visibility_off ");
  }
}
function ResetPasswordComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " visibility ");
  }
}
function ResetPasswordComponent_mat_error_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.getConfirmPasswordError(), " ");
  }
}
function ResetPasswordComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 19);
  }
}
function ResetPasswordComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "R\xE9initialiser");
    \u0275\u0275elementEnd();
  }
}
var ResetPasswordComponent = class _ResetPasswordComponent {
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
    this.hidePassword = signal(
      true,
      ...ngDevMode ? [{ debugName: "hidePassword" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hideConfirm = signal(
      true,
      ...ngDevMode ? [{ debugName: "hideConfirm" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = this.fb.group({
      newPassword: ["", Validators.required],
      confirmPassword: ["", Validators.required]
    }, { validators: this.passwordMatchValidator });
  }
  get newPasswordControl() {
    return this.form.get("newPassword");
  }
  get confirmPasswordControl() {
    return this.form.get("confirmPassword");
  }
  passwordMatchValidator(g) {
    return g.get("newPassword")?.value === g.get("confirmPassword")?.value ? null : { mismatch: true };
  }
  getNewPasswordError() {
    if (this.newPasswordControl.hasError("required"))
      return "Mot de passe requis";
    return "";
  }
  getConfirmPasswordError() {
    if (this.confirmPasswordControl.hasError("required"))
      return "Confirmation requise";
    if (this.form.hasError("mismatch"))
      return "Les mots de passe ne correspondent pas";
    return "";
  }
  togglePasswordVisibility() {
    this.hidePassword.update((v) => !v);
  }
  toggleConfirmVisibility() {
    this.hideConfirm.update((v) => !v);
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const token = this.authService.getStoredToken();
    if (!token) {
      this.snackBar.open("Session expir\xE9e. Recommencez.", "", {
        duration: 3e3,
        panelClass: ["snack-error"]
      });
      this.router.navigate(["/auth/forgot-password"]);
      return;
    }
    this.loading.set(true);
    const newPassword = this.newPasswordControl.value;
    this.authService.resetPassword(token, newPassword).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.router.navigate(["/auth/success"]);
        } else {
          this.snackBar.open(res.message || "Erreur lors de la r\xE9initialisation", "", {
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
  static {
    this.\u0275fac = function ResetPasswordComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ResetPasswordComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ResetPasswordComponent, selectors: [["app-reset-password"]], decls: 41, vars: 9, consts: [[1, "auth-container"], [1, "auth-card-wrapper"], [1, "auth-card"], ["mat-icon-button", "", 1, "back-btn", 3, "click"], [1, "logo-section"], [1, "logo-circle"], [1, "logo-icon"], [1, "header-section"], [1, "title"], [1, "subtitle"], [1, "auth-form", 3, "ngSubmit", "formGroup"], [1, "form-field"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "newPassword", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "required", "", 3, "type"], ["matPrefix", "", 1, "input-icon"], ["matSuffix", "", 1, "visibility-icon", 3, "click"], [4, "ngIf"], ["matInput", "", "formControlName", "confirmPassword", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "required", "", 3, "type"], ["mat-flat-button", "", "type", "submit", "color", "primary", 1, "submit-btn", 3, "disabled"], ["diameter", "20", 1, "spinner"]], template: function ResetPasswordComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "mat-card", 2)(3, "button", 3);
        \u0275\u0275listener("click", function ResetPasswordComponent_Template_button_click_3_listener() {
          return ctx.router.navigate(["/auth/verify-otp"]);
        });
        \u0275\u0275elementStart(4, "mat-icon");
        \u0275\u0275text(5, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "mat-icon", 6);
        \u0275\u0275text(9, "lock_reset");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 7)(11, "h1", 8);
        \u0275\u0275text(12, "Nouveau mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "p", 9);
        \u0275\u0275text(14, "Entrez votre nouveau mot de passe.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "form", 10);
        \u0275\u0275listener("ngSubmit", function ResetPasswordComponent_Template_form_ngSubmit_15_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(16, "div", 11)(17, "mat-form-field", 12)(18, "mat-label");
        \u0275\u0275text(19, "Nouveau mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "input", 13);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "mat-icon", 14);
        \u0275\u0275text(22, "vpn_key");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "mat-icon", 15);
        \u0275\u0275listener("click", function ResetPasswordComponent_Template_mat_icon_click_23_listener() {
          return ctx.togglePasswordVisibility();
        });
        \u0275\u0275conditionalCreate(24, ResetPasswordComponent_Conditional_24_Template, 1, 0)(25, ResetPasswordComponent_Conditional_25_Template, 1, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(26, ResetPasswordComponent_mat_error_26_Template, 2, 1, "mat-error", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "div", 11)(28, "mat-form-field", 12)(29, "mat-label");
        \u0275\u0275text(30, "Confirmer le mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "input", 17);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "mat-icon", 14);
        \u0275\u0275text(33, "vpn_key");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "mat-icon", 15);
        \u0275\u0275listener("click", function ResetPasswordComponent_Template_mat_icon_click_34_listener() {
          return ctx.toggleConfirmVisibility();
        });
        \u0275\u0275conditionalCreate(35, ResetPasswordComponent_Conditional_35_Template, 1, 0)(36, ResetPasswordComponent_Conditional_36_Template, 1, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275template(37, ResetPasswordComponent_mat_error_37_Template, 2, 1, "mat-error", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "button", 18);
        \u0275\u0275conditionalCreate(39, ResetPasswordComponent_Conditional_39_Template, 1, 0, "mat-spinner", 19)(40, ResetPasswordComponent_Conditional_40_Template, 2, 0, "span");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(15);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("type", ctx.hidePassword() ? "password" : "text");
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.hidePassword() ? 24 : 25);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.newPasswordControl.touched && ctx.newPasswordControl.invalid);
        \u0275\u0275advance(5);
        \u0275\u0275property("type", ctx.hideConfirm() ? "password" : "text");
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.hideConfirm() ? 35 : 36);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.confirmPasswordControl.touched && (ctx.confirmPasswordControl.invalid || ctx.form.hasError("mismatch")));
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.loading() || ctx.form.invalid);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 39 : 40);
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
      MatCardModule,
      MatCard,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatError,
      MatPrefix,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ['@charset "UTF-8";\n\n\n@media (prefers-color-scheme: dark) {\n  [_ngcontent-%COMP%]:root {\n    --%NS%text-primary: #f9fafb;\n    --%NS%text-secondary: #d1d5db;\n    --%NS%text-muted: #9ca3af;\n    --%NS%bg-color: #111827;\n    --%NS%card-bg: #1f2937;\n    --%NS%border-color: #374151;\n  }\n}\n.auth-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container[_ngcontent-%COMP%] {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper[_ngcontent-%COMP%] {\n    max-width: 440px;\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 32px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n  position: relative;\n}\n@media (min-width: 768px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: 40px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.back-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  color: var(--%NS%text-secondary, #6b7280);\n  transition: color 0.2s ease;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  color: #008060;\n}\n.logo-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n  margin-top: 16px;\n}\n@media (min-width: 768px) {\n  .logo-section[_ngcontent-%COMP%] {\n    margin-bottom: 32px;\n    margin-top: 20px;\n  }\n}\n.logo-circle[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #008060 0%,\n      #004C3F 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(232, 82, 26, 0.25);\n}\n@media (min-width: 768px) {\n  .logo-circle[_ngcontent-%COMP%] {\n    width: 72px;\n    height: 72px;\n    border-radius: 24px;\n  }\n}\n.logo-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: white;\n}\n@media (min-width: 768px) {\n  .logo-icon[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n}\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 28px;\n}\n@media (min-width: 768px) {\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 36px;\n  }\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--%NS%text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n.auth-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 8px;\n}\n@media (min-width: 768px) {\n  .auth-form[_ngcontent-%COMP%] {\n    gap: 20px;\n  }\n}\n.form-field[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.form-field[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #9ca3af);\n  font-size: 20px;\n}\n.form-field[_ngcontent-%COMP%]   .visibility-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted, #9ca3af);\n  cursor: pointer;\n  transition: color 0.2s ease;\n}\n.form-field[_ngcontent-%COMP%]   .visibility-icon[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%text-secondary, #6b7280);\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-text-field-wrapper {\n  padding: 0 !important;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-flex {\n  padding: 16px 14px !important;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-infix {\n  min-height: 24px;\n  padding: 0 !important;\n  font-size: 15px;\n}\n@media (min-width: 768px) {\n  .form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-infix {\n    font-size: 16px;\n  }\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-label {\n  font-size: 15px;\n  top: 20px;\n}\n@media (min-width: 768px) {\n  .form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-label {\n    font-size: 16px;\n  }\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field.mat-mdc-form-field-focused .mat-mdc-form-field-outline {\n  border-color: #008060 !important;\n  border-width: 2px;\n}\n.form-field[_ngcontent-%COMP%]     .mat-mdc-form-field .mat-mdc-form-field-error {\n  font-size: 12px;\n  margin-top: 4px;\n}\n.strength-section[_ngcontent-%COMP%] {\n  padding: 0 4px 8px;\n}\n.strength-section[_ngcontent-%COMP%]   .strength-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n.strength-section[_ngcontent-%COMP%]   .strength-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--%NS%text-secondary, #6b7280);\n}\n@media (min-width: 768px) {\n  .strength-section[_ngcontent-%COMP%]   .strength-label[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n}\n.strength-section[_ngcontent-%COMP%]   .strength-value[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n}\n@media (min-width: 768px) {\n  .strength-section[_ngcontent-%COMP%]   .strength-value[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n}\n.strength-section[_ngcontent-%COMP%]   .strength-bar[_ngcontent-%COMP%] {\n  height: 6px;\n  border-radius: 3px;\n  overflow: hidden;\n}\n.strength-section[_ngcontent-%COMP%]   .strength-bar[_ngcontent-%COMP%]     .mat-progress-bar-fill::after {\n  border-radius: 3px;\n}\n.requirements[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.02);\n  border-radius: 12px;\n  padding: 16px;\n  margin-bottom: 8px;\n}\n@media (prefers-color-scheme: dark) {\n  .requirements[_ngcontent-%COMP%] {\n    background: rgba(255, 255, 255, 0.03);\n  }\n}\n.requirements[_ngcontent-%COMP%]   .requirements-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--%NS%text-primary, #111827);\n  margin: 0 0 10px;\n}\n@media (min-width: 768px) {\n  .requirements[_ngcontent-%COMP%]   .requirements-title[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n}\n.requirement-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--%NS%text-secondary, #6b7280);\n  margin-bottom: 6px;\n}\n@media (min-width: 768px) {\n  .requirement-item[_ngcontent-%COMP%] {\n    font-size: 13px;\n    margin-bottom: 8px;\n  }\n}\n.requirement-item[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.requirement-item.valid[_ngcontent-%COMP%] {\n  color: #22c55e;\n}\n.requirement-item[_ngcontent-%COMP%]   .req-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n  margin-top: 8px;\n}\n@media (min-width: 768px) {\n  .submit-btn[_ngcontent-%COMP%] {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n  }\n}\n.submit-btn[_ngcontent-%COMP%]:not([disabled]) {\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n.submit-btn[_ngcontent-%COMP%]:not([disabled]):hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.submit-btn[_ngcontent-%COMP%]:not([disabled]):active {\n  transform: translateY(0);\n}\n.submit-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.submit-btn[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n  .snack-success {\n  background: #22c55e !important;\n  color: white !important;\n  border-radius: 12px;\n}\n  .snack-error {\n  background: #ef4444 !important;\n  color: white !important;\n  border-radius: 12px;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=reset-password.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ResetPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-reset-password", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatSnackBarModule,
      MatProgressSpinnerModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="auth-container">
  <div class="auth-card-wrapper">
    <mat-card class="auth-card">
      <!-- Back Button -->
      <button class="back-btn" (click)="router.navigate(['/auth/verify-otp'])" mat-icon-button>
        <mat-icon>arrow_back</mat-icon>
      </button>

      <!-- Logo -->
      <div class="logo-section">
        <div class="logo-circle">
          <mat-icon class="logo-icon">lock_reset</mat-icon>
        </div>
      </div>

      <!-- Header -->
      <div class="header-section">
        <h1 class="title">Nouveau mot de passe</h1>
        <p class="subtitle">Entrez votre nouveau mot de passe.</p>
      </div>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
        <div class="form-field">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Nouveau mot de passe</mat-label>
            <input
              matInput
              formControlName="newPassword"
              [type]="hidePassword() ? 'password' : 'text'"
              placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
              required
            />
            <mat-icon matPrefix class="input-icon">vpn_key</mat-icon>
            <mat-icon matSuffix class="visibility-icon" (click)="togglePasswordVisibility()">
              @if (hidePassword()) { visibility_off } @else { visibility }
            </mat-icon>
            <mat-error *ngIf="newPasswordControl.touched && newPasswordControl.invalid">
              {{ getNewPasswordError() }}
            </mat-error>
          </mat-form-field>
        </div>

        <!-- Confirm Password -->
        <div class="form-field">
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Confirmer le mot de passe</mat-label>
            <input
              matInput
              formControlName="confirmPassword"
              [type]="hideConfirm() ? 'password' : 'text'"
              placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
              required
            />
            <mat-icon matPrefix class="input-icon">vpn_key</mat-icon>
            <mat-icon matSuffix class="visibility-icon" (click)="toggleConfirmVisibility()">
              @if (hideConfirm()) { visibility_off } @else { visibility }
            </mat-icon>
            <mat-error *ngIf="confirmPasswordControl.touched && (confirmPasswordControl.invalid || form.hasError('mismatch'))">
              {{ getConfirmPasswordError() }}
            </mat-error>
          </mat-form-field>
        </div>

        <!-- Submit Button -->
        <button
          mat-flat-button
          type="submit"
          class="submit-btn"
          [disabled]="loading() || form.invalid"
          color="primary"
        >
          @if (loading()) {
            <mat-spinner diameter="20" class="spinner"></mat-spinner>
          } @else {
            <span>R\xE9initialiser</span>
          }
        </button>
      </form>
    </mat-card>
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/pages/reset-password/reset-password.component.scss */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --text-primary: #f9fafb;\n    --text-secondary: #d1d5db;\n    --text-muted: #9ca3af;\n    --bg-color: #111827;\n    --card-bg: #1f2937;\n    --border-color: #374151;\n  }\n}\n.auth-container {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper {\n    max-width: 440px;\n  }\n}\n.auth-card {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 32px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n  position: relative;\n}\n@media (min-width: 768px) {\n  .auth-card {\n    padding: 40px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.back-btn {\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  color: var(--text-secondary, #6b7280);\n  transition: color 0.2s ease;\n}\n.back-btn:hover {\n  color: #008060;\n}\n.logo-section {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n  margin-top: 16px;\n}\n@media (min-width: 768px) {\n  .logo-section {\n    margin-bottom: 32px;\n    margin-top: 20px;\n  }\n}\n.logo-circle {\n  width: 64px;\n  height: 64px;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #008060 0%,\n      #004C3F 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(232, 82, 26, 0.25);\n}\n@media (min-width: 768px) {\n  .logo-circle {\n    width: 72px;\n    height: 72px;\n    border-radius: 24px;\n  }\n}\n.logo-icon {\n  font-size: 32px;\n  color: white;\n}\n@media (min-width: 768px) {\n  .logo-icon {\n    font-size: 36px;\n  }\n}\n.header-section {\n  text-align: center;\n  margin-bottom: 28px;\n}\n@media (min-width: 768px) {\n  .header-section {\n    margin-bottom: 36px;\n  }\n}\n.title {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title {\n    font-size: 28px;\n  }\n}\n.subtitle {\n  font-size: 14px;\n  color: var(--text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle {\n    font-size: 15px;\n  }\n}\n.auth-form {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 8px;\n}\n@media (min-width: 768px) {\n  .auth-form {\n    gap: 20px;\n  }\n}\n.form-field .full-width {\n  width: 100%;\n}\n.form-field .input-icon {\n  color: var(--text-muted, #9ca3af);\n  font-size: 20px;\n}\n.form-field .visibility-icon {\n  color: var(--text-muted, #9ca3af);\n  cursor: pointer;\n  transition: color 0.2s ease;\n}\n.form-field .visibility-icon:hover {\n  color: var(--text-secondary, #6b7280);\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-text-field-wrapper {\n  padding: 0 !important;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-flex {\n  padding: 16px 14px !important;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-infix {\n  min-height: 24px;\n  padding: 0 !important;\n  font-size: 15px;\n}\n@media (min-width: 768px) {\n  .form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-infix {\n    font-size: 16px;\n  }\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-label {\n  font-size: 15px;\n  top: 20px;\n}\n@media (min-width: 768px) {\n  .form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-label {\n    font-size: 16px;\n  }\n}\n.form-field ::ng-deep .mat-mdc-form-field.mat-mdc-form-field-focused .mat-mdc-form-field-outline {\n  border-color: #008060 !important;\n  border-width: 2px;\n}\n.form-field ::ng-deep .mat-mdc-form-field .mat-mdc-form-field-error {\n  font-size: 12px;\n  margin-top: 4px;\n}\n.strength-section {\n  padding: 0 4px 8px;\n}\n.strength-section .strength-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 6px;\n}\n.strength-section .strength-label {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--text-secondary, #6b7280);\n}\n@media (min-width: 768px) {\n  .strength-section .strength-label {\n    font-size: 13px;\n  }\n}\n.strength-section .strength-value {\n  font-size: 12px;\n  font-weight: 700;\n}\n@media (min-width: 768px) {\n  .strength-section .strength-value {\n    font-size: 13px;\n  }\n}\n.strength-section .strength-bar {\n  height: 6px;\n  border-radius: 3px;\n  overflow: hidden;\n}\n.strength-section .strength-bar ::ng-deep .mat-progress-bar-fill::after {\n  border-radius: 3px;\n}\n.requirements {\n  background: rgba(0, 0, 0, 0.02);\n  border-radius: 12px;\n  padding: 16px;\n  margin-bottom: 8px;\n}\n@media (prefers-color-scheme: dark) {\n  .requirements {\n    background: rgba(255, 255, 255, 0.03);\n  }\n}\n.requirements .requirements-title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text-primary, #111827);\n  margin: 0 0 10px;\n}\n@media (min-width: 768px) {\n  .requirements .requirements-title {\n    font-size: 14px;\n  }\n}\n.requirement-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--text-secondary, #6b7280);\n  margin-bottom: 6px;\n}\n@media (min-width: 768px) {\n  .requirement-item {\n    font-size: 13px;\n    margin-bottom: 8px;\n  }\n}\n.requirement-item:last-child {\n  margin-bottom: 0;\n}\n.requirement-item.valid {\n  color: #22c55e;\n}\n.requirement-item .req-icon {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.submit-btn {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n  margin-top: 8px;\n}\n@media (min-width: 768px) {\n  .submit-btn {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n  }\n}\n.submit-btn:not([disabled]) {\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n.submit-btn:not([disabled]):hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.submit-btn:not([disabled]):active {\n  transform: translateY(0);\n}\n.submit-btn:disabled {\n  opacity: 0.6;\n}\n.submit-btn .spinner {\n  margin-right: 8px;\n}\n::ng-deep .snack-success {\n  background: #22c55e !important;\n  color: white !important;\n  border-radius: 12px;\n}\n::ng-deep .snack-error {\n  background: #ef4444 !important;\n  color: white !important;\n  border-radius: 12px;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card {\n  animation: fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=reset-password.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ResetPasswordComponent, { className: "ResetPasswordComponent", filePath: "src/app/features/auth/pages/reset-password/reset-password.component.ts", lineNumber: 32 });
})();
export {
  ResetPasswordComponent
};
//# debugId=0b172343-deff-507d-bfd9-f04c1a389941
//# sourceMappingURL=chunk-2DVAVD33.js.map
