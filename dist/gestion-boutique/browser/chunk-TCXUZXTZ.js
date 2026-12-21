import {
  COVER_COLORS,
  DEFAULT_COVER_COLOR,
  DEFAULT_SHOP_LOGO,
  SHOP_LOGOS
} from "./chunk-3D3V3IGD.js";
import {
  AuthShellComponent
} from "./chunk-UXTAAH62.js";
import {
  PhoneInputComponent,
  phoneNumberValidator
} from "./chunk-6XFF7HIV.js";
import "./chunk-K4ZB6ZON.js";
import {
  toSignal
} from "./chunk-Z5BC34SG.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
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
  Input,
  Output,
  ViewChild,
  computed,
  inject,
  input,
  model,
  output,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/features/auth/components/form-stepper/form-stepper.component.ts
var _forTrack0 = ($index, $item) => $item.title;
function FormStepperComponent_For_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function FormStepperComponent_For_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const step_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(step_r4.icon);
  }
}
function FormStepperComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 8)(1, "button", 9);
    \u0275\u0275listener("click", function FormStepperComponent_For_10_Template_button_click_1_listener() {
      const \u0275$index_17_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.select.emit(\u0275$index_17_r2));
    });
    \u0275\u0275conditionalCreate(2, FormStepperComponent_For_10_Conditional_2_Template, 2, 0, "mat-icon")(3, FormStepperComponent_For_10_Conditional_3_Template, 2, 1, "mat-icon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 10);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const step_r4 = ctx.$implicit;
    const \u0275$index_17_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("is-done", \u0275$index_17_r2 < ctx_r2.current())("is-current", \u0275$index_17_r2 === ctx_r2.current());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", \u0275$index_17_r2 > ctx_r2.reached() || \u0275$index_17_r2 === ctx_r2.current());
    \u0275\u0275attribute("aria-current", \u0275$index_17_r2 === ctx_r2.current() ? "step" : null)("aria-label", "\xC9tape " + (\u0275$index_17_r2 + 1) + " : " + step_r4.title + (\u0275$index_17_r2 < ctx_r2.current() ? " (termin\xE9e)" : ""));
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_17_r2 < ctx_r2.current() ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(step_r4.shortTitle);
  }
}
var FormStepperComponent = class _FormStepperComponent {
  constructor() {
    this.steps = input.required(
      ...ngDevMode ? [{ debugName: "steps" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.current = input.required(
      ...ngDevMode ? [{ debugName: "current" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reached = input(
      0,
      ...ngDevMode ? [{ debugName: "reached" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.select = output();
    this.progress = computed(
      () => {
        const count = this.steps().length;
        return count > 1 ? this.current() / (count - 1) * 100 : 100;
      },
      ...ngDevMode ? [{ debugName: "progress" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function FormStepperComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FormStepperComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FormStepperComponent, selectors: [["app-form-stepper"]], inputs: { steps: [1, "steps"], current: [1, "current"], reached: [1, "reached"] }, outputs: { select: "select" }, decls: 11, vars: 7, consts: [["aria-label", "Progression de l'inscription", 1, "stepper"], [1, "stepper-caption"], [1, "stepper-caption-title"], [1, "stepper-body"], ["aria-hidden", "true", 1, "stepper-track"], [1, "stepper-fill"], [1, "stepper-list"], [1, "stepper-item", 3, "is-done", "is-current"], [1, "stepper-item"], ["type", "button", 1, "stepper-dot", 3, "click", "disabled"], [1, "stepper-label"]], template: function FormStepperComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav", 0)(1, "p", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementStart(3, "span", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 3)(6, "div", 4);
        \u0275\u0275element(7, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "ol", 6);
        \u0275\u0275repeaterCreate(9, FormStepperComponent_For_10_Template, 6, 9, "li", 7, _forTrack0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2(" \xC9tape ", ctx.current() + 1, " sur ", ctx.steps().length, " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("\xB7 ", ctx.steps()[ctx.current()].title);
        \u0275\u0275advance();
        \u0275\u0275styleProp("--%NS%step-count", ctx.steps().length);
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("width", ctx.progress(), "%");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.steps());
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.stepper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.stepper-caption[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--%NS%primary, #008060);\n  margin: 0 0 14px;\n  letter-spacing: 0.2px;\n}\n.stepper-caption-title[_ngcontent-%COMP%] {\n  color: var(--%NS%text-secondary);\n  font-weight: 600;\n}\n.stepper-body[_ngcontent-%COMP%] {\n  --%NS%dot: 38px;\n  position: relative;\n}\n.stepper-track[_ngcontent-%COMP%] {\n  position: absolute;\n  left: calc(50% / var(--%NS%step-count, 4));\n  right: calc(50% / var(--%NS%step-count, 4));\n  top: calc(var(--%NS%dot) / 2 - 1.5px);\n  height: 3px;\n  border-radius: 2px;\n  background: #E3ECE8;\n}\n.stepper-fill[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: var(--%NS%primary, #008060);\n  transition: width 0.3s ease;\n}\n.stepper-list[_ngcontent-%COMP%] {\n  position: relative;\n  list-style: none;\n  display: grid;\n  grid-template-columns: repeat(var(--%NS%step-count, 4), minmax(0, 1fr));\n}\n.stepper-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.stepper-dot[_ngcontent-%COMP%] {\n  width: var(--%NS%dot);\n  height: var(--%NS%dot);\n  border-radius: 50%;\n  border: 2px solid #D5E7E0;\n  background: #fff;\n  color: #8FB3A6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.stepper-dot[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.stepper-dot[_ngcontent-%COMP%]:not(:disabled) {\n  cursor: pointer;\n}\n.stepper-dot[_ngcontent-%COMP%]:not(:disabled):hover {\n  box-shadow: 0 0 0 5px rgba(0, 128, 96, 0.12);\n}\n.stepper-dot[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 4px rgba(0, 128, 96, 0.3);\n}\n.stepper-dot[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n}\n.stepper-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--%NS%text-muted);\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 100%;\n}\n.is-done[_ngcontent-%COMP%]   .stepper-dot[_ngcontent-%COMP%] {\n  background: var(--%NS%primary, #008060);\n  border-color: var(--%NS%primary, #008060);\n  color: #fff;\n}\n.is-done[_ngcontent-%COMP%]   .stepper-label[_ngcontent-%COMP%] {\n  color: var(--%NS%text-secondary);\n}\n.is-current[_ngcontent-%COMP%]   .stepper-dot[_ngcontent-%COMP%] {\n  border-color: var(--%NS%primary, #008060);\n  color: var(--%NS%primary, #008060);\n  background: #E4F4EE;\n  box-shadow: 0 0 0 5px rgba(0, 128, 96, 0.12);\n}\n.is-current[_ngcontent-%COMP%]   .stepper-label[_ngcontent-%COMP%] {\n  color: var(--%NS%primary-dark, #004C3F);\n}\n@media (max-width: 479px) {\n  .stepper-body[_ngcontent-%COMP%] {\n    --%NS%dot: 32px;\n  }\n  .stepper-dot[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 16px;\n    width: 16px;\n    height: 16px;\n  }\n  .stepper-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .stepper-fill[_ngcontent-%COMP%], \n   .stepper-dot[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=form-stepper.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FormStepperComponent, [{
    type: Component,
    args: [{ selector: "app-form-stepper", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<nav class="stepper" aria-label="Progression de l'inscription">
  <p class="stepper-caption">
    \xC9tape {{ current() + 1 }} sur {{ steps().length }}
    <span class="stepper-caption-title">\xB7 {{ steps()[current()].title }}</span>
  </p>

  <div class="stepper-body" [style.--step-count]="steps().length">
  <div class="stepper-track" aria-hidden="true">
    <span class="stepper-fill" [style.width.%]="progress()"></span>
  </div>

  <ol class="stepper-list">
    @for (step of steps(); track step.title; let i = $index) {
      <li class="stepper-item"
        [class.is-done]="i < current()"
        [class.is-current]="i === current()">
        <button type="button" class="stepper-dot"
          [disabled]="i > reached() || i === current()"
          [attr.aria-current]="i === current() ? 'step' : null"
          [attr.aria-label]="'\xC9tape ' + (i + 1) + ' : ' + step.title + (i < current() ? ' (termin\xE9e)' : '')"
          (click)="select.emit(i)">
          @if (i < current()) {
            <mat-icon>check</mat-icon>
          } @else {
            <mat-icon>{{ step.icon }}</mat-icon>
          }
        </button>
        <span class="stepper-label">{{ step.shortTitle }}</span>
      </li>
    }
  </ol>
  </div>
</nav>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/components/form-stepper/form-stepper.component.scss */\n:host {\n  display: block;\n}\n.stepper {\n  position: relative;\n}\n.stepper-caption {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--primary, #008060);\n  margin: 0 0 14px;\n  letter-spacing: 0.2px;\n}\n.stepper-caption-title {\n  color: var(--text-secondary);\n  font-weight: 600;\n}\n.stepper-body {\n  --dot: 38px;\n  position: relative;\n}\n.stepper-track {\n  position: absolute;\n  left: calc(50% / var(--step-count, 4));\n  right: calc(50% / var(--step-count, 4));\n  top: calc(var(--dot) / 2 - 1.5px);\n  height: 3px;\n  border-radius: 2px;\n  background: #E3ECE8;\n}\n.stepper-fill {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: var(--primary, #008060);\n  transition: width 0.3s ease;\n}\n.stepper-list {\n  position: relative;\n  list-style: none;\n  display: grid;\n  grid-template-columns: repeat(var(--step-count, 4), minmax(0, 1fr));\n}\n.stepper-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.stepper-dot {\n  width: var(--dot);\n  height: var(--dot);\n  border-radius: 50%;\n  border: 2px solid #D5E7E0;\n  background: #fff;\n  color: #8FB3A6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition:\n    background 0.2s ease,\n    border-color 0.2s ease,\n    color 0.2s ease,\n    box-shadow 0.2s ease;\n}\n.stepper-dot mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.stepper-dot:not(:disabled) {\n  cursor: pointer;\n}\n.stepper-dot:not(:disabled):hover {\n  box-shadow: 0 0 0 5px rgba(0, 128, 96, 0.12);\n}\n.stepper-dot:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 4px rgba(0, 128, 96, 0.3);\n}\n.stepper-dot:disabled {\n  cursor: default;\n}\n.stepper-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 100%;\n}\n.is-done .stepper-dot {\n  background: var(--primary, #008060);\n  border-color: var(--primary, #008060);\n  color: #fff;\n}\n.is-done .stepper-label {\n  color: var(--text-secondary);\n}\n.is-current .stepper-dot {\n  border-color: var(--primary, #008060);\n  color: var(--primary, #008060);\n  background: #E4F4EE;\n  box-shadow: 0 0 0 5px rgba(0, 128, 96, 0.12);\n}\n.is-current .stepper-label {\n  color: var(--primary-dark, #004C3F);\n}\n@media (max-width: 479px) {\n  .stepper-body {\n    --dot: 32px;\n  }\n  .stepper-dot mat-icon {\n    font-size: 16px;\n    width: 16px;\n    height: 16px;\n  }\n  .stepper-label {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .stepper-fill,\n  .stepper-dot {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=form-stepper.component.css.map */\n'] }]
  }], null, { steps: [{ type: Input, args: [{ isSignal: true, alias: "steps", required: true }] }], current: [{ type: Input, args: [{ isSignal: true, alias: "current", required: true }] }], reached: [{ type: Input, args: [{ isSignal: true, alias: "reached", required: false }] }], select: [{ type: Output, args: ["select"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FormStepperComponent, { className: "FormStepperComponent", filePath: "src/app/features/auth/components/form-stepper/form-stepper.component.ts", lineNumber: 23 });
})();

// src/app/features/auth/components/password-strength/password-strength.ts
var LABELS = {
  0: "",
  1: "Faible",
  2: "Moyen",
  3: "Bon",
  4: "Excellent"
};
function passwordStrength(password) {
  const value = password ?? "";
  if (!value)
    return { level: 0, label: LABELS[0] };
  if (value.length < 6)
    return { level: 1, label: LABELS[1] };
  let points = 0;
  if (value.length >= 8)
    points++;
  if (value.length >= 12)
    points++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value))
    points++;
  if (/\d/.test(value))
    points++;
  if (/[^A-Za-z0-9]/.test(value))
    points++;
  const level = points <= 1 ? 1 : points === 2 ? 2 : points === 3 ? 3 : 4;
  return { level, label: LABELS[level] };
}

// src/app/features/auth/components/password-strength/password-strength.component.ts
function PasswordStrengthComponent_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElement(0, "span", 5);
  }
  if (rf & 2) {
    const i_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("on", i_r1 <= ctx_r1.strength().level);
  }
}
function PasswordStrengthComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275repeaterCreate(2, PasswordStrengthComponent_Conditional_0_For_3_Template, 1, 2, "span", 2, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 3);
    \u0275\u0275text(5, "Robustesse : ");
    \u0275\u0275domElementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()()();
    \u0275\u0275domElementStart(8, "p", 4);
    \u0275\u0275text(9, "Conseil : 8 caract\xE8res ou plus, avec majuscules, chiffres et symboles.");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("data-level", ctx_r1.strength().level);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.segments);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.strength().label);
  }
}
var PasswordStrengthComponent = class _PasswordStrengthComponent {
  constructor() {
    this.password = input(
      "",
      ...ngDevMode ? [{ debugName: "password" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.strength = computed(
      () => passwordStrength(this.password()),
      ...ngDevMode ? [{ debugName: "strength" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.segments = [1, 2, 3, 4];
  }
  static {
    this.\u0275fac = function PasswordStrengthComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PasswordStrengthComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PasswordStrengthComponent, selectors: [["app-password-strength"]], inputs: { password: [1, "password"] }, decls: 1, vars: 1, consts: [[1, "ps"], ["aria-hidden", "true", 1, "ps-bars"], [1, "ps-bar", 3, "on"], ["aria-live", "polite", 1, "ps-label"], [1, "ps-tip"], [1, "ps-bar"]], template: function PasswordStrengthComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, PasswordStrengthComponent_Conditional_0_Template, 10, 2);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.strength().level > 0 ? 0 : -1);
      }
    }, styles: ['\n[_nghost-%COMP%] {\n  display: block;\n}\n.ps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.ps-bars[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 5px;\n}\n.ps-bar[_ngcontent-%COMP%] {\n  height: 5px;\n  border-radius: 3px;\n  background: #E3ECE8;\n  transition: background 0.2s ease;\n}\n.ps-label[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--%NS%text-secondary);\n  white-space: nowrap;\n}\n.ps-tip[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 12px;\n  color: var(--%NS%text-muted);\n}\n[data-level="1"][_ngcontent-%COMP%]   .ps-bar.on[_ngcontent-%COMP%] {\n  background: #E53935;\n}\n[data-level="2"][_ngcontent-%COMP%]   .ps-bar.on[_ngcontent-%COMP%] {\n  background: #FB8C00;\n}\n[data-level="3"][_ngcontent-%COMP%]   .ps-bar.on[_ngcontent-%COMP%] {\n  background: #43A047;\n}\n[data-level="4"][_ngcontent-%COMP%]   .ps-bar.on[_ngcontent-%COMP%] {\n  background: #00805F;\n}\n/*# sourceMappingURL=password-strength.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PasswordStrengthComponent, [{
    type: Component,
    args: [{ selector: "app-password-strength", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: `
    @if (strength().level > 0) {
      <div class="ps" [attr.data-level]="strength().level">
        <div class="ps-bars" aria-hidden="true">
          @for (i of segments; track i) {
            <span class="ps-bar" [class.on]="i <= strength().level"></span>
          }
        </div>
        <span class="ps-label" aria-live="polite">Robustesse : <strong>{{ strength().label }}</strong></span>
      </div>
      <p class="ps-tip">Conseil : 8 caract\xE8res ou plus, avec majuscules, chiffres et symboles.</p>
    }
  `, styles: ['/* angular:styles/component:scss;19ac86858c799f5e;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\auth\\components\\password-strength\\password-strength.component.ts */\n:host {\n  display: block;\n}\n.ps {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.ps-bars {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 5px;\n}\n.ps-bar {\n  height: 5px;\n  border-radius: 3px;\n  background: #E3ECE8;\n  transition: background 0.2s ease;\n}\n.ps-label {\n  font-size: 12.5px;\n  color: var(--text-secondary);\n  white-space: nowrap;\n}\n.ps-tip {\n  margin: 6px 0 0;\n  font-size: 12px;\n  color: var(--text-muted);\n}\n[data-level="1"] .ps-bar.on {\n  background: #E53935;\n}\n[data-level="2"] .ps-bar.on {\n  background: #FB8C00;\n}\n[data-level="3"] .ps-bar.on {\n  background: #43A047;\n}\n[data-level="4"] .ps-bar.on {\n  background: #00805F;\n}\n/*# sourceMappingURL=password-strength.component.css.map */\n'] }]
  }], null, { password: [{ type: Input, args: [{ isSignal: true, alias: "password", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PasswordStrengthComponent, { className: "PasswordStrengthComponent", filePath: "src/app/features/auth/components/password-strength/password-strength.component.ts", lineNumber: 35 });
})();

// src/app/features/auth/components/shop-appearance-picker/shop-appearance-picker.component.ts
function ShopAppearancePickerComponent_Conditional_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function ShopAppearancePickerComponent_Conditional_14_For_2_Template_button_click_0_listener() {
      const logo_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.emoji.set(logo_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const logo_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r2.emoji() === logo_r2);
    \u0275\u0275attribute("aria-checked", ctx_r2.emoji() === logo_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(logo_r2);
  }
}
function ShopAppearancePickerComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275repeaterCreate(1, ShopAppearancePickerComponent_Conditional_14_For_2_Template, 2, 4, "button", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.shopLogos);
  }
}
function ShopAppearancePickerComponent_Conditional_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 15);
    \u0275\u0275elementStart(1, "span", 16)(2, "mat-icon");
    \u0275\u0275text(3, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Changer l'image");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("src", ctx);
  }
}
function ShopAppearancePickerComponent_Conditional_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 17);
    \u0275\u0275text(1, "add_photo_alternate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 18);
    \u0275\u0275text(3, "Choisir une image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 19);
    \u0275\u0275text(5, "PNG, JPG, WebP \u2014 2 Mo maximum");
    \u0275\u0275elementEnd();
  }
}
function ShopAppearancePickerComponent_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Sans image, l'ic\xF4ne ", ctx_r2.emoji(), " sera utilis\xE9e.");
  }
}
function ShopAppearancePickerComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 12);
    \u0275\u0275conditionalCreate(1, ShopAppearancePickerComponent_Conditional_15_Conditional_1_Template, 5, 1)(2, ShopAppearancePickerComponent_Conditional_15_Conditional_2_Template, 6, 0);
    \u0275\u0275elementStart(3, "input", 13);
    \u0275\u0275listener("change", function ShopAppearancePickerComponent_Conditional_15_Template_input_change_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onFileChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, ShopAppearancePickerComponent_Conditional_15_Conditional_4_Template, 2, 1, "p", 14);
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("has-image", ctx_r2.uploadedLogo());
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.uploadedLogo()) ? 1 : 2, tmp_2_0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.uploadedLogo() && !ctx_r2.uploadError() ? 4 : -1);
  }
}
function ShopAppearancePickerComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function ShopAppearancePickerComponent_For_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function ShopAppearancePickerComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function ShopAppearancePickerComponent_For_22_Template_button_click_0_listener() {
      const c_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.color.set(c_r6));
    });
    \u0275\u0275conditionalCreate(1, ShopAppearancePickerComponent_For_22_Conditional_1_Template, 2, 0, "mat-icon");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", c_r6);
    \u0275\u0275classProp("selected", ctx_r2.color() === c_r6);
    \u0275\u0275attribute("aria-checked", ctx_r2.color() === c_r6)("aria-label", "Couleur " + c_r6);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.color() === c_r6 ? 1 : -1);
  }
}
var MAX_LOGO_BYTES = 2 * 1024 * 1024;
var ShopAppearancePickerComponent = class _ShopAppearancePickerComponent {
  constructor() {
    this.coverColors = COVER_COLORS;
    this.shopLogos = SHOP_LOGOS;
    this.mode = model.required(
      ...ngDevMode ? [{ debugName: "mode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.emoji = model.required(
      ...ngDevMode ? [{ debugName: "emoji" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploadedLogo = model.required(
      ...ngDevMode ? [{ debugName: "uploadedLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.color = model.required(
      ...ngDevMode ? [{ debugName: "color" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploadError = signal(
      null,
      ...ngDevMode ? [{ debugName: "uploadError" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  setMode(mode) {
    this.mode.set(mode);
    this.uploadError.set(null);
    if (mode === "emoji")
      this.uploadedLogo.set(null);
  }
  onFileChange(event) {
    const input2 = event.target;
    const file = input2.files?.[0];
    input2.value = "";
    if (!file)
      return;
    if (!file.type.startsWith("image/")) {
      this.uploadError.set("Choisissez une image (PNG, JPG ou WebP).");
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      this.uploadError.set("Image trop lourde : 2 Mo maximum.");
      return;
    }
    this.uploadError.set(null);
    const reader = new FileReader();
    reader.onload = () => this.uploadedLogo.set(reader.result);
    reader.onerror = () => this.uploadError.set("Impossible de lire cette image, essayez-en une autre.");
    reader.readAsDataURL(file);
  }
  static {
    this.\u0275fac = function ShopAppearancePickerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopAppearancePickerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShopAppearancePickerComponent, selectors: [["app-shop-appearance-picker"]], inputs: { mode: [1, "mode"], emoji: [1, "emoji"], uploadedLogo: [1, "uploadedLogo"], color: [1, "color"] }, outputs: { mode: "modeChange", emoji: "emojiChange", uploadedLogo: "uploadedLogoChange", color: "colorChange" }, decls: 23, vars: 8, consts: [[1, "picker-block"], ["id", "logo-label", 1, "picker-label"], [1, "picker-optional"], ["role", "tablist", "aria-labelledby", "logo-label", 1, "mode-tabs"], ["type", "button", "role", "tab", 1, "mode-tab", 3, "click"], ["role", "radiogroup", "aria-label", "Ic\xF4ne de la boutique", 1, "emoji-grid"], ["role", "alert", 1, "picker-error"], [1, "picker-label"], ["role", "radiogroup", "aria-label", "Couleur de la boutique", 1, "color-grid"], ["type", "button", "role", "radio", 1, "color-btn", 3, "selected", "background"], ["type", "button", "role", "radio", 1, "emoji-btn", 3, "selected"], ["type", "button", "role", "radio", 1, "emoji-btn", 3, "click"], [1, "upload-zone"], ["type", "file", "accept", "image/*", 1, "visually-hidden", 3, "change"], [1, "picker-hint"], ["alt", "Aper\xE7u du logo", 1, "upload-preview", 3, "src"], [1, "upload-change"], [1, "upload-icon"], [1, "upload-text"], [1, "upload-hint"], ["type", "button", "role", "radio", 1, "color-btn", 3, "click"]], template: function ShopAppearancePickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "p", 1);
        \u0275\u0275text(2, "Logo de la boutique ");
        \u0275\u0275elementStart(3, "span", 2);
        \u0275\u0275text(4, "(facultatif)");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 3)(6, "button", 4);
        \u0275\u0275listener("click", function ShopAppearancePickerComponent_Template_button_click_6_listener() {
          return ctx.setMode("emoji");
        });
        \u0275\u0275elementStart(7, "mat-icon");
        \u0275\u0275text(8, "emoji_emotions");
        \u0275\u0275elementEnd();
        \u0275\u0275text(9, " Ic\xF4ne ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "button", 4);
        \u0275\u0275listener("click", function ShopAppearancePickerComponent_Template_button_click_10_listener() {
          return ctx.setMode("upload");
        });
        \u0275\u0275elementStart(11, "mat-icon");
        \u0275\u0275text(12, "upload");
        \u0275\u0275elementEnd();
        \u0275\u0275text(13, " Image ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(14, ShopAppearancePickerComponent_Conditional_14_Template, 3, 0, "div", 5)(15, ShopAppearancePickerComponent_Conditional_15_Template, 5, 4);
        \u0275\u0275conditionalCreate(16, ShopAppearancePickerComponent_Conditional_16_Template, 2, 1, "p", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 0)(18, "p", 7);
        \u0275\u0275text(19, "Couleur de la boutique");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "div", 8);
        \u0275\u0275repeaterCreate(21, ShopAppearancePickerComponent_For_22_Template, 2, 7, "button", 9, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance(6);
        \u0275\u0275classProp("active", ctx.mode() === "emoji");
        \u0275\u0275attribute("aria-selected", ctx.mode() === "emoji");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.mode() === "upload");
        \u0275\u0275attribute("aria-selected", ctx.mode() === "upload");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.mode() === "emoji" ? 14 : 15);
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_5_0 = ctx.uploadError()) ? 16 : -1, tmp_5_0);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.coverColors);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n[_nghost-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n[_nghost-%COMP%] {\n}\n.picker-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.picker-label[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--%NS%text-primary);\n}\n.picker-optional[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--%NS%text-muted);\n}\n.picker-hint[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--%NS%text-muted);\n}\n.picker-error[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #C62828;\n}\n.mode-tabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4px;\n  padding: 4px;\n  border-radius: 14px;\n  background: #EEF5F2;\n}\n.mode-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 40px;\n  border: none;\n  border-radius: 10px;\n  background: transparent;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--%NS%text-secondary);\n  cursor: pointer;\n  transition:\n    background 0.18s ease,\n    color 0.18s ease,\n    box-shadow 0.18s ease;\n}\n.mode-tab[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.mode-tab[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%primary);\n}\n.mode-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 1px;\n}\n.mode-tab.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: var(--%NS%primary-dark, #004C3F);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);\n}\n.emoji-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));\n  gap: 6px;\n}\n.emoji-btn[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  min-height: 44px;\n  border: 1.5px solid #E3ECE8;\n  border-radius: 12px;\n  background: #fff;\n  font-size: 22px;\n  line-height: 1;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    transform 0.1s ease;\n}\n.emoji-btn[_ngcontent-%COMP%]:hover {\n  border-color: #B5D8CB;\n}\n.emoji-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 1px;\n}\n.emoji-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%primary);\n  background: #E4F4EE;\n  transform: scale(1.04);\n}\n.upload-zone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 118px;\n  padding: 18px;\n  border: 2px dashed #C9DFD6;\n  border-radius: 16px;\n  background: #F7FBF9;\n  cursor: pointer;\n  text-align: center;\n  transition: border-color 0.18s ease, background 0.18s ease;\n}\n.upload-zone[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary);\n  background: #F1FAF6;\n}\n.upload-zone[_ngcontent-%COMP%]:focus-within {\n  outline: 3px solid rgba(0, 128, 96, 0.25);\n  outline-offset: 2px;\n}\n.upload-zone.has-image[_ngcontent-%COMP%] {\n  flex-direction: row;\n  justify-content: flex-start;\n  gap: 16px;\n  min-height: 0;\n  padding: 12px;\n  border-style: solid;\n  border-color: var(--%NS%primary);\n}\n.upload-icon[_ngcontent-%COMP%] {\n  font-size: 34px;\n  width: 34px;\n  height: 34px;\n  color: #7FAE9E;\n}\n.upload-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--%NS%primary-dark, #004C3F);\n}\n.upload-hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--%NS%text-muted);\n}\n.upload-preview[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  border-radius: 14px;\n  object-fit: cover;\n  border: 1px solid #E3ECE8;\n  flex-shrink: 0;\n}\n.upload-change[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--%NS%primary);\n}\n.upload-change[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.visually-hidden[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n}\n.color-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));\n  gap: 8px;\n}\n.color-btn[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  min-height: 36px;\n  border: 2px solid transparent;\n  border-radius: 50%;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);\n  transition: transform 0.12s ease, box-shadow 0.12s ease;\n}\n.color-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.color-btn[_ngcontent-%COMP%]:hover {\n  transform: scale(1.08);\n}\n.color-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary-dark, #004C3F);\n  outline-offset: 2px;\n}\n.color-btn.selected[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 3px #fff, 0 0 0 5px rgba(28, 28, 30, 0.55);\n}\n/*# sourceMappingURL=shop-appearance-picker.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopAppearancePickerComponent, [{
    type: Component,
    args: [{ selector: "app-shop-appearance-picker", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="picker-block">
  <p class="picker-label" id="logo-label">Logo de la boutique <span class="picker-optional">(facultatif)</span></p>

  <div class="mode-tabs" role="tablist" aria-labelledby="logo-label">
    <button type="button" role="tab" class="mode-tab" [class.active]="mode() === 'emoji'"
      [attr.aria-selected]="mode() === 'emoji'" (click)="setMode('emoji')">
      <mat-icon>emoji_emotions</mat-icon> Ic\xF4ne
    </button>
    <button type="button" role="tab" class="mode-tab" [class.active]="mode() === 'upload'"
      [attr.aria-selected]="mode() === 'upload'" (click)="setMode('upload')">
      <mat-icon>upload</mat-icon> Image
    </button>
  </div>

  @if (mode() === 'emoji') {
    <div class="emoji-grid" role="radiogroup" aria-label="Ic\xF4ne de la boutique">
      @for (logo of shopLogos; track logo) {
        <button type="button" class="emoji-btn" role="radio"
          [class.selected]="emoji() === logo" [attr.aria-checked]="emoji() === logo"
          (click)="emoji.set(logo)">{{ logo }}</button>
      }
    </div>
  } @else {
    <label class="upload-zone" [class.has-image]="uploadedLogo()">
      @if (uploadedLogo(); as img) {
        <img [src]="img" class="upload-preview" alt="Aper\xE7u du logo" />
        <span class="upload-change"><mat-icon>edit</mat-icon> Changer l'image</span>
      } @else {
        <mat-icon class="upload-icon">add_photo_alternate</mat-icon>
        <span class="upload-text">Choisir une image</span>
        <span class="upload-hint">PNG, JPG, WebP \u2014 2 Mo maximum</span>
      }
      <input type="file" accept="image/*" class="visually-hidden" (change)="onFileChange($event)" />
    </label>
    @if (!uploadedLogo() && !uploadError()) {
      <p class="picker-hint">Sans image, l'ic\xF4ne {{ emoji() }} sera utilis\xE9e.</p>
    }
  }
  @if (uploadError(); as err) { <p class="picker-error" role="alert">{{ err }}</p> }
</div>

<div class="picker-block">
  <p class="picker-label">Couleur de la boutique</p>
  <div class="color-grid" role="radiogroup" aria-label="Couleur de la boutique">
    @for (c of coverColors; track c) {
      <button type="button" class="color-btn" role="radio"
        [class.selected]="color() === c" [attr.aria-checked]="color() === c"
        [attr.aria-label]="'Couleur ' + c"
        [style.background]="c" (click)="color.set(c)">
        @if (color() === c) { <mat-icon>check</mat-icon> }
      </button>
    }
  </div>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/components/shop-appearance-picker/shop-appearance-picker.component.scss */\n:host {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n:host p {\n  margin: 0;\n}\n:host {\n}\n.picker-block {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.picker-label {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--text-primary);\n}\n.picker-optional {\n  font-weight: 400;\n  color: var(--text-muted);\n}\n.picker-hint {\n  font-size: 12.5px;\n  color: var(--text-muted);\n}\n.picker-error {\n  font-size: 12.5px;\n  color: #C62828;\n}\n.mode-tabs {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4px;\n  padding: 4px;\n  border-radius: 14px;\n  background: #EEF5F2;\n}\n.mode-tab {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 40px;\n  border: none;\n  border-radius: 10px;\n  background: transparent;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--text-secondary);\n  cursor: pointer;\n  transition:\n    background 0.18s ease,\n    color 0.18s ease,\n    box-shadow 0.18s ease;\n}\n.mode-tab mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.mode-tab:hover {\n  color: var(--primary);\n}\n.mode-tab:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 1px;\n}\n.mode-tab.active {\n  background: #fff;\n  color: var(--primary-dark, #004C3F);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);\n}\n.emoji-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));\n  gap: 6px;\n}\n.emoji-btn {\n  aspect-ratio: 1;\n  min-height: 44px;\n  border: 1.5px solid #E3ECE8;\n  border-radius: 12px;\n  background: #fff;\n  font-size: 22px;\n  line-height: 1;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    transform 0.1s ease;\n}\n.emoji-btn:hover {\n  border-color: #B5D8CB;\n}\n.emoji-btn:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 1px;\n}\n.emoji-btn.selected {\n  border-color: var(--primary);\n  background: #E4F4EE;\n  transform: scale(1.04);\n}\n.upload-zone {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 118px;\n  padding: 18px;\n  border: 2px dashed #C9DFD6;\n  border-radius: 16px;\n  background: #F7FBF9;\n  cursor: pointer;\n  text-align: center;\n  transition: border-color 0.18s ease, background 0.18s ease;\n}\n.upload-zone:hover {\n  border-color: var(--primary);\n  background: #F1FAF6;\n}\n.upload-zone:focus-within {\n  outline: 3px solid rgba(0, 128, 96, 0.25);\n  outline-offset: 2px;\n}\n.upload-zone.has-image {\n  flex-direction: row;\n  justify-content: flex-start;\n  gap: 16px;\n  min-height: 0;\n  padding: 12px;\n  border-style: solid;\n  border-color: var(--primary);\n}\n.upload-icon {\n  font-size: 34px;\n  width: 34px;\n  height: 34px;\n  color: #7FAE9E;\n}\n.upload-text {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--primary-dark, #004C3F);\n}\n.upload-hint {\n  font-size: 12px;\n  color: var(--text-muted);\n}\n.upload-preview {\n  width: 68px;\n  height: 68px;\n  border-radius: 14px;\n  object-fit: cover;\n  border: 1px solid #E3ECE8;\n  flex-shrink: 0;\n}\n.upload-change {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--primary);\n}\n.upload-change mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.visually-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n}\n.color-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));\n  gap: 8px;\n}\n.color-btn {\n  aspect-ratio: 1;\n  min-height: 36px;\n  border: 2px solid transparent;\n  border-radius: 50%;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);\n  transition: transform 0.12s ease, box-shadow 0.12s ease;\n}\n.color-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.color-btn:hover {\n  transform: scale(1.08);\n}\n.color-btn:focus-visible {\n  outline: 2px solid var(--primary-dark, #004C3F);\n  outline-offset: 2px;\n}\n.color-btn.selected {\n  box-shadow: 0 0 0 3px #fff, 0 0 0 5px rgba(28, 28, 30, 0.55);\n}\n/*# sourceMappingURL=shop-appearance-picker.component.css.map */\n'] }]
  }], null, { mode: [{ type: Input, args: [{ isSignal: true, alias: "mode", required: true }] }, { type: Output, args: ["modeChange"] }], emoji: [{ type: Input, args: [{ isSignal: true, alias: "emoji", required: true }] }, { type: Output, args: ["emojiChange"] }], uploadedLogo: [{ type: Input, args: [{ isSignal: true, alias: "uploadedLogo", required: true }] }, { type: Output, args: ["uploadedLogoChange"] }], color: [{ type: Input, args: [{ isSignal: true, alias: "color", required: true }] }, { type: Output, args: ["colorChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShopAppearancePickerComponent, { className: "ShopAppearancePickerComponent", filePath: "src/app/features/auth/components/shop-appearance-picker/shop-appearance-picker.component.ts", lineNumber: 22 });
})();

// src/app/features/auth/components/register-review/register-review.component.ts
function RegisterReviewComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.summary().logo);
  }
}
function RegisterReviewComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.summary().logo);
  }
}
var RegisterReviewComponent = class _RegisterReviewComponent {
  constructor() {
    this.summary = input.required(
      ...ngDevMode ? [{ debugName: "summary" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.edit = output();
  }
  isImage(logo) {
    return logo.startsWith("data:") || logo.startsWith("http");
  }
  static {
    this.\u0275fac = function RegisterReviewComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RegisterReviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterReviewComponent, selectors: [["app-register-review"]], inputs: { summary: [1, "summary"] }, outputs: { edit: "edit" }, decls: 76, vars: 16, consts: [[1, "preview"], ["alt", "Logo de la boutique", 1, "preview-logo", "preview-logo--img", 3, "src"], ["aria-hidden", "true", 1, "preview-logo"], [1, "preview-text"], [1, "review-card"], [1, "review-head"], ["aria-hidden", "true"], ["type", "button", "aria-label", "Modifier la boutique et le t\xE9l\xE9phone", 1, "review-edit", 3, "click"], ["type", "button", "aria-label", "Modifier la pr\xE9sentation", 1, "review-edit", 3, "click"], [1, "swatch"], ["type", "button", "aria-label", "Modifier le mot de passe", 1, "review-edit", 3, "click"], [1, "ok"]], template: function RegisterReviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, RegisterReviewComponent_Conditional_1_Template, 1, 1, "img", 1)(2, RegisterReviewComponent_Conditional_2_Template, 2, 1, "span", 2);
        \u0275\u0275elementStart(3, "div", 3)(4, "strong");
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "span");
        \u0275\u0275text(7);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(8, "section", 4)(9, "header", 5)(10, "h3")(11, "mat-icon", 6);
        \u0275\u0275text(12, "storefront");
        \u0275\u0275elementEnd();
        \u0275\u0275text(13, " Votre boutique");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "button", 7);
        \u0275\u0275listener("click", function RegisterReviewComponent_Template_button_click_14_listener() {
          return ctx.edit.emit(0);
        });
        \u0275\u0275elementStart(15, "mat-icon");
        \u0275\u0275text(16, "edit");
        \u0275\u0275elementEnd();
        \u0275\u0275text(17, " Modifier ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "dl")(19, "div")(20, "dt");
        \u0275\u0275text(21, "Nom");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "dd");
        \u0275\u0275text(23);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div")(25, "dt");
        \u0275\u0275text(26, "T\xE9l\xE9phone");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "dd");
        \u0275\u0275text(28);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(29, "section", 4)(30, "header", 5)(31, "h3")(32, "mat-icon", 6);
        \u0275\u0275text(33, "palette");
        \u0275\u0275elementEnd();
        \u0275\u0275text(34, " Pr\xE9sentation");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "button", 8);
        \u0275\u0275listener("click", function RegisterReviewComponent_Template_button_click_35_listener() {
          return ctx.edit.emit(1);
        });
        \u0275\u0275elementStart(36, "mat-icon");
        \u0275\u0275text(37, "edit");
        \u0275\u0275elementEnd();
        \u0275\u0275text(38, " Modifier ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "dl")(40, "div")(41, "dt");
        \u0275\u0275text(42, "Description");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "dd");
        \u0275\u0275text(44);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(45, "div")(46, "dt");
        \u0275\u0275text(47, "Adresse");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "dd");
        \u0275\u0275text(49);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(50, "div")(51, "dt");
        \u0275\u0275text(52, "Couleur");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "dd");
        \u0275\u0275element(54, "span", 9);
        \u0275\u0275text(55);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(56, "section", 4)(57, "header", 5)(58, "h3")(59, "mat-icon", 6);
        \u0275\u0275text(60, "lock");
        \u0275\u0275elementEnd();
        \u0275\u0275text(61, " S\xE9curit\xE9");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(62, "button", 10);
        \u0275\u0275listener("click", function RegisterReviewComponent_Template_button_click_62_listener() {
          return ctx.edit.emit(2);
        });
        \u0275\u0275elementStart(63, "mat-icon");
        \u0275\u0275text(64, "edit");
        \u0275\u0275elementEnd();
        \u0275\u0275text(65, " Modifier ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(66, "dl")(67, "div")(68, "dt");
        \u0275\u0275text(69, "Mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(70, "dd");
        \u0275\u0275text(71, "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022 ");
        \u0275\u0275elementStart(72, "span", 11)(73, "mat-icon");
        \u0275\u0275text(74, "check_circle");
        \u0275\u0275elementEnd();
        \u0275\u0275text(75, " confirm\xE9");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("background", ctx.summary().coverColor);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isImage(ctx.summary().logo) ? 1 : 2);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.summary().name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.summary().address || "Adresse non renseign\xE9e");
        \u0275\u0275advance(16);
        \u0275\u0275textInterpolate(ctx.summary().name);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.summary().phone);
        \u0275\u0275advance(15);
        \u0275\u0275classProp("empty", !ctx.summary().description);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.summary().description || "Non renseign\xE9e");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("empty", !ctx.summary().address);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.summary().address || "Non renseign\xE9e");
        \u0275\u0275advance(5);
        \u0275\u0275styleProp("background", ctx.summary().coverColor);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.summary().coverColor);
      }
    }, dependencies: [MatIconModule, MatIcon], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n[_nghost-%COMP%]   h3[_ngcontent-%COMP%], \n[_nghost-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n[_nghost-%COMP%] {\n}\n.preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 18px;\n  border-radius: 18px;\n  color: #fff;\n  box-shadow: inset 0 -40px 60px -40px rgba(0, 0, 0, 0.25);\n}\n.preview-logo[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n}\n.preview-logo--img[_ngcontent-%COMP%] {\n  object-fit: cover;\n  border: 2px solid rgba(255, 255, 255, 0.4);\n}\n.preview-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.preview-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  overflow-wrap: anywhere;\n}\n.preview-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  opacity: 0.88;\n  overflow-wrap: anywhere;\n}\n.review-card[_ngcontent-%COMP%] {\n  border: 1px solid #E3ECE8;\n  border-radius: 16px;\n  padding: 14px 16px;\n  background: #fff;\n}\n.review-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.review-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-family: var(--%NS%font-display);\n  font-size: 14.5px;\n  font-weight: 800;\n  color: var(--%NS%primary-dark, #004C3F);\n}\n.review-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--%NS%primary);\n}\n.review-edit[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 999px;\n  background: #EEF5F2;\n  color: var(--%NS%primary-dark, #004C3F);\n  font-family: var(--%NS%font-display);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.review-edit[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.review-edit[_ngcontent-%COMP%]:hover {\n  background: #E0EFE9;\n}\n.review-edit[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%primary);\n  outline-offset: 1px;\n}\ndl[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\ndl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 110px minmax(0, 1fr);\n  gap: 10px;\n  font-size: 14px;\n}\ndt[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted);\n}\ndd[_ngcontent-%COMP%] {\n  color: var(--%NS%text-primary);\n  font-weight: 500;\n  overflow-wrap: anywhere;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\ndd.empty[_ngcontent-%COMP%] {\n  color: var(--%NS%text-muted);\n  font-style: italic;\n  font-weight: 400;\n}\n.swatch[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);\n}\n.ok[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 12.5px;\n  color: #2E7D32;\n}\n.ok[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n@media (max-width: 420px) {\n  dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1px;\n  }\n}\n/*# sourceMappingURL=register-review.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterReviewComponent, [{
    type: Component,
    args: [{ selector: "app-register-review", standalone: true, imports: [MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="preview" [style.background]="summary().coverColor">
  @if (isImage(summary().logo)) {
    <img class="preview-logo preview-logo--img" [src]="summary().logo" alt="Logo de la boutique" />
  } @else {
    <span class="preview-logo" aria-hidden="true">{{ summary().logo }}</span>
  }
  <div class="preview-text">
    <strong>{{ summary().name }}</strong>
    <span>{{ summary().address || 'Adresse non renseign\xE9e' }}</span>
  </div>
</div>

<section class="review-card">
  <header class="review-head">
    <h3><mat-icon aria-hidden="true">storefront</mat-icon> Votre boutique</h3>
    <button type="button" class="review-edit" (click)="edit.emit(0)" aria-label="Modifier la boutique et le t\xE9l\xE9phone">
      <mat-icon>edit</mat-icon> Modifier
    </button>
  </header>
  <dl>
    <div><dt>Nom</dt><dd>{{ summary().name }}</dd></div>
    <div><dt>T\xE9l\xE9phone</dt><dd>{{ summary().phone }}</dd></div>
  </dl>
</section>

<section class="review-card">
  <header class="review-head">
    <h3><mat-icon aria-hidden="true">palette</mat-icon> Pr\xE9sentation</h3>
    <button type="button" class="review-edit" (click)="edit.emit(1)" aria-label="Modifier la pr\xE9sentation">
      <mat-icon>edit</mat-icon> Modifier
    </button>
  </header>
  <dl>
    <div><dt>Description</dt><dd [class.empty]="!summary().description">{{ summary().description || 'Non renseign\xE9e' }}</dd></div>
    <div><dt>Adresse</dt><dd [class.empty]="!summary().address">{{ summary().address || 'Non renseign\xE9e' }}</dd></div>
    <div>
      <dt>Couleur</dt>
      <dd><span class="swatch" [style.background]="summary().coverColor"></span>{{ summary().coverColor }}</dd>
    </div>
  </dl>
</section>

<section class="review-card">
  <header class="review-head">
    <h3><mat-icon aria-hidden="true">lock</mat-icon> S\xE9curit\xE9</h3>
    <button type="button" class="review-edit" (click)="edit.emit(2)" aria-label="Modifier le mot de passe">
      <mat-icon>edit</mat-icon> Modifier
    </button>
  </header>
  <dl>
    <div><dt>Mot de passe</dt><dd>\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022 <span class="ok"><mat-icon>check_circle</mat-icon> confirm\xE9</span></dd></div>
  </dl>
</section>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/components/register-review/register-review.component.scss */\n:host {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n:host h3,\n:host p {\n  margin: 0;\n}\n:host {\n}\n.preview {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 18px;\n  border-radius: 18px;\n  color: #fff;\n  box-shadow: inset 0 -40px 60px -40px rgba(0, 0, 0, 0.25);\n}\n.preview-logo {\n  width: 52px;\n  height: 52px;\n  flex-shrink: 0;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.2);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 28px;\n}\n.preview-logo--img {\n  object-fit: cover;\n  border: 2px solid rgba(255, 255, 255, 0.4);\n}\n.preview-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.preview-text strong {\n  font-family: var(--font-display);\n  font-size: 17px;\n  overflow-wrap: anywhere;\n}\n.preview-text span {\n  font-size: 13px;\n  opacity: 0.88;\n  overflow-wrap: anywhere;\n}\n.review-card {\n  border: 1px solid #E3ECE8;\n  border-radius: 16px;\n  padding: 14px 16px;\n  background: #fff;\n}\n.review-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n.review-head h3 {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-family: var(--font-display);\n  font-size: 14.5px;\n  font-weight: 800;\n  color: var(--primary-dark, #004C3F);\n}\n.review-head h3 mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--primary);\n}\n.review-edit {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 36px;\n  padding: 0 12px;\n  border: none;\n  border-radius: 999px;\n  background: #EEF5F2;\n  color: var(--primary-dark, #004C3F);\n  font-family: var(--font-display);\n  font-size: 12.5px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.review-edit mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.review-edit:hover {\n  background: #E0EFE9;\n}\n.review-edit:focus-visible {\n  outline: 2px solid var(--primary);\n  outline-offset: 1px;\n}\ndl {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\ndl > div {\n  display: grid;\n  grid-template-columns: 110px minmax(0, 1fr);\n  gap: 10px;\n  font-size: 14px;\n}\ndt {\n  color: var(--text-muted);\n}\ndd {\n  color: var(--text-primary);\n  font-weight: 500;\n  overflow-wrap: anywhere;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\ndd.empty {\n  color: var(--text-muted);\n  font-style: italic;\n  font-weight: 400;\n}\n.swatch {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);\n}\n.ok {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  font-size: 12.5px;\n  color: #2E7D32;\n}\n.ok mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n@media (max-width: 420px) {\n  dl > div {\n    grid-template-columns: 1fr;\n    gap: 1px;\n  }\n}\n/*# sourceMappingURL=register-review.component.css.map */\n'] }]
  }], null, { summary: [{ type: Input, args: [{ isSignal: true, alias: "summary", required: true }] }], edit: [{ type: Output, args: ["edit"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterReviewComponent, { className: "RegisterReviewComponent", filePath: "src/app/features/auth/components/register-review/register-review.component.ts", lineNumber: 23 });
})();

// src/app/features/auth/register/register.component.ts
var _c0 = ["stepHeading"];
function RegisterComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.errorMsg());
  }
}
function RegisterComponent_Case_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function RegisterComponent_Case_14_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function RegisterComponent_Case_14_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275text(1, "Il vous servira \xE0 vous connecter et \xE0 recevoir vos commandes.");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Case_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 21)(2, "label", 22);
    \u0275\u0275text(3, "Nom de la boutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 23)(5, "mat-icon", 24);
    \u0275\u0275text(6, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 25);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, RegisterComponent_Case_14_Conditional_8_Template, 2, 1, "p", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 21)(10, "label", 27);
    \u0275\u0275text(11, "Num\xE9ro de t\xE9l\xE9phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "app-phone-input", 28);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("countryCodeChange", function RegisterComponent_Case_14_Template_app_phone_input_countryCodeChange_12_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onCountryChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, RegisterComponent_Case_14_Conditional_13_Template, 2, 1, "p", 26)(14, RegisterComponent_Case_14_Conditional_14_Template, 2, 0, "p", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_9_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("af-field--invalid", ctx_r0.nameError());
    \u0275\u0275advance(6);
    \u0275\u0275attribute("aria-invalid", !!ctx_r0.nameError());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ctx_r0.nameError()) ? 8 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275classProp("af-field--invalid", ctx_r0.phoneError());
    \u0275\u0275advance(3);
    \u0275\u0275property("defaultDialCode", ctx_r0.countryCode());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r0.phoneError()) ? 13 : 14, tmp_9_0);
  }
}
function RegisterComponent_Case_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 21)(2, "label", 30);
    \u0275\u0275text(3, "Description ");
    \u0275\u0275elementStart(4, "span", 31);
    \u0275\u0275text(5, "(facultatif)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 32)(7, "mat-icon", 24);
    \u0275\u0275text(8, "notes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "textarea", 33);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 21)(11, "label", 34);
    \u0275\u0275text(12, "Adresse ");
    \u0275\u0275elementStart(13, "span", 31);
    \u0275\u0275text(14, "(facultatif)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 23)(16, "mat-icon", 24);
    \u0275\u0275text(17, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 35);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "app-shop-appearance-picker", 36);
    \u0275\u0275twoWayListener("modeChange", function RegisterComponent_Case_15_Template_app_shop_appearance_picker_modeChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.logoMode, $event) || (ctx_r0.logoMode = $event);
      return \u0275\u0275resetView($event);
    })("emojiChange", function RegisterComponent_Case_15_Template_app_shop_appearance_picker_emojiChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.selectedLogo, $event) || (ctx_r0.selectedLogo = $event);
      return \u0275\u0275resetView($event);
    })("uploadedLogoChange", function RegisterComponent_Case_15_Template_app_shop_appearance_picker_uploadedLogoChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.uploadedLogo, $event) || (ctx_r0.uploadedLogo = $event);
      return \u0275\u0275resetView($event);
    })("colorChange", function RegisterComponent_Case_15_Template_app_shop_appearance_picker_colorChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.selectedColor, $event) || (ctx_r0.selectedColor = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275control();
    \u0275\u0275advance(9);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("mode", ctx_r0.logoMode)("emoji", ctx_r0.selectedLogo)("uploadedLogo", ctx_r0.uploadedLogo)("color", ctx_r0.selectedColor);
  }
}
function RegisterComponent_Case_16_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function RegisterComponent_Case_16_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function RegisterComponent_Case_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 21)(2, "label", 37);
    \u0275\u0275text(3, "Mot de passe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 23)(5, "mat-icon", 24);
    \u0275\u0275text(6, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 38);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 39);
    \u0275\u0275listener("click", function RegisterComponent_Case_16_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.togglePassword());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(11, RegisterComponent_Case_16_Conditional_11_Template, 2, 1, "p", 26);
    \u0275\u0275element(12, "app-password-strength", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 21)(14, "label", 41);
    \u0275\u0275text(15, "Confirmer le mot de passe");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 23)(17, "mat-icon", 24);
    \u0275\u0275text(18, "lock_reset");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 42);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 39);
    \u0275\u0275listener("click", function RegisterComponent_Case_16_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleConfirm());
    });
    \u0275\u0275elementStart(21, "mat-icon");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(23, RegisterComponent_Case_16_Conditional_23_Template, 2, 1, "p", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_18_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("af-field--invalid", ctx_r0.passwordError());
    \u0275\u0275advance(6);
    \u0275\u0275property("type", ctx_r0.showPassword() ? "text" : "password");
    \u0275\u0275attribute("aria-invalid", !!ctx_r0.passwordError());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r0.showPassword() ? "Masquer le mot de passe" : "Afficher le mot de passe")("aria-pressed", ctx_r0.showPassword());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.showPassword() ? "visibility_off" : "visibility");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = ctx_r0.passwordError()) ? 11 : -1, tmp_9_0);
    \u0275\u0275advance();
    \u0275\u0275property("password", ctx_r0.password());
    \u0275\u0275advance();
    \u0275\u0275classProp("af-field--invalid", ctx_r0.confirmError());
    \u0275\u0275advance(6);
    \u0275\u0275property("type", ctx_r0.showConfirm() ? "text" : "password");
    \u0275\u0275attribute("aria-invalid", !!ctx_r0.confirmError());
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r0.showConfirm() ? "Masquer la confirmation" : "Afficher la confirmation")("aria-pressed", ctx_r0.showConfirm());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.showConfirm() ? "visibility_off" : "visibility");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_18_0 = ctx_r0.confirmError()) ? 23 : -1, tmp_18_0);
  }
}
function RegisterComponent_Case_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-register-review", 43);
    \u0275\u0275listener("edit", function RegisterComponent_Case_17_Template_app_register_review_edit_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openStep($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("summary", ctx_r0.summary());
  }
}
function RegisterComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function RegisterComponent_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.previous());
    });
    \u0275\u0275elementStart(1, "mat-icon", 45);
    \u0275\u0275text(2, "arrow_back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 46);
    \u0275\u0275text(4, "Pr\xE9c\xE9dent");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.loading());
  }
}
function RegisterComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 17)(1, "span");
    \u0275\u0275text(2, "Continuer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 45);
    \u0275\u0275text(4, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
}
function RegisterComponent_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 47);
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "Cr\xE9ation\u2026");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 45);
    \u0275\u0275text(1, "rocket_launch");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cr\xE9er mon compte");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275conditionalCreate(1, RegisterComponent_Conditional_21_Conditional_1_Template, 3, 0)(2, RegisterComponent_Conditional_21_Conditional_2_Template, 4, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.loading());
    \u0275\u0275attribute("aria-busy", ctx_r0.loading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loading() ? 1 : 2);
  }
}
function passwordMatchValidator(control) {
  const password = control.get("password")?.value;
  const confirmPassword = control.get("confirmPassword")?.value;
  return password && confirmPassword && password !== confirmPassword ? { passwordMismatch: true } : null;
}
var REGISTER_STEPS = [
  { title: "Votre boutique", shortTitle: "Boutique", icon: "storefront" },
  { title: "Pr\xE9sentation", shortTitle: "Pr\xE9sentation", icon: "palette" },
  { title: "S\xE9curit\xE9", shortTitle: "S\xE9curit\xE9", icon: "lock" },
  { title: "V\xE9rification", shortTitle: "Validation", icon: "fact_check" }
];
var STEP_INTROS = [
  "Le nom de votre boutique et le num\xE9ro qui vous servira \xE0 vous connecter.",
  "Facultatif : aidez vos clients \xE0 vous reconna\xEEtre. Modifiable plus tard dans votre profil.",
  "Choisissez un mot de passe pour prot\xE9ger votre espace.",
  "V\xE9rifiez vos informations avant de cr\xE9er votre boutique."
];
var REVIEW_STEP = REGISTER_STEPS.length - 1;
var REVIEW_SUBMIT_GUARD_MS = 600;
var RegisterComponent = class _RegisterComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.steps = REGISTER_STEPS;
    this.reviewStep = REVIEW_STEP;
    this.countryCode = signal(
      "226",
      ...ngDevMode ? [{ debugName: "countryCode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logoMode = signal(
      "upload",
      ...ngDevMode ? [{ debugName: "logoMode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedLogo = signal(
      DEFAULT_SHOP_LOGO,
      ...ngDevMode ? [{ debugName: "selectedLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploadedLogo = signal(
      null,
      ...ngDevMode ? [{ debugName: "uploadedLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedColor = signal(
      DEFAULT_COVER_COLOR,
      ...ngDevMode ? [{ debugName: "selectedColor" }] : (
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
    this.showConfirm = signal(
      false,
      ...ngDevMode ? [{ debugName: "showConfirm" }] : (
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
    this.current = signal(
      0,
      ...ngDevMode ? [{ debugName: "current" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reached = signal(
      0,
      ...ngDevMode ? [{ debugName: "reached" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.attempted = signal(
      /* @__PURE__ */ new Set(),
      ...ngDevMode ? [{ debugName: "attempted" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reviewOpenedAt = 0;
    this.stepHeading = viewChild(
      "stepHeading",
      ...ngDevMode ? [{ debugName: "stepHeading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = this.fb.group({
      shop: this.fb.group({
        name: ["", [Validators.required, Validators.minLength(3)]],
        phone: ["", [Validators.required, phoneNumberValidator(() => this.countryCode())]]
      }),
      details: this.fb.group({
        description: [""],
        address: [""]
      }),
      security: this.fb.group({
        password: ["", [Validators.required, Validators.minLength(6)]],
        confirmPassword: ["", Validators.required]
      }, { validators: passwordMatchValidator })
    });
    this.stepGroups = [
      this.form.controls.shop,
      this.form.controls.details,
      this.form.controls.security,
      null
    ];
    this.passwordValue = toSignal(this.form.controls.security.controls.password.valueChanges, {
      initialValue: ""
    });
    this.password = computed(
      () => this.passwordValue() ?? "",
      ...ngDevMode ? [{ debugName: "password" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stepIntro = computed(
      () => STEP_INTROS[this.current()],
      ...ngDevMode ? [{ debugName: "stepIntro" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeLogo = computed(
      () => this.logoMode() === "upload" && this.uploadedLogo() ? this.uploadedLogo() : this.selectedLogo(),
      ...ngDevMode ? [{ debugName: "activeLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form.valueChanges.subscribe(() => {
      if (this.errorMsg())
        this.errorMsg.set(null);
    });
  }
  // ── Affichage des erreurs ────────────────────────────────────────────────
  showErrors(step, ctrl) {
    return ctrl.touched || this.attempted().has(step);
  }
  nameError() {
    const ctrl = this.form.controls.shop.controls.name;
    if (!ctrl.invalid || !this.showErrors(0, ctrl))
      return null;
    return ctrl.hasError("required") ? "Le nom de la boutique est requis" : "Minimum 3 caract\xE8res";
  }
  /** « Invalide » seulement après une tentative de passage, pour ne pas gêner pendant la saisie. */
  phoneError() {
    const ctrl = this.form.controls.shop.controls.phone;
    if (ctrl.hasError("taken"))
      return ctrl.getError("taken");
    if (ctrl.hasError("required") && this.showErrors(0, ctrl))
      return "Le num\xE9ro est requis";
    if (ctrl.hasError("invalidPhone") && this.attempted().has(0))
      return "Num\xE9ro invalide pour le pays s\xE9lectionn\xE9";
    return null;
  }
  passwordError() {
    const ctrl = this.form.controls.security.controls.password;
    if (!ctrl.invalid || !this.showErrors(2, ctrl))
      return null;
    return ctrl.hasError("required") ? "Le mot de passe est requis" : "Minimum 6 caract\xE8res";
  }
  confirmError() {
    const group = this.form.controls.security;
    const ctrl = group.controls.confirmPassword;
    if (!this.showErrors(2, ctrl))
      return null;
    if (ctrl.hasError("required"))
      return "Confirmez votre mot de passe";
    if (group.hasError("passwordMismatch"))
      return "Les mots de passe ne correspondent pas";
    return null;
  }
  // ── Navigation ───────────────────────────────────────────────────────────
  onCountryChange(code) {
    this.countryCode.set(code);
    this.form.controls.shop.controls.phone.updateValueAndValidity();
  }
  togglePassword() {
    this.showPassword.update((v) => !v);
  }
  toggleConfirm() {
    this.showConfirm.update((v) => !v);
  }
  /** Entrée dans un champ : passe à l'étape suivante, ou crée le compte à la dernière. */
  onSubmit() {
    if (this.current() < REVIEW_STEP)
      this.next();
    else
      this.submit();
  }
  next() {
    const step = this.current();
    if (!this.validateStep(step))
      return;
    this.goTo(step + 1);
  }
  previous() {
    if (this.current() > 0)
      this.goTo(this.current() - 1);
  }
  /** Ouvre une étape : en arrière toujours, en avant seulement si toutes les étapes précédentes sont valides. */
  openStep(target) {
    if (target < 0 || target > REVIEW_STEP || target > this.reached())
      return;
    const firstInvalid = this.firstInvalidStep();
    if (firstInvalid !== null && firstInvalid < target) {
      this.validateStep(firstInvalid);
      this.goTo(firstInvalid);
      return;
    }
    this.goTo(target);
  }
  validateStep(step) {
    const group = this.stepGroups[step];
    if (!group || group.valid)
      return true;
    this.attempted.update((set) => new Set(set).add(step));
    group.markAllAsTouched();
    return false;
  }
  firstInvalidStep() {
    const index = this.stepGroups.findIndex((group) => !!group && group.invalid);
    return index === -1 ? null : index;
  }
  goTo(step) {
    if (step === REVIEW_STEP && this.current() !== REVIEW_STEP)
      this.reviewOpenedAt = Date.now();
    this.current.set(step);
    this.reached.update((r) => Math.max(r, step));
    setTimeout(() => this.stepHeading()?.nativeElement.focus());
  }
  // ── Récapitulatif et envoi ───────────────────────────────────────────────
  summary() {
    const { shop, details } = this.form.getRawValue();
    return {
      name: shop.name ?? "",
      phone: shop.phone ? `+${this.countryCode()} ${shop.phone}` : "",
      description: details.description ?? "",
      address: details.address ?? "",
      logo: this.activeLogo(),
      coverColor: this.selectedColor()
    };
  }
  submit() {
    if (this.loading())
      return;
    if (Date.now() - this.reviewOpenedAt < REVIEW_SUBMIT_GUARD_MS)
      return;
    const firstInvalid = this.firstInvalidStep();
    if (firstInvalid !== null) {
      this.validateStep(firstInvalid);
      this.goTo(firstInvalid);
      return;
    }
    this.errorMsg.set(null);
    this.loading.set(true);
    const { shop, details, security } = this.form.getRawValue();
    this.auth.register({
      name: shop.name,
      phone: shop.phone,
      countryCode: this.countryCode(),
      password: security.password,
      description: details.description ?? "",
      logo: this.activeLogo(),
      address: details.address ?? "",
      coverColor: this.selectedColor()
    }).subscribe((result) => {
      this.loading.set(false);
      if (result.success) {
        this.router.navigate(["/categories"]);
        return;
      }
      const message = result.error ?? "Erreur lors de l'inscription";
      if (result.conflict) {
        const phone = this.form.controls.shop.controls.phone;
        phone.setErrors(__spreadProps(__spreadValues({}, phone.errors ?? {}), { taken: message }));
        this.goTo(0);
      } else {
        this.errorMsg.set(message);
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RegisterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], viewQuery: function RegisterComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.stepHeading, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, decls: 26, vars: 10, consts: [["stepHeading", ""], ["panelTitle", "Bienvenue !", "panelText", "Cr\xE9ez votre boutique en ligne en quelques minutes et recevez vos commandes directement sur WhatsApp.", "ctaQuestion", "Vous avez d\xE9j\xE0 une boutique ?", "ctaLabel", "Se connecter", "ctaLink", "/login"], [1, "register-box"], [1, "af-heading", "register-heading"], [1, "af-title"], [1, "register-stepper", 3, "select", "steps", "current", "reached"], [1, "step-intro"], ["tabindex", "-1", 1, "step-title"], [1, "step-text"], ["role", "alert", 1, "af-alert"], ["novalidate", "", 1, "af-form", 3, "ngSubmit", "formGroup"], ["formGroupName", "shop", 1, "af-form", "step-fields"], ["formGroupName", "details", 1, "af-form", "step-fields"], ["formGroupName", "security", 1, "af-form", "step-fields"], [3, "summary"], [1, "step-actions"], ["type", "button", "aria-label", "Pr\xE9c\xE9dent", 1, "af-btn", "af-btn--secondary", "step-prev", 3, "disabled"], ["type", "submit", 1, "af-btn", "af-btn--primary", "step-next"], ["type", "submit", 1, "af-btn", "af-btn--primary", "step-next", 3, "disabled"], [1, "af-switch"], ["routerLink", "/login", 1, "af-link"], [1, "af-field"], ["for", "reg-name", 1, "af-label"], [1, "af-control"], ["aria-hidden", "true", 1, "af-icon"], ["id", "reg-name", "formControlName", "name", "autocomplete", "organization", "placeholder", "Ex : Boutique Kabor\xE9 & Fils", 1, "af-input"], ["role", "alert", 1, "af-error"], ["for", "reg-phone", 1, "af-label"], ["id", "reg-phone", "formControlName", "phone", 3, "countryCodeChange", "defaultDialCode"], [1, "af-hint"], ["for", "reg-description", 1, "af-label"], [1, "af-optional"], [1, "af-control", "af-control--textarea"], ["id", "reg-description", "formControlName", "description", "rows", "2", "placeholder", "Ex : Votre boutique de confiance \xE0 Ouagadougou", 1, "af-input"], ["for", "reg-address", 1, "af-label"], ["id", "reg-address", "formControlName", "address", "autocomplete", "street-address", "placeholder", "Ex : Secteur 15, Ouagadougou", 1, "af-input"], [3, "modeChange", "emojiChange", "uploadedLogoChange", "colorChange", "mode", "emoji", "uploadedLogo", "color"], ["for", "reg-password", 1, "af-label"], ["id", "reg-password", "formControlName", "password", "autocomplete", "new-password", "placeholder", "6 caract\xE8res minimum", 1, "af-input", 3, "type"], ["type", "button", 1, "af-toggle", 3, "click"], [3, "password"], ["for", "reg-confirm", 1, "af-label"], ["id", "reg-confirm", "formControlName", "confirmPassword", "autocomplete", "new-password", "placeholder", "Saisissez-le \xE0 nouveau", 1, "af-input", 3, "type"], [3, "edit", "summary"], ["type", "button", "aria-label", "Pr\xE9c\xE9dent", 1, "af-btn", "af-btn--secondary", "step-prev", 3, "click", "disabled"], ["aria-hidden", "true"], [1, "step-prev-text"], ["aria-hidden", "true", 1, "af-spinner"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-auth-shell", 1)(1, "div", 2)(2, "header", 3)(3, "h1", 4);
        \u0275\u0275text(4, "Cr\xE9er ma boutique");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "app-form-stepper", 5);
        \u0275\u0275listener("select", function RegisterComponent_Template_app_form_stepper_select_5_listener($event) {
          return ctx.openStep($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 6)(7, "h2", 7, 0);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "p", 8);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(12, RegisterComponent_Conditional_12_Template, 5, 1, "div", 9);
        \u0275\u0275elementStart(13, "form", 10);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_13_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275conditionalCreate(14, RegisterComponent_Case_14_Template, 15, 8, "div", 11)(15, RegisterComponent_Case_15_Template, 20, 4, "div", 12)(16, RegisterComponent_Case_16_Template, 24, 17, "div", 13)(17, RegisterComponent_Case_17_Template, 1, 1, "app-register-review", 14);
        \u0275\u0275elementStart(18, "div", 15);
        \u0275\u0275conditionalCreate(19, RegisterComponent_Conditional_19_Template, 5, 1, "button", 16);
        \u0275\u0275conditionalCreate(20, RegisterComponent_Conditional_20_Template, 5, 0, "button", 17)(21, RegisterComponent_Conditional_21_Template, 3, 3, "button", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "p", 19);
        \u0275\u0275text(23, " Vous avez d\xE9j\xE0 un compte ? ");
        \u0275\u0275elementStart(24, "a", 20);
        \u0275\u0275text(25, "Se connecter");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        let tmp_8_0;
        \u0275\u0275advance(5);
        \u0275\u0275property("steps", ctx.steps)("current", ctx.current())("reached", ctx.reached());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.steps[ctx.current()].title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.stepIntro());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.errorMsg() ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_8_0 = ctx.current()) === 0 ? 14 : tmp_8_0 === 1 ? 15 : tmp_8_0 === 2 ? 16 : tmp_8_0 === 3 ? 17 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.current() > 0 ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.current() < ctx.reviewStep ? 20 : 21);
      }
    }, dependencies: [
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      FormGroupDirective,
      FormControlName,
      FormGroupName,
      RouterLink,
      MatIconModule,
      MatIcon,
      PhoneInputComponent,
      AuthShellComponent,
      FormStepperComponent,
      PasswordStrengthComponent,
      ShopAppearancePickerComponent,
      RegisterReviewComponent
    ], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  --%NS%af-green: var(--%NS%primary, #008060);\n  --%NS%af-green-hover: #006E52;\n  --%NS%af-green-dark: var(--%NS%primary-dark, #004C3F);\n  --%NS%af-green-light: #E4F4EE;\n  --%NS%af-green-soft: #F1FAF6;\n  --%NS%af-border: #D5E7E0;\n  --%NS%af-danger: #C62828;\n  --%NS%af-danger-bg: #FDECEC;\n  --%NS%af-radius: 14px;\n  --%NS%af-input-border: var(--%NS%input-border, #C9D6DF);\n  --%NS%af-input-border-hover: var(--%NS%input-border-hover, #A7BAC7);\n  --%NS%af-input-radius: var(--%NS%input-radius, 8px);\n  --%NS%af-input-icon: var(--%NS%input-icon, #94A3B0);\n  --%NS%af-input-focus-ring: var(--%NS%input-focus-ring, 0 0 0 3px rgba(0, 128, 96, .12));\n}\n.af-heading[_ngcontent-%COMP%] {\n  margin-bottom: 26px;\n}\n.af-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: var(--%NS%af-green-dark);\n}\n.af-subtitle[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  font-size: 14.5px;\n  color: var(--%NS%text-secondary);\n}\n.af-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.af-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-width: 0;\n}\n.af-label[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--%NS%text-primary);\n}\n.af-label[_ngcontent-%COMP%]   .af-optional[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--%NS%text-muted);\n}\n.af-control[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-height: 48px;\n  background: #fff;\n  border: 1px solid var(--%NS%af-input-border);\n  border-radius: var(--%NS%af-input-radius);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.af-control[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%af-input-border-hover);\n}\n.af-control[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%af-green);\n  box-shadow: var(--%NS%af-input-focus-ring);\n}\n.af-control[_ngcontent-%COMP%]:focus-within   .af-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%af-green);\n}\n.af-control--textarea[_ngcontent-%COMP%] {\n  align-items: flex-start;\n}\n.af-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-left: 14px;\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--%NS%af-input-icon);\n  transition: color 0.15s ease;\n}\n.af-control--textarea[_ngcontent-%COMP%]   .af-icon[_ngcontent-%COMP%] {\n  margin-top: 13px;\n}\n.af-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  min-height: 46px;\n  padding: 0 14px 0 10px;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--%NS%font-body);\n  font-size: 15.5px;\n  color: var(--%NS%text-primary);\n}\n.af-input[_ngcontent-%COMP%]::placeholder {\n  color: #A3B1BC;\n}\ntextarea.af-input[_ngcontent-%COMP%] {\n  padding-top: 12px;\n  padding-bottom: 12px;\n  resize: vertical;\n  min-height: 84px;\n  line-height: 1.5;\n}\n.af-toggle[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 40px;\n  height: 40px;\n  margin-right: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--%NS%af-input-icon);\n  cursor: pointer;\n}\n.af-toggle[_ngcontent-%COMP%]:hover {\n  background: #F1F5F8;\n  color: var(--%NS%af-green);\n}\n.af-toggle[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%af-green);\n  outline-offset: -2px;\n}\n.af-toggle[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-field--invalid[_ngcontent-%COMP%]   .af-control[_ngcontent-%COMP%] {\n  border-color: var(--%NS%af-danger);\n}\n.af-field--invalid[_ngcontent-%COMP%]   .af-control[_ngcontent-%COMP%]:focus-within {\n  box-shadow: 0 0 0 3px rgba(198, 40, 40, 0.1);\n}\n.af-error[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12.5px;\n  color: var(--%NS%af-danger);\n}\n.af-error[_ngcontent-%COMP%]::before {\n  content: "!";\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--%NS%af-danger);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.af-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--%NS%text-muted);\n}\n[_nghost-%COMP%]     app-phone-input .pi-input {\n  font-size: 15.5px;\n}\n[_nghost-%COMP%]     .af-field--invalid app-phone-input .pi-field {\n  border-color: var(--%NS%af-danger);\n}\n.af-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  margin-bottom: 18px;\n  border-radius: 12px;\n  background: var(--%NS%af-danger-bg);\n  color: var(--%NS%af-danger);\n  font-size: 14px;\n  line-height: 1.45;\n}\n.af-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  height: 50px;\n  padding: 0 28px;\n  border-radius: 999px;\n  border: 1.5px solid transparent;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    background 0.18s ease,\n    border-color 0.18s ease,\n    color 0.18s ease,\n    box-shadow 0.18s ease,\n    transform 0.1s ease;\n}\n.af-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 4px rgba(0, 128, 96, 0.25);\n}\n.af-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: translateY(1px);\n}\n.af-btn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.af-btn--primary[_ngcontent-%COMP%] {\n  background: var(--%NS%af-green);\n  color: #fff;\n  box-shadow: 0 6px 16px -6px rgba(0, 128, 96, 0.55);\n}\n.af-btn--%NS%primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--%NS%af-green-hover);\n}\n.af-btn--secondary[_ngcontent-%COMP%] {\n  background: #fff;\n  border-color: var(--%NS%af-border);\n  color: var(--%NS%af-green-dark);\n}\n.af-btn--%NS%secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%af-green);\n  background: var(--%NS%af-green-soft);\n}\n.af-btn--block[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.af-spinner[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2.5px solid rgba(255, 255, 255, 0.4);\n  border-top-color: #fff;\n  animation: _ngcontent-%COMP%_af-spin 0.7s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_af-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .af-spinner[_ngcontent-%COMP%] {\n    animation-duration: 1.6s;\n  }\n}\n.af-link[_ngcontent-%COMP%] {\n  color: var(--%NS%af-green);\n  font-weight: 600;\n  text-decoration: none;\n}\n.af-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.af-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%af-green);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.af-switch[_ngcontent-%COMP%] {\n  margin: 22px 0 0;\n  text-align: center;\n  font-size: 14.5px;\n  color: var(--%NS%text-secondary);\n}\n@media (max-width: 767px) {\n  .af-heading[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .af-title[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .af-input[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n  [_nghost-%COMP%]     app-phone-input .pi-input {\n    font-size: 16px;\n  }\n}\n.register-box[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 460px;\n  margin: 0 auto;\n}\n.register-heading[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.register-stepper[_ngcontent-%COMP%] {\n  margin-bottom: 26px;\n}\n.step-intro[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.step-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 19px;\n  font-weight: 800;\n  color: var(--%NS%text-primary);\n  outline: none;\n}\n.step-text[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--%NS%text-secondary);\n}\n.step-fields[_ngcontent-%COMP%] {\n  gap: 18px;\n}\n.step-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n}\n.step-actions[_ngcontent-%COMP%]   .af-btn[_ngcontent-%COMP%] {\n  padding: 0 20px;\n  white-space: nowrap;\n}\n.step-actions[_ngcontent-%COMP%]   .af-btn--secondary[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.step-actions[_ngcontent-%COMP%]   .step-next[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n}\n@media (max-width: 767px) {\n  .register-stepper[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .step-title[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n}\n@media (max-width: 420px) {\n  .step-actions[_ngcontent-%COMP%]   .step-prev[_ngcontent-%COMP%] {\n    width: 50px;\n    padding: 0;\n  }\n  .step-prev-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 359px) {\n  .step-actions[_ngcontent-%COMP%]   .step-prev[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .step-prev-text[_ngcontent-%COMP%] {\n    display: inline;\n  }\n  .step-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .step-actions[_ngcontent-%COMP%]   .af-btn[_ngcontent-%COMP%] {\n    flex: none;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=register.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterComponent, [{
    type: Component,
    args: [{ selector: "app-register", standalone: true, imports: [
      ReactiveFormsModule,
      RouterLink,
      MatIconModule,
      PhoneInputComponent,
      AuthShellComponent,
      FormStepperComponent,
      PasswordStrengthComponent,
      ShopAppearancePickerComponent,
      RegisterReviewComponent
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<app-auth-shell
  panelTitle="Bienvenue !"
  panelText="Cr\xE9ez votre boutique en ligne en quelques minutes et recevez vos commandes directement sur WhatsApp."
  ctaQuestion="Vous avez d\xE9j\xE0 une boutique ?"
  ctaLabel="Se connecter"
  ctaLink="/login">

  <div class="register-box">
    <header class="af-heading register-heading">
      <h1 class="af-title">Cr\xE9er ma boutique</h1>
    </header>

    <app-form-stepper
      class="register-stepper"
      [steps]="steps"
      [current]="current()"
      [reached]="reached()"
      (select)="openStep($event)" />

    <div class="step-intro">
      <h2 class="step-title" #stepHeading tabindex="-1">{{ steps[current()].title }}</h2>
      <p class="step-text">{{ stepIntro() }}</p>
    </div>

    @if (errorMsg()) {
      <div class="af-alert" role="alert">
        <mat-icon>error_outline</mat-icon>
        <span>{{ errorMsg() }}</span>
      </div>
    }

    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="af-form" novalidate>

      @switch (current()) {

        <!-- \u2500\u2500 \xC9tape 1 : boutique et identifiant \u2500\u2500 -->
        @case (0) {
          <div formGroupName="shop" class="af-form step-fields">
            <div class="af-field" [class.af-field--invalid]="nameError()">
              <label class="af-label" for="reg-name">Nom de la boutique</label>
              <div class="af-control">
                <mat-icon class="af-icon" aria-hidden="true">storefront</mat-icon>
                <input id="reg-name" class="af-input" formControlName="name" autocomplete="organization"
                  placeholder="Ex : Boutique Kabor\xE9 & Fils" [attr.aria-invalid]="!!nameError()" />
              </div>
              @if (nameError(); as err) { <p class="af-error" role="alert">{{ err }}</p> }
            </div>

            <div class="af-field" [class.af-field--invalid]="phoneError()">
              <label class="af-label" for="reg-phone">Num\xE9ro de t\xE9l\xE9phone</label>
              <app-phone-input
                id="reg-phone"
                formControlName="phone"
                [defaultDialCode]="countryCode()"
                (countryCodeChange)="onCountryChange($event)">
              </app-phone-input>
              @if (phoneError(); as err) {
                <p class="af-error" role="alert">{{ err }}</p>
              } @else {
                <p class="af-hint">Il vous servira \xE0 vous connecter et \xE0 recevoir vos commandes.</p>
              }
            </div>
          </div>
        }

        <!-- \u2500\u2500 \xC9tape 2 : pr\xE9sentation (facultatif) \u2500\u2500 -->
        @case (1) {
          <div formGroupName="details" class="af-form step-fields">
            <div class="af-field">
              <label class="af-label" for="reg-description">Description <span class="af-optional">(facultatif)</span></label>
              <div class="af-control af-control--textarea">
                <mat-icon class="af-icon" aria-hidden="true">notes</mat-icon>
                <textarea id="reg-description" class="af-input" formControlName="description" rows="2"
                  placeholder="Ex : Votre boutique de confiance \xE0 Ouagadougou"></textarea>
              </div>
            </div>

            <div class="af-field">
              <label class="af-label" for="reg-address">Adresse <span class="af-optional">(facultatif)</span></label>
              <div class="af-control">
                <mat-icon class="af-icon" aria-hidden="true">location_on</mat-icon>
                <input id="reg-address" class="af-input" formControlName="address" autocomplete="street-address"
                  placeholder="Ex : Secteur 15, Ouagadougou" />
              </div>
            </div>

            <app-shop-appearance-picker
              [(mode)]="logoMode"
              [(emoji)]="selectedLogo"
              [(uploadedLogo)]="uploadedLogo"
              [(color)]="selectedColor" />
          </div>
        }

        <!-- \u2500\u2500 \xC9tape 3 : mot de passe \u2500\u2500 -->
        @case (2) {
          <div formGroupName="security" class="af-form step-fields">
            <div class="af-field" [class.af-field--invalid]="passwordError()">
              <label class="af-label" for="reg-password">Mot de passe</label>
              <div class="af-control">
                <mat-icon class="af-icon" aria-hidden="true">lock</mat-icon>
                <input id="reg-password" class="af-input" [type]="showPassword() ? 'text' : 'password'"
                  formControlName="password" autocomplete="new-password" placeholder="6 caract\xE8res minimum"
                  [attr.aria-invalid]="!!passwordError()" />
                <button type="button" class="af-toggle" (click)="togglePassword()"
                  [attr.aria-label]="showPassword() ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
                  [attr.aria-pressed]="showPassword()">
                  <mat-icon>{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
              </div>
              @if (passwordError(); as err) { <p class="af-error" role="alert">{{ err }}</p> }
              <app-password-strength [password]="password()" />
            </div>

            <div class="af-field" [class.af-field--invalid]="confirmError()">
              <label class="af-label" for="reg-confirm">Confirmer le mot de passe</label>
              <div class="af-control">
                <mat-icon class="af-icon" aria-hidden="true">lock_reset</mat-icon>
                <input id="reg-confirm" class="af-input" [type]="showConfirm() ? 'text' : 'password'"
                  formControlName="confirmPassword" autocomplete="new-password" placeholder="Saisissez-le \xE0 nouveau"
                  [attr.aria-invalid]="!!confirmError()" />
                <button type="button" class="af-toggle" (click)="toggleConfirm()"
                  [attr.aria-label]="showConfirm() ? 'Masquer la confirmation' : 'Afficher la confirmation'"
                  [attr.aria-pressed]="showConfirm()">
                  <mat-icon>{{ showConfirm() ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
              </div>
              @if (confirmError(); as err) { <p class="af-error" role="alert">{{ err }}</p> }
            </div>
          </div>
        }

        <!-- \u2500\u2500 \xC9tape 4 : r\xE9capitulatif \u2500\u2500 -->
        @case (3) {
          <app-register-review [summary]="summary()" (edit)="openStep($event)" />
        }
      }

      <div class="step-actions">
        @if (current() > 0) {
          <button type="button" class="af-btn af-btn--secondary step-prev" (click)="previous()" [disabled]="loading()"
            aria-label="Pr\xE9c\xE9dent">
            <mat-icon aria-hidden="true">arrow_back</mat-icon>
            <span class="step-prev-text">Pr\xE9c\xE9dent</span>
          </button>
        }

        @if (current() < reviewStep) {
          <button type="submit" class="af-btn af-btn--primary step-next">
            <span>Continuer</span>
            <mat-icon aria-hidden="true">arrow_forward</mat-icon>
          </button>
        } @else {
          <button type="submit" class="af-btn af-btn--primary step-next"
            [disabled]="loading()" [attr.aria-busy]="loading()">
            @if (loading()) {
              <span class="af-spinner" aria-hidden="true"></span>
              <span>Cr\xE9ation\u2026</span>
            } @else {
              <mat-icon aria-hidden="true">rocket_launch</mat-icon>
              <span>Cr\xE9er mon compte</span>
            }
          </button>
        }
      </div>
    </form>

    <p class="af-switch">
      Vous avez d\xE9j\xE0 un compte ?
      <a routerLink="/login" class="af-link">Se connecter</a>
    </p>
  </div>
</app-auth-shell>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/auth/register/register.component.scss */\n:host {\n  display: block;\n  --af-green: var(--primary, #008060);\n  --af-green-hover: #006E52;\n  --af-green-dark: var(--primary-dark, #004C3F);\n  --af-green-light: #E4F4EE;\n  --af-green-soft: #F1FAF6;\n  --af-border: #D5E7E0;\n  --af-danger: #C62828;\n  --af-danger-bg: #FDECEC;\n  --af-radius: 14px;\n  --af-input-border: var(--input-border, #C9D6DF);\n  --af-input-border-hover: var(--input-border-hover, #A7BAC7);\n  --af-input-radius: var(--input-radius, 8px);\n  --af-input-icon: var(--input-icon, #94A3B0);\n  --af-input-focus-ring: var(--input-focus-ring, 0 0 0 3px rgba(0, 128, 96, .12));\n}\n.af-heading {\n  margin-bottom: 26px;\n}\n.af-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 30px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: var(--af-green-dark);\n}\n.af-subtitle {\n  margin: 6px 0 0;\n  font-size: 14.5px;\n  color: var(--text-secondary);\n}\n.af-form {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.af-field {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  min-width: 0;\n}\n.af-label {\n  margin: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--text-primary);\n}\n.af-label .af-optional {\n  font-weight: 400;\n  color: var(--text-muted);\n}\n.af-control {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-height: 48px;\n  background: #fff;\n  border: 1px solid var(--af-input-border);\n  border-radius: var(--af-input-radius);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.af-control:hover {\n  border-color: var(--af-input-border-hover);\n}\n.af-control:focus-within {\n  border-color: var(--af-green);\n  box-shadow: var(--af-input-focus-ring);\n}\n.af-control:focus-within .af-icon {\n  color: var(--af-green);\n}\n.af-control--textarea {\n  align-items: flex-start;\n}\n.af-icon {\n  flex-shrink: 0;\n  margin-left: 14px;\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  color: var(--af-input-icon);\n  transition: color 0.15s ease;\n}\n.af-control--textarea .af-icon {\n  margin-top: 13px;\n}\n.af-input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  min-height: 46px;\n  padding: 0 14px 0 10px;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--font-body);\n  font-size: 15.5px;\n  color: var(--text-primary);\n}\n.af-input::placeholder {\n  color: #A3B1BC;\n}\ntextarea.af-input {\n  padding-top: 12px;\n  padding-bottom: 12px;\n  resize: vertical;\n  min-height: 84px;\n  line-height: 1.5;\n}\n.af-toggle {\n  flex-shrink: 0;\n  width: 40px;\n  height: 40px;\n  margin-right: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--af-input-icon);\n  cursor: pointer;\n}\n.af-toggle:hover {\n  background: #F1F5F8;\n  color: var(--af-green);\n}\n.af-toggle:focus-visible {\n  outline: 2px solid var(--af-green);\n  outline-offset: -2px;\n}\n.af-toggle mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-field--invalid .af-control {\n  border-color: var(--af-danger);\n}\n.af-field--invalid .af-control:focus-within {\n  box-shadow: 0 0 0 3px rgba(198, 40, 40, 0.1);\n}\n.af-error {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12.5px;\n  color: var(--af-danger);\n}\n.af-error::before {\n  content: "!";\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--af-danger);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  flex-shrink: 0;\n}\n.af-hint {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--text-muted);\n}\n:host ::ng-deep app-phone-input .pi-input {\n  font-size: 15.5px;\n}\n:host ::ng-deep .af-field--invalid app-phone-input .pi-field {\n  border-color: var(--af-danger);\n}\n.af-alert {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 14px;\n  margin-bottom: 18px;\n  border-radius: 12px;\n  background: var(--af-danger-bg);\n  color: var(--af-danger);\n  font-size: 14px;\n  line-height: 1.45;\n}\n.af-alert mat-icon {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  height: 50px;\n  padding: 0 28px;\n  border-radius: 999px;\n  border: 1.5px solid transparent;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  cursor: pointer;\n  text-decoration: none;\n  transition:\n    background 0.18s ease,\n    border-color 0.18s ease,\n    color 0.18s ease,\n    box-shadow 0.18s ease,\n    transform 0.1s ease;\n}\n.af-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.af-btn:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 4px rgba(0, 128, 96, 0.25);\n}\n.af-btn:active:not(:disabled) {\n  transform: translateY(1px);\n}\n.af-btn:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.af-btn--primary {\n  background: var(--af-green);\n  color: #fff;\n  box-shadow: 0 6px 16px -6px rgba(0, 128, 96, 0.55);\n}\n.af-btn--primary:hover:not(:disabled) {\n  background: var(--af-green-hover);\n}\n.af-btn--secondary {\n  background: #fff;\n  border-color: var(--af-border);\n  color: var(--af-green-dark);\n}\n.af-btn--secondary:hover:not(:disabled) {\n  border-color: var(--af-green);\n  background: var(--af-green-soft);\n}\n.af-btn--block {\n  width: 100%;\n}\n.af-spinner {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 2.5px solid rgba(255, 255, 255, 0.4);\n  border-top-color: #fff;\n  animation: af-spin 0.7s linear infinite;\n}\n@keyframes af-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .af-spinner {\n    animation-duration: 1.6s;\n  }\n}\n.af-link {\n  color: var(--af-green);\n  font-weight: 600;\n  text-decoration: none;\n}\n.af-link:hover {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.af-link:focus-visible {\n  outline: 2px solid var(--af-green);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n.af-switch {\n  margin: 22px 0 0;\n  text-align: center;\n  font-size: 14.5px;\n  color: var(--text-secondary);\n}\n@media (max-width: 767px) {\n  .af-heading {\n    margin-bottom: 20px;\n  }\n  .af-title {\n    font-size: 24px;\n  }\n  .af-input {\n    font-size: 16px;\n  }\n  :host ::ng-deep app-phone-input .pi-input {\n    font-size: 16px;\n  }\n}\n.register-box {\n  width: 100%;\n  max-width: 460px;\n  margin: 0 auto;\n}\n.register-heading {\n  margin-bottom: 20px;\n}\n.register-stepper {\n  margin-bottom: 26px;\n}\n.step-intro {\n  margin-bottom: 20px;\n}\n.step-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 800;\n  color: var(--text-primary);\n  outline: none;\n}\n.step-text {\n  margin: 4px 0 0;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--text-secondary);\n}\n.step-fields {\n  gap: 18px;\n}\n.step-actions {\n  display: flex;\n  gap: 12px;\n  margin-top: 8px;\n}\n.step-actions .af-btn {\n  padding: 0 20px;\n  white-space: nowrap;\n}\n.step-actions .af-btn--secondary {\n  flex: 0 0 auto;\n}\n.step-actions .step-next {\n  flex: 1 1 auto;\n}\n@media (max-width: 767px) {\n  .register-stepper {\n    margin-bottom: 20px;\n  }\n  .step-title {\n    font-size: 18px;\n  }\n}\n@media (max-width: 420px) {\n  .step-actions .step-prev {\n    width: 50px;\n    padding: 0;\n  }\n  .step-prev-text {\n    display: none;\n  }\n}\n@media (max-width: 359px) {\n  .step-actions .step-prev {\n    width: 100%;\n  }\n  .step-prev-text {\n    display: inline;\n  }\n  .step-actions {\n    flex-direction: column-reverse;\n  }\n  .step-actions .af-btn {\n    flex: none;\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=register.component.css.map */\n'] }]
  }], () => [], { stepHeading: [{ type: ViewChild, args: ["stepHeading", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "src/app/features/auth/register/register.component.ts", lineNumber: 63 });
})();
export {
  REGISTER_STEPS,
  REVIEW_SUBMIT_GUARD_MS,
  RegisterComponent,
  passwordMatchValidator
};
//# debugId=4cda80f9-44b9-5c85-922d-9c7bb9522341
//# sourceMappingURL=chunk-TCXUZXTZ.js.map
