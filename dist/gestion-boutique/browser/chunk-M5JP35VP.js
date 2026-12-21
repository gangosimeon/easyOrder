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
  MatFormFieldModule,
  MatInputModule
} from "./chunk-W4ZTFQBR.js";
import {
  MatSnackBar,
  MatSnackBarModule
} from "./chunk-5WXYXENV.js";
import "./chunk-LZKIVSNC.js";
import {
  FormBuilder,
  ReactiveFormsModule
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
  ActivatedRoute,
  Router
} from "./chunk-ZYXMN233.js";
import {
  CommonModule
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/features/auth/pages/verify-otp/verify-otp.component.ts
var _c0 = ["otp0"];
var _c1 = ["otp1"];
var _c2 = ["otp2"];
var _c3 = ["otp3"];
var _c4 = ["otp4"];
var _c5 = ["otp5"];
var _c6 = () => [0, 1, 2, 3, 4, 5];
function VerifyOtpComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 18, 0);
    \u0275\u0275listener("input", function VerifyOtpComponent_For_19_Template_input_input_0_listener($event) {
      const digit_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onOtpInput(digit_r2, $event));
    })("keydown", function VerifyOtpComponent_For_19_Template_input_keydown_0_listener($event) {
      const digit_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onOtpKeyDown(digit_r2, $event));
    })("paste", function VerifyOtpComponent_For_19_Template_input_paste_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onOtpPaste($event));
    })("focus", function VerifyOtpComponent_For_19_Template_input_focus_0_listener() {
      const digit_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFocus(digit_r2));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const digit_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r2.otpDigits()[digit_r2]);
  }
}
function VerifyOtpComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1, " Renvoyer dans ");
    \u0275\u0275elementStart(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.timer(), "s");
  }
}
function VerifyOtpComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function VerifyOtpComponent_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.resendOtp());
    });
    \u0275\u0275text(1, " Renvoyer le code ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.loading());
  }
}
function VerifyOtpComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 17);
  }
}
function VerifyOtpComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "V\xE9rifier");
    \u0275\u0275elementEnd();
  }
}
var VerifyOtpComponent = class _VerifyOtpComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.router = inject(Router);
    this.route = inject(ActivatedRoute);
    this.authService = inject(AuthService);
    this.snackBar = inject(MatSnackBar);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.timer = signal(
      60,
      ...ngDevMode ? [{ debugName: "timer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.canResend = computed(
      () => this.timer() === 0,
      ...ngDevMode ? [{ debugName: "canResend" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.otpDigits = signal(
      ["", "", "", "", "", ""],
      ...ngDevMode ? [{ debugName: "otpDigits" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.email = signal(
      "",
      ...ngDevMode ? [{ debugName: "email" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.intervalId = null;
    this.inputs = [];
  }
  ngAfterViewInit() {
    this.inputs = [this.otp0, this.otp1, this.otp2, this.otp3, this.otp4, this.otp5];
    const emailFromQuery = this.route.snapshot.queryParamMap.get("email") || this.authService.getStoredEmail() || "";
    this.email.set(emailFromQuery);
    if (!emailFromQuery) {
      this.snackBar.open("Email manquant. Recommencez.", "", { duration: 3e3 });
      this.router.navigate(["/auth/forgot-password"]);
      return;
    }
    this.startTimer();
    this.otp0?.nativeElement.focus();
  }
  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  startTimer() {
    this.timer.set(60);
    this.intervalId = window.setInterval(() => {
      const current = this.timer();
      if (current > 0) {
        this.timer.set(current - 1);
      } else {
        if (this.intervalId)
          clearInterval(this.intervalId);
      }
    }, 1e3);
  }
  onOtpInput(index, event) {
    const input = event.target;
    const value = input.value;
    if (value.length > 1) {
      input.value = value.slice(-1);
    }
    const digits = [...this.otpDigits()];
    digits[index] = input.value;
    this.otpDigits.set(digits);
    if (value && index < 5) {
      this.inputs[index + 1]?.nativeElement.focus();
    }
    if (digits.every((d) => d.length === 1)) {
      this.verifyOtp();
    }
  }
  onOtpKeyDown(index, event) {
    if (event.key === "Backspace") {
      const digits = [...this.otpDigits()];
      if (!digits[index] && index > 0) {
        digits[index - 1] = "";
        this.otpDigits.set(digits);
        this.inputs[index - 1]?.nativeElement.focus();
        event.preventDefault();
      } else if (digits[index]) {
        digits[index] = "";
        this.otpDigits.set(digits);
      }
    } else if (event.key === "ArrowLeft" && index > 0) {
      this.inputs[index - 1]?.nativeElement.focus();
    } else if (event.key === "ArrowRight" && index < 5) {
      this.inputs[index + 1]?.nativeElement.focus();
    }
  }
  onOtpPaste(event) {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData("text") || "";
    const digits = pastedData.replace(/\D/g, "").slice(0, 6).split("");
    if (digits.length === 6) {
      this.otpDigits.set(digits);
      this.inputs.forEach((input, i) => {
        input.nativeElement.value = digits[i] || "";
      });
      this.verifyOtp();
    } else {
      const current = [...this.otpDigits()];
      digits.forEach((d, i) => {
        current[i] = d;
        this.inputs[i].nativeElement.value = d;
      });
      this.otpDigits.set(current);
      const nextEmpty = current.findIndex((d) => !d);
      if (nextEmpty !== -1 && nextEmpty < 6) {
        this.inputs[nextEmpty]?.nativeElement.focus();
      }
    }
  }
  onFocus(index) {
    this.inputs[index]?.nativeElement.select();
  }
  verifyOtp() {
    const otp = this.otpDigits().join("");
    if (otp.length !== 6) {
      this.snackBar.open("Entrez les 6 chiffres du code", "", { duration: 2500 });
      return;
    }
    this.loading.set(true);
    this.authService.verifyOtp(this.email(), otp).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.snackBar.open("Code v\xE9rifi\xE9 avec succ\xE8s", "", {
            duration: 2500,
            panelClass: ["snack-success"]
          });
          this.router.navigate(["/auth/reset-password"]);
        } else {
          this.snackBar.open(res.message || "Code invalide", "", {
            duration: 3e3,
            panelClass: ["snack-error"]
          });
          this.clearOtp();
          this.otp0?.nativeElement.focus();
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
  resendOtp() {
    if (!this.canResend())
      return;
    this.authService.resendOtp(this.email()).subscribe({
      next: (res) => {
        if (res.success) {
          this.snackBar.open("Nouveau code envoy\xE9", "", {
            duration: 3e3,
            panelClass: ["snack-success"]
          });
          this.startTimer();
          this.clearOtp();
          this.otp0?.nativeElement.focus();
        } else {
          this.snackBar.open(res.message || "Erreur lors du renvoi", "", {
            duration: 3e3,
            panelClass: ["snack-error"]
          });
        }
      },
      error: () => {
        this.snackBar.open("Erreur serveur", "", { duration: 3e3 });
      }
    });
  }
  clearOtp() {
    this.otpDigits.set(["", "", "", "", "", ""]);
    this.inputs.forEach((input) => input.nativeElement.value = "");
  }
  goBack() {
    this.router.navigate(["/auth/forgot-password"], { queryParams: { email: this.email() } });
  }
  static {
    this.\u0275fac = function VerifyOtpComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VerifyOtpComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerifyOtpComponent, selectors: [["app-verify-otp"]], viewQuery: function VerifyOtpComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5)(_c1, 5)(_c2, 5)(_c3, 5)(_c4, 5)(_c5, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otp0 = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otp1 = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otp2 = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otp3 = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otp4 = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otp5 = _t.first);
      }
    }, decls: 26, vars: 5, consts: [["otp{{digit}}", ""], [1, "auth-container"], [1, "auth-card-wrapper"], [1, "auth-card"], ["mat-icon-button", "", 1, "back-btn", 3, "click"], [1, "logo-section"], [1, "logo-circle"], [1, "logo-icon"], [1, "header-section"], [1, "title"], [1, "subtitle"], [1, "otp-container"], ["type", "text", "inputmode", "numeric", "pattern", "[0-9]*", "maxlength", "1", "autocomplete", "one-time-code", 1, "otp-input", 3, "value"], [1, "timer-section"], [1, "timer-text"], ["mat-button", "", 1, "resend-btn", 3, "disabled"], ["mat-flat-button", "", "color", "primary", 1, "verify-btn", 3, "click", "disabled"], ["diameter", "20", 1, "spinner"], ["type", "text", "inputmode", "numeric", "pattern", "[0-9]*", "maxlength", "1", "autocomplete", "one-time-code", 1, "otp-input", 3, "input", "keydown", "paste", "focus", "value"], [1, "timer-value"], ["mat-button", "", 1, "resend-btn", 3, "click", "disabled"]], template: function VerifyOtpComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "mat-card", 3)(3, "button", 4);
        \u0275\u0275listener("click", function VerifyOtpComponent_Template_button_click_3_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementStart(4, "mat-icon");
        \u0275\u0275text(5, "arrow_back");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 5)(7, "div", 6)(8, "mat-icon", 7);
        \u0275\u0275text(9, "verified_user");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 8)(11, "h1", 9);
        \u0275\u0275text(12, "V\xE9rification");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "p", 10);
        \u0275\u0275text(14, " Entrez le code \xE0 6 chiffres envoy\xE9 \xE0 ");
        \u0275\u0275elementStart(15, "strong");
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 11);
        \u0275\u0275repeaterCreate(18, VerifyOtpComponent_For_19_Template, 2, 1, "input", 12, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 13);
        \u0275\u0275conditionalCreate(21, VerifyOtpComponent_Conditional_21_Template, 4, 1, "p", 14)(22, VerifyOtpComponent_Conditional_22_Template, 2, 1, "button", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "button", 16);
        \u0275\u0275listener("click", function VerifyOtpComponent_Template_button_click_23_listener() {
          return ctx.verifyOtp();
        });
        \u0275\u0275conditionalCreate(24, VerifyOtpComponent_Conditional_24_Template, 1, 0, "mat-spinner", 17)(25, VerifyOtpComponent_Conditional_25_Template, 2, 0, "span");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275textInterpolate(ctx.email());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(\u0275\u0275pureFunction0(4, _c6));
        \u0275\u0275advance(3);
        \u0275\u0275conditional(!ctx.canResend() ? 21 : 22);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.loading() || ctx.otpDigits().join("").length !== 6);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 24 : 25);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      MatCardModule,
      MatCard,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      MatProgressSpinnerModule,
      MatProgressSpinner
    ], styles: ['@charset "UTF-8";\n\n\n@media (prefers-color-scheme: dark) {\n  [_ngcontent-%COMP%]:root {\n    --%NS%text-primary: #f9fafb;\n    --%NS%text-secondary: #d1d5db;\n    --%NS%text-muted: #9ca3af;\n    --%NS%bg-color: #111827;\n    --%NS%card-bg: #1f2937;\n    --%NS%border-color: #374151;\n  }\n}\n.auth-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container[_ngcontent-%COMP%] {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper[_ngcontent-%COMP%] {\n    max-width: 440px;\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 32px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n  position: relative;\n}\n@media (min-width: 768px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: 40px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.back-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  color: var(--%NS%text-secondary, #6b7280);\n  transition: color 0.2s ease;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  color: #008060;\n}\n.logo-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n  margin-top: 16px;\n}\n@media (min-width: 768px) {\n  .logo-section[_ngcontent-%COMP%] {\n    margin-bottom: 32px;\n    margin-top: 20px;\n  }\n}\n.logo-circle[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #008060 0%,\n      #004C3F 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(232, 82, 26, 0.25);\n}\n@media (min-width: 768px) {\n  .logo-circle[_ngcontent-%COMP%] {\n    width: 72px;\n    height: 72px;\n    border-radius: 24px;\n  }\n}\n.logo-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: white;\n}\n@media (min-width: 768px) {\n  .logo-icon[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n}\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n}\n@media (min-width: 768px) {\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 40px;\n  }\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--%NS%text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n.subtitle[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%text-primary, #111827);\n}\n.otp-container[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .otp-container[_ngcontent-%COMP%] {\n    gap: 12px;\n    margin-bottom: 32px;\n  }\n}\n.otp-input[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 56px;\n  border-radius: var(--%NS%input-radius, 8px);\n  border: 1px solid var(--%NS%input-border, #C9D6DF);\n  background: var(--%NS%input-bg, #fff);\n  color: var(--%NS%text-primary, #111827);\n  font-size: 24px;\n  font-weight: 600;\n  text-align: center;\n  outline: none;\n  transition: var(--%NS%input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n  caret-color: var(--%NS%input-border-focus, #008060);\n}\n@media (min-width: 768px) {\n  .otp-input[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 64px;\n    font-size: 28px;\n  }\n}\n.otp-input[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover, #A7BAC7);\n}\n.otp-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%input-border-focus, #008060);\n  box-shadow: var(--%NS%input-focus-ring, 0 0 0 3px rgba(0, 128, 96, 0.12));\n}\n.otp-input[_ngcontent-%COMP%]:not(:placeholder-shown) {\n  border-color: #008060;\n}\n.otp-input[_ngcontent-%COMP%]::placeholder {\n  color: transparent;\n}\n.timer-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .timer-section[_ngcontent-%COMP%] {\n    margin-bottom: 32px;\n  }\n}\n.timer-text[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--%NS%text-muted, #9ca3af);\n  margin: 0;\n}\n@media (min-width: 768px) {\n  .timer-text[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n}\n.timer-value[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #008060;\n}\n.resend-btn[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: #008060;\n  text-transform: none;\n}\n@media (min-width: 768px) {\n  .resend-btn[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n}\n.verify-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n}\n@media (min-width: 768px) {\n  .verify-btn[_ngcontent-%COMP%] {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n  }\n}\n.verify-btn[_ngcontent-%COMP%]:not([disabled]) {\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n.verify-btn[_ngcontent-%COMP%]:not([disabled]):hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.verify-btn[_ngcontent-%COMP%]:not([disabled]):active {\n  transform: translateY(0);\n}\n.verify-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.verify-btn[_ngcontent-%COMP%]   .spinner[_ngcontent-%COMP%] {\n  margin-right: 8px;\n}\n  .snack-success {\n  background: #22c55e !important;\n  color: white !important;\n  border-radius: 12px;\n}\n  .snack-error {\n  background: #ef4444 !important;\n  color: white !important;\n  border-radius: 12px;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=verify-otp.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerifyOtpComponent, [{
    type: Component,
    args: [{ selector: "app-verify-otp", standalone: true, imports: [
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
      <button class="back-btn" (click)="goBack()" mat-icon-button>
        <mat-icon>arrow_back</mat-icon>
      </button>

      <!-- Logo -->
      <div class="logo-section">
        <div class="logo-circle">
          <mat-icon class="logo-icon">verified_user</mat-icon>
        </div>
      </div>

      <!-- Header -->
      <div class="header-section">
        <h1 class="title">V\xE9rification</h1>
        <p class="subtitle">
          Entrez le code \xE0 6 chiffres envoy\xE9 \xE0 <strong>{{ email() }}</strong>
        </p>
      </div>

      <!-- OTP Inputs -->
      <div class="otp-container">
        @for (digit of [0,1,2,3,4,5]; track digit) {
          <input
            #otp{{digit}}
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            maxlength="1"
            class="otp-input"
            [value]="otpDigits()[digit]"
            (input)="onOtpInput(digit, $event)"
            (keydown)="onOtpKeyDown(digit, $event)"
            (paste)="onOtpPaste($event)"
            (focus)="onFocus(digit)"
            autocomplete="one-time-code"
          />
        }
      </div>

      <!-- Timer / Resend -->
      <div class="timer-section">
        @if (!canResend()) {
          <p class="timer-text">
            Renvoyer dans <span class="timer-value">{{ timer() }}s</span>
          </p>
        } @else {
          <button
            mat-button
            class="resend-btn"
            (click)="resendOtp()"
            [disabled]="loading()"
          >
            Renvoyer le code
          </button>
        }
      </div>

      <!-- Verify Button -->
      <button
        mat-flat-button
        class="verify-btn"
        (click)="verifyOtp()"
        [disabled]="loading() || otpDigits().join('').length !== 6"
        color="primary"
      >
        @if (loading()) {
          <mat-spinner diameter="20" class="spinner"></mat-spinner>
        } @else {
          <span>V\xE9rifier</span>
        }
      </button>
    </mat-card>
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/pages/verify-otp/verify-otp.component.scss */\n@media (prefers-color-scheme: dark) {\n  :root {\n    --text-primary: #f9fafb;\n    --text-secondary: #d1d5db;\n    --text-muted: #9ca3af;\n    --bg-color: #111827;\n    --card-bg: #1f2937;\n    --border-color: #374151;\n  }\n}\n.auth-container {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f9fafb;\n  padding: 24px 16px;\n}\n@media (min-width: 768px) {\n  .auth-container {\n    padding: 48px 24px;\n  }\n}\n.auth-card-wrapper {\n  width: 100%;\n  max-width: 420px;\n}\n@media (min-width: 768px) {\n  .auth-card-wrapper {\n    max-width: 440px;\n  }\n}\n.auth-card {\n  background: #ffffff;\n  border-radius: 24px;\n  padding: 32px 24px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);\n  position: relative;\n}\n@media (min-width: 768px) {\n  .auth-card {\n    padding: 40px 32px;\n    border-radius: 28px;\n    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);\n  }\n}\n.back-btn {\n  position: absolute;\n  top: 16px;\n  left: 16px;\n  color: var(--text-secondary, #6b7280);\n  transition: color 0.2s ease;\n}\n.back-btn:hover {\n  color: #008060;\n}\n.logo-section {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 24px;\n  margin-top: 16px;\n}\n@media (min-width: 768px) {\n  .logo-section {\n    margin-bottom: 32px;\n    margin-top: 20px;\n  }\n}\n.logo-circle {\n  width: 64px;\n  height: 64px;\n  border-radius: 20px;\n  background:\n    linear-gradient(\n      135deg,\n      #008060 0%,\n      #004C3F 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 8px 24px rgba(232, 82, 26, 0.25);\n}\n@media (min-width: 768px) {\n  .logo-circle {\n    width: 72px;\n    height: 72px;\n    border-radius: 24px;\n  }\n}\n.logo-icon {\n  font-size: 32px;\n  color: white;\n}\n@media (min-width: 768px) {\n  .logo-icon {\n    font-size: 36px;\n  }\n}\n.header-section {\n  text-align: center;\n  margin-bottom: 32px;\n}\n@media (min-width: 768px) {\n  .header-section {\n    margin-bottom: 40px;\n  }\n}\n.title {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary, #111827);\n  margin: 0 0 12px;\n  line-height: 1.3;\n  letter-spacing: -0.5px;\n}\n@media (min-width: 768px) {\n  .title {\n    font-size: 28px;\n  }\n}\n.subtitle {\n  font-size: 14px;\n  color: var(--text-secondary, #6b7280);\n  margin: 0;\n  line-height: 1.6;\n}\n@media (min-width: 768px) {\n  .subtitle {\n    font-size: 15px;\n  }\n}\n.subtitle strong {\n  font-weight: 600;\n  color: var(--text-primary, #111827);\n}\n.otp-container {\n  display: flex;\n  gap: 8px;\n  justify-content: center;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .otp-container {\n    gap: 12px;\n    margin-bottom: 32px;\n  }\n}\n.otp-input {\n  width: 48px;\n  height: 56px;\n  border-radius: var(--input-radius, 8px);\n  border: 1px solid var(--input-border, #C9D6DF);\n  background: var(--input-bg, #fff);\n  color: var(--text-primary, #111827);\n  font-size: 24px;\n  font-weight: 600;\n  text-align: center;\n  outline: none;\n  transition: var(--input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n  caret-color: var(--input-border-focus, #008060);\n}\n@media (min-width: 768px) {\n  .otp-input {\n    width: 52px;\n    height: 64px;\n    font-size: 28px;\n  }\n}\n.otp-input:hover {\n  border-color: var(--input-border-hover, #A7BAC7);\n}\n.otp-input:focus {\n  border-color: var(--input-border-focus, #008060);\n  box-shadow: var(--input-focus-ring, 0 0 0 3px rgba(0, 128, 96, 0.12));\n}\n.otp-input:not(:placeholder-shown) {\n  border-color: #008060;\n}\n.otp-input::placeholder {\n  color: transparent;\n}\n.timer-section {\n  text-align: center;\n  margin-bottom: 24px;\n}\n@media (min-width: 768px) {\n  .timer-section {\n    margin-bottom: 32px;\n  }\n}\n.timer-text {\n  font-size: 13px;\n  color: var(--text-muted, #9ca3af);\n  margin: 0;\n}\n@media (min-width: 768px) {\n  .timer-text {\n    font-size: 14px;\n  }\n}\n.timer-value {\n  font-weight: 700;\n  color: #008060;\n}\n.resend-btn {\n  font-size: 14px;\n  font-weight: 600;\n  color: #008060;\n  text-transform: none;\n}\n@media (min-width: 768px) {\n  .resend-btn {\n    font-size: 15px;\n  }\n}\n.verify-btn {\n  width: 100%;\n  height: 52px;\n  border-radius: 14px;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: 0.3px;\n  text-transform: none;\n  transition: all 0.25s ease;\n}\n@media (min-width: 768px) {\n  .verify-btn {\n    height: 56px;\n    font-size: 17px;\n    border-radius: 16px;\n  }\n}\n.verify-btn:not([disabled]) {\n  background: #008060;\n  box-shadow: 0 4px 16px rgba(232, 82, 26, 0.3);\n}\n.verify-btn:not([disabled]):hover {\n  background: #004C3F;\n  box-shadow: 0 6px 20px rgba(232, 82, 26, 0.4);\n  transform: translateY(-1px);\n}\n.verify-btn:not([disabled]):active {\n  transform: translateY(0);\n}\n.verify-btn:disabled {\n  opacity: 0.6;\n}\n.verify-btn .spinner {\n  margin-right: 8px;\n}\n::ng-deep .snack-success {\n  background: #22c55e !important;\n  color: white !important;\n  border-radius: 12px;\n}\n::ng-deep .snack-error {\n  background: #ef4444 !important;\n  color: white !important;\n  border-radius: 12px;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.auth-card {\n  animation: fadeIn 0.4s ease-out;\n}\n/*# sourceMappingURL=verify-otp.component.css.map */\n'] }]
  }], null, { otp0: [{
    type: ViewChild,
    args: ["otp0"]
  }], otp1: [{
    type: ViewChild,
    args: ["otp1"]
  }], otp2: [{
    type: ViewChild,
    args: ["otp2"]
  }], otp3: [{
    type: ViewChild,
    args: ["otp3"]
  }], otp4: [{
    type: ViewChild,
    args: ["otp4"]
  }], otp5: [{
    type: ViewChild,
    args: ["otp5"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerifyOtpComponent, { className: "VerifyOtpComponent", filePath: "src/app/features/auth/pages/verify-otp/verify-otp.component.ts", lineNumber: 33 });
})();
export {
  VerifyOtpComponent
};
//# debugId=ab4cb0c6-590a-5b48-a548-70b018dfeea5
//# sourceMappingURL=chunk-M5JP35VP.js.map
