import {
  AuthShellComponent
} from "./chunk-UXTAAH62.js";
import {
  PushNotificationService
} from "./chunk-FTNFKZIN.js";
import {
  PhoneInputComponent,
  phoneNumberValidator
} from "./chunk-6XFF7HIV.js";
import "./chunk-K4ZB6ZON.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-7NHOTCMK.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import "./chunk-VD5ELKUQ.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  Router,
  RouterLink
} from "./chunk-ZYXMN233.js";
import "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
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
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/features/auth/login/login.component.ts
function LoginComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 3)(2, "mat-icon");
    \u0275\u0275text(3, "gpp_maybe");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h1", 4);
    \u0275\u0275text(5, "Compte temporairement suspendu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 5);
    \u0275\u0275text(7, " Pas d'inqui\xE9tude ! Cette suspension peut \xEAtre li\xE9e \xE0 une v\xE9rification de s\xE9curit\xE9, au non-respect de certaines r\xE8gles ou \xE0 une situation n\xE9cessitant notre attention. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 5);
    \u0275\u0275text(9, " Vous pensez qu'il s'agit d'une erreur ou souhaitez obtenir des explications ? Notre \xE9quipe est disponible pour vous accompagner. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 6)(11, "mat-icon");
    \u0275\u0275text(12, "chat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Contacter le support sur WhatsApp");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 7);
    \u0275\u0275listener("click", function LoginComponent_Conditional_1_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.accountBanned.set(false));
    });
    \u0275\u0275text(16, " Retour \xE0 la connexion ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("href", ctx_r1.whatsappUrl, \u0275\u0275sanitizeUrl);
  }
}
function LoginComponent_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.errorMsg());
  }
}
function LoginComponent_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function LoginComponent_Conditional_2_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function LoginComponent_Conditional_2_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 27);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Connexion\u2026");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_2_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Se connecter");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-icon", 28);
    \u0275\u0275text(3, "arrow_forward");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "header", 8)(2, "h1", 9);
    \u0275\u0275text(3, "Bon retour parmi nous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 10);
    \u0275\u0275text(5, "Connectez-vous \xE0 votre espace boutique pour continuer.");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, LoginComponent_Conditional_2_Conditional_6_Template, 5, 1, "div", 11);
    \u0275\u0275elementStart(7, "form", 12);
    \u0275\u0275listener("ngSubmit", function LoginComponent_Conditional_2_Template_form_ngSubmit_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(8, "div", 13)(9, "label", 14);
    \u0275\u0275text(10, "Num\xE9ro de t\xE9l\xE9phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "app-phone-input", 15);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("countryCodeChange", function LoginComponent_Conditional_2_Template_app_phone_input_countryCodeChange_11_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCountryChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, LoginComponent_Conditional_2_Conditional_12_Template, 2, 1, "p", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 13)(14, "div", 17)(15, "label", 18);
    \u0275\u0275text(16, "Mot de passe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 19);
    \u0275\u0275text(18, "Mot de passe oubli\xE9 ?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 20)(20, "mat-icon", 21);
    \u0275\u0275text(21, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 22);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 23);
    \u0275\u0275listener("click", function LoginComponent_Conditional_2_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePassword());
    });
    \u0275\u0275elementStart(24, "mat-icon");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(26, LoginComponent_Conditional_2_Conditional_26_Template, 2, 1, "p", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 24);
    \u0275\u0275conditionalCreate(28, LoginComponent_Conditional_2_Conditional_28_Template, 3, 0)(29, LoginComponent_Conditional_2_Conditional_29_Template, 4, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "p", 25);
    \u0275\u0275text(31, " Vous n'avez pas encore de compte ? ");
    \u0275\u0275elementStart(32, "a", 26);
    \u0275\u0275text(33, "Cr\xE9er un compte");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_13_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.errorMsg() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275classProp("af-field--invalid", ctx_r1.phoneError());
    \u0275\u0275advance(3);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r1.phoneError()) ? 12 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275classProp("af-field--invalid", ctx_r1.passwordError());
    \u0275\u0275advance(9);
    \u0275\u0275property("type", ctx_r1.showPassword() ? "text" : "password");
    \u0275\u0275attribute("aria-invalid", !!ctx_r1.passwordError());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.showPassword() ? "Masquer le mot de passe" : "Afficher le mot de passe")("aria-pressed", ctx_r1.showPassword());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.showPassword() ? "visibility_off" : "visibility");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_13_0 = ctx_r1.passwordError()) ? 26 : -1, tmp_13_0);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275attribute("aria-busy", ctx_r1.loading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 28 : 29);
  }
}
var LoginComponent = class _LoginComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.pushService = inject(PushNotificationService);
    this.countryCode = signal(
      "226",
      ...ngDevMode ? [{ debugName: "countryCode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showPassword = signal(
      false,
      ...ngDevMode ? [{ debugName: "showPassword" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.errorMsg = signal(
      null,
      ...ngDevMode ? [{ debugName: "errorMsg" }] : (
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
    this.accountBanned = signal(
      false,
      ...ngDevMode ? [{ debugName: "accountBanned" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.whatsappUrl = "https://wa.me/22665704696?text=" + encodeURIComponent("Bonjour, mon compte sur JeCreeMaBoutique a \xE9t\xE9 suspendu et je souhaite obtenir des explications.");
    this.form = this.fb.group({
      phone: ["", [Validators.required, phoneNumberValidator(() => this.countryCode())]],
      password: ["", [Validators.required, Validators.minLength(6)]]
    });
    this.form.valueChanges.subscribe(() => {
      if (this.errorMsg())
        this.errorMsg.set(null);
      if (this.accountBanned())
        this.accountBanned.set(false);
    });
    this.form.get("phone")?.valueChanges.subscribe(() => this.submitted.set(false));
  }
  onCountryChange(code) {
    this.countryCode.set(code);
    this.form.get("phone")?.updateValueAndValidity();
  }
  togglePassword() {
    this.showPassword.update((v) => !v);
  }
  /** Erreur de mot de passe à afficher sous le champ, ou null. */
  passwordError() {
    const ctrl = this.form.controls.password;
    if (!ctrl.invalid || !(ctrl.touched || this.submitted()))
      return null;
    return ctrl.hasError("required") ? "Le mot de passe est requis" : "Minimum 6 caract\xE8res";
  }
  /** Erreur de téléphone : « invalide » seulement après une tentative, pour ne pas gêner pendant la saisie. */
  phoneError() {
    const ctrl = this.form.controls.phone;
    if (ctrl.hasError("required") && (ctrl.touched || this.submitted()))
      return "Le num\xE9ro est requis";
    if (ctrl.hasError("invalidPhone") && this.submitted())
      return "Num\xE9ro invalide pour le pays s\xE9lectionn\xE9";
    return null;
  }
  onSubmit() {
    if (this.loading())
      return;
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.errorMsg.set(null);
    this.accountBanned.set(false);
    this.loading.set(true);
    const { phone, password } = this.form.value;
    this.auth.login(phone, password, this.countryCode()).subscribe((result) => {
      this.loading.set(false);
      if (result.success) {
        this.pushService.init();
        this.router.navigate(["/categories"]);
      } else if (result.banned) {
        this.accountBanned.set(true);
      } else {
        this.errorMsg.set(result.error ?? "Erreur de connexion");
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LoginComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 3, vars: 1, consts: [["panelTitle", "Heureux de vous revoir !", "panelText", "Connectez-vous pour g\xE9rer vos produits, suivre vos commandes et faire grandir votre boutique.", "ctaQuestion", "Pas encore de boutique ?", "ctaLabel", "Cr\xE9er un compte", "ctaLink", "/register"], ["role", "alert", 1, "banned-state"], [1, "login-box"], [1, "banned-icon"], [1, "af-title", "banned-title"], [1, "banned-text"], ["target", "_blank", "rel", "noopener", 1, "af-btn", "af-btn--whatsapp", "af-btn--block", 3, "href"], ["type", "button", 1, "af-btn", "af-btn--secondary", "af-btn--block", 3, "click"], [1, "af-heading"], [1, "af-title"], [1, "af-subtitle"], ["role", "alert", 1, "af-alert"], ["novalidate", "", 1, "af-form", 3, "ngSubmit", "formGroup"], [1, "af-field"], ["for", "login-phone", 1, "af-label"], ["id", "login-phone", "formControlName", "phone", 3, "countryCodeChange"], ["role", "alert", 1, "af-error"], [1, "label-row"], ["for", "login-password", 1, "af-label"], ["routerLink", "/auth/forgot-password", 1, "af-link", "forgot-link"], [1, "af-control"], ["aria-hidden", "true", 1, "af-icon"], ["id", "login-password", "formControlName", "password", "autocomplete", "current-password", "placeholder", "Votre mot de passe", 1, "af-input", 3, "type"], ["type", "button", 1, "af-toggle", 3, "click"], ["type", "submit", 1, "af-btn", "af-btn--primary", "af-btn--block", "submit-btn", 3, "disabled"], [1, "af-switch"], ["routerLink", "/register", 1, "af-link"], ["aria-hidden", "true", 1, "af-spinner"], ["aria-hidden", "true"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-auth-shell", 0);
        \u0275\u0275conditionalCreate(1, LoginComponent_Conditional_1_Template, 17, 1, "div", 1)(2, LoginComponent_Conditional_2_Template, 34, 16, "div", 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.accountBanned() ? 1 : 2);
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink, MatIconModule, MatIcon, PhoneInputComponent, AuthShellComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  --%NS%af-green: var(--%NS%primary, #008060);\n  --%NS%af-green-hover: #006E52;\n  --%NS%af-green-dark: var(--%NS%primary-dark, #004C3F);\n  --%NS%af-green-light: #E4F4EE;\n  --%NS%af-green-soft: #F1FAF6;\n  --%NS%af-border: #D5E7E0;\n  --%NS%af-danger: #C62828;\n  --%NS%af-danger-bg: #FDECEC;\n  --%NS%af-radius: 14px;\n  --%NS%af-input-border: var(--%NS%input-border, #C9D6DF);\n  --%NS%af-input-border-hover: var(--%NS%input-border-hover, #A7BAC7);\n  --%NS%af-input-radius: var(--%NS%input-radius, 8px);\n  --%NS%af-input-icon: var(--%NS%input-icon, #94A3B0);\n  --%NS%af-input-focus-ring: var(--%NS%input-focus-ring, 0 0 0 3px rgba(0, 128, 96, .12));\n}\n.af-heading[_ngcontent-%COMP%] {\n  margin-bottom: 26px;\n}\n.af-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: var(--%NS%af-green-dark);\n}\n.af-subtitle[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 14.5px;\n  color: var(--%NS%text-secondary);\n}\n.af-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.af-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-width: 0;\n}\n.af-label[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--%NS%text-primary);\n}\n.af-label[_ngcontent-%COMP%]   .af-optional[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--%NS%text-muted);\n}\n.af-control[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-height: 48px;\n  background: #fff;\n  border: 1px solid var(--%NS%af-input-border);\n  border-radius: var(--%NS%af-input-radius);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.af-control[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%af-input-border-hover);\n}\n.af-control[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%af-green);\n  box-shadow: var(--%NS%af-input-focus-ring);\n}\n.af-control[_ngcontent-%COMP%]:focus-within   .af-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%af-green);\n}\n.af-control--textarea[_ngcontent-%COMP%] {\n  align-items: flex-start;\n}\n.af-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-left: 14px;\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--%NS%af-input-icon);\n  transition: color 0.15s ease;\n}\n.af-control--textarea[_ngcontent-%COMP%]   .af-icon[_ngcontent-%COMP%] {\n  margin-top: 13px;\n}\n.af-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  min-height: 46px;\n  padding: 0 14px 0 10px;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--%NS%font-body);\n  font-size: 15.5px;\n  color: var(--%NS%text-primary);\n}\n.af-input[_ngcontent-%COMP%]::placeholder {\n  color: #A3B1BC;\n}\ntextarea.af-input[_ngcontent-%COMP%] {\n  padding-top: 12px;\n  padding-bottom: 12px;\n  resize: vertical;\n  min-height: 84px;\n  line-height: 1.5;\n}\n.af-toggle[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 40px;\n  height: 40px;\n  margin-right: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--%NS%af-input-icon);\n  cursor: pointer;\n}\n.af-toggle[_ngcontent-%COMP%]:hover {\n  background: #F1F5F8;\n  color: var(--%NS%af-green);\n}\n.af-toggle[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%af-green);\n  outline-offset: -2px;\n}\n.af-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-field--invalid[_ngcontent-%COMP%]   .af-control[_ngcontent-%COMP%] {\n  border-color: var(--%NS%af-danger);\n}\n.af-field--invalid[_ngcontent-%COMP%]   .af-control[_ngcontent-%COMP%]:focus-within {\n  box-shadow: 0 0 0 3px rgba(198, 40, 40, 0.1);\n}\n.af-error[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12.5px;\n  color: var(--%NS%af-danger);\n}\n.af-error[_ngcontent-%COMP%]::before {\n  content: "!";\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--%NS%af-danger);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.af-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--%NS%text-muted);\n}\n[_nghost-%COMP%]     app-phone-input .pi-input {\n  font-size: 15.5px;\n}\n[_nghost-%COMP%]     .af-field--invalid app-phone-input .pi-field {\n  border-color: var(--%NS%af-danger);\n}\n.af-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  margin-bottom: 18px;\n  border-radius: 12px;\n  background: var(--%NS%af-danger-bg);\n  color: var(--%NS%af-danger);\n  font-size: 14px;\n  line-height: 1.45;\n}\n.af-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  height: 50px;\n  padding: 0 28px;\n  border-radius: 999px;\n  border: 1.5px solid transparent;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    background 0.18s ease,\n    border-color 0.18s ease,\n    color 0.18s ease,\n    box-shadow 0.18s ease,\n    transform 0.1s ease;\n}\n.af-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 4px rgba(0, 128, 96, 0.25);\n}\n.af-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(1px);\n}\n.af-btn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.af-btn--primary[_ngcontent-%COMP%] {\n  background: var(--%NS%af-green);\n  color: #fff;\n  box-shadow: 0 6px 16px -6px rgba(0, 128, 96, 0.55);\n}\n.af-btn--%NS%primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%af-green-hover);\n}\n.af-btn--secondary[_ngcontent-%COMP%] {\n  background: #fff;\n  border-color: var(--%NS%af-border);\n  color: var(--%NS%af-green-dark);\n}\n.af-btn--%NS%secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%af-green);\n  background: var(--%NS%af-green-soft);\n}\n.af-btn--block[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.af-spinner[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2.5px solid rgba(255, 255, 255, 0.4);\n  border-top-color: #fff;\n  animation: _ngcontent-%COMP%_af-spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_af-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .af-spinner[_ngcontent-%COMP%] {\n    animation-duration: 1.6s;\n  }\n}\n.af-link[_ngcontent-%COMP%] {\n  color: var(--%NS%af-green);\n  font-weight: 600;\n  text-decoration: none;\n}\n.af-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.af-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%af-green);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.af-switch[_ngcontent-%COMP%] {\n  margin: 22px 0 0;\n  text-align: center;\n  font-size: 14.5px;\n  color: var(--%NS%text-secondary);\n}\n@media (max-width: 767px) {\n  .af-heading[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .af-title[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .af-input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n  [_nghost-%COMP%]     app-phone-input .pi-input {\n    font-size: 16px;\n  }\n}\n.login-box[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 400px;\n  margin: 0 auto;\n}\n.label-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.forgot-link[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.submit-btn[_ngcontent-%COMP%] {\n  margin-top: 6px;\n}\n.banned-state[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 400px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  text-align: center;\n}\n.banned-icon[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: #FFF4E5;\n  color: #E65100;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 4px;\n}\n.banned-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 36px;\n  width: 36px;\n  height: 36px;\n}\n.banned-title[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.banned-text[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.6;\n  color: var(--%NS%text-secondary);\n}\n.af-btn--whatsapp[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  background: #25D366;\n  color: #fff;\n}\n.af-btn--%NS%whatsapp[_ngcontent-%COMP%]:hover {\n  background: #1EBE5A;\n}\n/*# sourceMappingURL=login.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [ReactiveFormsModule, RouterLink, MatIconModule, PhoneInputComponent, AuthShellComponent], changeDetection: ChangeDetectionStrategy.Eager, template: `<app-auth-shell
  panelTitle="Heureux de vous revoir !"
  panelText="Connectez-vous pour g\xE9rer vos produits, suivre vos commandes et faire grandir votre boutique."
  ctaQuestion="Pas encore de boutique ?"
  ctaLabel="Cr\xE9er un compte"
  ctaLink="/register">

  @if (accountBanned()) {
    <div class="banned-state" role="alert">
      <div class="banned-icon"><mat-icon>gpp_maybe</mat-icon></div>
      <h1 class="af-title banned-title">Compte temporairement suspendu</h1>
      <p class="banned-text">
        Pas d'inqui\xE9tude ! Cette suspension peut \xEAtre li\xE9e \xE0 une v\xE9rification de s\xE9curit\xE9,
        au non-respect de certaines r\xE8gles ou \xE0 une situation n\xE9cessitant notre attention.
      </p>
      <p class="banned-text">
        Vous pensez qu'il s'agit d'une erreur ou souhaitez obtenir des explications ?
        Notre \xE9quipe est disponible pour vous accompagner.
      </p>
      <a [href]="whatsappUrl" target="_blank" rel="noopener" class="af-btn af-btn--whatsapp af-btn--block">
        <mat-icon>chat</mat-icon>
        <span>Contacter le support sur WhatsApp</span>
      </a>
      <button type="button" class="af-btn af-btn--secondary af-btn--block" (click)="accountBanned.set(false)">
        Retour \xE0 la connexion
      </button>
    </div>
  } @else {
    <div class="login-box">
      <header class="af-heading">
        <h1 class="af-title">Bon retour parmi nous</h1>
        <p class="af-subtitle">Connectez-vous \xE0 votre espace boutique pour continuer.</p>
      </header>

      @if (errorMsg()) {
        <div class="af-alert" role="alert">
          <mat-icon>error_outline</mat-icon>
          <span>{{ errorMsg() }}</span>
        </div>
      }

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="af-form" novalidate>

        <div class="af-field" [class.af-field--invalid]="phoneError()">
          <label class="af-label" for="login-phone">Num\xE9ro de t\xE9l\xE9phone</label>
          <app-phone-input
            id="login-phone"
            formControlName="phone"
            (countryCodeChange)="onCountryChange($event)">
          </app-phone-input>
          @if (phoneError(); as err) { <p class="af-error" role="alert">{{ err }}</p> }
        </div>

        <div class="af-field" [class.af-field--invalid]="passwordError()">
          <div class="label-row">
            <label class="af-label" for="login-password">Mot de passe</label>
            <a routerLink="/auth/forgot-password" class="af-link forgot-link">Mot de passe oubli\xE9 ?</a>
          </div>
          <div class="af-control">
            <mat-icon class="af-icon" aria-hidden="true">lock</mat-icon>
            <input
              id="login-password"
              class="af-input"
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="password"
              autocomplete="current-password"
              placeholder="Votre mot de passe"
              [attr.aria-invalid]="!!passwordError()" />
            <button type="button" class="af-toggle" (click)="togglePassword()"
              [attr.aria-label]="showPassword() ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
              [attr.aria-pressed]="showPassword()">
              <mat-icon>{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
            </button>
          </div>
          @if (passwordError(); as err) { <p class="af-error" role="alert">{{ err }}</p> }
        </div>

        <button type="submit" class="af-btn af-btn--primary af-btn--block submit-btn"
          [disabled]="loading()" [attr.aria-busy]="loading()">
          @if (loading()) {
            <span class="af-spinner" aria-hidden="true"></span>
            <span>Connexion\u2026</span>
          } @else {
            <span>Se connecter</span>
            <mat-icon aria-hidden="true">arrow_forward</mat-icon>
          }
        </button>
      </form>

      <p class="af-switch">
        Vous n'avez pas encore de compte ?
        <a routerLink="/register" class="af-link">Cr\xE9er un compte</a>
      </p>
    </div>
  }
</app-auth-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/login/login.component.scss */\n:host {\n  display: block;\n  --af-green: var(--primary, #008060);\n  --af-green-hover: #006E52;\n  --af-green-dark: var(--primary-dark, #004C3F);\n  --af-green-light: #E4F4EE;\n  --af-green-soft: #F1FAF6;\n  --af-border: #D5E7E0;\n  --af-danger: #C62828;\n  --af-danger-bg: #FDECEC;\n  --af-radius: 14px;\n  --af-input-border: var(--input-border, #C9D6DF);\n  --af-input-border-hover: var(--input-border-hover, #A7BAC7);\n  --af-input-radius: var(--input-radius, 8px);\n  --af-input-icon: var(--input-icon, #94A3B0);\n  --af-input-focus-ring: var(--input-focus-ring, 0 0 0 3px rgba(0, 128, 96, .12));\n}\n.af-heading {\n  margin-bottom: 26px;\n}\n.af-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: var(--af-green-dark);\n}\n.af-subtitle {\n  margin: 6px 0 0;\n  font-size: 14.5px;\n  color: var(--text-secondary);\n}\n.af-form {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.af-field {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-width: 0;\n}\n.af-label {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--text-primary);\n}\n.af-label .af-optional {\n  font-weight: 400;\n  color: var(--text-muted);\n}\n.af-control {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-height: 48px;\n  background: #fff;\n  border: 1px solid var(--af-input-border);\n  border-radius: var(--af-input-radius);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.af-control:hover {\n  border-color: var(--af-input-border-hover);\n}\n.af-control:focus-within {\n  border-color: var(--af-green);\n  box-shadow: var(--af-input-focus-ring);\n}\n.af-control:focus-within .af-icon {\n  color: var(--af-green);\n}\n.af-control--textarea {\n  align-items: flex-start;\n}\n.af-icon {\n  flex-shrink: 0;\n  margin-left: 14px;\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--af-input-icon);\n  transition: color 0.15s ease;\n}\n.af-control--textarea .af-icon {\n  margin-top: 13px;\n}\n.af-input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  min-height: 46px;\n  padding: 0 14px 0 10px;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--font-body);\n  font-size: 15.5px;\n  color: var(--text-primary);\n}\n.af-input::placeholder {\n  color: #A3B1BC;\n}\ntextarea.af-input {\n  padding-top: 12px;\n  padding-bottom: 12px;\n  resize: vertical;\n  min-height: 84px;\n  line-height: 1.5;\n}\n.af-toggle {\n  flex-shrink: 0;\n  width: 40px;\n  height: 40px;\n  margin-right: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--af-input-icon);\n  cursor: pointer;\n}\n.af-toggle:hover {\n  background: #F1F5F8;\n  color: var(--af-green);\n}\n.af-toggle:focus-visible {\n  outline: 2px solid var(--af-green);\n  outline-offset: -2px;\n}\n.af-toggle mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-field--invalid .af-control {\n  border-color: var(--af-danger);\n}\n.af-field--invalid .af-control:focus-within {\n  box-shadow: 0 0 0 3px rgba(198, 40, 40, 0.1);\n}\n.af-error {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12.5px;\n  color: var(--af-danger);\n}\n.af-error::before {\n  content: "!";\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--af-danger);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.af-hint {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--text-muted);\n}\n:host ::ng-deep app-phone-input .pi-input {\n  font-size: 15.5px;\n}\n:host ::ng-deep .af-field--invalid app-phone-input .pi-field {\n  border-color: var(--af-danger);\n}\n.af-alert {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  margin-bottom: 18px;\n  border-radius: 12px;\n  background: var(--af-danger-bg);\n  color: var(--af-danger);\n  font-size: 14px;\n  line-height: 1.45;\n}\n.af-alert mat-icon {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  height: 50px;\n  padding: 0 28px;\n  border-radius: 999px;\n  border: 1.5px solid transparent;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    background 0.18s ease,\n    border-color 0.18s ease,\n    color 0.18s ease,\n    box-shadow 0.18s ease,\n    transform 0.1s ease;\n}\n.af-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 4px rgba(0, 128, 96, 0.25);\n}\n.af-btn:active:not(:disabled) {\n  transform: translateY(1px);\n}\n.af-btn:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.af-btn--primary {\n  background: var(--af-green);\n  color: #fff;\n  box-shadow: 0 6px 16px -6px rgba(0, 128, 96, 0.55);\n}\n.af-btn--primary:hover:not(:disabled) {\n  background: var(--af-green-hover);\n}\n.af-btn--secondary {\n  background: #fff;\n  border-color: var(--af-border);\n  color: var(--af-green-dark);\n}\n.af-btn--secondary:hover:not(:disabled) {\n  border-color: var(--af-green);\n  background: var(--af-green-soft);\n}\n.af-btn--block {\n  width: 100%;\n}\n.af-spinner {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2.5px solid rgba(255, 255, 255, 0.4);\n  border-top-color: #fff;\n  animation: af-spin 0.7s linear infinite;\n}\n@keyframes af-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .af-spinner {\n    animation-duration: 1.6s;\n  }\n}\n.af-link {\n  color: var(--af-green);\n  font-weight: 600;\n  text-decoration: none;\n}\n.af-link:hover {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.af-link:focus-visible {\n  outline: 2px solid var(--af-green);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.af-switch {\n  margin: 22px 0 0;\n  text-align: center;\n  font-size: 14.5px;\n  color: var(--text-secondary);\n}\n@media (max-width: 767px) {\n  .af-heading {\n    margin-bottom: 20px;\n  }\n  .af-title {\n    font-size: 24px;\n  }\n  .af-input {\n    font-size: 16px;\n  }\n  :host ::ng-deep app-phone-input .pi-input {\n    font-size: 16px;\n  }\n}\n.login-box {\n  width: 100%;\n  max-width: 400px;\n  margin: 0 auto;\n}\n.label-row {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.forgot-link {\n  font-size: 13px;\n}\n.submit-btn {\n  margin-top: 6px;\n}\n.banned-state {\n  width: 100%;\n  max-width: 400px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  text-align: center;\n}\n.banned-icon {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: #FFF4E5;\n  color: #E65100;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 4px;\n}\n.banned-icon mat-icon {\n  font-size: 36px;\n  width: 36px;\n  height: 36px;\n}\n.banned-title {\n  font-size: 24px;\n}\n.banned-text {\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.6;\n  color: var(--text-secondary);\n}\n.af-btn--whatsapp {\n  margin-top: 8px;\n  background: #25D366;\n  color: #fff;\n}\n.af-btn--whatsapp:hover {\n  background: #1EBE5A;\n}\n/*# sourceMappingURL=login.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/features/auth/login/login.component.ts", lineNumber: 19 });
})();
export {
  LoginComponent
};
//# debugId=0dcdcadf-e249-5e76-9661-1158e1481204
//# sourceMappingURL=chunk-OKORGDQB.js.map
