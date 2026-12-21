import {
  REVOCATION_REASON_MAX,
  geststockError,
  isGeststockAuthorizationUrl,
  revocationReasonError,
  suspensionReasonLabel
} from "./chunk-YFNSLXMH.js";
import {
  COVER_COLORS,
  SHOP_LOGOS
} from "./chunk-3D3V3IGD.js";
import {
  GeststockSyncService
} from "./chunk-DRPI5LYX.js";
import {
  BROWSER_NAVIGATE,
  GeststockLinkService
} from "./chunk-DRWHOUHW.js";
import {
  shopShareUrl
} from "./chunk-UCWV5CPY.js";
import {
  SeoService
} from "./chunk-NWTZC5WX.js";
import {
  UploadService
} from "./chunk-RB27CZUW.js";
import {
  MatDialog,
  MatDialogActions,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4I7Z42KS.js";
import {
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatHint,
  MatInput,
  MatInputModule,
  MatLabel,
  MatPrefix,
  MatSuffix
} from "./chunk-W4ZTFQBR.js";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-O3J4DD5E.js";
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
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-7NHOTCMK.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-2P43YVJ5.js";
import "./chunk-ETQMGDTS.js";
import "./chunk-3NRS32SA.js";
import "./chunk-HDTGSNSR.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import "./chunk-JSDHMHAJ.js";
import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  A11yModule,
  AriaDescriber,
  InteractivityChecker,
  MatRipple,
  MatRippleModule,
  _IdGenerator,
  _animationsDisabled
} from "./chunk-JYN2K63X.js";
import {
  BidiModule,
  MatIcon,
  MatIconModule,
  _CdkPrivateStyleLoader,
  _VisuallyHiddenLoader
} from "./chunk-RXED5YZD.js";
import {
  Router
} from "./chunk-ZYXMN233.js";
import {
  DatePipe,
  HttpClient,
  HttpErrorResponse
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  Directive,
  ElementRef,
  Injectable,
  InjectionToken,
  Input,
  NgModule,
  NgZone,
  Renderer2,
  ViewChild,
  ViewEncapsulation,
  booleanAttribute,
  computed,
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
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/core/services/shop-stats.service.ts
var ShopStatsService = class _ShopStatsService {
  constructor() {
    this.http = inject(HttpClient);
  }
  getStats(shopId) {
    return this.http.get(`${environment.apiUrl}/shops/${shopId}/stats`);
  }
  static {
    this.\u0275fac = function ShopStatsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopStatsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ShopStatsService, factory: _ShopStatsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopStatsService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/core/services/recovery-email.service.ts
var RecoveryEmailService = class _RecoveryEmailService {
  constructor(http) {
    this.http = http;
    this.apiUrl = environment.apiUrl;
  }
  // Demander un email de récupération (mot de passe actuel exigé) et envoyer l'OTP.
  // L'email ne remplace l'actuel qu'après vérification du code.
  addRecoveryEmail(email, currentPassword) {
    const body = { email, currentPassword };
    return this.http.post(`${this.apiUrl}/user/recovery-email`, body);
  }
  // Vérifier l'OTP pour l'email de récupération
  verifyRecoveryEmail(email, otp) {
    return this.http.post(`${this.apiUrl}/user/verify-recovery-email`, { email, otp });
  }
  static {
    this.\u0275fac = function RecoveryEmailService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RecoveryEmailService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RecoveryEmailService, factory: _RecoveryEmailService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RecoveryEmailService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// node_modules/@angular/material/fesm2022/badge.mjs
var MAT_BADGE_CONFIG = new InjectionToken("MAT_BADGE_CONFIG");
var BADGE_CONTENT_CLASS = "mat-badge-content";
var _MatBadgeStyleLoader = class __MatBadgeStyleLoader {
  static \u0275fac = function _MatBadgeStyleLoader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || __MatBadgeStyleLoader)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: __MatBadgeStyleLoader,
    selectors: [["ng-component"]],
    decls: 0,
    vars: 0,
    template: function _MatBadgeStyleLoader_Template(rf, ctx) {
    },
    styles: [".mat-badge {\n  position: relative;\n}\n.mat-badge.mat-badge {\n  overflow: visible;\n}\n\n.mat-badge-content {\n  position: absolute;\n  text-align: center;\n  display: inline-block;\n  transition: transform 200ms ease-in-out;\n  transform: scale(0.6);\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  box-sizing: border-box;\n  pointer-events: none;\n  background-color: var(--%NS%mat-badge-background-color, var(--%NS%mat-sys-error));\n  color: var(--%NS%mat-badge-text-color, var(--%NS%mat-sys-on-error));\n  font-family: var(--%NS%mat-badge-text-font, var(--%NS%mat-sys-label-small-font));\n  font-weight: var(--%NS%mat-badge-text-weight, var(--%NS%mat-sys-label-small-weight));\n  border-radius: var(--%NS%mat-badge-container-shape, var(--%NS%mat-sys-corner-full));\n}\n.mat-badge-above .mat-badge-content {\n  bottom: 100%;\n}\n.mat-badge-below .mat-badge-content {\n  top: 100%;\n}\n.mat-badge-before .mat-badge-content {\n  right: 100%;\n}\n[dir=rtl] .mat-badge-before .mat-badge-content {\n  right: auto;\n  left: 100%;\n}\n.mat-badge-after .mat-badge-content {\n  left: 100%;\n}\n[dir=rtl] .mat-badge-after .mat-badge-content {\n  left: auto;\n  right: 100%;\n}\n@media (forced-colors: active) {\n  .mat-badge-content {\n    outline: solid 1px;\n    border-radius: 0;\n  }\n}\n\n.mat-badge-disabled .mat-badge-content {\n  background-color: var(--%NS%mat-badge-disabled-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-error) 38%, transparent));\n  color: var(--%NS%mat-badge-disabled-state-text-color, var(--%NS%mat-sys-on-error));\n}\n\n.mat-badge-hidden .mat-badge-content {\n  display: none;\n}\n\n.ng-animate-disabled .mat-badge-content,\n.mat-badge-content._mat-animation-noopable {\n  transition: none;\n}\n\n.mat-badge-content.mat-badge-active {\n  transform: none;\n}\n\n.mat-badge-small .mat-badge-content {\n  width: var(--%NS%mat-badge-legacy-small-size-container-size, unset);\n  height: var(--%NS%mat-badge-legacy-small-size-container-size, unset);\n  min-width: var(--%NS%mat-badge-small-size-container-size, 6px);\n  min-height: var(--%NS%mat-badge-small-size-container-size, 6px);\n  line-height: var(--%NS%mat-badge-small-size-line-height, 6px);\n  padding: var(--%NS%mat-badge-small-size-container-padding, 0);\n  font-size: var(--%NS%mat-badge-small-size-text-size, 0);\n  margin: var(--%NS%mat-badge-small-size-container-offset, -6px 0);\n}\n.mat-badge-small.mat-badge-overlap .mat-badge-content {\n  margin: var(--%NS%mat-badge-small-size-container-overlap-offset, -6px);\n}\n\n.mat-badge-medium .mat-badge-content {\n  width: var(--%NS%mat-badge-legacy-container-size, unset);\n  height: var(--%NS%mat-badge-legacy-container-size, unset);\n  min-width: var(--%NS%mat-badge-container-size, 16px);\n  min-height: var(--%NS%mat-badge-container-size, 16px);\n  line-height: var(--%NS%mat-badge-line-height, 16px);\n  padding: var(--%NS%mat-badge-container-padding, 0 4px);\n  font-size: var(--%NS%mat-badge-text-size, var(--%NS%mat-sys-label-small-size));\n  margin: var(--%NS%mat-badge-container-offset, -12px 0);\n}\n.mat-badge-medium.mat-badge-overlap .mat-badge-content {\n  margin: var(--%NS%mat-badge-container-overlap-offset, -12px);\n}\n\n.mat-badge-large .mat-badge-content {\n  width: var(--%NS%mat-badge-legacy-large-size-container-size, unset);\n  height: var(--%NS%mat-badge-legacy-large-size-container-size, unset);\n  min-width: var(--%NS%mat-badge-large-size-container-size, 16px);\n  min-height: var(--%NS%mat-badge-large-size-container-size, 16px);\n  line-height: var(--%NS%mat-badge-large-size-line-height, 16px);\n  padding: var(--%NS%mat-badge-large-size-container-padding, 0 4px);\n  font-size: var(--%NS%mat-badge-large-size-text-size, var(--%NS%mat-sys-label-small-size));\n  margin: var(--%NS%mat-badge-large-size-container-offset, -12px 0);\n}\n.mat-badge-large.mat-badge-overlap .mat-badge-content {\n  margin: var(--%NS%mat-badge-large-size-container-overlap-offset, -12px);\n}\n"],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(_MatBadgeStyleLoader, [{
    type: Component,
    args: [{
      encapsulation: ViewEncapsulation.None,
      template: "",
      styles: [".mat-badge {\n  position: relative;\n}\n.mat-badge.mat-badge {\n  overflow: visible;\n}\n\n.mat-badge-content {\n  position: absolute;\n  text-align: center;\n  display: inline-block;\n  transition: transform 200ms ease-in-out;\n  transform: scale(0.6);\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  box-sizing: border-box;\n  pointer-events: none;\n  background-color: var(--mat-badge-background-color, var(--mat-sys-error));\n  color: var(--mat-badge-text-color, var(--mat-sys-on-error));\n  font-family: var(--mat-badge-text-font, var(--mat-sys-label-small-font));\n  font-weight: var(--mat-badge-text-weight, var(--mat-sys-label-small-weight));\n  border-radius: var(--mat-badge-container-shape, var(--mat-sys-corner-full));\n}\n.mat-badge-above .mat-badge-content {\n  bottom: 100%;\n}\n.mat-badge-below .mat-badge-content {\n  top: 100%;\n}\n.mat-badge-before .mat-badge-content {\n  right: 100%;\n}\n[dir=rtl] .mat-badge-before .mat-badge-content {\n  right: auto;\n  left: 100%;\n}\n.mat-badge-after .mat-badge-content {\n  left: 100%;\n}\n[dir=rtl] .mat-badge-after .mat-badge-content {\n  left: auto;\n  right: 100%;\n}\n@media (forced-colors: active) {\n  .mat-badge-content {\n    outline: solid 1px;\n    border-radius: 0;\n  }\n}\n\n.mat-badge-disabled .mat-badge-content {\n  background-color: var(--mat-badge-disabled-state-background-color, color-mix(in srgb, var(--mat-sys-error) 38%, transparent));\n  color: var(--mat-badge-disabled-state-text-color, var(--mat-sys-on-error));\n}\n\n.mat-badge-hidden .mat-badge-content {\n  display: none;\n}\n\n.ng-animate-disabled .mat-badge-content,\n.mat-badge-content._mat-animation-noopable {\n  transition: none;\n}\n\n.mat-badge-content.mat-badge-active {\n  transform: none;\n}\n\n.mat-badge-small .mat-badge-content {\n  width: var(--mat-badge-legacy-small-size-container-size, unset);\n  height: var(--mat-badge-legacy-small-size-container-size, unset);\n  min-width: var(--mat-badge-small-size-container-size, 6px);\n  min-height: var(--mat-badge-small-size-container-size, 6px);\n  line-height: var(--mat-badge-small-size-line-height, 6px);\n  padding: var(--mat-badge-small-size-container-padding, 0);\n  font-size: var(--mat-badge-small-size-text-size, 0);\n  margin: var(--mat-badge-small-size-container-offset, -6px 0);\n}\n.mat-badge-small.mat-badge-overlap .mat-badge-content {\n  margin: var(--mat-badge-small-size-container-overlap-offset, -6px);\n}\n\n.mat-badge-medium .mat-badge-content {\n  width: var(--mat-badge-legacy-container-size, unset);\n  height: var(--mat-badge-legacy-container-size, unset);\n  min-width: var(--mat-badge-container-size, 16px);\n  min-height: var(--mat-badge-container-size, 16px);\n  line-height: var(--mat-badge-line-height, 16px);\n  padding: var(--mat-badge-container-padding, 0 4px);\n  font-size: var(--mat-badge-text-size, var(--mat-sys-label-small-size));\n  margin: var(--mat-badge-container-offset, -12px 0);\n}\n.mat-badge-medium.mat-badge-overlap .mat-badge-content {\n  margin: var(--mat-badge-container-overlap-offset, -12px);\n}\n\n.mat-badge-large .mat-badge-content {\n  width: var(--mat-badge-legacy-large-size-container-size, unset);\n  height: var(--mat-badge-legacy-large-size-container-size, unset);\n  min-width: var(--mat-badge-large-size-container-size, 16px);\n  min-height: var(--mat-badge-large-size-container-size, 16px);\n  line-height: var(--mat-badge-large-size-line-height, 16px);\n  padding: var(--mat-badge-large-size-container-padding, 0 4px);\n  font-size: var(--mat-badge-large-size-text-size, var(--mat-sys-label-small-size));\n  margin: var(--mat-badge-large-size-container-offset, -12px 0);\n}\n.mat-badge-large.mat-badge-overlap .mat-badge-content {\n  margin: var(--mat-badge-large-size-container-overlap-offset, -12px);\n}\n"]
    }]
  }], null, null);
})();
var MatBadge = class _MatBadge {
  _ngZone = inject(NgZone);
  _elementRef = inject(ElementRef);
  _ariaDescriber = inject(AriaDescriber);
  _renderer = inject(Renderer2);
  _animationsDisabled = _animationsDisabled();
  _idGenerator = inject(_IdGenerator);
  get color() {
    return this._color;
  }
  set color(value) {
    this._setColor(value);
    this._color = value;
  }
  _color;
  overlap;
  disabled = false;
  position;
  get content() {
    return this._content;
  }
  set content(newContent) {
    this._updateRenderedContent(newContent);
  }
  _content;
  get description() {
    return this._description;
  }
  set description(newDescription) {
    this._updateDescription(newDescription);
  }
  _description;
  size;
  hidden = false;
  _badgeElement;
  _inlineBadgeDescription;
  _isInitialized = false;
  _interactivityChecker = inject(InteractivityChecker);
  _document = inject(DOCUMENT);
  constructor() {
    const config = inject(MAT_BADGE_CONFIG, {
      optional: true
    });
    const styleLoader = inject(_CdkPrivateStyleLoader);
    styleLoader.load(_MatBadgeStyleLoader);
    styleLoader.load(_VisuallyHiddenLoader);
    this._color = config?.color || "primary";
    this.overlap = config?.overlap ?? true;
    this.position = config?.position || "above after";
    this.size = config?.size || "medium";
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      const nativeElement = this._elementRef.nativeElement;
      if (nativeElement.nodeType !== nativeElement.ELEMENT_NODE) {
        throw Error("matBadge must be attached to an element node.");
      }
    }
  }
  isAbove() {
    return this.position.indexOf("below") === -1;
  }
  isAfter() {
    return this.position.indexOf("before") === -1;
  }
  getBadgeElement() {
    return this._badgeElement;
  }
  ngOnInit() {
    this._clearExistingBadges();
    if (this.content && !this._badgeElement) {
      this._badgeElement = this._createBadgeElement();
      this._updateRenderedContent(this.content);
    }
    this._isInitialized = true;
  }
  ngAfterViewInit() {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      const nativeElement = this._elementRef.nativeElement;
      if (nativeElement.tagName.toLowerCase() === "mat-icon" && nativeElement.getAttribute("aria-hidden") === "true") {
        console.warn(`Detected a matBadge on an "aria-hidden" "<mat-icon>". Consider setting aria-hidden="false" in order to surface the information assistive technology.
${nativeElement.outerHTML}`);
      }
    }
  }
  ngOnDestroy() {
    if (this._renderer.destroyNode) {
      this._renderer.destroyNode(this._badgeElement);
      this._inlineBadgeDescription?.remove();
    }
    this._ariaDescriber.removeDescription(this._elementRef.nativeElement, this.description);
  }
  _isHostInteractive() {
    return this._interactivityChecker.isFocusable(this._elementRef.nativeElement, {
      ignoreVisibility: true
    });
  }
  _createBadgeElement() {
    const badgeElement = this._renderer.createElement("span");
    const activeClass = "mat-badge-active";
    badgeElement.setAttribute("id", this._idGenerator.getId("mat-badge-content-"));
    badgeElement.setAttribute("aria-hidden", "true");
    badgeElement.classList.add(BADGE_CONTENT_CLASS);
    if (this._animationsDisabled) {
      badgeElement.classList.add("_mat-animation-noopable");
    }
    this._elementRef.nativeElement.appendChild(badgeElement);
    if (typeof requestAnimationFrame === "function" && !this._animationsDisabled) {
      this._ngZone.runOutsideAngular(() => {
        requestAnimationFrame(() => {
          badgeElement.classList.add(activeClass);
        });
      });
    } else {
      badgeElement.classList.add(activeClass);
    }
    return badgeElement;
  }
  _updateRenderedContent(newContent) {
    const newContentNormalized = `${newContent ?? ""}`.trim();
    if (this._isInitialized && newContentNormalized && !this._badgeElement) {
      this._badgeElement = this._createBadgeElement();
    }
    if (this._badgeElement) {
      this._badgeElement.textContent = newContentNormalized;
    }
    this._content = newContentNormalized;
  }
  _updateDescription(newDescription) {
    this._ariaDescriber.removeDescription(this._elementRef.nativeElement, this.description);
    if (!newDescription || this._isHostInteractive()) {
      this._removeInlineDescription();
    }
    this._description = newDescription;
    if (this._isHostInteractive()) {
      this._ariaDescriber.describe(this._elementRef.nativeElement, newDescription);
    } else {
      this._updateInlineDescription();
    }
  }
  _updateInlineDescription() {
    if (!this._inlineBadgeDescription) {
      this._inlineBadgeDescription = this._document.createElement("span");
      this._inlineBadgeDescription.classList.add("cdk-visually-hidden");
    }
    this._inlineBadgeDescription.textContent = this.description;
    this._badgeElement?.appendChild(this._inlineBadgeDescription);
  }
  _removeInlineDescription() {
    this._inlineBadgeDescription?.remove();
    this._inlineBadgeDescription = void 0;
  }
  _setColor(colorPalette) {
    const classList = this._elementRef.nativeElement.classList;
    classList.remove(`mat-badge-${this._color}`);
    if (colorPalette) {
      classList.add(`mat-badge-${colorPalette}`);
    }
  }
  _clearExistingBadges() {
    const badges = this._elementRef.nativeElement.querySelectorAll(`:scope > .${BADGE_CONTENT_CLASS}`);
    for (const badgeElement of Array.from(badges)) {
      if (badgeElement !== this._badgeElement) {
        badgeElement.remove();
      }
    }
  }
  static \u0275fac = function MatBadge_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBadge)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatBadge,
    selectors: [["", "matBadge", ""]],
    hostAttrs: [1, "mat-badge"],
    hostVars: 20,
    hostBindings: function MatBadge_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("mat-badge-overlap", ctx.overlap)("mat-badge-above", ctx.isAbove())("mat-badge-below", !ctx.isAbove())("mat-badge-before", !ctx.isAfter())("mat-badge-after", ctx.isAfter())("mat-badge-small", ctx.size === "small")("mat-badge-medium", ctx.size === "medium")("mat-badge-large", ctx.size === "large")("mat-badge-hidden", ctx.hidden || !ctx.content)("mat-badge-disabled", ctx.disabled);
      }
    },
    inputs: {
      color: [0, "matBadgeColor", "color"],
      overlap: [2, "matBadgeOverlap", "overlap", booleanAttribute],
      disabled: [2, "matBadgeDisabled", "disabled", booleanAttribute],
      position: [0, "matBadgePosition", "position"],
      content: [0, "matBadge", "content"],
      description: [0, "matBadgeDescription", "description"],
      size: [0, "matBadgeSize", "size"],
      hidden: [2, "matBadgeHidden", "hidden", booleanAttribute]
    }
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBadge, [{
    type: Directive,
    args: [{
      selector: "[matBadge]",
      host: {
        "class": "mat-badge",
        "[class.mat-badge-overlap]": "overlap",
        "[class.mat-badge-above]": "isAbove()",
        "[class.mat-badge-below]": "!isAbove()",
        "[class.mat-badge-before]": "!isAfter()",
        "[class.mat-badge-after]": "isAfter()",
        "[class.mat-badge-small]": 'size === "small"',
        "[class.mat-badge-medium]": 'size === "medium"',
        "[class.mat-badge-large]": 'size === "large"',
        "[class.mat-badge-hidden]": "hidden || !content",
        "[class.mat-badge-disabled]": "disabled"
      }
    }]
  }], () => [], {
    color: [{
      type: Input,
      args: ["matBadgeColor"]
    }],
    overlap: [{
      type: Input,
      args: [{
        alias: "matBadgeOverlap",
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "matBadgeDisabled",
        transform: booleanAttribute
      }]
    }],
    position: [{
      type: Input,
      args: ["matBadgePosition"]
    }],
    content: [{
      type: Input,
      args: ["matBadge"]
    }],
    description: [{
      type: Input,
      args: ["matBadgeDescription"]
    }],
    size: [{
      type: Input,
      args: ["matBadgeSize"]
    }],
    hidden: [{
      type: Input,
      args: [{
        alias: "matBadgeHidden",
        transform: booleanAttribute
      }]
    }]
  });
})();
var MatBadgeModule = class _MatBadgeModule {
  static \u0275fac = function MatBadgeModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBadgeModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatBadgeModule,
    imports: [A11yModule, MatBadge, _MatBadgeStyleLoader],
    exports: [MatBadge, BidiModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [A11yModule, BidiModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBadgeModule, [{
    type: NgModule,
    args: [{
      imports: [A11yModule, MatBadge, _MatBadgeStyleLoader],
      exports: [MatBadge, BidiModule]
    }]
  }], null, null);
})();

// src/app/features/integrations/geststock/geststock-revoke-dialog.component.ts
function GeststockRevokeDialogComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
var GeststockRevokeDialogComponent = class _GeststockRevokeDialogComponent {
  constructor() {
    this.ref = inject(MatDialogRef);
    this.max = REVOCATION_REASON_MAX;
    this.reason = signal(
      "",
      ...ngDevMode ? [{ debugName: "reason" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = computed(
      () => revocationReasonError(this.reason()),
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  confirm() {
    if (this.error())
      return;
    const reason = this.reason().trim();
    this.ref.close(reason ? { reason } : {});
  }
  cancel() {
    this.ref.close(void 0);
  }
  static {
    this.\u0275fac = function GeststockRevokeDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockRevokeDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GeststockRevokeDialogComponent, selectors: [["app-geststock-revoke-dialog"]], decls: 16, vars: 5, consts: [["mat-dialog-title", ""], ["mat-dialog-content", ""], ["for", "geststock-revoke-reason", 1, "revoke-label"], ["id", "geststock-revoke-reason", "rows", "3", 1, "revoke-reason", 3, "input", "value"], [1, "revoke-count"], ["role", "alert", 1, "revoke-error"], ["mat-dialog-actions", "", "align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "warn", "type", "button", "data-test", "confirm", 3, "click", "disabled"]], template: function GeststockRevokeDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "h2", 0);
        \u0275\u0275text(1, "D\xE9connecter GestStock ?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "div", 1)(3, "p");
        \u0275\u0275text(4, " Votre boutique cessera d\u2019\xE9changer catalogue, stock et commandes avec GestStock. Pour la reconnecter, il faudra demander une nouvelle liaison. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "label", 2);
        \u0275\u0275text(6, "Motif (facultatif)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "textarea", 3);
        \u0275\u0275listener("input", function GeststockRevokeDialogComponent_Template_textarea_input_7_listener($event) {
          return ctx.reason.set($event.target.value);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "p", 4);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(10, GeststockRevokeDialogComponent_Conditional_10_Template, 2, 1, "p", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 6)(12, "button", 7);
        \u0275\u0275listener("click", function GeststockRevokeDialogComponent_Template_button_click_12_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(13, "Annuler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "button", 8);
        \u0275\u0275listener("click", function GeststockRevokeDialogComponent_Template_button_click_14_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(15, " D\xE9connecter ");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275advance(7);
        \u0275\u0275property("value", ctx.reason());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2("", ctx.reason().trim().length, " / ", ctx.max);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_2_0 = ctx.error()) ? 10 : -1, tmp_2_0);
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", !!ctx.error());
      }
    }, dependencies: [MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatButtonModule, MatButton], styles: ["\n.revoke-label[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 600;\n  margin-top: 12px;\n}\n.revoke-reason[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  margin-top: 4px;\n  font: inherit;\n}\n.revoke-count[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 0.8rem;\n  color: #666;\n  text-align: right;\n}\n.revoke-error[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  color: #c62828;\n}\n/*# sourceMappingURL=geststock-revoke-dialog.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockRevokeDialogComponent, [{
    type: Component,
    args: [{ selector: "app-geststock-revoke-dialog", standalone: true, imports: [MatDialogModule, MatButtonModule], template: `
    <h2 mat-dialog-title>D\xE9connecter GestStock ?</h2>
    <div mat-dialog-content>
      <p>
        Votre boutique cessera d\u2019\xE9changer catalogue, stock et commandes avec GestStock. Pour la reconnecter, il faudra
        demander une nouvelle liaison.
      </p>
      <label class="revoke-label" for="geststock-revoke-reason">Motif (facultatif)</label>
      <textarea
        id="geststock-revoke-reason"
        class="revoke-reason"
        rows="3"
        [value]="reason()"
        (input)="reason.set($any($event.target).value)"
      ></textarea>
      <p class="revoke-count">{{ reason().trim().length }} / {{ max }}</p>
      @if (error(); as error) {
        <p class="revoke-error" role="alert">{{ error }}</p>
      }
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button type="button" (click)="cancel()">Annuler</button>
      <button mat-flat-button color="warn" type="button" data-test="confirm" [disabled]="!!error()" (click)="confirm()">
        D\xE9connecter
      </button>
    </div>
  `, changeDetection: ChangeDetectionStrategy.Eager, styles: ["/* angular:styles/component:scss;fbae1ebe65b622ef;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\integrations\\geststock\\geststock-revoke-dialog.component.ts */\n.revoke-label {\n  display: block;\n  font-weight: 600;\n  margin-top: 12px;\n}\n.revoke-reason {\n  width: 100%;\n  box-sizing: border-box;\n  margin-top: 4px;\n  font: inherit;\n}\n.revoke-count {\n  margin: 4px 0 0;\n  font-size: 0.8rem;\n  color: #666;\n  text-align: right;\n}\n.revoke-error {\n  margin: 4px 0 0;\n  color: #c62828;\n}\n/*# sourceMappingURL=geststock-revoke-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GeststockRevokeDialogComponent, { className: "GeststockRevokeDialogComponent", filePath: "src/app/features/integrations/geststock/geststock-revoke-dialog.component.ts", lineNumber: 55 });
})();

// src/app/features/integrations/geststock/geststock-match-categories-dialog.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function GeststockMatchCategoriesDialogComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Chargement...");
    \u0275\u0275elementEnd();
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_5_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function GeststockMatchCategoriesDialogComponent_Conditional_5_For_5_Template_button_click_0_listener() {
      const cat_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectGeststock(cat_r3));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "category");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.selectedGeststock()?.id === cat_r3.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", cat_r3.name, " ");
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_5_ForEmpty_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Aucune");
    \u0275\u0275elementEnd();
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_5_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function GeststockMatchCategoriesDialogComponent_Conditional_5_For_14_Template_button_click_0_listener() {
      const cat_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectLocal(cat_r5));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "store");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.selectedLocal()?.id === cat_r5.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", cat_r5.name, " ");
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_5_ForEmpty_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Aucune");
    \u0275\u0275elementEnd();
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.matchError());
  }
}
function GeststockMatchCategoriesDialogComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "h3", 8);
    \u0275\u0275text(3, "Categories GestStock");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, GeststockMatchCategoriesDialogComponent_Conditional_5_For_5_Template, 4, 3, "button", 9, _forTrack0, false, GeststockMatchCategoriesDialogComponent_Conditional_5_ForEmpty_6_Template, 2, 0, "p", 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 10)(8, "mat-icon");
    \u0275\u0275text(9, "compare_arrows");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 7)(11, "h3", 8);
    \u0275\u0275text(12, "Categories locales");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(13, GeststockMatchCategoriesDialogComponent_Conditional_5_For_14_Template, 4, 3, "button", 9, _forTrack0, false, GeststockMatchCategoriesDialogComponent_Conditional_5_ForEmpty_15_Template, 2, 0, "p", 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(16, GeststockMatchCategoriesDialogComponent_Conditional_5_Conditional_16_Template, 2, 1, "p", 2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.geststockList());
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r0.localList());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.matchError() ? 16 : -1);
  }
}
var GeststockMatchCategoriesDialogComponent = class _GeststockMatchCategoriesDialogComponent {
  constructor() {
    this.sync = inject(GeststockSyncService);
    this.dialogRef = inject(MatDialogRef);
    this.loading = signal(
      true,
      ...ngDevMode ? [{ debugName: "loading" }] : (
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
    this.matchError = signal(
      null,
      ...ngDevMode ? [{ debugName: "matchError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.matching = signal(
      false,
      ...ngDevMode ? [{ debugName: "matching" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.geststockList = signal(
      [],
      ...ngDevMode ? [{ debugName: "geststockList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.localList = signal(
      [],
      ...ngDevMode ? [{ debugName: "localList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedGeststock = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedGeststock" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedLocal = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedLocal" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.canMatch = computed(
      () => this.selectedGeststock() !== null && this.selectedLocal() !== null,
      ...ngDevMode ? [{ debugName: "canMatch" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.loadUnmatched();
  }
  selectGeststock(cat) {
    this.selectedGeststock.set(this.selectedGeststock()?.id === cat.id ? null : cat);
  }
  selectLocal(cat) {
    this.selectedLocal.set(this.selectedLocal()?.id === cat.id ? null : cat);
  }
  match() {
    const gs = this.selectedGeststock();
    const local = this.selectedLocal();
    if (!gs || !local || this.matching())
      return;
    this.matching.set(true);
    this.matchError.set(null);
    this.sync.matchCategory(gs.id, local.id).subscribe({
      next: () => {
        this.matching.set(false);
        this.selectedGeststock.set(null);
        this.selectedLocal.set(null);
        this.loadUnmatched();
      },
      error: () => {
        this.matching.set(false);
        this.matchError.set("Le rapprochement a echoue. Reessayez.");
      }
    });
  }
  close() {
    this.dialogRef.close();
  }
  loadUnmatched() {
    this.loading.set(true);
    this.error.set(null);
    this.sync.getUnmatched().subscribe({
      next: (data) => {
        this.geststockList.set(data.geststockCategories);
        this.localList.set(data.localCategories);
        this.loading.set(false);
        if (data.geststockCategories.length === 0 && data.localCategories.length === 0) {
          this.dialogRef.close();
        }
      },
      error: () => {
        this.loading.set(false);
        this.error.set("Impossible de charger les categories. Reessayez.");
      }
    });
  }
  static {
    this.\u0275fac = function GeststockMatchCategoriesDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockMatchCategoriesDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GeststockMatchCategoriesDialogComponent, selectors: [["app-geststock-match-categories-dialog"]], decls: 13, vars: 3, consts: [["mat-dialog-title", ""], [1, "muted"], ["role", "alert", 1, "err"], ["align", "end"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], [1, "match-layout"], [1, "match-col"], [1, "col-title"], ["type", "button", 1, "cat-item", 3, "selected"], [1, "match-sep"], ["type", "button", 1, "cat-item", 3, "click"]], template: function GeststockMatchCategoriesDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "h2", 0);
        \u0275\u0275text(1, "Rapprocher des categories");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "mat-dialog-content");
        \u0275\u0275conditionalCreate(3, GeststockMatchCategoriesDialogComponent_Conditional_3_Template, 2, 0, "p", 1)(4, GeststockMatchCategoriesDialogComponent_Conditional_4_Template, 2, 1, "p", 2)(5, GeststockMatchCategoriesDialogComponent_Conditional_5_Template, 17, 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "mat-dialog-actions", 3)(7, "button", 4);
        \u0275\u0275listener("click", function GeststockMatchCategoriesDialogComponent_Template_button_click_7_listener() {
          return ctx.close();
        });
        \u0275\u0275text(8, "Fermer");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function GeststockMatchCategoriesDialogComponent_Template_button_click_9_listener() {
          return ctx.match();
        });
        \u0275\u0275elementStart(10, "mat-icon");
        \u0275\u0275text(11, "link");
        \u0275\u0275elementEnd();
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 3 : ctx.error() ? 4 : 5);
        \u0275\u0275advance(6);
        \u0275\u0275property("disabled", !ctx.canMatch() || ctx.matching());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.matching() ? "En cours..." : "Rapprocher", " ");
      }
    }, dependencies: [MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatButtonModule, MatButton, MatIconModule, MatIcon], styles: ["\n.match-layout[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: flex-start;\n  min-width: 480px;\n}\n.match-col[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.match-sep[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding-top: 36px;\n  color: #888;\n}\n.col-title[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #555;\n  margin: 0 0 6px;\n  font-weight: 600;\n}\n.cat-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: #f5f5f5;\n  border: 2px solid transparent;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n  text-align: left;\n  font-size: 0.9rem;\n  transition: border-color 0.15s, background 0.15s;\n}\n.cat-item[_ngcontent-%COMP%]:hover {\n  background: #e8f0fe;\n}\n.cat-item.selected[_ngcontent-%COMP%] {\n  border-color: #1a73e8;\n  background: #e8f0fe;\n}\n.muted[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 0.9rem;\n}\n.err[_ngcontent-%COMP%] {\n  color: #b71c1c;\n  background: #fdecea;\n  border-radius: 6px;\n  padding: 8px 12px;\n}\n@media (max-width: 540px) {\n  .match-layout[_ngcontent-%COMP%] {\n    min-width: unset;\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=geststock-match-categories-dialog.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockMatchCategoriesDialogComponent, [{
    type: Component,
    args: [{ selector: "app-geststock-match-categories-dialog", standalone: true, imports: [MatDialogModule, MatButtonModule, MatIconModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <h2 mat-dialog-title>Rapprocher des categories</h2>
    <mat-dialog-content>
      @if (loading()) {
        <p class="muted">Chargement...</p>
      } @else if (error()) {
        <p class="err" role="alert">{{ error() }}</p>
      } @else {
        <div class="match-layout">
          <div class="match-col">
            <h3 class="col-title">Categories GestStock</h3>
            @for (cat of geststockList(); track cat.id) {
              <button
                class="cat-item"
                [class.selected]="selectedGeststock()?.id === cat.id"
                type="button"
                (click)="selectGeststock(cat)">
                <mat-icon>category</mat-icon> {{ cat.name }}
              </button>
            } @empty {
              <p class="muted">Aucune</p>
            }
          </div>
          <div class="match-sep">
            <mat-icon>compare_arrows</mat-icon>
          </div>
          <div class="match-col">
            <h3 class="col-title">Categories locales</h3>
            @for (cat of localList(); track cat.id) {
              <button
                class="cat-item"
                [class.selected]="selectedLocal()?.id === cat.id"
                type="button"
                (click)="selectLocal(cat)">
                <mat-icon>store</mat-icon> {{ cat.name }}
              </button>
            } @empty {
              <p class="muted">Aucune</p>
            }
          </div>
        </div>
        @if (matchError()) {
          <p class="err" role="alert">{{ matchError() }}</p>
        }
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-stroked-button type="button" (click)="close()">Fermer</button>
      <button
        mat-flat-button
        color="primary"
        type="button"
        [disabled]="!canMatch() || matching()"
        (click)="match()">
        <mat-icon>link</mat-icon>
        {{ matching() ? 'En cours...' : 'Rapprocher' }}
      </button>
    </mat-dialog-actions>
  `, styles: ["/* angular:styles/component:scss;e5a316b6e561b071;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\integrations\\geststock\\geststock-match-categories-dialog.component.ts */\n.match-layout {\n  display: flex;\n  gap: 8px;\n  align-items: flex-start;\n  min-width: 480px;\n}\n.match-col {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.match-sep {\n  display: flex;\n  align-items: center;\n  padding-top: 36px;\n  color: #888;\n}\n.col-title {\n  font-size: 0.85rem;\n  color: #555;\n  margin: 0 0 6px;\n  font-weight: 600;\n}\n.cat-item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  background: #f5f5f5;\n  border: 2px solid transparent;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n  text-align: left;\n  font-size: 0.9rem;\n  transition: border-color 0.15s, background 0.15s;\n}\n.cat-item:hover {\n  background: #e8f0fe;\n}\n.cat-item.selected {\n  border-color: #1a73e8;\n  background: #e8f0fe;\n}\n.muted {\n  color: #888;\n  font-size: 0.9rem;\n}\n.err {\n  color: #b71c1c;\n  background: #fdecea;\n  border-radius: 6px;\n  padding: 8px 12px;\n}\n@media (max-width: 540px) {\n  .match-layout {\n    min-width: unset;\n    flex-direction: column;\n  }\n}\n/*# sourceMappingURL=geststock-match-categories-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GeststockMatchCategoriesDialogComponent, { className: "GeststockMatchCategoriesDialogComponent", filePath: "src/app/features/integrations/geststock/geststock-match-categories-dialog.component.ts", lineNumber: 120 });
})();

// src/app/features/integrations/geststock/geststock-link-section.component.ts
function GeststockLinkSectionComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function GeststockLinkSectionComponent_Conditional_0_Conditional_11_Template(rf, ctx) {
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
function GeststockLinkSectionComponent_Conditional_0_Case_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "Chargement\u2026");
    \u0275\u0275elementEnd();
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx);
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, "\xC9tat non actualis\xE9 : GestStock est momentan\xE9ment injoignable.");
    \u0275\u0275elementEnd();
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_26_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.unmatchedCount());
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "button", 16);
    \u0275\u0275listener("click", function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_26_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.openMatchCategories());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "compare_arrows");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Rapprocher des cat\xE9gories ");
    \u0275\u0275conditionalCreate(5, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_26_Conditional_5_Template, 2, 1, "span", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.unmatchedCount() > 0 ? 5 : -1);
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dl", 8)(1, "div")(2, "dt");
    \u0275\u0275text(3, "Entreprise");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "dd");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "dt");
    \u0275\u0275text(8, "Statut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "dd")(10, "span", 9);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div")(13, "dt");
    \u0275\u0275text(14, "Li\xE9e le");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "dd");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div")(19, "dt");
    \u0275\u0275text(20, "Derni\xE8re synchronisation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "dd", 10);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(24, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_24_Template, 2, 1, "p", 11);
    \u0275\u0275conditionalCreate(25, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_25_Template, 2, 0, "p", 12);
    \u0275\u0275conditionalCreate(26, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Conditional_26_Template, 6, 1, "div", 13);
    \u0275\u0275elementStart(27, "div", 14)(28, "button", 15);
    \u0275\u0275listener("click", function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.revoke());
    });
    \u0275\u0275elementStart(29, "mat-icon");
    \u0275\u0275text(30, "link_off");
    \u0275\u0275elementEnd();
    \u0275\u0275text(31, " D\xE9connecter ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const link_r4 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.company());
    \u0275\u0275advance(5);
    \u0275\u0275classProp("geststock-status--suspended", link_r4.status === "SUSPENDED");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", link_r4.status === "SUSPENDED" ? "Suspendue" : "Active", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 10, link_r4.linkedAt, "dd/MM/yyyy"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(link_r4.lastStateSyncAt ? \u0275\u0275pipeBind2(23, 13, link_r4.lastStateSyncAt, "dd/MM/yyyy HH:mm") : "Jamais");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_9_0 = ctx_r2.suspension()) ? 24 : -1, tmp_9_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.state()?.stale ? 25 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(link_r4.status === "ACTIVE" ? 26 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.busy());
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1, "La liaison a \xE9t\xE9 r\xE9voqu\xE9e par GestStock.");
    \u0275\u0275elementEnd();
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_1_Conditional_0_Template, 2, 0, "p", 7);
    \u0275\u0275elementStart(1, "p", 7);
    \u0275\u0275text(2, " Liez votre boutique \xE0 l\u2019entreprise GestStock qui g\xE8re votre stock : catalogue, prix et disponibilit\xE9s restent \xE0 jour. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14)(4, "button", 18);
    \u0275\u0275listener("click", function GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.connect());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Connecter \xE0 GestStock ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.revokedRemotely() ? 0 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.busy());
  }
}
function GeststockLinkSectionComponent_Conditional_0_Case_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_0_Template, 32, 16)(1, GeststockLinkSectionComponent_Conditional_0_Case_13_Conditional_1_Template, 8, 2);
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.link()) ? 0 : 1, tmp_2_0);
  }
}
function GeststockLinkSectionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "div", 2)(3, "mat-icon");
    \u0275\u0275text(4, "sync_alt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div")(6, "h3", 3);
    \u0275\u0275text(7, "GestStock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 4);
    \u0275\u0275text(9, "Synchronisez votre boutique avec la gestion de stock de votre entreprise");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(10, GeststockLinkSectionComponent_Conditional_0_Conditional_10_Template, 2, 1, "p", 5);
    \u0275\u0275conditionalCreate(11, GeststockLinkSectionComponent_Conditional_0_Conditional_11_Template, 2, 1, "p", 6);
    \u0275\u0275conditionalCreate(12, GeststockLinkSectionComponent_Conditional_0_Case_12_Template, 2, 0, "p", 7)(13, GeststockLinkSectionComponent_Conditional_0_Case_13_Template, 2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275conditional((tmp_1_0 = ctx_r2.notice()) ? 10 : -1, tmp_1_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_2_0 = ctx_r2.error()) ? 11 : -1, tmp_2_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_3_0 = ctx_r2.view()) === "loading" ? 12 : tmp_3_0 === "ready" ? 13 : -1);
  }
}
var GeststockLinkSectionComponent = class _GeststockLinkSectionComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.api = inject(GeststockLinkService);
    this.sync = inject(GeststockSyncService);
    this.dialog = inject(MatDialog);
    this.navigate = inject(BROWSER_NAVIGATE);
    this.view = signal(
      "loading",
      ...ngDevMode ? [{ debugName: "view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.state = signal(
      null,
      ...ngDevMode ? [{ debugName: "state" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.busy = signal(
      false,
      ...ngDevMode ? [{ debugName: "busy" }] : (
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
    this.notice = signal(
      null,
      ...ngDevMode ? [{ debugName: "notice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unmatchedCount = signal(
      0,
      ...ngDevMode ? [{ debugName: "unmatchedCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.link = computed(
      () => {
        const link = this.state()?.link ?? null;
        return link && link.status !== "REVOKED" ? link : null;
      },
      ...ngDevMode ? [{ debugName: "link" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.revokedRemotely = computed(
      () => this.state()?.link?.status === "REVOKED",
      ...ngDevMode ? [{ debugName: "revokedRemotely" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.company = computed(
      () => this.link()?.companyName ?? this.link()?.companyCode ?? "",
      ...ngDevMode ? [{ debugName: "company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.suspension = computed(
      () => suspensionReasonLabel(this.link()?.suspensionReason ?? null),
      ...ngDevMode ? [{ debugName: "suspension" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    if (!this.auth.isLoggedIn() || this.auth.company()?.role === "admin") {
      this.view.set("hidden");
      return;
    }
    if (window.history.state?.geststock === "linked") {
      this.notice.set("Votre boutique est li\xE9e \xE0 GestStock.");
      window.history.replaceState(__spreadProps(__spreadValues({}, window.history.state), { geststock: void 0 }), "");
    }
    this.load();
  }
  connect() {
    if (this.busy())
      return;
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    this.api.start().subscribe({
      next: ({ authorizationUrl }) => {
        if (!isGeststockAuthorizationUrl(authorizationUrl, environment.geststockOrigin)) {
          this.error.set("L'adresse de l'\xE9cran GestStock est inattendue : aucune redirection. R\xE9essayez plus tard.");
          this.busy.set(false);
          return;
        }
        this.navigate(authorizationUrl);
      },
      error: (err) => {
        this.error.set(geststockError(err).message);
        this.busy.set(false);
      }
    });
  }
  revoke() {
    if (this.busy())
      return;
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    this.dialog.open(GeststockRevokeDialogComponent, {
      maxWidth: "480px",
      width: "100%"
    }).afterClosed().subscribe((result) => {
      if (!result) {
        this.busy.set(false);
        return;
      }
      this.api.revoke(result.reason).subscribe({
        next: () => {
          this.state.set({ link: null, refreshed: false, stale: false });
          this.notice.set("La liaison avec GestStock est r\xE9voqu\xE9e.");
          this.busy.set(false);
        },
        error: (err) => {
          this.error.set(geststockError(err).message);
          this.busy.set(false);
        }
      });
    });
  }
  openMatchCategories() {
    this.dialog.open(GeststockMatchCategoriesDialogComponent, { maxWidth: "640px", width: "100%" }).afterClosed().subscribe(() => this.loadUnmatched());
  }
  load() {
    this.view.set("loading");
    this.api.getLink().subscribe({
      next: (state) => {
        this.state.set(state);
        this.view.set("ready");
        if (state.link && state.link.status === "ACTIVE") {
          this.loadUnmatched();
        }
      },
      error: (err) => {
        const disabled = err instanceof HttpErrorResponse && err.status === 404 && err.error?.code === "INTEGRATION_DISABLED";
        if (disabled) {
          this.view.set("hidden");
          return;
        }
        this.error.set(geststockError(err).message);
        this.view.set("error");
      }
    });
  }
  loadUnmatched() {
    this.sync.getUnmatched().subscribe({
      next: (data) => {
        this.unmatchedCount.set(data.geststockCategories.length + data.localCategories.length);
      },
      error: () => {
      }
    });
  }
  static {
    this.\u0275fac = function GeststockLinkSectionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockLinkSectionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GeststockLinkSectionComponent, selectors: [["app-geststock-link-section"]], decls: 1, vars: 1, consts: [["id", "geststock", 1, "geststock-card"], [1, "geststock-header"], [1, "geststock-icon"], [1, "geststock-title"], [1, "geststock-sub"], [1, "geststock-notice"], ["role", "alert", 1, "geststock-error"], [1, "geststock-muted"], [1, "geststock-facts"], [1, "geststock-status"], ["data-test", "last-sync"], [1, "geststock-reason"], ["data-test", "stale", 1, "geststock-muted"], [1, "geststock-actions", "geststock-actions--left"], [1, "geststock-actions"], ["mat-stroked-button", "", "type", "button", "data-test", "revoke", 1, "geststock-revoke", 3, "click", "disabled"], ["mat-stroked-button", "", "type", "button", "data-test", "match-categories", 3, "click"], ["data-test", "unmatched-badge", 1, "geststock-unmatched-badge"], ["mat-flat-button", "", "type", "button", "data-test", "connect", 1, "geststock-connect", 3, "click", "disabled"]], template: function GeststockLinkSectionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, GeststockLinkSectionComponent_Conditional_0_Template, 14, 3, "section", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.view() !== "hidden" ? 0 : -1);
      }
    }, dependencies: [MatButtonModule, MatButton, MatIconModule, MatIcon, MatBadgeModule, DatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.geststock-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #eceef2;\n  border-radius: 18px;\n  padding: 16px;\n  overflow-wrap: anywhere;\n}\n@media (min-width: 769px) {\n  .geststock-card[_ngcontent-%COMP%] {\n    padding: 22px;\n  }\n}\n.geststock-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 14px;\n}\n.geststock-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  background: #eff6ff;\n  color: #2563eb;\n  flex: none;\n}\n.geststock-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 800;\n  color: #111827;\n}\n.geststock-sub[_ngcontent-%COMP%], \n.geststock-muted[_ngcontent-%COMP%] {\n  margin: 4px 0;\n  color: #6b7280;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.geststock-sub[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n}\n.geststock-facts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 8px 16px;\n  margin: 8px 0;\n}\n.geststock-facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #666;\n}\n.geststock-facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  font-weight: 600;\n}\n.geststock-status[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 999px;\n  background: #e6f4ea;\n  color: #1e7e34;\n  font-size: 0.85rem;\n}\n.geststock-status--suspended[_ngcontent-%COMP%] {\n  background: #fff4e5;\n  color: #b26a00;\n}\n.geststock-reason[_ngcontent-%COMP%] {\n  margin: 4px 0;\n  color: #b26a00;\n}\n.geststock-notice[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: #e6f4ea;\n  color: #1e7e34;\n}\n.geststock-error[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: #fdecea;\n  color: #b71c1c;\n}\n.geststock-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 12px;\n}\n.geststock-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.geststock-actions--left[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n  margin-top: 8px;\n  margin-bottom: 0;\n}\n.geststock-unmatched-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: #d32f2f;\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 700;\n  margin-left: 6px;\n}\n@media (max-width: 480px) {\n  .geststock-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=geststock-link-section.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockLinkSectionComponent, [{
    type: Component,
    args: [{ selector: "app-geststock-link-section", standalone: true, imports: [DatePipe, MatButtonModule, MatIconModule, MatBadgeModule], changeDetection: ChangeDetectionStrategy.Eager, template: `@if (view() !== 'hidden') {\r
  <section class="geststock-card" id="geststock">\r
    <header class="geststock-header">\r
      <div class="geststock-icon"><mat-icon>sync_alt</mat-icon></div>\r
      <div>\r
        <h3 class="geststock-title">GestStock</h3>\r
        <p class="geststock-sub">Synchronisez votre boutique avec la gestion de stock de votre entreprise</p>\r
      </div>\r
    </header>\r
\r
    @if (notice(); as notice) {\r
      <p class="geststock-notice">{{ notice }}</p>\r
    }\r
    @if (error(); as error) {\r
      <p class="geststock-error" role="alert">{{ error }}</p>\r
    }\r
\r
    @switch (view()) {\r
      @case ('loading') {\r
        <p class="geststock-muted">Chargement\u2026</p>\r
      }\r
\r
      @case ('ready') {\r
        @if (link(); as link) {\r
          <dl class="geststock-facts">\r
            <div>\r
              <dt>Entreprise</dt>\r
              <dd>{{ company() }}</dd>\r
            </div>\r
            <div>\r
              <dt>Statut</dt>\r
              <dd>\r
                <span class="geststock-status" [class.geststock-status--suspended]="link.status === 'SUSPENDED'">\r
                  {{ link.status === 'SUSPENDED' ? 'Suspendue' : 'Active' }}\r
                </span>\r
              </dd>\r
            </div>\r
            <div>\r
              <dt>Li\xE9e le</dt>\r
              <dd>{{ link.linkedAt | date: 'dd/MM/yyyy' }}</dd>\r
            </div>\r
            <div>\r
              <dt>Derni\xE8re synchronisation</dt>\r
              <dd data-test="last-sync">{{ link.lastStateSyncAt ? (link.lastStateSyncAt | date:'dd/MM/yyyy HH:mm') : 'Jamais' }}</dd>\r
            </div>\r
          </dl>\r
          @if (suspension(); as suspension) {\r
            <p class="geststock-reason">{{ suspension }}</p>\r
          }\r
          @if (state()?.stale) {\r
            <p class="geststock-muted" data-test="stale">\xC9tat non actualis\xE9 : GestStock est momentan\xE9ment injoignable.</p>\r
          }\r
          @if (link.status === 'ACTIVE') {\r
            <div class="geststock-actions geststock-actions--left">\r
              <button\r
                mat-stroked-button\r
                type="button"\r
                data-test="match-categories"\r
                (click)="openMatchCategories()">\r
                <mat-icon>compare_arrows</mat-icon>\r
                Rapprocher des cat\xE9gories\r
                @if (unmatchedCount() > 0) {\r
                  <span class="geststock-unmatched-badge" data-test="unmatched-badge">{{ unmatchedCount() }}</span>\r
                }\r
              </button>\r
            </div>\r
          }\r
          <div class="geststock-actions">\r
            <button mat-stroked-button type="button" class="geststock-revoke" data-test="revoke" [disabled]="busy()" (click)="revoke()">\r
              <mat-icon>link_off</mat-icon> D\xE9connecter\r
            </button>\r
          </div>\r
        } @else {\r
          @if (revokedRemotely()) {\r
            <p class="geststock-muted">La liaison a \xE9t\xE9 r\xE9voqu\xE9e par GestStock.</p>\r
          }\r
          <p class="geststock-muted">\r
            Liez votre boutique \xE0 l\u2019entreprise GestStock qui g\xE8re votre stock : catalogue, prix et disponibilit\xE9s\r
            restent \xE0 jour.\r
          </p>\r
          <div class="geststock-actions">\r
            <button mat-flat-button type="button" class="geststock-connect" data-test="connect" [disabled]="busy()" (click)="connect()">\r
              <mat-icon>link</mat-icon> Connecter \xE0 GestStock\r
            </button>\r
          </div>\r
        }\r
      }\r
    }\r
  </section>\r
}\r
`, styles: ["/* src/app/features/integrations/geststock/geststock-link-section.component.scss */\n:host {\n  display: block;\n}\n.geststock-card {\n  background: #fff;\n  border: 1px solid #eceef2;\n  border-radius: 18px;\n  padding: 16px;\n  overflow-wrap: anywhere;\n}\n@media (min-width: 769px) {\n  .geststock-card {\n    padding: 22px;\n  }\n}\n.geststock-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 14px;\n}\n.geststock-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  background: #eff6ff;\n  color: #2563eb;\n  flex: none;\n}\n.geststock-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 800;\n  color: #111827;\n}\n.geststock-sub,\n.geststock-muted {\n  margin: 4px 0;\n  color: #6b7280;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.geststock-sub {\n  margin: 2px 0 0;\n}\n.geststock-facts {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 8px 16px;\n  margin: 8px 0;\n}\n.geststock-facts dt {\n  font-size: 0.8rem;\n  color: #666;\n}\n.geststock-facts dd {\n  margin: 0;\n  font-weight: 600;\n}\n.geststock-status {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 999px;\n  background: #e6f4ea;\n  color: #1e7e34;\n  font-size: 0.85rem;\n}\n.geststock-status--suspended {\n  background: #fff4e5;\n  color: #b26a00;\n}\n.geststock-reason {\n  margin: 4px 0;\n  color: #b26a00;\n}\n.geststock-notice {\n  margin: 8px 0;\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: #e6f4ea;\n  color: #1e7e34;\n}\n.geststock-error {\n  margin: 8px 0;\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: #fdecea;\n  color: #b71c1c;\n}\n.geststock-actions {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 12px;\n}\n.geststock-actions button {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.geststock-actions--left {\n  justify-content: flex-start;\n  margin-top: 8px;\n  margin-bottom: 0;\n}\n.geststock-unmatched-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: #d32f2f;\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 700;\n  margin-left: 6px;\n}\n@media (max-width: 480px) {\n  .geststock-actions button {\n    width: 100%;\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=geststock-link-section.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GeststockLinkSectionComponent, { className: "GeststockLinkSectionComponent", filePath: "src/app/features/integrations/geststock/geststock-link-section.component.ts", lineNumber: 32 });
})();

// src/app/features/profile/profile.component.ts
var _c0 = ["logoFileRef"];
var _c1 = () => [1, 2, 3, 4];
var _forTrack02 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.date;
var _forTrack2 = ($index, $item) => $item.source;
function ProfileComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6)(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Voir ma boutique");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("href", ctx_r0.shopUrl(), \u0275\u0275sanitizeUrl);
  }
}
function ProfileComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 12);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.uploadedLogo());
  }
}
function ProfileComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.selectedLogo());
  }
}
function ProfileComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "mat-icon", 51);
    \u0275\u0275text(2, "sync");
    \u0275\u0275elementEnd()();
  }
}
function ProfileComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.form.get("description")?.value);
  }
}
function ProfileComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "mat-icon");
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.form.get("address")?.value);
  }
}
function ProfileComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "mat-icon");
    \u0275\u0275text(2, "call");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.company()?.phone);
  }
}
function ProfileComponent_Conditional_41_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 54)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.logoUploadErr());
  }
}
function ProfileComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_41_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.triggerLogoUpload());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 53)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "small");
    \u0275\u0275text(7, "PNG ou JPG, format carr\xE9 recommand\xE9");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(8, ProfileComponent_Conditional_41_Conditional_8_Template, 4, 1, "p", 54);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r0.logoUploading());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.logoUploading() ? "sync" : "cloud_upload");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.logoUploading() ? "Envoi en cours\u2026" : ctx_r0.uploadedLogo() ? "Remplacer la photo" : "Importer une photo");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.logoUploadErr() ? 8 : -1);
  }
}
function ProfileComponent_Conditional_42_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 56);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_42_For_2_Template_button_click_0_listener() {
      const logo_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectLogo(logo_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const logo_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.selectedLogo() === logo_r4);
    \u0275\u0275attribute("aria-pressed", ctx_r0.selectedLogo() === logo_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(logo_r4);
  }
}
function ProfileComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, ProfileComponent_Conditional_42_For_2_Template, 2, 4, "button", 55, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.shopLogos);
  }
}
function ProfileComponent_For_51_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_For_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function ProfileComponent_For_51_Template_button_click_0_listener() {
      const color_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectColor(color_r6));
    });
    \u0275\u0275conditionalCreate(1, ProfileComponent_For_51_Conditional_1_Template, 2, 0, "mat-icon");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%swatch", color_r6);
    \u0275\u0275classProp("selected", ctx_r0.selectedColor() === color_r6);
    \u0275\u0275attribute("aria-label", "Couleur " + color_r6);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.selectedColor() === color_r6 ? 1 : -1);
  }
}
function ProfileComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "input", 58);
    \u0275\u0275listener("input", function ProfileComponent_Conditional_55_Template_input_input_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateColorDraft($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 59)(3, "span");
    \u0275\u0275text(4, "Code HEX");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 60);
    \u0275\u0275listener("input", function ProfileComponent_Conditional_55_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateColorDraft($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 61);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_55_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmColor());
    });
    \u0275\u0275elementStart(7, "mat-icon");
    \u0275\u0275text(8, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " Appliquer ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r0.colorDraft());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r0.colorDraft());
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.isValidColor());
  }
}
function ProfileComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "span", 62)(2, "mat-icon");
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Modifications non enregistr\xE9es");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 63)(6, "button", 64);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_56_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.resetAppearance());
    });
    \u0275\u0275text(7, "Annuler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 61);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_56_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", ctx_r0.loading() || ctx_r0.logoUploading());
    \u0275\u0275advance();
    \u0275\u0275classProp("spin", ctx_r0.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loading() ? "sync" : "check");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.loading() ? "Enregistrement\u2026" : "Enregistrer", " ");
  }
}
function ProfileComponent_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.errorMsg());
  }
}
function ProfileComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 64);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_70_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isEditingInfo.set(true));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Modifier ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 40)(1, "div", 65)(2, "dt")(3, "mat-icon");
    \u0275\u0275text(4, "store");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, "Nom de la boutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "dd");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 65)(9, "dt")(10, "mat-icon");
    \u0275\u0275text(11, "call");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, "T\xE9l\xE9phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "dd");
    \u0275\u0275text(14);
    \u0275\u0275elementStart(15, "span", 66)(16, "mat-icon");
    \u0275\u0275text(17, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, "V\xE9rifi\xE9");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 65)(20, "dt")(21, "mat-icon");
    \u0275\u0275text(22, "notes");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 65)(27, "dt")(28, "mat-icon");
    \u0275\u0275text(29, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275text(30, "Adresse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "dd");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.company()?.name || "\u2014");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r0.company()?.phone, " ");
    \u0275\u0275advance(10);
    \u0275\u0275classProp("pf-muted", !ctx_r0.company()?.description);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.company()?.description || "Aucune description");
    \u0275\u0275advance(6);
    \u0275\u0275classProp("pf-muted", !ctx_r0.company()?.address);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.company()?.address || "Aucune adresse");
  }
}
function ProfileComponent_Conditional_72_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le nom est requis");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_72_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.errorMsg());
  }
}
function ProfileComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 67);
    \u0275\u0275listener("ngSubmit", function ProfileComponent_Conditional_72_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(1, "div", 68)(2, "mat-icon");
    \u0275\u0275text(3, "call");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span");
    \u0275\u0275text(6, "T\xE9l\xE9phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 69);
    \u0275\u0275text(10, "Non modifiable");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-form-field", 70)(12, "mat-label");
    \u0275\u0275text(13, "Nom de la boutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 71);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "mat-icon", 72);
    \u0275\u0275text(16, "store");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, ProfileComponent_Conditional_72_Conditional_17_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "mat-form-field", 70)(19, "mat-label");
    \u0275\u0275text(20, "Description (optionnel)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "textarea", 73);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "mat-form-field", 70)(23, "mat-label");
    \u0275\u0275text(24, "Adresse (optionnel)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 74);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-icon", 72);
    \u0275\u0275text(27, "location_on");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(28, ProfileComponent_Conditional_72_Conditional_28_Template, 4, 1, "div", 32);
    \u0275\u0275elementStart(29, "div", 75)(30, "button", 76);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_72_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.isEditingInfo.set(false));
    });
    \u0275\u0275text(31, "Annuler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 77)(33, "mat-icon");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd();
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r0.form);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.company()?.phone);
    \u0275\u0275advance(6);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.form.get("name")?.hasError("required") ? 17 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.errorMsg() ? 28 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.form.invalid || ctx_r0.loading() || ctx_r0.logoUploading());
    \u0275\u0275advance();
    \u0275\u0275classProp("spin", ctx_r0.loading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loading() ? "sync" : "check");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.loading() ? "Enregistrement\u2026" : "Enregistrer", " ");
  }
}
function ProfileComponent_Conditional_73_For_35_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_73_For_35_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ch_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openWhatsApp(ch_r14.url));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd()();
  }
}
function ProfileComponent_Conditional_73_For_35_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 94);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_73_For_35_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ch_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openSms(ch_r14.url));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "send");
    \u0275\u0275elementEnd()();
  }
}
function ProfileComponent_Conditional_73_For_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 86)(1, "div", 87)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 88)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 89);
    \u0275\u0275conditionalCreate(10, ProfileComponent_Conditional_73_For_35_Conditional_10_Template, 3, 0, "button", 90);
    \u0275\u0275conditionalCreate(11, ProfileComponent_Conditional_73_For_35_Conditional_11_Template, 3, 0, "button", 91);
    \u0275\u0275elementStart(12, "button", 92);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_73_For_35_Template_button_click_12_listener() {
      const ch_r14 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyShareLink(ch_r14.url, ch_r14.key));
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ch_r14 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%c", ch_r14.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ch_r14.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ch_r14.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ch_r14.url);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ch_r14.key === "whatsapp" ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ch_r14.key === "sms" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("is-done", ctx_r0.copiedChannel() === ch_r14.key);
    \u0275\u0275property("matTooltip", ctx_r0.copiedChannel() === ch_r14.key ? "Copi\xE9" : "Copier le lien");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.copiedChannel() === ch_r14.key ? "check" : "content_copy");
  }
}
function ProfileComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 42)(1, "div", 36)(2, "div", 37)(3, "mat-icon");
    \u0275\u0275text(4, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 38)(6, "h3");
    \u0275\u0275text(7, "Lien de votre boutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p");
    \u0275\u0275text(9, "Partagez-le pour que vos clients acc\xE8dent \xE0 votre vitrine");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 78)(11, "mat-icon");
    \u0275\u0275text(12, "public");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 79);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 80);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_73_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyLink());
    });
    \u0275\u0275elementStart(16, "mat-icon");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 81)(20, "button", 82);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_73_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.shareWhatsApp());
    });
    \u0275\u0275elementStart(21, "mat-icon");
    \u0275\u0275text(22, "chat");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23, " WhatsApp ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 83);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_73_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.shareFacebook());
    });
    \u0275\u0275elementStart(25, "mat-icon");
    \u0275\u0275text(26, "thumb_up");
    \u0275\u0275elementEnd();
    \u0275\u0275text(27, " Facebook ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 47)(29, "span", 22);
    \u0275\u0275text(30, "Liens de suivi par canal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 84);
    \u0275\u0275text(32, "Chaque lien indique d'o\xF9 viennent vos visiteurs dans les statistiques");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "ul", 85);
    \u0275\u0275repeaterCreate(34, ProfileComponent_Conditional_73_For_35_Template, 15, 11, "li", 86, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r0.shopUrl());
    \u0275\u0275advance();
    \u0275\u0275classProp("pf-btn--accent", !ctx_r0.linkCopied())("pf-btn--done", ctx_r0.linkCopied());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.linkCopied() ? "check" : "content_copy");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.linkCopied() ? "Copi\xE9" : "Copier", " ");
    \u0275\u0275advance(16);
    \u0275\u0275repeater(ctx_r0.shareLinks());
  }
}
function ProfileComponent_Conditional_99_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "L'email est requis");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_99_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Email invalide");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_99_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le mot de passe est requis");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_99_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 95)(1, "mat-icon");
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Ajoutez un email pour r\xE9cup\xE9rer votre compte en cas d'oubli du mot de passe. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "form", 67);
    \u0275\u0275listener("ngSubmit", function ProfileComponent_Conditional_99_Template_form_ngSubmit_4_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onAddRecoveryEmail());
    });
    \u0275\u0275elementStart(5, "mat-form-field", 70)(6, "mat-label");
    \u0275\u0275text(7, "Email de r\xE9cup\xE9ration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 96);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 97);
    \u0275\u0275text(10, "mail");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, ProfileComponent_Conditional_99_Conditional_11_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(12, ProfileComponent_Conditional_99_Conditional_12_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-form-field", 70)(14, "mat-label");
    \u0275\u0275text(15, "Mot de passe actuel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 98);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "mat-icon", 97);
    \u0275\u0275text(18, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-hint");
    \u0275\u0275text(20, "Requis pour prot\xE9ger votre compte");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, ProfileComponent_Conditional_99_Conditional_21_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 99)(23, "mat-icon");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("formGroup", ctx_r0.recoveryEmailForm);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.recoveryEmailForm.get("email")?.hasError("required") && ctx_r0.recoveryEmailForm.get("email")?.touched ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.recoveryEmailForm.get("email")?.hasError("email") ? 12 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.recoveryEmailForm.get("currentPassword")?.hasError("required") && ctx_r0.recoveryEmailForm.get("currentPassword")?.touched ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.recoveryEmailForm.invalid || ctx_r0.recoveryLoading());
    \u0275\u0275advance();
    \u0275\u0275classProp("spin", ctx_r0.recoveryLoading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.recoveryLoading() ? "sync" : "add");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.recoveryLoading() ? "Envoi\u2026" : "Ajouter et v\xE9rifier", " ");
  }
}
function ProfileComponent_Conditional_100_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 66)(1, "mat-icon");
    \u0275\u0275text(2, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "V\xE9rifi\xE9");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_100_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 103)(1, "mat-icon");
    \u0275\u0275text(2, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "En attente de v\xE9rification");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_100_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 104)(1, "mat-icon");
    \u0275\u0275text(2, "warning");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " V\xE9rifiez cet email avec le code re\xE7u pour pouvoir l'utiliser. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_100_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 106);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_100_Conditional_15_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onResendOtp());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Renvoyer le code ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r0.recoveryLoading());
    \u0275\u0275advance();
    \u0275\u0275classProp("spin", ctx_r0.recoveryLoading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.recoveryLoading() ? "sync" : "send");
  }
}
function ProfileComponent_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 100)(1, "div", 101)(2, "mat-icon");
    \u0275\u0275text(3, "mail");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 102)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, ProfileComponent_Conditional_100_Conditional_7_Template, 4, 0, "span", 66)(8, ProfileComponent_Conditional_100_Conditional_8_Template, 4, 0, "span", 103);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, ProfileComponent_Conditional_100_Conditional_9_Template, 4, 0, "p", 104);
    \u0275\u0275elementStart(10, "div", 75)(11, "button", 76);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_100_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onEditRecoveryEmail());
    });
    \u0275\u0275elementStart(12, "mat-icon");
    \u0275\u0275text(13, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(14, " Modifier ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, ProfileComponent_Conditional_100_Conditional_15_Template, 4, 4, "button", 105);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.recoveryEmail());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.recoveryEmailVerified() ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r0.recoveryEmailVerified() ? 9 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(!ctx_r0.recoveryEmailVerified() ? 15 : -1);
  }
}
function ProfileComponent_Conditional_112_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 107);
  }
}
function ProfileComponent_Conditional_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275repeaterCreate(1, ProfileComponent_Conditional_112_For_2_Template, 1, 0, "div", 107, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c1));
  }
}
function ProfileComponent_Conditional_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.statsError());
  }
}
function ProfileComponent_Conditional_114_For_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 115)(1, "span", 118);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 119);
    \u0275\u0275element(4, "div", 120);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 121);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r19 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r19.count);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("height", ctx_r0.chartBarHeight(day_r19.count));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.chartDayLabel(day_r19.date));
  }
}
function ProfileComponent_Conditional_114_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 116)(1, "mat-icon");
    \u0275\u0275text(2, "travel_explore");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Aucune source enregistr\xE9e pour l'instant. Partagez vos liens de suivi pour voir d'o\xF9 viennent vos visiteurs.");
    \u0275\u0275elementEnd()();
  }
}
function ProfileComponent_Conditional_114_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 122)(1, "div", 123)(2, "span", 124)(3, "mat-icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 125);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 126);
    \u0275\u0275element(9, "div", 127);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const src_r20 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", ctx_r0.sourceColor(src_r20.source));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.sourceIcon(src_r20.source));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", src_r20.source, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(src_r20.count);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.sourceBarWidth(src_r20.count))("background", ctx_r0.sourceColor(src_r20.source));
  }
}
function ProfileComponent_Conditional_114_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 117);
    \u0275\u0275repeaterCreate(1, ProfileComponent_Conditional_114_Conditional_40_For_2_Template, 10, 9, "li", 122, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r21 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(s_r21.visitsBySource);
  }
}
function ProfileComponent_Conditional_114_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 108)(2, "span", 109)(3, "mat-icon");
    \u0275\u0275text(4, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, "Visites totales");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 110);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 108)(9, "span", 109)(10, "mat-icon");
    \u0275\u0275text(11, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, "Visiteurs uniques");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 110);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 108)(16, "span", 109)(17, "mat-icon");
    \u0275\u0275text(18, "today");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, "Aujourd'hui");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 110);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 108)(23, "span", 109)(24, "mat-icon");
    \u0275\u0275text(25, "date_range");
    \u0275\u0275elementEnd();
    \u0275\u0275text(26, "Ce mois-ci");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 110);
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 111)(30, "div", 112)(31, "p", 113);
    \u0275\u0275text(32, "Visites des 7 derniers jours");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 114);
    \u0275\u0275repeaterCreate(34, ProfileComponent_Conditional_114_For_35_Template, 7, 4, "div", 115, _forTrack1);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 112)(37, "p", 113);
    \u0275\u0275text(38, "Sources de trafic");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(39, ProfileComponent_Conditional_114_Conditional_39_Template, 5, 0, "div", 116)(40, ProfileComponent_Conditional_114_Conditional_40_Template, 3, 0, "ul", 117);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r21 = ctx;
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(s_r21.totalVisits);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(s_r21.uniqueVisitors);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(s_r21.visitsToday);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(s_r21.visitsThisMonth);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(s_r21.visitsPerDay);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(s_r21.visitsBySource.length === 0 ? 39 : 40);
  }
}
function ProfileComponent_Conditional_115_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le code est requis");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_115_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le code doit contenir 6 chiffres");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_Conditional_115_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.otpError());
  }
}
function ProfileComponent_Conditional_115_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 128);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_115_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeOtpModal());
    });
    \u0275\u0275elementStart(1, "div", 129);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_115_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(2, "button", 130);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_115_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeOtpModal());
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 131)(6, "mat-icon");
    \u0275\u0275text(7, "mark_email_read");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "h3", 132);
    \u0275\u0275text(9, "V\xE9rifiez votre email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 133);
    \u0275\u0275text(11, "Saisissez le code \xE0 6 chiffres envoy\xE9 \xE0 ");
    \u0275\u0275elementStart(12, "strong");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "form", 67);
    \u0275\u0275listener("ngSubmit", function ProfileComponent_Conditional_115_Template_form_ngSubmit_14_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onVerifyOtp());
    });
    \u0275\u0275elementStart(15, "mat-form-field", 134)(16, "mat-label");
    \u0275\u0275text(17, "Code de v\xE9rification");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 135);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("input", function ProfileComponent_Conditional_115_Template_input_input_18_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onOtpInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "mat-icon", 97);
    \u0275\u0275text(20, "pin");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, ProfileComponent_Conditional_115_Conditional_21_Template, 2, 0, "mat-error");
    \u0275\u0275conditionalCreate(22, ProfileComponent_Conditional_115_Conditional_22_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, ProfileComponent_Conditional_115_Conditional_23_Template, 4, 1, "div", 32);
    \u0275\u0275elementStart(24, "div", 75)(25, "button", 76);
    \u0275\u0275listener("click", function ProfileComponent_Conditional_115_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeOtpModal());
    });
    \u0275\u0275text(26, "Annuler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 77)(28, "mat-icon");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(ctx_r0.recoveryEmail());
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r0.otpForm);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.otpForm.get("otp")?.hasError("required") && ctx_r0.otpForm.get("otp")?.touched ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.otpForm.get("otp")?.hasError("minlength") ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.otpError() ? 23 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.otpForm.invalid || ctx_r0.otpLoading());
    \u0275\u0275advance();
    \u0275\u0275classProp("spin", ctx_r0.otpLoading());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.otpLoading() ? "sync" : "check");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.otpLoading() ? "V\xE9rification\u2026" : "V\xE9rifier", " ");
  }
}
var ProfileComponent = class _ProfileComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.fb = inject(FormBuilder);
    this.snackBar = inject(MatSnackBar);
    this.uploadService = inject(UploadService);
    this.seo = inject(SeoService);
    this.statsService = inject(ShopStatsService);
    this.recoveryEmailService = inject(RecoveryEmailService);
    this.company = this.auth.company;
    this.shopUrl = computed(
      () => {
        const slug = this.company()?.slug;
        if (!slug)
          return "";
        return shopShareUrl(slug);
      },
      ...ngDevMode ? [{ debugName: "shopUrl" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.linkCopied = signal(
      false,
      ...ngDevMode ? [{ debugName: "linkCopied" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.copiedChannel = signal(
      null,
      ...ngDevMode ? [{ debugName: "copiedChannel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.coverColors = COVER_COLORS;
    this.shopLogos = SHOP_LOGOS;
    this.SHARE_CHANNELS = [
      { key: "whatsapp", label: "WhatsApp", color: "#25D366", icon: "chat", canShare: true },
      { key: "facebook", label: "Facebook", color: "#1877F2", icon: "thumb_up", canShare: false },
      { key: "tiktok", label: "TikTok", color: "#010101", icon: "music_note", canShare: false },
      { key: "instagram", label: "Instagram", color: "#E1306C", icon: "photo_camera", canShare: false },
      { key: "sms", label: "SMS", color: "#6366f1", icon: "sms", canShare: true },
      { key: "direct", label: "Lien seul", color: "#6b7280", icon: "link", canShare: false }
    ];
    this.shareLinks = computed(
      () => {
        const base = this.shopUrl();
        return this.SHARE_CHANNELS.map((ch) => __spreadProps(__spreadValues({}, ch), {
          url: ch.key === "direct" ? base : `${base}?source=${ch.key}`
        }));
      },
      ...ngDevMode ? [{ debugName: "shareLinks" }] : (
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
      "\u{1F3EA}",
      ...ngDevMode ? [{ debugName: "selectedLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploadedLogo = signal(
      "",
      ...ngDevMode ? [{ debugName: "uploadedLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.defaultLogo = signal(
      "",
      ...ngDevMode ? [{ debugName: "defaultLogo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.colorPickerOpen = signal(
      false,
      ...ngDevMode ? [{ debugName: "colorPickerOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedColor = signal(
      "#a04343",
      ...ngDevMode ? [{ debugName: "selectedColor" }] : (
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
    this.logoUploading = signal(
      false,
      ...ngDevMode ? [{ debugName: "logoUploading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.logoUploadErr = signal(
      "",
      ...ngDevMode ? [{ debugName: "logoUploadErr" }] : (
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
    this.isEditingInfo = signal(
      false,
      ...ngDevMode ? [{ debugName: "isEditingInfo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statsOpen = signal(
      true,
      ...ngDevMode ? [{ debugName: "statsOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stats = signal(
      null,
      ...ngDevMode ? [{ debugName: "stats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statsLoading = signal(
      false,
      ...ngDevMode ? [{ debugName: "statsLoading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statsError = signal(
      null,
      ...ngDevMode ? [{ debugName: "statsError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statsLoaded = false;
    this.recoveryEmail = signal(
      null,
      ...ngDevMode ? [{ debugName: "recoveryEmail" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.recoveryEmailVerified = signal(
      false,
      ...ngDevMode ? [{ debugName: "recoveryEmailVerified" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.recoveryPassword = null;
    this.recoveryLoading = signal(
      false,
      ...ngDevMode ? [{ debugName: "recoveryLoading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.otpLoading = signal(
      false,
      ...ngDevMode ? [{ debugName: "otpLoading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showOtpModal = signal(
      false,
      ...ngDevMode ? [{ debugName: "showOtpModal" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.otpError = signal(
      null,
      ...ngDevMode ? [{ debugName: "otpError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.chartMax = computed(
      () => {
        const days = this.stats()?.visitsPerDay ?? [];
        return Math.max(1, ...days.map((d) => d.count));
      },
      ...ngDevMode ? [{ debugName: "chartMax" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasRecoveryEmail = computed(
      () => !!this.recoveryEmail(),
      ...ngDevMode ? [{ debugName: "hasRecoveryEmail" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.colorDraft = signal(
      "#a04343",
      ...ngDevMode ? [{ debugName: "colorDraft" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.appearanceDirty = computed(
      () => {
        const c = this.company();
        if (!c)
          return false;
        const logo = this.activeLogo;
        const logoChanged = !!logo && logo !== (c.logo ?? "");
        const colorChanged = this.selectedColor().toLowerCase() !== (c.coverColor ?? "").toLowerCase();
        return logoChanged || colorChanged;
      },
      ...ngDevMode ? [{ debugName: "appearanceDirty" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  toggleStats() {
    this.statsOpen.update((v) => !v);
    if (this.statsOpen() && !this.statsLoaded) {
      this.loadStats();
    }
  }
  loadStats() {
    const shopId = this.company()?.id;
    if (!shopId)
      return;
    this.statsLoading.set(true);
    this.statsError.set(null);
    this.statsService.getStats(shopId).subscribe({
      next: (data) => {
        this.stats.set(data);
        this.statsLoading.set(false);
        this.statsLoaded = true;
      },
      error: () => {
        this.statsError.set("Impossible de charger les statistiques.");
        this.statsLoading.set(false);
      }
    });
  }
  chartBarHeight(count) {
    return `${Math.round(count / this.chartMax() * 100)}%`;
  }
  chartDayLabel(dateStr) {
    return (/* @__PURE__ */ new Date(dateStr + "T00:00:00")).toLocaleDateString("fr-FR", { weekday: "short" });
  }
  sourceIcon(source) {
    const map = {
      whatsapp: "chat",
      facebook: "thumb_up",
      instagram: "photo_camera",
      twitter: "tag",
      direct: "link"
    };
    return map[source.toLowerCase()] ?? "travel_explore";
  }
  sourceColor(source) {
    const map = {
      whatsapp: "#25D366",
      facebook: "#1877F2",
      instagram: "#E1306C",
      twitter: "#1DA1F2",
      direct: "#6b7280"
    };
    return map[source.toLowerCase()] ?? "#8b5cf6";
  }
  updateColorDraft(value) {
    let color = value.trim();
    if (color && !color.startsWith("#")) {
      color = "#" + color;
    }
    this.colorDraft.set(color);
  }
  isValidColor() {
    return /^#[0-9A-Fa-f]{6}$/.test(this.colorDraft());
  }
  confirmColor() {
    if (!this.isValidColor())
      return;
    this.selectColor(this.colorDraft());
    this.onSubmit();
  }
  openColorPicker() {
    this.colorPickerOpen.set(!this.colorPickerOpen());
  }
  copyShareLink(url, key) {
    navigator.clipboard.writeText(url).then(() => {
      this.copiedChannel.set(key);
      setTimeout(() => this.copiedChannel.set(null), 2e3);
    });
  }
  openWhatsApp(url) {
    const text = encodeURIComponent(`D\xE9couvrez ma boutique en ligne ${url}`);
    window.open(`https://wa.me/?text=${text}`, "_blank");
  }
  openSms(url) {
    const text = encodeURIComponent(`D\xE9couvrez ma boutique en ligne : ${url}`);
    window.open(`sms:?body=${text}`, "_self");
  }
  sourceBarWidth(count) {
    const max = Math.max(1, ...(this.stats()?.visitsBySource ?? []).map((s) => s.count));
    return `${Math.round(count / max * 100)}%`;
  }
  ngOnInit() {
    this.seo.setRobots("noindex,nofollow");
    const c = this.company();
    const existingLogo = c?.logo ?? "\u{1F3EA}";
    if (existingLogo.startsWith("data:image/") || existingLogo.startsWith("http")) {
      this.logoMode.set("upload");
      this.uploadedLogo.set(existingLogo);
      this.defaultLogo.set(existingLogo);
    } else {
      this.logoMode.set("emoji");
      this.selectedLogo.set(existingLogo);
      this.defaultLogo.set(existingLogo);
    }
    const existingColor = c?.coverColor ?? "#a04343";
    this.selectedColor.set(existingColor);
    this.colorDraft.set(existingColor);
    this.form = this.fb.group({
      name: [c?.name ?? "", [Validators.required, Validators.minLength(2)]],
      description: [c?.description ?? ""],
      address: [c?.address ?? ""]
    });
    this.recoveryEmailForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      currentPassword: ["", Validators.required]
    });
    this.otpForm = this.fb.group({
      otp: ["", [Validators.required, Validators.minLength(6)]]
    });
    this.loadStats();
    const companyData = c;
    const pending = companyData?.pendingRecoveryEmail ?? null;
    this.recoveryEmail.set(pending ?? companyData?.recoveryEmail ?? null);
    this.recoveryEmailVerified.set(!pending && (companyData?.recoveryEmailVerified ?? false));
  }
  setLogoMode(mode) {
    this.logoMode.set(mode);
    this.colorPickerOpen.set(false);
  }
  selectLogo(logo) {
    this.selectedLogo.set(logo);
  }
  selectColor(color) {
    this.selectedColor.set(color);
    this.colorDraft.set(color);
  }
  triggerLogoUpload() {
    this.logoFileRef.nativeElement.click();
  }
  onLogoFileSelected(event) {
    const file = event.target.files?.[0];
    if (!file)
      return;
    event.target.value = "";
    this.logoUploading.set(true);
    this.logoUploadErr.set("");
    this.uploadService.upload(file).subscribe({
      next: (url) => {
        this.uploadedLogo.set(url);
        this.logoUploading.set(false);
      },
      error: () => {
        this.logoUploadErr.set("\xC9chec de l'upload, r\xE9essayez.");
        this.logoUploading.set(false);
      }
    });
  }
  shareWhatsApp() {
    const url = this.shopUrl();
    const text = `D\xE9couvrez ma boutique en ligne ${this.company()?.name ?? ""} : ${url}?source=whatsapp`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }
  shareFacebook() {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.shopUrl())}`, "_blank");
  }
  scrollToShareLinks() {
    document.getElementById("share-links-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  copyLink() {
    return __async(this, null, function* () {
      yield navigator.clipboard.writeText(this.shopUrl());
      this.linkCopied.set(true);
      setTimeout(() => this.linkCopied.set(false), 2e3);
    });
  }
  get activeLogo() {
    return this.logoMode() !== "upload" ? this.selectedLogo() : this.uploadedLogo();
  }
  /** Annule les changements d'apparence non enregistrés. */
  resetAppearance() {
    const c = this.company();
    const logo = c?.logo ?? "\u{1F3EA}";
    if (logo.startsWith("data:image/") || logo.startsWith("http")) {
      this.logoMode.set("upload");
      this.uploadedLogo.set(logo);
    } else {
      this.logoMode.set("emoji");
      this.selectedLogo.set(logo);
    }
    this.selectColor(c?.coverColor ?? "#a04343");
    this.colorPickerOpen.set(false);
    this.logoUploadErr.set("");
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.errorMsg.set(null);
    const v = this.form.value;
    this.auth.updateProfile({
      name: v.name,
      description: v.description,
      address: v.address,
      logo: this.activeLogo,
      coverColor: this.selectedColor()
    }).subscribe((result) => {
      this.loading.set(false);
      if (result.success) {
        this.snackBar.open("Profil mis \xE0 jour !", "OK", { duration: 3e3 });
        this.isEditingInfo.set(false);
      } else {
        this.errorMsg.set(result.error ?? "Erreur lors de la mise \xE0 jour");
      }
    });
  }
  navigateToChangePassword() {
    this.router.navigate(["/change-password"]);
  }
  // ── Recovery Email Methods ──────────────────────────────────────────────
  onAddRecoveryEmail() {
    if (this.recoveryEmailForm.invalid) {
      this.recoveryEmailForm.markAllAsTouched();
      return;
    }
    const email = this.recoveryEmailForm.get("email")?.value;
    const currentPassword = this.recoveryEmailForm.get("currentPassword")?.value;
    this.recoveryLoading.set(true);
    this.recoveryEmailService.addRecoveryEmail(email, currentPassword).subscribe({
      next: (response) => {
        this.recoveryLoading.set(false);
        this.recoveryPassword = currentPassword;
        this.recoveryEmail.set(email);
        this.recoveryEmailVerified.set(false);
        this.recoveryEmailForm.reset();
        this.snackBar.open(response.message, "OK", { duration: 5e3 });
        this.showOtpModal.set(true);
      },
      error: (error) => {
        this.recoveryLoading.set(false);
        const errorMsg = error.error?.message || "Erreur lors de l'ajout de l'email de r\xE9cup\xE9ration";
        this.snackBar.open(errorMsg, "OK", { duration: 5e3 });
      }
    });
  }
  onEditRecoveryEmail() {
    this.recoveryEmail.set(null);
    this.recoveryEmailVerified.set(false);
    this.snackBar.open("Vous pouvez maintenant ajouter un nouvel email de r\xE9cup\xE9ration", "OK", { duration: 3e3 });
  }
  onResendOtp() {
    if (!this.recoveryEmail())
      return;
    if (!this.recoveryPassword) {
      this.recoveryEmailForm.patchValue({ email: this.recoveryEmail() });
      this.recoveryEmail.set(null);
      this.snackBar.open("Saisissez \xE0 nouveau votre mot de passe pour recevoir un nouveau code", "OK", { duration: 5e3 });
      return;
    }
    this.recoveryLoading.set(true);
    this.recoveryEmailService.addRecoveryEmail(this.recoveryEmail(), this.recoveryPassword).subscribe({
      next: (response) => {
        this.recoveryLoading.set(false);
        this.snackBar.open("Code OTP renvoy\xE9", "OK", { duration: 5e3 });
        this.showOtpModal.set(true);
      },
      error: (error) => {
        this.recoveryLoading.set(false);
        const errorMsg = error.error?.message || "Erreur lors de l'envoi du code";
        this.snackBar.open(errorMsg, "OK", { duration: 5e3 });
      }
    });
  }
  onVerifyOtp() {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }
    const otp = this.otpForm.get("otp")?.value;
    const email = this.recoveryEmail();
    if (!email)
      return;
    this.otpLoading.set(true);
    this.otpError.set(null);
    this.recoveryEmailService.verifyRecoveryEmail(email, otp).subscribe({
      next: (response) => {
        this.otpLoading.set(false);
        this.recoveryEmailVerified.set(true);
        this.recoveryPassword = null;
        this.showOtpModal.set(false);
        this.otpForm.reset();
        this.snackBar.open(response.message, "OK", { duration: 5e3 });
      },
      error: (error) => {
        this.otpLoading.set(false);
        const errorMsg = error.error?.message || "Code OTP invalide ou expir\xE9";
        this.otpError.set(errorMsg);
      }
    });
  }
  closeOtpModal() {
    this.showOtpModal.set(false);
    this.otpForm.reset();
    this.otpError.set(null);
  }
  onOtpInput(event) {
    const input = event.target;
    input.value = input.value.replace(/\D/g, "");
  }
  ngOnDestroy() {
    this.seo.setRobots("index,follow");
  }
  static {
    this.\u0275fac = function ProfileComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProfileComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileComponent, selectors: [["app-profile"]], viewQuery: function ProfileComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.logoFileRef = _t.first);
      }
    }, decls: 116, vars: 30, consts: [["logoFileRef", ""], [1, "pf"], [1, "pf-head"], [1, "pf-head__text"], [1, "pf-title"], [1, "pf-sub"], ["target", "_blank", "rel", "noopener", "matRipple", "", 1, "pf-btn", "pf-btn--accent", 3, "href"], [1, "pf-card", "pf-identity"], ["type", "file", "accept", "image/*", 1, "pf-hidden", 3, "change"], [1, "pf-identity__top"], [1, "pf-logo"], [1, "pf-logo__img"], ["alt", "Logo de la boutique", 3, "src"], [1, "pf-logo__loading"], ["type", "button", "aria-label", "Changer la photo", "matTooltip", "Changer la photo", 1, "pf-logo__cam", 3, "click"], [1, "pf-identity__info"], [1, "pf-identity__name"], [1, "pf-identity__desc"], [1, "pf-identity__meta"], [1, "pf-appearance"], [1, "pf-block"], [1, "pf-block__head"], [1, "pf-label"], ["role", "tablist", 1, "pf-segment"], ["type", "button", "role", "tab", 3, "click"], [1, "pf-emojis"], [1, "pf-hex"], [1, "pf-swatches"], ["type", "button", "matRipple", "", 1, "pf-swatch", 3, "--%NS%swatch", "selected"], ["type", "button", "matTooltip", "Couleur personnalis\xE9e", "aria-label", "Couleur personnalis\xE9e", 1, "pf-swatch", "pf-swatch--custom", 3, "click"], [1, "pf-picker"], [1, "pf-savebar"], [1, "pf-alert", "pf-alert--error"], [1, "pf-grid"], [1, "pf-col"], [1, "pf-card"], [1, "pf-card__head"], [1, "pf-ico"], [1, "pf-card__titles"], ["type", "button", 1, "pf-btn", "pf-btn--ghost", "pf-btn--sm"], [1, "pf-rows"], [1, "pf-form", 3, "formGroup"], ["id", "share-links-section", 1, "pf-card"], ["type", "button", "matRipple", "", 1, "pf-action-row", 3, "click"], [1, "pf-action-row__ico"], [1, "pf-action-row__text"], [1, "pf-action-row__chev"], [1, "pf-sep"], [1, "pf-card", "pf-stats"], [1, "pf-kpis"], [1, "pf-otp-overlay"], [1, "spin"], ["type", "button", "matRipple", "", 1, "pf-upload", 3, "click", "disabled"], [1, "pf-upload__text"], [1, "pf-inline-error"], ["type", "button", "matRipple", "", 1, "pf-emoji", 3, "selected"], ["type", "button", "matRipple", "", 1, "pf-emoji", 3, "click"], ["type", "button", "matRipple", "", 1, "pf-swatch", 3, "click"], ["type", "color", "aria-label", "S\xE9lecteur de couleur", 1, "pf-picker__native", 3, "input", "value"], [1, "pf-picker__field"], ["type", "text", "maxlength", "7", "placeholder", "#16A34A", 3, "input", "value"], ["type", "button", 1, "pf-btn", "pf-btn--accent", "pf-btn--sm", 3, "click", "disabled"], [1, "pf-savebar__text"], [1, "pf-savebar__actions"], ["type", "button", 1, "pf-btn", "pf-btn--ghost", "pf-btn--sm", 3, "click"], [1, "pf-row"], [1, "pf-chip", "pf-chip--ok"], [1, "pf-form", 3, "ngSubmit", "formGroup"], [1, "pf-readonly"], [1, "pf-chip"], ["appearance", "outline"], ["matInput", "", "formControlName", "name", "placeholder", "Ex : Boutique Kabor\xE9"], ["matSuffix", ""], ["matInput", "", "formControlName", "description", "rows", "3", "placeholder", "D\xE9crivez votre boutique\u2026"], ["matInput", "", "formControlName", "address", "placeholder", "Ex : Secteur 15, Ouagadougou"], [1, "pf-form__actions"], ["type", "button", 1, "pf-btn", "pf-btn--ghost", 3, "click"], ["type", "submit", 1, "pf-btn", "pf-btn--accent", 3, "disabled"], [1, "pf-url"], [1, "pf-url__text"], ["type", "button", "matRipple", "", 1, "pf-btn", "pf-btn--sm", 3, "click"], [1, "pf-share-quick"], ["type", "button", "matRipple", "", 1, "pf-btn", "pf-btn--wa", 3, "click"], ["type", "button", "matRipple", "", 1, "pf-btn", "pf-btn--fb", 3, "click"], [1, "pf-sep__hint"], [1, "pf-channels"], [1, "pf-channel"], [1, "pf-channel__ico"], [1, "pf-channel__text"], [1, "pf-channel__actions"], ["type", "button", "matTooltip", "Envoyer sur WhatsApp", "aria-label", "Envoyer sur WhatsApp", 1, "pf-icon-btn"], ["type", "button", "matTooltip", "Envoyer par SMS", "aria-label", "Envoyer par SMS", 1, "pf-icon-btn"], ["type", "button", "aria-label", "Copier le lien", 1, "pf-icon-btn", 3, "click", "matTooltip"], ["type", "button", "matTooltip", "Envoyer sur WhatsApp", "aria-label", "Envoyer sur WhatsApp", 1, "pf-icon-btn", 3, "click"], ["type", "button", "matTooltip", "Envoyer par SMS", "aria-label", "Envoyer par SMS", 1, "pf-icon-btn", 3, "click"], [1, "pf-note"], ["matInput", "", "formControlName", "email", "placeholder", "votre@email.com", "type", "email", "autocomplete", "email"], ["matPrefix", ""], ["matInput", "", "formControlName", "currentPassword", "type", "password", "autocomplete", "current-password"], ["type", "submit", 1, "pf-btn", "pf-btn--accent", "pf-btn--block", 3, "disabled"], [1, "pf-email"], [1, "pf-email__ico"], [1, "pf-email__text"], [1, "pf-chip", "pf-chip--warn"], [1, "pf-note", "pf-note--warn"], ["type", "button", 1, "pf-btn", "pf-btn--accent", 3, "disabled"], ["type", "button", 1, "pf-btn", "pf-btn--accent", 3, "click", "disabled"], [1, "pf-kpi", "pf-skel"], [1, "pf-kpi"], [1, "pf-kpi__label"], [1, "pf-kpi__value"], [1, "pf-charts"], [1, "pf-panel"], [1, "pf-panel__title"], [1, "pf-bars"], [1, "pf-bar"], [1, "pf-empty"], [1, "pf-sources"], [1, "pf-bar__count"], [1, "pf-bar__track"], [1, "pf-bar__fill"], [1, "pf-bar__label"], [1, "pf-source"], [1, "pf-source__head"], [1, "pf-source__name"], [1, "pf-source__count"], [1, "pf-source__track"], [1, "pf-source__bar"], [1, "pf-otp-overlay", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "otp-title", 1, "pf-otp", 3, "click"], ["type", "button", "aria-label", "Fermer", 1, "pf-otp__close", 3, "click"], [1, "pf-otp__ico"], ["id", "otp-title", 1, "pf-otp__title"], [1, "pf-otp__sub"], ["appearance", "outline", 1, "pf-otp__field"], ["matInput", "", "formControlName", "otp", "placeholder", "000000", "maxlength", "6", "type", "text", "inputmode", "numeric", "autocomplete", "one-time-code", 3, "input"]], template: function ProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "header", 2)(2, "div", 3)(3, "h1", 4);
        \u0275\u0275text(4, "Mon profil");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 5);
        \u0275\u0275text(6, "G\xE9rez l'apparence, les informations et la s\xE9curit\xE9 de votre boutique");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, ProfileComponent_Conditional_7_Template, 5, 1, "a", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "section", 7)(9, "input", 8, 0);
        \u0275\u0275listener("change", function ProfileComponent_Template_input_change_9_listener($event) {
          return ctx.onLogoFileSelected($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 9)(12, "div", 10)(13, "div", 11);
        \u0275\u0275conditionalCreate(14, ProfileComponent_Conditional_14_Template, 1, 1, "img", 12)(15, ProfileComponent_Conditional_15_Template, 2, 1, "span");
        \u0275\u0275conditionalCreate(16, ProfileComponent_Conditional_16_Template, 3, 0, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "button", 14);
        \u0275\u0275listener("click", function ProfileComponent_Template_button_click_17_listener() {
          return ctx.triggerLogoUpload();
        });
        \u0275\u0275elementStart(18, "mat-icon");
        \u0275\u0275text(19, "photo_camera");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(20, "div", 15)(21, "h2", 16);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(23, ProfileComponent_Conditional_23_Template, 2, 1, "p", 17);
        \u0275\u0275elementStart(24, "div", 18);
        \u0275\u0275conditionalCreate(25, ProfileComponent_Conditional_25_Template, 4, 1, "span");
        \u0275\u0275conditionalCreate(26, ProfileComponent_Conditional_26_Template, 4, 1, "span");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(27, "div", 19)(28, "div", 20)(29, "div", 21)(30, "span", 22);
        \u0275\u0275text(31, "Logo");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "div", 23)(33, "button", 24);
        \u0275\u0275listener("click", function ProfileComponent_Template_button_click_33_listener() {
          return ctx.setLogoMode("upload");
        });
        \u0275\u0275elementStart(34, "mat-icon");
        \u0275\u0275text(35, "image");
        \u0275\u0275elementEnd();
        \u0275\u0275text(36, " Photo ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "button", 24);
        \u0275\u0275listener("click", function ProfileComponent_Template_button_click_37_listener() {
          return ctx.setLogoMode("emoji");
        });
        \u0275\u0275elementStart(38, "mat-icon");
        \u0275\u0275text(39, "mood");
        \u0275\u0275elementEnd();
        \u0275\u0275text(40, " \xC9moji ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(41, ProfileComponent_Conditional_41_Template, 9, 4)(42, ProfileComponent_Conditional_42_Template, 3, 0, "div", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "div", 20)(44, "div", 21)(45, "span", 22);
        \u0275\u0275text(46, "Couleur de la boutique");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "span", 26);
        \u0275\u0275text(48);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "div", 27);
        \u0275\u0275repeaterCreate(50, ProfileComponent_For_51_Template, 2, 6, "button", 28, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementStart(52, "button", 29);
        \u0275\u0275listener("click", function ProfileComponent_Template_button_click_52_listener() {
          return ctx.openColorPicker();
        });
        \u0275\u0275elementStart(53, "mat-icon");
        \u0275\u0275text(54, "colorize");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(55, ProfileComponent_Conditional_55_Template, 10, 3, "div", 30);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(56, ProfileComponent_Conditional_56_Template, 12, 5, "div", 31);
        \u0275\u0275conditionalCreate(57, ProfileComponent_Conditional_57_Template, 4, 1, "div", 32);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "div", 33)(59, "div", 34)(60, "section", 35)(61, "div", 36)(62, "div", 37)(63, "mat-icon");
        \u0275\u0275text(64, "badge");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(65, "div", 38)(66, "h3");
        \u0275\u0275text(67, "Informations g\xE9n\xE9rales");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(68, "p");
        \u0275\u0275text(69, "Ce que vos clients voient sur votre vitrine");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(70, ProfileComponent_Conditional_70_Template, 4, 0, "button", 39);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(71, ProfileComponent_Conditional_71_Template, 33, 8, "dl", 40)(72, ProfileComponent_Conditional_72_Template, 36, 9, "form", 41);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(73, ProfileComponent_Conditional_73_Template, 36, 7, "section", 42);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(74, "div", 34)(75, "section", 35)(76, "div", 36)(77, "div", 37)(78, "mat-icon");
        \u0275\u0275text(79, "shield");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(80, "div", 38)(81, "h3");
        \u0275\u0275text(82, "S\xE9curit\xE9 du compte");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(83, "p");
        \u0275\u0275text(84, "Mot de passe et r\xE9cup\xE9ration");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(85, "button", 43);
        \u0275\u0275listener("click", function ProfileComponent_Template_button_click_85_listener() {
          return ctx.navigateToChangePassword();
        });
        \u0275\u0275elementStart(86, "span", 44)(87, "mat-icon");
        \u0275\u0275text(88, "key");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(89, "span", 45)(90, "strong");
        \u0275\u0275text(91, "Mot de passe");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(92, "small");
        \u0275\u0275text(93, "Modifiez votre mot de passe de connexion");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(94, "mat-icon", 46);
        \u0275\u0275text(95, "chevron_right");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(96, "div", 47)(97, "span", 22);
        \u0275\u0275text(98, "Email de r\xE9cup\xE9ration");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(99, ProfileComponent_Conditional_99_Template, 26, 9)(100, ProfileComponent_Conditional_100_Template, 16, 4);
        \u0275\u0275elementEnd();
        \u0275\u0275element(101, "app-geststock-link-section");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(102, "section", 48)(103, "div", 36)(104, "div", 37)(105, "mat-icon");
        \u0275\u0275text(106, "insights");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(107, "div", 38)(108, "h3");
        \u0275\u0275text(109, "Statistiques de la vitrine");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(110, "p");
        \u0275\u0275text(111, "Activit\xE9 des visiteurs sur votre boutique");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(112, ProfileComponent_Conditional_112_Template, 3, 1, "div", 49);
        \u0275\u0275conditionalCreate(113, ProfileComponent_Conditional_113_Template, 4, 1, "div", 32);
        \u0275\u0275conditionalCreate(114, ProfileComponent_Conditional_114_Template, 41, 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(115, ProfileComponent_Conditional_115_Template, 31, 10, "div", 50);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_26_0;
        \u0275\u0275styleProp("--%NS%accent", ctx.selectedColor());
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.shopUrl() ? 7 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.logoMode() === "upload" && ctx.uploadedLogo() ? 14 : 15);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.logoUploading() ? 16 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.form.get("name")?.value || "Votre boutique");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("description")?.value ? 23 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.form.get("address")?.value ? 25 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.company()?.phone ? 26 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275classProp("active", ctx.logoMode() === "upload");
        \u0275\u0275attribute("aria-selected", ctx.logoMode() === "upload");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.logoMode() === "emoji");
        \u0275\u0275attribute("aria-selected", ctx.logoMode() === "emoji");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.logoMode() === "upload" ? 41 : 42);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.selectedColor());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.coverColors);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("selected", ctx.colorPickerOpen());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.colorPickerOpen() ? 55 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.appearanceDirty() ? 56 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.errorMsg() && !ctx.isEditingInfo() ? 57 : -1);
        \u0275\u0275advance(13);
        \u0275\u0275conditional(!ctx.isEditingInfo() ? 70 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.isEditingInfo() ? 71 : 72);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.shopUrl() ? 73 : -1);
        \u0275\u0275advance(26);
        \u0275\u0275conditional(!ctx.hasRecoveryEmail() ? 99 : 100);
        \u0275\u0275advance(13);
        \u0275\u0275conditional(ctx.statsLoading() ? 112 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.statsError() ? 113 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_26_0 = !ctx.statsLoading() && ctx.stats()) ? 114 : -1, tmp_26_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showOtpModal() ? 115 : -1);
      }
    }, dependencies: [
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MaxLengthValidator,
      FormGroupDirective,
      FormControlName,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatHint,
      MatError,
      MatPrefix,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatIconModule,
      MatIcon,
      MatSnackBarModule,
      MatRippleModule,
      MatRipple,
      MatTooltipModule,
      MatTooltip,
      GeststockLinkSectionComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.pf[_ngcontent-%COMP%] {\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 1180px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  padding: 12px 12px 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n@media (min-width: 769px) {\n  .pf[_ngcontent-%COMP%] {\n    padding: 24px 24px 40px;\n    gap: 20px;\n  }\n}\n.pf[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.pf-hidden[_ngcontent-%COMP%] {\n  display: none;\n}\n.pf-muted[_ngcontent-%COMP%] {\n  color: #9ca3af !important;\n  font-weight: 500 !important;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_pf-spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_pf-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.pf-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.pf-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  color: #111827;\n  letter-spacing: -0.02em;\n}\n@media (min-width: 769px) {\n  .pf-title[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n}\n.pf-sub[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.pf-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 44px;\n  padding: 0 18px;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-decoration: none;\n  cursor: pointer;\n  background: #f3f4f6;\n  color: #111827;\n  transition:\n    background 0.15s ease,\n    filter 0.15s ease,\n    box-shadow 0.15s ease,\n    color 0.15s ease;\n}\n.pf-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pf-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.pf-btn--sm[_ngcontent-%COMP%] {\n  height: 38px;\n  padding: 0 14px;\n  font-size: 13px;\n  border-radius: 10px;\n}\n.pf-btn--block[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.pf-btn--accent[_ngcontent-%COMP%] {\n  background: var(--%NS%accent);\n  color: #fff;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--%NS%accent) 25%, transparent);\n}\n.pf-btn--%NS%accent[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.pf-btn--ghost[_ngcontent-%COMP%] {\n  background: #fff;\n  border-color: #e5e7eb;\n  color: #374151;\n}\n.pf-btn--%NS%ghost[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.pf-btn--done[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n}\n.pf-btn--wa[_ngcontent-%COMP%] {\n  background: #25d366;\n  color: #fff;\n}\n.pf-btn--%NS%wa[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n.pf-btn--fb[_ngcontent-%COMP%] {\n  background: #1877f2;\n  color: #fff;\n}\n.pf-btn--%NS%fb[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n.pf-icon-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  border: 1px solid #e5e7eb;\n  background: #fff;\n  color: #4b5563;\n  display: inline-grid;\n  place-items: center;\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.pf-icon-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-icon-btn[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  color: #111827;\n  border-color: #d1d5db;\n}\n.pf-icon-btn.is-done[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: #a7f3d0;\n}\n.pf-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #eceef2;\n  border-radius: 18px;\n  padding: 16px;\n  min-width: 0;\n}\n@media (min-width: 769px) {\n  .pf-card[_ngcontent-%COMP%] {\n    padding: 22px;\n  }\n}\n.pf-card__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.pf-card__titles[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.pf-card__titles[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 16px;\n  font-weight: 800;\n  color: #111827;\n}\n.pf-card__titles[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.pf-ico[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, #fff);\n  color: var(--%NS%accent);\n  flex-shrink: 0;\n}\n.pf-ico[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.pf-label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-sep[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  margin: 20px 0 12px;\n  padding-top: 16px;\n  border-top: 1px solid #f1f2f4;\n}\n.pf-sep__hint[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n}\n.pf-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 22px;\n  padding: 0 8px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  color: #4b5563;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.pf-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n}\n.pf-chip--ok[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n}\n.pf-chip--warn[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #b45309;\n}\n.pf-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.pf-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-alert--error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n.pf-inline-error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 8px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #b91c1c;\n}\n.pf-inline-error[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pf-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: #f8fafc;\n  color: #475569;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.pf-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n  margin-top: 1px;\n}\n.pf-note--warn[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #92400e;\n}\n.pf-note--warn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #d97706;\n}\n.pf-identity[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow: hidden;\n}\n.pf-identity__top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 18px 16px;\n  background: color-mix(in srgb, var(--%NS%accent) 6%, #fff);\n  border-bottom: 1px solid #eceef2;\n}\n@media (min-width: 769px) {\n  .pf-identity__top[_ngcontent-%COMP%] {\n    padding: 24px 22px;\n    gap: 20px;\n  }\n}\n.pf-logo[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n}\n.pf-logo__img[_ngcontent-%COMP%] {\n  position: relative;\n  width: 76px;\n  height: 76px;\n  border-radius: 20px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  box-shadow: 0 4px 14px rgba(17, 24, 39, 0.06);\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  font-size: 38px;\n}\n@media (min-width: 769px) {\n  .pf-logo__img[_ngcontent-%COMP%] {\n    width: 88px;\n    height: 88px;\n    font-size: 44px;\n  }\n}\n.pf-logo__img[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.pf-logo__loading[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background: rgba(255, 255, 255, 0.75);\n  color: var(--%NS%accent);\n}\n.pf-logo__cam[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -6px;\n  bottom: -6px;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 3px solid #fff;\n  background: var(--%NS%accent);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\n}\n.pf-logo__cam[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.pf-logo__cam[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.94);\n}\n.pf-identity__info[_ngcontent-%COMP%] {\n  min-width: 0;\n  flex: 1;\n}\n.pf-identity__name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 19px;\n  font-weight: 800;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n@media (min-width: 769px) {\n  .pf-identity__name[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n.pf-identity__desc[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #4b5563;\n  line-height: 1.45;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pf-identity__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 14px;\n  margin-top: 8px;\n}\n.pf-identity__meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12.5px;\n  color: #6b7280;\n  min-width: 0;\n}\n.pf-identity__meta[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n  color: #9ca3af;\n}\n.pf-appearance[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 20px;\n  padding: 18px 16px;\n}\n@media (min-width: 769px) {\n  .pf-appearance[_ngcontent-%COMP%] {\n    padding: 22px;\n  }\n}\n@media (min-width: 960px) {\n  .pf-appearance[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 28px;\n  }\n}\n.pf-block[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.pf-block__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 12px;\n  min-height: 34px;\n}\n.pf-hex[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  font-weight: 700;\n  color: #4b5563;\n  background: #f3f4f6;\n  padding: 4px 8px;\n  border-radius: 8px;\n  text-transform: uppercase;\n}\n.pf-segment[_ngcontent-%COMP%] {\n  display: inline-flex;\n  padding: 3px;\n  border-radius: 10px;\n  background: #eef0f3;\n}\n.pf-segment[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #6b7280;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.pf-segment[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pf-segment[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #111827;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n.pf-upload[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  border: 1.5px dashed #d1d5db;\n  border-radius: 14px;\n  background: #fafafa;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.pf-upload[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  font-size: 22px;\n  display: grid;\n  place-items: center;\n  border-radius: 12px;\n  background: #fff;\n  color: var(--%NS%accent);\n  border: 1px solid #eceef2;\n}\n.pf-upload[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 4%, #fff);\n}\n.pf-upload[_ngcontent-%COMP%]:disabled {\n  cursor: progress;\n}\n.pf-upload__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.pf-upload__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #111827;\n}\n.pf-upload__text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n}\n.pf-emojis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));\n  gap: 6px;\n  max-height: 152px;\n  overflow-y: auto;\n  padding: 2px;\n}\n.pf-emoji[_ngcontent-%COMP%] {\n  aspect-ratio: 1;\n  border-radius: 10px;\n  border: 1px solid #eceef2;\n  background: #fff;\n  font-size: 21px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    transform 0.15s ease;\n}\n.pf-emoji[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.pf-emoji.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 8%, #fff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--%NS%accent) 25%, transparent);\n}\n.pf-swatches[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.pf-swatch[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 0;\n  background: var(--%NS%swatch);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.pf-swatch[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-swatch[_ngcontent-%COMP%]:hover {\n  transform: scale(1.08);\n}\n.pf-swatch.selected[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--%NS%swatch);\n}\n.pf-swatch--custom[_ngcontent-%COMP%] {\n  --%NS%swatch: #9ca3af;\n  background: #fff;\n  color: #4b5563;\n  box-shadow: inset 0 0 0 1.5px #d1d5db;\n}\n.pf-swatch--custom.selected[_ngcontent-%COMP%] {\n  color: var(--%NS%accent);\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--%NS%accent);\n}\n.pf-picker[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 12px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n}\n.pf-picker__native[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 44px;\n  padding: 3px;\n  border-radius: 12px;\n  border: 1px solid var(--%NS%input-border, #e5e7eb);\n  background: #fff;\n  cursor: pointer;\n}\n.pf-picker__field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 120px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.pf-picker__field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: #6b7280;\n}\n.pf-picker__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  height: 44px;\n  padding: 0 12px;\n  border-radius: 12px;\n  border: 1px solid var(--%NS%input-border, #e5e7eb);\n  background: #fff;\n  font: inherit;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 14px;\n  text-transform: uppercase;\n  transition: var(--%NS%input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n}\n.pf-picker__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover, #d1d5db);\n}\n.pf-picker__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%input-border-focus, var(--%NS%accent));\n  box-shadow: var(--%NS%input-focus-ring, 0 0 0 3px rgba(0, 128, 96, 0.15));\n}\n.pf-savebar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 0 16px 16px;\n  padding: 10px 12px;\n  border-radius: 14px;\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n}\n@media (min-width: 769px) {\n  .pf-savebar[_ngcontent-%COMP%] {\n    margin: 0 22px 22px;\n  }\n}\n.pf-savebar__text[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #92400e;\n}\n.pf-savebar__text[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #d97706;\n}\n.pf-savebar__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-left: auto;\n}\n.pf-identity[_ngcontent-%COMP%]    > .pf-alert[_ngcontent-%COMP%] {\n  margin: 0 16px 16px;\n}\n@media (min-width: 769px) {\n  .pf-identity[_ngcontent-%COMP%]    > .pf-alert[_ngcontent-%COMP%] {\n    margin: 0 22px 22px;\n  }\n}\n.pf-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 16px;\n}\n@media (min-width: 769px) {\n  .pf-grid[_ngcontent-%COMP%] {\n    gap: 20px;\n  }\n}\n@media (min-width: 1024px) {\n  .pf-grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);\n    align-items: start;\n  }\n}\n.pf-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n@media (min-width: 769px) {\n  .pf-col[_ngcontent-%COMP%] {\n    gap: 20px;\n  }\n}\n.pf-rows[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-row[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 2px;\n  padding: 12px 0;\n  border-top: 1px solid #f1f2f4;\n}\n.pf-row[_ngcontent-%COMP%]:first-child {\n  border-top: 0;\n  padding-top: 0;\n}\n@media (min-width: 560px) {\n  .pf-row[_ngcontent-%COMP%] {\n    grid-template-columns: 190px 1fr;\n    gap: 16px;\n    align-items: baseline;\n  }\n}\n.pf-row[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.pf-row[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n}\n.pf-row[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n  overflow-wrap: anywhere;\n}\n.pf-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.pf-form[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.pf-form__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 8px;\n}\n@media (max-width: 480px) {\n  .pf-form__actions[_ngcontent-%COMP%]   .pf-btn[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n}\n.pf-readonly[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 14px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n}\n.pf-readonly[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pf-readonly[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-readonly[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #6b7280;\n}\n.pf-readonly[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #111827;\n}\n.pf-url[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 6px 6px 14px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n}\n.pf-url[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-url__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pf-share-quick[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-top: 10px;\n}\n.pf-channels[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.pf-channel[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 10px 10px 12px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  transition: border-color 0.15s ease;\n}\n.pf-channel[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n}\n.pf-channel__ico[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: color-mix(in srgb, var(--%NS%c) 12%, #fff);\n  color: var(--%NS%c);\n  flex-shrink: 0;\n}\n.pf-channel__ico[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-channel__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-channel__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #111827;\n}\n.pf-channel__text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pf-channel__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.pf-action-row[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.pf-action-row[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n  background: #fafafa;\n}\n.pf-action-row__ico[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: #f3f4f6;\n  color: #374151;\n  flex-shrink: 0;\n}\n.pf-action-row__ico[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-action-row__text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-action-row__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #111827;\n}\n.pf-action-row__text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n}\n.pf-action-row__chev[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.pf-email[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n  margin-bottom: 12px;\n}\n.pf-email__ico[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: #fff;\n  border: 1px solid #eceef2;\n  color: #374151;\n  flex-shrink: 0;\n}\n.pf-email__ico[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-email__text[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 4px;\n}\n.pf-email__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #111827;\n  overflow-wrap: anywhere;\n}\n.pf-kpis[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n@media (min-width: 769px) {\n  .pf-kpis[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, 1fr);\n    gap: 12px;\n  }\n}\n.pf-kpi[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px;\n  border-radius: 14px;\n  border: 1px solid #eceef2;\n  background: #fff;\n  min-height: 82px;\n  box-sizing: border-box;\n}\n.pf-kpi__label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.pf-kpi__label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: var(--%NS%accent);\n}\n.pf-kpi__value[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 24px;\n  font-weight: 800;\n  color: #111827;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n@media (min-width: 769px) {\n  .pf-kpi__value[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n.pf-skel[_ngcontent-%COMP%] {\n  border: 0;\n  background:\n    linear-gradient(\n      90deg,\n      #f3f4f6 25%,\n      #e9ebee 37%,\n      #f3f4f6 63%);\n  background-size: 400% 100%;\n  animation: _ngcontent-%COMP%_pf-shimmer 1.4s ease infinite;\n}\n@keyframes _ngcontent-%COMP%_pf-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n.pf-charts[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 12px;\n  margin-top: 12px;\n}\n@media (min-width: 900px) {\n  .pf-charts[_ngcontent-%COMP%] {\n    grid-template-columns: 1.4fr 1fr;\n  }\n}\n.pf-panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: 16px;\n  border-radius: 14px;\n  border: 1px solid #eceef2;\n}\n.pf-panel__title[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  font-weight: 800;\n  color: #111827;\n}\n.pf-bars[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 6px;\n  height: 170px;\n}\n@media (min-width: 480px) {\n  .pf-bars[_ngcontent-%COMP%] {\n    gap: 10px;\n  }\n}\n.pf-bar[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.pf-bar__count[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #6b7280;\n  font-variant-numeric: tabular-nums;\n}\n.pf-bar__track[_ngcontent-%COMP%] {\n  flex: 1;\n  width: 100%;\n  max-width: 36px;\n  display: flex;\n  align-items: flex-end;\n  border-radius: 8px;\n  background: #f3f4f6;\n  overflow: hidden;\n}\n.pf-bar__fill[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 3px;\n  border-radius: 8px;\n  background: var(--%NS%accent);\n  transition: height 0.4s ease;\n}\n.pf-bar__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  color: #6b7280;\n  text-transform: capitalize;\n  white-space: nowrap;\n}\n.pf-sources[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.pf-source__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.pf-source__name[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #374151;\n  text-transform: capitalize;\n}\n.pf-source__name[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.pf-source__count[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 800;\n  color: #111827;\n  font-variant-numeric: tabular-nums;\n}\n.pf-source__track[_ngcontent-%COMP%] {\n  height: 8px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  overflow: hidden;\n}\n.pf-source__bar[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 999px;\n  transition: width 0.4s ease;\n}\n.pf-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 8px;\n  padding: 22px 12px;\n  border: 1.5px dashed #e5e7eb;\n  border-radius: 12px;\n  font-size: 12.5px;\n  color: #6b7280;\n  line-height: 1.5;\n}\n.pf-empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n  color: #d1d5db;\n}\n.pf-otp-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: grid;\n  place-items: center;\n  padding: 16px;\n  background: rgba(17, 24, 39, 0.5);\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n  animation: _ngcontent-%COMP%_pf-fade 0.15s ease;\n}\n.pf-otp[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 420px;\n  box-sizing: border-box;\n  padding: 26px 20px 20px;\n  border-radius: 20px;\n  background: #fff;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.2);\n  text-align: center;\n  animation: _ngcontent-%COMP%_pf-pop 0.2s ease;\n}\n@media (min-width: 480px) {\n  .pf-otp[_ngcontent-%COMP%] {\n    padding: 30px 26px 24px;\n  }\n}\n.pf-otp[_ngcontent-%COMP%]   .pf-form[_ngcontent-%COMP%] {\n  text-align: left;\n}\n.pf-otp__close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 0;\n  background: #f3f4f6;\n  color: #4b5563;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.pf-otp__close[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-otp__close[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n}\n.pf-otp__ico[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  margin: 0 auto 12px;\n  border-radius: 16px;\n  display: grid;\n  place-items: center;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, #fff);\n  color: var(--%NS%accent);\n}\n.pf-otp__ico[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.pf-otp__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 19px;\n  font-weight: 800;\n  color: #111827;\n}\n.pf-otp__sub[_ngcontent-%COMP%] {\n  margin: 6px 0 18px;\n  font-size: 13px;\n  color: #6b7280;\n  line-height: 1.5;\n}\n.pf-otp__sub[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #111827;\n  overflow-wrap: anywhere;\n}\n.pf-otp__field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  letter-spacing: 0.4em;\n  font-weight: 700;\n  font-size: 18px;\n}\n@keyframes _ngcontent-%COMP%_pf-fade {\n  from {\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_pf-pop {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.98);\n  }\n}\n/*# sourceMappingURL=profile.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfileComponent, [{
    type: Component,
    args: [{ selector: "app-profile", standalone: true, imports: [
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatIconModule,
      MatSnackBarModule,
      MatRippleModule,
      MatTooltipModule,
      GeststockLinkSectionComponent
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="pf" [style.--accent]="selectedColor()">

  <!-- \u2500\u2500 En-t\xEAte \u2500\u2500 -->
  <header class="pf-head">
    <div class="pf-head__text">
      <h1 class="pf-title">Mon profil</h1>
      <p class="pf-sub">G\xE9rez l'apparence, les informations et la s\xE9curit\xE9 de votre boutique</p>
    </div>
    @if (shopUrl()) {
      <a [href]="shopUrl()" target="_blank" rel="noopener" class="pf-btn pf-btn--accent" matRipple>
        <mat-icon>storefront</mat-icon>
        <span>Voir ma boutique</span>
      </a>
    }
  </header>

  <!-- \u2500\u2500 Identit\xE9 & apparence \u2500\u2500 -->
  <section class="pf-card pf-identity">
    <input #logoFileRef type="file" accept="image/*" class="pf-hidden" (change)="onLogoFileSelected($event)" />

    <div class="pf-identity__top">
      <div class="pf-logo">
        <div class="pf-logo__img">
          @if (logoMode() === 'upload' && uploadedLogo()) {
            <img [src]="uploadedLogo()" alt="Logo de la boutique" />
          } @else {
            <span>{{ selectedLogo() }}</span>
          }
          @if (logoUploading()) {
            <div class="pf-logo__loading"><mat-icon class="spin">sync</mat-icon></div>
          }
        </div>
        <button type="button" class="pf-logo__cam" (click)="triggerLogoUpload()" aria-label="Changer la photo" matTooltip="Changer la photo">
          <mat-icon>photo_camera</mat-icon>
        </button>
      </div>

      <div class="pf-identity__info">
        <h2 class="pf-identity__name">{{ form.get('name')?.value || 'Votre boutique' }}</h2>
        @if (form.get('description')?.value) {
          <p class="pf-identity__desc">{{ form.get('description')?.value }}</p>
        }
        <div class="pf-identity__meta">
          @if (form.get('address')?.value) {
            <span><mat-icon>location_on</mat-icon>{{ form.get('address')?.value }}</span>
          }
          @if (company()?.phone) {
            <span><mat-icon>call</mat-icon>{{ company()?.phone }}</span>
          }
        </div>
      </div>
    </div>

    <div class="pf-appearance">
      <!-- Logo -->
      <div class="pf-block">
        <div class="pf-block__head">
          <span class="pf-label">Logo</span>
          <div class="pf-segment" role="tablist">
            <button type="button" role="tab" [class.active]="logoMode() === 'upload'" [attr.aria-selected]="logoMode() === 'upload'" (click)="setLogoMode('upload')">
              <mat-icon>image</mat-icon> Photo
            </button>
            <button type="button" role="tab" [class.active]="logoMode() === 'emoji'" [attr.aria-selected]="logoMode() === 'emoji'" (click)="setLogoMode('emoji')">
              <mat-icon>mood</mat-icon> \xC9moji
            </button>
          </div>
        </div>

        @if (logoMode() === 'upload') {
          <button type="button" class="pf-upload" (click)="triggerLogoUpload()" [disabled]="logoUploading()" matRipple>
            <mat-icon>{{ logoUploading() ? 'sync' : 'cloud_upload' }}</mat-icon>
            <span class="pf-upload__text">
              <strong>{{ logoUploading() ? 'Envoi en cours\u2026' : (uploadedLogo() ? 'Remplacer la photo' : 'Importer une photo') }}</strong>
              <small>PNG ou JPG, format carr\xE9 recommand\xE9</small>
            </span>
          </button>
          @if (logoUploadErr()) {
            <p class="pf-inline-error"><mat-icon>error</mat-icon>{{ logoUploadErr() }}</p>
          }
        } @else {
          <div class="pf-emojis">
            @for (logo of shopLogos; track logo) {
              <button type="button" class="pf-emoji" matRipple
                      [class.selected]="selectedLogo() === logo"
                      [attr.aria-pressed]="selectedLogo() === logo"
                      (click)="selectLogo(logo)">{{ logo }}</button>
            }
          </div>
        }
      </div>

      <!-- Couleur -->
      <div class="pf-block">
        <div class="pf-block__head">
          <span class="pf-label">Couleur de la boutique</span>
          <span class="pf-hex">{{ selectedColor() }}</span>
        </div>
        <div class="pf-swatches">
          @for (color of coverColors; track color) {
            <button type="button" class="pf-swatch" matRipple
                    [style.--swatch]="color"
                    [class.selected]="selectedColor() === color"
                    [attr.aria-label]="'Couleur ' + color"
                    (click)="selectColor(color)">
              @if (selectedColor() === color) { <mat-icon>check</mat-icon> }
            </button>
          }
          <button type="button" class="pf-swatch pf-swatch--custom"
                  [class.selected]="colorPickerOpen()"
                  (click)="openColorPicker()"
                  matTooltip="Couleur personnalis\xE9e"
                  aria-label="Couleur personnalis\xE9e">
            <mat-icon>colorize</mat-icon>
          </button>
        </div>

        @if (colorPickerOpen()) {
          <div class="pf-picker">
            <input type="color" class="pf-picker__native"
                   [value]="colorDraft()"
                   (input)="updateColorDraft($any($event.target).value)"
                   aria-label="S\xE9lecteur de couleur" />
            <label class="pf-picker__field">
              <span>Code HEX</span>
              <input type="text" maxlength="7" placeholder="#16A34A"
                     [value]="colorDraft()"
                     (input)="updateColorDraft($any($event.target).value)" />
            </label>
            <button type="button" class="pf-btn pf-btn--accent pf-btn--sm"
                    [disabled]="!isValidColor()"
                    (click)="confirmColor()">
              <mat-icon>check</mat-icon> Appliquer
            </button>
          </div>
        }
      </div>
    </div>

    @if (appearanceDirty()) {
      <div class="pf-savebar">
        <span class="pf-savebar__text"><mat-icon>info</mat-icon> Modifications non enregistr\xE9es</span>
        <div class="pf-savebar__actions">
          <button type="button" class="pf-btn pf-btn--ghost pf-btn--sm" (click)="resetAppearance()">Annuler</button>
          <button type="button" class="pf-btn pf-btn--accent pf-btn--sm"
                  [disabled]="loading() || logoUploading()"
                  (click)="onSubmit()">
            <mat-icon [class.spin]="loading()">{{ loading() ? 'sync' : 'check' }}</mat-icon>
            {{ loading() ? 'Enregistrement\u2026' : 'Enregistrer' }}
          </button>
        </div>
      </div>
    }
    @if (errorMsg() && !isEditingInfo()) {
      <div class="pf-alert pf-alert--error"><mat-icon>error</mat-icon>{{ errorMsg() }}</div>
    }
  </section>

  <div class="pf-grid">
    <!-- \u2500\u2500 Colonne principale \u2500\u2500 -->
    <div class="pf-col">

      <!-- Informations g\xE9n\xE9rales -->
      <section class="pf-card">
        <div class="pf-card__head">
          <div class="pf-ico"><mat-icon>badge</mat-icon></div>
          <div class="pf-card__titles">
            <h3>Informations g\xE9n\xE9rales</h3>
            <p>Ce que vos clients voient sur votre vitrine</p>
          </div>
          @if (!isEditingInfo()) {
            <button type="button" class="pf-btn pf-btn--ghost pf-btn--sm" (click)="isEditingInfo.set(true)">
              <mat-icon>edit</mat-icon> Modifier
            </button>
          }
        </div>

        @if (!isEditingInfo()) {
          <dl class="pf-rows">
            <div class="pf-row">
              <dt><mat-icon>store</mat-icon>Nom de la boutique</dt>
              <dd>{{ company()?.name || '\u2014' }}</dd>
            </div>
            <div class="pf-row">
              <dt><mat-icon>call</mat-icon>T\xE9l\xE9phone</dt>
              <dd>
                {{ company()?.phone }}
                <span class="pf-chip pf-chip--ok"><mat-icon>verified</mat-icon>V\xE9rifi\xE9</span>
              </dd>
            </div>
            <div class="pf-row">
              <dt><mat-icon>notes</mat-icon>Description</dt>
              <dd [class.pf-muted]="!company()?.description">{{ company()?.description || 'Aucune description' }}</dd>
            </div>
            <div class="pf-row">
              <dt><mat-icon>location_on</mat-icon>Adresse</dt>
              <dd [class.pf-muted]="!company()?.address">{{ company()?.address || 'Aucune adresse' }}</dd>
            </div>
          </dl>
        } @else {
          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="pf-form">
            <div class="pf-readonly">
              <mat-icon>call</mat-icon>
              <div>
                <span>T\xE9l\xE9phone</span>
                <strong>{{ company()?.phone }}</strong>
              </div>
              <span class="pf-chip">Non modifiable</span>
            </div>

            <mat-form-field appearance="outline">
              <mat-label>Nom de la boutique</mat-label>
              <input matInput formControlName="name" placeholder="Ex : Boutique Kabor\xE9" />
              <mat-icon matSuffix>store</mat-icon>
              @if (form.get('name')?.hasError('required')) {
                <mat-error>Le nom est requis</mat-error>
              }
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Description (optionnel)</mat-label>
              <textarea matInput formControlName="description" rows="3" placeholder="D\xE9crivez votre boutique\u2026"></textarea>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Adresse (optionnel)</mat-label>
              <input matInput formControlName="address" placeholder="Ex : Secteur 15, Ouagadougou" />
              <mat-icon matSuffix>location_on</mat-icon>
            </mat-form-field>

            @if (errorMsg()) {
              <div class="pf-alert pf-alert--error"><mat-icon>error</mat-icon>{{ errorMsg() }}</div>
            }

            <div class="pf-form__actions">
              <button type="button" class="pf-btn pf-btn--ghost" (click)="isEditingInfo.set(false)">Annuler</button>
              <button type="submit" class="pf-btn pf-btn--accent"
                      [disabled]="form.invalid || loading() || logoUploading()">
                <mat-icon [class.spin]="loading()">{{ loading() ? 'sync' : 'check' }}</mat-icon>
                {{ loading() ? 'Enregistrement\u2026' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        }
      </section>

      <!-- Lien & partage -->
      @if (shopUrl()) {
        <section class="pf-card" id="share-links-section">
          <div class="pf-card__head">
            <div class="pf-ico"><mat-icon>link</mat-icon></div>
            <div class="pf-card__titles">
              <h3>Lien de votre boutique</h3>
              <p>Partagez-le pour que vos clients acc\xE8dent \xE0 votre vitrine</p>
            </div>
          </div>

          <div class="pf-url">
            <mat-icon>public</mat-icon>
            <span class="pf-url__text">{{ shopUrl() }}</span>
            <button type="button" class="pf-btn pf-btn--sm" [class.pf-btn--accent]="!linkCopied()" [class.pf-btn--done]="linkCopied()" (click)="copyLink()" matRipple>
              <mat-icon>{{ linkCopied() ? 'check' : 'content_copy' }}</mat-icon>
              {{ linkCopied() ? 'Copi\xE9' : 'Copier' }}
            </button>
          </div>

          <div class="pf-share-quick">
            <button type="button" class="pf-btn pf-btn--wa" (click)="shareWhatsApp()" matRipple>
              <mat-icon>chat</mat-icon> WhatsApp
            </button>
            <button type="button" class="pf-btn pf-btn--fb" (click)="shareFacebook()" matRipple>
              <mat-icon>thumb_up</mat-icon> Facebook
            </button>
          </div>

          <div class="pf-sep">
            <span class="pf-label">Liens de suivi par canal</span>
            <span class="pf-sep__hint">Chaque lien indique d'o\xF9 viennent vos visiteurs dans les statistiques</span>
          </div>

          <ul class="pf-channels">
            @for (ch of shareLinks(); track ch.key) {
              <li class="pf-channel">
                <div class="pf-channel__ico" [style.--c]="ch.color"><mat-icon>{{ ch.icon }}</mat-icon></div>
                <div class="pf-channel__text">
                  <strong>{{ ch.label }}</strong>
                  <span>{{ ch.url }}</span>
                </div>
                <div class="pf-channel__actions">
                  @if (ch.key === 'whatsapp') {
                    <button type="button" class="pf-icon-btn" (click)="openWhatsApp(ch.url)" matTooltip="Envoyer sur WhatsApp" aria-label="Envoyer sur WhatsApp">
                      <mat-icon>send</mat-icon>
                    </button>
                  }
                  @if (ch.key === 'sms') {
                    <button type="button" class="pf-icon-btn" (click)="openSms(ch.url)" matTooltip="Envoyer par SMS" aria-label="Envoyer par SMS">
                      <mat-icon>send</mat-icon>
                    </button>
                  }
                  <button type="button" class="pf-icon-btn" [class.is-done]="copiedChannel() === ch.key"
                          (click)="copyShareLink(ch.url, ch.key)"
                          [matTooltip]="copiedChannel() === ch.key ? 'Copi\xE9' : 'Copier le lien'"
                          aria-label="Copier le lien">
                    <mat-icon>{{ copiedChannel() === ch.key ? 'check' : 'content_copy' }}</mat-icon>
                  </button>
                </div>
              </li>
            }
          </ul>
        </section>
      }
    </div>

    <!-- \u2500\u2500 Colonne lat\xE9rale \u2500\u2500 -->
    <div class="pf-col">

      <!-- S\xE9curit\xE9 -->
      <section class="pf-card">
        <div class="pf-card__head">
          <div class="pf-ico"><mat-icon>shield</mat-icon></div>
          <div class="pf-card__titles">
            <h3>S\xE9curit\xE9 du compte</h3>
            <p>Mot de passe et r\xE9cup\xE9ration</p>
          </div>
        </div>

        <button type="button" class="pf-action-row" (click)="navigateToChangePassword()" matRipple>
          <span class="pf-action-row__ico"><mat-icon>key</mat-icon></span>
          <span class="pf-action-row__text">
            <strong>Mot de passe</strong>
            <small>Modifiez votre mot de passe de connexion</small>
          </span>
          <mat-icon class="pf-action-row__chev">chevron_right</mat-icon>
        </button>

        <div class="pf-sep">
          <span class="pf-label">Email de r\xE9cup\xE9ration</span>
        </div>

        @if (!hasRecoveryEmail()) {
          <p class="pf-note">
            <mat-icon>info</mat-icon>
            Ajoutez un email pour r\xE9cup\xE9rer votre compte en cas d'oubli du mot de passe.
          </p>

          <form [formGroup]="recoveryEmailForm" (ngSubmit)="onAddRecoveryEmail()" class="pf-form">
            <mat-form-field appearance="outline">
              <mat-label>Email de r\xE9cup\xE9ration</mat-label>
              <input matInput formControlName="email" placeholder="votre@email.com" type="email" autocomplete="email" />
              <mat-icon matPrefix>mail</mat-icon>
              @if (recoveryEmailForm.get('email')?.hasError('required') && recoveryEmailForm.get('email')?.touched) {
                <mat-error>L'email est requis</mat-error>
              }
              @if (recoveryEmailForm.get('email')?.hasError('email')) {
                <mat-error>Email invalide</mat-error>
              }
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Mot de passe actuel</mat-label>
              <input matInput formControlName="currentPassword" type="password" autocomplete="current-password" />
              <mat-icon matPrefix>lock</mat-icon>
              <mat-hint>Requis pour prot\xE9ger votre compte</mat-hint>
              @if (recoveryEmailForm.get('currentPassword')?.hasError('required') && recoveryEmailForm.get('currentPassword')?.touched) {
                <mat-error>Le mot de passe est requis</mat-error>
              }
            </mat-form-field>

            <button type="submit" class="pf-btn pf-btn--accent pf-btn--block"
                    [disabled]="recoveryEmailForm.invalid || recoveryLoading()">
              <mat-icon [class.spin]="recoveryLoading()">{{ recoveryLoading() ? 'sync' : 'add' }}</mat-icon>
              {{ recoveryLoading() ? 'Envoi\u2026' : 'Ajouter et v\xE9rifier' }}
            </button>
          </form>
        } @else {
          <div class="pf-email">
            <div class="pf-email__ico"><mat-icon>mail</mat-icon></div>
            <div class="pf-email__text">
              <strong>{{ recoveryEmail() }}</strong>
              @if (recoveryEmailVerified()) {
                <span class="pf-chip pf-chip--ok"><mat-icon>verified</mat-icon>V\xE9rifi\xE9</span>
              } @else {
                <span class="pf-chip pf-chip--warn"><mat-icon>schedule</mat-icon>En attente de v\xE9rification</span>
              }
            </div>
          </div>

          @if (!recoveryEmailVerified()) {
            <p class="pf-note pf-note--warn">
              <mat-icon>warning</mat-icon>
              V\xE9rifiez cet email avec le code re\xE7u pour pouvoir l'utiliser.
            </p>
          }

          <div class="pf-form__actions">
            <button type="button" class="pf-btn pf-btn--ghost" (click)="onEditRecoveryEmail()">
              <mat-icon>edit</mat-icon> Modifier
            </button>
            @if (!recoveryEmailVerified()) {
              <button type="button" class="pf-btn pf-btn--accent"
                      [disabled]="recoveryLoading()"
                      (click)="onResendOtp()">
                <mat-icon [class.spin]="recoveryLoading()">{{ recoveryLoading() ? 'sync' : 'send' }}</mat-icon>
                Renvoyer le code
              </button>
            }
          </div>
        }
      </section>

      <!-- Liaison GestStock (lot 2, JA1) : masqu\xE9e pour l'administrateur et quand l'int\xE9gration est d\xE9sactiv\xE9e -->
      <app-geststock-link-section />
    </div>
  </div>

  <!-- \u2500\u2500 Statistiques \u2500\u2500 -->
  <section class="pf-card pf-stats">
    <div class="pf-card__head">
      <div class="pf-ico"><mat-icon>insights</mat-icon></div>
      <div class="pf-card__titles">
        <h3>Statistiques de la vitrine</h3>
        <p>Activit\xE9 des visiteurs sur votre boutique</p>
      </div>
    </div>

    @if (statsLoading()) {
      <div class="pf-kpis">
        @for (i of [1, 2, 3, 4]; track i) { <div class="pf-kpi pf-skel"></div> }
      </div>
    }

    @if (statsError()) {
      <div class="pf-alert pf-alert--error"><mat-icon>error_outline</mat-icon>{{ statsError() }}</div>
    }

    @if (!statsLoading() && stats(); as s) {
      <div class="pf-kpis">
        <div class="pf-kpi">
          <span class="pf-kpi__label"><mat-icon>visibility</mat-icon>Visites totales</span>
          <span class="pf-kpi__value">{{ s.totalVisits }}</span>
        </div>
        <div class="pf-kpi">
          <span class="pf-kpi__label"><mat-icon>group</mat-icon>Visiteurs uniques</span>
          <span class="pf-kpi__value">{{ s.uniqueVisitors }}</span>
        </div>
        <div class="pf-kpi">
          <span class="pf-kpi__label"><mat-icon>today</mat-icon>Aujourd'hui</span>
          <span class="pf-kpi__value">{{ s.visitsToday }}</span>
        </div>
        <div class="pf-kpi">
          <span class="pf-kpi__label"><mat-icon>date_range</mat-icon>Ce mois-ci</span>
          <span class="pf-kpi__value">{{ s.visitsThisMonth }}</span>
        </div>
      </div>

      <div class="pf-charts">
        <div class="pf-panel">
          <p class="pf-panel__title">Visites des 7 derniers jours</p>
          <div class="pf-bars">
            @for (day of s.visitsPerDay; track day.date) {
              <div class="pf-bar">
                <span class="pf-bar__count">{{ day.count }}</span>
                <div class="pf-bar__track">
                  <div class="pf-bar__fill" [style.height]="chartBarHeight(day.count)"></div>
                </div>
                <span class="pf-bar__label">{{ chartDayLabel(day.date) }}</span>
              </div>
            }
          </div>
        </div>

        <div class="pf-panel">
          <p class="pf-panel__title">Sources de trafic</p>
          @if (s.visitsBySource.length === 0) {
            <div class="pf-empty">
              <mat-icon>travel_explore</mat-icon>
              <span>Aucune source enregistr\xE9e pour l'instant. Partagez vos liens de suivi pour voir d'o\xF9 viennent vos visiteurs.</span>
            </div>
          } @else {
            <ul class="pf-sources">
              @for (src of s.visitsBySource; track src.source) {
                <li class="pf-source">
                  <div class="pf-source__head">
                    <span class="pf-source__name">
                      <mat-icon [style.color]="sourceColor(src.source)">{{ sourceIcon(src.source) }}</mat-icon>
                      {{ src.source }}
                    </span>
                    <span class="pf-source__count">{{ src.count }}</span>
                  </div>
                  <div class="pf-source__track">
                    <div class="pf-source__bar" [style.width]="sourceBarWidth(src.count)" [style.background]="sourceColor(src.source)"></div>
                  </div>
                </li>
              }
            </ul>
          }
        </div>
      </div>
    }
  </section>

  <!-- \u2500\u2500 Modal de v\xE9rification OTP \u2500\u2500 -->
  @if (showOtpModal()) {
    <div class="pf-otp-overlay" (click)="closeOtpModal()">
      <div class="pf-otp" role="dialog" aria-modal="true" aria-labelledby="otp-title" (click)="$event.stopPropagation()">
        <button type="button" class="pf-otp__close" (click)="closeOtpModal()" aria-label="Fermer">
          <mat-icon>close</mat-icon>
        </button>
        <div class="pf-otp__ico"><mat-icon>mark_email_read</mat-icon></div>
        <h3 id="otp-title" class="pf-otp__title">V\xE9rifiez votre email</h3>
        <p class="pf-otp__sub">Saisissez le code \xE0 6 chiffres envoy\xE9 \xE0 <strong>{{ recoveryEmail() }}</strong></p>

        <form [formGroup]="otpForm" (ngSubmit)="onVerifyOtp()" class="pf-form">
          <mat-form-field appearance="outline" class="pf-otp__field">
            <mat-label>Code de v\xE9rification</mat-label>
            <input matInput formControlName="otp" placeholder="000000" maxlength="6"
                   type="text" inputmode="numeric" autocomplete="one-time-code" (input)="onOtpInput($event)" />
            <mat-icon matPrefix>pin</mat-icon>
            @if (otpForm.get('otp')?.hasError('required') && otpForm.get('otp')?.touched) {
              <mat-error>Le code est requis</mat-error>
            }
            @if (otpForm.get('otp')?.hasError('minlength')) {
              <mat-error>Le code doit contenir 6 chiffres</mat-error>
            }
          </mat-form-field>

          @if (otpError()) {
            <div class="pf-alert pf-alert--error"><mat-icon>error</mat-icon>{{ otpError() }}</div>
          }

          <div class="pf-form__actions">
            <button type="button" class="pf-btn pf-btn--ghost" (click)="closeOtpModal()">Annuler</button>
            <button type="submit" class="pf-btn pf-btn--accent"
                    [disabled]="otpForm.invalid || otpLoading()">
              <mat-icon [class.spin]="otpLoading()">{{ otpLoading() ? 'sync' : 'check' }}</mat-icon>
              {{ otpLoading() ? 'V\xE9rification\u2026' : 'V\xE9rifier' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  }
</div>
`, styles: ["/* src/app/features/profile/profile.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.pf {\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 1180px;\n  margin: 0 auto;\n  box-sizing: border-box;\n  padding: 12px 12px 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n@media (min-width: 769px) {\n  .pf {\n    padding: 24px 24px 40px;\n    gap: 20px;\n  }\n}\n.pf mat-icon {\n  flex-shrink: 0;\n}\n.pf-hidden {\n  display: none;\n}\n.pf-muted {\n  color: #9ca3af !important;\n  font-weight: 500 !important;\n}\n.spin {\n  animation: pf-spin 1s linear infinite;\n}\n@keyframes pf-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.pf-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.pf-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  color: #111827;\n  letter-spacing: -0.02em;\n}\n@media (min-width: 769px) {\n  .pf-title {\n    font-size: 26px;\n  }\n}\n.pf-sub {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.pf-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 44px;\n  padding: 0 18px;\n  border-radius: 12px;\n  border: 1px solid transparent;\n  font: inherit;\n  font-size: 14px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-decoration: none;\n  cursor: pointer;\n  background: #f3f4f6;\n  color: #111827;\n  transition:\n    background 0.15s ease,\n    filter 0.15s ease,\n    box-shadow 0.15s ease,\n    color 0.15s ease;\n}\n.pf-btn mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pf-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.pf-btn--sm {\n  height: 38px;\n  padding: 0 14px;\n  font-size: 13px;\n  border-radius: 10px;\n}\n.pf-btn--block {\n  width: 100%;\n}\n.pf-btn--accent {\n  background: var(--accent);\n  color: #fff;\n  box-shadow: 0 4px 12px color-mix(in srgb, var(--accent) 25%, transparent);\n}\n.pf-btn--accent:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.pf-btn--ghost {\n  background: #fff;\n  border-color: #e5e7eb;\n  color: #374151;\n}\n.pf-btn--ghost:hover:not(:disabled) {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.pf-btn--done {\n  background: #ecfdf5;\n  color: #047857;\n}\n.pf-btn--wa {\n  background: #25d366;\n  color: #fff;\n}\n.pf-btn--wa:hover {\n  filter: brightness(0.95);\n}\n.pf-btn--fb {\n  background: #1877f2;\n  color: #fff;\n}\n.pf-btn--fb:hover {\n  filter: brightness(0.95);\n}\n.pf-icon-btn {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  border: 1px solid #e5e7eb;\n  background: #fff;\n  color: #4b5563;\n  display: inline-grid;\n  place-items: center;\n  cursor: pointer;\n  transition:\n    background 0.15s ease,\n    color 0.15s ease,\n    border-color 0.15s ease;\n}\n.pf-icon-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-icon-btn:hover {\n  background: #f9fafb;\n  color: #111827;\n  border-color: #d1d5db;\n}\n.pf-icon-btn.is-done {\n  background: #ecfdf5;\n  color: #047857;\n  border-color: #a7f3d0;\n}\n.pf-card {\n  background: #fff;\n  border: 1px solid #eceef2;\n  border-radius: 18px;\n  padding: 16px;\n  min-width: 0;\n}\n@media (min-width: 769px) {\n  .pf-card {\n    padding: 22px;\n  }\n}\n.pf-card__head {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.pf-card__titles {\n  flex: 1;\n  min-width: 0;\n}\n.pf-card__titles h3 {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 16px;\n  font-weight: 800;\n  color: #111827;\n}\n.pf-card__titles p {\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.pf-ico {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  background: color-mix(in srgb, var(--accent) 10%, #fff);\n  color: var(--accent);\n  flex-shrink: 0;\n}\n.pf-ico mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.pf-label {\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-sep {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  margin: 20px 0 12px;\n  padding-top: 16px;\n  border-top: 1px solid #f1f2f4;\n}\n.pf-sep__hint {\n  font-size: 12px;\n  color: #6b7280;\n}\n.pf-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 22px;\n  padding: 0 8px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  color: #4b5563;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.pf-chip mat-icon {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n}\n.pf-chip--ok {\n  background: #ecfdf5;\n  color: #047857;\n}\n.pf-chip--warn {\n  background: #fffbeb;\n  color: #b45309;\n}\n.pf-alert {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.pf-alert mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-alert--error {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n.pf-inline-error {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 8px 0 0;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #b91c1c;\n}\n.pf-inline-error mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pf-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 10px 12px;\n  border-radius: 12px;\n  background: #f8fafc;\n  color: #475569;\n  font-size: 12.5px;\n  line-height: 1.5;\n}\n.pf-note mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n  margin-top: 1px;\n}\n.pf-note--warn {\n  background: #fffbeb;\n  color: #92400e;\n}\n.pf-note--warn mat-icon {\n  color: #d97706;\n}\n.pf-identity {\n  padding: 0;\n  overflow: hidden;\n}\n.pf-identity__top {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 18px 16px;\n  background: color-mix(in srgb, var(--accent) 6%, #fff);\n  border-bottom: 1px solid #eceef2;\n}\n@media (min-width: 769px) {\n  .pf-identity__top {\n    padding: 24px 22px;\n    gap: 20px;\n  }\n}\n.pf-logo {\n  position: relative;\n  flex-shrink: 0;\n}\n.pf-logo__img {\n  position: relative;\n  width: 76px;\n  height: 76px;\n  border-radius: 20px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  box-shadow: 0 4px 14px rgba(17, 24, 39, 0.06);\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  font-size: 38px;\n}\n@media (min-width: 769px) {\n  .pf-logo__img {\n    width: 88px;\n    height: 88px;\n    font-size: 44px;\n  }\n}\n.pf-logo__img img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.pf-logo__loading {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background: rgba(255, 255, 255, 0.75);\n  color: var(--accent);\n}\n.pf-logo__cam {\n  position: absolute;\n  right: -6px;\n  bottom: -6px;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 3px solid #fff;\n  background: var(--accent);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\n}\n.pf-logo__cam mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.pf-logo__cam:hover {\n  filter: brightness(0.94);\n}\n.pf-identity__info {\n  min-width: 0;\n  flex: 1;\n}\n.pf-identity__name {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 800;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n@media (min-width: 769px) {\n  .pf-identity__name {\n    font-size: 22px;\n  }\n}\n.pf-identity__desc {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #4b5563;\n  line-height: 1.45;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.pf-identity__meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 14px;\n  margin-top: 8px;\n}\n.pf-identity__meta span {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12.5px;\n  color: #6b7280;\n  min-width: 0;\n}\n.pf-identity__meta mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n  color: #9ca3af;\n}\n.pf-appearance {\n  display: grid;\n  gap: 20px;\n  padding: 18px 16px;\n}\n@media (min-width: 769px) {\n  .pf-appearance {\n    padding: 22px;\n  }\n}\n@media (min-width: 960px) {\n  .pf-appearance {\n    grid-template-columns: 1fr 1fr;\n    gap: 28px;\n  }\n}\n.pf-block {\n  min-width: 0;\n}\n.pf-block__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 12px;\n  min-height: 34px;\n}\n.pf-hex {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  font-weight: 700;\n  color: #4b5563;\n  background: #f3f4f6;\n  padding: 4px 8px;\n  border-radius: 8px;\n  text-transform: uppercase;\n}\n.pf-segment {\n  display: inline-flex;\n  padding: 3px;\n  border-radius: 10px;\n  background: #eef0f3;\n}\n.pf-segment button {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #6b7280;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.pf-segment button mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pf-segment button.active {\n  background: #fff;\n  color: #111827;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n}\n.pf-upload {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px;\n  border: 1.5px dashed #d1d5db;\n  border-radius: 14px;\n  background: #fafafa;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.pf-upload > mat-icon {\n  width: 40px;\n  height: 40px;\n  font-size: 22px;\n  display: grid;\n  place-items: center;\n  border-radius: 12px;\n  background: #fff;\n  color: var(--accent);\n  border: 1px solid #eceef2;\n}\n.pf-upload:hover:not(:disabled) {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 4%, #fff);\n}\n.pf-upload:disabled {\n  cursor: progress;\n}\n.pf-upload__text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.pf-upload__text strong {\n  font-size: 13.5px;\n  color: #111827;\n}\n.pf-upload__text small {\n  font-size: 12px;\n  color: #6b7280;\n}\n.pf-emojis {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));\n  gap: 6px;\n  max-height: 152px;\n  overflow-y: auto;\n  padding: 2px;\n}\n.pf-emoji {\n  aspect-ratio: 1;\n  border-radius: 10px;\n  border: 1px solid #eceef2;\n  background: #fff;\n  font-size: 21px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s ease,\n    background 0.15s ease,\n    transform 0.15s ease;\n}\n.pf-emoji:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.pf-emoji.selected {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 8%, #fff);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 25%, transparent);\n}\n.pf-swatches {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.pf-swatch {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 0;\n  background: var(--swatch);\n  color: #fff;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.pf-swatch mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-swatch:hover {\n  transform: scale(1.08);\n}\n.pf-swatch.selected {\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--swatch);\n}\n.pf-swatch--custom {\n  --swatch: #9ca3af;\n  background: #fff;\n  color: #4b5563;\n  box-shadow: inset 0 0 0 1.5px #d1d5db;\n}\n.pf-swatch--custom.selected {\n  color: var(--accent);\n  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--accent);\n}\n.pf-picker {\n  display: flex;\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 12px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n}\n.pf-picker__native {\n  width: 48px;\n  height: 44px;\n  padding: 3px;\n  border-radius: 12px;\n  border: 1px solid var(--input-border, #e5e7eb);\n  background: #fff;\n  cursor: pointer;\n}\n.pf-picker__field {\n  flex: 1;\n  min-width: 120px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.pf-picker__field span {\n  font-size: 11.5px;\n  font-weight: 700;\n  color: #6b7280;\n}\n.pf-picker__field input {\n  height: 44px;\n  padding: 0 12px;\n  border-radius: 12px;\n  border: 1px solid var(--input-border, #e5e7eb);\n  background: #fff;\n  font: inherit;\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 14px;\n  text-transform: uppercase;\n  transition: var(--input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n}\n.pf-picker__field input:hover {\n  border-color: var(--input-border-hover, #d1d5db);\n}\n.pf-picker__field input:focus {\n  outline: none;\n  border-color: var(--input-border-focus, var(--accent));\n  box-shadow: var(--input-focus-ring, 0 0 0 3px rgba(0, 128, 96, 0.15));\n}\n.pf-savebar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 0 16px 16px;\n  padding: 10px 12px;\n  border-radius: 14px;\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n}\n@media (min-width: 769px) {\n  .pf-savebar {\n    margin: 0 22px 22px;\n  }\n}\n.pf-savebar__text {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #92400e;\n}\n.pf-savebar__text mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #d97706;\n}\n.pf-savebar__actions {\n  display: flex;\n  gap: 8px;\n  margin-left: auto;\n}\n.pf-identity > .pf-alert {\n  margin: 0 16px 16px;\n}\n@media (min-width: 769px) {\n  .pf-identity > .pf-alert {\n    margin: 0 22px 22px;\n  }\n}\n.pf-grid {\n  display: grid;\n  gap: 16px;\n}\n@media (min-width: 769px) {\n  .pf-grid {\n    gap: 20px;\n  }\n}\n@media (min-width: 1024px) {\n  .pf-grid {\n    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);\n    align-items: start;\n  }\n}\n.pf-col {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  min-width: 0;\n}\n@media (min-width: 769px) {\n  .pf-col {\n    gap: 20px;\n  }\n}\n.pf-rows {\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-row {\n  display: grid;\n  gap: 2px;\n  padding: 12px 0;\n  border-top: 1px solid #f1f2f4;\n}\n.pf-row:first-child {\n  border-top: 0;\n  padding-top: 0;\n}\n@media (min-width: 560px) {\n  .pf-row {\n    grid-template-columns: 190px 1fr;\n    gap: 16px;\n    align-items: baseline;\n  }\n}\n.pf-row dt {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.pf-row dt mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n}\n.pf-row dd {\n  margin: 0;\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n  overflow-wrap: anywhere;\n}\n.pf-form {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.pf-form mat-form-field {\n  width: 100%;\n}\n.pf-form__actions {\n  display: flex;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 8px;\n}\n@media (max-width: 480px) {\n  .pf-form__actions .pf-btn {\n    flex: 1;\n  }\n}\n.pf-readonly {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 14px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n}\n.pf-readonly > mat-icon {\n  color: #9ca3af;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pf-readonly > div {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-readonly span {\n  font-size: 11.5px;\n  color: #6b7280;\n}\n.pf-readonly strong {\n  font-size: 14px;\n  color: #111827;\n}\n.pf-url {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 6px 6px 14px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n}\n.pf-url > mat-icon {\n  color: #9ca3af;\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-url__text {\n  flex: 1;\n  min-width: 0;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pf-share-quick {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-top: 10px;\n}\n.pf-channels {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.pf-channel {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 10px 10px 12px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  transition: border-color 0.15s ease;\n}\n.pf-channel:hover {\n  border-color: #dfe3e8;\n}\n.pf-channel__ico {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: color-mix(in srgb, var(--c) 12%, #fff);\n  color: var(--c);\n  flex-shrink: 0;\n}\n.pf-channel__ico mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pf-channel__text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-channel__text strong {\n  font-size: 13.5px;\n  color: #111827;\n}\n.pf-channel__text span {\n  font-size: 12px;\n  color: #6b7280;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pf-channel__actions {\n  display: flex;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.pf-action-row {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background 0.15s ease;\n}\n.pf-action-row:hover {\n  border-color: #dfe3e8;\n  background: #fafafa;\n}\n.pf-action-row__ico {\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: #f3f4f6;\n  color: #374151;\n  flex-shrink: 0;\n}\n.pf-action-row__ico mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-action-row__text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.pf-action-row__text strong {\n  font-size: 14px;\n  color: #111827;\n}\n.pf-action-row__text small {\n  font-size: 12px;\n  color: #6b7280;\n}\n.pf-action-row__chev {\n  color: #9ca3af;\n}\n.pf-email {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eceef2;\n  margin-bottom: 12px;\n}\n.pf-email__ico {\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  background: #fff;\n  border: 1px solid #eceef2;\n  color: #374151;\n  flex-shrink: 0;\n}\n.pf-email__ico mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-email__text {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 4px;\n}\n.pf-email__text strong {\n  font-size: 14px;\n  color: #111827;\n  overflow-wrap: anywhere;\n}\n.pf-kpis {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n@media (min-width: 769px) {\n  .pf-kpis {\n    grid-template-columns: repeat(4, 1fr);\n    gap: 12px;\n  }\n}\n.pf-kpi {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 14px;\n  border-radius: 14px;\n  border: 1px solid #eceef2;\n  background: #fff;\n  min-height: 82px;\n  box-sizing: border-box;\n}\n.pf-kpi__label {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: #6b7280;\n}\n.pf-kpi__label mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: var(--accent);\n}\n.pf-kpi__value {\n  font-family: var(--font-display);\n  font-size: 24px;\n  font-weight: 800;\n  color: #111827;\n  letter-spacing: -0.02em;\n  font-variant-numeric: tabular-nums;\n}\n@media (min-width: 769px) {\n  .pf-kpi__value {\n    font-size: 28px;\n  }\n}\n.pf-skel {\n  border: 0;\n  background:\n    linear-gradient(\n      90deg,\n      #f3f4f6 25%,\n      #e9ebee 37%,\n      #f3f4f6 63%);\n  background-size: 400% 100%;\n  animation: pf-shimmer 1.4s ease infinite;\n}\n@keyframes pf-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n.pf-charts {\n  display: grid;\n  gap: 12px;\n  margin-top: 12px;\n}\n@media (min-width: 900px) {\n  .pf-charts {\n    grid-template-columns: 1.4fr 1fr;\n  }\n}\n.pf-panel {\n  min-width: 0;\n  padding: 16px;\n  border-radius: 14px;\n  border: 1px solid #eceef2;\n}\n.pf-panel__title {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  font-weight: 800;\n  color: #111827;\n}\n.pf-bars {\n  display: flex;\n  align-items: flex-end;\n  gap: 6px;\n  height: 170px;\n}\n@media (min-width: 480px) {\n  .pf-bars {\n    gap: 10px;\n  }\n}\n.pf-bar {\n  flex: 1;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.pf-bar__count {\n  font-size: 11px;\n  font-weight: 700;\n  color: #6b7280;\n  font-variant-numeric: tabular-nums;\n}\n.pf-bar__track {\n  flex: 1;\n  width: 100%;\n  max-width: 36px;\n  display: flex;\n  align-items: flex-end;\n  border-radius: 8px;\n  background: #f3f4f6;\n  overflow: hidden;\n}\n.pf-bar__fill {\n  width: 100%;\n  min-height: 3px;\n  border-radius: 8px;\n  background: var(--accent);\n  transition: height 0.4s ease;\n}\n.pf-bar__label {\n  font-size: 11px;\n  font-weight: 600;\n  color: #6b7280;\n  text-transform: capitalize;\n  white-space: nowrap;\n}\n.pf-sources {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.pf-source__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.pf-source__name {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #374151;\n  text-transform: capitalize;\n}\n.pf-source__name mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.pf-source__count {\n  font-size: 13px;\n  font-weight: 800;\n  color: #111827;\n  font-variant-numeric: tabular-nums;\n}\n.pf-source__track {\n  height: 8px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  overflow: hidden;\n}\n.pf-source__bar {\n  height: 100%;\n  border-radius: 999px;\n  transition: width 0.4s ease;\n}\n.pf-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 8px;\n  padding: 22px 12px;\n  border: 1.5px dashed #e5e7eb;\n  border-radius: 12px;\n  font-size: 12.5px;\n  color: #6b7280;\n  line-height: 1.5;\n}\n.pf-empty mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n  color: #d1d5db;\n}\n.pf-otp-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: grid;\n  place-items: center;\n  padding: 16px;\n  background: rgba(17, 24, 39, 0.5);\n  -webkit-backdrop-filter: blur(3px);\n  backdrop-filter: blur(3px);\n  animation: pf-fade 0.15s ease;\n}\n.pf-otp {\n  position: relative;\n  width: 100%;\n  max-width: 420px;\n  box-sizing: border-box;\n  padding: 26px 20px 20px;\n  border-radius: 20px;\n  background: #fff;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.2);\n  text-align: center;\n  animation: pf-pop 0.2s ease;\n}\n@media (min-width: 480px) {\n  .pf-otp {\n    padding: 30px 26px 24px;\n  }\n}\n.pf-otp .pf-form {\n  text-align: left;\n}\n.pf-otp__close {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: 0;\n  background: #f3f4f6;\n  color: #4b5563;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n}\n.pf-otp__close mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.pf-otp__close:hover {\n  background: #e5e7eb;\n}\n.pf-otp__ico {\n  width: 56px;\n  height: 56px;\n  margin: 0 auto 12px;\n  border-radius: 16px;\n  display: grid;\n  place-items: center;\n  background: color-mix(in srgb, var(--accent) 10%, #fff);\n  color: var(--accent);\n}\n.pf-otp__ico mat-icon {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n.pf-otp__title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 800;\n  color: #111827;\n}\n.pf-otp__sub {\n  margin: 6px 0 18px;\n  font-size: 13px;\n  color: #6b7280;\n  line-height: 1.5;\n}\n.pf-otp__sub strong {\n  color: #111827;\n  overflow-wrap: anywhere;\n}\n.pf-otp__field input {\n  letter-spacing: 0.4em;\n  font-weight: 700;\n  font-size: 18px;\n}\n@keyframes pf-fade {\n  from {\n    opacity: 0;\n  }\n}\n@keyframes pf-pop {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.98);\n  }\n}\n/*# sourceMappingURL=profile.component.css.map */\n"] }]
  }], null, { logoFileRef: [{
    type: ViewChild,
    args: ["logoFileRef"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileComponent, { className: "ProfileComponent", filePath: "src/app/features/profile/profile.component.ts", lineNumber: 36 });
})();
export {
  ProfileComponent
};
//# debugId=66925543-5918-5aa1-bae2-ce795bafde21
//# sourceMappingURL=chunk-36RO3E46.js.map
