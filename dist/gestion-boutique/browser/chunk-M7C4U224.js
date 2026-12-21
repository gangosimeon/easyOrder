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
  shopShareUrl
} from "./chunk-UCWV5CPY.js";
import {
  takeUntilDestroyed
} from "./chunk-Z5BC34SG.js";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-NCXUN67O.js";
import {
  ConfirmDialogComponent
} from "./chunk-S7X547SJ.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule
} from "./chunk-4I7Z42KS.js";
import {
  MatFormField,
  MatFormFieldModule,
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
import "./chunk-LZKIVSNC.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  NgControlStatus,
  ReactiveFormsModule
} from "./chunk-7NHOTCMK.js";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-2P43YVJ5.js";
import {
  MatOption
} from "./chunk-HDTGSNSR.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import "./chunk-JSDHMHAJ.js";
import "./chunk-VD5ELKUQ.js";
import {
  _IdGenerator
} from "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import "./chunk-ZYXMN233.js";
import {
  CurrencyPipe,
  DatePipe
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  EventEmitter,
  InjectionToken,
  Input,
  NgModule,
  Output,
  ReplaySubject,
  Service,
  Subject,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  debounceTime,
  inject,
  numberAttribute,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefineService,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// node_modules/@angular/material/fesm2022/paginator.mjs
var MatPaginatorIntl = class _MatPaginatorIntl {
  changes = new Subject();
  itemsPerPageLabel = "Items per page:";
  nextPageLabel = "Next page";
  previousPageLabel = "Previous page";
  firstPageLabel = "First page";
  lastPageLabel = "Last page";
  getRangeLabel = (page, pageSize, length) => {
    if (length == 0 || pageSize == 0) {
      return `0 of ${length}`;
    }
    length = Math.max(length, 0);
    const startIndex = page * pageSize;
    const endIndex = startIndex < length ? Math.min(startIndex + pageSize, length) : startIndex + pageSize;
    return `${startIndex + 1} \u2013 ${endIndex} of ${length}`;
  };
  static \u0275fac = function MatPaginatorIntl_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginatorIntl)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _MatPaginatorIntl,
    factory: _MatPaginatorIntl.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginatorIntl, [{
    type: Service
  }], null, null);
})();
var DEFAULT_PAGE_SIZE = 50;
var MAT_PAGINATOR_DEFAULT_OPTIONS = new InjectionToken("MAT_PAGINATOR_DEFAULT_OPTIONS");
var MatPaginator = class _MatPaginator {
  _intl = inject(MatPaginatorIntl);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _formFieldAppearance;
  _pageSizeLabelId = inject(_IdGenerator).getId("mat-paginator-page-size-label-");
  _intlChanges;
  _isInitialized = false;
  _initializedStream = new ReplaySubject(1);
  color;
  get pageIndex() {
    return this._pageIndex;
  }
  set pageIndex(value) {
    this._pageIndex = Math.max(value || 0, 0);
    this._changeDetectorRef.markForCheck();
  }
  _pageIndex = 0;
  get length() {
    return this._length;
  }
  set length(value) {
    this._length = value || 0;
    this._changeDetectorRef.markForCheck();
  }
  _length = 0;
  get pageSize() {
    return this._pageSize;
  }
  set pageSize(value) {
    this._pageSize = Math.max(value || 0, 0);
    this._updateDisplayedPageSizeOptions();
  }
  _pageSize;
  get pageSizeOptions() {
    return this._pageSizeOptions;
  }
  set pageSizeOptions(value) {
    this._pageSizeOptions = (value || []).map((p) => numberAttribute(p, 0));
    this._updateDisplayedPageSizeOptions();
  }
  _pageSizeOptions = [];
  hidePageSize = false;
  showFirstLastButtons = false;
  selectConfig = {};
  disabled = false;
  page = new EventEmitter();
  _displayedPageSizeOptions;
  initialized = this._initializedStream;
  constructor() {
    const _intl = this._intl;
    const defaults = inject(MAT_PAGINATOR_DEFAULT_OPTIONS, {
      optional: true
    });
    this._intlChanges = _intl.changes.subscribe(() => this._changeDetectorRef.markForCheck());
    if (defaults) {
      const {
        pageSize,
        pageSizeOptions,
        hidePageSize,
        showFirstLastButtons
      } = defaults;
      if (pageSize != null) {
        this._pageSize = pageSize;
      }
      if (pageSizeOptions != null) {
        this._pageSizeOptions = pageSizeOptions;
      }
      if (hidePageSize != null) {
        this.hidePageSize = hidePageSize;
      }
      if (showFirstLastButtons != null) {
        this.showFirstLastButtons = showFirstLastButtons;
      }
    }
    this._formFieldAppearance = defaults?.formFieldAppearance || "outline";
  }
  ngOnInit() {
    this._isInitialized = true;
    this._updateDisplayedPageSizeOptions();
    this._initializedStream.next();
  }
  ngOnDestroy() {
    this._initializedStream.complete();
    this._intlChanges.unsubscribe();
  }
  nextPage() {
    if (this.hasNextPage()) {
      this._navigate(this.pageIndex + 1);
    }
  }
  previousPage() {
    if (this.hasPreviousPage()) {
      this._navigate(this.pageIndex - 1);
    }
  }
  firstPage() {
    if (this.hasPreviousPage()) {
      this._navigate(0);
    }
  }
  lastPage() {
    if (this.hasNextPage()) {
      this._navigate(this.getNumberOfPages() - 1);
    }
  }
  hasPreviousPage() {
    return this.pageIndex >= 1 && this.pageSize != 0;
  }
  hasNextPage() {
    const maxPageIndex = this.getNumberOfPages() - 1;
    return this.pageIndex < maxPageIndex && this.pageSize != 0;
  }
  getNumberOfPages() {
    if (!this.pageSize) {
      return 0;
    }
    return Math.ceil(this.length / this.pageSize);
  }
  _changePageSize(pageSize) {
    const startIndex = this.pageIndex * this.pageSize;
    const previousPageIndex = this.pageIndex;
    this.pageIndex = Math.floor(startIndex / pageSize) || 0;
    this.pageSize = pageSize;
    this._emitPageEvent(previousPageIndex);
  }
  _nextButtonsDisabled() {
    return this.disabled || !this.hasNextPage();
  }
  _previousButtonsDisabled() {
    return this.disabled || !this.hasPreviousPage();
  }
  _updateDisplayedPageSizeOptions() {
    if (!this._isInitialized) {
      return;
    }
    if (!this.pageSize) {
      this._pageSize = this.pageSizeOptions.length != 0 ? this.pageSizeOptions[0] : DEFAULT_PAGE_SIZE;
    }
    this._displayedPageSizeOptions = this.pageSizeOptions.slice();
    if (this._displayedPageSizeOptions.indexOf(this.pageSize) === -1) {
      this._displayedPageSizeOptions.push(this.pageSize);
    }
    this._displayedPageSizeOptions.sort((a, b) => a - b);
    this._changeDetectorRef.markForCheck();
  }
  _emitPageEvent(previousPageIndex) {
    this.page.emit({
      previousPageIndex,
      pageIndex: this.pageIndex,
      pageSize: this.pageSize,
      length: this.length
    });
  }
  _navigate(index) {
    const previousIndex = this.pageIndex;
    if (index !== previousIndex) {
      this.pageIndex = index;
      this._emitPageEvent(previousIndex);
    }
  }
  _buttonClicked(targetIndex, isDisabled) {
    if (!isDisabled) {
      this._navigate(targetIndex);
    }
  }
  static \u0275fac = function MatPaginator_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginator)();
  };
  static \u0275cmp = /* @__PURE__ */ (function() {
    function MatPaginator_Conditional_2_Conditional_3_For_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "mat-option", 17);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const pageSizeOption_r3 = ctx.$implicit;
        \u0275\u0275property("value", pageSizeOption_r3);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", pageSizeOption_r3, " ");
      }
    }
    function MatPaginator_Conditional_2_Conditional_3_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "mat-form-field", 14)(1, "mat-select", 16, 0);
        \u0275\u0275listener("selectionChange", function MatPaginator_Conditional_2_Conditional_3_Template_mat_select_selectionChange_1_listener($event) {
          \u0275\u0275restoreView(_r1);
          const ctx_r1 = \u0275\u0275nextContext(2);
          return \u0275\u0275resetView(ctx_r1._changePageSize($event.value));
        });
        \u0275\u0275repeaterCreate(3, MatPaginator_Conditional_2_Conditional_3_For_4_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 18);
        \u0275\u0275listener("click", function MatPaginator_Conditional_2_Conditional_3_Template_div_click_5_listener() {
          \u0275\u0275restoreView(_r1);
          const selectRef_r4 = \u0275\u0275reference(2);
          return \u0275\u0275resetView(selectRef_r4.open());
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(2);
        \u0275\u0275property("appearance", ctx_r1._formFieldAppearance)("color", ctx_r1.color);
        \u0275\u0275advance();
        \u0275\u0275property("value", ctx_r1.pageSize)("disabled", ctx_r1.disabled);
        \u0275\u0275ariaProperty("aria-labelledby", ctx_r1._pageSizeLabelId);
        \u0275\u0275property("panelClass", ctx_r1.selectConfig.panelClass || "")("disableOptionCentering", ctx_r1.selectConfig.disableOptionCentering);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx_r1._displayedPageSizeOptions);
      }
    }
    function MatPaginator_Conditional_2_Conditional_4_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 15);
        \u0275\u0275text(1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext(2);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx_r1.pageSize);
      }
    }
    function MatPaginator_Conditional_2_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 13);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, MatPaginator_Conditional_2_Conditional_3_Template, 6, 7, "mat-form-field", 14);
        \u0275\u0275conditionalCreate(4, MatPaginator_Conditional_2_Conditional_4_Template, 2, 1, "div", 15);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275advance();
        \u0275\u0275attribute("id", ctx_r1._pageSizeLabelId);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx_r1._intl.itemsPerPageLabel, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1._displayedPageSizeOptions.length > 1 ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx_r1._displayedPageSizeOptions.length <= 1 ? 4 : -1);
      }
    }
    function MatPaginator_Conditional_6_Template(rf, ctx) {
      if (rf & 1) {
        const _r5 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 19);
        \u0275\u0275listener("click", function MatPaginator_Conditional_6_Template_button_click_0_listener() {
          \u0275\u0275restoreView(_r5);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1._buttonClicked(0, ctx_r1._previousButtonsDisabled()));
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(1, "svg", 8);
        \u0275\u0275element(2, "path", 20);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275property("matTooltip", ctx_r1._intl.firstPageLabel)("matTooltipDisabled", ctx_r1._previousButtonsDisabled())("disabled", ctx_r1._previousButtonsDisabled())("tabindex", ctx_r1._previousButtonsDisabled() ? -1 : null);
        \u0275\u0275attribute("aria-label", ctx_r1._intl.firstPageLabel);
      }
    }
    function MatPaginator_Conditional_13_Template(rf, ctx) {
      if (rf & 1) {
        const _r6 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "button", 21);
        \u0275\u0275listener("click", function MatPaginator_Conditional_13_Template_button_click_0_listener() {
          \u0275\u0275restoreView(_r6);
          const ctx_r1 = \u0275\u0275nextContext();
          return \u0275\u0275resetView(ctx_r1._buttonClicked(ctx_r1.getNumberOfPages() - 1, ctx_r1._nextButtonsDisabled()));
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(1, "svg", 8);
        \u0275\u0275element(2, "path", 22);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const ctx_r1 = \u0275\u0275nextContext();
        \u0275\u0275property("matTooltip", ctx_r1._intl.lastPageLabel)("matTooltipDisabled", ctx_r1._nextButtonsDisabled())("disabled", ctx_r1._nextButtonsDisabled())("tabindex", ctx_r1._nextButtonsDisabled() ? -1 : null);
        \u0275\u0275attribute("aria-label", ctx_r1._intl.lastPageLabel);
      }
    }
    return /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _MatPaginator,
      selectors: [["mat-paginator"]],
      hostAttrs: ["role", "group", 1, "mat-mdc-paginator"],
      inputs: {
        color: "color",
        pageIndex: [2, "pageIndex", "pageIndex", numberAttribute],
        length: [2, "length", "length", numberAttribute],
        pageSize: [2, "pageSize", "pageSize", numberAttribute],
        pageSizeOptions: "pageSizeOptions",
        hidePageSize: [2, "hidePageSize", "hidePageSize", booleanAttribute],
        showFirstLastButtons: [2, "showFirstLastButtons", "showFirstLastButtons", booleanAttribute],
        selectConfig: "selectConfig",
        disabled: [2, "disabled", "disabled", booleanAttribute]
      },
      outputs: {
        page: "page"
      },
      exportAs: ["matPaginator"],
      decls: 14,
      vars: 14,
      consts: [["selectRef", ""], [1, "mat-mdc-paginator-outer-container"], [1, "mat-mdc-paginator-container"], [1, "mat-mdc-paginator-page-size"], [1, "mat-mdc-paginator-range-actions"], ["aria-atomic", "true", "aria-live", "polite", "role", "status", 1, "mat-mdc-paginator-range-label"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-first", 3, "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-previous", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["viewBox", "0 0 24 24", "focusable", "false", "aria-hidden", "true", 1, "mat-mdc-paginator-icon"], ["d", "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-next", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["d", "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-last", 3, "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["aria-hidden", "true", 1, "mat-mdc-paginator-page-size-label"], [1, "mat-mdc-paginator-page-size-select", 3, "appearance", "color"], [1, "mat-mdc-paginator-page-size-value"], ["hideSingleSelectionIndicator", "", 3, "selectionChange", "value", "disabled", "aria-labelledby", "panelClass", "disableOptionCentering"], [3, "value"], [1, "mat-mdc-paginator-touch-target", 3, "click"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-first", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["d", "M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-last", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["d", "M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"]],
      template: function MatPaginator_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
          \u0275\u0275conditionalCreate(2, MatPaginator_Conditional_2_Template, 5, 4, "div", 3);
          \u0275\u0275elementStart(3, "div", 4)(4, "div", 5);
          \u0275\u0275text(5);
          \u0275\u0275elementEnd();
          \u0275\u0275conditionalCreate(6, MatPaginator_Conditional_6_Template, 3, 5, "button", 6);
          \u0275\u0275elementStart(7, "button", 7);
          \u0275\u0275listener("click", function MatPaginator_Template_button_click_7_listener() {
            return ctx._buttonClicked(ctx.pageIndex - 1, ctx._previousButtonsDisabled());
          });
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(8, "svg", 8);
          \u0275\u0275element(9, "path", 9);
          \u0275\u0275elementEnd()();
          \u0275\u0275namespaceHTML();
          \u0275\u0275elementStart(10, "button", 10);
          \u0275\u0275listener("click", function MatPaginator_Template_button_click_10_listener() {
            return ctx._buttonClicked(ctx.pageIndex + 1, ctx._nextButtonsDisabled());
          });
          \u0275\u0275namespaceSVG();
          \u0275\u0275elementStart(11, "svg", 8);
          \u0275\u0275element(12, "path", 11);
          \u0275\u0275elementEnd()();
          \u0275\u0275conditionalCreate(13, MatPaginator_Conditional_13_Template, 3, 5, "button", 12);
          \u0275\u0275elementEnd()()();
        }
        if (rf & 2) {
          \u0275\u0275advance(2);
          \u0275\u0275conditional(!ctx.hidePageSize ? 2 : -1);
          \u0275\u0275advance(3);
          \u0275\u0275textInterpolate1(" ", ctx._intl.getRangeLabel(ctx.pageIndex, ctx.pageSize, ctx.length), " ");
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.showFirstLastButtons ? 6 : -1);
          \u0275\u0275advance();
          \u0275\u0275property("matTooltip", ctx._intl.previousPageLabel)("matTooltipDisabled", ctx._previousButtonsDisabled())("disabled", ctx._previousButtonsDisabled())("tabindex", ctx._previousButtonsDisabled() ? -1 : null);
          \u0275\u0275attribute("aria-label", ctx._intl.previousPageLabel);
          \u0275\u0275advance(3);
          \u0275\u0275property("matTooltip", ctx._intl.nextPageLabel)("matTooltipDisabled", ctx._nextButtonsDisabled())("disabled", ctx._nextButtonsDisabled())("tabindex", ctx._nextButtonsDisabled() ? -1 : null);
          \u0275\u0275attribute("aria-label", ctx._intl.nextPageLabel);
          \u0275\u0275advance(3);
          \u0275\u0275conditional(ctx.showFirstLastButtons ? 13 : -1);
        }
      },
      dependencies: [MatFormField, MatSelect, MatOption, MatIconButton, MatTooltip],
      styles: [".mat-mdc-paginator {\n  display: block;\n  -moz-osx-font-smoothing: grayscale;\n  -webkit-font-smoothing: antialiased;\n  color: var(--%NS%mat-paginator-container-text-color, var(--%NS%mat-sys-on-surface));\n  background-color: var(--%NS%mat-paginator-container-background-color, var(--%NS%mat-sys-surface));\n  font-family: var(--%NS%mat-paginator-container-text-font, var(--%NS%mat-sys-body-small-font));\n  line-height: var(--%NS%mat-paginator-container-text-line-height, var(--%NS%mat-sys-body-small-line-height));\n  font-size: var(--%NS%mat-paginator-container-text-size, var(--%NS%mat-sys-body-small-size));\n  font-weight: var(--%NS%mat-paginator-container-text-weight, var(--%NS%mat-sys-body-small-weight));\n  letter-spacing: var(--%NS%mat-paginator-container-text-tracking, var(--%NS%mat-sys-body-small-tracking));\n  --%NS%mat-form-field-container-height: var(--%NS%mat-paginator-form-field-container-height, 40px);\n  --%NS%mat-form-field-container-vertical-padding: var(--%NS%mat-paginator-form-field-container-vertical-padding, 8px);\n}\n.mat-mdc-paginator .mat-mdc-select-value {\n  font-size: var(--%NS%mat-paginator-select-trigger-text-size, var(--%NS%mat-sys-body-small-size));\n}\n.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper {\n  display: none;\n}\n.mat-mdc-paginator .mat-mdc-select {\n  line-height: 1.5;\n}\n\n.mat-mdc-paginator-outer-container {\n  display: flex;\n}\n\n.mat-mdc-paginator-container {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 0 8px;\n  flex-wrap: wrap;\n  width: 100%;\n  min-height: var(--%NS%mat-paginator-container-size, 56px);\n}\n\n.mat-mdc-paginator-page-size {\n  display: flex;\n  align-items: baseline;\n  margin-right: 8px;\n}\n[dir=rtl] .mat-mdc-paginator-page-size {\n  margin-right: 0;\n  margin-left: 8px;\n}\n\n.mat-mdc-paginator-page-size-label {\n  margin: 0 4px;\n}\n\n.mat-mdc-paginator-page-size-select {\n  margin: 0 4px;\n  width: var(--%NS%mat-paginator-page-size-select-width, 84px);\n}\n\n.mat-mdc-paginator-range-label {\n  margin: 0 32px 0 24px;\n}\n\n.mat-mdc-paginator-range-actions {\n  display: flex;\n  align-items: center;\n}\n\n.mat-mdc-paginator-icon {\n  display: inline-block;\n  width: 28px;\n  fill: var(--%NS%mat-paginator-enabled-icon-color, var(--%NS%mat-sys-on-surface-variant));\n}\n.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon {\n  fill: var(--%NS%mat-paginator-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));\n}\n[dir=rtl] .mat-mdc-paginator-icon {\n  transform: rotate(180deg);\n}\n\n@media (forced-colors: active) {\n  .mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,\n  .mat-mdc-paginator-icon {\n    fill: currentColor;\n  }\n  .mat-mdc-paginator-range-actions .mat-mdc-icon-button {\n    outline: solid 1px;\n  }\n  .mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled] {\n    color: GrayText;\n  }\n}\n.mat-mdc-paginator-touch-target {\n  display: var(--%NS%mat-paginator-touch-target-display, block);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: var(--%NS%mat-paginator-page-size-select-width, 84px);\n  height: var(--%NS%mat-paginator-page-size-select-touch-target-height, 48px);\n  background-color: transparent;\n  transform: translate(-50%, -50%);\n  cursor: pointer;\n}\n"],
      encapsulation: 2
    });
  })();
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginator, [{
    type: Component,
    args: [{
      selector: "mat-paginator",
      exportAs: "matPaginator",
      host: {
        "class": "mat-mdc-paginator",
        "role": "group"
      },
      encapsulation: ViewEncapsulation.None,
      imports: [MatFormField, MatSelect, MatOption, MatIconButton, MatTooltip],
      template: '<div class="mat-mdc-paginator-outer-container">\n  <div class="mat-mdc-paginator-container">\n    @if (!hidePageSize) {\n      <div class="mat-mdc-paginator-page-size">\n        <div class="mat-mdc-paginator-page-size-label" [attr.id]="_pageSizeLabelId" aria-hidden="true">\n          {{_intl.itemsPerPageLabel}}\n        </div>\n\n        @if (_displayedPageSizeOptions.length > 1) {\n          <mat-form-field\n            [appearance]="_formFieldAppearance!"\n            [color]="color"\n            class="mat-mdc-paginator-page-size-select">\n            <mat-select\n              #selectRef\n              [value]="pageSize"\n              [disabled]="disabled"\n              [aria-labelledby]="_pageSizeLabelId"\n              [panelClass]="selectConfig.panelClass || \'\'"\n              [disableOptionCentering]="selectConfig.disableOptionCentering"\n              (selectionChange)="_changePageSize($event.value)"\n              hideSingleSelectionIndicator>\n              @for (pageSizeOption of _displayedPageSizeOptions; track pageSizeOption) {\n                <mat-option [value]="pageSizeOption">\n                  {{pageSizeOption}}\n                </mat-option>\n              }\n            </mat-select>\n          <div class="mat-mdc-paginator-touch-target" (click)="selectRef.open()"></div>\n          </mat-form-field>\n        }\n\n        @if (_displayedPageSizeOptions.length <= 1) {\n          <div class="mat-mdc-paginator-page-size-value">{{pageSize}}</div>\n        }\n      </div>\n    }\n\n    <div class="mat-mdc-paginator-range-actions">\n      <div class="mat-mdc-paginator-range-label" aria-atomic="true" aria-live="polite" role="status">\n        {{_intl.getRangeLabel(pageIndex, pageSize, length)}}\n      </div>\n\n      <!--\n      The buttons use `disabledInteractive` so that they can retain focus if they become disabled,\n      otherwise focus is moved to the document body. However, users should not be able to navigate\n      into these buttons, so `tabindex` is set to -1 when disabled.\n      -->\n\n      @if (showFirstLastButtons) {\n        <button matIconButton type="button"\n                class="mat-mdc-paginator-navigation-first"\n                (click)="_buttonClicked(0, _previousButtonsDisabled())"\n                [attr.aria-label]="_intl.firstPageLabel"\n                [matTooltip]="_intl.firstPageLabel"\n                [matTooltipDisabled]="_previousButtonsDisabled()"\n                matTooltipPosition="above"\n                [disabled]="_previousButtonsDisabled()"\n                [tabindex]="_previousButtonsDisabled() ? -1 : null"\n                disabledInteractive>\n          <svg class="mat-mdc-paginator-icon"\n              viewBox="0 0 24 24"\n              focusable="false"\n              aria-hidden="true">\n            <path d="M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"/>\n          </svg>\n        </button>\n      }\n      <button matIconButton type="button"\n              class="mat-mdc-paginator-navigation-previous"\n              (click)="_buttonClicked(pageIndex - 1, _previousButtonsDisabled())"\n              [attr.aria-label]="_intl.previousPageLabel"\n              [matTooltip]="_intl.previousPageLabel"\n              [matTooltipDisabled]="_previousButtonsDisabled()"\n              matTooltipPosition="above"\n              [disabled]="_previousButtonsDisabled()"\n              [tabindex]="_previousButtonsDisabled() ? -1 : null"\n              disabledInteractive>\n        <svg class="mat-mdc-paginator-icon"\n             viewBox="0 0 24 24"\n             focusable="false"\n             aria-hidden="true">\n          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>\n        </svg>\n      </button>\n      <button matIconButton type="button"\n              class="mat-mdc-paginator-navigation-next"\n              (click)="_buttonClicked(pageIndex + 1, _nextButtonsDisabled())"\n              [attr.aria-label]="_intl.nextPageLabel"\n              [matTooltip]="_intl.nextPageLabel"\n              [matTooltipDisabled]="_nextButtonsDisabled()"\n              matTooltipPosition="above"\n              [disabled]="_nextButtonsDisabled()"\n              [tabindex]="_nextButtonsDisabled() ? -1 : null"\n              disabledInteractive>\n        <svg class="mat-mdc-paginator-icon"\n             viewBox="0 0 24 24"\n             focusable="false"\n             aria-hidden="true">\n          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>\n        </svg>\n      </button>\n      @if (showFirstLastButtons) {\n        <button matIconButton type="button"\n                class="mat-mdc-paginator-navigation-last"\n                (click)="_buttonClicked(getNumberOfPages() - 1, _nextButtonsDisabled())"\n                [attr.aria-label]="_intl.lastPageLabel"\n                [matTooltip]="_intl.lastPageLabel"\n                [matTooltipDisabled]="_nextButtonsDisabled()"\n                matTooltipPosition="above"\n                [disabled]="_nextButtonsDisabled()"\n                [tabindex]="_nextButtonsDisabled() ? -1 : null"\n                disabledInteractive>\n          <svg class="mat-mdc-paginator-icon"\n              viewBox="0 0 24 24"\n              focusable="false"\n              aria-hidden="true">\n            <path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"/>\n          </svg>\n        </button>\n      }\n    </div>\n  </div>\n</div>\n',
      styles: [".mat-mdc-paginator {\n  display: block;\n  -moz-osx-font-smoothing: grayscale;\n  -webkit-font-smoothing: antialiased;\n  color: var(--mat-paginator-container-text-color, var(--mat-sys-on-surface));\n  background-color: var(--mat-paginator-container-background-color, var(--mat-sys-surface));\n  font-family: var(--mat-paginator-container-text-font, var(--mat-sys-body-small-font));\n  line-height: var(--mat-paginator-container-text-line-height, var(--mat-sys-body-small-line-height));\n  font-size: var(--mat-paginator-container-text-size, var(--mat-sys-body-small-size));\n  font-weight: var(--mat-paginator-container-text-weight, var(--mat-sys-body-small-weight));\n  letter-spacing: var(--mat-paginator-container-text-tracking, var(--mat-sys-body-small-tracking));\n  --mat-form-field-container-height: var(--mat-paginator-form-field-container-height, 40px);\n  --mat-form-field-container-vertical-padding: var(--mat-paginator-form-field-container-vertical-padding, 8px);\n}\n.mat-mdc-paginator .mat-mdc-select-value {\n  font-size: var(--mat-paginator-select-trigger-text-size, var(--mat-sys-body-small-size));\n}\n.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper {\n  display: none;\n}\n.mat-mdc-paginator .mat-mdc-select {\n  line-height: 1.5;\n}\n\n.mat-mdc-paginator-outer-container {\n  display: flex;\n}\n\n.mat-mdc-paginator-container {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding: 0 8px;\n  flex-wrap: wrap;\n  width: 100%;\n  min-height: var(--mat-paginator-container-size, 56px);\n}\n\n.mat-mdc-paginator-page-size {\n  display: flex;\n  align-items: baseline;\n  margin-right: 8px;\n}\n[dir=rtl] .mat-mdc-paginator-page-size {\n  margin-right: 0;\n  margin-left: 8px;\n}\n\n.mat-mdc-paginator-page-size-label {\n  margin: 0 4px;\n}\n\n.mat-mdc-paginator-page-size-select {\n  margin: 0 4px;\n  width: var(--mat-paginator-page-size-select-width, 84px);\n}\n\n.mat-mdc-paginator-range-label {\n  margin: 0 32px 0 24px;\n}\n\n.mat-mdc-paginator-range-actions {\n  display: flex;\n  align-items: center;\n}\n\n.mat-mdc-paginator-icon {\n  display: inline-block;\n  width: 28px;\n  fill: var(--mat-paginator-enabled-icon-color, var(--mat-sys-on-surface-variant));\n}\n.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon {\n  fill: var(--mat-paginator-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));\n}\n[dir=rtl] .mat-mdc-paginator-icon {\n  transform: rotate(180deg);\n}\n\n@media (forced-colors: active) {\n  .mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,\n  .mat-mdc-paginator-icon {\n    fill: currentColor;\n  }\n  .mat-mdc-paginator-range-actions .mat-mdc-icon-button {\n    outline: solid 1px;\n  }\n  .mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled] {\n    color: GrayText;\n  }\n}\n.mat-mdc-paginator-touch-target {\n  display: var(--mat-paginator-touch-target-display, block);\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: var(--mat-paginator-page-size-select-width, 84px);\n  height: var(--mat-paginator-page-size-select-touch-target-height, 48px);\n  background-color: transparent;\n  transform: translate(-50%, -50%);\n  cursor: pointer;\n}\n"]
    }]
  }], () => [], {
    color: [{
      type: Input
    }],
    pageIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    length: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    pageSize: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    pageSizeOptions: [{
      type: Input
    }],
    hidePageSize: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    showFirstLastButtons: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    selectConfig: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    page: [{
      type: Output
    }]
  });
})();
var MatPaginatorModule = class _MatPaginatorModule {
  static \u0275fac = function MatPaginatorModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginatorModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatPaginatorModule,
    imports: [MatButtonModule, MatSelectModule, MatTooltipModule, MatPaginator],
    exports: [MatPaginator]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatButtonModule, MatSelectModule, MatTooltipModule, MatPaginator]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginatorModule, [{
    type: NgModule,
    args: [{
      imports: [MatButtonModule, MatSelectModule, MatTooltipModule, MatPaginator],
      exports: [MatPaginator]
    }]
  }], null, null);
})();

// src/app/features/admin/shops/admin-shop-detail.dialog.ts
var _c0 = () => [0, 1, 2];
var _forTrack0 = ($index, $item) => $item.id;
function AdminShopDetailDialogComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.data.logo)("alt", ctx_r0.data.name);
  }
}
function AdminShopDetailDialogComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.data.logo || "\u{1F3EA}");
  }
}
function AdminShopDetailDialogComponent_Conditional_17_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 20)(2, "div", 21);
    \u0275\u0275elementEnd();
  }
}
function AdminShopDetailDialogComponent_Conditional_17_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "div", 22);
    \u0275\u0275elementStart(2, "div", 23);
    \u0275\u0275element(3, "div", 24)(4, "div", 25);
    \u0275\u0275elementEnd()();
  }
}
function AdminShopDetailDialogComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 17);
    \u0275\u0275repeaterCreate(2, AdminShopDetailDialogComponent_Conditional_17_For_3_Template, 3, 0, "div", 18, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, AdminShopDetailDialogComponent_Conditional_17_For_5_Template, 5, 0, "div", 19, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(1, _c0));
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "mat-icon");
    \u0275\u0275text(3, "location_on");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div")(5, "span", 34);
    \u0275\u0275text(6, "Adresse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 35);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.data.address);
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "mat-icon");
    \u0275\u0275text(3, "description");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div")(5, "span", 34);
    \u0275\u0275text(6, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 35);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r0.data.description);
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Conditional_73_For_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 53);
  }
  if (rf & 2) {
    const p_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", p_r3.image)("alt", p_r3.name);
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Conditional_73_For_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u{1F4E6}");
    \u0275\u0275elementEnd();
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Conditional_73_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "div", 52);
    \u0275\u0275conditionalCreate(2, AdminShopDetailDialogComponent_Conditional_18_Conditional_73_For_7_Conditional_2_Template, 1, 2, "img", 53)(3, AdminShopDetailDialogComponent_Conditional_18_Conditional_73_For_7_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 54)(5, "span", 55);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 56);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(10, "span", 57);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isUrl(p_r3.image) ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(p_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(9, 8, p_r3.price, "XOF", "symbol", "1.0-0"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("in-stock", p_r3.inStock)("out-stock", !p_r3.inStock);
    \u0275\u0275property("matTooltip", p_r3.inStock ? "En stock" : "Rupture de stock");
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "h4", 49)(2, "mat-icon");
    \u0275\u0275text(3, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Produits r\xE9cents ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 50);
    \u0275\u0275repeaterCreate(6, AdminShopDetailDialogComponent_Conditional_18_Conditional_73_For_7_Template, 11, 13, "div", 51, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r0.detail().recentProducts);
  }
}
function AdminShopDetailDialogComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "span", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5, "Produits");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "div", 30);
    \u0275\u0275elementStart(7, "div", 27)(8, "span", 28);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 29);
    \u0275\u0275text(11, "Cat\xE9gories");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(12, "div", 30);
    \u0275\u0275elementStart(13, "div", 27)(14, "span", 28);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 29);
    \u0275\u0275text(17, "Commandes");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 31)(19, "div", 32)(20, "div", 33)(21, "mat-icon");
    \u0275\u0275text(22, "phone");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div")(24, "span", 34);
    \u0275\u0275text(25, "T\xE9l\xE9phone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "span", 35);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(28, AdminShopDetailDialogComponent_Conditional_18_Conditional_28_Template, 9, 1, "div", 32);
    \u0275\u0275conditionalCreate(29, AdminShopDetailDialogComponent_Conditional_18_Conditional_29_Template, 9, 1, "div", 32);
    \u0275\u0275elementStart(30, "div", 32)(31, "div", 33)(32, "mat-icon");
    \u0275\u0275text(33, "event");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div")(35, "span", 34);
    \u0275\u0275text(36, "Inscrit le");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "span", 35);
    \u0275\u0275text(38);
    \u0275\u0275pipe(39, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 32)(41, "div", 33)(42, "mat-icon");
    \u0275\u0275text(43, "palette");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 36)(45, "div")(46, "span", 34);
    \u0275\u0275text(47, "Couleur");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 35);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(50, "span", 37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "div", 38)(52, "div", 39)(53, "div", 40)(54, "mat-icon");
    \u0275\u0275text(55, "sync_alt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div")(57, "span", 41);
    \u0275\u0275text(58, "Liaison GestStock");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "span", 42);
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "button", 43);
    \u0275\u0275listener("click", function AdminShopDetailDialogComponent_Conditional_18_Template_button_click_61_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleGeststock());
    });
    \u0275\u0275elementStart(62, "mat-icon");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275text(64);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 44)(66, "mat-icon", 45);
    \u0275\u0275text(67, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "span", 46);
    \u0275\u0275text(69);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "button", 47);
    \u0275\u0275listener("click", function AdminShopDetailDialogComponent_Conditional_18_Template_button_click_70_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.copyUrl());
    });
    \u0275\u0275elementStart(71, "mat-icon");
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(73, AdminShopDetailDialogComponent_Conditional_18_Conditional_73_Template, 8, 0, "div", 48);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.detail()?.productCount ?? ctx_r0.data.productCount);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.detail()?.categoryCount ?? "\u2014");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.detail()?.orderCount ?? "\u2014");
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(ctx_r0.data.phone);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.data.address ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.data.description ? 29 : -1);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(39, 23, ctx_r0.data.createdAt, "dd MMMM yyyy"));
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.data.coverColor);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r0.data.coverColor);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r0.geststockEnabled() ? "Acc\xE8s autoris\xE9" : "Acc\xE8s refus\xE9");
    \u0275\u0275advance();
    \u0275\u0275classProp("geststock-on", ctx_r0.geststockEnabled())("geststock-off", !ctx_r0.geststockEnabled());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.geststockEnabled() ? "link" : "link_off");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.geststockEnabled() ? "R\xE9voquer" : "Autoriser", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.shopUrl);
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r0.copied() ? "Copi\xE9 !" : "Copier le lien");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r0.copied() ? "#10b981" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.copied() ? "check_circle" : "content_copy", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.detail()?.recentProducts?.length ? 73 : -1);
  }
}
var AdminShopDetailDialogComponent = class _AdminShopDetailDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.adminService = inject(AdminService);
    this.destroyRef = inject(DestroyRef);
    this.copied = signal(
      false,
      ...ngDevMode ? [{ debugName: "copied" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.detailLoading = signal(
      true,
      ...ngDevMode ? [{ debugName: "detailLoading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.detail = signal(
      null,
      ...ngDevMode ? [{ debugName: "detail" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.geststockEnabled = signal(
      false,
      ...ngDevMode ? [{ debugName: "geststockEnabled" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.shopUrl = shopShareUrl(this.data.slug);
  }
  ngOnInit() {
    this.adminService.getShopById(this.data.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (d) => {
        this.detail.set(d);
        this.detailLoading.set(false);
        this.geststockEnabled.set(d.geststockEnabled ?? false);
      },
      error: () => this.detailLoading.set(false)
    });
  }
  toggleGeststock() {
    const next = !this.geststockEnabled();
    this.adminService.toggleGeststockAccess(this.data.id, next).subscribe({
      next: () => this.geststockEnabled.set(next),
      error: () => {
      }
    });
  }
  isUrl(v) {
    return !!v && (v.startsWith("http") || v.startsWith("data:"));
  }
  openShop() {
    window.open(`/shop/${this.data.slug}`, "_blank");
  }
  openWhatsApp() {
    const phone = (this.data.fullPhone ?? this.data.phone).replace(/\D/g, "");
    const msg = encodeURIComponent(`Bonjour ${this.data.name}, nous vous contactons depuis la plateforme.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  }
  copyUrl() {
    navigator.clipboard.writeText(this.shopUrl).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2e3);
    });
  }
  static {
    this.\u0275fac = function AdminShopDetailDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminShopDetailDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminShopDetailDialogComponent, selectors: [["app-admin-shop-detail-dialog"]], decls: 30, vars: 17, consts: [[1, "dlg-header"], [1, "dlg-identity"], [1, "dlg-logo"], [1, "dlg-logo-img", 3, "src", "alt"], [1, "dlg-logo-emoji"], [1, "dlg-identity-text"], [1, "dlg-name-row"], [1, "dlg-name"], [1, "dlg-status-pill"], [1, "dlg-slug"], ["mat-icon-button", "", "aria-label", "Fermer", 1, "dlg-close", 3, "mat-dialog-close"], [1, "dlg-content"], [1, "dlg-skel"], ["align", "end", 1, "dlg-actions"], ["mat-button", "", 3, "mat-dialog-close"], ["mat-stroked-button", "", 1, "wa-btn", 3, "click"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "skel-stats"], [1, "skel-stat-box"], [1, "skel-info-row"], [1, "skel-b", "skel-num"], [1, "skel-b", "skel-lbl"], [1, "skel-b", "skel-ico"], [1, "skel-info-text"], [1, "skel-b", "skel-xs"], [1, "skel-b", "skel-md"], [1, "dlg-stats-row"], [1, "dlg-stat"], [1, "dlg-stat-val"], [1, "dlg-stat-lbl"], [1, "dlg-divider"], [1, "info-list"], [1, "info-row"], [1, "info-ico-wrap"], [1, "info-lbl"], [1, "info-val"], [1, "info-color-row"], [1, "color-swatch"], [1, "geststock-row"], [1, "geststock-info"], [1, "geststock-ico-wrap"], [1, "geststock-lbl"], [1, "geststock-sub"], ["mat-stroked-button", "", 1, "geststock-toggle-btn", 3, "click"], [1, "url-bar"], [1, "url-ico"], [1, "url-text"], ["mat-icon-button", "", 3, "click", "matTooltip"], [1, "recent-section"], [1, "section-title"], [1, "product-list"], [1, "product-item"], [1, "product-thumb"], [3, "src", "alt"], [1, "product-info"], [1, "product-name"], [1, "product-price"], [1, "stock-dot", 3, "matTooltip"]], template: function AdminShopDetailDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275conditionalCreate(3, AdminShopDetailDialogComponent_Conditional_3_Template, 1, 2, "img", 3)(4, AdminShopDetailDialogComponent_Conditional_4_Template, 2, 1, "span", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "h2", 7);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 8);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "span", 9);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "button", 10)(14, "mat-icon");
        \u0275\u0275text(15, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "mat-dialog-content", 11);
        \u0275\u0275conditionalCreate(17, AdminShopDetailDialogComponent_Conditional_17_Template, 6, 2, "div", 12)(18, AdminShopDetailDialogComponent_Conditional_18_Template, 74, 26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "mat-dialog-actions", 13)(20, "button", 14);
        \u0275\u0275text(21, "Fermer");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "button", 15);
        \u0275\u0275listener("click", function AdminShopDetailDialogComponent_Template_button_click_22_listener() {
          return ctx.openWhatsApp();
        });
        \u0275\u0275elementStart(23, "mat-icon");
        \u0275\u0275text(24, "chat");
        \u0275\u0275elementEnd();
        \u0275\u0275text(25, " WhatsApp ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "button", 16);
        \u0275\u0275listener("click", function AdminShopDetailDialogComponent_Template_button_click_26_listener() {
          return ctx.openShop();
        });
        \u0275\u0275elementStart(27, "mat-icon");
        \u0275\u0275text(28, "open_in_new");
        \u0275\u0275elementEnd();
        \u0275\u0275text(29, " Voir boutique ");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("background", "linear-gradient(135deg," + ctx.data.coverColor + "1a," + ctx.data.coverColor + "08)");
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("background", ctx.data.coverColor + "28")("border-color", ctx.data.coverColor + "44");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isUrl(ctx.data.logo) ? 3 : 4);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.data.name);
        \u0275\u0275advance();
        \u0275\u0275classProp("active", ctx.data.status === "active")("inactive", ctx.data.status !== "active");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.data.status === "active" ? "Active" : "Inactive", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("/", ctx.data.slug);
        \u0275\u0275advance();
        \u0275\u0275property("mat-dialog-close", null);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.detailLoading() ? 17 : 18);
        \u0275\u0275advance(3);
        \u0275\u0275property("mat-dialog-close", null);
      }
    }, dependencies: [MatDialogModule, MatDialogClose, MatDialogActions, MatDialogContent, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, DatePipe, CurrencyPipe], styles: ['@charset "UTF-8";\n\n\n.dlg-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 20px 16px;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.07);\n  gap: 8px;\n}\n.dlg-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex: 1;\n  min-width: 0;\n}\n.dlg-logo[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border: 2px solid;\n}\n.dlg-logo-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.dlg-logo-emoji[_ngcontent-%COMP%] {\n  font-size: 28px;\n  line-height: 1;\n}\n.dlg-identity-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.dlg-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 3px;\n}\n.dlg-name[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.dlg-slug[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #aaa;\n  font-family: monospace;\n}\n.dlg-close[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.dlg-status-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 9px;\n  border-radius: 12px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.dlg-status-pill.active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.dlg-status-pill.inactive[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.dlg-content[_ngcontent-%COMP%] {\n  padding: 0 20px 4px !important;\n  min-width: 280px;\n}\n.dlg-stats-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  background: #f8f9ff;\n  border-radius: 14px;\n  margin: 16px 0;\n  overflow: hidden;\n}\n.dlg-stat[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: center;\n  padding: 14px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.dlg-divider[_ngcontent-%COMP%] {\n  width: 1px;\n  background: #e8eaf0;\n  flex-shrink: 0;\n  margin: 10px 0;\n}\n.dlg-stat-val[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.dlg-stat-lbl[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #9ca3af;\n  font-weight: 500;\n}\n.info-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n.info-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.info-ico-wrap[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  background: #f3f4f6;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.info-ico-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n}\n.info-lbl[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  color: #aaa;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-top: 1px;\n}\n.info-val[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  color: #1f2937;\n  font-weight: 500;\n  margin-top: 2px;\n}\n.info-color-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: space-between;\n  flex: 1;\n}\n.color-swatch[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid rgba(0, 0, 0, 0.1);\n  flex-shrink: 0;\n}\n.geststock-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 12px 14px;\n  background: #f8f9ff;\n  border-radius: 12px;\n}\n.geststock-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.geststock-ico-wrap[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  background: #e0e7ff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.geststock-ico-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #6366f1;\n}\n.geststock-lbl[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: #1f2937;\n}\n.geststock-sub[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: #9ca3af;\n  margin-top: 1px;\n}\n.geststock-toggle-btn[_ngcontent-%COMP%] {\n  min-width: 100px;\n  font-size: 12px !important;\n}\n.geststock-toggle-btn.geststock-on[_ngcontent-%COMP%] {\n  color: #16a34a !important;\n  border-color: #16a34a !important;\n}\n.geststock-toggle-btn.geststock-off[_ngcontent-%COMP%] {\n  color: #9ca3af !important;\n  border-color: #d1d5db !important;\n}\n.url-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #f7f7f7;\n  border-radius: 10px;\n  padding: 9px 12px;\n  margin-top: 14px;\n}\n.url-ico[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #ccc;\n  flex-shrink: 0;\n  width: 16px;\n  height: 16px;\n}\n.url-text[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 11px;\n  color: #666;\n  font-family: monospace;\n  word-break: break-all;\n}\n.recent-section[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 0 10px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #9ca3af;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.section-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.product-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.product-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 10px;\n  background: #fafafa;\n  border-radius: 10px;\n  transition: background 0.15s;\n}\n.product-item[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n.product-thumb[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  flex-shrink: 0;\n  background: #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.product-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.product-thumb[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.product-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.product-name[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 500;\n  color: #111;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.product-price[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.stock-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.stock-dot.in-stock[_ngcontent-%COMP%] {\n  background: #22c55e;\n}\n.stock-dot.out-stock[_ngcontent-%COMP%] {\n  background: #ef4444;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  from {\n    background-position: -400px 0;\n  }\n  to {\n    background-position: 400px 0;\n  }\n}\n.dlg-skel[_ngcontent-%COMP%] {\n  padding: 16px 0;\n}\n.skel-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.skel-stat-box[_ngcontent-%COMP%] {\n  flex: 1;\n  background: #f8f8f8;\n  border-radius: 12px;\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.skel-b[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 6px;\n}\n.skel-num[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 20px;\n}\n.skel-lbl[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 10px;\n}\n.skel-info-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 11px;\n}\n.skel-ico[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  flex-shrink: 0;\n}\n.skel-info-text[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-xs[_ngcontent-%COMP%] {\n  width: 38%;\n  height: 9px;\n}\n.skel-md[_ngcontent-%COMP%] {\n  width: 62%;\n  height: 12px;\n}\n.dlg-actions[_ngcontent-%COMP%] {\n  padding: 8px 16px 16px !important;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.wa-btn[_ngcontent-%COMP%] {\n  color: #25D366 !important;\n  border-color: #25D366 !important;\n}\n/*# sourceMappingURL=admin-shop-detail.dialog.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminShopDetailDialogComponent, [{
    type: Component,
    args: [{ selector: "app-admin-shop-detail-dialog", standalone: true, imports: [MatDialogModule, MatButtonModule, MatIconModule, MatTooltipModule, DatePipe, CurrencyPipe], template: `
    <!-- \u2500\u2500 Header \u2500\u2500 -->
    <div class="dlg-header"
      [style.background]="'linear-gradient(135deg,' + data.coverColor + '1a,' + data.coverColor + '08)'">
      <div class="dlg-identity">
        <div class="dlg-logo"
          [style.background]="data.coverColor + '28'"
          [style.border-color]="data.coverColor + '44'">
          @if (isUrl(data.logo)) {
            <img [src]="data.logo" [alt]="data.name" class="dlg-logo-img" />
          } @else {
            <span class="dlg-logo-emoji">{{ data.logo || '\u{1F3EA}' }}</span>
          }
        </div>
        <div class="dlg-identity-text">
          <div class="dlg-name-row">
            <h2 class="dlg-name">{{ data.name }}</h2>
            <span class="dlg-status-pill"
              [class.active]="data.status === 'active'"
              [class.inactive]="data.status !== 'active'">
              {{ data.status === 'active' ? 'Active' : 'Inactive' }}
            </span>
          </div>
          <span class="dlg-slug">/{{ data.slug }}</span>
        </div>
      </div>
      <button mat-icon-button class="dlg-close" [mat-dialog-close]="null" aria-label="Fermer">
        <mat-icon>close</mat-icon>
      </button>
    </div>

    <mat-dialog-content class="dlg-content">

      @if (detailLoading()) {
        <!-- Skeleton -->
        <div class="dlg-skel">
          <div class="skel-stats">
            @for (i of [0,1,2]; track i) {
              <div class="skel-stat-box">
                <div class="skel-b skel-num"></div>
                <div class="skel-b skel-lbl"></div>
              </div>
            }
          </div>
          @for (i of [0,1,2]; track i) {
            <div class="skel-info-row">
              <div class="skel-b skel-ico"></div>
              <div class="skel-info-text">
                <div class="skel-b skel-xs"></div>
                <div class="skel-b skel-md"></div>
              </div>
            </div>
          }
        </div>

      } @else {
        <!-- \u2500\u2500 Stats row \u2500\u2500 -->
        <div class="dlg-stats-row">
          <div class="dlg-stat">
            <span class="dlg-stat-val">{{ detail()?.productCount ?? data.productCount }}</span>
            <span class="dlg-stat-lbl">Produits</span>
          </div>
          <div class="dlg-divider"></div>
          <div class="dlg-stat">
            <span class="dlg-stat-val">{{ detail()?.categoryCount ?? '\u2014' }}</span>
            <span class="dlg-stat-lbl">Cat\xE9gories</span>
          </div>
          <div class="dlg-divider"></div>
          <div class="dlg-stat">
            <span class="dlg-stat-val">{{ detail()?.orderCount ?? '\u2014' }}</span>
            <span class="dlg-stat-lbl">Commandes</span>
          </div>
        </div>

        <!-- \u2500\u2500 Info list \u2500\u2500 -->
        <div class="info-list">
          <div class="info-row">
            <div class="info-ico-wrap"><mat-icon>phone</mat-icon></div>
            <div><span class="info-lbl">T\xE9l\xE9phone</span><span class="info-val">{{ data.phone }}</span></div>
          </div>
          @if (data.address) {
            <div class="info-row">
              <div class="info-ico-wrap"><mat-icon>location_on</mat-icon></div>
              <div><span class="info-lbl">Adresse</span><span class="info-val">{{ data.address }}</span></div>
            </div>
          }
          @if (data.description) {
            <div class="info-row">
              <div class="info-ico-wrap"><mat-icon>description</mat-icon></div>
              <div><span class="info-lbl">Description</span><span class="info-val">{{ data.description }}</span></div>
            </div>
          }
          <div class="info-row">
            <div class="info-ico-wrap"><mat-icon>event</mat-icon></div>
            <div>
              <span class="info-lbl">Inscrit le</span>
              <span class="info-val">{{ data.createdAt | date:'dd MMMM yyyy' }}</span>
            </div>
          </div>
          <div class="info-row">
            <div class="info-ico-wrap"><mat-icon>palette</mat-icon></div>
            <div class="info-color-row">
              <div><span class="info-lbl">Couleur</span><span class="info-val">{{ data.coverColor }}</span></div>
              <span class="color-swatch" [style.background]="data.coverColor"></span>
            </div>
          </div>
        </div>

        <!-- \u2500\u2500 GestStock access \u2500\u2500 -->
        <div class="geststock-row">
          <div class="geststock-info">
            <div class="geststock-ico-wrap">
              <mat-icon>sync_alt</mat-icon>
            </div>
            <div>
              <span class="geststock-lbl">Liaison GestStock</span>
              <span class="geststock-sub">{{ geststockEnabled() ? 'Acc\xE8s autoris\xE9' : 'Acc\xE8s refus\xE9' }}</span>
            </div>
          </div>
          <button mat-stroked-button
            class="geststock-toggle-btn"
            [class.geststock-on]="geststockEnabled()"
            [class.geststock-off]="!geststockEnabled()"
            (click)="toggleGeststock()">
            <mat-icon>{{ geststockEnabled() ? 'link' : 'link_off' }}</mat-icon>
            {{ geststockEnabled() ? 'R\xE9voquer' : 'Autoriser' }}
          </button>
        </div>

        <!-- \u2500\u2500 URL bar \u2500\u2500 -->
        <div class="url-bar">
          <mat-icon class="url-ico">link</mat-icon>
          <span class="url-text">{{ shopUrl }}</span>
          <button mat-icon-button
            [matTooltip]="copied() ? 'Copi\xE9 !' : 'Copier le lien'"
            (click)="copyUrl()">
            <mat-icon [style.color]="copied() ? '#10b981' : null">
              {{ copied() ? 'check_circle' : 'content_copy' }}
            </mat-icon>
          </button>
        </div>

        <!-- \u2500\u2500 Recent products \u2500\u2500 -->
        @if (detail()?.recentProducts?.length) {
          <div class="recent-section">
            <h4 class="section-title">
              <mat-icon>inventory_2</mat-icon> Produits r\xE9cents
            </h4>
            <div class="product-list">
              @for (p of detail()!.recentProducts; track p.id) {
                <div class="product-item">
                  <div class="product-thumb">
                    @if (isUrl(p.image)) {
                      <img [src]="p.image" [alt]="p.name" />
                    } @else {
                      <span>\u{1F4E6}</span>
                    }
                  </div>
                  <div class="product-info">
                    <span class="product-name">{{ p.name }}</span>
                    <span class="product-price">
                      {{ p.price | currency:'XOF':'symbol':'1.0-0' }}
                    </span>
                  </div>
                  <span class="stock-dot"
                    [class.in-stock]="p.inStock"
                    [class.out-stock]="!p.inStock"
                    [matTooltip]="p.inStock ? 'En stock' : 'Rupture de stock'">
                  </span>
                </div>
              }
            </div>
          </div>
        }
      }

    </mat-dialog-content>

    <mat-dialog-actions align="end" class="dlg-actions">
      <button mat-button [mat-dialog-close]="null">Fermer</button>
      <button mat-stroked-button class="wa-btn" (click)="openWhatsApp()">
        <mat-icon>chat</mat-icon> WhatsApp
      </button>
      <button mat-flat-button color="primary" (click)="openShop()">
        <mat-icon>open_in_new</mat-icon> Voir boutique
      </button>
    </mat-dialog-actions>
  `, changeDetection: ChangeDetectionStrategy.Eager, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;3b8ce81400067fdb;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\admin\\shops\\admin-shop-detail.dialog.ts */\n.dlg-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 18px 20px 16px;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.07);\n  gap: 8px;\n}\n.dlg-identity {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex: 1;\n  min-width: 0;\n}\n.dlg-logo {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border: 2px solid;\n}\n.dlg-logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.dlg-logo-emoji {\n  font-size: 28px;\n  line-height: 1;\n}\n.dlg-identity-text {\n  flex: 1;\n  min-width: 0;\n}\n.dlg-name-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 3px;\n}\n.dlg-name {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.dlg-slug {\n  font-size: 12px;\n  color: #aaa;\n  font-family: monospace;\n}\n.dlg-close {\n  flex-shrink: 0;\n}\n.dlg-status-pill {\n  display: inline-block;\n  padding: 3px 9px;\n  border-radius: 12px;\n  font-size: 11px;\n  font-weight: 700;\n}\n.dlg-status-pill.active {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.dlg-status-pill.inactive {\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.dlg-content {\n  padding: 0 20px 4px !important;\n  min-width: 280px;\n}\n.dlg-stats-row {\n  display: flex;\n  align-items: stretch;\n  background: #f8f9ff;\n  border-radius: 14px;\n  margin: 16px 0;\n  overflow: hidden;\n}\n.dlg-stat {\n  flex: 1;\n  text-align: center;\n  padding: 14px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.dlg-divider {\n  width: 1px;\n  background: #e8eaf0;\n  flex-shrink: 0;\n  margin: 10px 0;\n}\n.dlg-stat-val {\n  font-size: 22px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.dlg-stat-lbl {\n  font-size: 11px;\n  color: #9ca3af;\n  font-weight: 500;\n}\n.info-list {\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n.info-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.info-ico-wrap {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  background: #f3f4f6;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.info-ico-wrap mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n}\n.info-lbl {\n  display: block;\n  font-size: 10px;\n  color: #aaa;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  margin-top: 1px;\n}\n.info-val {\n  display: block;\n  font-size: 13px;\n  color: #1f2937;\n  font-weight: 500;\n  margin-top: 2px;\n}\n.info-color-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: space-between;\n  flex: 1;\n}\n.color-swatch {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid rgba(0, 0, 0, 0.1);\n  flex-shrink: 0;\n}\n.geststock-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 12px 14px;\n  background: #f8f9ff;\n  border-radius: 12px;\n}\n.geststock-info {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.geststock-ico-wrap {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  background: #e0e7ff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.geststock-ico-wrap mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #6366f1;\n}\n.geststock-lbl {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: #1f2937;\n}\n.geststock-sub {\n  display: block;\n  font-size: 11px;\n  color: #9ca3af;\n  margin-top: 1px;\n}\n.geststock-toggle-btn {\n  min-width: 100px;\n  font-size: 12px !important;\n}\n.geststock-toggle-btn.geststock-on {\n  color: #16a34a !important;\n  border-color: #16a34a !important;\n}\n.geststock-toggle-btn.geststock-off {\n  color: #9ca3af !important;\n  border-color: #d1d5db !important;\n}\n.url-bar {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #f7f7f7;\n  border-radius: 10px;\n  padding: 9px 12px;\n  margin-top: 14px;\n}\n.url-ico {\n  font-size: 16px;\n  color: #ccc;\n  flex-shrink: 0;\n  width: 16px;\n  height: 16px;\n}\n.url-text {\n  flex: 1;\n  font-size: 11px;\n  color: #666;\n  font-family: monospace;\n  word-break: break-all;\n}\n.recent-section {\n  margin-top: 16px;\n}\n.section-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 0 10px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #9ca3af;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.section-title mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.product-list {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.product-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 10px;\n  background: #fafafa;\n  border-radius: 10px;\n  transition: background 0.15s;\n}\n.product-item:hover {\n  background: #f3f4f6;\n}\n.product-thumb {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  flex-shrink: 0;\n  background: #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n.product-thumb img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.product-thumb span {\n  font-size: 18px;\n}\n.product-info {\n  flex: 1;\n  min-width: 0;\n}\n.product-name {\n  display: block;\n  font-size: 13px;\n  font-weight: 500;\n  color: #111;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.product-price {\n  display: block;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.stock-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.stock-dot.in-stock {\n  background: #22c55e;\n}\n.stock-dot.out-stock {\n  background: #ef4444;\n}\n@keyframes shimmer {\n  from {\n    background-position: -400px 0;\n  }\n  to {\n    background-position: 400px 0;\n  }\n}\n.dlg-skel {\n  padding: 16px 0;\n}\n.skel-stats {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.skel-stat-box {\n  flex: 1;\n  background: #f8f8f8;\n  border-radius: 12px;\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.skel-b {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 800px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 6px;\n}\n.skel-num {\n  width: 44px;\n  height: 20px;\n}\n.skel-lbl {\n  width: 56px;\n  height: 10px;\n}\n.skel-info-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 11px;\n}\n.skel-ico {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  flex-shrink: 0;\n}\n.skel-info-text {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-xs {\n  width: 38%;\n  height: 9px;\n}\n.skel-md {\n  width: 62%;\n  height: 12px;\n}\n.dlg-actions {\n  padding: 8px 16px 16px !important;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.wa-btn {\n  color: #25D366 !important;\n  border-color: #25D366 !important;\n}\n/*# sourceMappingURL=admin-shop-detail.dialog.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminShopDetailDialogComponent, { className: "AdminShopDetailDialogComponent", filePath: "src/app/features/admin/shops/admin-shop-detail.dialog.ts", lineNumber: 346 });
})();

// src/app/features/admin/shops/admin-shops.component.ts
var _c02 = () => [5, 10, 25, 50];
var _forTrack02 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item.label;
var _forTrack2 = ($index, $item) => $item.id;
function AdminShopsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.totalItems(), " boutique", ctx_r0.totalItems() > 1 ? "s" : "");
  }
}
function AdminShopsComponent_Conditional_21_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275element(1, "div", 30);
    \u0275\u0275elementStart(2, "div", 31);
    \u0275\u0275element(3, "div", 32)(4, "div", 33);
    \u0275\u0275elementEnd()();
  }
}
function AdminShopsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AdminShopsComponent_Conditional_21_For_1_Template, 5, 0, "div", 29, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.skeletonRows.slice(0, 4));
  }
}
function AdminShopsComponent_Conditional_22_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(card_r2.sub);
  }
}
function AdminShopsComponent_Conditional_22_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-card", 34)(1, "div", 35)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 36)(5, "span", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 38);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, AdminShopsComponent_Conditional_22_For_1_Conditional_9_Template, 2, 1, "span", 39);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const card_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", card_r2.color + "18");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", card_r2.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(card_r2.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r2.value ?? "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r2.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(card_r2.sub ? 9 : -1);
  }
}
function AdminShopsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AdminShopsComponent_Conditional_22_For_1_Template, 10, 8, "mat-card", 34, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.statCards());
  }
}
function AdminShopsComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_30_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.searchControl.setValue(""));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function AdminShopsComponent_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const opt_r4 = ctx.$implicit;
    \u0275\u0275property("value", opt_r4.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(opt_r4.label);
  }
}
function AdminShopsComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-progress-bar", 25);
  }
}
function AdminShopsComponent_Conditional_53_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275element(1, "div", 42);
    \u0275\u0275elementStart(2, "div", 43);
    \u0275\u0275element(3, "div", 32)(4, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 44);
    \u0275\u0275elementStart(6, "div", 45);
    \u0275\u0275element(7, "div", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "div", 47);
    \u0275\u0275elementStart(9, "div", 48);
    \u0275\u0275element(10, "div", 49)(11, "div", 49)(12, "div", 49);
    \u0275\u0275elementEnd()();
  }
}
function AdminShopsComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275repeaterCreate(1, AdminShopsComponent_Conditional_53_For_2_Template, 13, 0, "div", 41, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.skeletonRows);
  }
}
function AdminShopsComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 50)(2, "mat-icon");
    \u0275\u0275text(3, "cloud_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Erreur de chargement");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 51);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_54_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadShops(true));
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
function AdminShopsComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 52)(2, "mat-icon");
    \u0275\u0275text(3, "store_mall_directory");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Aucune boutique trouv\xE9e");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Essayez de modifier vos crit\xE8res de recherche.");
    \u0275\u0275elementEnd()();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 59);
  }
  if (rf & 2) {
    const shop_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", shop_r8.logo)("alt", shop_r8.name);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const shop_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(shop_r8.logo || "\u{1F3EA}");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 57)(2, "div", 58);
    \u0275\u0275conditionalCreate(3, AdminShopsComponent_Conditional_56_Conditional_0_For_2_Conditional_3_Template, 1, 2, "img", 59)(4, AdminShopsComponent_Conditional_56_Conditional_0_For_2_Conditional_4_Template, 2, 1, "span", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 61)(6, "span", 62);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 63);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 64);
    \u0275\u0275element(11, "span", 65);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 66)(14, "span", 67)(15, "mat-icon");
    \u0275\u0275text(16, "phone");
    \u0275\u0275elementEnd();
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 67)(19, "mat-icon");
    \u0275\u0275text(20, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 67)(23, "mat-icon");
    \u0275\u0275text(24, "event");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 68)(28, "button", 69);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template_button_click_28_listener() {
      const shop_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleVisibility(shop_r8));
    });
    \u0275\u0275elementStart(29, "mat-icon");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "button", 69);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template_button_click_31_listener() {
      const shop_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleBan(shop_r8));
    });
    \u0275\u0275elementStart(32, "mat-icon");
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "button", 70);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template_button_click_34_listener() {
      const shop_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openWhatsApp(shop_r8));
    });
    \u0275\u0275elementStart(35, "mat-icon");
    \u0275\u0275text(36, "chat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(37, "button", 71);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template_button_click_37_listener() {
      const shop_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyLink(shop_r8));
    });
    \u0275\u0275elementStart(38, "mat-icon");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "button", 72);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template_button_click_40_listener() {
      const shop_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openPublicShop(shop_r8));
    });
    \u0275\u0275elementStart(41, "mat-icon");
    \u0275\u0275text(42, "open_in_new");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "button", 73);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template_button_click_43_listener() {
      const shop_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openDetail(shop_r8));
    });
    \u0275\u0275elementStart(44, "mat-icon");
    \u0275\u0275text(45, "info_outline");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const shop_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background", shop_r8.coverColor + "22");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isUrl(shop_r8.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(shop_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", shop_r8.slug);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", shop_r8.status === "active")("inactive", shop_r8.status !== "active");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", shop_r8.status === "active" ? "Active" : "Inactive", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", shop_r8.phone, " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", shop_r8.productCount, " produits ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(26, 29, shop_r8.createdAt, "dd/MM/yy"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("color", shop_r8.isActive ? "#22c55e" : "#9ca3af");
    \u0275\u0275property("matTooltip", shop_r8.isActive ? "Masquer du catalogue public" : "Afficher dans le catalogue public")("disabled", ctx_r0.togglingVisibilityId() === shop_r8.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(shop_r8.isActive ? "visibility" : "visibility_off");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", shop_r8.banned ? "#ef4444" : "#9ca3af");
    \u0275\u0275property("matTooltip", shop_r8.banned ? "R\xE9activer le compte" : "Suspendre le compte")("disabled", ctx_r0.togglingBanId() === shop_r8.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(shop_r8.banned ? "lock" : "lock_open");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", "#25D366");
    \u0275\u0275advance(3);
    \u0275\u0275property("matTooltip", ctx_r0.copiedId() === shop_r8.id ? "Copi\xE9 !" : "Copier le lien");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r0.copiedId() === shop_r8.id ? "#10b981" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedId() === shop_r8.id ? "check_circle" : "link", " ");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275repeaterCreate(1, AdminShopsComponent_Conditional_56_Conditional_0_For_2_Template, 46, 32, "div", 56, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.shops());
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "th", 89);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 59);
  }
  if (rf & 2) {
    const shop_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", shop_r9.logo)("alt", shop_r9.name);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const shop_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(shop_r9.logo || "\u{1F3EA}");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 90)(1, "div", 58);
    \u0275\u0275conditionalCreate(2, AdminShopsComponent_Conditional_56_Conditional_1_td_4_Conditional_2_Template, 1, 2, "img", 59)(3, AdminShopsComponent_Conditional_56_Conditional_1_td_4_Conditional_3_Template, 2, 1, "span", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const shop_r9 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", shop_r9.coverColor + "22");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isUrl(shop_r9.logo) ? 2 : 3);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 89);
    \u0275\u0275text(1, "Boutique");
    \u0275\u0275elementEnd();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 90)(1, "span", 62);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 63);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const shop_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(shop_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/", shop_r10.slug);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 89);
    \u0275\u0275text(1, "T\xE9l\xE9phone");
    \u0275\u0275elementEnd();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 91);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const shop_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(shop_r11.phone);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 89);
    \u0275\u0275text(1, "Produits");
    \u0275\u0275elementEnd();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 90)(1, "span", 92);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const shop_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("badge-zero", shop_r12.productCount === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", shop_r12.productCount, " ");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 89);
    \u0275\u0275text(1, "Statut");
    \u0275\u0275elementEnd();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 90)(1, "span", 64);
    \u0275\u0275element(2, "span", 65);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const shop_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("active", shop_r13.status === "active")("inactive", shop_r13.status !== "active");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", shop_r13.status === "active" ? "Active" : "Inactive", " ");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 89);
    \u0275\u0275text(1, "Cr\xE9\xE9 le");
    \u0275\u0275elementEnd();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 93);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const shop_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, shop_r14.createdAt, "dd/MM/yyyy"), " ");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_th_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 94);
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 90)(1, "div", 95)(2, "button", 69);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template_button_click_2_listener() {
      const shop_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleVisibility(shop_r16));
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 69);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template_button_click_5_listener() {
      const shop_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.toggleBan(shop_r16));
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 96);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template_button_click_8_listener() {
      const shop_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openWhatsApp(shop_r16));
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "chat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 71);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template_button_click_11_listener() {
      const shop_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.copyLink(shop_r16));
    });
    \u0275\u0275elementStart(12, "mat-icon");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 97);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template_button_click_14_listener() {
      const shop_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openPublicShop(shop_r16));
    });
    \u0275\u0275elementStart(15, "mat-icon");
    \u0275\u0275text(16, "open_in_new");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 98);
    \u0275\u0275listener("click", function AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template_button_click_17_listener() {
      const shop_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openDetail(shop_r16));
    });
    \u0275\u0275elementStart(18, "mat-icon");
    \u0275\u0275text(19, "info_outline");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const shop_r16 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", shop_r16.isActive ? "#22c55e" : "#9ca3af");
    \u0275\u0275property("matTooltip", shop_r16.isActive ? "Masquer du catalogue public" : "Afficher dans le catalogue public")("disabled", ctx_r0.togglingVisibilityId() === shop_r16.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(shop_r16.isActive ? "visibility" : "visibility_off");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", shop_r16.banned ? "#ef4444" : "#9ca3af");
    \u0275\u0275property("matTooltip", shop_r16.banned ? "R\xE9activer le compte" : "Suspendre le compte")("disabled", ctx_r0.togglingBanId() === shop_r16.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(shop_r16.banned ? "lock" : "lock_open");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", "#25D366");
    \u0275\u0275advance(3);
    \u0275\u0275property("matTooltip", ctx_r0.copiedId() === shop_r16.id ? "Lien copi\xE9 !" : "Copier le lien");
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r0.copiedId() === shop_r16.id ? "#10b981" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.copiedId() === shop_r16.id ? "check_circle" : "link", " ");
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 99);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 100);
  }
}
function AdminShopsComponent_Conditional_56_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "table", 74);
    \u0275\u0275elementContainerStart(2, 75);
    \u0275\u0275template(3, AdminShopsComponent_Conditional_56_Conditional_1_th_3_Template, 1, 0, "th", 76)(4, AdminShopsComponent_Conditional_56_Conditional_1_td_4_Template, 4, 3, "td", 77);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(5, 78);
    \u0275\u0275template(6, AdminShopsComponent_Conditional_56_Conditional_1_th_6_Template, 2, 0, "th", 76)(7, AdminShopsComponent_Conditional_56_Conditional_1_td_7_Template, 5, 2, "td", 77);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(8, 79);
    \u0275\u0275template(9, AdminShopsComponent_Conditional_56_Conditional_1_th_9_Template, 2, 0, "th", 76)(10, AdminShopsComponent_Conditional_56_Conditional_1_td_10_Template, 2, 1, "td", 80);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(11, 81);
    \u0275\u0275template(12, AdminShopsComponent_Conditional_56_Conditional_1_th_12_Template, 2, 0, "th", 76)(13, AdminShopsComponent_Conditional_56_Conditional_1_td_13_Template, 3, 3, "td", 77);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(14, 82);
    \u0275\u0275template(15, AdminShopsComponent_Conditional_56_Conditional_1_th_15_Template, 2, 0, "th", 76)(16, AdminShopsComponent_Conditional_56_Conditional_1_td_16_Template, 4, 5, "td", 77);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(17, 83);
    \u0275\u0275template(18, AdminShopsComponent_Conditional_56_Conditional_1_th_18_Template, 2, 0, "th", 76)(19, AdminShopsComponent_Conditional_56_Conditional_1_td_19_Template, 3, 4, "td", 84);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(20, 85);
    \u0275\u0275template(21, AdminShopsComponent_Conditional_56_Conditional_1_th_21_Template, 2, 0, "th", 86)(22, AdminShopsComponent_Conditional_56_Conditional_1_td_22_Template, 20, 16, "td", 77);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(23, AdminShopsComponent_Conditional_56_Conditional_1_tr_23_Template, 1, 0, "tr", 87)(24, AdminShopsComponent_Conditional_56_Conditional_1_tr_24_Template, 1, 0, "tr", 88);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("dataSource", ctx_r0.shops());
    \u0275\u0275advance(22);
    \u0275\u0275property("matHeaderRowDef", ctx_r0.displayedColumns)("matHeaderRowDefSticky", true);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r0.displayedColumns);
  }
}
function AdminShopsComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, AdminShopsComponent_Conditional_56_Conditional_0_Template, 3, 0, "div", 53)(1, AdminShopsComponent_Conditional_56_Conditional_1_Template, 25, 4, "div", 54);
    \u0275\u0275elementStart(2, "mat-paginator", 55);
    \u0275\u0275listener("page", function AdminShopsComponent_Conditional_56_Template_mat_paginator_page_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onPageChange($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r0.viewMode() === "cards" ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("length", ctx_r0.totalItems())("pageIndex", ctx_r0.currentPage())("pageSize", ctx_r0.pageSize())("pageSizeOptions", \u0275\u0275pureFunction0(5, _c02));
  }
}
var AdminShopsComponent = class _AdminShopsComponent {
  constructor() {
    this.adminService = inject(AdminService);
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
    this.reloading = signal(
      false,
      ...ngDevMode ? [{ debugName: "reloading" }] : (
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
    this.error = signal(
      null,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.shops = signal(
      [],
      ...ngDevMode ? [{ debugName: "shops" }] : (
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
    this.aggregateStats = signal(
      null,
      ...ngDevMode ? [{ debugName: "aggregateStats" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalItems = signal(
      0,
      ...ngDevMode ? [{ debugName: "totalItems" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentPage = signal(
      0,
      ...ngDevMode ? [{ debugName: "currentPage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pageSize = signal(
      10,
      ...ngDevMode ? [{ debugName: "pageSize" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.viewMode = signal(
      window.innerWidth < 768 ? "cards" : "table",
      ...ngDevMode ? [{ debugName: "viewMode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.copiedId = signal(
      null,
      ...ngDevMode ? [{ debugName: "copiedId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.togglingVisibilityId = signal(
      null,
      ...ngDevMode ? [{ debugName: "togglingVisibilityId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.togglingBanId = signal(
      null,
      ...ngDevMode ? [{ debugName: "togglingBanId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchControl = new FormControl("");
    this.sortControl = new FormControl("createdAt_desc");
    this.statusControl = new FormControl("all");
    this.skeletonRows = Array(6).fill(0);
    this.displayedColumns = ["logo", "name", "phone", "products", "status", "createdAt", "actions"];
    this.sortOptions = [
      { value: "createdAt_desc", label: "Plus r\xE9cents" },
      { value: "createdAt_asc", label: "Plus anciens" },
      { value: "name_asc", label: "Nom A \u2192 Z" },
      { value: "name_desc", label: "Nom Z \u2192 A" },
      { value: "productCount_desc", label: "Plus de produits" },
      { value: "productCount_asc", label: "Moins de produits" }
    ];
    this.statCards = computed(
      () => {
        const s = this.stats();
        const ag = this.aggregateStats();
        const tot = ag?.totalShops ?? s?.totalShops ?? 0;
        const pct = tot > 0 && ag ? Math.round(ag.activeShops / tot * 100) : null;
        return [
          { icon: "storefront", label: "Total boutiques", color: "#6366f1", value: tot, sub: ag ? `${ag.activeShops} actives` : null },
          { icon: "store", label: "Boutiques actives", color: "#10b981", value: ag?.activeShops ?? null, sub: pct !== null ? `${pct}% du total` : null },
          { icon: "inventory_2", label: "Produits", color: "#f59e0b", value: ag?.totalProducts ?? s?.totalProducts ?? null, sub: null },
          { icon: "trending_up", label: "Nouvelles ce mois", color: "#3b82f6", value: s?.newShopsThisMonth ?? null, sub: null }
        ];
      },
      ...ngDevMode ? [{ debugName: "statCards" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchControl.valueChanges.pipe(debounceTime(420), takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.currentPage.set(0);
      this.loadShops(false);
    });
    this.sortControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.currentPage.set(0);
      this.loadShops(false);
    });
    this.statusControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.currentPage.set(0);
      this.loadShops(false);
    });
  }
  ngOnInit() {
    this.loadStats();
    this.loadAggregateStats();
    this.loadShops(true);
  }
  loadShops(firstLoad = false) {
    firstLoad ? this.loading.set(true) : this.reloading.set(true);
    this.error.set(null);
    const [sortField, sortDir] = (this.sortControl.value ?? "createdAt_desc").split("_");
    this.adminService.getShops({
      search: this.searchControl.value ?? "",
      page: this.currentPage(),
      limit: this.pageSize(),
      sortField,
      sortDir,
      status: this.statusControl.value ?? "all"
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (data) => {
        this.shops.set(data.shops);
        this.totalItems.set(data.pagination.total);
        this.loading.set(false);
        this.reloading.set(false);
      },
      error: () => {
        this.error.set("Impossible de charger les boutiques. V\xE9rifiez votre connexion.");
        this.loading.set(false);
        this.reloading.set(false);
      }
    });
  }
  loadStats() {
    this.statsLoading.set(true);
    this.adminService.getStats().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (s) => {
        this.stats.set(s);
        this.statsLoading.set(false);
      },
      error: () => this.statsLoading.set(false)
    });
  }
  loadAggregateStats() {
    this.adminService.getAggregateShopStats().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (data) => this.aggregateStats.set(data),
      error: () => {
      }
    });
  }
  copyLink(shop) {
    const url = `https://www.jecreemaboutique.com/shop/${shop.slug}`;
    navigator.clipboard.writeText(url).then(() => {
      this.copiedId.set(shop.id);
      setTimeout(() => this.copiedId.set(null), 2e3);
    });
  }
  onPageChange(event) {
    this.currentPage.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadShops(false);
  }
  openDetail(shop) {
    this.dialog.open(AdminShopDetailDialogComponent, {
      data: shop,
      width: "520px",
      maxWidth: "95vw"
    });
  }
  openWhatsApp(shop) {
    const phone = (shop.fullPhone ?? shop.phone).replace(/\D/g, "");
    const msg = encodeURIComponent(`Bonjour ${shop.name}, nous vous contactons depuis la plateforme.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  }
  openPublicShop(shop) {
    window.open(`/shop/${shop.slug}`, "_blank");
  }
  toggleVisibility(shop) {
    this.togglingVisibilityId.set(shop.id);
    this.adminService.toggleShopVisibility(shop.id, !shop.isActive).subscribe({
      next: () => {
        this.shops.update((list) => list.map((s) => s.id === shop.id ? __spreadProps(__spreadValues({}, s), { isActive: !shop.isActive }) : s));
        this.togglingVisibilityId.set(null);
      },
      error: () => this.togglingVisibilityId.set(null)
    });
  }
  toggleBan(shop) {
    const nextBanned = !shop.banned;
    if (!nextBanned) {
      this.applyBanToggle(shop, false);
      return;
    }
    this.dialog.open(ConfirmDialogComponent, {
      width: "380px",
      autoFocus: false,
      data: {
        title: "Suspendre le compte",
        message: `Suspendre le compte "${shop.name}" ? Toutes ses sessions seront imm\xE9diatement coup\xE9es.`,
        confirmLabel: "Suspendre",
        icon: "lock",
        color: "#ef4444"
      }
    }).afterClosed().subscribe((ok) => {
      if (ok)
        this.applyBanToggle(shop, true);
    });
  }
  applyBanToggle(shop, banned) {
    this.togglingBanId.set(shop.id);
    this.adminService.toggleShopBan(shop.id, banned).subscribe({
      next: () => {
        this.shops.update((list) => list.map((s) => s.id === shop.id ? __spreadProps(__spreadValues({}, s), { banned }) : s));
        this.togglingBanId.set(null);
      },
      error: () => this.togglingBanId.set(null)
    });
  }
  isUrl(v) {
    return !!v && (v.startsWith("http") || v.startsWith("data:"));
  }
  static {
    this.\u0275fac = function AdminShopsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminShopsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminShopsComponent, selectors: [["app-admin-shops"]], decls: 57, vars: 14, consts: [[1, "admin-shops-page"], [1, "page-header"], [1, "header-left"], [1, "page-icon"], [1, "page-title"], [1, "page-subtitle"], [1, "header-right"], [1, "total-badge"], ["role", "group", "aria-label", "Mode d'affichage", 1, "view-toggle"], ["mat-icon-button", "", "matTooltip", "Vue tableau", "aria-label", "Vue tableau", 3, "click"], ["mat-icon-button", "", "matTooltip", "Vue cartes", "aria-label", "Vue cartes", 3, "click"], [1, "stats-grid"], [1, "filters-card"], ["appearance", "outline", 1, "search-field"], ["matPrefix", ""], ["matInput", "", "placeholder", "Nom, slug, t\xE9l\xE9phone\u2026", 3, "formControl"], ["matSuffix", "", "mat-icon-button", "", "matTooltip", "Effacer"], ["appearance", "outline", 1, "sort-field"], [3, "formControl"], [3, "value"], ["appearance", "outline", 1, "status-field"], ["value", "all"], ["value", "active"], ["value", "inactive"], [1, "table-card"], ["mode", "indeterminate", 1, "reload-bar"], [1, "skeleton-table"], [1, "empty-state", "error-state"], [1, "empty-state"], [1, "stat-card-skel"], [1, "skel-block", "skel-icon-block"], [1, "skel-text-col"], [1, "skel-line", "skel-wide"], [1, "skel-line", "skel-narrow"], [1, "stat-card"], [1, "stat-icon-wrap"], [1, "stat-body"], [1, "stat-value"], [1, "stat-label"], [1, "stat-sub"], ["matSuffix", "", "mat-icon-button", "", "matTooltip", "Effacer", 3, "click"], [1, "skel-row"], [1, "skel-block", "skel-logo-cell"], [1, "skel-name-col"], [1, "skel-line", "skel-phone-line"], [1, "skel-badge-wrap"], [1, "skel-line", "skel-badge-line"], [1, "skel-line", "skel-date-line"], [1, "skel-actions-wrap"], [1, "skel-block", "skel-action-btn"], [1, "empty-icon-wrap", "error-icon-wrap"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "empty-icon-wrap"], [1, "shop-cards-grid"], [1, "table-wrapper"], ["showFirstLastButtons", "", 1, "table-paginator", 3, "page", "length", "pageIndex", "pageSize", "pageSizeOptions"], [1, "shop-card"], [1, "shop-card-header"], [1, "shop-logo"], [1, "logo-img", 3, "src", "alt"], [1, "logo-emoji"], [1, "shop-card-identity"], [1, "shop-name"], [1, "shop-slug"], [1, "status-badge"], [1, "status-dot"], [1, "shop-card-meta"], [1, "meta-item"], [1, "shop-card-actions"], ["mat-icon-button", "", 3, "click", "matTooltip", "disabled"], ["mat-icon-button", "", "matTooltip", "WhatsApp", 3, "click"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "matTooltip", "Voir boutique", 3, "click"], ["mat-icon-button", "", "color", "primary", "matTooltip", "D\xE9tails", 3, "click"], ["mat-table", "", 1, "shops-table", 3, "dataSource"], ["matColumnDef", "logo"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "name"], ["matColumnDef", "phone"], ["mat-cell", "", "class", "phone-cell", 4, "matCellDef"], ["matColumnDef", "products"], ["matColumnDef", "status"], ["matColumnDef", "createdAt"], ["mat-cell", "", "class", "date-cell", 4, "matCellDef"], ["matColumnDef", "actions"], ["mat-header-cell", "", "class", "actions-th", 4, "matHeaderCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef", "matHeaderRowDefSticky"], ["mat-row", "", "class", "shop-row", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-cell", "", 1, "phone-cell"], [1, "product-badge"], ["mat-cell", "", 1, "date-cell"], ["mat-header-cell", "", 1, "actions-th"], [1, "actions-cell"], ["mat-icon-button", "", "matTooltip", "Ouvrir WhatsApp", 3, "click"], ["mat-icon-button", "", "matTooltip", "Voir la boutique", 3, "click"], ["mat-icon-button", "", "color", "primary", "matTooltip", "D\xE9tails de la boutique", 3, "click"], ["mat-header-row", ""], ["mat-row", "", 1, "shop-row"]], template: function AdminShopsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon");
        \u0275\u0275text(5, "storefront");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div")(7, "h1", 4);
        \u0275\u0275text(8, "Gestion des boutiques");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10, "Administration et suivi de toutes les boutiques");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 6);
        \u0275\u0275conditionalCreate(12, AdminShopsComponent_Conditional_12_Template, 2, 2, "span", 7);
        \u0275\u0275elementStart(13, "div", 8)(14, "button", 9);
        \u0275\u0275listener("click", function AdminShopsComponent_Template_button_click_14_listener() {
          return ctx.viewMode.set("table");
        });
        \u0275\u0275elementStart(15, "mat-icon");
        \u0275\u0275text(16, "table_rows");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "button", 10);
        \u0275\u0275listener("click", function AdminShopsComponent_Template_button_click_17_listener() {
          return ctx.viewMode.set("cards");
        });
        \u0275\u0275elementStart(18, "mat-icon");
        \u0275\u0275text(19, "grid_view");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(20, "div", 11);
        \u0275\u0275conditionalCreate(21, AdminShopsComponent_Conditional_21_Template, 2, 0)(22, AdminShopsComponent_Conditional_22_Template, 2, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "mat-card", 12)(24, "mat-form-field", 13)(25, "mat-label");
        \u0275\u0275text(26, "Rechercher une boutique");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "mat-icon", 14);
        \u0275\u0275text(28, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "input", 15);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(30, AdminShopsComponent_Conditional_30_Template, 3, 0, "button", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "mat-form-field", 17)(32, "mat-label");
        \u0275\u0275text(33, "Trier par");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "mat-icon", 14);
        \u0275\u0275text(35, "sort");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "mat-select", 18);
        \u0275\u0275controlCreate();
        \u0275\u0275repeaterCreate(37, AdminShopsComponent_For_38_Template, 2, 2, "mat-option", 19, _forTrack02);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "mat-form-field", 20)(40, "mat-label");
        \u0275\u0275text(41, "Statut");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "mat-icon", 14);
        \u0275\u0275text(43, "filter_list");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "mat-select", 18);
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(45, "mat-option", 21);
        \u0275\u0275text(46, "Toutes");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "mat-option", 22);
        \u0275\u0275text(48, "Actives");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "mat-option", 23);
        \u0275\u0275text(50, "Inactives");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(51, "mat-card", 24);
        \u0275\u0275conditionalCreate(52, AdminShopsComponent_Conditional_52_Template, 1, 0, "mat-progress-bar", 25);
        \u0275\u0275conditionalCreate(53, AdminShopsComponent_Conditional_53_Template, 3, 0, "div", 26)(54, AdminShopsComponent_Conditional_54_Template, 12, 1, "div", 27)(55, AdminShopsComponent_Conditional_55_Template, 8, 0, "div", 28)(56, AdminShopsComponent_Conditional_56_Template, 3, 6);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%cover-color", ctx.coverColor());
        \u0275\u0275advance(12);
        \u0275\u0275conditional(ctx.totalItems() > 0 ? 12 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("active-view", ctx.viewMode() === "table");
        \u0275\u0275advance(3);
        \u0275\u0275classProp("active-view", ctx.viewMode() === "cards");
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.statsLoading() ? 21 : 22);
        \u0275\u0275advance(8);
        \u0275\u0275property("formControl", ctx.searchControl);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.searchControl.value ? 30 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275property("formControl", ctx.sortControl);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.sortOptions);
        \u0275\u0275advance(7);
        \u0275\u0275property("formControl", ctx.statusControl);
        \u0275\u0275control();
        \u0275\u0275advance(8);
        \u0275\u0275conditional(ctx.reloading() ? 52 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 53 : ctx.error() ? 54 : !ctx.shops().length ? 55 : 56);
      }
    }, dependencies: [
      ReactiveFormsModule,
      DefaultValueAccessor,
      NgControlStatus,
      FormControlDirective,
      MatCardModule,
      MatCard,
      MatTableModule,
      MatTable,
      MatHeaderCellDef,
      MatHeaderRowDef,
      MatColumnDef,
      MatCellDef,
      MatRowDef,
      MatHeaderCell,
      MatCell,
      MatHeaderRow,
      MatRow,
      MatPaginatorModule,
      MatPaginator,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatPrefix,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatButtonModule,
      MatButton,
      MatIconButton,
      MatIconModule,
      MatIcon,
      MatDialogModule,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatProgressBarModule,
      MatProgressBar,
      MatTooltipModule,
      MatTooltip,
      DatePipe
    ], styles: ['\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.admin-shops-page[_ngcontent-%COMP%] {\n  padding: 28px 24px;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 28px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--%NS%cover-color, #6366f1),\n      color-mix(in srgb, var(--%NS%cover-color, #6366f1) 70%, white));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--%NS%cover-color, #6366f1) 35%, transparent);\n}\n.page-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.page-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.page-subtitle[_ngcontent-%COMP%] {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #9ca3af;\n}\n.header-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.total-badge[_ngcontent-%COMP%] {\n  background: #eef2ff;\n  color: #6366f1;\n  font-size: 13px;\n  font-weight: 600;\n  padding: 6px 16px;\n  border-radius: 20px;\n  border: 1px solid #e0e7ff;\n}\n.view-toggle[_ngcontent-%COMP%] {\n  display: flex !important;\n  gap: 2px;\n  background: #f0f0f8 !important;\n  border-radius: 10px;\n  padding: 3px;\n}\n.view-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 34px !important;\n  height: 34px !important;\n  line-height: 1 !important;\n  border-radius: 7px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 0 !important;\n  transition: background 0.15s, box-shadow 0.15s;\n}\n.view-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af !important;\n  transition: color 0.15s;\n}\n.view-toggle[_ngcontent-%COMP%]   button.active-view[_ngcontent-%COMP%] {\n  background: #fff !important;\n  box-shadow: 0 1px 6px rgba(99, 102, 241, 0.15) !important;\n}\n.view-toggle[_ngcontent-%COMP%]   button.active-view[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #6366f1 !important;\n}\n.view-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(.active-view)   mat-icon[_ngcontent-%COMP%] {\n  color: #6b7280 !important;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  gap: 16px;\n  margin-bottom: 20px;\n}\n.stat-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  padding: 20px !important;\n  display: flex !important;\n  align-items: center;\n  gap: 16px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06) !important;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.1) !important;\n}\n.stat-icon-wrap[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.stat-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.stat-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  line-height: 1.1;\n  color: #1a1a2e;\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #9ca3af;\n  font-weight: 500;\n  margin-top: 4px;\n}\n.stat-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #d1d5db;\n  margin-top: 2px;\n  font-weight: 500;\n}\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.stat-card-skel[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 20px;\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);\n  min-height: 92px;\n}\n.skel-block[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.skel-text-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  flex: 1;\n}\n.skel-line[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.4s infinite linear;\n  border-radius: 6px;\n  height: 12px;\n}\n.skel-icon-block[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n}\n.skel-wide[_ngcontent-%COMP%] {\n  width: 55%;\n}\n.skel-narrow[_ngcontent-%COMP%] {\n  width: 35%;\n}\n.skeleton-table[_ngcontent-%COMP%] {\n  padding: 8px 0;\n}\n.skel-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  padding: 14px 24px;\n  border-bottom: 1px solid #f5f5f5;\n}\n.skel-logo-cell[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n}\n.skel-name-col[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.skel-phone-line[_ngcontent-%COMP%] {\n  width: 110px;\n}\n.skel-badge-wrap[_ngcontent-%COMP%] {\n  width: 50px;\n}\n.skel-badge-line[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 26px;\n  border-radius: 14px;\n}\n.skel-date-line[_ngcontent-%COMP%] {\n  width: 80px;\n}\n.skel-actions-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.skel-action-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n}\n.filters-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  padding: 16px 20px !important;\n  margin-bottom: 16px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05) !important;\n  display: flex !important;\n  flex-direction: row !important;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n}\n.search-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 240px;\n}\n.sort-field[_ngcontent-%COMP%] {\n  min-width: 200px;\n}\n.status-field[_ngcontent-%COMP%] {\n  min-width: 160px;\n}\n.table-card[_ngcontent-%COMP%] {\n  border-radius: 16px !important;\n  overflow: hidden;\n  padding: 0 !important;\n  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.07) !important;\n}\n.reload-bar[_ngcontent-%COMP%] {\n  height: 3px;\n}\n.table-wrapper[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.shops-table[_ngcontent-%COMP%] {\n  width: 100%;\n  min-width: 660px;\n}\n.shops-table[_ngcontent-%COMP%]   th.mat-header-cell[_ngcontent-%COMP%] {\n  background: #f8f9ff;\n  color: #9ca3af;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 14px 16px;\n  border-bottom: 2px solid #f0f0f8;\n  white-space: nowrap;\n}\n.shops-table[_ngcontent-%COMP%]   td.mat-cell[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-bottom: 1px solid #f8f8f8;\n  vertical-align: middle;\n}\n.shops-table[_ngcontent-%COMP%]   .shop-row[_ngcontent-%COMP%] {\n  transition: background 0.15s;\n}\n.shops-table[_ngcontent-%COMP%]   .shop-row[_ngcontent-%COMP%]:hover {\n  background: #fafaff;\n}\n.shops-table[_ngcontent-%COMP%]   .shop-row[_ngcontent-%COMP%]:last-child   td.mat-cell[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.shop-logo[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.logo-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 12px;\n}\n.logo-emoji[_ngcontent-%COMP%] {\n  font-size: 22px;\n  line-height: 1;\n}\n.shop-name[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n}\n.shop-slug[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: #9ca3af;\n  font-family: "Courier New", monospace;\n  margin-top: 2px;\n}\n.phone-cell[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n  white-space: nowrap;\n}\n.date-cell[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #9ca3af;\n  white-space: nowrap;\n}\n.product-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  background: #d1fae5;\n  color: #065f46;\n  letter-spacing: 0.2px;\n}\n.product-badge.badge-zero[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #d1d5db;\n}\n.actions-th[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.actions-cell[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  justify-content: flex-end;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 64px 24px;\n}\n.empty-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #374151;\n  margin: 14px 0 8px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #9ca3af;\n  margin: 0 0 24px;\n}\n.empty-icon-wrap[_ngcontent-%COMP%] {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  background: #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto;\n}\n.empty-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 38px;\n  width: 38px;\n  height: 38px;\n  color: #d1d5db;\n}\n.error-icon-wrap[_ngcontent-%COMP%] {\n  background: #fef2f2;\n}\n.error-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.table-paginator[_ngcontent-%COMP%] {\n  border-top: 1px solid #f3f4f6;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.status-badge.active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-badge.inactive[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.status-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  flex-shrink: 0;\n}\n.shop-cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 16px;\n  padding: 20px;\n}\n.shop-card[_ngcontent-%COMP%] {\n  border: 1px solid #f0f0f8;\n  border-radius: 16px;\n  padding: 16px;\n  background: #fff;\n  transition: transform 0.18s, box-shadow 0.18s;\n}\n.shop-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.09);\n}\n.shop-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.shop-card-identity[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.shop-card-identity[_ngcontent-%COMP%]   .shop-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.shop-card-identity[_ngcontent-%COMP%]   .shop-slug[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.shop-card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 14px;\n  margin-bottom: 12px;\n}\n.meta-item[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: #6b7280;\n}\n.meta-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.shop-card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 2px;\n  border-top: 1px solid #f5f5f5;\n  padding-top: 8px;\n  margin-top: 4px;\n}\n@media (max-width: 768px) {\n  .admin-shops-page[_ngcontent-%COMP%] {\n    padding: 16px 12px;\n  }\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .stat-value[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .filters-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .search-field[_ngcontent-%COMP%], \n   .sort-field[_ngcontent-%COMP%], \n   .status-field[_ngcontent-%COMP%] {\n    min-width: 100%;\n    width: 100%;\n  }\n  .shop-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    padding: 12px;\n    gap: 10px;\n  }\n}\n@media (max-width: 480px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 10px;\n  }\n  .page-icon[_ngcontent-%COMP%] {\n    width: 42px;\n    height: 42px;\n    border-radius: 12px;\n  }\n}\n/*# sourceMappingURL=admin-shops.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminShopsComponent, [{
    type: Component,
    args: [{ selector: "app-admin-shops", standalone: true, imports: [
      ReactiveFormsModule,
      DatePipe,
      MatCardModule,
      MatTableModule,
      MatPaginatorModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      MatSelectModule,
      MatProgressBarModule,
      MatTooltipModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="admin-shops-page" [style.--cover-color]="coverColor()">\r
\r
  <!-- \u2500\u2500 Page Header \u2500\u2500 -->\r
  <header class="page-header">\r
    <div class="header-left">\r
      <div class="page-icon">\r
        <mat-icon>storefront</mat-icon>\r
      </div>\r
      <div>\r
        <h1 class="page-title">Gestion des boutiques</h1>\r
        <p class="page-subtitle">Administration et suivi de toutes les boutiques</p>\r
      </div>\r
    </div>\r
    <div class="header-right">\r
      @if (totalItems() > 0) {\r
        <span class="total-badge">{{ totalItems() }} boutique{{ totalItems() > 1 ? 's' : '' }}</span>\r
      }\r
      <div class="view-toggle" role="group" aria-label="Mode d'affichage">\r
        <button mat-icon-button [class.active-view]="viewMode() === 'table'"\r
          (click)="viewMode.set('table')" matTooltip="Vue tableau" aria-label="Vue tableau">\r
          <mat-icon>table_rows</mat-icon>\r
        </button>\r
        <button mat-icon-button [class.active-view]="viewMode() === 'cards'"\r
          (click)="viewMode.set('cards')" matTooltip="Vue cartes" aria-label="Vue cartes">\r
          <mat-icon>grid_view</mat-icon>\r
        </button>\r
      </div>\r
    </div>\r
  </header>\r
\r
  <!-- \u2500\u2500 Stats Grid \u2500\u2500 -->\r
  <div class="stats-grid">\r
    @if (statsLoading()) {\r
      @for (i of skeletonRows.slice(0, 4); track $index) {\r
        <div class="stat-card-skel">\r
          <div class="skel-block skel-icon-block"></div>\r
          <div class="skel-text-col">\r
            <div class="skel-line skel-wide"></div>\r
            <div class="skel-line skel-narrow"></div>\r
          </div>\r
        </div>\r
      }\r
    } @else {\r
      @for (card of statCards(); track card.label) {\r
        <mat-card class="stat-card">\r
          <div class="stat-icon-wrap" [style.background]="card.color + '18'">\r
            <mat-icon [style.color]="card.color">{{ card.icon }}</mat-icon>\r
          </div>\r
          <div class="stat-body">\r
            <span class="stat-value">{{ card.value ?? '\u2014' }}</span>\r
            <span class="stat-label">{{ card.label }}</span>\r
            @if (card.sub) {\r
              <span class="stat-sub">{{ card.sub }}</span>\r
            }\r
          </div>\r
        </mat-card>\r
      }\r
    }\r
  </div>\r
\r
  <!-- \u2500\u2500 Filters Bar \u2500\u2500 -->\r
  <mat-card class="filters-card">\r
    <mat-form-field appearance="outline" class="search-field">\r
      <mat-label>Rechercher une boutique</mat-label>\r
      <mat-icon matPrefix>search</mat-icon>\r
      <input matInput [formControl]="searchControl" placeholder="Nom, slug, t\xE9l\xE9phone\u2026" />\r
      @if (searchControl.value) {\r
        <button matSuffix mat-icon-button (click)="searchControl.setValue('')" matTooltip="Effacer">\r
          <mat-icon>close</mat-icon>\r
        </button>\r
      }\r
    </mat-form-field>\r
\r
    <mat-form-field appearance="outline" class="sort-field">\r
      <mat-label>Trier par</mat-label>\r
      <mat-icon matPrefix>sort</mat-icon>\r
      <mat-select [formControl]="sortControl">\r
        @for (opt of sortOptions; track opt.value) {\r
          <mat-option [value]="opt.value">{{ opt.label }}</mat-option>\r
        }\r
      </mat-select>\r
    </mat-form-field>\r
\r
    <mat-form-field appearance="outline" class="status-field">\r
      <mat-label>Statut</mat-label>\r
      <mat-icon matPrefix>filter_list</mat-icon>\r
      <mat-select [formControl]="statusControl">\r
        <mat-option value="all">Toutes</mat-option>\r
        <mat-option value="active">Actives</mat-option>\r
        <mat-option value="inactive">Inactives</mat-option>\r
      </mat-select>\r
    </mat-form-field>\r
  </mat-card>\r
\r
  <!-- \u2500\u2500 Table Card \u2500\u2500 -->\r
  <mat-card class="table-card">\r
\r
    @if (reloading()) {\r
      <mat-progress-bar mode="indeterminate" class="reload-bar"></mat-progress-bar>\r
    }\r
\r
    @if (loading()) {\r
      <div class="skeleton-table">\r
        @for (row of skeletonRows; track $index) {\r
          <div class="skel-row">\r
            <div class="skel-block skel-logo-cell"></div>\r
            <div class="skel-name-col">\r
              <div class="skel-line skel-wide"></div>\r
              <div class="skel-line skel-narrow"></div>\r
            </div>\r
            <div class="skel-line skel-phone-line"></div>\r
            <div class="skel-badge-wrap">\r
              <div class="skel-line skel-badge-line"></div>\r
            </div>\r
            <div class="skel-line skel-date-line"></div>\r
            <div class="skel-actions-wrap">\r
              <div class="skel-block skel-action-btn"></div>\r
              <div class="skel-block skel-action-btn"></div>\r
              <div class="skel-block skel-action-btn"></div>\r
            </div>\r
          </div>\r
        }\r
      </div>\r
\r
    } @else if (error()) {\r
      <div class="empty-state error-state">\r
        <div class="empty-icon-wrap error-icon-wrap">\r
          <mat-icon>cloud_off</mat-icon>\r
        </div>\r
        <h3>Erreur de chargement</h3>\r
        <p>{{ error() }}</p>\r
        <button mat-flat-button color="primary" (click)="loadShops(true)">\r
          <mat-icon>refresh</mat-icon> R\xE9essayer\r
        </button>\r
      </div>\r
\r
    } @else if (!shops().length) {\r
      <div class="empty-state">\r
        <div class="empty-icon-wrap">\r
          <mat-icon>store_mall_directory</mat-icon>\r
        </div>\r
        <h3>Aucune boutique trouv\xE9e</h3>\r
        <p>Essayez de modifier vos crit\xE8res de recherche.</p>\r
      </div>\r
\r
    } @else {\r
\r
      <!-- \u2500\u2500 Cards grid (mobile / card mode) \u2500\u2500 -->\r
      @if (viewMode() === 'cards') {\r
        <div class="shop-cards-grid">\r
          @for (shop of shops(); track shop.id) {\r
            <div class="shop-card">\r
              <div class="shop-card-header">\r
                <div class="shop-logo" [style.background]="shop.coverColor + '22'">\r
                  @if (isUrl(shop.logo)) {\r
                    <img [src]="shop.logo" [alt]="shop.name" class="logo-img" />\r
                  } @else {\r
                    <span class="logo-emoji">{{ shop.logo || '\u{1F3EA}' }}</span>\r
                  }\r
                </div>\r
                <div class="shop-card-identity">\r
                  <span class="shop-name">{{ shop.name }}</span>\r
                  <span class="shop-slug">/{{ shop.slug }}</span>\r
                </div>\r
                <span class="status-badge"\r
                  [class.active]="shop.status === 'active'"\r
                  [class.inactive]="shop.status !== 'active'">\r
                  <span class="status-dot"></span>\r
                  {{ shop.status === 'active' ? 'Active' : 'Inactive' }}\r
                </span>\r
              </div>\r
              <div class="shop-card-meta">\r
                <span class="meta-item">\r
                  <mat-icon>phone</mat-icon>{{ shop.phone }}\r
                </span>\r
                <span class="meta-item">\r
                  <mat-icon>inventory_2</mat-icon>{{ shop.productCount }} produits\r
                </span>\r
                <span class="meta-item">\r
                  <mat-icon>event</mat-icon>{{ shop.createdAt | date:'dd/MM/yy' }}\r
                </span>\r
              </div>\r
              <div class="shop-card-actions">\r
                <button mat-icon-button\r
                  [matTooltip]="shop.isActive ? 'Masquer du catalogue public' : 'Afficher dans le catalogue public'"\r
                  [disabled]="togglingVisibilityId() === shop.id"\r
                  [style.color]="shop.isActive ? '#22c55e' : '#9ca3af'"\r
                  (click)="toggleVisibility(shop)">\r
                  <mat-icon>{{ shop.isActive ? 'visibility' : 'visibility_off' }}</mat-icon>\r
                </button>\r
                <button mat-icon-button\r
                  [matTooltip]="shop.banned ? 'R\xE9activer le compte' : 'Suspendre le compte'"\r
                  [disabled]="togglingBanId() === shop.id"\r
                  [style.color]="shop.banned ? '#ef4444' : '#9ca3af'"\r
                  (click)="toggleBan(shop)">\r
                  <mat-icon>{{ shop.banned ? 'lock' : 'lock_open' }}</mat-icon>\r
                </button>\r
                <button mat-icon-button [style.color]="'#25D366'"\r
                  matTooltip="WhatsApp" (click)="openWhatsApp(shop)">\r
                  <mat-icon>chat</mat-icon>\r
                </button>\r
                <button mat-icon-button\r
                  [matTooltip]="copiedId() === shop.id ? 'Copi\xE9 !' : 'Copier le lien'"\r
                  (click)="copyLink(shop)">\r
                  <mat-icon [style.color]="copiedId() === shop.id ? '#10b981' : null">\r
                    {{ copiedId() === shop.id ? 'check_circle' : 'link' }}\r
                  </mat-icon>\r
                </button>\r
                <button mat-icon-button matTooltip="Voir boutique" (click)="openPublicShop(shop)">\r
                  <mat-icon>open_in_new</mat-icon>\r
                </button>\r
                <button mat-icon-button color="primary"\r
                  matTooltip="D\xE9tails" (click)="openDetail(shop)">\r
                  <mat-icon>info_outline</mat-icon>\r
                </button>\r
              </div>\r
            </div>\r
          }\r
        </div>\r
\r
      <!-- \u2500\u2500 Table view \u2500\u2500 -->\r
      } @else {\r
        <div class="table-wrapper">\r
          <table mat-table [dataSource]="shops()" class="shops-table">\r
\r
            <!-- Logo -->\r
            <ng-container matColumnDef="logo">\r
              <th mat-header-cell *matHeaderCellDef></th>\r
              <td mat-cell *matCellDef="let shop">\r
                <div class="shop-logo" [style.background]="shop.coverColor + '22'">\r
                  @if (isUrl(shop.logo)) {\r
                    <img [src]="shop.logo" [alt]="shop.name" class="logo-img" />\r
                  } @else {\r
                    <span class="logo-emoji">{{ shop.logo || '\u{1F3EA}' }}</span>\r
                  }\r
                </div>\r
              </td>\r
            </ng-container>\r
\r
            <!-- Nom & Slug -->\r
            <ng-container matColumnDef="name">\r
              <th mat-header-cell *matHeaderCellDef>Boutique</th>\r
              <td mat-cell *matCellDef="let shop">\r
                <span class="shop-name">{{ shop.name }}</span>\r
                <span class="shop-slug">/{{ shop.slug }}</span>\r
              </td>\r
            </ng-container>\r
\r
            <!-- T\xE9l\xE9phone -->\r
            <ng-container matColumnDef="phone">\r
              <th mat-header-cell *matHeaderCellDef>T\xE9l\xE9phone</th>\r
              <td mat-cell *matCellDef="let shop" class="phone-cell">{{ shop.phone }}</td>\r
            </ng-container>\r
\r
            <!-- Produits -->\r
            <ng-container matColumnDef="products">\r
              <th mat-header-cell *matHeaderCellDef>Produits</th>\r
              <td mat-cell *matCellDef="let shop">\r
                <span class="product-badge" [class.badge-zero]="shop.productCount === 0">\r
                  {{ shop.productCount }}\r
                </span>\r
              </td>\r
            </ng-container>\r
\r
            <!-- Statut -->\r
            <ng-container matColumnDef="status">\r
              <th mat-header-cell *matHeaderCellDef>Statut</th>\r
              <td mat-cell *matCellDef="let shop">\r
                <span class="status-badge"\r
                  [class.active]="shop.status === 'active'"\r
                  [class.inactive]="shop.status !== 'active'">\r
                  <span class="status-dot"></span>\r
                  {{ shop.status === 'active' ? 'Active' : 'Inactive' }}\r
                </span>\r
              </td>\r
            </ng-container>\r
\r
            <!-- Date de cr\xE9ation -->\r
            <ng-container matColumnDef="createdAt">\r
              <th mat-header-cell *matHeaderCellDef>Cr\xE9\xE9 le</th>\r
              <td mat-cell *matCellDef="let shop" class="date-cell">\r
                {{ shop.createdAt | date:'dd/MM/yyyy' }}\r
              </td>\r
            </ng-container>\r
\r
            <!-- Actions -->\r
            <ng-container matColumnDef="actions">\r
              <th mat-header-cell *matHeaderCellDef class="actions-th">Actions</th>\r
              <td mat-cell *matCellDef="let shop">\r
                <div class="actions-cell">\r
                  <button mat-icon-button\r
                    [matTooltip]="shop.isActive ? 'Masquer du catalogue public' : 'Afficher dans le catalogue public'"\r
                    [disabled]="togglingVisibilityId() === shop.id"\r
                    [style.color]="shop.isActive ? '#22c55e' : '#9ca3af'"\r
                    (click)="toggleVisibility(shop)">\r
                    <mat-icon>{{ shop.isActive ? 'visibility' : 'visibility_off' }}</mat-icon>\r
                  </button>\r
                  <button mat-icon-button\r
                    [matTooltip]="shop.banned ? 'R\xE9activer le compte' : 'Suspendre le compte'"\r
                    [disabled]="togglingBanId() === shop.id"\r
                    [style.color]="shop.banned ? '#ef4444' : '#9ca3af'"\r
                    (click)="toggleBan(shop)">\r
                    <mat-icon>{{ shop.banned ? 'lock' : 'lock_open' }}</mat-icon>\r
                  </button>\r
                  <button mat-icon-button [style.color]="'#25D366'"\r
                    matTooltip="Ouvrir WhatsApp" (click)="openWhatsApp(shop)">\r
                    <mat-icon>chat</mat-icon>\r
                  </button>\r
                  <button mat-icon-button\r
                    [matTooltip]="copiedId() === shop.id ? 'Lien copi\xE9 !' : 'Copier le lien'"\r
                    (click)="copyLink(shop)">\r
                    <mat-icon [style.color]="copiedId() === shop.id ? '#10b981' : null">\r
                      {{ copiedId() === shop.id ? 'check_circle' : 'link' }}\r
                    </mat-icon>\r
                  </button>\r
                  <button mat-icon-button matTooltip="Voir la boutique"\r
                    (click)="openPublicShop(shop)">\r
                    <mat-icon>open_in_new</mat-icon>\r
                  </button>\r
                  <button mat-icon-button color="primary"\r
                    matTooltip="D\xE9tails de la boutique" (click)="openDetail(shop)">\r
                    <mat-icon>info_outline</mat-icon>\r
                  </button>\r
                </div>\r
              </td>\r
            </ng-container>\r
\r
            <tr mat-header-row *matHeaderRowDef="displayedColumns; sticky: true"></tr>\r
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="shop-row"></tr>\r
          </table>\r
        </div>\r
      }\r
\r
      <mat-paginator\r
        [length]="totalItems()"\r
        [pageIndex]="currentPage()"\r
        [pageSize]="pageSize()"\r
        [pageSizeOptions]="[5, 10, 25, 50]"\r
        showFirstLastButtons\r
        (page)="onPageChange($event)"\r
        class="table-paginator">\r
      </mat-paginator>\r
    }\r
\r
  </mat-card>\r
</div>\r
`, styles: ['/* src/app/features/admin/shops/admin-shops.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.admin-shops-page {\n  padding: 28px 24px;\n  max-width: 1400px;\n  margin: 0 auto;\n}\n.page-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 28px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.page-icon {\n  width: 52px;\n  height: 52px;\n  border-radius: 16px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--cover-color, #6366f1),\n      color-mix(in srgb, var(--cover-color, #6366f1) 70%, white));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--cover-color, #6366f1) 35%, transparent);\n}\n.page-icon mat-icon {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.page-title {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 700;\n  color: #1a1a2e;\n}\n.page-subtitle {\n  margin: 3px 0 0;\n  font-size: 13px;\n  color: #9ca3af;\n}\n.header-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.total-badge {\n  background: #eef2ff;\n  color: #6366f1;\n  font-size: 13px;\n  font-weight: 600;\n  padding: 6px 16px;\n  border-radius: 20px;\n  border: 1px solid #e0e7ff;\n}\n.view-toggle {\n  display: flex !important;\n  gap: 2px;\n  background: #f0f0f8 !important;\n  border-radius: 10px;\n  padding: 3px;\n}\n.view-toggle button {\n  width: 34px !important;\n  height: 34px !important;\n  line-height: 1 !important;\n  border-radius: 7px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 0 !important;\n  transition: background 0.15s, box-shadow 0.15s;\n}\n.view-toggle button mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af !important;\n  transition: color 0.15s;\n}\n.view-toggle button.active-view {\n  background: #fff !important;\n  box-shadow: 0 1px 6px rgba(99, 102, 241, 0.15) !important;\n}\n.view-toggle button.active-view mat-icon {\n  color: #6366f1 !important;\n}\n.view-toggle button:hover:not(.active-view) mat-icon {\n  color: #6b7280 !important;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  gap: 16px;\n  margin-bottom: 20px;\n}\n.stat-card {\n  border-radius: 16px !important;\n  padding: 20px !important;\n  display: flex !important;\n  align-items: center;\n  gap: 16px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06) !important;\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.stat-card:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.1) !important;\n}\n.stat-icon-wrap {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.stat-icon-wrap mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.stat-body {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n.stat-value {\n  font-size: 28px;\n  font-weight: 700;\n  line-height: 1.1;\n  color: #1a1a2e;\n}\n.stat-label {\n  font-size: 12px;\n  color: #9ca3af;\n  font-weight: 500;\n  margin-top: 4px;\n}\n.stat-sub {\n  font-size: 11px;\n  color: #d1d5db;\n  margin-top: 2px;\n  font-weight: 500;\n}\n@keyframes shimmer {\n  0% {\n    background-position: -600px 0;\n  }\n  100% {\n    background-position: 600px 0;\n  }\n}\n.stat-card-skel {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 20px;\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);\n  min-height: 92px;\n}\n.skel-block {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.skel-text-col {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  flex: 1;\n}\n.skel-line {\n  background:\n    linear-gradient(\n      90deg,\n      #f0f0f0 25%,\n      #e4e4e4 50%,\n      #f0f0f0 75%);\n  background-size: 1200px 100%;\n  animation: shimmer 1.4s infinite linear;\n  border-radius: 6px;\n  height: 12px;\n}\n.skel-icon-block {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n}\n.skel-wide {\n  width: 55%;\n}\n.skel-narrow {\n  width: 35%;\n}\n.skeleton-table {\n  padding: 8px 0;\n}\n.skel-row {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  padding: 14px 24px;\n  border-bottom: 1px solid #f5f5f5;\n}\n.skel-logo-cell {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n}\n.skel-name-col {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.skel-phone-line {\n  width: 110px;\n}\n.skel-badge-wrap {\n  width: 50px;\n}\n.skel-badge-line {\n  width: 100%;\n  height: 26px;\n  border-radius: 14px;\n}\n.skel-date-line {\n  width: 80px;\n}\n.skel-actions-wrap {\n  display: flex;\n  gap: 6px;\n}\n.skel-action-btn {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n}\n.filters-card {\n  border-radius: 16px !important;\n  padding: 16px 20px !important;\n  margin-bottom: 16px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05) !important;\n  display: flex !important;\n  flex-direction: row !important;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n}\n.search-field {\n  flex: 1;\n  min-width: 240px;\n}\n.sort-field {\n  min-width: 200px;\n}\n.status-field {\n  min-width: 160px;\n}\n.table-card {\n  border-radius: 16px !important;\n  overflow: hidden;\n  padding: 0 !important;\n  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.07) !important;\n}\n.reload-bar {\n  height: 3px;\n}\n.table-wrapper {\n  overflow-x: auto;\n}\n.shops-table {\n  width: 100%;\n  min-width: 660px;\n}\n.shops-table th.mat-header-cell {\n  background: #f8f9ff;\n  color: #9ca3af;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  padding: 14px 16px;\n  border-bottom: 2px solid #f0f0f8;\n  white-space: nowrap;\n}\n.shops-table td.mat-cell {\n  padding: 12px 16px;\n  border-bottom: 1px solid #f8f8f8;\n  vertical-align: middle;\n}\n.shops-table .shop-row {\n  transition: background 0.15s;\n}\n.shops-table .shop-row:hover {\n  background: #fafaff;\n}\n.shops-table .shop-row:last-child td.mat-cell {\n  border-bottom: none;\n}\n.shop-logo {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.logo-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 12px;\n}\n.logo-emoji {\n  font-size: 22px;\n  line-height: 1;\n}\n.shop-name {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n}\n.shop-slug {\n  display: block;\n  font-size: 11px;\n  color: #9ca3af;\n  font-family: "Courier New", monospace;\n  margin-top: 2px;\n}\n.phone-cell {\n  font-size: 13px;\n  color: #6b7280;\n  white-space: nowrap;\n}\n.date-cell {\n  font-size: 13px;\n  color: #9ca3af;\n  white-space: nowrap;\n}\n.product-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 700;\n  background: #d1fae5;\n  color: #065f46;\n  letter-spacing: 0.2px;\n}\n.product-badge.badge-zero {\n  background: #f3f4f6;\n  color: #d1d5db;\n}\n.actions-th {\n  text-align: right;\n}\n.actions-cell {\n  display: flex;\n  gap: 2px;\n  justify-content: flex-end;\n}\n.empty-state {\n  text-align: center;\n  padding: 64px 24px;\n}\n.empty-state h3 {\n  font-size: 16px;\n  color: #374151;\n  margin: 14px 0 8px;\n}\n.empty-state p {\n  font-size: 14px;\n  color: #9ca3af;\n  margin: 0 0 24px;\n}\n.empty-icon-wrap {\n  width: 76px;\n  height: 76px;\n  border-radius: 50%;\n  background: #f3f4f6;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto;\n}\n.empty-icon-wrap mat-icon {\n  font-size: 38px;\n  width: 38px;\n  height: 38px;\n  color: #d1d5db;\n}\n.error-icon-wrap {\n  background: #fef2f2;\n}\n.error-icon-wrap mat-icon {\n  color: #fca5a5;\n}\n.table-paginator {\n  border-top: 1px solid #f3f4f6;\n}\n.status-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n}\n.status-badge.active {\n  background: #dcfce7;\n  color: #16a34a;\n}\n.status-badge.inactive {\n  background: #f3f4f6;\n  color: #9ca3af;\n}\n.status-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  flex-shrink: 0;\n}\n.shop-cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 16px;\n  padding: 20px;\n}\n.shop-card {\n  border: 1px solid #f0f0f8;\n  border-radius: 16px;\n  padding: 16px;\n  background: #fff;\n  transition: transform 0.18s, box-shadow 0.18s;\n}\n.shop-card:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.09);\n}\n.shop-card-header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.shop-card-identity {\n  flex: 1;\n  min-width: 0;\n}\n.shop-card-identity .shop-name {\n  font-size: 14px;\n}\n.shop-card-identity .shop-slug {\n  font-size: 11px;\n}\n.shop-card-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 14px;\n  margin-bottom: 12px;\n}\n.meta-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: #6b7280;\n}\n.meta-item mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.shop-card-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 2px;\n  border-top: 1px solid #f5f5f5;\n  padding-top: 8px;\n  margin-top: 4px;\n}\n@media (max-width: 768px) {\n  .admin-shops-page {\n    padding: 16px 12px;\n  }\n  .page-title {\n    font-size: 18px;\n  }\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .stat-value {\n    font-size: 22px;\n  }\n  .filters-card {\n    flex-direction: column;\n  }\n  .search-field,\n  .sort-field,\n  .status-field {\n    min-width: 100%;\n    width: 100%;\n  }\n  .shop-cards-grid {\n    grid-template-columns: 1fr;\n    padding: 12px;\n    gap: 10px;\n  }\n}\n@media (max-width: 480px) {\n  .stats-grid {\n    grid-template-columns: 1fr 1fr;\n    gap: 10px;\n  }\n  .page-icon {\n    width: 42px;\n    height: 42px;\n    border-radius: 12px;\n  }\n}\n/*# sourceMappingURL=admin-shops.component.css.map */\n'] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminShopsComponent, { className: "AdminShopsComponent", filePath: "src/app/features/admin/shops/admin-shops.component.ts", lineNumber: 41 });
})();
export {
  AdminShopsComponent
};
//# debugId=18be032a-13f6-5c63-9668-1f1a3a31777a
//# sourceMappingURL=chunk-M7C4U224.js.map
