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
import "./chunk-2P43YVJ5.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import "./chunk-JSDHMHAJ.js";
import {
  environment
} from "./chunk-VD5ELKUQ.js";
import "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router
} from "./chunk-ZYXMN233.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  catchError,
  computed,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/core/services/change-password.service.ts
var ChangePasswordService = class _ChangePasswordService {
  constructor(http) {
    this.http = http;
    this.apiUrl = environment.apiUrl;
  }
  changePassword(data) {
    return this.http.post(`${this.apiUrl}/auth/change-password`, data).pipe(map((res) => res), catchError((err) => {
      const message = err.error?.message || "Erreur lors du changement de mot de passe";
      return of({ success: false, message });
    }));
  }
  static {
    this.\u0275fac = function ChangePasswordService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangePasswordService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ChangePasswordService, factory: _ChangePasswordService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangePasswordService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/features/auth/change-password/change-password.component.ts
function ChangePasswordComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.getCurrentPasswordError());
  }
}
function ChangePasswordComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.getNewPasswordError());
  }
}
function ChangePasswordComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 23);
    \u0275\u0275element(2, "span")(3, "span")(4, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const level_r2 = \u0275\u0275readContextLet(40);
    \u0275\u0275attribute("data-level", level_r2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("on", level_r2 >= 1);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", level_r2 >= 2);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", level_r2 >= 3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.strengthLabel());
  }
}
function ChangePasswordComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.getConfirmPasswordError());
  }
}
function ChangePasswordComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "Les mots de passe ne correspondent pas");
    \u0275\u0275elementEnd();
  }
}
function ChangePasswordComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 25);
    \u0275\u0275text(1, " Modification\u2026 ");
  }
}
function ChangePasswordComponent_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Changer le mot de passe ");
  }
}
var ChangePasswordComponent = class _ChangePasswordComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.router = inject(Router);
    this.changePasswordService = inject(ChangePasswordService);
    this.authService = inject(AuthService);
    this.snackBar = inject(MatSnackBar);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hideCurrent = signal(
      true,
      ...ngDevMode ? [{ debugName: "hideCurrent" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hideNew = signal(
      true,
      ...ngDevMode ? [{ debugName: "hideNew" }] : (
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
      currentPassword: ["", [Validators.required]],
      newPassword: ["", [Validators.required, Validators.minLength(6)]],
      confirmPassword: ["", Validators.required]
    }, { validators: this.passwordMatchValidator });
    this.accent = computed(
      () => this.authService.company()?.coverColor || "var(--primary)",
      ...ngDevMode ? [{ debugName: "accent" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  /** Force indicative du nouveau mot de passe : 0 (vide) à 3 (fort). */
  strength() {
    const v = this.newPasswordControl.value ?? "";
    if (!v)
      return 0;
    let score = 0;
    if (v.length >= 6)
      score++;
    if (v.length >= 10)
      score++;
    if (/[a-zA-Z]/.test(v) && /\d/.test(v))
      score++;
    if (/[^a-zA-Z0-9]/.test(v))
      score++;
    return Math.max(1, Math.min(3, score));
  }
  strengthLabel() {
    return ["", "Faible", "Moyen", "Fort"][this.strength()];
  }
  hasLettersAndDigits() {
    const v = this.newPasswordControl.value ?? "";
    return /[a-zA-Z]/.test(v) && /\d/.test(v);
  }
  /** L'erreur « mismatch » est portée par le groupe : on l'affiche une fois la confirmation saisie. */
  showMismatch() {
    return this.form.hasError("mismatch") && !!this.confirmPasswordControl.value && this.confirmPasswordControl.touched;
  }
  get currentPasswordControl() {
    return this.form.get("currentPassword");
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
  getCurrentPasswordError() {
    if (this.currentPasswordControl.hasError("required")) {
      return "Mot de passe actuel requis";
    }
    return "";
  }
  getNewPasswordError() {
    if (this.newPasswordControl.hasError("required")) {
      return "Nouveau mot de passe requis";
    }
    if (this.newPasswordControl.hasError("minlength")) {
      return "Minimum 6 caract\xE8res";
    }
    return "";
  }
  getConfirmPasswordError() {
    if (this.confirmPasswordControl.hasError("required")) {
      return "Confirmation requise";
    }
    if (this.confirmPasswordControl.hasError("mismatch")) {
      return "Les mots de passe ne correspondent pas";
    }
    return "";
  }
  toggleCurrentVisibility() {
    this.hideCurrent.update((v) => !v);
  }
  toggleNewVisibility() {
    this.hideNew.update((v) => !v);
  }
  toggleConfirmVisibility() {
    this.hideConfirm.update((v) => !v);
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    const { currentPassword, newPassword } = this.form.value;
    this.changePasswordService.changePassword({ currentPassword, newPassword }).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.snackBar.open(res.message || "Mot de passe modifi\xE9 avec succ\xE8s", "", {
            duration: 3e3,
            panelClass: ["snack-success"]
          });
          this.authService.logout();
          this.router.navigate(["/login"]);
        } else {
          this.snackBar.open(res.message || "Erreur lors du changement", "", {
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
    this.router.navigate(["/profile"]);
  }
  static {
    this.\u0275fac = function ChangePasswordComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangePasswordComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChangePasswordComponent, selectors: [["app-change-password"]], decls: 72, vars: 26, consts: [[1, "cp"], ["type", "button", 1, "cp-back", 3, "click"], [1, "cp-head"], [1, "cp-head__ico"], [1, "cp-title"], [1, "cp-sub"], [1, "cp-card"], [1, "cp-form", 3, "ngSubmit", "formGroup"], [1, "cp-label"], ["appearance", "outline"], ["matInput", "", "formControlName", "currentPassword", "autocomplete", "current-password", "required", "", 3, "type"], ["matPrefix", ""], ["type", "button", "matSuffix", "", 1, "cp-eye", 3, "click"], [1, "cp-label", "cp-label--spaced"], ["matInput", "", "formControlName", "newPassword", "autocomplete", "new-password", "required", "", 3, "type"], [1, "cp-strength"], [1, "cp-rules"], ["matInput", "", "formControlName", "confirmPassword", "autocomplete", "new-password", "required", "", 3, "type"], [1, "cp-mismatch"], [1, "cp-note"], [1, "cp-actions"], ["type", "button", 1, "cp-btn", "cp-btn--ghost", 3, "click"], ["type", "submit", 1, "cp-btn", "cp-btn--accent", 3, "disabled"], [1, "cp-strength__bars"], [1, "cp-strength__label"], ["diameter", "18", 1, "cp-spinner"]], template: function ChangePasswordComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function ChangePasswordComponent_Template_button_click_1_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementStart(2, "mat-icon");
        \u0275\u0275text(3, "arrow_back");
        \u0275\u0275elementEnd();
        \u0275\u0275text(4, " Retour au profil ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "header", 2)(6, "div", 3)(7, "mat-icon");
        \u0275\u0275text(8, "key");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div")(10, "h1", 4);
        \u0275\u0275text(11, "Changer le mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "p", 5);
        \u0275\u0275text(13, "Choisissez un mot de passe fort que vous n'utilisez pas ailleurs.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(14, "section", 6)(15, "form", 7);
        \u0275\u0275listener("ngSubmit", function ChangePasswordComponent_Template_form_ngSubmit_15_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(16, "span", 8);
        \u0275\u0275text(17, "V\xE9rification");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "mat-form-field", 9)(19, "mat-label");
        \u0275\u0275text(20, "Mot de passe actuel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "input", 10);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "mat-icon", 11);
        \u0275\u0275text(23, "lock");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "button", 12);
        \u0275\u0275listener("click", function ChangePasswordComponent_Template_button_click_24_listener() {
          return ctx.toggleCurrentVisibility();
        });
        \u0275\u0275elementStart(25, "mat-icon");
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(27, ChangePasswordComponent_Conditional_27_Template, 2, 1, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "span", 13);
        \u0275\u0275text(29, "Nouveau mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "mat-form-field", 9)(31, "mat-label");
        \u0275\u0275text(32, "Nouveau mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "input", 14);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "mat-icon", 11);
        \u0275\u0275text(35, "key");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "button", 12);
        \u0275\u0275listener("click", function ChangePasswordComponent_Template_button_click_36_listener() {
          return ctx.toggleNewVisibility();
        });
        \u0275\u0275elementStart(37, "mat-icon");
        \u0275\u0275text(38);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(39, ChangePasswordComponent_Conditional_39_Template, 2, 1, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275declareLet(40);
        \u0275\u0275conditionalCreate(41, ChangePasswordComponent_Conditional_41_Template, 7, 8, "div", 15);
        \u0275\u0275elementStart(42, "ul", 16)(43, "li")(44, "mat-icon");
        \u0275\u0275text(45);
        \u0275\u0275elementEnd();
        \u0275\u0275text(46, " Au moins 6 caract\xE8res ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "li")(48, "mat-icon");
        \u0275\u0275text(49);
        \u0275\u0275elementEnd();
        \u0275\u0275text(50, " Lettres et chiffres (recommand\xE9) ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "mat-form-field", 9)(52, "mat-label");
        \u0275\u0275text(53, "Confirmer le nouveau mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "input", 17);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "mat-icon", 11);
        \u0275\u0275text(56, "key");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "button", 12);
        \u0275\u0275listener("click", function ChangePasswordComponent_Template_button_click_57_listener() {
          return ctx.toggleConfirmVisibility();
        });
        \u0275\u0275elementStart(58, "mat-icon");
        \u0275\u0275text(59);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(60, ChangePasswordComponent_Conditional_60_Template, 2, 1, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(61, ChangePasswordComponent_Conditional_61_Template, 4, 0, "p", 18);
        \u0275\u0275elementStart(62, "p", 19)(63, "mat-icon");
        \u0275\u0275text(64, "info");
        \u0275\u0275elementEnd();
        \u0275\u0275text(65, " Par s\xE9curit\xE9, vous serez d\xE9connect\xE9 apr\xE8s la modification. Reconnectez-vous avec votre nouveau mot de passe. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "div", 20)(67, "button", 21);
        \u0275\u0275listener("click", function ChangePasswordComponent_Template_button_click_67_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(68, "Annuler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(69, "button", 22);
        \u0275\u0275conditionalCreate(70, ChangePasswordComponent_Conditional_70_Template, 2, 0)(71, ChangePasswordComponent_Conditional_71_Template, 3, 0);
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%accent", ctx.accent());
        \u0275\u0275advance(15);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(6);
        \u0275\u0275property("type", ctx.hideCurrent() ? "password" : "text");
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", ctx.hideCurrent() ? "Afficher le mot de passe" : "Masquer le mot de passe");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.hideCurrent() ? "visibility_off" : "visibility");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.currentPasswordControl.touched && ctx.currentPasswordControl.invalid ? 27 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275property("type", ctx.hideNew() ? "password" : "text");
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", ctx.hideNew() ? "Afficher le mot de passe" : "Masquer le mot de passe");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.hideNew() ? "visibility_off" : "visibility");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.newPasswordControl.touched && ctx.newPasswordControl.invalid ? 39 : -1);
        \u0275\u0275advance();
        \u0275\u0275storeLet(ctx.strength());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.newPasswordControl.value ? 41 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("ok", (ctx.newPasswordControl.value?.length ?? 0) >= 6);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate((ctx.newPasswordControl.value?.length ?? 0) >= 6 ? "check_circle" : "radio_button_unchecked");
        \u0275\u0275advance(2);
        \u0275\u0275classProp("ok", ctx.hasLettersAndDigits());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.hasLettersAndDigits() ? "check_circle" : "radio_button_unchecked");
        \u0275\u0275advance(5);
        \u0275\u0275property("type", ctx.hideConfirm() ? "password" : "text");
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275attribute("aria-label", ctx.hideConfirm() ? "Afficher le mot de passe" : "Masquer le mot de passe");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.hideConfirm() ? "visibility_off" : "visibility");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.confirmPasswordControl.touched && ctx.confirmPasswordControl.invalid ? 60 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showMismatch() ? 61 : -1);
        \u0275\u0275advance(8);
        \u0275\u0275property("disabled", ctx.loading() || ctx.form.invalid);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 70 : 71);
      }
    }, dependencies: [
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatError,
      MatPrefix,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.cp[_ngcontent-%COMP%] {\n  --%NS%accent: var(--%NS%primary);\n  width: 100%;\n  max-width: 560px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  padding: 12px 12px 32px;\n}\n@media (min-width: 769px) {\n  .cp[_ngcontent-%COMP%] {\n    padding: 28px 24px 40px;\n  }\n}\n.cp-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px 0 8px;\n  margin-bottom: 14px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  color: #6b7280;\n  cursor: pointer;\n}\n.cp-back[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cp-back[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n  color: #111827;\n}\n.cp-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 18px;\n}\n.cp-head__ico[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, #fff);\n  color: var(--%NS%accent);\n}\n.cp-head__ico[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.cp-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: #111827;\n}\n@media (min-width: 769px) {\n  .cp-title[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n}\n.cp-sub[_ngcontent-%COMP%] {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.cp-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #eceef2;\n  border-radius: 18px;\n  padding: 18px 16px;\n}\n@media (min-width: 769px) {\n  .cp-card[_ngcontent-%COMP%] {\n    padding: 24px;\n  }\n}\n.cp-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.cp-form[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.cp-label[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.cp-label--spaced[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  padding-top: 16px;\n  border-top: 1px solid #f1f2f4;\n}\n.cp-eye[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  margin-right: 6px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--%NS%input-icon, #9ca3af);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.cp-eye[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cp-eye[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n  color: #4b5563;\n}\n.cp-strength[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: -6px 0 10px;\n  --%NS%lvl: #ef4444;\n}\n.cp-strength[data-level="2"][_ngcontent-%COMP%] {\n  --%NS%lvl: #f59e0b;\n}\n.cp-strength[data-level="3"][_ngcontent-%COMP%] {\n  --%NS%lvl: #10b981;\n}\n.cp-strength__bars[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 4px;\n}\n.cp-strength__bars[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  height: 5px;\n  border-radius: 999px;\n  background: #e5e7eb;\n  transition: background 0.2s ease;\n}\n.cp-strength__bars[_ngcontent-%COMP%]   span.on[_ngcontent-%COMP%] {\n  background: var(--%NS%lvl);\n}\n.cp-strength__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--%NS%lvl);\n  min-width: 46px;\n  text-align: right;\n}\n.cp-rules[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0 0 16px;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 16px;\n}\n.cp-rules[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12.5px;\n  color: #6b7280;\n  transition: color 0.15s ease;\n}\n.cp-rules[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #d1d5db;\n}\n.cp-rules[_ngcontent-%COMP%]   li.ok[_ngcontent-%COMP%] {\n  color: #047857;\n}\n.cp-rules[_ngcontent-%COMP%]   li.ok[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.cp-mismatch[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: -6px 0 10px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #b91c1c;\n}\n.cp-mismatch[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.cp-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 4px 0 18px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: #f8fafc;\n  color: #475569;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.cp-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.cp-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n@media (max-width: 480px) {\n  .cp-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .cp-actions[_ngcontent-%COMP%]   .cp-btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.cp-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 44px;\n  padding: 0 18px;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: filter 0.15s ease, background 0.15s ease;\n}\n.cp-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.cp-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.cp-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.cp-btn--accent[_ngcontent-%COMP%] {\n  background: var(--%NS%accent);\n  color: #fff;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--%NS%accent) 25%, transparent);\n}\n.cp-btn--%NS%accent[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.cp-btn--ghost[_ngcontent-%COMP%] {\n  background: #fff;\n  border-color: #e5e7eb;\n  color: #374151;\n}\n.cp-btn--%NS%ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f9fafb;\n}\n.cp-spinner[_ngcontent-%COMP%]     circle {\n  stroke: #fff !important;\n}\n/*# sourceMappingURL=change-password.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangePasswordComponent, [{
    type: Component,
    args: [{ selector: "app-change-password", standalone: true, imports: [
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatIconModule,
      MatSnackBarModule,
      MatProgressSpinnerModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="cp" [style.--accent]="accent()">

  <button type="button" class="cp-back" (click)="goBack()">
    <mat-icon>arrow_back</mat-icon>
    Retour au profil
  </button>

  <header class="cp-head">
    <div class="cp-head__ico"><mat-icon>key</mat-icon></div>
    <div>
      <h1 class="cp-title">Changer le mot de passe</h1>
      <p class="cp-sub">Choisissez un mot de passe fort que vous n'utilisez pas ailleurs.</p>
    </div>
  </header>

  <section class="cp-card">
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="cp-form">

      <span class="cp-label">V\xE9rification</span>
      <mat-form-field appearance="outline">
        <mat-label>Mot de passe actuel</mat-label>
        <input matInput formControlName="currentPassword"
               [type]="hideCurrent() ? 'password' : 'text'"
               autocomplete="current-password" required />
        <mat-icon matPrefix>lock</mat-icon>
        <button type="button" matSuffix class="cp-eye" (click)="toggleCurrentVisibility()"
                [attr.aria-label]="hideCurrent() ? 'Afficher le mot de passe' : 'Masquer le mot de passe'">
          <mat-icon>{{ hideCurrent() ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
        @if (currentPasswordControl.touched && currentPasswordControl.invalid) {
          <mat-error>{{ getCurrentPasswordError() }}</mat-error>
        }
      </mat-form-field>

      <span class="cp-label cp-label--spaced">Nouveau mot de passe</span>
      <mat-form-field appearance="outline">
        <mat-label>Nouveau mot de passe</mat-label>
        <input matInput formControlName="newPassword"
               [type]="hideNew() ? 'password' : 'text'"
               autocomplete="new-password" required />
        <mat-icon matPrefix>key</mat-icon>
        <button type="button" matSuffix class="cp-eye" (click)="toggleNewVisibility()"
                [attr.aria-label]="hideNew() ? 'Afficher le mot de passe' : 'Masquer le mot de passe'">
          <mat-icon>{{ hideNew() ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
        @if (newPasswordControl.touched && newPasswordControl.invalid) {
          <mat-error>{{ getNewPasswordError() }}</mat-error>
        }
      </mat-form-field>

      @let level = strength();
      @if (newPasswordControl.value) {
        <div class="cp-strength" [attr.data-level]="level">
          <div class="cp-strength__bars">
            <span [class.on]="level >= 1"></span>
            <span [class.on]="level >= 2"></span>
            <span [class.on]="level >= 3"></span>
          </div>
          <span class="cp-strength__label">{{ strengthLabel() }}</span>
        </div>
      }

      <ul class="cp-rules">
        <li [class.ok]="(newPasswordControl.value?.length ?? 0) >= 6">
          <mat-icon>{{ (newPasswordControl.value?.length ?? 0) >= 6 ? 'check_circle' : 'radio_button_unchecked' }}</mat-icon>
          Au moins 6 caract\xE8res
        </li>
        <li [class.ok]="hasLettersAndDigits()">
          <mat-icon>{{ hasLettersAndDigits() ? 'check_circle' : 'radio_button_unchecked' }}</mat-icon>
          Lettres et chiffres (recommand\xE9)
        </li>
      </ul>

      <mat-form-field appearance="outline">
        <mat-label>Confirmer le nouveau mot de passe</mat-label>
        <input matInput formControlName="confirmPassword"
               [type]="hideConfirm() ? 'password' : 'text'"
               autocomplete="new-password" required />
        <mat-icon matPrefix>key</mat-icon>
        <button type="button" matSuffix class="cp-eye" (click)="toggleConfirmVisibility()"
                [attr.aria-label]="hideConfirm() ? 'Afficher le mot de passe' : 'Masquer le mot de passe'">
          <mat-icon>{{ hideConfirm() ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
        @if (confirmPasswordControl.touched && confirmPasswordControl.invalid) {
          <mat-error>{{ getConfirmPasswordError() }}</mat-error>
        }
      </mat-form-field>

      @if (showMismatch()) {
        <p class="cp-mismatch"><mat-icon>error</mat-icon>Les mots de passe ne correspondent pas</p>
      }

      <p class="cp-note">
        <mat-icon>info</mat-icon>
        Par s\xE9curit\xE9, vous serez d\xE9connect\xE9 apr\xE8s la modification. Reconnectez-vous avec votre nouveau mot de passe.
      </p>

      <div class="cp-actions">
        <button type="button" class="cp-btn cp-btn--ghost" (click)="goBack()">Annuler</button>
        <button type="submit" class="cp-btn cp-btn--accent" [disabled]="loading() || form.invalid">
          @if (loading()) {
            <mat-spinner diameter="18" class="cp-spinner"></mat-spinner>
            Modification\u2026
          } @else {
            <mat-icon>check</mat-icon>
            Changer le mot de passe
          }
        </button>
      </div>
    </form>
  </section>
</div>
`, styles: ['/* src/app/features/auth/change-password/change-password.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.cp {\n  --accent: var(--primary);\n  width: 100%;\n  max-width: 560px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  padding: 12px 12px 32px;\n}\n@media (min-width: 769px) {\n  .cp {\n    padding: 28px 24px 40px;\n  }\n}\n.cp-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px 0 8px;\n  margin-bottom: 14px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  color: #6b7280;\n  cursor: pointer;\n}\n.cp-back mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cp-back:hover {\n  background: #f3f4f6;\n  color: #111827;\n}\n.cp-head {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 18px;\n}\n.cp-head__ico {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: color-mix(in srgb, var(--accent) 10%, #fff);\n  color: var(--accent);\n}\n.cp-head__ico mat-icon {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n.cp-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: #111827;\n}\n@media (min-width: 769px) {\n  .cp-title {\n    font-size: 24px;\n  }\n}\n.cp-sub {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.cp-card {\n  background: #fff;\n  border: 1px solid #eceef2;\n  border-radius: 18px;\n  padding: 18px 16px;\n}\n@media (min-width: 769px) {\n  .cp-card {\n    padding: 24px;\n  }\n}\n.cp-form {\n  display: flex;\n  flex-direction: column;\n}\n.cp-form mat-form-field {\n  width: 100%;\n}\n.cp-label {\n  margin-bottom: 10px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.cp-label--spaced {\n  margin-top: 10px;\n  padding-top: 16px;\n  border-top: 1px solid #f1f2f4;\n}\n.cp-eye {\n  width: 36px;\n  height: 36px;\n  margin-right: 6px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--input-icon, #9ca3af);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.cp-eye mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cp-eye:hover {\n  background: #f3f4f6;\n  color: #4b5563;\n}\n.cp-strength {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: -6px 0 10px;\n  --lvl: #ef4444;\n}\n.cp-strength[data-level="2"] {\n  --lvl: #f59e0b;\n}\n.cp-strength[data-level="3"] {\n  --lvl: #10b981;\n}\n.cp-strength__bars {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 4px;\n}\n.cp-strength__bars span {\n  height: 5px;\n  border-radius: 999px;\n  background: #e5e7eb;\n  transition: background 0.2s ease;\n}\n.cp-strength__bars span.on {\n  background: var(--lvl);\n}\n.cp-strength__label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--lvl);\n  min-width: 46px;\n  text-align: right;\n}\n.cp-rules {\n  list-style: none;\n  margin: 0 0 16px;\n  padding: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 16px;\n}\n.cp-rules li {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12.5px;\n  color: #6b7280;\n  transition: color 0.15s ease;\n}\n.cp-rules li mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #d1d5db;\n}\n.cp-rules li.ok {\n  color: #047857;\n}\n.cp-rules li.ok mat-icon {\n  color: #10b981;\n}\n.cp-mismatch {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: -6px 0 10px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #b91c1c;\n}\n.cp-mismatch mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.cp-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 4px 0 18px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: #f8fafc;\n  color: #475569;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.cp-note mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n  margin-top: 1px;\n  flex-shrink: 0;\n}\n.cp-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n@media (max-width: 480px) {\n  .cp-actions {\n    flex-direction: column-reverse;\n  }\n  .cp-actions .cp-btn {\n    width: 100%;\n  }\n}\n.cp-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 44px;\n  padding: 0 18px;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: filter 0.15s ease, background 0.15s ease;\n}\n.cp-btn mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.cp-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.cp-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.cp-btn--accent {\n  background: var(--accent);\n  color: #fff;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 25%, transparent);\n}\n.cp-btn--accent:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.cp-btn--ghost {\n  background: #fff;\n  border-color: #e5e7eb;\n  color: #374151;\n}\n.cp-btn--ghost:hover:not(:disabled) {\n  background: #f9fafb;\n}\n.cp-spinner ::ng-deep circle {\n  stroke: #fff !important;\n}\n/*# sourceMappingURL=change-password.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChangePasswordComponent, { className: "ChangePasswordComponent", filePath: "src/app/features/auth/change-password/change-password.component.ts", lineNumber: 28 });
})();
export {
  ChangePasswordComponent
};
//# debugId=da7680cd-07b7-54d0-a3c1-58ff946c3084
//# sourceMappingURL=chunk-VVYV2PMR.js.map
