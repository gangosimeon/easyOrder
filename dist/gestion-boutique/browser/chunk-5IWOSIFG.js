import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatProgressBar,
  MatProgressBarModule,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-OG2VE6S2.js";
import {
  MatCard,
  MatCardModule
} from "./chunk-QSH62S3M.js";
import {
  AdminService
} from "./chunk-7FMAV54T.js";
import {
  AdminAnnouncementService
} from "./chunk-5G7IYWBO.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-2V4D5XJH.js";
import {
  takeUntilDestroyed
} from "./chunk-Z5BC34SG.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-NCXUN67O.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef
} from "./chunk-4I7Z42KS.js";
import {
  FORM_FIELD,
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatInput,
  MatInputModule,
  MatLabel,
  MatPrefix
} from "./chunk-W4ZTFQBR.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-O3J4DD5E.js";
import "./chunk-LZKIVSNC.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  MaxLengthValidator,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-7NHOTCMK.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-2P43YVJ5.js";
import {
  _MatInternalFormField
} from "./chunk-3NRS32SA.js";
import {
  MatOption
} from "./chunk-HDTGSNSR.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import "./chunk-JSDHMHAJ.js";
import "./chunk-VD5ELKUQ.js";
import {
  MatRipple,
  _IdGenerator,
  _StructuralStylesLoader,
  _animationsDisabled
} from "./chunk-JYN2K63X.js";
import {
  BidiModule,
  MatIcon,
  MatIconModule,
  _CdkPrivateStyleLoader
} from "./chunk-RXED5YZD.js";
import "./chunk-ZYXMN233.js";
import {
  DatePipe
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  ViewChild,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  numberAttribute,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// node_modules/@angular/material/fesm2022/checkbox.mjs
var checkboxDefaults = {
  color: "accent",
  clickAction: "check-indeterminate",
  disabledInteractive: false
};
var MAT_CHECKBOX_DEFAULT_OPTIONS = new InjectionToken("mat-checkbox-default-options", {
  providedIn: "root",
  factory: () => checkboxDefaults
});
var TransitionCheckState;
(function(TransitionCheckState2) {
  TransitionCheckState2[TransitionCheckState2["Init"] = 0] = "Init";
  TransitionCheckState2[TransitionCheckState2["Checked"] = 1] = "Checked";
  TransitionCheckState2[TransitionCheckState2["Unchecked"] = 2] = "Unchecked";
  TransitionCheckState2[TransitionCheckState2["Indeterminate"] = 3] = "Indeterminate";
})(TransitionCheckState || (TransitionCheckState = {}));
var MatCheckboxChange = class {
  source;
  checked;
};
var MatCheckbox = class _MatCheckbox {
  _elementRef = inject(ElementRef);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _ngZone = inject(NgZone);
  _animationsDisabled = _animationsDisabled();
  _options = inject(MAT_CHECKBOX_DEFAULT_OPTIONS, {
    optional: true
  });
  _injector = inject(Injector);
  _signalFormField = null;
  focus() {
    this._inputElement.nativeElement.focus();
  }
  _createChangeEvent(isChecked) {
    const event = new MatCheckboxChange();
    event.source = this;
    event.checked = isChecked;
    return event;
  }
  _getAnimationTargetElement() {
    return this._inputElement?.nativeElement;
  }
  _animationClasses = {
    uncheckedToChecked: "mdc-checkbox--anim-unchecked-checked",
    uncheckedToIndeterminate: "mdc-checkbox--anim-unchecked-indeterminate",
    checkedToUnchecked: "mdc-checkbox--anim-checked-unchecked",
    checkedToIndeterminate: "mdc-checkbox--anim-checked-indeterminate",
    indeterminateToChecked: "mdc-checkbox--anim-indeterminate-checked",
    indeterminateToUnchecked: "mdc-checkbox--anim-indeterminate-unchecked"
  };
  ariaLabel = "";
  ariaLabelledby = null;
  ariaDescribedby;
  ariaExpanded;
  ariaControls;
  ariaOwns;
  _uniqueId;
  id;
  get inputId() {
    return `${this.id || this._uniqueId}-input`;
  }
  required = false;
  labelPosition = "after";
  name = null;
  change = new EventEmitter();
  indeterminateChange = new EventEmitter();
  value;
  disableRipple = false;
  _inputElement;
  tabIndex;
  color;
  disabledInteractive;
  _onTouched = () => {
  };
  _currentAnimationClass = "";
  _currentCheckState = TransitionCheckState.Init;
  _controlValueAccessorChangeFn = () => {
  };
  _validatorChangeFn = () => {
  };
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    this._options = this._options || checkboxDefaults;
    this.color = this._options.color || checkboxDefaults.color;
    this.tabIndex = tabIndex == null ? 0 : parseInt(tabIndex) || 0;
    this.id = this._uniqueId = inject(_IdGenerator).getId("mat-mdc-checkbox-");
    this.disabledInteractive = this._options?.disabledInteractive ?? false;
  }
  ngOnChanges(changes) {
    if (changes["required"]) {
      this._validatorChangeFn();
    }
  }
  ngOnInit() {
    this._signalFormField = this._injector.get(FORM_FIELD, void 0, {
      optional: true,
      self: true
    });
  }
  ngAfterViewInit() {
    this._syncIndeterminate(this.indeterminate);
  }
  get checked() {
    return this._checked;
  }
  set checked(value) {
    if (value != this.checked) {
      this._checked = value;
      this._changeDetectorRef.markForCheck();
    }
  }
  _checked = false;
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    if (value !== this.disabled) {
      this._disabled = value;
      this._changeDetectorRef.markForCheck();
    }
  }
  _disabled = false;
  get indeterminate() {
    return this._indeterminate();
  }
  set indeterminate(value) {
    const changed = value != this._indeterminate();
    this._indeterminate.set(value);
    if (changed) {
      if (value) {
        this._transitionCheckState(TransitionCheckState.Indeterminate);
      } else {
        this._transitionCheckState(this.checked ? TransitionCheckState.Checked : TransitionCheckState.Unchecked);
      }
      this.indeterminateChange.emit(value);
    }
    this._syncIndeterminate(value);
  }
  _indeterminate = signal(false, ...ngDevMode ? [{
    debugName: "_indeterminate"
  }] : []);
  _isRippleDisabled() {
    return this.disableRipple || this.disabled;
  }
  _onLabelTextChange() {
    this._changeDetectorRef.detectChanges();
  }
  writeValue(value) {
    this.checked = !!value;
  }
  registerOnChange(fn) {
    this._controlValueAccessorChangeFn = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
  }
  validate(control) {
    return this.required && control.value !== true && !this._signalFormField ? {
      "required": true
    } : null;
  }
  registerOnValidatorChange(fn) {
    this._validatorChangeFn = fn;
  }
  _transitionCheckState(newState) {
    let oldState = this._currentCheckState;
    let element = this._getAnimationTargetElement();
    if (oldState === newState || !element) {
      return;
    }
    if (this._currentAnimationClass) {
      element.classList.remove(this._currentAnimationClass);
    }
    this._currentAnimationClass = this._getAnimationClassForCheckStateTransition(oldState, newState);
    this._currentCheckState = newState;
    if (this._currentAnimationClass.length > 0) {
      element.classList.add(this._currentAnimationClass);
      const animationClass = this._currentAnimationClass;
      this._ngZone.runOutsideAngular(() => {
        setTimeout(() => {
          element.classList.remove(animationClass);
        }, 1e3);
      });
    }
  }
  _emitChangeEvent() {
    this._controlValueAccessorChangeFn(this.checked);
    this.change.emit(this._createChangeEvent(this.checked));
    if (this._inputElement) {
      this._inputElement.nativeElement.checked = this.checked;
    }
  }
  toggle() {
    this.checked = !this.checked;
    this._controlValueAccessorChangeFn(this.checked);
  }
  _handleInputClick() {
    const clickAction = this._options?.clickAction;
    if (!this.disabled && clickAction !== "noop") {
      if (this.indeterminate && clickAction !== "check") {
        Promise.resolve().then(() => {
          this._indeterminate.set(false);
          this.indeterminateChange.emit(false);
        });
      }
      this._checked = !this._checked;
      this._transitionCheckState(this._checked ? TransitionCheckState.Checked : TransitionCheckState.Unchecked);
      this._emitChangeEvent();
    } else if (this.disabled && this.disabledInteractive || !this.disabled && clickAction === "noop") {
      this._inputElement.nativeElement.checked = this.checked;
      this._inputElement.nativeElement.indeterminate = this.indeterminate;
    }
  }
  _onInteractionEvent(event) {
    event.stopPropagation();
  }
  _onBlur() {
    Promise.resolve().then(() => {
      this._onTouched();
      this._changeDetectorRef.markForCheck();
    });
  }
  _getAnimationClassForCheckStateTransition(oldState, newState) {
    if (this._animationsDisabled) {
      return "";
    }
    switch (oldState) {
      case TransitionCheckState.Init:
        if (newState === TransitionCheckState.Checked) {
          return this._animationClasses.uncheckedToChecked;
        } else if (newState == TransitionCheckState.Indeterminate) {
          return this._checked ? this._animationClasses.checkedToIndeterminate : this._animationClasses.uncheckedToIndeterminate;
        }
        break;
      case TransitionCheckState.Unchecked:
        return newState === TransitionCheckState.Checked ? this._animationClasses.uncheckedToChecked : this._animationClasses.uncheckedToIndeterminate;
      case TransitionCheckState.Checked:
        return newState === TransitionCheckState.Unchecked ? this._animationClasses.checkedToUnchecked : this._animationClasses.checkedToIndeterminate;
      case TransitionCheckState.Indeterminate:
        return newState === TransitionCheckState.Checked ? this._animationClasses.indeterminateToChecked : this._animationClasses.indeterminateToUnchecked;
    }
    return "";
  }
  _syncIndeterminate(value) {
    const nativeCheckbox = this._inputElement;
    if (nativeCheckbox) {
      nativeCheckbox.nativeElement.indeterminate = value;
    }
  }
  _onInputClick() {
    this._handleInputClick();
  }
  _preventBubblingFromLabel(event) {
    if (event.target && this._inputElement && event.target !== this._inputElement.nativeElement) {
      event.stopPropagation();
    }
  }
  static \u0275fac = function MatCheckbox_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatCheckbox)();
  };
  static \u0275cmp = (function() {
    const _c0 = ["input"];
    const _c1 = ["*"];
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatCheckbox,
      selectors: [["mat-checkbox"]],
      viewQuery: function MatCheckbox_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(_c0, 5);
        }
        if (rf & 2) {
          let _t = void 0;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._inputElement = _t.first);
        }
      },
      hostAttrs: [1, "mat-mdc-checkbox"],
      hostVars: 16,
      hostBindings: function MatCheckbox_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275domProperty("id", ctx.id);
          \u0275\u0275attribute("tabindex", null)("aria-label", null)("aria-labelledby", null);
          \u0275\u0275classMap(ctx.color ? "mat-" + ctx.color : "mat-accent");
          \u0275\u0275classProp("_mat-animation-noopable", ctx._animationsDisabled)("mdc-checkbox--disabled", ctx.disabled)("mat-mdc-checkbox-disabled", ctx.disabled)("mat-mdc-checkbox-checked", ctx.checked)("mat-mdc-checkbox-disabled-interactive", ctx.disabledInteractive);
        }
      },
      inputs: {
        ariaLabel: [0, "aria-label", "ariaLabel"],
        ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
        ariaDescribedby: [0, "aria-describedby", "ariaDescribedby"],
        ariaExpanded: [2, "aria-expanded", "ariaExpanded", booleanAttribute],
        ariaControls: [0, "aria-controls", "ariaControls"],
        ariaOwns: [0, "aria-owns", "ariaOwns"],
        id: "id",
        required: [2, "required", "required", booleanAttribute],
        labelPosition: "labelPosition",
        name: "name",
        value: "value",
        disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
        tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? void 0 : numberAttribute(value)],
        color: "color",
        disabledInteractive: [2, "disabledInteractive", "disabledInteractive", booleanAttribute],
        checked: [2, "checked", "checked", booleanAttribute],
        disabled: [2, "disabled", "disabled", booleanAttribute],
        indeterminate: [2, "indeterminate", "indeterminate", booleanAttribute]
      },
      outputs: {
        change: "change",
        indeterminateChange: "indeterminateChange"
      },
      exportAs: ["matCheckbox"],
      features: [\u0275\u0275ProvidersFeature([{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _MatCheckbox),
        multi: true
      }, {
        provide: NG_VALIDATORS,
        useExisting: _MatCheckbox,
        multi: true
      }]), \u0275\u0275NgOnChangesFeature],
      ngContentSelectors: _c1,
      decls: 15,
      vars: 23,
      consts: [["checkbox", ""], ["input", ""], ["label", ""], ["mat-internal-form-field", "", 3, "click", "labelPosition", "for"], [1, "mdc-checkbox"], ["aria-hidden", "true", 1, "mat-mdc-checkbox-touch-target"], ["type", "checkbox", 1, "mdc-checkbox__native-control", 3, "blur", "click", "change", "checked", "indeterminate", "disabled", "id", "required", "tabIndex"], ["aria-hidden", "true", 1, "mdc-checkbox__ripple"], ["aria-hidden", "true", 1, "mdc-checkbox__background"], ["focusable", "false", "viewBox", "0 0 24 24", 1, "mdc-checkbox__checkmark"], ["fill", "none", "d", "M1.73,12.91 8.1,19.28 22.79,4.59", 1, "mdc-checkbox__checkmark-path"], [1, "mdc-checkbox__mixedmark"], ["mat-ripple", "", "aria-hidden", "true", 1, "mat-mdc-checkbox-ripple", "mat-focus-indicator", 3, "matRippleTrigger", "matRippleDisabled", "matRippleCentered"], [1, "mat-internal-form-field-label", "mdc-label"]],
      template: function MatCheckbox_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275elementStart(0, "label", 3);
          \u0275\u0275listener("click", function MatCheckbox_Template_label_click_0_listener($event) {
            return ctx._preventBubblingFromLabel($event);
          });
          \u0275\u0275elementStart(1, "span", 4, 0);
          \u0275\u0275element(3, "span", 5);
          \u0275\u0275elementStart(4, "input", 6, 1);
          \u0275\u0275listener("blur", function MatCheckbox_Template_input_blur_4_listener() {
            return ctx._onBlur();
          })("click", function MatCheckbox_Template_input_click_4_listener() {
            return ctx._onInputClick();
          })("change", function MatCheckbox_Template_input_change_4_listener($event) {
            return ctx._onInteractionEvent($event);
          });
          \u0275\u0275elementEnd();
          \u0275\u0275element(6, "span", 7);
          \u0275\u0275elementStart(7, "span", 8);
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(8, "svg", 9);
          \u0275\u0275element(9, "path", 10);
          \u0275\u0275elementEnd();
          \u0275\u0275namespaceHTML();
          \u0275\u0275element(10, "span", 11);
          \u0275\u0275elementEnd();
          \u0275\u0275element(11, "span", 12);
          \u0275\u0275elementEnd();
          \u0275\u0275elementStart(12, "span", 13, 2);
          \u0275\u0275projection(14);
          \u0275\u0275elementEnd()();
        }
        if (rf & 2) {
          const checkbox_r1 = \u0275\u0275reference(2);
          \u0275\u0275property("labelPosition", ctx.labelPosition)("for", ctx.inputId);
          \u0275\u0275advance(4);
          \u0275\u0275classProp("mdc-checkbox--selected", ctx.checked);
          \u0275\u0275property("checked", ctx.checked)("indeterminate", ctx.indeterminate)("disabled", ctx.disabled && !ctx.disabledInteractive)("id", ctx.inputId)("required", ctx.required)("tabIndex", ctx.disabled && !ctx.disabledInteractive ? -1 : ctx.tabIndex);
          \u0275\u0275attribute("aria-label", ctx.ariaLabel || null)("aria-labelledby", ctx.ariaLabelledby)("aria-describedby", ctx.ariaDescribedby)("aria-checked", ctx.indeterminate ? "mixed" : null)("aria-controls", ctx.ariaControls)("aria-disabled", ctx.disabled && ctx.disabledInteractive ? true : null)("aria-expanded", ctx.ariaExpanded)("aria-owns", ctx.ariaOwns)("name", ctx.name)("value", ctx.value);
          \u0275\u0275advance(7);
          \u0275\u0275property("matRippleTrigger", checkbox_r1)("matRippleDisabled", ctx.disableRipple || ctx.disabled)("matRippleCentered", true);
        }
      },
      dependencies: [MatRipple, _MatInternalFormField],
      styles: ['.mdc-checkbox {\n  display: inline-block;\n  position: relative;\n  flex: 0 0 18px;\n  box-sizing: content-box;\n  width: 18px;\n  height: 18px;\n  line-height: 0;\n  white-space: nowrap;\n  cursor: pointer;\n  vertical-align: bottom;\n  padding: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);\n  margin: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);\n}\n.mdc-checkbox:hover > .mdc-checkbox__ripple {\n  opacity: var(--%NS%mat-checkbox-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));\n  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {\n  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {\n  opacity: var(--%NS%mat-checkbox-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));\n  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {\n  opacity: var(--%NS%mat-checkbox-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));\n  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));\n}\n.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {\n  opacity: var(--%NS%mat-checkbox-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));\n  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));\n}\n.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {\n  opacity: var(--%NS%mat-checkbox-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));\n  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {\n  opacity: var(--%NS%mat-checkbox-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));\n  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {\n  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));\n}\n.mdc-checkbox .mdc-checkbox__native-control {\n  position: absolute;\n  margin: 0;\n  padding: 0;\n  opacity: 0;\n  cursor: inherit;\n  z-index: 1;\n  width: var(--%NS%mat-checkbox-state-layer-size, 40px);\n  height: var(--%NS%mat-checkbox-state-layer-size, 40px);\n  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);\n  right: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);\n  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);\n}\n\n.mdc-checkbox--disabled {\n  cursor: default;\n  pointer-events: none;\n}\n\n.mdc-checkbox__background {\n  display: inline-flex;\n  position: absolute;\n  align-items: center;\n  justify-content: center;\n  box-sizing: border-box;\n  width: 18px;\n  height: 18px;\n  border: 2px solid currentColor;\n  border-radius: 2px;\n  background-color: transparent;\n  pointer-events: none;\n  will-change: background-color, border-color;\n  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);\n  -webkit-print-color-adjust: exact;\n  color-adjust: exact;\n  border-color: var(--%NS%mat-checkbox-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));\n  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);\n  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);\n}\n\n.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));\n  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));\n}\n\n.mdc-checkbox--disabled .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled .mdc-checkbox__background {\n    border-color: GrayText;\n  }\n}\n\n.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {\n  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));\n  border-color: transparent;\n}\n@media (forced-colors: active) {\n  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,\n  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {\n    border-color: GrayText;\n  }\n}\n\n.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,\n.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));\n  background-color: transparent;\n}\n\n.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,\n.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));\n  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));\n}\n\n.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));\n}\n\n.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));\n  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));\n}\n\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {\n  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,\n  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,\n  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {\n    border-color: GrayText;\n  }\n}\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {\n  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));\n  border-color: transparent;\n}\n\n.mdc-checkbox__checkmark {\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  opacity: 0;\n  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);\n  color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox__checkmark {\n    color: CanvasText;\n  }\n}\n\n.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {\n  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {\n    color: GrayText;\n  }\n}\n\n.mdc-checkbox__checkmark-path {\n  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);\n  stroke: currentColor;\n  stroke-width: 3.12px;\n  stroke-dashoffset: 29.7833385;\n  stroke-dasharray: 29.7833385;\n}\n\n.mdc-checkbox__mixedmark {\n  width: 100%;\n  height: 0;\n  transform: scaleX(0) rotate(0deg);\n  border-width: 1px;\n  border-style: solid;\n  opacity: 0;\n  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);\n  border-color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox__mixedmark {\n    margin: 0 1px;\n  }\n}\n\n.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {\n  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {\n    border-color: GrayText;\n  }\n}\n\n.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,\n.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,\n.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,\n.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {\n  animation-duration: 180ms;\n  animation-timing-function: linear;\n}\n\n.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {\n  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {\n  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {\n  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;\n  transition: none;\n}\n.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {\n  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;\n  transition: none;\n}\n.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;\n  transition: none;\n}\n\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {\n  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);\n}\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {\n  stroke-dashoffset: 0;\n}\n\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {\n  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);\n  opacity: 1;\n}\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {\n  transform: scaleX(1) rotate(-45deg);\n}\n\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {\n  transform: rotate(45deg);\n  opacity: 0;\n  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);\n}\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {\n  transform: scaleX(1) rotate(0deg);\n  opacity: 1;\n}\n\n@keyframes mdc-checkbox-unchecked-checked-checkmark-path {\n  0%, 50% {\n    stroke-dashoffset: 29.7833385;\n  }\n  50% {\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  100% {\n    stroke-dashoffset: 0;\n  }\n}\n@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {\n  0%, 68.2% {\n    transform: scaleX(0);\n  }\n  68.2% {\n    animation-timing-function: cubic-bezier(0, 0, 0, 1);\n  }\n  100% {\n    transform: scaleX(1);\n  }\n}\n@keyframes mdc-checkbox-checked-unchecked-checkmark-path {\n  from {\n    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);\n    opacity: 1;\n    stroke-dashoffset: 0;\n  }\n  to {\n    opacity: 0;\n    stroke-dashoffset: -29.7833385;\n  }\n}\n@keyframes mdc-checkbox-checked-indeterminate-checkmark {\n  from {\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n    transform: rotate(0deg);\n    opacity: 1;\n  }\n  to {\n    transform: rotate(45deg);\n    opacity: 0;\n  }\n}\n@keyframes mdc-checkbox-indeterminate-checked-checkmark {\n  from {\n    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);\n    transform: rotate(45deg);\n    opacity: 0;\n  }\n  to {\n    transform: rotate(360deg);\n    opacity: 1;\n  }\n}\n@keyframes mdc-checkbox-checked-indeterminate-mixedmark {\n  from {\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n    transform: rotate(-45deg);\n    opacity: 0;\n  }\n  to {\n    transform: rotate(0deg);\n    opacity: 1;\n  }\n}\n@keyframes mdc-checkbox-indeterminate-checked-mixedmark {\n  from {\n    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);\n    transform: rotate(0deg);\n    opacity: 1;\n  }\n  to {\n    transform: rotate(315deg);\n    opacity: 0;\n  }\n}\n@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {\n  0% {\n    animation-timing-function: linear;\n    transform: scaleX(1);\n    opacity: 1;\n  }\n  32.8%, 100% {\n    transform: scaleX(0);\n    opacity: 0;\n  }\n}\n.mat-mdc-checkbox {\n  display: inline-block;\n  position: relative;\n  -webkit-tap-highlight-color: transparent;\n}\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {\n  transition: none !important;\n  animation: none !important;\n}\n.mat-mdc-checkbox label {\n  cursor: pointer;\n}\n.mat-mdc-checkbox .mat-internal-form-field {\n  color: var(--%NS%mat-checkbox-label-text-color, var(--%NS%mat-sys-on-surface));\n  font-family: var(--%NS%mat-checkbox-label-text-font, var(--%NS%mat-sys-body-medium-font));\n  line-height: var(--%NS%mat-checkbox-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));\n  font-size: var(--%NS%mat-checkbox-label-text-size, var(--%NS%mat-sys-body-medium-size));\n  letter-spacing: var(--%NS%mat-checkbox-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));\n  font-weight: var(--%NS%mat-checkbox-label-text-weight, var(--%NS%mat-sys-body-medium-weight));\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {\n  pointer-events: auto;\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {\n  cursor: default;\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {\n  cursor: default;\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {\n  color: var(--%NS%mat-checkbox-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));\n}\n@media (forced-colors: active) {\n  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {\n    color: GrayText;\n  }\n}\n.mat-mdc-checkbox .mat-internal-form-field-label:empty {\n  display: none;\n}\n.mat-mdc-checkbox .mdc-checkbox__ripple {\n  opacity: 0;\n}\n\n.mat-mdc-checkbox .mat-mdc-checkbox-ripple,\n.mdc-checkbox__ripple {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n}\n.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),\n.mdc-checkbox__ripple:not(:empty) {\n  transform: translateZ(0);\n}\n\n.mat-mdc-checkbox-ripple .mat-ripple-element {\n  opacity: 0.1;\n}\n\n.mat-mdc-checkbox-touch-target {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  height: var(--%NS%mat-checkbox-touch-target-size, 48px);\n  width: var(--%NS%mat-checkbox-touch-target-size, 48px);\n  transform: translate(-50%, -50%);\n  display: var(--%NS%mat-checkbox-touch-target-display, block);\n}\n\n.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {\n  border-radius: 50%;\n}\n\n.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {\n  content: "";\n}\n'],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatCheckbox, [{
    type: Component,
    args: [{
      selector: "mat-checkbox",
      host: {
        "class": "mat-mdc-checkbox",
        "[attr.tabindex]": "null",
        "[attr.aria-label]": "null",
        "[attr.aria-labelledby]": "null",
        "[class._mat-animation-noopable]": "_animationsDisabled",
        "[class.mdc-checkbox--disabled]": "disabled",
        "[id]": "id",
        "[class.mat-mdc-checkbox-disabled]": "disabled",
        "[class.mat-mdc-checkbox-checked]": "checked",
        "[class.mat-mdc-checkbox-disabled-interactive]": "disabledInteractive",
        "[class]": 'color ? "mat-" + color : "mat-accent"'
      },
      providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => MatCheckbox),
        multi: true
      }, {
        provide: NG_VALIDATORS,
        useExisting: MatCheckbox,
        multi: true
      }],
      exportAs: "matCheckbox",
      encapsulation: ViewEncapsulation.None,
      imports: [MatRipple, _MatInternalFormField],
      template: `<label
  mat-internal-form-field
  [labelPosition]="labelPosition"
  [for]="inputId"
  (click)="_preventBubblingFromLabel($event)">
  <span #checkbox class="mdc-checkbox">
    <!-- Render this element first so the input is on top. -->
    <span class="mat-mdc-checkbox-touch-target" aria-hidden="true"></span>
    <input #input
           type="checkbox"
           class="mdc-checkbox__native-control"
           [class.mdc-checkbox--selected]="checked"
           [attr.aria-label]="ariaLabel || null"
           [attr.aria-labelledby]="ariaLabelledby"
           [attr.aria-describedby]="ariaDescribedby"
           [attr.aria-checked]="indeterminate ? 'mixed' : null"
           [attr.aria-controls]="ariaControls"
           [attr.aria-disabled]="disabled && disabledInteractive ? true : null"
           [attr.aria-expanded]="ariaExpanded"
           [attr.aria-owns]="ariaOwns"
           [attr.name]="name"
           [attr.value]="value"
           [checked]="checked"
           [indeterminate]="indeterminate"
           [disabled]="disabled && !disabledInteractive"
           [id]="inputId"
           [required]="required"
           [tabIndex]="disabled && !disabledInteractive ? -1 : tabIndex"
           (blur)="_onBlur()"
           (click)="_onInputClick()"
           (change)="_onInteractionEvent($event)"/>
    <span class="mdc-checkbox__ripple" aria-hidden="true"></span>
    <span class="mdc-checkbox__background" aria-hidden="true">
      <svg class="mdc-checkbox__checkmark"
           focusable="false"
           viewBox="0 0 24 24">
        <path class="mdc-checkbox__checkmark-path"
              fill="none"
              d="M1.73,12.91 8.1,19.28 22.79,4.59"/>
      </svg>
      <span class="mdc-checkbox__mixedmark"></span>
    </span>
    <span class="mat-mdc-checkbox-ripple mat-focus-indicator"
      mat-ripple
      aria-hidden="true"
      [matRippleTrigger]="checkbox"
      [matRippleDisabled]="disableRipple || disabled"
      [matRippleCentered]="true"></span>
  </span>

  <span #label class="mat-internal-form-field-label mdc-label">
    <ng-content></ng-content>
  </span>
</label>
`,
      styles: ['.mdc-checkbox {\n  display: inline-block;\n  position: relative;\n  flex: 0 0 18px;\n  box-sizing: content-box;\n  width: 18px;\n  height: 18px;\n  line-height: 0;\n  white-space: nowrap;\n  cursor: pointer;\n  vertical-align: bottom;\n  padding: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);\n  margin: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);\n}\n.mdc-checkbox:hover > .mdc-checkbox__ripple {\n  opacity: var(--mat-checkbox-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));\n  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {\n  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {\n  opacity: var(--mat-checkbox-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));\n  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {\n  opacity: var(--mat-checkbox-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));\n  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));\n}\n.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {\n  opacity: var(--mat-checkbox-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));\n  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));\n}\n.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {\n  opacity: var(--mat-checkbox-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));\n  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));\n}\n.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {\n  opacity: var(--mat-checkbox-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));\n  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {\n  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {\n  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));\n}\n.mdc-checkbox .mdc-checkbox__native-control {\n  position: absolute;\n  margin: 0;\n  padding: 0;\n  opacity: 0;\n  cursor: inherit;\n  z-index: 1;\n  width: var(--mat-checkbox-state-layer-size, 40px);\n  height: var(--mat-checkbox-state-layer-size, 40px);\n  top: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);\n  right: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);\n  left: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);\n}\n\n.mdc-checkbox--disabled {\n  cursor: default;\n  pointer-events: none;\n}\n\n.mdc-checkbox__background {\n  display: inline-flex;\n  position: absolute;\n  align-items: center;\n  justify-content: center;\n  box-sizing: border-box;\n  width: 18px;\n  height: 18px;\n  border: 2px solid currentColor;\n  border-radius: 2px;\n  background-color: transparent;\n  pointer-events: none;\n  will-change: background-color, border-color;\n  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);\n  -webkit-print-color-adjust: exact;\n  color-adjust: exact;\n  border-color: var(--mat-checkbox-unselected-icon-color, var(--mat-sys-on-surface-variant));\n  top: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);\n  left: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);\n}\n\n.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));\n  background-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));\n}\n\n.mdc-checkbox--disabled .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled .mdc-checkbox__background {\n    border-color: GrayText;\n  }\n}\n\n.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {\n  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));\n  border-color: transparent;\n}\n@media (forced-colors: active) {\n  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,\n  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {\n    border-color: GrayText;\n  }\n}\n\n.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,\n.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-unselected-hover-icon-color, var(--mat-sys-on-surface));\n  background-color: transparent;\n}\n\n.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,\n.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));\n  background-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));\n}\n\n.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-unselected-focus-icon-color, var(--mat-sys-on-surface));\n}\n\n.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));\n  background-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));\n}\n\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {\n  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,\n  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,\n  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {\n    border-color: GrayText;\n  }\n}\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,\n.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {\n  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));\n  border-color: transparent;\n}\n\n.mdc-checkbox__checkmark {\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  opacity: 0;\n  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);\n  color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox__checkmark {\n    color: CanvasText;\n  }\n}\n\n.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {\n  color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {\n    color: GrayText;\n  }\n}\n\n.mdc-checkbox__checkmark-path {\n  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);\n  stroke: currentColor;\n  stroke-width: 3.12px;\n  stroke-dashoffset: 29.7833385;\n  stroke-dasharray: 29.7833385;\n}\n\n.mdc-checkbox__mixedmark {\n  width: 100%;\n  height: 0;\n  transform: scaleX(0) rotate(0deg);\n  border-width: 1px;\n  border-style: solid;\n  opacity: 0;\n  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);\n  border-color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox__mixedmark {\n    margin: 0 1px;\n  }\n}\n\n.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {\n  border-color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));\n}\n@media (forced-colors: active) {\n  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {\n    border-color: GrayText;\n  }\n}\n\n.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,\n.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,\n.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,\n.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {\n  animation-duration: 180ms;\n  animation-timing-function: linear;\n}\n\n.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {\n  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {\n  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {\n  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;\n  transition: none;\n}\n.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {\n  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;\n  transition: none;\n}\n.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;\n  transition: none;\n}\n\n.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {\n  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;\n  transition: none;\n}\n\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {\n  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);\n}\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {\n  stroke-dashoffset: 0;\n}\n\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {\n  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);\n  opacity: 1;\n}\n.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {\n  transform: scaleX(1) rotate(-45deg);\n}\n\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {\n  transform: rotate(45deg);\n  opacity: 0;\n  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);\n}\n.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {\n  transform: scaleX(1) rotate(0deg);\n  opacity: 1;\n}\n\n@keyframes mdc-checkbox-unchecked-checked-checkmark-path {\n  0%, 50% {\n    stroke-dashoffset: 29.7833385;\n  }\n  50% {\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n  }\n  100% {\n    stroke-dashoffset: 0;\n  }\n}\n@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {\n  0%, 68.2% {\n    transform: scaleX(0);\n  }\n  68.2% {\n    animation-timing-function: cubic-bezier(0, 0, 0, 1);\n  }\n  100% {\n    transform: scaleX(1);\n  }\n}\n@keyframes mdc-checkbox-checked-unchecked-checkmark-path {\n  from {\n    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);\n    opacity: 1;\n    stroke-dashoffset: 0;\n  }\n  to {\n    opacity: 0;\n    stroke-dashoffset: -29.7833385;\n  }\n}\n@keyframes mdc-checkbox-checked-indeterminate-checkmark {\n  from {\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n    transform: rotate(0deg);\n    opacity: 1;\n  }\n  to {\n    transform: rotate(45deg);\n    opacity: 0;\n  }\n}\n@keyframes mdc-checkbox-indeterminate-checked-checkmark {\n  from {\n    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);\n    transform: rotate(45deg);\n    opacity: 0;\n  }\n  to {\n    transform: rotate(360deg);\n    opacity: 1;\n  }\n}\n@keyframes mdc-checkbox-checked-indeterminate-mixedmark {\n  from {\n    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n    transform: rotate(-45deg);\n    opacity: 0;\n  }\n  to {\n    transform: rotate(0deg);\n    opacity: 1;\n  }\n}\n@keyframes mdc-checkbox-indeterminate-checked-mixedmark {\n  from {\n    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);\n    transform: rotate(0deg);\n    opacity: 1;\n  }\n  to {\n    transform: rotate(315deg);\n    opacity: 0;\n  }\n}\n@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {\n  0% {\n    animation-timing-function: linear;\n    transform: scaleX(1);\n    opacity: 1;\n  }\n  32.8%, 100% {\n    transform: scaleX(0);\n    opacity: 0;\n  }\n}\n.mat-mdc-checkbox {\n  display: inline-block;\n  position: relative;\n  -webkit-tap-highlight-color: transparent;\n}\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,\n.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {\n  transition: none !important;\n  animation: none !important;\n}\n.mat-mdc-checkbox label {\n  cursor: pointer;\n}\n.mat-mdc-checkbox .mat-internal-form-field {\n  color: var(--mat-checkbox-label-text-color, var(--mat-sys-on-surface));\n  font-family: var(--mat-checkbox-label-text-font, var(--mat-sys-body-medium-font));\n  line-height: var(--mat-checkbox-label-text-line-height, var(--mat-sys-body-medium-line-height));\n  font-size: var(--mat-checkbox-label-text-size, var(--mat-sys-body-medium-size));\n  letter-spacing: var(--mat-checkbox-label-text-tracking, var(--mat-sys-body-medium-tracking));\n  font-weight: var(--mat-checkbox-label-text-weight, var(--mat-sys-body-medium-weight));\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {\n  pointer-events: auto;\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {\n  cursor: default;\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {\n  cursor: default;\n}\n.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {\n  color: var(--mat-checkbox-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));\n}\n@media (forced-colors: active) {\n  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {\n    color: GrayText;\n  }\n}\n.mat-mdc-checkbox .mat-internal-form-field-label:empty {\n  display: none;\n}\n.mat-mdc-checkbox .mdc-checkbox__ripple {\n  opacity: 0;\n}\n\n.mat-mdc-checkbox .mat-mdc-checkbox-ripple,\n.mdc-checkbox__ripple {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n}\n.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),\n.mdc-checkbox__ripple:not(:empty) {\n  transform: translateZ(0);\n}\n\n.mat-mdc-checkbox-ripple .mat-ripple-element {\n  opacity: 0.1;\n}\n\n.mat-mdc-checkbox-touch-target {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  height: var(--mat-checkbox-touch-target-size, 48px);\n  width: var(--mat-checkbox-touch-target-size, 48px);\n  transform: translate(-50%, -50%);\n  display: var(--mat-checkbox-touch-target-display, block);\n}\n\n.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {\n  border-radius: 50%;\n}\n\n.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {\n  content: "";\n}\n']
    }]
  }], () => [], {
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    ariaDescribedby: [{
      type: Input,
      args: ["aria-describedby"]
    }],
    ariaExpanded: [{
      type: Input,
      args: [{
        alias: "aria-expanded",
        transform: booleanAttribute
      }]
    }],
    ariaControls: [{
      type: Input,
      args: ["aria-controls"]
    }],
    ariaOwns: [{
      type: Input,
      args: ["aria-owns"]
    }],
    id: [{
      type: Input
    }],
    required: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    labelPosition: [{
      type: Input
    }],
    name: [{
      type: Input
    }],
    change: [{
      type: Output
    }],
    indeterminateChange: [{
      type: Output
    }],
    value: [{
      type: Input
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    _inputElement: [{
      type: ViewChild,
      args: ["input"]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? void 0 : numberAttribute(value)
      }]
    }],
    color: [{
      type: Input
    }],
    disabledInteractive: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    checked: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    indeterminate: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var MatCheckboxModule = class _MatCheckboxModule {
  static \u0275fac = function MatCheckboxModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatCheckboxModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatCheckboxModule,
    imports: [MatCheckbox],
    exports: [MatCheckbox, BidiModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatCheckbox, BidiModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatCheckboxModule, [{
    type: NgModule,
    args: [{
      imports: [MatCheckbox],
      exports: [MatCheckbox, BidiModule]
    }]
  }], null, null);
})();

// src/app/features/admin/announcements/admin-announcement-form.dialog.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.id;
function AdminAnnouncementFormDialogComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Titre requis (max 200 caract\xE8res)");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementFormDialogComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Contenu requis (max 2000 caract\xE8res)");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementFormDialogComponent_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    \u0275\u0275property("value", t_r1.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1.label);
  }
}
function AdminAnnouncementFormDialogComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275element(1, "mat-spinner", 26);
    \u0275\u0275text(2, " Chargement\u2026 ");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementFormDialogComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 20);
    \u0275\u0275text(1, "Aucune boutique trouv\xE9e");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementFormDialogComponent_Conditional_48_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const shop_r2 = ctx.$implicit;
    \u0275\u0275property("value", shop_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(shop_r2.name);
  }
}
function AdminAnnouncementFormDialogComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AdminAnnouncementFormDialogComponent_Conditional_48_For_1_Template, 2, 2, "mat-option", 13, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.filteredShops());
  }
}
var AdminAnnouncementFormDialogComponent = class _AdminAnnouncementFormDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
    this.fb = inject(FormBuilder);
    this.adminService = inject(AdminService);
    this.shops = signal(
      [],
      ...ngDevMode ? [{ debugName: "shops" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.shopsLoading = signal(
      false,
      ...ngDevMode ? [{ debugName: "shopsLoading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.shopSearch = signal(
      "",
      ...ngDevMode ? [{ debugName: "shopSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredShops = computed(
      () => {
        const q = this.shopSearch().toLowerCase().trim();
        return !q ? this.shops() : this.shops().filter((s) => s.name.toLowerCase().includes(q));
      },
      ...ngDevMode ? [{ debugName: "filteredShops" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.typeOptions = [
      { value: "info", label: "\u2139\uFE0F Information" },
      { value: "success", label: "\u2705 Succ\xE8s" },
      { value: "warning", label: "\u26A0\uFE0F Avertissement" },
      { value: "urgent", label: "\u{1F6A8} Urgent" }
    ];
  }
  ngOnInit() {
    const ann = this.data.announcement;
    this.form = this.fb.group({
      title: [ann?.title ?? "", [Validators.required, Validators.maxLength(200)]],
      content: [ann?.content ?? "", [Validators.required, Validators.maxLength(2e3)]],
      type: [ann?.type ?? "info"],
      active: [ann?.active ?? true],
      expireAt: [ann?.expireAt ? ann.expireAt.substring(0, 10) : ""],
      targetShops: [ann?.targetShops ?? []]
    });
    this.shopsLoading.set(true);
    this.adminService.getShops({ limit: 100 }).subscribe({
      next: (res) => {
        this.shops.set(res.shops);
        this.shopsLoading.set(false);
      },
      error: () => this.shopsLoading.set(false)
    });
  }
  iconFor(type) {
    const map = {
      info: "info",
      success: "check_circle",
      warning: "warning",
      urgent: "priority_high"
    };
    return map[type] ?? "info";
  }
  submit() {
    if (this.form.invalid)
      return;
    const { title, content, type, active, expireAt, targetShops } = this.form.value;
    const result = {
      title,
      content,
      type,
      active,
      expireAt: expireAt || null,
      targetShops: targetShops ?? []
    };
    this.dialogRef.close(result);
  }
  cancel() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function AdminAnnouncementFormDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminAnnouncementFormDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminAnnouncementFormDialogComponent, selectors: [["app-admin-announcement-form-dialog"]], decls: 61, vars: 17, consts: [[1, "dlg-header"], [1, "dlg-header-icon"], [1, "dlg-title"], [1, "dlg-content"], [1, "ann-form", 3, "formGroup"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "title", "placeholder", "Titre de l'annonce", "maxlength", "200"], ["align", "end"], ["matInput", "", "formControlName", "content", "rows", "4", "placeholder", "Message de l'annonce\u2026", "maxlength", "2000"], [1, "row-fields"], ["appearance", "outline", 1, "type-field"], ["matPrefix", ""], ["formControlName", "type"], [3, "value"], ["appearance", "outline", 1, "expire-field"], ["matInput", "", "type", "date", "formControlName", "expireAt"], ["formControlName", "targetShops", "multiple", "", 3, "openedChange"], ["disabled", "", 1, "shop-search-opt"], [1, "shop-search-icon"], ["type", "text", "placeholder", "Rechercher une boutique\u2026", 1, "shop-search-input", 3, "input", "click", "keydown", "value"], ["disabled", ""], [1, "active-row"], ["formControlName", "active", "color", "primary"], ["align", "end", 1, "dlg-actions"], ["mat-button", "", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], ["diameter", "18", 2, "display", "inline-block", "margin-right", "8px"]], template: function AdminAnnouncementFormDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "mat-icon", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "h2", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "mat-dialog-content", 3)(6, "form", 4)(7, "mat-form-field", 5)(8, "mat-label");
        \u0275\u0275text(9, "Titre");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "input", 6);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "mat-hint", 7);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(13, AdminAnnouncementFormDialogComponent_Conditional_13_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "mat-form-field", 5)(15, "mat-label");
        \u0275\u0275text(16, "Contenu");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "textarea", 8);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "mat-hint", 7);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(20, AdminAnnouncementFormDialogComponent_Conditional_20_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 9)(22, "mat-form-field", 10)(23, "mat-label");
        \u0275\u0275text(24, "Type");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "mat-icon", 11);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "mat-select", 12);
        \u0275\u0275controlCreate();
        \u0275\u0275repeaterCreate(28, AdminAnnouncementFormDialogComponent_For_29_Template, 2, 2, "mat-option", 13, _forTrack0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "mat-form-field", 14)(31, "mat-label");
        \u0275\u0275text(32, "Expire le (optionnel)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "mat-icon", 11);
        \u0275\u0275text(34, "event");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "input", 15);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(36, "mat-form-field", 5)(37, "mat-label");
        \u0275\u0275text(38, "Boutiques cibl\xE9es (vide = annonce globale)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "mat-icon", 11);
        \u0275\u0275text(40, "storefront");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "mat-select", 16);
        \u0275\u0275controlCreate();
        \u0275\u0275listener("openedChange", function AdminAnnouncementFormDialogComponent_Template_mat_select_openedChange_41_listener($event) {
          return $event ? null : ctx.shopSearch.set("");
        });
        \u0275\u0275elementStart(42, "mat-option", 17)(43, "mat-icon", 18);
        \u0275\u0275text(44, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "input", 19);
        \u0275\u0275listener("input", function AdminAnnouncementFormDialogComponent_Template_input_input_45_listener($event) {
          return ctx.shopSearch.set($event.target.value);
        })("click", function AdminAnnouncementFormDialogComponent_Template_input_click_45_listener($event) {
          return $event.stopPropagation();
        })("keydown", function AdminAnnouncementFormDialogComponent_Template_input_keydown_45_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(46, AdminAnnouncementFormDialogComponent_Conditional_46_Template, 3, 0, "mat-option", 20)(47, AdminAnnouncementFormDialogComponent_Conditional_47_Template, 2, 0, "mat-option", 20)(48, AdminAnnouncementFormDialogComponent_Conditional_48_Template, 2, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "mat-hint");
        \u0275\u0275text(50, "Laisser vide = toutes les boutiques");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "div", 21)(52, "mat-checkbox", 22);
        \u0275\u0275controlCreate();
        \u0275\u0275text(53, " Annonce active (visible par les boutiques) ");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(54, "mat-dialog-actions", 23)(55, "button", 24);
        \u0275\u0275listener("click", function AdminAnnouncementFormDialogComponent_Template_button_click_55_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(56, "Annuler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "button", 25);
        \u0275\u0275listener("click", function AdminAnnouncementFormDialogComponent_Template_button_click_57_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(58, "mat-icon");
        \u0275\u0275text(59);
        \u0275\u0275elementEnd();
        \u0275\u0275text(60);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_1_0;
        let tmp_11_0;
        \u0275\u0275advance();
        \u0275\u0275classMap("type-" + ctx.form.get("type")?.value);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.iconFor((tmp_1_0 = ctx.form.get("type")) == null ? null : tmp_1_0.value), " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.data.announcement ? "Modifier l'annonce" : "Nouvelle annonce", " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", ctx.form.get("title")?.value?.length ?? 0, "/200");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("title")?.invalid && ctx.form.get("title")?.touched ? 13 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", ctx.form.get("content")?.value?.length ?? 0, "/2000");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("content")?.invalid && ctx.form.get("content")?.touched ? 20 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275classMap("type-icon type-" + ctx.form.get("type")?.value);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.iconFor((tmp_11_0 = ctx.form.get("type")) == null ? null : tmp_11_0.value), " ");
        \u0275\u0275advance();
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.typeOptions);
        \u0275\u0275advance(7);
        \u0275\u0275control();
        \u0275\u0275advance(6);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275property("value", ctx.shopSearch());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.shopsLoading() ? 46 : ctx.filteredShops().length === 0 ? 47 : 48);
        \u0275\u0275advance(6);
        \u0275\u0275control();
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", ctx.form.invalid);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.data.announcement ? "save" : "add");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.data.announcement ? "Sauvegarder" : "Cr\xE9er", " ");
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, MatDialogModule, MatDialogActions, MatDialogContent, MatButtonModule, MatButton, MatFormFieldModule, MatFormField, MatLabel, MatHint, MatError, MatPrefix, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatCheckboxModule, MatCheckbox, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner], styles: ["\n.dlg-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 24px 0;\n}\n.dlg-header-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.dlg-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n}\n.dlg-content[_ngcontent-%COMP%] {\n  padding: 16px 24px !important;\n}\n.ann-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.row-fields[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.type-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 150px;\n}\n.expire-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 180px;\n}\n.active-row[_ngcontent-%COMP%] {\n  padding: 4px 0 8px;\n}\n.dlg-actions[_ngcontent-%COMP%] {\n  padding: 8px 16px 16px !important;\n  gap: 8px;\n}\n.shop-search-opt[_ngcontent-%COMP%] {\n  position: sticky !important;\n  top: 0;\n  z-index: 10;\n  background: #fff !important;\n  border-bottom: 1px solid #e5e7eb;\n  cursor: default !important;\n  pointer-events: all !important;\n  height: 44px !important;\n  display: flex !important;\n  align-items: center;\n  padding: 0 12px !important;\n  gap: 6px;\n}\n.shop-search-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af;\n  flex-shrink: 0;\n}\n.shop-search-input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  background: transparent;\n  font-size: 14px;\n  flex: 1;\n  color: #111827;\n  font-family: inherit;\n}\n.shop-search-input[_ngcontent-%COMP%]::placeholder {\n  color: #9ca3af;\n}\n.type-info[_ngcontent-%COMP%] {\n  color: #3b82f6;\n}\n.type-success[_ngcontent-%COMP%] {\n  color: #22c55e;\n}\n.type-warning[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.type-urgent[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.type-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n/*# sourceMappingURL=admin-announcement-form.dialog.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminAnnouncementFormDialogComponent, [{
    type: Component,
    args: [{ selector: "app-admin-announcement-form-dialog", standalone: true, imports: [
      ReactiveFormsModule,
      MatDialogModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatCheckboxModule,
      MatIconModule,
      MatProgressSpinnerModule
    ], template: `
    <div class="dlg-header">
      <mat-icon class="dlg-header-icon" [class]="'type-' + form.get('type')?.value">
        {{ iconFor($safeNavigationMigration(form.get('type')?.value)) }}
      </mat-icon>
      <h2 class="dlg-title">
        {{ data.announcement ? "Modifier l'annonce" : "Nouvelle annonce"}}
      </h2>
    </div>

    <mat-dialog-content class="dlg-content">
      <form [formGroup]="form" class="ann-form">

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Titre</mat-label>
          <input matInput formControlName="title" placeholder="Titre de l'annonce" maxlength="200" />
          <mat-hint align="end">{{ form.get('title')?.value?.length ?? 0 }}/200</mat-hint>
          @if (form.get('title')?.invalid && form.get('title')?.touched) {
            <mat-error>Titre requis (max 200 caract\xE8res)</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Contenu</mat-label>
          <textarea matInput formControlName="content" rows="4"
            placeholder="Message de l'annonce\u2026" maxlength="2000"></textarea>
          <mat-hint align="end">{{ form.get('content')?.value?.length ?? 0 }}/2000</mat-hint>
          @if (form.get('content')?.invalid && form.get('content')?.touched) {
            <mat-error>Contenu requis (max 2000 caract\xE8res)</mat-error>
          }
        </mat-form-field>

        <div class="row-fields">
          <mat-form-field appearance="outline" class="type-field">
            <mat-label>Type</mat-label>
            <mat-icon matPrefix [class]="'type-icon type-' + form.get('type')?.value">
              {{ iconFor($safeNavigationMigration(form.get('type')?.value)) }}
            </mat-icon>
            <mat-select formControlName="type">
              @for (t of typeOptions; track t.value) {
                <mat-option [value]="t.value">{{ t.label }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline" class="expire-field">
            <mat-label>Expire le (optionnel)</mat-label>
            <mat-icon matPrefix>event</mat-icon>
            <input matInput type="date" formControlName="expireAt" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Boutiques cibl\xE9es (vide = annonce globale)</mat-label>
          <mat-icon matPrefix>storefront</mat-icon>
          <mat-select formControlName="targetShops" multiple
            (openedChange)="$event ? null : shopSearch.set('')">
            <mat-option disabled class="shop-search-opt">
              <mat-icon class="shop-search-icon">search</mat-icon>
              <input type="text" class="shop-search-input"
                placeholder="Rechercher une boutique\u2026"
                [value]="shopSearch()"
                (input)="shopSearch.set($any($event.target).value)"
                (click)="$event.stopPropagation()"
                (keydown)="$event.stopPropagation()" />
            </mat-option>
            @if (shopsLoading()) {
              <mat-option disabled>
                <mat-spinner diameter="18" style="display:inline-block;margin-right:8px"></mat-spinner>
                Chargement\u2026
              </mat-option>
            } @else if (filteredShops().length === 0) {
              <mat-option disabled>Aucune boutique trouv\xE9e</mat-option>
            } @else {
              @for (shop of filteredShops(); track shop.id) {
                <mat-option [value]="shop.id">{{ shop.name }}</mat-option>
              }
            }
          </mat-select>
          <mat-hint>Laisser vide = toutes les boutiques</mat-hint>
        </mat-form-field>

        <div class="active-row">
          <mat-checkbox formControlName="active" color="primary">
            Annonce active (visible par les boutiques)
          </mat-checkbox>
        </div>

      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="dlg-actions">
      <button mat-button (click)="cancel()">Annuler</button>
      <button mat-flat-button color="primary"
        [disabled]="form.invalid"
        (click)="submit()">
        <mat-icon>{{ data.announcement ? 'save' : 'add' }}</mat-icon>
        {{ data.announcement ? 'Sauvegarder' : 'Cr\xE9er' }}
      </button>
    </mat-dialog-actions>
  `, changeDetection: ChangeDetectionStrategy.Eager, styles: ["/* angular:styles/component:scss;e7e3615ee3115538;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\admin\\announcements\\admin-announcement-form.dialog.ts */\n.dlg-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 20px 24px 0;\n}\n.dlg-header-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.dlg-title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n}\n.dlg-content {\n  padding: 16px 24px !important;\n}\n.ann-form {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.full-width {\n  width: 100%;\n}\n.row-fields {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.type-field {\n  flex: 1;\n  min-width: 150px;\n}\n.expire-field {\n  flex: 1;\n  min-width: 180px;\n}\n.active-row {\n  padding: 4px 0 8px;\n}\n.dlg-actions {\n  padding: 8px 16px 16px !important;\n  gap: 8px;\n}\n.shop-search-opt {\n  position: sticky !important;\n  top: 0;\n  z-index: 10;\n  background: #fff !important;\n  border-bottom: 1px solid #e5e7eb;\n  cursor: default !important;\n  pointer-events: all !important;\n  height: 44px !important;\n  display: flex !important;\n  align-items: center;\n  padding: 0 12px !important;\n  gap: 6px;\n}\n.shop-search-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af;\n  flex-shrink: 0;\n}\n.shop-search-input {\n  border: none;\n  outline: none;\n  background: transparent;\n  font-size: 14px;\n  flex: 1;\n  color: #111827;\n  font-family: inherit;\n}\n.shop-search-input::placeholder {\n  color: #9ca3af;\n}\n.type-info {\n  color: #3b82f6;\n}\n.type-success {\n  color: #22c55e;\n}\n.type-warning {\n  color: #f59e0b;\n}\n.type-urgent {\n  color: #ef4444;\n}\n.type-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n/*# sourceMappingURL=admin-announcement-form.dialog.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminAnnouncementFormDialogComponent, { className: "AdminAnnouncementFormDialogComponent", filePath: "src/app/features/admin/announcements/admin-announcement-form.dialog.ts", lineNumber: 194 });
})();

// src/app/features/admin/announcements/admin-announcements.component.ts
function AdminAnnouncementsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.total(), " annonce", ctx_r0.total() > 1 ? "s" : "");
  }
}
function AdminAnnouncementsComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-bar", 10);
  }
}
function AdminAnnouncementsComponent_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 16);
    \u0275\u0275elementStart(2, "div", 17);
    \u0275\u0275element(3, "div", 18)(4, "div", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 20)(6, "div", 21)(7, "div", 20);
    \u0275\u0275elementStart(8, "div", 22);
    \u0275\u0275element(9, "div", 23)(10, "div", 23)(11, "div", 23);
    \u0275\u0275elementEnd()();
  }
}
function AdminAnnouncementsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275repeaterCreate(1, AdminAnnouncementsComponent_Conditional_19_For_2_Template, 12, 0, "div", 15, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.skeletonRows);
  }
}
function AdminAnnouncementsComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 24)(2, "mat-icon");
    \u0275\u0275text(3, "cloud_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Erreur de chargement");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 25);
    \u0275\u0275listener("click", function AdminAnnouncementsComponent_Conditional_20_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.load());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "refresh");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " R\xE9essayer ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function AdminAnnouncementsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 26)(2, "mat-icon");
    \u0275\u0275text(3, "campaign");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Aucune annonce");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Cr\xE9ez votre premi\xE8re annonce pour les boutiques.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 25);
    \u0275\u0275listener("click", function AdminAnnouncementsComponent_Conditional_21_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openForm());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Cr\xE9er une annonce ");
    \u0275\u0275elementEnd()();
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Type");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 42)(1, "div")(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ann_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(\u0275\u0275interpolate1("type-badge type-", ann_r4.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.typeIcon(ann_r4.type));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.typeLabel(ann_r4.type));
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Annonce");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 42)(1, "span", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ann_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r5.content);
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Cible");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45)(1, "mat-icon");
    \u0275\u0275text(2, "public");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Toutes les boutiques ");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46)(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ann_r6.targetShops.length, " boutique", ann_r6.targetShops.length > 1 ? "s" : "", " ");
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 42);
    \u0275\u0275conditionalCreate(1, AdminAnnouncementsComponent_Conditional_22_td_10_Conditional_1_Template, 4, 0, "span", 45)(2, AdminAnnouncementsComponent_Conditional_22_td_10_Conditional_2_Template, 4, 2, "span", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(!ann_r6.targetShops?.length ? 1 : 2);
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 42)(1, "span", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ann_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ann_r7.active)("inactive", !ann_r7.active);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ann_r7.active ? "Active" : "Inactive", " ");
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Expiration");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const ann_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, ann_r8.expireAt, "dd/MM/yyyy"), " ");
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275conditionalCreate(1, AdminAnnouncementsComponent_Conditional_22_td_16_Conditional_1_Template, 2, 4)(2, AdminAnnouncementsComponent_Conditional_22_td_16_Conditional_2_Template, 2, 0, "span", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(ann_r8.expireAt ? 1 : 2);
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 41);
    \u0275\u0275text(1, "Cr\xE9\xE9e le");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 48);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, ann_r9.createdAt, "dd/MM/yyyy"), " ");
  }
}
function AdminAnnouncementsComponent_Conditional_22_th_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 50);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function AdminAnnouncementsComponent_Conditional_22_td_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 42)(1, "div", 51)(2, "button", 52);
    \u0275\u0275listener("click", function AdminAnnouncementsComponent_Conditional_22_td_22_Template_button_click_2_listener() {
      const ann_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleActive(ann_r11));
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 53);
    \u0275\u0275listener("click", function AdminAnnouncementsComponent_Conditional_22_td_22_Template_button_click_5_listener() {
      const ann_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openForm(ann_r11));
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 54);
    \u0275\u0275listener("click", function AdminAnnouncementsComponent_Conditional_22_td_22_Template_button_click_8_listener() {
      const ann_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteAnnouncement(ann_r11));
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "delete_outline");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ann_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ann_r11.active ? "#22c55e" : "#9ca3af");
    \u0275\u0275property("matTooltip", ann_r11.active ? "D\xE9sactiver" : "Activer")("disabled", ctx_r0.togglingId() === ann_r11.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r11.active ? "toggle_on" : "toggle_off");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("color", "#ef4444");
    \u0275\u0275property("disabled", ctx_r0.deletingId() === ann_r11.id);
  }
}
function AdminAnnouncementsComponent_Conditional_22_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 55);
  }
}
function AdminAnnouncementsComponent_Conditional_22_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 56);
  }
}
function AdminAnnouncementsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "table", 27);
    \u0275\u0275elementContainerStart(2, 28);
    \u0275\u0275template(3, AdminAnnouncementsComponent_Conditional_22_th_3_Template, 2, 0, "th", 29)(4, AdminAnnouncementsComponent_Conditional_22_td_4_Template, 6, 5, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 31);
    \u0275\u0275template(6, AdminAnnouncementsComponent_Conditional_22_th_6_Template, 2, 0, "th", 29)(7, AdminAnnouncementsComponent_Conditional_22_td_7_Template, 5, 2, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(8, 32);
    \u0275\u0275template(9, AdminAnnouncementsComponent_Conditional_22_th_9_Template, 2, 0, "th", 29)(10, AdminAnnouncementsComponent_Conditional_22_td_10_Template, 3, 1, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(11, 33);
    \u0275\u0275template(12, AdminAnnouncementsComponent_Conditional_22_th_12_Template, 2, 0, "th", 29)(13, AdminAnnouncementsComponent_Conditional_22_td_13_Template, 3, 5, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(14, 34);
    \u0275\u0275template(15, AdminAnnouncementsComponent_Conditional_22_th_15_Template, 2, 0, "th", 29)(16, AdminAnnouncementsComponent_Conditional_22_td_16_Template, 3, 1, "td", 35);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(17, 36);
    \u0275\u0275template(18, AdminAnnouncementsComponent_Conditional_22_th_18_Template, 2, 0, "th", 29)(19, AdminAnnouncementsComponent_Conditional_22_td_19_Template, 3, 4, "td", 35);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(20, 37);
    \u0275\u0275template(21, AdminAnnouncementsComponent_Conditional_22_th_21_Template, 2, 0, "th", 38)(22, AdminAnnouncementsComponent_Conditional_22_td_22_Template, 11, 8, "td", 30);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(23, AdminAnnouncementsComponent_Conditional_22_tr_23_Template, 1, 0, "tr", 39)(24, AdminAnnouncementsComponent_Conditional_22_tr_24_Template, 1, 0, "tr", 40);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx_r0.announcements());
    \u0275\u0275advance(22);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.displayedColumns);
  }
}
var AdminAnnouncementsComponent = class _AdminAnnouncementsComponent {
  constructor() {
    this.svc = inject(AdminAnnouncementService);
    this.authService = inject(AuthService);
    this.dialog = inject(MatDialog);
    this.destroyRef = inject(DestroyRef);
    this.coverColor = computed(
      () => this.authService.company()?.coverColor ?? "",
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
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
    this.saving = signal(
      false,
      ...ngDevMode ? [{ debugName: "saving" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.announcements = signal(
      [],
      ...ngDevMode ? [{ debugName: "announcements" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.total = signal(
      0,
      ...ngDevMode ? [{ debugName: "total" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      null,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deletingId = signal(
      null,
      ...ngDevMode ? [{ debugName: "deletingId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.togglingId = signal(
      null,
      ...ngDevMode ? [{ debugName: "togglingId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.displayedColumns = ["type", "title", "target", "status", "expireAt", "createdAt", "actions"];
    this.skeletonRows = Array(4).fill(0);
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading.set(true);
    this.error.set(null);
    this.svc.list().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (data) => {
        this.announcements.set(data.data);
        this.total.set(data.total);
        this.loading.set(false);
      },
      error: () => {
        this.error.set("Impossible de charger les annonces.");
        this.loading.set(false);
      }
    });
  }
  openForm(announcement) {
    const ref = this.dialog.open(AdminAnnouncementFormDialogComponent, {
      data: { announcement },
      width: "560px",
      maxWidth: "95vw"
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result)
        return;
      this.saving.set(true);
      const req = announcement ? this.svc.update(announcement.id, result) : this.svc.create(result);
      req.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: () => {
          this.saving.set(false);
          this.load();
        },
        error: () => this.saving.set(false)
      });
    });
  }
  toggleActive(ann) {
    this.togglingId.set(ann.id);
    this.svc.toggle(ann.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (updated) => {
        this.announcements.update((list) => list.map((a) => a.id === updated.id ? updated : a));
        this.togglingId.set(null);
      },
      error: () => this.togglingId.set(null)
    });
  }
  deleteAnnouncement(ann) {
    if (this.deletingId())
      return;
    this.deletingId.set(ann.id);
    this.svc.delete(ann.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.announcements.update((list) => list.filter((a) => a.id !== ann.id));
        this.total.update((n) => n - 1);
        this.deletingId.set(null);
      },
      error: () => this.deletingId.set(null)
    });
  }
  typeLabel(type) {
    const map = {
      info: "Information",
      success: "Succ\xE8s",
      warning: "Avertissement",
      urgent: "Urgent"
    };
    return map[type] ?? type;
  }
  typeIcon(type) {
    const map = {
      info: "info",
      success: "check_circle",
      warning: "warning",
      urgent: "priority_high"
    };
    return map[type] ?? "info";
  }
  static {
    this.\u0275fac = function AdminAnnouncementsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminAnnouncementsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminAnnouncementsComponent, selectors: [["app-admin-announcements"]], decls: 23, vars: 5, consts: [[1, "admin-ann-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon"], [1, "page-title"], [1, "page-subtitle"], [1, "header-right"], [1, "total-badge"], ["mat-flat-button", "", "color", "primary", 1, "new-btn", 3, "click"], [1, "table-card"], ["mode", "indeterminate", 1, "save-bar"], [1, "skeleton-table"], [1, "empty-state", "error-state"], [1, "empty-state"], [1, "table-wrapper"], [1, "skel-row"], [1, "skel-block", "skel-type"], [1, "skel-name-col"], [1, "skel-line", "skel-wide"], [1, "skel-line", "skel-narrow"], [1, "skel-line", "skel-short"], [1, "skel-block", "skel-status"], [1, "skel-actions-wrap"], [1, "skel-block", "skel-act-btn"], [1, "empty-icon-wrap", "err-wrap"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "empty-icon-wrap"], ["mat-table", "", 1, "ann-table", 3, "dataSource"], ["matColumnDef", "type"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "title"], ["matColumnDef", "target"], ["matColumnDef", "status"], ["matColumnDef", "expireAt"], ["mat-cell", "", "class", "date-cell", 4, "matCellDef"], ["matColumnDef", "createdAt"], ["matColumnDef", "actions"], ["mat-header-cell", "", "class", "actions-th", 4, "matHeaderCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", "class", "ann-row", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "ann-title"], [1, "ann-preview"], [1, "target-global"], [1, "target-specific"], [1, "status-badge"], ["mat-cell", "", 1, "date-cell"], [1, "no-expire"], ["mat-header-cell", "", 1, "actions-th"], [1, "actions-cell"], ["mat-icon-button", "", 3, "click", "matTooltip", "disabled"], ["mat-icon-button", "", "matTooltip", "Modifier", 3, "click"], ["mat-icon-button", "", "matTooltip", "Supprimer", 3, "click", "disabled"], ["mat-header-row", ""], ["mat-row", "", 1, "ann-row"]], template: function AdminAnnouncementsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
        \u0275\u0275text(5, "campaign");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div")(7, "h1", 4);
        \u0275\u0275text(8, "Annonces administrateur");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "Messages globaux ou cibl\xE9s envoy\xE9s aux boutiques");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 6);
        \u0275\u0275conditionalCreate(12, AdminAnnouncementsComponent_Conditional_12_Template, 2, 2, "span", 7);
        \u0275\u0275elementStart(13, "button", 8);
        \u0275\u0275listener("click", function AdminAnnouncementsComponent_Template_button_click_13_listener() {
          return ctx.openForm();
        });
        \u0275\u0275elementStart(14, "mat-icon");
        \u0275\u0275text(15, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275text(16, " Nouvelle annonce ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "mat-card", 9);
        \u0275\u0275conditionalCreate(18, AdminAnnouncementsComponent_Conditional_18_Template, 1, 0, "mat-progress-bar", 10);
        \u0275\u0275conditionalCreate(19, AdminAnnouncementsComponent_Conditional_19_Template, 3, 0, "div", 11)(20, AdminAnnouncementsComponent_Conditional_20_Template, 12, 1, "div", 12)(21, AdminAnnouncementsComponent_Conditional_21_Template, 12, 0, "div", 13)(22, AdminAnnouncementsComponent_Conditional_22_Template, 25, 3, "div", 14);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%cover-color", ctx.coverColor());
        \u0275\u0275advance(12);
        \u0275\u0275conditional(ctx.total() > 0 ? 12 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.saving() ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 19 : ctx.error() ? 20 : !ctx.announcements().length ? 21 : 22);
      }
    }, dependencies: [MatCardModule, MatCard, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatDialogModule, MatTooltipModule, MatTooltip, MatProgressBarModule, MatProgressBar, DatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.admin-ann-page[_ngcontent-%COMP%] {\n  padding: 28px 24px;\n  width: 100%;\n  box-sizing: border-box;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--%NS%cover-color, #f59e0b),\n      color-mix(in srgb, var(--%NS%cover-color, #f59e0b) 70%, white));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--%NS%cover-color, #f59e0b) 35%, transparent);\n}\n.page-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.page-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.page-subtitle[_ngcontent-%COMP%] {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #9ca3af;\n}\n.header-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.total-badge[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n  font-size: 13px;\n  font-weight: 600;\n  padding: 6px 14px;\n  border-radius: 20px;\n  border: 1px solid #fde68a;\n}\n.new-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  margin-right: 4px;\n}\n.table-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  overflow: hidden;\n  padding: 0 !important;\n  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.07) !important;\n}\n.save-bar[_ngcontent-%COMP%] {\n  height: 3px;\n}\n.table-wrapper[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.ann-table[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 700px;\n}\n.ann-table[_ngcontent-%COMP%]   th.mat-header-cell[_ngcontent-%COMP%] {\n  background: #fafbff;\n  color: #9ca3af;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 14px 16px;\n  border-bottom: 2px solid #f0f0f8;\n  white-space: nowrap;\n}\n.ann-table[_ngcontent-%COMP%]   td.mat-cell[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-bottom: 1px solid #f8f8f8;\n  vertical-align: middle;\n}\n.ann-table[_ngcontent-%COMP%]   .ann-row[_ngcontent-%COMP%] {\n  transition: background 0.15s;\n}\n.ann-table[_ngcontent-%COMP%]   .ann-row[_ngcontent-%COMP%]:hover {\n  background: #fffef5;\n}\n.ann-table[_ngcontent-%COMP%]   .ann-row[_ngcontent-%COMP%]:last-child   td.mat-cell[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.type-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.type-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.type-badge.type-info[_ngcontent-%COMP%] {\n  background: #dbeafe;\n  color: #1d4ed8;\n}\n.type-badge.type-success[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.type-badge.type-warning[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #d97706;\n}\n.type-badge.type-urgent[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.ann-title[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n}\n.ann-preview[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: #9ca3af;\n  margin-top: 2px;\n  max-width: 300px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.target-global[_ngcontent-%COMP%], \n.target-specific[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  white-space: nowrap;\n}\n.target-global[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.target-specific[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.target-global[_ngcontent-%COMP%] {\n  color: #6366f1;\n}\n.target-specific[_ngcontent-%COMP%] {\n  color: #f59e0b;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-badge.inactive[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.date-cell[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #9ca3af;\n  white-space: nowrap;\n}\n.no-expire[_ngcontent-%COMP%] {\n  color: #d1d5db;\n}\n.actions-th[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.actions-cell[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  justify-content: flex-end;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.skeleton-table[_ngcontent-%COMP%] {\n  padding: 8px 0;\n}\n.skel-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  padding: 14px 24px;\n  border-bottom: 1px solid #f5f5f5;\n}\n.skel-block[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.skel-line[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 6px;\n  height: 12px;\n}\n.skel-type[_ngcontent-%COMP%] {\n  width: 90px;\n  height: 28px;\n  border-radius: 14px;\n}\n.skel-name-col[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-wide[_ngcontent-%COMP%] {\n  width: 55%;\n}\n.skel-narrow[_ngcontent-%COMP%] {\n  width: 80%;\n}\n.skel-short[_ngcontent-%COMP%] {\n  width: 80px;\n}\n.skel-status[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 24px;\n  border-radius: 12px;\n}\n.skel-actions-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.skel-act-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 24px;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #374151;\n  margin: 14px 0 8px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #9ca3af;\n  margin: 0 0 24px;\n}\n.empty-icon-wrap[_ngcontent-%COMP%] {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  background: #fef3c7;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto;\n}\n.empty-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 38px;\n  width: 38px;\n  height: 38px;\n  color: #f59e0b;\n}\n.err-wrap[_ngcontent-%COMP%] {\n  background: #fef2f2;\n}\n.err-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n@media (max-width: 768px) {\n  .admin-ann-page[_ngcontent-%COMP%] {\n    padding: 16px 12px;\n  }\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .header-right[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: flex-end;\n  }\n}\n/*# sourceMappingURL=admin-announcements.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminAnnouncementsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-announcements", standalone: true, imports: [
      DatePipe,
      MatCardModule,
      MatTableModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      MatTooltipModule,
      MatProgressBarModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="admin-ann-page" [style.--cover-color]="coverColor()">\r
\r
  <!-- \u2500\u2500 Header \u2500\u2500 -->\r
  <header class="page-header">\r
    <div class="header-left">\r
      <div class="page-icon">\r
        <mat-icon>campaign</mat-icon>\r
      </div>\r
      <div>\r
        <h1 class="page-title">Annonces administrateur</h1>\r
        <p class="page-subtitle">Messages globaux ou cibl\xE9s envoy\xE9s aux boutiques</p>\r
      </div>\r
    </div>\r
    <div class="header-right">\r
      @if (total() > 0) {\r
        <span class="total-badge">{{ total() }} annonce{{ total() > 1 ? 's' : '' }}</span>\r
      }\r
      <button mat-flat-button color="primary" class="new-btn" (click)="openForm()">\r
        <mat-icon>add</mat-icon> Nouvelle annonce\r
      </button>\r
    </div>\r
  </header>\r
\r
  <!-- \u2500\u2500 Table Card \u2500\u2500 -->\r
  <mat-card class="table-card">\r
\r
    @if (saving()) {\r
      <mat-progress-bar mode="indeterminate" class="save-bar"></mat-progress-bar>\r
    }\r
\r
    @if (loading()) {\r
      <div class="skeleton-table">\r
        @for (row of skeletonRows; track $index) {\r
          <div class="skel-row">\r
            <div class="skel-block skel-type"></div>\r
            <div class="skel-name-col">\r
              <div class="skel-line skel-wide"></div>\r
              <div class="skel-line skel-narrow"></div>\r
            </div>\r
            <div class="skel-line skel-short"></div>\r
            <div class="skel-block skel-status"></div>\r
            <div class="skel-line skel-short"></div>\r
            <div class="skel-actions-wrap">\r
              <div class="skel-block skel-act-btn"></div>\r
              <div class="skel-block skel-act-btn"></div>\r
              <div class="skel-block skel-act-btn"></div>\r
            </div>\r
          </div>\r
        }\r
      </div>\r
\r
    } @else if (error()) {\r
      <div class="empty-state error-state">\r
        <div class="empty-icon-wrap err-wrap"><mat-icon>cloud_off</mat-icon></div>\r
        <h3>Erreur de chargement</h3>\r
        <p>{{ error() }}</p>\r
        <button mat-flat-button color="primary" (click)="load()">\r
          <mat-icon>refresh</mat-icon> R\xE9essayer\r
        </button>\r
      </div>\r
\r
    } @else if (!announcements().length) {\r
      <div class="empty-state">\r
        <div class="empty-icon-wrap"><mat-icon>campaign</mat-icon></div>\r
        <h3>Aucune annonce</h3>\r
        <p>Cr\xE9ez votre premi\xE8re annonce pour les boutiques.</p>\r
        <button mat-flat-button color="primary" (click)="openForm()">\r
          <mat-icon>add</mat-icon> Cr\xE9er une annonce\r
        </button>\r
      </div>\r
\r
    } @else {\r
      <div class="table-wrapper">\r
        <table mat-table [dataSource]="announcements()" class="ann-table">\r
\r
          <!-- Type -->\r
          <ng-container matColumnDef="type">\r
            <th mat-header-cell *matHeaderCellDef>Type</th>\r
            <td mat-cell *matCellDef="let ann">\r
              <div class="type-badge type-{{ ann.type }}">\r
                <mat-icon>{{ typeIcon(ann.type) }}</mat-icon>\r
                <span>{{ typeLabel(ann.type) }}</span>\r
              </div>\r
            </td>\r
          </ng-container>\r
\r
          <!-- Titre + contenu -->\r
          <ng-container matColumnDef="title">\r
            <th mat-header-cell *matHeaderCellDef>Annonce</th>\r
            <td mat-cell *matCellDef="let ann">\r
              <span class="ann-title">{{ ann.title }}</span>\r
              <span class="ann-preview">{{ ann.content }}</span>\r
            </td>\r
          </ng-container>\r
\r
          <!-- Cible -->\r
          <ng-container matColumnDef="target">\r
            <th mat-header-cell *matHeaderCellDef>Cible</th>\r
            <td mat-cell *matCellDef="let ann">\r
              @if (!ann.targetShops?.length) {\r
                <span class="target-global">\r
                  <mat-icon>public</mat-icon> Toutes les boutiques\r
                </span>\r
              } @else {\r
                <span class="target-specific">\r
                  <mat-icon>storefront</mat-icon> {{ ann.targetShops.length }} boutique{{ ann.targetShops.length > 1 ? 's' : '' }}\r
                </span>\r
              }\r
            </td>\r
          </ng-container>\r
\r
          <!-- Statut -->\r
          <ng-container matColumnDef="status">\r
            <th mat-header-cell *matHeaderCellDef>Statut</th>\r
            <td mat-cell *matCellDef="let ann">\r
              <span class="status-badge" [class.active]="ann.active" [class.inactive]="!ann.active">\r
                {{ ann.active ? 'Active' : 'Inactive' }}\r
              </span>\r
            </td>\r
          </ng-container>\r
\r
          <!-- Expiration -->\r
          <ng-container matColumnDef="expireAt">\r
            <th mat-header-cell *matHeaderCellDef>Expiration</th>\r
            <td mat-cell *matCellDef="let ann" class="date-cell">\r
              @if (ann.expireAt) {\r
                {{ ann.expireAt | date:'dd/MM/yyyy' }}\r
              } @else {\r
                <span class="no-expire">\u2014</span>\r
              }\r
            </td>\r
          </ng-container>\r
\r
          <!-- Cr\xE9ation -->\r
          <ng-container matColumnDef="createdAt">\r
            <th mat-header-cell *matHeaderCellDef>Cr\xE9\xE9e le</th>\r
            <td mat-cell *matCellDef="let ann" class="date-cell">\r
              {{ ann.createdAt | date:'dd/MM/yyyy' }}\r
            </td>\r
          </ng-container>\r
\r
          <!-- Actions -->\r
          <ng-container matColumnDef="actions">\r
            <th mat-header-cell *matHeaderCellDef class="actions-th">Actions</th>\r
            <td mat-cell *matCellDef="let ann">\r
              <div class="actions-cell">\r
                <button mat-icon-button\r
                  [matTooltip]="ann.active ? 'D\xE9sactiver' : 'Activer'"\r
                  [disabled]="togglingId() === ann.id"\r
                  [style.color]="ann.active ? '#22c55e' : '#9ca3af'"\r
                  (click)="toggleActive(ann)">\r
                  <mat-icon>{{ ann.active ? 'toggle_on' : 'toggle_off' }}</mat-icon>\r
                </button>\r
                <button mat-icon-button matTooltip="Modifier" (click)="openForm(ann)">\r
                  <mat-icon>edit</mat-icon>\r
                </button>\r
                <button mat-icon-button matTooltip="Supprimer"\r
                  [disabled]="deletingId() === ann.id"\r
                  [style.color]="'#ef4444'"\r
                  (click)="deleteAnnouncement(ann)">\r
                  <mat-icon>delete_outline</mat-icon>\r
                </button>\r
              </div>\r
            </td>\r
          </ng-container>\r
\r
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
          <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="ann-row"></tr>\r
        </table>\r
      </div>\r
    }\r
\r
  </mat-card>\r
</div>\r
`, styles: ["/* src/app/features/admin/announcements/admin-announcements.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.admin-ann-page {\n  padding: 28px 24px;\n  width: 100%;\n  box-sizing: border-box;\n}\n.page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--cover-color, #f59e0b),\n      color-mix(in srgb, var(--cover-color, #f59e0b) 70%, white));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--cover-color, #f59e0b) 35%, transparent);\n}\n.page-icon mat-icon {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.page-title {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.page-subtitle {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #9ca3af;\n}\n.header-right {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.total-badge {\n  background: #fef3c7;\n  color: #92400e;\n  font-size: 13px;\n  font-weight: 600;\n  padding: 6px 14px;\n  border-radius: 20px;\n  border: 1px solid #fde68a;\n}\n.new-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  margin-right: 4px;\n}\n.table-card {\n  border-radius: 16px !important;\n  overflow: hidden;\n  padding: 0 !important;\n  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.07) !important;\n}\n.save-bar {\n  height: 3px;\n}\n.table-wrapper {\n  overflow-x: auto;\n}\n.ann-table {\n  width: 100%;\n  min-width: 700px;\n}\n.ann-table th.mat-header-cell {\n  background: #fafbff;\n  color: #9ca3af;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 14px 16px;\n  border-bottom: 2px solid #f0f0f8;\n  white-space: nowrap;\n}\n.ann-table td.mat-cell {\n  padding: 12px 16px;\n  border-bottom: 1px solid #f8f8f8;\n  vertical-align: middle;\n}\n.ann-table .ann-row {\n  transition: background 0.15s;\n}\n.ann-table .ann-row:hover {\n  background: #fffef5;\n}\n.ann-table .ann-row:last-child td.mat-cell {\n  border-bottom: none;\n}\n.type-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.type-badge mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.type-badge.type-info {\n  background: #dbeafe;\n  color: #1d4ed8;\n}\n.type-badge.type-success {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.type-badge.type-warning {\n  background: #fef3c7;\n  color: #d97706;\n}\n.type-badge.type-urgent {\n  background: #fee2e2;\n  color: #dc2626;\n}\n.ann-title {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n}\n.ann-preview {\n  display: block;\n  font-size: 12px;\n  color: #9ca3af;\n  margin-top: 2px;\n  max-width: 300px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.target-global,\n.target-specific {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  white-space: nowrap;\n}\n.target-global mat-icon,\n.target-specific mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.target-global {\n  color: #6366f1;\n}\n.target-specific {\n  color: #f59e0b;\n}\n.status-badge {\n  display: inline-block;\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n}\n.status-badge.active {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-badge.inactive {\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.date-cell {\n  font-size: 13px;\n  color: #9ca3af;\n  white-space: nowrap;\n}\n.no-expire {\n  color: #d1d5db;\n}\n.actions-th {\n  text-align: right;\n}\n.actions-cell {\n  display: flex;\n  gap: 2px;\n  justify-content: flex-end;\n}\n@keyframes shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.skeleton-table {\n  padding: 8px 0;\n}\n.skel-row {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  padding: 14px 24px;\n  border-bottom: 1px solid #f5f5f5;\n}\n.skel-block {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.skel-line {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 6px;\n  height: 12px;\n}\n.skel-type {\n  width: 90px;\n  height: 28px;\n  border-radius: 14px;\n}\n.skel-name-col {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-wide {\n  width: 55%;\n}\n.skel-narrow {\n  width: 80%;\n}\n.skel-short {\n  width: 80px;\n}\n.skel-status {\n  width: 60px;\n  height: 24px;\n  border-radius: 12px;\n}\n.skel-actions-wrap {\n  display: flex;\n  gap: 6px;\n}\n.skel-act-btn {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 24px;\n}\n.empty-state h3 {\n  font-size: 16px;\n  color: #374151;\n  margin: 14px 0 8px;\n}\n.empty-state p {\n  font-size: 14px;\n  color: #9ca3af;\n  margin: 0 0 24px;\n}\n.empty-icon-wrap {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  background: #fef3c7;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto;\n}\n.empty-icon-wrap mat-icon {\n  font-size: 38px;\n  width: 38px;\n  height: 38px;\n  color: #f59e0b;\n}\n.err-wrap {\n  background: #fef2f2;\n}\n.err-wrap mat-icon {\n  color: #fca5a5;\n}\n@media (max-width: 768px) {\n  .admin-ann-page {\n    padding: 16px 12px;\n  }\n  .page-title {\n    font-size: 18px;\n  }\n  .header-right {\n    width: 100%;\n    justify-content: flex-end;\n  }\n}\n/*# sourceMappingURL=admin-announcements.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminAnnouncementsComponent, { className: "AdminAnnouncementsComponent", filePath: "src/app/features/admin/announcements/admin-announcements.component.ts", lineNumber: 33 });
})();
export {
  AdminAnnouncementsComponent
};
//# debugId=0edb0de3-9d84-566f-8a34-f9de883697a7
//# sourceMappingURL=chunk-5IWOSIFG.js.map
