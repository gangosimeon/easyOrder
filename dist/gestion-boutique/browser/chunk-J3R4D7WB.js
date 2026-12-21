import {
  ProductDetailModalComponent
} from "./chunk-E6PBJ4PF.js";
import {
  GeststockSyncService
} from "./chunk-DRPI5LYX.js";
import {
  GeststockLinkService
} from "./chunk-DRWHOUHW.js";
import {
  productShareUrl,
  shareLink
} from "./chunk-UCWV5CPY.js";
import "./chunk-BZ5YEMDW.js";
import {
  takeUntilDestroyed,
  toSignal
} from "./chunk-Z5BC34SG.js";
import "./chunk-AEACJT2T.js";
import {
  CategoryService,
  ProductService
} from "./chunk-RZMEMERV.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-ICJ2UY22.js";
import {
  UploadService
} from "./chunk-RB27CZUW.js";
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
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from "./chunk-4I7Z42KS.js";
import {
  MatError,
  MatFormField,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatLabel,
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
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxLengthValidator,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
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
  MatRippleModule
} from "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-ZYXMN233.js";
import {
  CommonModule,
  DatePipe
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Inject,
  ViewChild,
  catchError,
  computed,
  inject,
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
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/models/product.model.ts
var PRODUCT_UNITS = [
  "pi\xE8ce",
  "kg",
  "g",
  "litre",
  "cl",
  "sachet",
  "bo\xEEte",
  "paquet",
  "lot",
  "douzaine",
  "complet",
  "m\xE8tre"
];
var PRODUCT_EMOJIS = [
  "\u{1F6CD}\uFE0F",
  "\u{1F958}",
  "\u{1F33E}",
  "\u{1F969}",
  "\u{1F41F}",
  "\u{1F966}",
  "\u{1F345}",
  "\u{1F9C5}",
  "\u{1F9C4}",
  "\u{1F33D}",
  "\u{1F950}",
  "\u{1F35E}",
  "\u{1F9C3}",
  "\u{1F4A7}",
  "\u{1F964}",
  "\u2615",
  "\u{1F375}",
  "\u{1FAD9}",
  "\u{1F9F4}",
  "\u{1F48A}",
  "\u{1F4F1}",
  "\u{1F4A1}",
  "\u{1F50C}",
  "\u{1F527}",
  "\u{1F3E0}",
  "\u{1F454}",
  "\u{1F457}",
  "\u{1F9F5}",
  "\u{1F392}",
  "\u{1F331}",
  "\u{1F404}",
  "\u{1F410}",
  "\u{1F413}",
  "\u{1F95A}",
  "\u{1F9C0}",
  "\u{1FAD2}",
  "\u{1F36F}",
  "\u{1F33F}",
  "\u{1FAB4}",
  "\u26A1"
];

// src/app/features/integrations/geststock/geststock-match-product-dialog.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function GeststockMatchProductDialogComponent_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Aucun produit GestStock ne correspond \xE0 cette recherche.");
    \u0275\u0275elementEnd();
  }
}
function GeststockMatchProductDialogComponent_Conditional_11_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("D\xE9j\xE0 associ\xE9 \xE0 \xAB ", item_r2.matchedProduct.name, " \xBB");
  }
}
function GeststockMatchProductDialogComponent_Conditional_11_For_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1, "Cat\xE9gorie pas encore synchronis\xE9e : attendez la synchronisation ou rapprochez la cat\xE9gorie");
    \u0275\u0275elementEnd();
  }
}
function GeststockMatchProductDialogComponent_Conditional_11_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function GeststockMatchProductDialogComponent_Conditional_11_For_3_Template_button_click_0_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.select(item_r2));
    });
    \u0275\u0275elementStart(1, "span", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, GeststockMatchProductDialogComponent_Conditional_11_For_3_Conditional_5_Template, 2, 1, "span", 15)(6, GeststockMatchProductDialogComponent_Conditional_11_For_3_Conditional_6_Template, 2, 0, "span", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r2.selected()?.id === item_r2.id);
    \u0275\u0275property("disabled", !!item_r2.matchedProduct || !item_r2.categoryName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r2.sku, " \xB7 ", ctx_r2.fmt(item_r2.referencePrice));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r2.matchedProduct ? 5 : !item_r2.categoryName ? 6 : -1);
  }
}
function GeststockMatchProductDialogComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GeststockMatchProductDialogComponent_Conditional_11_Conditional_0_Template, 2, 0, "p", 1);
    \u0275\u0275elementStart(1, "div", 10);
    \u0275\u0275repeaterCreate(2, GeststockMatchProductDialogComponent_Conditional_11_For_3_Template, 7, 7, "button", 11, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const items_r4 = ctx;
    \u0275\u0275conditional(items_r4.length === 0 ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(items_r4);
  }
}
function GeststockMatchProductDialogComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "h3");
    \u0275\u0275text(2, "Ce qui va changer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "table")(4, "thead")(5, "tr");
    \u0275\u0275element(6, "th");
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Actuel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "GestStock");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "tbody")(12, "tr")(13, "th");
    \u0275\u0275text(14, "Nom");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "tr")(20, "th");
    \u0275\u0275text(21, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "td");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "tr")(27, "th");
    \u0275\u0275text(28, "Unit\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "td");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "td");
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "tr")(34, "th");
    \u0275\u0275text(35, "Cat\xE9gorie");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "td");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "td");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "tr")(41, "th");
    \u0275\u0275text(42, "Prix");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "td");
    \u0275\u0275text(44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "td");
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(47, "p", 16);
    \u0275\u0275text(48, " Le prix vendu sera celui valid\xE9 dans GestStock : tant qu'aucun prix n'est valid\xE9, ce produit ne peut pas \xEAtre command\xE9. Le stock viendra de GestStock. Votre photo est conserv\xE9e ; la fiche import\xE9e de GestStock, si elle existe, est masqu\xE9e (pas supprim\xE9e). ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r5 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275textInterpolate(ctx_r2.data.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.data.product.description || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.description || "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.data.product.unit || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.unit);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.data.categoryName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r5.categoryName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.fmt(ctx_r2.data.product.price));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.fmt(c_r5.referencePrice), " (r\xE9f\xE9rence)");
  }
}
function GeststockMatchProductDialogComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error());
  }
}
var GeststockMatchProductDialogComponent = class _GeststockMatchProductDialogComponent {
  constructor() {
    this.sync = inject(GeststockSyncService);
    this.dialogRef = inject(MatDialogRef);
    this.data = inject(MAT_DIALOG_DATA);
    this.query = new FormControl(this.data.product.name.slice(0, 100), { nonNullable: true });
    this.queryValue = toSignal(this.query.valueChanges, { initialValue: this.query.value });
    this.results = signal(
      null,
      ...ngDevMode ? [{ debugName: "results" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selected = signal(
      null,
      ...ngDevMode ? [{ debugName: "selected" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searching = signal(
      false,
      ...ngDevMode ? [{ debugName: "searching" }] : (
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
    this.error = signal(
      null,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lastQuery = "";
  }
  canSearch() {
    const length = Array.from(this.queryValue().trim()).length;
    return length >= 2 && length <= 100;
  }
  search() {
    if (!this.canSearch() || this.searching())
      return;
    const q = this.query.value.trim();
    this.searching.set(true);
    this.error.set(null);
    this.selected.set(null);
    this.sync.searchProductsToMatch(q).subscribe({
      next: ({ items }) => {
        this.searching.set(false);
        this.lastQuery = q;
        this.results.set(items);
      },
      error: (err) => {
        this.searching.set(false);
        this.showError(err, "La recherche a \xE9chou\xE9. R\xE9essayez.");
      }
    });
  }
  select(item) {
    if (item.matchedProduct || !item.categoryName)
      return;
    this.selected.set(item);
  }
  confirm() {
    const candidate = this.selected();
    if (!candidate || this.matching())
      return;
    this.matching.set(true);
    this.error.set(null);
    this.sync.matchProduct(this.data.product.id, candidate.id, this.lastQuery).subscribe({
      next: (result) => this.dialogRef.close(result),
      error: (err) => {
        this.matching.set(false);
        this.showError(err, "L\u2019association a \xE9chou\xE9. R\xE9essayez.");
      }
    });
  }
  close() {
    this.dialogRef.close();
  }
  fmt(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  showError(err, fallback) {
    const message = err?.error?.message;
    this.error.set(typeof message === "string" && message ? message : fallback);
  }
  static {
    this.\u0275fac = function GeststockMatchProductDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockMatchProductDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GeststockMatchProductDialogComponent, selectors: [["app-geststock-match-product-dialog"]], decls: 21, vars: 8, consts: [["mat-dialog-title", ""], [1, "muted"], [1, "search"], ["maxlength", "100", "placeholder", "Nom ou r\xE9f\xE9rence", "aria-label", "Recherche GestStock", 1, "search-input", 3, "keydown.enter", "formControl"], ["mat-stroked-button", "", "type", "button", "data-test", "search", 3, "click", "disabled"], ["data-test", "match-diff", 1, "diff"], ["role", "alert", "data-test", "match-error", 1, "err"], ["align", "end"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "button", "data-test", "confirm-match", 3, "click", "disabled"], [1, "candidates"], ["type", "button", "data-test", "candidate", 1, "candidate", 3, "selected", "disabled"], ["type", "button", "data-test", "candidate", 1, "candidate", 3, "click", "disabled"], [1, "c-name"], [1, "c-meta"], [1, "c-why"], [1, "note"]], template: function GeststockMatchProductDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "h2", 0);
        \u0275\u0275text(1, "Associer \xE0 un produit GestStock");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "mat-dialog-content")(3, "p", 1);
        \u0275\u0275text(4, "Cherchez le produit correspondant dans GestStock (nom ou r\xE9f\xE9rence).");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 2)(6, "input", 3);
        \u0275\u0275controlCreate();
        \u0275\u0275listener("keydown.enter", function GeststockMatchProductDialogComponent_Template_input_keydown_enter_6_listener() {
          return ctx.search();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 4);
        \u0275\u0275listener("click", function GeststockMatchProductDialogComponent_Template_button_click_7_listener() {
          return ctx.search();
        });
        \u0275\u0275elementStart(8, "mat-icon");
        \u0275\u0275text(9, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(11, GeststockMatchProductDialogComponent_Conditional_11_Template, 4, 1);
        \u0275\u0275conditionalCreate(12, GeststockMatchProductDialogComponent_Conditional_12_Template, 49, 10, "div", 5);
        \u0275\u0275conditionalCreate(13, GeststockMatchProductDialogComponent_Conditional_13_Template, 2, 1, "p", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "mat-dialog-actions", 7)(15, "button", 8);
        \u0275\u0275listener("click", function GeststockMatchProductDialogComponent_Template_button_click_15_listener() {
          return ctx.close();
        });
        \u0275\u0275text(16, "Annuler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "button", 9);
        \u0275\u0275listener("click", function GeststockMatchProductDialogComponent_Template_button_click_17_listener() {
          return ctx.confirm();
        });
        \u0275\u0275elementStart(18, "mat-icon");
        \u0275\u0275text(19, "link");
        \u0275\u0275elementEnd();
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_4_0;
        let tmp_5_0;
        \u0275\u0275advance(6);
        \u0275\u0275property("formControl", ctx.query);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275property("disabled", !ctx.canSearch() || ctx.searching());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.searching() ? "Recherche\u2026" : "Rechercher", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_4_0 = ctx.results()) ? 11 : -1, tmp_4_0);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_5_0 = ctx.selected()) ? 12 : -1, tmp_5_0);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 13 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", !ctx.selected() || ctx.matching());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.matching() ? "Association\u2026" : "Associer", " ");
      }
    }, dependencies: [MatDialogModule, MatDialogTitle, MatDialogActions, MatDialogContent, MatButtonModule, MatButton, MatIconModule, MatIcon, ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, FormControlDirective], styles: ["\n.muted[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-size: 0.9rem;\n}\n.search[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin: 8px 0 12px;\n}\n.search-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 44px;\n  padding: 0 12px;\n  font: inherit;\n  font-size: 0.95rem;\n  background: var(--%NS%input-bg);\n  border: 1px solid var(--%NS%input-border);\n  border-radius: var(--%NS%input-radius);\n  transition: var(--%NS%input-transition);\n}\n.search-input[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover);\n}\n.search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--%NS%input-border-focus);\n  box-shadow: var(--%NS%input-focus-ring);\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder);\n}\n.candidates[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  max-height: 240px;\n  overflow: auto;\n}\n.candidate[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  text-align: left;\n  background: #f5f5f5;\n  border: 2px solid transparent;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n}\n.candidate[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.candidate.selected[_ngcontent-%COMP%] {\n  border-color: #1a73e8;\n  background: #e8f0fe;\n}\n.c-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.c-meta[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #4b5563;\n}\n.c-why[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #b45309;\n}\n.diff[_ngcontent-%COMP%] {\n  margin-top: 14px;\n}\n.diff[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  margin: 0 0 6px;\n}\n.diff[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.88rem;\n}\n.diff[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.diff[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 4px 6px;\n  border-bottom: 1px solid #e5e7eb;\n  vertical-align: top;\n}\n.diff[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #6b7280;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.note[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: #92400e;\n  background: #fffbeb;\n  border-radius: 6px;\n  padding: 8px 10px;\n  margin: 10px 0 0;\n}\n.err[_ngcontent-%COMP%] {\n  color: #b71c1c;\n  background: #fdecea;\n  border-radius: 6px;\n  padding: 8px 12px;\n}\n/*# sourceMappingURL=geststock-match-product-dialog.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockMatchProductDialogComponent, [{
    type: Component,
    args: [{ selector: "app-geststock-match-product-dialog", standalone: true, imports: [MatDialogModule, MatButtonModule, MatIconModule, ReactiveFormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <h2 mat-dialog-title>Associer \xE0 un produit GestStock</h2>
    <mat-dialog-content>
      <p class="muted">Cherchez le produit correspondant dans GestStock (nom ou r\xE9f\xE9rence).</p>
      <div class="search">
        <input class="search-input" [formControl]="query" (keydown.enter)="search()" maxlength="100" placeholder="Nom ou r\xE9f\xE9rence" aria-label="Recherche GestStock" />
        <button mat-stroked-button type="button" data-test="search" (click)="search()" [disabled]="!canSearch() || searching()">
          <mat-icon>search</mat-icon> {{ searching() ? 'Recherche\u2026' : 'Rechercher' }}
        </button>
      </div>

      @if (results(); as items) {
        @if (items.length === 0) {
          <p class="muted">Aucun produit GestStock ne correspond \xE0 cette recherche.</p>
        }
        <div class="candidates">
          @for (item of items; track item.id) {
            <button type="button" class="candidate" data-test="candidate"
              [class.selected]="selected()?.id === item.id"
              [disabled]="!!item.matchedProduct || !item.categoryName"
              (click)="select(item)">
              <span class="c-name">{{ item.name }}</span>
              <span class="c-meta">{{ item.sku }} \xB7 {{ fmt(item.referencePrice) }}</span>
              @if (item.matchedProduct) {
                <span class="c-why">D\xE9j\xE0 associ\xE9 \xE0 \xAB {{ item.matchedProduct.name }} \xBB</span>
              } @else if (!item.categoryName) {
                <span class="c-why">Cat\xE9gorie pas encore synchronis\xE9e : attendez la synchronisation ou rapprochez la cat\xE9gorie</span>
              }
            </button>
          }
        </div>
      }

      @if (selected(); as c) {
        <div class="diff" data-test="match-diff">
          <h3>Ce qui va changer</h3>
          <table>
            <thead><tr><th></th><th>Actuel</th><th>GestStock</th></tr></thead>
            <tbody>
              <tr><th>Nom</th><td>{{ data.product.name }}</td><td>{{ c.name }}</td></tr>
              <tr><th>Description</th><td>{{ data.product.description || '\u2014' }}</td><td>{{ c.description || '\u2014' }}</td></tr>
              <tr><th>Unit\xE9</th><td>{{ data.product.unit || '\u2014' }}</td><td>{{ c.unit }}</td></tr>
              <tr><th>Cat\xE9gorie</th><td>{{ data.categoryName }}</td><td>{{ c.categoryName }}</td></tr>
              <tr><th>Prix</th><td>{{ fmt(data.product.price) }}</td><td>{{ fmt(c.referencePrice) }} (r\xE9f\xE9rence)</td></tr>
            </tbody>
          </table>
          <p class="note">
            Le prix vendu sera celui valid\xE9 dans GestStock : tant qu'aucun prix n'est valid\xE9, ce produit ne peut pas \xEAtre
            command\xE9. Le stock viendra de GestStock. Votre photo est conserv\xE9e ; la fiche import\xE9e de GestStock, si elle
            existe, est masqu\xE9e (pas supprim\xE9e).
          </p>
        </div>
      }

      @if (error()) {
        <p class="err" role="alert" data-test="match-error">{{ error() }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-stroked-button type="button" (click)="close()">Annuler</button>
      <button mat-flat-button color="primary" type="button" data-test="confirm-match"
        [disabled]="!selected() || matching()" (click)="confirm()">
        <mat-icon>link</mat-icon> {{ matching() ? 'Association\u2026' : 'Associer' }}
      </button>
    </mat-dialog-actions>
  `, styles: ["/* angular:styles/component:scss;c720683bf1b70609;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\integrations\\geststock\\geststock-match-product-dialog.component.ts */\n.muted {\n  color: #6b7280;\n  font-size: 0.9rem;\n}\n.search {\n  display: flex;\n  gap: 8px;\n  margin: 8px 0 12px;\n}\n.search-input {\n  flex: 1;\n  min-height: 44px;\n  padding: 0 12px;\n  font: inherit;\n  font-size: 0.95rem;\n  background: var(--input-bg);\n  border: 1px solid var(--input-border);\n  border-radius: var(--input-radius);\n  transition: var(--input-transition);\n}\n.search-input:hover {\n  border-color: var(--input-border-hover);\n}\n.search-input:focus {\n  outline: none;\n  border-color: var(--input-border-focus);\n  box-shadow: var(--input-focus-ring);\n}\n.search-input::placeholder {\n  color: var(--input-placeholder);\n}\n.candidates {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  max-height: 240px;\n  overflow: auto;\n}\n.candidate {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  text-align: left;\n  background: #f5f5f5;\n  border: 2px solid transparent;\n  border-radius: 8px;\n  padding: 8px 10px;\n  cursor: pointer;\n}\n.candidate:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.candidate.selected {\n  border-color: #1a73e8;\n  background: #e8f0fe;\n}\n.c-name {\n  font-weight: 600;\n}\n.c-meta {\n  font-size: 0.85rem;\n  color: #4b5563;\n}\n.c-why {\n  font-size: 0.8rem;\n  color: #b45309;\n}\n.diff {\n  margin-top: 14px;\n}\n.diff h3 {\n  font-size: 0.95rem;\n  margin: 0 0 6px;\n}\n.diff table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.88rem;\n}\n.diff th,\n.diff td {\n  text-align: left;\n  padding: 4px 6px;\n  border-bottom: 1px solid #e5e7eb;\n  vertical-align: top;\n}\n.diff tbody th {\n  color: #6b7280;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.note {\n  font-size: 0.82rem;\n  color: #92400e;\n  background: #fffbeb;\n  border-radius: 6px;\n  padding: 8px 10px;\n  margin: 10px 0 0;\n}\n.err {\n  color: #b71c1c;\n  background: #fdecea;\n  border-radius: 6px;\n  padding: 8px 12px;\n}\n/*# sourceMappingURL=geststock-match-product-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GeststockMatchProductDialogComponent, { className: "GeststockMatchProductDialogComponent", filePath: "src/app/features/integrations/geststock/geststock-match-product-dialog.component.ts", lineNumber: 122 });
})();

// src/app/features/products/product-form/product-form.component.ts
var _c0 = ["fileInputRef"];
function ProductFormComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 15);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.uploadedImage());
  }
}
function ProductFormComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 44);
    \u0275\u0275listener("error", function ProductFormComponent_Conditional_37_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.imgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.imageUrl());
  }
}
function ProductFormComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.selectedEmoji());
  }
}
function ProductFormComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 17);
    \u0275\u0275text(1, "image");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_40_For_2_Template_button_click_0_listener() {
      const emoji_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectEmoji(emoji_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const emoji_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r0.selectedEmoji() === emoji_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(emoji_r4);
  }
}
function ProductFormComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275repeaterCreate(1, ProductFormComponent_Conditional_40_For_2_Template, 2, 3, "button", 45, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.productEmojis);
  }
}
function ProductFormComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "mat-form-field", 47)(2, "mat-label");
    \u0275\u0275text(3, "URL de l'image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 48);
    \u0275\u0275listener("input", function ProductFormComponent_Conditional_41_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setImageUrl($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 26);
    \u0275\u0275text(6, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 49);
    \u0275\u0275text(8, "Colle le lien d'une image web (Unsplash, Google Images\u2026)");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r0.imageUrl());
  }
}
function ProductFormComponent_Conditional_42_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 54);
    \u0275\u0275text(1, "sync");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Envoi en cours\u2026");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_42_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "upload_file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.uploadedImage() ? "Changer l'image" : "Choisir une image");
  }
}
function ProductFormComponent_Conditional_42_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 52)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Image charg\xE9e");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_42_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.uploadError());
  }
}
function ProductFormComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "button", 50);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_42_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.triggerUpload());
    });
    \u0275\u0275conditionalCreate(2, ProductFormComponent_Conditional_42_Conditional_2_Template, 4, 0)(3, ProductFormComponent_Conditional_42_Conditional_3_Template, 4, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 51);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_42_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.triggerUpload());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "photo_camera");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "Prendre une photo");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(9, ProductFormComponent_Conditional_42_Conditional_9_Template, 4, 0, "p", 52);
    \u0275\u0275conditionalCreate(10, ProductFormComponent_Conditional_42_Conditional_10_Template, 4, 1, "p", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.uploading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.uploading() ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.uploading());
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.uploadedImage() && !ctx_r0.uploading() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.uploadError() ? 10 : -1);
  }
}
function ProductFormComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "mat-icon");
    \u0275\u0275text(2, "sync_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Synchronis\xE9 par GestStock \u2014 nom, unit\xE9 et cat\xE9gorie non modifiables");
    \u0275\u0275elementEnd()();
  }
}
function ProductFormComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "span");
    \u0275\u0275text(2, "Ce produit existe aussi dans GestStock ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 55);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_45_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.openMatch());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "link");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Associer \xE0 un produit GestStock ");
    \u0275\u0275elementEnd()();
  }
}
function ProductFormComponent_Conditional_46_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Associ\xE9 \xE0 un produit GestStock par vous.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 57);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_46_Conditional_1_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.detachConfirm.set(true));
    });
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "link_off");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " D\xE9tacher de GestStock ");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_46_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Le produit redeviendra ind\xE9pendant : plus de mise \xE0 jour depuis GestStock, prix et stock g\xE9r\xE9s ici.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 58)(3, "button", 59);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_46_Conditional_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.detachConfirm.set(false));
    });
    \u0275\u0275text(4, "Annuler");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 60);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_46_Conditional_2_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.detach());
    });
    \u0275\u0275text(6, " Confirmer le d\xE9tachement ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r0.matchBusy());
  }
}
function ProductFormComponent_Conditional_46_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.matchError());
  }
}
function ProductFormComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275conditionalCreate(1, ProductFormComponent_Conditional_46_Conditional_1_Template, 6, 0)(2, ProductFormComponent_Conditional_46_Conditional_2_Template, 7, 1);
    \u0275\u0275conditionalCreate(3, ProductFormComponent_Conditional_46_Conditional_3_Template, 2, 1, "p", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r0.detachConfirm() ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.matchError() ? 3 : -1);
  }
}
function ProductFormComponent_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Prix requis");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le prix ne peut pas \xEAtre n\xE9gatif");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_For_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const unit_r10 = ctx.$implicit;
    \u0275\u0275property("value", unit_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(unit_r10);
  }
}
function ProductFormComponent_Conditional_73_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 63);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.acceptPriceError());
  }
}
function ProductFormComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "mat-icon");
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 62);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_73_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.acceptExternalPrice());
    });
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, ProductFormComponent_Conditional_73_Conditional_7_Template, 2, 1, "p", 63);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Prix de r\xE9f\xE9rence GestStock : ", ctx_r0.fmt(ctx_r0.data.product.externalPrice));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.acceptingPrice());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.acceptingPrice() ? "En cours..." : "Appliquer", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.acceptPriceError() ? 7 : -1);
  }
}
function ProductFormComponent_Conditional_74_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 64)(1, "mat-icon");
    \u0275\u0275text(2, "verified");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Prix valid\xE9 par GestStock : ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const cp_r13 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.fmt(cp_r13.approvedPrice));
  }
}
function ProductFormComponent_Conditional_74_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65)(1, "mat-icon");
    \u0275\u0275text(2, "hourglass_empty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Aucun prix valid\xE9 par GestStock : ce produit n\u2019est pas commandable en ligne.");
    \u0275\u0275elementEnd()();
  }
}
function ProductFormComponent_Conditional_74_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65)(1, "mat-icon");
    \u0275\u0275text(2, "trending_flat");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const cp_r13 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Le prix de r\xE9f\xE9rence GestStock a chang\xE9 (", ctx_r0.fmt(cp_r13.referencePrice), ") : vous pouvez proposer un nouveau prix.");
  }
}
function ProductFormComponent_Conditional_74_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 64)(1, "mat-icon");
    \u0275\u0275text(2, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 72);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_74_Conditional_5_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.withdrawPrice());
    });
    \u0275\u0275text(6, "Retirer");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pending_r15 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Proposition en attente de validation : ", ctx_r0.fmt(pending_r15.price));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.priceBusy());
  }
}
function ProductFormComponent_Conditional_74_Conditional_5_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const pending_r15 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" \u2014 ", pending_r15.rejectionReason);
  }
}
function ProductFormComponent_Conditional_74_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65)(1, "mat-icon");
    \u0275\u0275text(2, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275conditionalCreate(5, ProductFormComponent_Conditional_74_Conditional_5_Conditional_1_Conditional_5_Template, 1, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pending_r15 = \u0275\u0275nextContext();
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Proposition refus\xE9e : ", ctx_r0.fmt(pending_r15.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(pending_r15.rejectionReason ? 5 : -1);
  }
}
function ProductFormComponent_Conditional_74_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ProductFormComponent_Conditional_74_Conditional_5_Conditional_0_Template, 7, 2, "p", 64)(1, ProductFormComponent_Conditional_74_Conditional_5_Conditional_1_Template, 6, 2, "p", 65);
  }
  if (rf & 2) {
    const pending_r15 = ctx;
    \u0275\u0275conditional(pending_r15.status === "PROPOSED" ? 0 : pending_r15.status === "REJECTED" ? 1 : -1);
  }
}
function ProductFormComponent_Conditional_74_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.priceError());
  }
}
function ProductFormComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 32);
    \u0275\u0275conditionalCreate(2, ProductFormComponent_Conditional_74_Conditional_2_Template, 7, 1, "p", 64)(3, ProductFormComponent_Conditional_74_Conditional_3_Template, 5, 0, "p", 65);
    \u0275\u0275conditionalCreate(4, ProductFormComponent_Conditional_74_Conditional_4_Template, 5, 1, "p", 65);
    \u0275\u0275conditionalCreate(5, ProductFormComponent_Conditional_74_Conditional_5_Template, 2, 1);
    \u0275\u0275elementStart(6, "div", 66)(7, "mat-form-field", 67)(8, "mat-label");
    \u0275\u0275text(9, "Proposer un prix");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 68);
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 29);
    \u0275\u0275text(12, "FCFA");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "button", 69);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_74_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.proposePrice());
    });
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "p", 70);
    \u0275\u0275text(16, "Le prix se valide dans GestStock ; il ne change en boutique qu\u2019une fois valid\xE9.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, ProductFormComponent_Conditional_74_Conditional_17_Template, 2, 1, "p", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r0 = \u0275\u0275nextContext();
    const cp_r16 = \u0275\u0275storeLet(ctx_r0.channelPrice());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(cp_r16.approvedPrice !== null ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(cp_r16.referenceChangedSinceApproval ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = cp_r16.pending) ? 5 : -1, tmp_5_0);
    \u0275\u0275advance(5);
    \u0275\u0275property("formControl", ctx_r0.proposedPrice);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r0.priceBusy() || ctx_r0.proposedPrice.invalid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.priceBusy() ? "En cours..." : "Proposer", " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.priceError() ? 17 : -1);
  }
}
function ProductFormComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 36)(2, "mat-icon");
    \u0275\u0275text(3, "local_offer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Appliquer une promotion");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "mat-slide-toggle", 73);
    \u0275\u0275listener("change", function ProductFormComponent_Conditional_75_Template_mat_slide_toggle_change_6_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.togglePromo($event.checked));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("checked", ctx_r0.hasPromo());
  }
}
function ProductFormComponent_Conditional_76_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 77);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_76_For_5_Template_button_click_0_listener() {
      const p_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectPromoPreset(p_r20));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r20 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r0.promoPreset() === p_r20);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", p_r20, "%");
  }
}
function ProductFormComponent_Conditional_76_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "La r\xE9duction doit \xEAtre entre 0 et 99%");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_76_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 24)(1, "mat-label");
    \u0275\u0275text(2, "Pourcentage personnalis\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 81);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("input", function ProductFormComponent_Conditional_76_Conditional_8_Template_input_input_3_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onPromotionInput());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 26);
    \u0275\u0275text(5, "%");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, ProductFormComponent_Conditional_76_Conditional_8_Conditional_6_Template, 2, 0, "mat-error");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.form.get("promotion")?.hasError("min") || ctx_r0.form.get("promotion")?.hasError("max") ? 6 : -1);
  }
}
function ProductFormComponent_Conditional_76_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 79);
    \u0275\u0275text(1, "Le prix final doit \xEAtre positif et inf\xE9rieur au prix normal.");
    \u0275\u0275elementEnd();
  }
}
function ProductFormComponent_Conditional_76_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 80)(1, "div", 82)(2, "span", 83);
    \u0275\u0275text(3, "Prix normal :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 84);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 85)(7, "span", 83);
    \u0275\u0275text(8, "Prix final :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 86);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 87);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.fmt((tmp_3_0 = ctx_r0.form.get("price")) == null ? null : tmp_3_0.value));
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("color", ctx_r0.data.category.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fmt(ctx_r0.discountedPrice()));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", ctx_r0.data.category.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("-", ctx_r0.form.get("promotion")?.value, "%");
  }
}
function ProductFormComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "span", 74);
    \u0275\u0275text(2, "R\xE9duction");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 75);
    \u0275\u0275repeaterCreate(4, ProductFormComponent_Conditional_76_For_5_Template, 2, 3, "button", 76, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(6, "button", 77);
    \u0275\u0275listener("click", function ProductFormComponent_Conditional_76_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.selectPromoOther());
    });
    \u0275\u0275text(7, "Autre");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, ProductFormComponent_Conditional_76_Conditional_8_Template, 7, 1, "mat-form-field", 24);
    \u0275\u0275elementStart(9, "mat-form-field", 24)(10, "mat-label");
    \u0275\u0275text(11, "Prix final");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 78);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("input", function ProductFormComponent_Conditional_76_Template_input_input_12_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFinalPriceInput());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 29);
    \u0275\u0275text(14, "FCFA");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(15, ProductFormComponent_Conditional_76_Conditional_15_Template, 2, 0, "p", 79);
    \u0275\u0275conditionalCreate(16, ProductFormComponent_Conditional_76_Conditional_16_Template, 13, 7, "div", 80);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r0.promoPresets);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r0.promoPreset() === "other");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.promoPreset() === "other" ? 8 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.isFinalPriceInvalid() ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.form.get("price")?.value && ctx_r0.form.get("promotion")?.value && !ctx_r0.isFinalPriceInvalid() ? 16 : -1);
  }
}
function ProductFormComponent_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.availabilityStale() ? "schedule" : "inventory_2");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" Disponibilit\xE9 fournie par GestStock : ", ctx_r0.data.product?.stock ?? 0, " (", ctx_r0.availabilityStale() ? "\xE0 confirmer, " : "", "mise \xE0 jour le ", \u0275\u0275pipeBind2(5, 4, ctx, "dd/MM/yyyy \xE0 HH:mm"), "). Le stock se g\xE8re dans GestStock. ");
  }
}
var AVAILABILITY_STALE_MS = 15 * 6e4;
var PRODUCT_RELINKED = "geststock-relinked";
var ProductFormComponent = class _ProductFormComponent {
  constructor(fb, dialogRef, data) {
    this.fb = fb;
    this.dialogRef = dialogRef;
    this.data = data;
    this.productUnits = PRODUCT_UNITS;
    this.productEmojis = PRODUCT_EMOJIS;
    this.uploadService = inject(UploadService);
    this.syncService = inject(GeststockSyncService);
    this.linkService = inject(GeststockLinkService);
    this.dialog = inject(MatDialog);
    this.canMatch = signal(
      false,
      ...ngDevMode ? [{ debugName: "canMatch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isMatched = computed(
      () => !!this.data.product?.external?.matchedAt,
      ...ngDevMode ? [{ debugName: "isMatched" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.detachConfirm = signal(
      false,
      ...ngDevMode ? [{ debugName: "detachConfirm" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.matchBusy = signal(
      false,
      ...ngDevMode ? [{ debugName: "matchBusy" }] : (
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
    this.isGeststock = computed(
      () => this.data.product?.external?.source === "geststock",
      ...ngDevMode ? [{ debugName: "isGeststock" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasPriceSuggestion = computed(
      () => {
        const p = this.data.product;
        if (!p || !this.isGeststock() || p.channelPrice)
          return false;
        return p.externalPrice !== void 0 && p.externalPrice !== p.price;
      },
      ...ngDevMode ? [{ debugName: "hasPriceSuggestion" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.acceptingPrice = signal(
      false,
      ...ngDevMode ? [{ debugName: "acceptingPrice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.acceptPriceError = signal(
      null,
      ...ngDevMode ? [{ debugName: "acceptPriceError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.availabilityAt = computed(
      () => {
        const p = this.data.product;
        if (!p || !this.isGeststock() || !p.availabilityAt)
          return null;
        const date = new Date(p.availabilityAt);
        return Number.isNaN(date.getTime()) ? null : date;
      },
      ...ngDevMode ? [{ debugName: "availabilityAt" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.availabilityStale = computed(
      () => {
        const at = this.availabilityAt();
        return at !== null && Date.now() - at.getTime() > AVAILABILITY_STALE_MS;
      },
      ...ngDevMode ? [{ debugName: "availabilityStale" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.channelPrice = signal(
      this.data.product?.channelPrice ?? null,
      ...ngDevMode ? [{ debugName: "channelPrice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.priceFromGeststock = computed(
      () => this.isGeststock() && this.channelPrice() !== null,
      ...ngDevMode ? [{ debugName: "priceFromGeststock" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.displayedPrice = signal(
      this.data.product?.price ?? null,
      ...ngDevMode ? [{ debugName: "displayedPrice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.proposedPrice = new FormControl(this.data.product?.channelPrice?.referencePrice ?? null, [
      Validators.required,
      Validators.min(0.01)
    ]);
    this.priceBusy = signal(
      false,
      ...ngDevMode ? [{ debugName: "priceBusy" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.priceError = signal(
      null,
      ...ngDevMode ? [{ debugName: "priceError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.proposal = null;
    this.imageMode = signal(
      "upload",
      ...ngDevMode ? [{ debugName: "imageMode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedEmoji = signal(
      "\u{1F6CD}\uFE0F",
      ...ngDevMode ? [{ debugName: "selectedEmoji" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.imageUrl = signal(
      "",
      ...ngDevMode ? [{ debugName: "imageUrl" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploadedImage = signal(
      "",
      ...ngDevMode ? [{ debugName: "uploadedImage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploading = signal(
      false,
      ...ngDevMode ? [{ debugName: "uploading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.uploadError = signal(
      "",
      ...ngDevMode ? [{ debugName: "uploadError" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasPromo = signal(
      !!this.data.product?.promotion && !this.data.product?.channelPrice,
      ...ngDevMode ? [{ debugName: "hasPromo" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.promoPresets = [5, 10, 20, 30, 50];
    this.promoPreset = signal(
      null,
      ...ngDevMode ? [{ debugName: "promoPreset" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    if (this.data.mode === "edit" && this.data.product && !this.isGeststock()) {
      this.linkService.getLink().pipe(catchError(() => of(null))).subscribe((state) => this.canMatch.set(state?.link?.status === "ACTIVE"));
    }
    const existingImage = this.data.product?.image ?? "";
    if (existingImage.startsWith("data:image/")) {
      this.imageMode.set("upload");
      this.uploadedImage.set(existingImage);
    } else if (existingImage.startsWith("http")) {
      this.imageMode.set("url");
      this.imageUrl.set(existingImage);
    } else if (existingImage) {
      this.selectedEmoji.set(existingImage);
    }
    const promotionValue = this.hasPromo() ? this.data.product?.promotion ?? null : null;
    const normalPrice = this.hasPromo() ? this.data.product?.originalPrice ?? this.data.product?.price ?? null : this.data.product?.price ?? null;
    const finalPriceValue = this.hasPromo() && this.data.product ? this.data.product.price : null;
    this.form = this.fb.group({
      name: [this.data.product?.name ?? ""],
      price: [normalPrice, [Validators.required, Validators.min(0)]],
      promotion: [promotionValue, [Validators.min(0), Validators.max(99)]],
      finalPrice: [finalPriceValue, [Validators.min(0)]],
      unit: [this.data.product?.unit ?? ""],
      stock: [this.data.product?.stock ?? null, [Validators.min(0)]],
      inStock: [this.data.product?.inStock ?? true],
      description: [this.data.product?.description ?? ""]
    });
    if (this.hasPromo() && promotionValue != null) {
      this.promoPreset.set(this.promoPresets.includes(promotionValue) ? promotionValue : "other");
    }
    if (this.isGeststock()) {
      this.form.get("name")?.disable();
      this.form.get("unit")?.disable();
    }
    if (this.availabilityAt()) {
      this.form.get("stock")?.disable();
      this.form.get("inStock")?.disable();
    }
    if (this.priceFromGeststock()) {
      this.form.get("price")?.disable();
      this.form.get("promotion")?.disable();
      this.form.get("finalPrice")?.disable();
    }
    this.form.get("price")?.valueChanges.subscribe(() => {
      if (this.hasPromo())
        this.syncFinalPriceFromPercent();
    });
  }
  setImageMode(mode) {
    this.imageMode.set(mode);
  }
  triggerUpload() {
    this.fileInputRef.nativeElement.click();
  }
  onFileSelected(event) {
    const file = event.target.files?.[0];
    if (!file)
      return;
    event.target.value = "";
    this.uploading.set(true);
    this.uploadError.set("");
    this.uploadService.upload(file).subscribe({
      next: (url) => {
        this.uploadedImage.set(url);
        this.uploading.set(false);
      },
      error: () => {
        this.uploadError.set("\xC9chec de l'upload, r\xE9essayez.");
        this.uploading.set(false);
      }
    });
  }
  selectEmoji(e) {
    this.selectedEmoji.set(e);
  }
  setImageUrl(event) {
    this.imageUrl.set(event.target.value);
  }
  imgError(event) {
    event.target.style.display = "none";
  }
  togglePromo(checked) {
    this.hasPromo.set(checked);
    if (!checked) {
      this.form.get("promotion")?.setValue(null);
      this.form.get("finalPrice")?.setValue(null);
      this.promoPreset.set(null);
    }
  }
  discountedPrice() {
    const price = +(this.form.get("price")?.value ?? 0);
    const promo = +(this.form.get("promotion")?.value ?? 0);
    return Math.round(price * (1 - promo / 100));
  }
  /** Prix normal actuellement saisi, 0 si vide/invalide (aucun calcul possible). */
  normalPrice() {
    const n = Number(this.form.get("price")?.value);
    return !isNaN(n) && n > 0 ? n : 0;
  }
  /** Sélection d'un pourcentage prédéfini (5/10/20/30/50 %). */
  selectPromoPreset(percent) {
    this.promoPreset.set(percent);
    this.form.get("promotion")?.setValue(percent, { emitEvent: false });
    this.syncFinalPriceFromPercent();
  }
  /** Passage en mode « Autre » : pourcentage saisi manuellement. */
  selectPromoOther() {
    this.promoPreset.set("other");
  }
  /** Saisie manuelle du pourcentage (mode « Autre ») → recalcule le prix final. */
  onPromotionInput() {
    this.promoPreset.set("other");
    this.syncFinalPriceFromPercent();
  }
  /** Saisie manuelle du prix final → recalcule le pourcentage correspondant. */
  onFinalPriceInput() {
    const normal = this.normalPrice();
    const finalRaw = this.form.get("finalPrice")?.value;
    const final = Number(finalRaw);
    if (!normal || finalRaw === null || finalRaw === "" || isNaN(final))
      return;
    const percent = Math.round((normal - final) / normal * 100);
    this.form.get("promotion")?.setValue(percent, { emitEvent: false });
    this.promoPreset.set(this.promoPresets.includes(percent) ? percent : "other");
    this.syncFinalPriceFromPercent();
  }
  /** Recalcule le prix final à partir du prix normal + pourcentage sélectionné. */
  syncFinalPriceFromPercent() {
    if (!this.normalPrice())
      return;
    this.form.get("finalPrice")?.setValue(this.discountedPrice(), { emitEvent: false });
  }
  /** Le prix final doit être positif et strictement inférieur au prix normal. */
  isFinalPriceInvalid() {
    if (!this.hasPromo())
      return false;
    const price = this.normalPrice();
    const finalRaw = this.form.get("finalPrice")?.value;
    if (!price || finalRaw === null || finalRaw === "")
      return false;
    const final = Number(finalRaw);
    return isNaN(final) || final <= 0 || final >= price;
  }
  fmt(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  onSubmit() {
    if (this.form.valid && !this.isFinalPriceInvalid()) {
      const v = this.form.value;
      const image = this.imageMode() === "url" ? this.imageUrl().trim() : this.imageMode() === "upload" ? this.uploadedImage() : this.selectedEmoji();
      const prices = this.priceFromGeststock() ? {} : {
        price: this.hasPromo() ? this.discountedPrice() : +v.price,
        originalPrice: this.hasPromo() ? +v.price : void 0,
        promotion: this.hasPromo() ? +v.promotion : void 0
      };
      const result = __spreadProps(__spreadValues({
        name: v.name
      }, prices), {
        image,
        unit: v.unit,
        stock: v.stock ? +v.stock : void 0,
        inStock: v.inStock,
        description: v.description,
        categoryId: this.data.category.id
      });
      this.dialogRef.close(result);
    }
  }
  onCancel() {
    this.dialogRef.close(null);
  }
  /** Ouvre la recherche GestStock ; une association faite ferme la fiche (produit déjà enregistré). */
  openMatch() {
    const product = this.data.product;
    if (!product)
      return;
    this.dialog.open(GeststockMatchProductDialogComponent, { width: "560px", maxWidth: "95vw", data: { product, categoryName: this.data.category.name } }).afterClosed().subscribe((result) => {
      if (result)
        this.dialogRef.close(PRODUCT_RELINKED);
    });
  }
  /** Détache le produit de GestStock (il redevient indépendant, avec ses valeurs actuelles). */
  detach() {
    const product = this.data.product;
    if (!product || this.matchBusy())
      return;
    this.matchBusy.set(true);
    this.matchError.set(null);
    this.syncService.detachProduct(product.id).subscribe({
      next: () => this.dialogRef.close(PRODUCT_RELINKED),
      error: (err) => {
        this.matchBusy.set(false);
        const message = err?.error?.message;
        this.matchError.set(typeof message === "string" && message ? message : "Le d\xE9tachement a \xE9chou\xE9. R\xE9essayez.");
      }
    });
  }
  /** Propose le prix saisi à GestStock (vendable une fois validé dans GestStock). */
  proposePrice() {
    const id = this.data.product?.id;
    const price = Number(this.proposedPrice.value);
    if (!id || this.priceBusy() || this.proposedPrice.invalid || !(price > 0))
      return;
    if (!this.proposal || this.proposal.price !== price) {
      this.proposal = { price, key: `jcmb-ui-${crypto.randomUUID()}` };
    }
    this.priceBusy.set(true);
    this.priceError.set(null);
    this.syncService.proposePrice(id, price, this.proposal.key).subscribe({
      next: (result) => {
        this.proposal = null;
        this.applyPriceResult(result);
      },
      error: (err) => this.priceFailed(err, "La proposition n\u2019a pas pu \xEAtre envoy\xE9e. R\xE9essayez.")
    });
  }
  /** Retire la proposition de prix en attente. */
  withdrawPrice() {
    const id = this.data.product?.id;
    if (!id || this.priceBusy())
      return;
    this.priceBusy.set(true);
    this.priceError.set(null);
    this.syncService.withdrawPriceProposal(id).subscribe({
      next: (result) => this.applyPriceResult(result),
      error: (err) => this.priceFailed(err, "Le retrait n\u2019a pas pu \xEAtre effectu\xE9. R\xE9essayez.")
    });
  }
  applyPriceResult(result) {
    this.priceBusy.set(false);
    this.channelPrice.set(result.channelPrice);
    this.displayedPrice.set(result.price);
    this.form.get("price")?.setValue(result.price, { emitEvent: false });
    if (this.data.product) {
      this.data.product = __spreadProps(__spreadValues({}, this.data.product), { price: result.price, channelPrice: result.channelPrice });
    }
  }
  priceFailed(err, fallback) {
    this.priceBusy.set(false);
    const message = err?.error?.message;
    this.priceError.set(typeof message === "string" && message ? message : fallback);
  }
  acceptExternalPrice() {
    const id = this.data.product?.id;
    if (!id || this.acceptingPrice())
      return;
    this.acceptingPrice.set(true);
    this.acceptPriceError.set(null);
    this.syncService.acceptExternalPrice(id).subscribe({
      next: (updated) => {
        this.acceptingPrice.set(false);
        this.form.get("price")?.setValue(updated.price);
        if (this.data.product) {
          this.data.product = __spreadProps(__spreadValues({}, this.data.product), { price: updated.price });
        }
      },
      error: () => {
        this.acceptingPrice.set(false);
        this.acceptPriceError.set("Echec de l'application du prix. Reessayez.");
      }
    });
  }
  static {
    this.\u0275fac = function ProductFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductFormComponent, selectors: [["app-product-form"]], viewQuery: function ProductFormComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInputRef = _t.first);
      }
    }, decls: 106, vars: 35, consts: [["fileInputRef", ""], [1, "form-dialog"], [1, "dialog-header"], [1, "header-icon"], [1, "header-text"], [1, "header-sub"], [1, "cat-chip"], ["type", "button", "aria-label", "Fermer", 1, "close-btn", 3, "click"], [1, "image-section"], [1, "pf-section"], ["type", "file", "accept", "image/*", 1, "hidden-input", 3, "change"], [1, "image-mode-tabs"], ["type", "button", 1, "mode-tab", 3, "click"], [1, "image-content"], [1, "image-preview"], ["alt", "Aper\xE7u", 1, "url-thumb", 3, "src"], [1, "emoji-display"], [1, "img-placeholder"], [1, "emoji-grid"], [1, "url-input-wrap"], [1, "upload-zone"], [1, "form-body", 3, "ngSubmit", "formGroup"], ["data-test", "geststock-badge", 1, "geststock-sync-badge"], [1, "geststock-match-panel"], ["appearance", "outline"], ["matInput", "", "formControlName", "name", "placeholder", "Ex: Chaussures Nike Air Max", 3, "readonly"], ["matSuffix", ""], [1, "row-2"], ["matInput", "", "type", "number", "formControlName", "price", "placeholder", "1500", "min", "0"], ["matSuffix", "", 1, "currency-suffix"], ["formControlName", "unit"], [3, "value"], ["data-test", "geststock-price", 1, "geststock-price-panel"], ["data-test", "promo-toggle", 1, "promo-toggle"], [1, "promo-block"], [1, "promo-toggle", "stock-toggle"], [1, "toggle-label"], ["formControlName", "inStock", "color", "primary"], ["data-test", "geststock-availability", 1, "geststock-price-notice"], ["matInput", "", "type", "number", "formControlName", "stock", "placeholder", "50", "min", "0"], ["matInput", "", "formControlName", "description", "rows", "3", "placeholder", "Mati\xE8re, taille, couleur, conseils d'utilisation\u2026"], [1, "form-actions"], ["type", "button", "mat-stroked-button", "", 1, "btn-cancel", 3, "click"], ["type", "submit", "mat-raised-button", "", 1, "btn-save", 3, "disabled"], ["alt", "Aper\xE7u", 1, "url-thumb", 3, "error", "src"], ["type", "button", "matRipple", "", 1, "emoji-btn", 3, "selected"], ["type", "button", "matRipple", "", 1, "emoji-btn", 3, "click"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "type", "url", "placeholder", "https://example.com/image.jpg", 3, "input", "value"], [1, "url-hint"], ["type", "button", "matRipple", "", 1, "upload-btn", 3, "click", "disabled"], ["type", "button", "matRipple", "", 1, "upload-btn", "camera", 3, "click", "disabled"], [1, "upload-ok"], [1, "upload-err"], [1, "spin"], ["mat-stroked-button", "", "type", "button", "data-test", "geststock-match", 3, "click"], ["role", "alert", 1, "match-error"], ["mat-stroked-button", "", "type", "button", "data-test", "detach-geststock", 3, "click"], [1, "match-actions"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "warn", "type", "button", "data-test", "confirm-detach", 3, "click", "disabled"], ["data-test", "price-suggestion", 1, "geststock-price-notice"], ["type", "button", "mat-stroked-button", "", "data-test", "accept-price", 1, "apply-price-btn", 3, "click", "disabled"], ["role", "alert", 1, "geststock-price-error"], [1, "line"], [1, "line", "warn"], [1, "propose-row"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "type", "number", "min", "0", "data-test", "proposed-price", 3, "formControl"], ["type", "button", "mat-flat-button", "", "data-test", "propose-price", 3, "click", "disabled"], [1, "hint"], ["role", "alert", "data-test", "price-error", 1, "geststock-price-error"], ["type", "button", "mat-stroked-button", "", "data-test", "withdraw-price", 1, "apply-price-btn", 3, "click", "disabled"], ["color", "warn", 3, "change", "checked"], [1, "promo-presets-label"], [1, "promo-presets-grid"], ["type", "button", 1, "preset-btn", 3, "active"], ["type", "button", 1, "preset-btn", 3, "click"], ["matInput", "", "type", "number", "formControlName", "finalPrice", "placeholder", "8000", "min", "0", 3, "input"], [1, "promo-error"], [1, "price-preview"], ["matInput", "", "type", "number", "formControlName", "promotion", "placeholder", "25", "min", "0", "max", "99", 3, "input"], [1, "price-before"], [1, "label"], [1, "value", "striked"], [1, "price-after"], [1, "value", "promo"], [1, "badge-mini"]], template: function ProductFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "mat-icon");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "h2");
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span", 5)(9, "span", 6)(10, "mat-icon");
        \u0275\u0275text(11);
        \u0275\u0275elementEnd();
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "button", 7);
        \u0275\u0275listener("click", function ProductFormComponent_Template_button_click_13_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementStart(14, "mat-icon");
        \u0275\u0275text(15, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "div", 8)(17, "p", 9);
        \u0275\u0275text(18, "Photo du produit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "input", 10, 0);
        \u0275\u0275listener("change", function ProductFormComponent_Template_input_change_19_listener($event) {
          return ctx.onFileSelected($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 11)(22, "button", 12);
        \u0275\u0275listener("click", function ProductFormComponent_Template_button_click_22_listener() {
          return ctx.setImageMode("emoji");
        });
        \u0275\u0275elementStart(23, "mat-icon");
        \u0275\u0275text(24, "emoji_emotions");
        \u0275\u0275elementEnd();
        \u0275\u0275text(25, " \xC9moji ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "button", 12);
        \u0275\u0275listener("click", function ProductFormComponent_Template_button_click_26_listener() {
          return ctx.setImageMode("url");
        });
        \u0275\u0275elementStart(27, "mat-icon");
        \u0275\u0275text(28, "link");
        \u0275\u0275elementEnd();
        \u0275\u0275text(29, " URL ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "button", 12);
        \u0275\u0275listener("click", function ProductFormComponent_Template_button_click_30_listener() {
          return ctx.setImageMode("upload");
        });
        \u0275\u0275elementStart(31, "mat-icon");
        \u0275\u0275text(32, "add_photo_alternate");
        \u0275\u0275elementEnd();
        \u0275\u0275text(33, " Photo ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(34, "div", 13)(35, "div", 14);
        \u0275\u0275conditionalCreate(36, ProductFormComponent_Conditional_36_Template, 1, 1, "img", 15)(37, ProductFormComponent_Conditional_37_Template, 1, 1, "img", 15)(38, ProductFormComponent_Conditional_38_Template, 2, 1, "span", 16)(39, ProductFormComponent_Conditional_39_Template, 2, 0, "mat-icon", 17);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(40, ProductFormComponent_Conditional_40_Template, 3, 0, "div", 18)(41, ProductFormComponent_Conditional_41_Template, 9, 1, "div", 19)(42, ProductFormComponent_Conditional_42_Template, 11, 5, "div", 20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(43, "form", 21);
        \u0275\u0275listener("ngSubmit", function ProductFormComponent_Template_form_ngSubmit_43_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275conditionalCreate(44, ProductFormComponent_Conditional_44_Template, 5, 0, "div", 22);
        \u0275\u0275conditionalCreate(45, ProductFormComponent_Conditional_45_Template, 7, 0, "div", 23);
        \u0275\u0275conditionalCreate(46, ProductFormComponent_Conditional_46_Template, 4, 2, "div", 23);
        \u0275\u0275elementStart(47, "p", 9);
        \u0275\u0275text(48, "Informations");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "mat-form-field", 24)(50, "mat-label");
        \u0275\u0275text(51, "Nom du produit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "input", 25);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "mat-icon", 26);
        \u0275\u0275text(54, "sell");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(55, "p", 9);
        \u0275\u0275text(56, "Prix");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "div", 27)(58, "mat-form-field", 24)(59, "mat-label");
        \u0275\u0275text(60, "Prix (FCFA)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "input", 28);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(62, "span", 29);
        \u0275\u0275text(63, "FCFA");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(64, ProductFormComponent_Conditional_64_Template, 2, 0, "mat-error");
        \u0275\u0275conditionalCreate(65, ProductFormComponent_Conditional_65_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "mat-form-field", 24)(67, "mat-label");
        \u0275\u0275text(68, "Unit\xE9");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(69, "mat-select", 30);
        \u0275\u0275controlCreate();
        \u0275\u0275element(70, "mat-option", 31);
        \u0275\u0275repeaterCreate(71, ProductFormComponent_For_72_Template, 2, 2, "mat-option", 31, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(73, ProductFormComponent_Conditional_73_Template, 8, 4);
        \u0275\u0275conditionalCreate(74, ProductFormComponent_Conditional_74_Template, 18, 8, "div", 32);
        \u0275\u0275conditionalCreate(75, ProductFormComponent_Conditional_75_Template, 7, 1, "div", 33);
        \u0275\u0275conditionalCreate(76, ProductFormComponent_Conditional_76_Template, 17, 5, "div", 34);
        \u0275\u0275elementStart(77, "p", 9);
        \u0275\u0275text(78, "Disponibilit\xE9");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(79, "div", 35)(80, "div", 36)(81, "mat-icon");
        \u0275\u0275text(82);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(83, "span");
        \u0275\u0275text(84);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(85, "mat-slide-toggle", 37);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(86, ProductFormComponent_Conditional_86_Template, 6, 7, "div", 38);
        \u0275\u0275elementStart(87, "mat-form-field", 24)(88, "mat-label");
        \u0275\u0275text(89, "Stock disponible (optionnel)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(90, "input", 39);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(91, "mat-icon", 26);
        \u0275\u0275text(92, "warehouse");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(93, "p", 9);
        \u0275\u0275text(94, "D\xE9tails");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(95, "mat-form-field", 24)(96, "mat-label");
        \u0275\u0275text(97, "Description (optionnel)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(98, "textarea", 40);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(99, "div", 41)(100, "button", 42);
        \u0275\u0275listener("click", function ProductFormComponent_Template_button_click_100_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275text(101, "Annuler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(102, "button", 43)(103, "mat-icon");
        \u0275\u0275text(104);
        \u0275\u0275elementEnd();
        \u0275\u0275text(105);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        let tmp_31_0;
        \u0275\u0275styleProp("--%NS%cat", ctx.data.category.color);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "add_box" : "edit");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "Nouveau produit" : "Modifier le produit");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.data.category.icon);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.data.category.name);
        \u0275\u0275advance(10);
        \u0275\u0275classProp("active", ctx.imageMode() === "emoji");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.imageMode() === "url");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.imageMode() === "upload");
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.imageMode() === "upload" && ctx.uploadedImage() ? 36 : ctx.imageMode() === "url" && ctx.imageUrl() ? 37 : ctx.imageMode() === "emoji" ? 38 : 39);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.imageMode() === "emoji" ? 40 : ctx.imageMode() === "url" ? 41 : 42);
        \u0275\u0275advance(3);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isGeststock() ? 44 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canMatch() ? 45 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isMatched() ? 46 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275property("readonly", ctx.isGeststock());
        \u0275\u0275control();
        \u0275\u0275advance(9);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.form.get("price")?.hasError("required") ? 64 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("price")?.hasError("min") ? 65 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.productUnits);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.hasPriceSuggestion() ? 73 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.priceFromGeststock() ? 74 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.priceFromGeststock() ? 75 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.hasPromo() ? 76 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275classProp("is-out", !ctx.form.get("inStock")?.value);
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("color", ctx.form.get("inStock")?.value ? "#2e7d32" : "#c62828");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.form.get("inStock")?.value ? "check_circle" : "cancel", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.form.get("inStock")?.value ? "En stock" : "Rupture de stock");
        \u0275\u0275advance();
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_31_0 = ctx.availabilityAt()) ? 86 : -1, tmp_31_0);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(8);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", ctx.form.invalid || ctx.uploading() || ctx.isFinalPriceInvalid());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "add_shopping_cart" : "save");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.data.mode === "add" ? "Ajouter le produit" : "Enregistrer", " ");
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      MinValidator,
      MaxValidator,
      FormControlDirective,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      MatFormFieldModule,
      MatFormField,
      MatLabel,
      MatError,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      MatSelectModule,
      MatSelect,
      MatOption,
      MatSlideToggleModule,
      MatSlideToggle,
      MatRippleModule,
      MatRipple,
      MatTooltipModule,
      DatePipe
    ], styles: ['@charset "UTF-8";\n\n\n.form-dialog[_ngcontent-%COMP%] {\n  --%NS%cat: var(--%NS%primary);\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 540px;\n  max-height: 90vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  background: #fff;\n  border-radius: 20px;\n}\n.dialog-header[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 18px 14px 20px;\n  background: rgba(255, 255, 255, 0.96);\n  border-bottom: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dialog-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  background: color-mix(in srgb, var(--%NS%accent) 12%, white);\n  color: var(--%NS%accent);\n}\n.dialog-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #111827;\n}\n.dialog-header[_ngcontent-%COMP%]   .cat-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  padding: 2px 9px 2px 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%cat) 12%, white);\n  color: color-mix(in srgb, var(--%NS%cat) 80%, black);\n  font-size: 12px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.dialog-header[_ngcontent-%COMP%]   .cat-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #4b5563;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.pf-section[_ngcontent-%COMP%] {\n  margin: 8px 0 -4px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-section[_ngcontent-%COMP%]:first-child {\n  margin-top: 0;\n}\n.image-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px 20px 18px;\n  background: #f8fafc;\n  border-bottom: 1px solid #f1f3f5;\n}\n.image-section[_ngcontent-%COMP%]   .pf-section[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.image-mode-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 12px;\n  background: #eef0f3;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 8px;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: #4b5563;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    box-shadow 0.15s;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%]:hover:not(.active) {\n  color: #111827;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 1px;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n.image-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.image-preview[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 88px;\n  height: 88px;\n  overflow: hidden;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  box-shadow: 0 6px 16px -10px rgba(15, 23, 42, 0.35);\n}\n.image-preview[_ngcontent-%COMP%]   .emoji-display[_ngcontent-%COMP%] {\n  font-size: 44px;\n  line-height: 1;\n}\n.image-preview[_ngcontent-%COMP%]   .url-thumb[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.image-preview[_ngcontent-%COMP%]   .img-placeholder[_ngcontent-%COMP%] {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  color: #d1d5db;\n}\n.hidden-input[_ngcontent-%COMP%] {\n  display: none;\n}\n.url-input-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.url-input-wrap[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.url-input-wrap[_ngcontent-%COMP%]   .url-hint[_ngcontent-%COMP%] {\n  margin: -8px 0 0;\n  padding: 0 4px;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.upload-zone[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.upload-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 44px;\n  margin: 0;\n  padding: 0 14px;\n  border: 1.5px dashed #d1d5db;\n  border-radius: 12px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.upload-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%accent);\n}\n.upload-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 5%, white);\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n}\n.upload-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: progress;\n}\n.upload-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.upload-btn.camera[_ngcontent-%COMP%] {\n  border-style: solid;\n  border-color: #e5e7eb;\n}\n.upload-btn.camera[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #6b7280;\n}\n.upload-ok[_ngcontent-%COMP%], \n.upload-err[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  font-weight: 700;\n}\n.upload-ok[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.upload-err[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.upload-ok[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.upload-err[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.emoji-grid[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.emoji-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 38px;\n  padding: 0;\n  border: 1.5px solid transparent;\n  border-radius: 10px;\n  background: #fff;\n  font-size: 20px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    transform 0.15s;\n}\n.emoji-btn[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.emoji-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 1px;\n}\n.emoji-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n}\n.form-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 20px 0;\n}\n.row-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 12px;\n}\n.currency-suffix[_ngcontent-%COMP%] {\n  padding-right: 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 11.5px;\n  font-weight: 700;\n  color: #6b7280;\n}\n.promo-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 14px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n}\n.promo-toggle[_ngcontent-%COMP%]   .toggle-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  color: #111827;\n}\n.promo-toggle[_ngcontent-%COMP%]   .toggle-label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #dc2626;\n}\n.promo-toggle.stock-toggle[_ngcontent-%COMP%] {\n  background: #f0fdf4;\n  border-color: #bbf7d0;\n}\n.promo-toggle.stock-toggle.is-out[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.promo-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 14px;\n  border: 1px dashed #fca5a5;\n  border-radius: 14px;\n  background: #fff7f7;\n}\n.promo-presets-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #6b7280;\n}\n.promo-presets-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n.promo-presets-grid[_ngcontent-%COMP%]   .preset-btn[_ngcontent-%COMP%] {\n  height: 38px;\n  margin: 0;\n  padding: 0 6px;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.promo-presets-grid[_ngcontent-%COMP%]   .preset-btn[_ngcontent-%COMP%]:hover:not(.active) {\n  border-color: #d1d5db;\n}\n.promo-presets-grid[_ngcontent-%COMP%]   .preset-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #dc2626;\n  outline-offset: 1px;\n}\n.promo-presets-grid[_ngcontent-%COMP%]   .preset-btn.active[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n  background: #dc2626;\n  color: #fff;\n}\n.promo-error[_ngcontent-%COMP%] {\n  margin: -6px 0 0;\n  font-size: 12.5px;\n  color: #dc2626;\n}\n.price-preview[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 14px;\n  border: 1px solid #eceef2;\n  border-radius: 12px;\n  background: #fff;\n}\n.price-preview[_ngcontent-%COMP%]   .price-before[_ngcontent-%COMP%], \n.price-preview[_ngcontent-%COMP%]   .price-after[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.price-preview[_ngcontent-%COMP%]   .price-before[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], \n.price-preview[_ngcontent-%COMP%]   .price-after[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  min-width: 90px;\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.price-preview[_ngcontent-%COMP%]   .price-before[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%], \n.price-preview[_ngcontent-%COMP%]   .price-after[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 800;\n}\n.price-preview[_ngcontent-%COMP%]   .price-before[_ngcontent-%COMP%]   .value.striked[_ngcontent-%COMP%], \n.price-preview[_ngcontent-%COMP%]   .price-after[_ngcontent-%COMP%]   .value.striked[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #9ca3af;\n  text-decoration: line-through;\n}\n.price-preview[_ngcontent-%COMP%]   .price-before[_ngcontent-%COMP%]   .value.promo[_ngcontent-%COMP%], \n.price-preview[_ngcontent-%COMP%]   .price-after[_ngcontent-%COMP%]   .value.promo[_ngcontent-%COMP%] {\n  font-size: 17px;\n}\n.price-preview[_ngcontent-%COMP%]   .badge-mini[_ngcontent-%COMP%] {\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-family: var(--%NS%font-display);\n  font-size: 11px;\n  font-weight: 800;\n  color: #fff;\n}\n.form-actions[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  gap: 10px;\n  margin: 6px -20px 0;\n  padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: rgba(255, 255, 255, 0.96);\n  border-top: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 48px;\n  border-radius: 12px !important;\n  border-color: #e5e7eb !important;\n  color: #374151 !important;\n  font-family: var(--%NS%font-display) !important;\n  font-weight: 700 !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%] {\n  flex: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 48px;\n  border: none !important;\n  border-radius: 12px !important;\n  background: var(--%NS%accent) !important;\n  color: #fff !important;\n  font-family: var(--%NS%font-display) !important;\n  font-weight: 700 !important;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--%NS%accent) 90%, transparent) !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  box-shadow: none !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@media (max-width: 480px) {\n  .form-dialog[_ngcontent-%COMP%] {\n    max-height: 92vh;\n    border-radius: 18px;\n  }\n  .dialog-header[_ngcontent-%COMP%] {\n    padding: 14px 14px 12px 16px;\n  }\n  .image-section[_ngcontent-%COMP%] {\n    padding: 14px 16px 16px;\n  }\n  .form-body[_ngcontent-%COMP%] {\n    padding: 16px 16px 0;\n  }\n  .form-actions[_ngcontent-%COMP%] {\n    margin: 6px -16px 0;\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .image-preview[_ngcontent-%COMP%] {\n    width: 72px;\n    height: 72px;\n  }\n  .image-preview[_ngcontent-%COMP%]   .emoji-display[_ngcontent-%COMP%] {\n    font-size: 36px;\n  }\n  .row-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%] {\n    font-size: 12.5px;\n  }\n}\n.geststock-sync-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #e8f0fe;\n  color: #1a73e8;\n  border-radius: 8px;\n  padding: 8px 12px;\n  font-size: 0.88rem;\n  margin-bottom: 4px;\n}\n.geststock-sync-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex: none;\n}\n.geststock-price-notice[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #fff8e1;\n  color: #795548;\n  border-radius: 8px;\n  padding: 8px 12px;\n  font-size: 0.88rem;\n  flex-wrap: wrap;\n}\n.geststock-price-notice[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex: none;\n  color: #f57f17;\n}\n.geststock-price-notice[_ngcontent-%COMP%]   .apply-price-btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 0.82rem;\n  height: 30px;\n  line-height: 28px;\n  padding: 0 10px;\n}\n.geststock-price-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  background: #f1f8e9;\n  color: #33691e;\n  border-radius: 8px;\n  padding: 10px 12px;\n  font-size: 0.88rem;\n  margin-bottom: 8px;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .line.warn[_ngcontent-%COMP%] {\n  color: #795548;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .apply-price-btn[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 0.82rem;\n  height: 30px;\n  line-height: 28px;\n  padding: 0 10px;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .propose-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .propose-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.geststock-price-panel[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8rem;\n  color: #616161;\n}\n.geststock-price-error[_ngcontent-%COMP%] {\n  color: #b71c1c;\n  font-size: 0.85rem;\n  margin: 0 0 4px;\n}\n.geststock-match-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 12px;\n  margin-bottom: 12px;\n  border-radius: 10px;\n  background: #f0f7ff;\n  font-size: 13px;\n  color: #1e3a8a;\n}\n.geststock-match-panel[_ngcontent-%COMP%]   .match-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.geststock-match-panel[_ngcontent-%COMP%]   .match-error[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 4px 0 0;\n  color: #b71c1c;\n}\n/*# sourceMappingURL=product-form.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductFormComponent, [{
    type: Component,
    args: [{ selector: "app-product-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatRippleModule,
      MatTooltipModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="form-dialog" [style.--cat]="data.category.color">\r
  <!-- Header -->\r
  <div class="dialog-header">\r
    <div class="header-icon"><mat-icon>{{ data.mode === 'add' ? 'add_box' : 'edit' }}</mat-icon></div>\r
    <div class="header-text">\r
      <h2>{{ data.mode === 'add' ? 'Nouveau produit' : 'Modifier le produit' }}</h2>\r
      <span class="header-sub">\r
        <span class="cat-chip"><mat-icon>{{ data.category.icon }}</mat-icon>{{ data.category.name }}</span>\r
      </span>\r
    </div>\r
    <button type="button" class="close-btn" (click)="onCancel()" aria-label="Fermer"><mat-icon>close</mat-icon></button>\r
  </div>\r
\r
  <!-- Image section -->\r
  <div class="image-section">\r
    <p class="pf-section">Photo du produit</p>\r
    <!-- Input file cach\xE9 -->\r
    <input #fileInputRef type="file" accept="image/*" class="hidden-input" (change)="onFileSelected($event)" />\r
\r
    <div class="image-mode-tabs">\r
      <button type="button" class="mode-tab" [class.active]="imageMode() === 'emoji'" (click)="setImageMode('emoji')">\r
        <mat-icon>emoji_emotions</mat-icon> \xC9moji\r
      </button>\r
      <button type="button" class="mode-tab" [class.active]="imageMode() === 'url'" (click)="setImageMode('url')">\r
        <mat-icon>link</mat-icon> URL\r
      </button>\r
      <button type="button" class="mode-tab" [class.active]="imageMode() === 'upload'" (click)="setImageMode('upload')">\r
        <mat-icon>add_photo_alternate</mat-icon> Photo\r
      </button>\r
    </div>\r
\r
    <div class="image-content">\r
      <!-- Aper\xE7u -->\r
      <div class="image-preview">\r
        @if (imageMode() === 'upload' && uploadedImage()) {\r
          <img [src]="uploadedImage()" alt="Aper\xE7u" class="url-thumb" />\r
        } @else if (imageMode() === 'url' && imageUrl()) {\r
          <img [src]="imageUrl()" alt="Aper\xE7u" class="url-thumb" (error)="imgError($event)" />\r
        } @else if (imageMode() === 'emoji') {\r
          <span class="emoji-display">{{ selectedEmoji() }}</span>\r
        } @else {\r
          <mat-icon class="img-placeholder">image</mat-icon>\r
        }\r
      </div>\r
\r
      <!-- Contenu selon le mode -->\r
      @if (imageMode() === 'emoji') {\r
        <div class="emoji-grid">\r
          @for (emoji of productEmojis; track emoji) {\r
            <button type="button" class="emoji-btn"\r
                    [class.selected]="selectedEmoji() === emoji"\r
                    (click)="selectEmoji(emoji)" matRipple>{{ emoji }}</button>\r
          }\r
        </div>\r
      } @else if (imageMode() === 'url') {\r
        <div class="url-input-wrap">\r
          <mat-form-field appearance="outline" class="full-width">\r
            <mat-label>URL de l'image</mat-label>\r
            <input matInput type="url" [value]="imageUrl()" (input)="setImageUrl($event)"\r
                   placeholder="https://example.com/image.jpg" />\r
            <mat-icon matSuffix>link</mat-icon>\r
          </mat-form-field>\r
          <p class="url-hint">Colle le lien d'une image web (Unsplash, Google Images\u2026)</p>\r
        </div>\r
      } @else {\r
        <div class="upload-zone">\r
          <button type="button" class="upload-btn" (click)="triggerUpload()" [disabled]="uploading()" matRipple>\r
            @if (uploading()) {\r
              <mat-icon class="spin">sync</mat-icon>\r
              <span>Envoi en cours\u2026</span>\r
            } @else {\r
              <mat-icon>upload_file</mat-icon>\r
              <span>{{ uploadedImage() ? 'Changer l\\'image' : 'Choisir une image' }}</span>\r
            }\r
          </button>\r
          <button type="button" class="upload-btn camera" (click)="triggerUpload()" [disabled]="uploading()" matRipple>\r
            <mat-icon>photo_camera</mat-icon>\r
            <span>Prendre une photo</span>\r
          </button>\r
          @if (uploadedImage() && !uploading()) {\r
            <p class="upload-ok"><mat-icon>check_circle</mat-icon> Image charg\xE9e</p>\r
          }\r
          @if (uploadError()) {\r
            <p class="upload-err"><mat-icon>error</mat-icon> {{ uploadError() }}</p>\r
          }\r
        </div>\r
      }\r
    </div>\r
  </div>\r
\r
  <!-- Form -->\r
  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-body">\r
\r
    @if (isGeststock()) {\r
      <div class="geststock-sync-badge" data-test="geststock-badge">\r
        <mat-icon>sync_alt</mat-icon>\r
        <span>Synchronis\xE9 par GestStock \u2014 nom, unit\xE9 et cat\xE9gorie non modifiables</span>\r
      </div>\r
    }\r
\r
    @if (canMatch()) {\r
      <div class="geststock-match-panel">\r
        <span>Ce produit existe aussi dans GestStock ?</span>\r
        <button mat-stroked-button type="button" data-test="geststock-match" (click)="openMatch()">\r
          <mat-icon>link</mat-icon> Associer \xE0 un produit GestStock\r
        </button>\r
      </div>\r
    }\r
\r
    @if (isMatched()) {\r
      <div class="geststock-match-panel">\r
        @if (!detachConfirm()) {\r
          <span>Associ\xE9 \xE0 un produit GestStock par vous.</span>\r
          <button mat-stroked-button type="button" data-test="detach-geststock" (click)="detachConfirm.set(true)">\r
            <mat-icon>link_off</mat-icon> D\xE9tacher de GestStock\r
          </button>\r
        } @else {\r
          <span>Le produit redeviendra ind\xE9pendant : plus de mise \xE0 jour depuis GestStock, prix et stock g\xE9r\xE9s ici.</span>\r
          <div class="match-actions">\r
            <button mat-stroked-button type="button" (click)="detachConfirm.set(false)">Annuler</button>\r
            <button mat-flat-button color="warn" type="button" data-test="confirm-detach" [disabled]="matchBusy()" (click)="detach()">\r
              Confirmer le d\xE9tachement\r
            </button>\r
          </div>\r
        }\r
        @if (matchError()) {\r
          <p class="match-error" role="alert">{{ matchError() }}</p>\r
        }\r
      </div>\r
    }\r
\r
    <p class="pf-section">Informations</p>\r
    <mat-form-field appearance="outline">\r
      <mat-label>Nom du produit</mat-label>\r
      <input matInput formControlName="name" placeholder="Ex: Chaussures Nike Air Max" [readonly]="isGeststock()" />\r
      <mat-icon matSuffix>sell</mat-icon>\r
    </mat-form-field>\r
\r
    <p class="pf-section">Prix</p>\r
    <div class="row-2">\r
      <mat-form-field appearance="outline">\r
        <mat-label>Prix (FCFA)</mat-label>\r
        <input matInput type="number" formControlName="price" placeholder="1500" min="0" />\r
        <span matSuffix class="currency-suffix">FCFA</span>\r
        @if (form.get('price')?.hasError('required')) {\r
          <mat-error>Prix requis</mat-error>\r
        }\r
        @if (form.get('price')?.hasError('min')) {\r
          <mat-error>Le prix ne peut pas \xEAtre n\xE9gatif</mat-error>\r
        }\r
      </mat-form-field>\r
\r
      <mat-form-field appearance="outline">\r
        <mat-label>Unit\xE9</mat-label>\r
        <mat-select formControlName="unit">\r
          <mat-option [value]=""></mat-option>\r
          @for (unit of productUnits; track unit) {\r
            <mat-option [value]="unit">{{ unit }}</mat-option>\r
          }\r
        </mat-select>\r
      </mat-form-field>\r
    </div>\r
\r
    @if (hasPriceSuggestion()) {\r
      <div class="geststock-price-notice" data-test="price-suggestion">\r
        <mat-icon>info</mat-icon>\r
        <span>Prix de r\xE9f\xE9rence GestStock : {{ fmt(data.product!.externalPrice!) }}</span>\r
        <button\r
          type="button"\r
          mat-stroked-button\r
          class="apply-price-btn"\r
          [disabled]="acceptingPrice()"\r
          (click)="acceptExternalPrice()"\r
          data-test="accept-price">\r
          {{ acceptingPrice() ? 'En cours...' : 'Appliquer' }}\r
        </button>\r
      </div>\r
      @if (acceptPriceError()) {\r
        <p class="geststock-price-error" role="alert">{{ acceptPriceError() }}</p>\r
      }\r
    }\r
\r
    @if (priceFromGeststock()) {\r
      @let cp = channelPrice()!;\r
      <div class="geststock-price-panel" data-test="geststock-price">\r
        @if (cp.approvedPrice !== null) {\r
          <p class="line">\r
            <mat-icon>verified</mat-icon>\r
            <span>Prix valid\xE9 par GestStock : <strong>{{ fmt(cp.approvedPrice) }}</strong></span>\r
          </p>\r
        } @else {\r
          <p class="line warn">\r
            <mat-icon>hourglass_empty</mat-icon>\r
            <span>Aucun prix valid\xE9 par GestStock : ce produit n\u2019est pas commandable en ligne.</span>\r
          </p>\r
        }\r
        @if (cp.referenceChangedSinceApproval) {\r
          <p class="line warn">\r
            <mat-icon>trending_flat</mat-icon>\r
            <span>Le prix de r\xE9f\xE9rence GestStock a chang\xE9 ({{ fmt(cp.referencePrice) }}) : vous pouvez proposer un nouveau prix.</span>\r
          </p>\r
        }\r
        @if (cp.pending; as pending) {\r
          @if (pending.status === 'PROPOSED') {\r
            <p class="line">\r
              <mat-icon>schedule</mat-icon>\r
              <span>Proposition en attente de validation : {{ fmt(pending.price) }}</span>\r
              <button type="button" mat-stroked-button class="apply-price-btn" [disabled]="priceBusy()"\r
                      (click)="withdrawPrice()" data-test="withdraw-price">Retirer</button>\r
            </p>\r
          } @else if (pending.status === 'REJECTED') {\r
            <p class="line warn">\r
              <mat-icon>block</mat-icon>\r
              <span>Proposition refus\xE9e : {{ fmt(pending.price) }}@if (pending.rejectionReason) { \u2014 {{ pending.rejectionReason }}}</span>\r
            </p>\r
          }\r
        }\r
        <div class="propose-row">\r
          <mat-form-field appearance="outline" subscriptSizing="dynamic">\r
            <mat-label>Proposer un prix</mat-label>\r
            <input matInput type="number" min="0" [formControl]="proposedPrice" data-test="proposed-price" />\r
            <span matSuffix class="currency-suffix">FCFA</span>\r
          </mat-form-field>\r
          <button type="button" mat-flat-button [disabled]="priceBusy() || proposedPrice.invalid"\r
                  (click)="proposePrice()" data-test="propose-price">\r
            {{ priceBusy() ? 'En cours...' : 'Proposer' }}\r
          </button>\r
        </div>\r
        <p class="hint">Le prix se valide dans GestStock ; il ne change en boutique qu\u2019une fois valid\xE9.</p>\r
        @if (priceError()) {\r
          <p class="geststock-price-error" role="alert" data-test="price-error">{{ priceError() }}</p>\r
        }\r
      </div>\r
    }\r
\r
    <!-- Promo toggle : sans objet quand le prix est valid\xE9 dans GestStock -->\r
    @if (!priceFromGeststock()) {\r
      <div class="promo-toggle" data-test="promo-toggle">\r
        <div class="toggle-label">\r
          <mat-icon>local_offer</mat-icon>\r
          <span>Appliquer une promotion</span>\r
        </div>\r
        <mat-slide-toggle [checked]="hasPromo()" (change)="togglePromo($event.checked)" color="warn" />\r
      </div>\r
    }\r
\r
    @if (hasPromo()) {\r
      <div class="promo-block">\r
        <span class="promo-presets-label">R\xE9duction</span>\r
        <div class="promo-presets-grid">\r
          @for (p of promoPresets; track p) {\r
            <button type="button" class="preset-btn" [class.active]="promoPreset() === p"\r
                    (click)="selectPromoPreset(p)">{{ p }}%</button>\r
          }\r
          <button type="button" class="preset-btn" [class.active]="promoPreset() === 'other'"\r
                  (click)="selectPromoOther()">Autre</button>\r
        </div>\r
\r
        @if (promoPreset() === 'other') {\r
          <mat-form-field appearance="outline">\r
            <mat-label>Pourcentage personnalis\xE9</mat-label>\r
            <input matInput type="number" formControlName="promotion" placeholder="25" min="0" max="99"\r
                   (input)="onPromotionInput()" />\r
            <span matSuffix>%</span>\r
            @if (form.get('promotion')?.hasError('min') || form.get('promotion')?.hasError('max')) {\r
              <mat-error>La r\xE9duction doit \xEAtre entre 0 et 99%</mat-error>\r
            }\r
          </mat-form-field>\r
        }\r
\r
        <mat-form-field appearance="outline">\r
          <mat-label>Prix final</mat-label>\r
          <input matInput type="number" formControlName="finalPrice" placeholder="8000" min="0"\r
                 (input)="onFinalPriceInput()" />\r
          <span matSuffix class="currency-suffix">FCFA</span>\r
        </mat-form-field>\r
        @if (isFinalPriceInvalid()) {\r
          <p class="promo-error">Le prix final doit \xEAtre positif et inf\xE9rieur au prix normal.</p>\r
        }\r
\r
        @if (form.get('price')?.value && form.get('promotion')?.value && !isFinalPriceInvalid()) {\r
          <div class="price-preview">\r
            <div class="price-before">\r
              <span class="label">Prix normal :</span>\r
              <span class="value striked">{{ fmt($safeNavigationMigration(form.get('price')?.value)) }}</span>\r
            </div>\r
            <div class="price-after">\r
              <span class="label">Prix final :</span>\r
              <span class="value promo" [style.color]="data.category.color">{{ fmt(discountedPrice()) }}</span>\r
              <span class="badge-mini" [style.background]="data.category.color">-{{ form.get('promotion')?.value }}%</span>\r
            </div>\r
          </div>\r
        }\r
      </div>\r
    }\r
\r
    <!-- Disponibilit\xE9 -->\r
    <p class="pf-section">Disponibilit\xE9</p>\r
    <div class="promo-toggle stock-toggle" [class.is-out]="!form.get('inStock')?.value">\r
      <div class="toggle-label">\r
        <mat-icon [style.color]="form.get('inStock')?.value ? '#2e7d32' : '#c62828'">\r
          {{ form.get('inStock')?.value ? 'check_circle' : 'cancel' }}\r
        </mat-icon>\r
        <span>{{ form.get('inStock')?.value ? 'En stock' : 'Rupture de stock' }}</span>\r
      </div>\r
      <mat-slide-toggle formControlName="inStock" color="primary" />\r
    </div>\r
\r
    @if (availabilityAt(); as at) {\r
      <div class="geststock-price-notice" data-test="geststock-availability">\r
        <mat-icon>{{ availabilityStale() ? 'schedule' : 'inventory_2' }}</mat-icon>\r
        <span>\r
          Disponibilit\xE9 fournie par GestStock : {{ data.product?.stock ?? 0 }}\r
          ({{ availabilityStale() ? '\xE0 confirmer, ' : '' }}mise \xE0 jour le {{ at | date: 'dd/MM/yyyy \xE0 HH:mm' }}).\r
          Le stock se g\xE8re dans GestStock.\r
        </span>\r
      </div>\r
    }\r
\r
    <mat-form-field appearance="outline">\r
      <mat-label>Stock disponible (optionnel)</mat-label>\r
      <input matInput type="number" formControlName="stock" placeholder="50" min="0" />\r
      <mat-icon matSuffix>warehouse</mat-icon>\r
    </mat-form-field>\r
\r
    <p class="pf-section">D\xE9tails</p>\r
    <mat-form-field appearance="outline">\r
      <mat-label>Description (optionnel)</mat-label>\r
      <textarea matInput formControlName="description" rows="3" placeholder="Mati\xE8re, taille, couleur, conseils d'utilisation\u2026"></textarea>\r
    </mat-form-field>\r
\r
    <div class="form-actions">\r
      <button type="button" mat-stroked-button (click)="onCancel()" class="btn-cancel">Annuler</button>\r
      <button type="submit" mat-raised-button class="btn-save"\r
              [disabled]="form.invalid || uploading() || isFinalPriceInvalid()">\r
        <mat-icon>{{ data.mode === 'add' ? 'add_shopping_cart' : 'save' }}</mat-icon>\r
        {{ data.mode === 'add' ? 'Ajouter le produit' : 'Enregistrer' }}\r
      </button>\r
    </div>\r
  </form>\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/products/product-form/product-form.component.scss */\n.form-dialog {\n  --cat: var(--primary);\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 540px;\n  max-height: 90vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  background: #fff;\n  border-radius: 20px;\n}\n.dialog-header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 18px 14px 20px;\n  background: rgba(255, 255, 255, 0.96);\n  border-bottom: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dialog-header .header-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  background: color-mix(in srgb, var(--accent) 12%, white);\n  color: var(--accent);\n}\n.dialog-header .header-icon mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.dialog-header .header-text {\n  flex: 1;\n  min-width: 0;\n}\n.dialog-header .header-text h2 {\n  margin: 0 0 4px;\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #111827;\n}\n.dialog-header .cat-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  padding: 2px 9px 2px 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--cat) 12%, white);\n  color: color-mix(in srgb, var(--cat) 80%, black);\n  font-size: 12px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.dialog-header .cat-chip mat-icon {\n  flex-shrink: 0;\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.dialog-header .close-btn {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #4b5563;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dialog-header .close-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.dialog-header .close-btn:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.dialog-header .close-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.pf-section {\n  margin: 8px 0 -4px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-section:first-child {\n  margin-top: 0;\n}\n.image-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px 20px 18px;\n  background: #f8fafc;\n  border-bottom: 1px solid #f1f3f5;\n}\n.image-section .pf-section {\n  margin: 0;\n}\n.image-mode-tabs {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 12px;\n  background: #eef0f3;\n}\n.image-mode-tabs .mode-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 8px;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: #4b5563;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    box-shadow 0.15s;\n}\n.image-mode-tabs .mode-tab mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.image-mode-tabs .mode-tab:hover:not(.active) {\n  color: #111827;\n}\n.image-mode-tabs .mode-tab:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.image-mode-tabs .mode-tab.active {\n  background: #fff;\n  color: color-mix(in srgb, var(--accent) 85%, black);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n.image-content {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.image-preview {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 88px;\n  height: 88px;\n  overflow: hidden;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  box-shadow: 0 6px 16px -10px rgba(15, 23, 42, 0.35);\n}\n.image-preview .emoji-display {\n  font-size: 44px;\n  line-height: 1;\n}\n.image-preview .url-thumb {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.image-preview .img-placeholder {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  color: #d1d5db;\n}\n.hidden-input {\n  display: none;\n}\n.url-input-wrap {\n  flex: 1;\n  min-width: 0;\n}\n.url-input-wrap .full-width {\n  width: 100%;\n}\n.url-input-wrap .url-hint {\n  margin: -8px 0 0;\n  padding: 0 4px;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.upload-zone {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.upload-btn {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 44px;\n  margin: 0;\n  padding: 0 14px;\n  border: 1.5px dashed #d1d5db;\n  border-radius: 12px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.upload-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--accent);\n}\n.upload-btn:hover:not(:disabled) {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 5%, white);\n  color: color-mix(in srgb, var(--accent) 85%, black);\n}\n.upload-btn:disabled {\n  opacity: 0.6;\n  cursor: progress;\n}\n.upload-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.upload-btn.camera {\n  border-style: solid;\n  border-color: #e5e7eb;\n}\n.upload-btn.camera mat-icon {\n  color: #6b7280;\n}\n.upload-ok,\n.upload-err {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  font-weight: 700;\n}\n.upload-ok mat-icon,\n.upload-err mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.upload-ok {\n  color: #059669;\n}\n.upload-err {\n  color: #dc2626;\n}\n.spin {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.emoji-grid {\n  flex: 1;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.emoji-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 38px;\n  padding: 0;\n  border: 1.5px solid transparent;\n  border-radius: 10px;\n  background: #fff;\n  font-size: 20px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    transform 0.15s;\n}\n.emoji-btn:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.emoji-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.emoji-btn.selected {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 10%, white);\n}\n.form-body {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 20px 0;\n}\n.row-2 {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 12px;\n}\n.currency-suffix {\n  padding-right: 4px;\n  font-family: var(--font-display);\n  font-size: 11.5px;\n  font-weight: 700;\n  color: #6b7280;\n}\n.promo-toggle {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 14px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n}\n.promo-toggle .toggle-label {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  color: #111827;\n}\n.promo-toggle .toggle-label mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: #dc2626;\n}\n.promo-toggle.stock-toggle {\n  background: #f0fdf4;\n  border-color: #bbf7d0;\n}\n.promo-toggle.stock-toggle.is-out {\n  background: #fef2f2;\n  border-color: #fecaca;\n}\n.promo-block {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 14px;\n  border: 1px dashed #fca5a5;\n  border-radius: 14px;\n  background: #fff7f7;\n}\n.promo-presets-label {\n  font-size: 12px;\n  font-weight: 700;\n  color: #6b7280;\n}\n.promo-presets-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n.promo-presets-grid .preset-btn {\n  height: 38px;\n  margin: 0;\n  padding: 0 6px;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.promo-presets-grid .preset-btn:hover:not(.active) {\n  border-color: #d1d5db;\n}\n.promo-presets-grid .preset-btn:focus-visible {\n  outline: 2px solid #dc2626;\n  outline-offset: 1px;\n}\n.promo-presets-grid .preset-btn.active {\n  border-color: #dc2626;\n  background: #dc2626;\n  color: #fff;\n}\n.promo-error {\n  margin: -6px 0 0;\n  font-size: 12.5px;\n  color: #dc2626;\n}\n.price-preview {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 12px 14px;\n  border: 1px solid #eceef2;\n  border-radius: 12px;\n  background: #fff;\n}\n.price-preview .price-before,\n.price-preview .price-after {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.price-preview .price-before .label,\n.price-preview .price-after .label {\n  min-width: 90px;\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.price-preview .price-before .value,\n.price-preview .price-after .value {\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 800;\n}\n.price-preview .price-before .value.striked,\n.price-preview .price-after .value.striked {\n  font-weight: 600;\n  color: #9ca3af;\n  text-decoration: line-through;\n}\n.price-preview .price-before .value.promo,\n.price-preview .price-after .value.promo {\n  font-size: 17px;\n}\n.price-preview .badge-mini {\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-family: var(--font-display);\n  font-size: 11px;\n  font-weight: 800;\n  color: #fff;\n}\n.form-actions {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  gap: 10px;\n  margin: 6px -20px 0;\n  padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: rgba(255, 255, 255, 0.96);\n  border-top: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.form-actions .btn-cancel {\n  flex: 1;\n  height: 48px;\n  border-radius: 12px !important;\n  border-color: #e5e7eb !important;\n  color: #374151 !important;\n  font-family: var(--font-display) !important;\n  font-weight: 700 !important;\n}\n.form-actions .btn-save {\n  flex: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 48px;\n  border: none !important;\n  border-radius: 12px !important;\n  background: var(--accent) !important;\n  color: #fff !important;\n  font-family: var(--font-display) !important;\n  font-weight: 700 !important;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 90%, transparent) !important;\n}\n.form-actions .btn-save:disabled {\n  opacity: 0.5;\n  box-shadow: none !important;\n}\n.form-actions .btn-save mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@media (max-width: 480px) {\n  .form-dialog {\n    max-height: 92vh;\n    border-radius: 18px;\n  }\n  .dialog-header {\n    padding: 14px 14px 12px 16px;\n  }\n  .image-section {\n    padding: 14px 16px 16px;\n  }\n  .form-body {\n    padding: 16px 16px 0;\n  }\n  .form-actions {\n    margin: 6px -16px 0;\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .image-preview {\n    width: 72px;\n    height: 72px;\n  }\n  .image-preview .emoji-display {\n    font-size: 36px;\n  }\n  .row-2 {\n    grid-template-columns: 1fr;\n  }\n  .image-mode-tabs .mode-tab {\n    font-size: 12.5px;\n  }\n}\n.geststock-sync-badge {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #e8f0fe;\n  color: #1a73e8;\n  border-radius: 8px;\n  padding: 8px 12px;\n  font-size: 0.88rem;\n  margin-bottom: 4px;\n}\n.geststock-sync-badge mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex: none;\n}\n.geststock-price-notice {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: #fff8e1;\n  color: #795548;\n  border-radius: 8px;\n  padding: 8px 12px;\n  font-size: 0.88rem;\n  flex-wrap: wrap;\n}\n.geststock-price-notice mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex: none;\n  color: #f57f17;\n}\n.geststock-price-notice .apply-price-btn {\n  margin-left: auto;\n  font-size: 0.82rem;\n  height: 30px;\n  line-height: 28px;\n  padding: 0 10px;\n}\n.geststock-price-panel {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  background: #f1f8e9;\n  color: #33691e;\n  border-radius: 8px;\n  padding: 10px 12px;\n  font-size: 0.88rem;\n  margin-bottom: 8px;\n}\n.geststock-price-panel .line {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n}\n.geststock-price-panel .line.warn {\n  color: #795548;\n}\n.geststock-price-panel .line mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.geststock-price-panel .apply-price-btn {\n  margin-left: auto;\n  font-size: 0.82rem;\n  height: 30px;\n  line-height: 28px;\n  padding: 0 10px;\n}\n.geststock-price-panel .propose-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.geststock-price-panel .propose-row mat-form-field {\n  flex: 1;\n}\n.geststock-price-panel .hint {\n  margin: 0;\n  font-size: 0.8rem;\n  color: #616161;\n}\n.geststock-price-error {\n  color: #b71c1c;\n  font-size: 0.85rem;\n  margin: 0 0 4px;\n}\n.geststock-match-panel {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 12px;\n  margin-bottom: 12px;\n  border-radius: 10px;\n  background: #f0f7ff;\n  font-size: 13px;\n  color: #1e3a8a;\n}\n.geststock-match-panel .match-actions {\n  display: flex;\n  gap: 8px;\n}\n.geststock-match-panel .match-error {\n  width: 100%;\n  margin: 4px 0 0;\n  color: #b71c1c;\n}\n/*# sourceMappingURL=product-form.component.css.map */\n'] }]
  }], () => [{ type: FormBuilder }, { type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], { fileInputRef: [{
    type: ViewChild,
    args: ["fileInputRef"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductFormComponent, { className: "ProductFormComponent", filePath: "src/app/features/products/product-form/product-form.component.ts", lineNumber: 55 });
})();

// src/app/features/products/product-list/product-list.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function ProductListComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
    \u0275\u0275text(3);
  }
  if (rf & 2) {
    const cat_r1 = ctx;
    \u0275\u0275styleProp("--%NS%cat", cat_r1.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r1.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r1.name, " ");
  }
}
function ProductListComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Mes produits ");
  }
}
function ProductListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
    \u0275\u0275elementStart(1, "span", 20);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.stockCounts().out, " en rupture");
  }
}
function ProductListComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "close");
    \u0275\u0275elementEnd()();
  }
}
function ProductListComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function ProductListComponent_For_46_Template_button_click_0_listener() {
      const cat_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCategoryChange(cat_r5.id));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%cat", cat_r5.color);
    \u0275\u0275classProp("active", ctx_r1.selectedCategoryId() === cat_r5.id);
    \u0275\u0275attribute("aria-checked", ctx_r1.selectedCategoryId() === cat_r5.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r5.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", cat_r5.name, " ");
  }
}
function ProductListComponent_Conditional_48_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275element(1, "div", 23);
    \u0275\u0275elementStart(2, "div", 24);
    \u0275\u0275element(3, "div", 25)(4, "div", 26)(5, "div", 27);
    \u0275\u0275elementEnd()();
  }
}
function ProductListComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ProductListComponent_Conditional_48_For_1_Template, 6, 0, "div", 22, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.skeletonRows);
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 48);
    \u0275\u0275listener("error", function ProductListComponent_Conditional_49_For_1_Conditional_2_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", product_r9.image)("alt", product_r9.name);
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r9.image || "\u{1F6CD}\uFE0F");
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1, "Rupture");
    \u0275\u0275elementEnd();
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("-", product_r9.promotion, "%");
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37)(1, "mat-icon");
    \u0275\u0275text(2, "schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Prix en attente ");
    \u0275\u0275elementEnd();
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r11 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r11.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r11.name);
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "s");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fmt(product_r9.originalPrice));
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const product_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate2(" \xB7 ", product_r9.stock, " ", product_r9.unit || "unit\xE9" + (product_r9.stock > 1 ? "s" : ""), " ");
  }
}
function ProductListComponent_Conditional_49_For_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const product_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 ", product_r9.unit, " ");
  }
}
function ProductListComponent_Conditional_49_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 30)(1, "button", 31);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_For_1_Template_button_click_1_listener($event) {
      const product_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openProductDetail(product_r9, $event));
    });
    \u0275\u0275conditionalCreate(2, ProductListComponent_Conditional_49_For_1_Conditional_2_Template, 1, 2, "img", 32)(3, ProductListComponent_Conditional_49_For_1_Conditional_3_Template, 2, 1, "span", 33);
    \u0275\u0275elementStart(4, "span", 34);
    \u0275\u0275conditionalCreate(5, ProductListComponent_Conditional_49_For_1_Conditional_5_Template, 2, 0, "span", 35);
    \u0275\u0275conditionalCreate(6, ProductListComponent_Conditional_49_For_1_Conditional_6_Template, 2, 1, "span", 36);
    \u0275\u0275conditionalCreate(7, ProductListComponent_Conditional_49_For_1_Conditional_7_Template, 4, 0, "span", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, ProductListComponent_Conditional_49_For_1_Conditional_8_Template, 4, 2, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 24)(10, "h3", 39);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 40)(13, "strong");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, ProductListComponent_Conditional_49_For_1_Conditional_15_Template, 2, 1, "s");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 41);
    \u0275\u0275element(17, "span", 42);
    \u0275\u0275text(18);
    \u0275\u0275conditionalCreate(19, ProductListComponent_Conditional_49_For_1_Conditional_19_Template, 1, 2)(20, ProductListComponent_Conditional_49_For_1_Conditional_20_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 43)(22, "button", 44);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_For_1_Template_button_click_22_listener($event) {
      const product_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEditDialog(product_r9, $event));
    });
    \u0275\u0275elementStart(23, "mat-icon");
    \u0275\u0275text(24, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(25, " Modifier ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 45);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_For_1_Template_button_click_26_listener($event) {
      const product_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.shareProduct(product_r9, $event));
    });
    \u0275\u0275elementStart(27, "mat-icon");
    \u0275\u0275text(28, "share");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "button", 46);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_For_1_Template_button_click_29_listener($event) {
      const product_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.duplicateProduct(product_r9, $event));
    });
    \u0275\u0275elementStart(30, "mat-icon");
    \u0275\u0275text(31, "content_copy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 47);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_For_1_Template_button_click_32_listener($event) {
      const product_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteProduct(product_r9, $event));
    });
    \u0275\u0275elementStart(33, "mat-icon");
    \u0275\u0275text(34, "delete_outline");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const product_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%cat", ctx_r1.getCategoryFor(product_r9)?.color ?? "#9ca3af");
    \u0275\u0275classProp("is-out", !product_r9.inStock);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Voir " + product_r9.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isUrl(product_r9.image) ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!product_r9.inStock ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r9.promotion ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r9.external?.source === "geststock" && (!product_r9.price || product_r9.price === 0) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_18_0 = ctx_r1.selectedCategoryId() === "all" && ctx_r1.getCategoryFor(product_r9)) ? 8 : -1, tmp_18_0);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", product_r9.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(product_r9.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.fmt(product_r9.price));
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r9.originalPrice ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pl-dot--out", !product_r9.inStock);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", product_r9.inStock ? "En stock" : "Rupture", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(product_r9.stock !== void 0 && product_r9.stock !== null ? 19 : product_r9.unit ? 20 : -1);
  }
}
function ProductListComponent_Conditional_49_ForEmpty_2_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275textInterpolate1(" Aucun r\xE9sultat pour \xAB ", ctx_r1.searchQuery(), " \xBB. ");
  }
}
function ProductListComponent_Conditional_49_ForEmpty_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1, "Aucun produit ne correspond");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275conditionalCreate(3, ProductListComponent_Conditional_49_ForEmpty_2_Conditional_4_Conditional_3_Template, 1, 1);
    \u0275\u0275text(4, " Essayez d'autres filtres. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 50);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_ForEmpty_2_Conditional_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.resetFilters());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "filter_alt_off");
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " R\xE9initialiser les filtres ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.searchQuery() ? 3 : -1);
  }
}
function ProductListComponent_Conditional_49_ForEmpty_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Ajoutez votre premier produit pour le voir appara\xEEtre dans votre boutique.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 51);
    \u0275\u0275listener("click", function ProductListComponent_Conditional_49_ForEmpty_2_Conditional_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openAddDialog());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Ajouter un produit ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedCategory() ? "Aucun produit dans cette cat\xE9gorie" : "Aucun produit pour le moment");
  }
}
function ProductListComponent_Conditional_49_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "span", 49)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, ProductListComponent_Conditional_49_ForEmpty_2_Conditional_4_Template, 9, 1)(5, ProductListComponent_Conditional_49_ForEmpty_2_Conditional_5_Template, 8, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.hasActiveFilters() ? "search_off" : "inventory_2");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasActiveFilters() ? 4 : 5);
  }
}
function ProductListComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ProductListComponent_Conditional_49_For_1_Template, 35, 18, "article", 28, _forTrack02, false, ProductListComponent_Conditional_49_ForEmpty_2_Template, 6, 2, "div", 29);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.filteredProducts());
  }
}
function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
var ProductListComponent = class _ProductListComponent {
  constructor() {
    this.productService = inject(ProductService);
    this.categoryService = inject(CategoryService);
    this.authService = inject(AuthService);
    this.dialog = inject(MatDialog);
    this.snackBar = inject(MatSnackBar);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.coverColor = computed(
      () => this.authService.company()?.coverColor ?? "",
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedCategoryId = signal(
      "all",
      ...ngDevMode ? [{ debugName: "selectedCategoryId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedDetailProduct = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedDetailProduct" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedDetailCategory = computed(
      () => {
        const p = this.selectedDetailProduct();
        return p ? this.getCategoryFor(p) : void 0;
      },
      ...ngDevMode ? [{ debugName: "selectedDetailCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categories = this.categoryService.categories;
    this.allProducts = this.productService.products;
    this.loading = this.productService.loading;
    this.skeletonRows = Array(8).fill(0);
    this.stockFilter = signal(
      "all",
      ...ngDevMode ? [{ debugName: "stockFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryProducts = computed(
      () => {
        const catId = this.selectedCategoryId();
        const all = this.allProducts();
        return catId === "all" ? all : all.filter((p) => p.categoryId === catId);
      },
      ...ngDevMode ? [{ debugName: "categoryProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stockCounts = computed(
      () => {
        const list = this.categoryProducts();
        const inStock = list.filter((p) => p.inStock).length;
        return { all: list.length, in: inStock, out: list.length - inStock };
      },
      ...ngDevMode ? [{ debugName: "stockCounts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredProducts = computed(
      () => {
        let result = this.categoryProducts();
        const q = normalize(this.searchQuery().trim());
        const stock = this.stockFilter();
        if (stock === "in")
          result = result.filter((p) => p.inStock);
        if (stock === "out")
          result = result.filter((p) => !p.inStock);
        if (q)
          result = result.filter((p) => normalize(p.name).includes(q) || normalize(p.description ?? "").includes(q));
        return result;
      },
      ...ngDevMode ? [{ debugName: "filteredProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasActiveFilters = computed(
      () => !!this.searchQuery().trim() || this.stockFilter() !== "all",
      ...ngDevMode ? [{ debugName: "hasActiveFilters" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedCategory = computed(
      () => this.categories().find((c) => c.id === this.selectedCategoryId()),
      ...ngDevMode ? [{ debugName: "selectedCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  openProductDetail(product, e) {
    e.stopPropagation();
    this.selectedDetailProduct.set(product);
  }
  closeProductDetail() {
    this.selectedDetailProduct.set(null);
  }
  resetFilters() {
    this.searchQuery.set("");
    this.stockFilter.set("all");
  }
  ngOnInit() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const catId = params.get("categoryId");
      this.selectedCategoryId.set(catId ?? "all");
    });
  }
  getCategoryFor(product) {
    return this.categories().find((c) => c.id === product.categoryId);
  }
  onCategoryChange(catId) {
    this.selectedCategoryId.set(catId);
    catId === "all" ? this.router.navigate(["/products"]) : this.router.navigate(["/products", catId]);
  }
  onSearch(value) {
    this.searchQuery.set(value);
  }
  clearSearch() {
    this.searchQuery.set("");
  }
  fmt(price) {
    return this.productService.formatPrice(price);
  }
  openAddDialog() {
    if (!this.categories().length) {
      this.dialog.open(ConfirmDialogComponent, {
        width: "380px",
        autoFocus: false,
        data: { title: "Aucune cat\xE9gorie", message: "Cr\xE9ez d'abord une cat\xE9gorie avant d'ajouter un produit.", confirmLabel: "OK", icon: "category", color: "#f57c00" }
      });
      return;
    }
    const category = this.selectedCategory();
    if (!category) {
      this.dialog.open(ConfirmDialogComponent, {
        width: "380px",
        autoFocus: false,
        data: { title: "Cat\xE9gorie requise", message: "Veuillez s\xE9lectionner une cat\xE9gorie dans le filtre avant d'ajouter un produit.", confirmLabel: "OK", icon: "category", color: "#1976d2" }
      });
      return;
    }
    this.dialog.open(ProductFormComponent, {
      width: "540px",
      maxWidth: "95vw",
      data: { mode: "add", category }
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.productService.add(result).subscribe({
          next: () => this.snack("\u2705 Produit ajout\xE9 !"),
          error: () => this.snack("\u274C \xC9chec de l'ajout du produit")
        });
      }
    });
  }
  openEditDialog(product, e) {
    e.stopPropagation();
    const category = this.getCategoryFor(product);
    if (!category)
      return;
    this.dialog.open(ProductFormComponent, {
      width: "540px",
      maxWidth: "95vw",
      data: { mode: "edit", product, category }
    }).afterClosed().subscribe((result) => {
      if (!result)
        return;
      if (result === PRODUCT_RELINKED) {
        this.productService.reload();
        this.snack("\u2705 Produit mis \xE0 jour");
        return;
      }
      this.dialog.open(ConfirmDialogComponent, { data: { title: "Modifier le produit", message: `Confirmer les modifications de "${product.name}" ?`, confirmLabel: "Confirmer", icon: "save", color: "#1976d2" }, width: "380px", autoFocus: false }).afterClosed().subscribe((ok) => {
        if (!ok)
          return;
        this.productService.update(product.id, result).subscribe({
          next: () => this.snack("\u2705 Produit modifi\xE9 !"),
          error: () => this.snack("\u274C \xC9chec de la modification du produit")
        });
      });
    });
  }
  /** Lien direct vers ce produit, avec aperçu (photo, nom, prix) sur WhatsApp et Facebook. */
  shareProduct(product, e) {
    e.stopPropagation();
    const slug = this.authService.company()?.slug;
    if (!slug)
      return;
    shareLink(product.name, `${product.name} \u2014 ${this.fmt(product.price)}`, productShareUrl(slug, product.id));
  }
  duplicateProduct(product, e) {
    e.stopPropagation();
    const category = this.getCategoryFor(product);
    if (!category)
      return;
    const _a = product, { id } = _a, productWithoutId = __objRest(_a, ["id"]);
    this.productService.add(__spreadProps(__spreadValues({}, productWithoutId), { name: `${product.name} (copie)` })).subscribe({
      next: () => this.snack("\u2705 Produit dupliqu\xE9 !"),
      error: () => this.snack("\u274C \xC9chec de la duplication du produit")
    });
  }
  deleteProduct(product, e) {
    e.stopPropagation();
    const ref = this.dialog.open(ConfirmDialogComponent, { data: { title: "Supprimer le produit", message: `Supprimer "${product.name}" ? Cette action est irr\xE9versible.`, confirmLabel: "Confirmer" }, width: "380px", autoFocus: false });
    ref.afterClosed().subscribe((ok) => {
      if (!ok)
        return;
      this.productService.delete(product.id).subscribe({
        next: () => this.snack("\u{1F5D1}\uFE0F Produit supprim\xE9"),
        error: () => this.snack("\u274C \xC9chec de la suppression du produit")
      });
    });
  }
  isUrl(value) {
    return !!value && (value.startsWith("http") || value.startsWith("data:"));
  }
  onImgError(event) {
    const el = event.target;
    el.style.display = "none";
    const parent = el.parentElement;
    if (parent) {
      const span = document.createElement("span");
      span.className = "product-emoji";
      span.textContent = "\u{1F6CD}\uFE0F";
      parent.appendChild(span);
    }
  }
  snack(msg) {
    this.snackBar.open(msg, "OK", { duration: 3e3, horizontalPosition: "center", verticalPosition: "bottom" });
  }
  static {
    this.\u0275fac = function ProductListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductListComponent, selectors: [["app-product-list"]], decls: 51, vars: 27, consts: [[1, "pl"], [1, "pl-head"], [1, "pl-head-text"], ["aria-label", "Fil d'Ariane", 1, "pl-crumb"], ["routerLink", "/categories"], [1, "pl-title"], [1, "pl-sub"], ["type", "button", "matRipple", "", 1, "pl-add", 3, "click"], [1, "pl-tools"], [1, "pl-search"], ["type", "search", "placeholder", "Rechercher un produit\u2026", "aria-label", "Rechercher un produit", 3, "input", "value"], ["type", "button", "aria-label", "Effacer la recherche", 1, "pl-search-clear"], ["role", "radiogroup", "aria-label", "Disponibilit\xE9", 1, "pl-stock"], ["type", "button", "role", "radio", 3, "click"], ["role", "radiogroup", "aria-label", "Filtrer par cat\xE9gorie", 1, "pl-cats"], ["type", "button", "role", "radio", 1, "pl-cat", 3, "click"], ["type", "button", "role", "radio", 1, "pl-cat", 3, "active", "--%NS%cat"], [1, "pl-grid"], [3, "closed", "product", "category"], [1, "pl-title-icon"], [1, "pl-sub-warn"], ["type", "button", "aria-label", "Effacer la recherche", 1, "pl-search-clear", 3, "click"], ["aria-hidden", "true", 1, "pl-card", "pl-card--skel"], [1, "pl-media", "skel"], [1, "pl-body"], [1, "skel", "skel-line", 2, "width", "75%"], [1, "skel", "skel-line", 2, "width", "45%"], [1, "skel", "skel-line", 2, "width", "60%", "height", "30px", "margin-top", "8px"], [1, "pl-card", 3, "is-out", "--%NS%cat"], [1, "pl-empty"], [1, "pl-card"], ["type", "button", 1, "pl-media", 3, "click"], ["loading", "lazy", 3, "src", "alt"], [1, "product-emoji"], [1, "pl-badges"], [1, "pl-badge", "pl-badge--out"], [1, "pl-badge", "pl-badge--promo"], ["data-test", "pending-price-badge", 1, "pl-badge", "pl-badge--pending"], [1, "pl-cat-tag"], [1, "pl-name", 3, "title"], [1, "pl-price"], [1, "pl-meta"], [1, "pl-dot"], [1, "pl-actions"], ["type", "button", 1, "pl-btn", "pl-btn--edit", 3, "click"], ["type", "button", "matTooltip", "Partager", "aria-label", "Partager ce produit", 1, "pl-icon", 3, "click"], ["type", "button", "matTooltip", "Dupliquer", "aria-label", "Dupliquer ce produit", 1, "pl-icon", 3, "click"], ["type", "button", "matTooltip", "Supprimer", "aria-label", "Supprimer ce produit", 1, "pl-icon", "pl-icon--danger", 3, "click"], ["loading", "lazy", 3, "error", "src", "alt"], [1, "pl-empty-icon"], ["type", "button", 1, "pl-btn", "pl-btn--ghost", 3, "click"], ["type", "button", 1, "pl-add", 3, "click"]], template: function ProductListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "nav", 3)(4, "a", 4);
        \u0275\u0275text(5, "Cat\xE9gories");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "mat-icon");
        \u0275\u0275text(7, "chevron_right");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "h1", 5);
        \u0275\u0275conditionalCreate(11, ProductListComponent_Conditional_11_Template, 4, 4)(12, ProductListComponent_Conditional_12_Template, 1, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "p", 6);
        \u0275\u0275text(14);
        \u0275\u0275conditionalCreate(15, ProductListComponent_Conditional_15_Template, 3, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "button", 7);
        \u0275\u0275listener("click", function ProductListComponent_Template_button_click_16_listener() {
          return ctx.openAddDialog();
        });
        \u0275\u0275elementStart(17, "mat-icon");
        \u0275\u0275text(18, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "span");
        \u0275\u0275text(20, "Nouveau produit");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(21, "div", 8)(22, "label", 9)(23, "mat-icon");
        \u0275\u0275text(24, "search");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "input", 10);
        \u0275\u0275listener("input", function ProductListComponent_Template_input_input_25_listener($event) {
          return ctx.onSearch($event.target.value);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(26, ProductListComponent_Conditional_26_Template, 3, 0, "button", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "div", 12)(28, "button", 13);
        \u0275\u0275listener("click", function ProductListComponent_Template_button_click_28_listener() {
          return ctx.stockFilter.set("all");
        });
        \u0275\u0275text(29, "Tous ");
        \u0275\u0275elementStart(30, "span");
        \u0275\u0275text(31);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "button", 13);
        \u0275\u0275listener("click", function ProductListComponent_Template_button_click_32_listener() {
          return ctx.stockFilter.set("in");
        });
        \u0275\u0275text(33, "En stock ");
        \u0275\u0275elementStart(34, "span");
        \u0275\u0275text(35);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "button", 13);
        \u0275\u0275listener("click", function ProductListComponent_Template_button_click_36_listener() {
          return ctx.stockFilter.set("out");
        });
        \u0275\u0275text(37, "Rupture ");
        \u0275\u0275elementStart(38, "span");
        \u0275\u0275text(39);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(40, "div", 14)(41, "button", 15);
        \u0275\u0275listener("click", function ProductListComponent_Template_button_click_41_listener() {
          return ctx.onCategoryChange("all");
        });
        \u0275\u0275elementStart(42, "mat-icon");
        \u0275\u0275text(43, "apps");
        \u0275\u0275elementEnd();
        \u0275\u0275text(44, " Toutes ");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(45, ProductListComponent_For_46_Template, 4, 7, "button", 16, _forTrack02);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "div", 17);
        \u0275\u0275conditionalCreate(48, ProductListComponent_Conditional_48_Template, 2, 0)(49, ProductListComponent_Conditional_49_Template, 3, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(50, "app-product-detail-modal", 18);
        \u0275\u0275listener("closed", function ProductListComponent_Template_app_product_detail_modal_closed_50_listener() {
          return ctx.closeProductDetail();
        });
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_2_0;
        \u0275\u0275styleProp("--%NS%accent", ctx.coverColor() || null);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.selectedCategory()?.name ?? "Tous les produits");
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_2_0 = ctx.selectedCategory()) ? 11 : 12, tmp_2_0);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2(" ", ctx.stockCounts().all, " produit", ctx.stockCounts().all > 1 ? "s" : "", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.stockCounts().out > 0 ? 15 : -1);
        \u0275\u0275advance(10);
        \u0275\u0275property("value", ctx.searchQuery());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.searchQuery() ? 26 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("active", ctx.stockFilter() === "all");
        \u0275\u0275attribute("aria-checked", ctx.stockFilter() === "all");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stockCounts().all);
        \u0275\u0275advance();
        \u0275\u0275classProp("active", ctx.stockFilter() === "in");
        \u0275\u0275attribute("aria-checked", ctx.stockFilter() === "in");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stockCounts().in);
        \u0275\u0275advance();
        \u0275\u0275classProp("active", ctx.stockFilter() === "out");
        \u0275\u0275attribute("aria-checked", ctx.stockFilter() === "out");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.stockCounts().out);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("active", ctx.selectedCategoryId() === "all");
        \u0275\u0275attribute("aria-checked", ctx.selectedCategoryId() === "all");
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.categories());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 48 : 49);
        \u0275\u0275advance(2);
        \u0275\u0275property("product", ctx.selectedDetailProduct())("category", ctx.selectedDetailCategory());
      }
    }, dependencies: [
      RouterLink,
      FormsModule,
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatButtonModule,
      MatRippleModule,
      MatRipple,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip,
      ProductDetailModalComponent
    ], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.pl[_ngcontent-%COMP%] {\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4px 4px 24px;\n  box-sizing: border-box;\n}\n.pl-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 0 0 18px;\n}\n.pl-head-text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.pl-crumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  margin: 0 0 6px;\n  font-size: 12.5px;\n  color: #9ca3af;\n}\n.pl-crumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n  font-weight: 600;\n  text-decoration: none;\n}\n.pl-crumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.pl-crumb[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pl-crumb[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pl-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n  color: #111827;\n}\n.pl-title-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: color-mix(in srgb, var(--%NS%cat) 14%, white);\n  color: var(--%NS%cat);\n}\n.pl-title-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pl-sub[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.pl-sub-warn[_ngcontent-%COMP%] {\n  color: #dc2626;\n  font-weight: 600;\n}\n.pl-add[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  margin: 0;\n  padding: 0 18px 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--%NS%accent);\n  color: #fff;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--%NS%accent) 90%, transparent);\n  transition: filter 0.15s, transform 0.1s;\n}\n.pl-add[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pl-add[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n.pl-add[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.pl-add[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.pl-tools[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 0 0 12px;\n}\n.pl-search[_ngcontent-%COMP%] {\n  flex: 1 1 260px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  height: 44px;\n  padding: 0 6px 0 12px;\n  border: 1px solid var(--%NS%input-border);\n  border-radius: 12px;\n  background: #fff;\n  cursor: text;\n  transition: var(--%NS%input-transition);\n}\n.pl-search[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover);\n}\n.pl-search[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%input-border-focus);\n  box-shadow: var(--%NS%input-focus-ring);\n}\n.pl-search[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%input-icon, #9ca3af);\n}\n.pl-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  outline: none;\n  background: transparent;\n  font: inherit;\n  font-size: 14px;\n  color: #111827;\n}\n.pl-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder);\n}\n.pl-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-search-cancel-button {\n  display: none;\n}\n.pl-search-clear[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  cursor: pointer;\n}\n.pl-search-clear[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pl-search-clear[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.pl-stock[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 12px;\n  background: #eef0f3;\n}\n.pl-stock[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 38px;\n  margin: 0;\n  padding: 0 12px;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: #4b5563;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    box-shadow 0.15s;\n}\n.pl-stock[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  min-width: 20px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: rgba(15, 23, 42, 0.07);\n  font-size: 11.5px;\n  font-weight: 700;\n  text-align: center;\n}\n.pl-stock[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: #111827;\n}\n.pl-stock[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 1px;\n}\n.pl-stock[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #111827;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n.pl-stock[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%accent) 14%, white);\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n}\n.pl-cats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin: 0 -4px 18px;\n  padding: 2px 4px 4px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.pl-cats[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.pl-cat[_ngcontent-%COMP%] {\n  --%NS%cat: #111827;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 14px 0 10px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.pl-cat[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: var(--%NS%cat);\n}\n.pl-cat[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n}\n.pl-cat[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cat);\n  outline-offset: 2px;\n}\n.pl-cat.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%cat);\n  background: var(--%NS%cat);\n  color: #fff;\n}\n.pl-cat.active[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.pl-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n.pl-card[_ngcontent-%COMP%] {\n  --%NS%cat: #9ca3af;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow: hidden;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition:\n    box-shadow 0.2s,\n    transform 0.2s,\n    border-color 0.2s;\n}\n.pl-card[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 16px 32px -22px rgba(15, 23, 42, 0.35);\n}\n.pl-card.is-out[_ngcontent-%COMP%]   .pl-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.pl-card.is-out[_ngcontent-%COMP%]   .pl-media[_ngcontent-%COMP%]   .product-emoji[_ngcontent-%COMP%] {\n  filter: grayscale(0.7);\n  opacity: 0.7;\n}\n.pl-media[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  aspect-ratio: 1/1;\n  width: 100%;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n  border: none;\n  background: color-mix(in srgb, var(--%NS%cat) 9%, #f8fafc);\n  cursor: zoom-in;\n}\n.pl-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.35s ease;\n}\n.pl-media[_ngcontent-%COMP%]   .product-emoji[_ngcontent-%COMP%] {\n  font-size: 52px;\n  line-height: 1;\n}\n.pl-media[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.pl-media[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--%NS%accent);\n  outline-offset: -3px;\n}\n.pl-badges[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  left: 8px;\n  right: 8px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  pointer-events: none;\n}\n.pl-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 3px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #fff;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);\n}\n.pl-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n}\n.pl-badge--out[_ngcontent-%COMP%] {\n  background: #111827;\n}\n.pl-badge--promo[_ngcontent-%COMP%] {\n  background: #dc2626;\n}\n.pl-badge--pending[_ngcontent-%COMP%] {\n  background: #d97706;\n}\n.pl-cat-tag[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 8px;\n  bottom: 8px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: calc(100% - 16px);\n  padding: 3px 8px 3px 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.92);\n  color: #374151;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.pl-cat-tag[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n  color: var(--%NS%cat);\n}\n.pl-body[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px;\n}\n.pl-name[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 1.35;\n  color: #111827;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  min-height: 2.7em;\n}\n.pl-price[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 0 6px;\n}\n.pl-price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15.5px;\n  font-weight: 800;\n  color: #111827;\n}\n.pl-price[_ngcontent-%COMP%]   s[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #9ca3af;\n}\n.pl-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  color: #6b7280;\n}\n.pl-dot[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #059669;\n  box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.15);\n}\n.pl-dot--out[_ngcontent-%COMP%] {\n  background: #dc2626;\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);\n}\n.pl-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-top: auto;\n  padding-top: 10px;\n}\n.pl-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 34px;\n  margin: 0;\n  padding: 0 12px;\n  border-radius: 10px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.pl-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.pl-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.pl-btn--edit[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n}\n.pl-btn--%NS%edit[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%accent) 16%, white);\n}\n.pl-btn--ghost[_ngcontent-%COMP%] {\n  height: 40px;\n  border: 1px solid #e5e7eb;\n  background: #fff;\n  color: #111827;\n}\n.pl-btn--%NS%ghost[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n}\n.pl-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #eceef2;\n  border-radius: 10px;\n  background: #fff;\n  color: #6b7280;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.pl-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pl-icon[_ngcontent-%COMP%]:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.pl-icon[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.pl-icon--%NS%danger[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #dc2626;\n}\n.pl-empty[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n  text-align: center;\n}\n.pl-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  font-weight: 800;\n  color: #111827;\n}\n.pl-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 18px;\n  max-width: 380px;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #6b7280;\n}\n.pl-empty-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 60px;\n  height: 60px;\n  margin: 0 0 14px;\n  border-radius: 18px;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n  color: var(--%NS%accent);\n}\n.pl-empty-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n}\n.pl-card--skel[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n.skel[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #f1f3f5 25%,\n      #e7eaee 37%,\n      #f1f3f5 63%);\n  background-size: 400% 100%;\n  animation: _ngcontent-%COMP%_pl-shimmer 1.3s ease infinite;\n}\n.pl-media.skel[_ngcontent-%COMP%] {\n  border-radius: 0;\n  cursor: default;\n}\n.skel-line[_ngcontent-%COMP%] {\n  height: 12px;\n  margin: 4px 0;\n}\n@keyframes _ngcontent-%COMP%_pl-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n@media (max-width: 420px) {\n  .pl-add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .pl-add[_ngcontent-%COMP%] {\n    width: 44px;\n    padding: 0;\n    justify-content: center;\n  }\n  .pl-stock[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .pl-stock[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n    padding: 0 6px;\n  }\n  .pl-body[_ngcontent-%COMP%] {\n    padding: 10px;\n  }\n  .pl-actions[_ngcontent-%COMP%] {\n    gap: 3px;\n  }\n  .pl-btn--edit[_ngcontent-%COMP%] {\n    padding: 0 6px;\n    font-size: 12.5px;\n  }\n  .pl-icon[_ngcontent-%COMP%] {\n    width: 32px;\n  }\n}\n@media (min-width: 640px) {\n  .pl-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 14px;\n  }\n}\n@media (min-width: 769px) {\n  .pl[_ngcontent-%COMP%] {\n    padding: 24px 24px 40px;\n  }\n  .pl-title[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n}\n@media (min-width: 1100px) {\n  .pl-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 18px;\n  }\n}\n@media (min-width: 1500px) {\n  .pl-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n  .pl-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=product-list.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductListComponent, [{
    type: Component,
    args: [{ selector: "app-product-list", standalone: true, imports: [
      RouterLink,
      FormsModule,
      MatDialogModule,
      MatIconModule,
      MatButtonModule,
      MatRippleModule,
      MatSnackBarModule,
      MatTooltipModule,
      ProductDetailModalComponent
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="pl" [style.--accent]="coverColor() || null">

  <!-- \u2500\u2500 En-t\xEAte \u2500\u2500 -->
  <header class="pl-head">
    <div class="pl-head-text">
      <nav class="pl-crumb" aria-label="Fil d'Ariane">
        <a routerLink="/categories">Cat\xE9gories</a>
        <mat-icon>chevron_right</mat-icon>
        <span>{{ selectedCategory()?.name ?? 'Tous les produits' }}</span>
      </nav>
      <h1 class="pl-title">
        @if (selectedCategory(); as cat) {
          <span class="pl-title-icon" [style.--cat]="cat.color"><mat-icon>{{ cat.icon }}</mat-icon></span>
          {{ cat.name }}
        } @else {
          Mes produits
        }
      </h1>
      <p class="pl-sub">
        {{ stockCounts().all }} produit{{ stockCounts().all > 1 ? 's' : '' }}
        @if (stockCounts().out > 0) {
          \xB7 <span class="pl-sub-warn">{{ stockCounts().out }} en rupture</span>
        }
      </p>
    </div>
    <button type="button" class="pl-add" (click)="openAddDialog()" matRipple>
      <mat-icon>add</mat-icon>
      <span>Nouveau produit</span>
    </button>
  </header>

  <!-- \u2500\u2500 Outils : recherche, cat\xE9gories, disponibilit\xE9 \u2500\u2500 -->
  <div class="pl-tools">
    <label class="pl-search">
      <mat-icon>search</mat-icon>
      <input type="search" [value]="searchQuery()"
             (input)="onSearch($any($event.target).value)"
             placeholder="Rechercher un produit\u2026"
             aria-label="Rechercher un produit" />
      @if (searchQuery()) {
        <button type="button" class="pl-search-clear" (click)="clearSearch()" aria-label="Effacer la recherche">
          <mat-icon>close</mat-icon>
        </button>
      }
    </label>

    <div class="pl-stock" role="radiogroup" aria-label="Disponibilit\xE9">
      <button type="button" role="radio" [class.active]="stockFilter() === 'all'" [attr.aria-checked]="stockFilter() === 'all'"
              (click)="stockFilter.set('all')">Tous <span>{{ stockCounts().all }}</span></button>
      <button type="button" role="radio" [class.active]="stockFilter() === 'in'" [attr.aria-checked]="stockFilter() === 'in'"
              (click)="stockFilter.set('in')">En stock <span>{{ stockCounts().in }}</span></button>
      <button type="button" role="radio" [class.active]="stockFilter() === 'out'" [attr.aria-checked]="stockFilter() === 'out'"
              (click)="stockFilter.set('out')">Rupture <span>{{ stockCounts().out }}</span></button>
    </div>
  </div>

  <div class="pl-cats" role="radiogroup" aria-label="Filtrer par cat\xE9gorie">
    <button type="button" class="pl-cat" role="radio"
            [class.active]="selectedCategoryId() === 'all'" [attr.aria-checked]="selectedCategoryId() === 'all'"
            (click)="onCategoryChange('all')">
      <mat-icon>apps</mat-icon> Toutes
    </button>
    @for (cat of categories(); track cat.id) {
      <button type="button" class="pl-cat" role="radio"
              [class.active]="selectedCategoryId() === cat.id" [attr.aria-checked]="selectedCategoryId() === cat.id"
              [style.--cat]="cat.color"
              (click)="onCategoryChange(cat.id)">
        <mat-icon>{{ cat.icon }}</mat-icon>
        {{ cat.name }}
      </button>
    }
  </div>

  <!-- \u2500\u2500 Grille \u2500\u2500 -->
  <div class="pl-grid">
    @if (loading()) {
      @for (row of skeletonRows; track $index) {
        <div class="pl-card pl-card--skel" aria-hidden="true">
          <div class="pl-media skel"></div>
          <div class="pl-body">
            <div class="skel skel-line" style="width: 75%"></div>
            <div class="skel skel-line" style="width: 45%"></div>
            <div class="skel skel-line" style="width: 60%; height: 30px; margin-top: 8px"></div>
          </div>
        </div>
      }
    } @else {
      @for (product of filteredProducts(); track product.id) {
        <article class="pl-card" [class.is-out]="!product.inStock"
                 [style.--cat]="getCategoryFor(product)?.color ?? '#9ca3af'">

          <button type="button" class="pl-media" (click)="openProductDetail(product, $event)"
                  [attr.aria-label]="'Voir ' + product.name">
            @if (isUrl(product.image)) {
              <img [src]="product.image" [alt]="product.name" loading="lazy" (error)="onImgError($event)" />
            } @else {
              <span class="product-emoji">{{ product.image || '\u{1F6CD}\uFE0F' }}</span>
            }

            <span class="pl-badges">
              @if (!product.inStock) {
                <span class="pl-badge pl-badge--out">Rupture</span>
              }
              @if (product.promotion) {
                <span class="pl-badge pl-badge--promo">-{{ product.promotion }}%</span>
              }
              @if (product.external?.source === 'geststock' && (!product.price || product.price === 0)) {
                <span class="pl-badge pl-badge--pending" data-test="pending-price-badge">
                  <mat-icon>schedule</mat-icon> Prix en attente
                </span>
              }
            </span>

            @if (selectedCategoryId() === 'all' && getCategoryFor(product); as cat) {
              <span class="pl-cat-tag"><mat-icon>{{ cat.icon }}</mat-icon>{{ cat.name }}</span>
            }
          </button>

          <div class="pl-body">
            <h3 class="pl-name" [title]="product.name">{{ product.name }}</h3>

            <div class="pl-price">
              <strong>{{ fmt(product.price) }}</strong>
              @if (product.originalPrice) {
                <s>{{ fmt(product.originalPrice) }}</s>
              }
            </div>

            <div class="pl-meta">
              <span class="pl-dot" [class.pl-dot--out]="!product.inStock"></span>
              {{ product.inStock ? 'En stock' : 'Rupture' }}
              @if (product.stock !== undefined && product.stock !== null) {
                \xB7 {{ product.stock }} {{ product.unit || 'unit\xE9' + (product.stock > 1 ? 's' : '') }}
              } @else if (product.unit) {
                \xB7 {{ product.unit }}
              }
            </div>

            <div class="pl-actions">
              <button type="button" class="pl-btn pl-btn--edit" (click)="openEditDialog(product, $event)">
                <mat-icon>edit</mat-icon> Modifier
              </button>
              <button type="button" class="pl-icon" (click)="shareProduct(product, $event)"
                      matTooltip="Partager" aria-label="Partager ce produit">
                <mat-icon>share</mat-icon>
              </button>
              <button type="button" class="pl-icon" (click)="duplicateProduct(product, $event)"
                      matTooltip="Dupliquer" aria-label="Dupliquer ce produit">
                <mat-icon>content_copy</mat-icon>
              </button>
              <button type="button" class="pl-icon pl-icon--danger" (click)="deleteProduct(product, $event)"
                      matTooltip="Supprimer" aria-label="Supprimer ce produit">
                <mat-icon>delete_outline</mat-icon>
              </button>
            </div>
          </div>
        </article>
      } @empty {
        <div class="pl-empty">
          <span class="pl-empty-icon"><mat-icon>{{ hasActiveFilters() ? 'search_off' : 'inventory_2' }}</mat-icon></span>
          @if (hasActiveFilters()) {
            <h3>Aucun produit ne correspond</h3>
            <p>
              @if (searchQuery()) { Aucun r\xE9sultat pour \xAB {{ searchQuery() }} \xBB. }
              Essayez d'autres filtres.
            </p>
            <button type="button" class="pl-btn pl-btn--ghost" (click)="resetFilters()">
              <mat-icon>filter_alt_off</mat-icon> R\xE9initialiser les filtres
            </button>
          } @else {
            <h3>{{ selectedCategory() ? 'Aucun produit dans cette cat\xE9gorie' : 'Aucun produit pour le moment' }}</h3>
            <p>Ajoutez votre premier produit pour le voir appara\xEEtre dans votre boutique.</p>
            <button type="button" class="pl-add" (click)="openAddDialog()">
              <mat-icon>add</mat-icon> Ajouter un produit
            </button>
          }
        </div>
      }
    }
  </div>

</div>

<app-product-detail-modal
  [product]="selectedDetailProduct()"
  [category]="selectedDetailCategory()"
  (closed)="closeProductDetail()">
</app-product-detail-modal>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/products/product-list/product-list.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.pl {\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4px 4px 24px;\n  box-sizing: border-box;\n}\n.pl-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 0 0 18px;\n}\n.pl-head-text {\n  min-width: 0;\n}\n.pl-crumb {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  margin: 0 0 6px;\n  font-size: 12.5px;\n  color: #9ca3af;\n}\n.pl-crumb a {\n  color: color-mix(in srgb, var(--accent) 85%, black);\n  font-weight: 600;\n  text-decoration: none;\n}\n.pl-crumb a:hover {\n  text-decoration: underline;\n}\n.pl-crumb mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pl-crumb span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.pl-title {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n  color: #111827;\n}\n.pl-title-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: color-mix(in srgb, var(--cat) 14%, white);\n  color: var(--cat);\n}\n.pl-title-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pl-sub {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.pl-sub-warn {\n  color: #dc2626;\n  font-weight: 600;\n}\n.pl-add {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  margin: 0;\n  padding: 0 18px 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--accent);\n  color: #fff;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 90%, transparent);\n  transition: filter 0.15s, transform 0.1s;\n}\n.pl-add mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.pl-add:hover {\n  filter: brightness(0.95);\n}\n.pl-add:active {\n  transform: scale(0.98);\n}\n.pl-add:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.pl-tools {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin: 0 0 12px;\n}\n.pl-search {\n  flex: 1 1 260px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  height: 44px;\n  padding: 0 6px 0 12px;\n  border: 1px solid var(--input-border);\n  border-radius: 12px;\n  background: #fff;\n  cursor: text;\n  transition: var(--input-transition);\n}\n.pl-search:hover {\n  border-color: var(--input-border-hover);\n}\n.pl-search:focus-within {\n  border-color: var(--input-border-focus);\n  box-shadow: var(--input-focus-ring);\n}\n.pl-search > mat-icon {\n  flex-shrink: 0;\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--input-icon, #9ca3af);\n}\n.pl-search input {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  outline: none;\n  background: transparent;\n  font: inherit;\n  font-size: 14px;\n  color: #111827;\n}\n.pl-search input::placeholder {\n  color: var(--input-placeholder);\n}\n.pl-search input::-webkit-search-cancel-button {\n  display: none;\n}\n.pl-search-clear {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #6b7280;\n  cursor: pointer;\n}\n.pl-search-clear mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.pl-search-clear:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.pl-stock {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 12px;\n  background: #eef0f3;\n}\n.pl-stock button {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 38px;\n  margin: 0;\n  padding: 0 12px;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: #4b5563;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    box-shadow 0.15s;\n}\n.pl-stock button span {\n  min-width: 20px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: rgba(15, 23, 42, 0.07);\n  font-size: 11.5px;\n  font-weight: 700;\n  text-align: center;\n}\n.pl-stock button:hover {\n  color: #111827;\n}\n.pl-stock button:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.pl-stock button.active {\n  background: #fff;\n  color: #111827;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n.pl-stock button.active span {\n  background: color-mix(in srgb, var(--accent) 14%, white);\n  color: color-mix(in srgb, var(--accent) 85%, black);\n}\n.pl-cats {\n  display: flex;\n  gap: 8px;\n  margin: 0 -4px 18px;\n  padding: 2px 4px 4px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.pl-cats::-webkit-scrollbar {\n  display: none;\n}\n.pl-cat {\n  --cat: #111827;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 14px 0 10px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.pl-cat mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: var(--cat);\n}\n.pl-cat:hover {\n  border-color: #d1d5db;\n}\n.pl-cat:focus-visible {\n  outline: 2px solid var(--cat);\n  outline-offset: 2px;\n}\n.pl-cat.active {\n  border-color: var(--cat);\n  background: var(--cat);\n  color: #fff;\n}\n.pl-cat.active mat-icon {\n  color: #fff;\n}\n.pl-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n.pl-card {\n  --cat: #9ca3af;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow: hidden;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition:\n    box-shadow 0.2s,\n    transform 0.2s,\n    border-color 0.2s;\n}\n.pl-card:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 16px 32px -22px rgba(15, 23, 42, 0.35);\n}\n.pl-card.is-out .pl-media img,\n.pl-card.is-out .pl-media .product-emoji {\n  filter: grayscale(0.7);\n  opacity: 0.7;\n}\n.pl-media {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  aspect-ratio: 1/1;\n  width: 100%;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n  border: none;\n  background: color-mix(in srgb, var(--cat) 9%, #f8fafc);\n  cursor: zoom-in;\n}\n.pl-media img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.35s ease;\n}\n.pl-media .product-emoji {\n  font-size: 52px;\n  line-height: 1;\n}\n.pl-media:hover img {\n  transform: scale(1.04);\n}\n.pl-media:focus-visible {\n  outline: 3px solid var(--accent);\n  outline-offset: -3px;\n}\n.pl-badges {\n  position: absolute;\n  top: 8px;\n  left: 8px;\n  right: 8px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  pointer-events: none;\n}\n.pl-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 3px 8px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #fff;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);\n}\n.pl-badge mat-icon {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n}\n.pl-badge--out {\n  background: #111827;\n}\n.pl-badge--promo {\n  background: #dc2626;\n}\n.pl-badge--pending {\n  background: #d97706;\n}\n.pl-cat-tag {\n  position: absolute;\n  left: 8px;\n  bottom: 8px;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: calc(100% - 16px);\n  padding: 3px 8px 3px 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.92);\n  color: #374151;\n  font-size: 11px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n}\n.pl-cat-tag mat-icon {\n  flex-shrink: 0;\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n  color: var(--cat);\n}\n.pl-body {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px;\n}\n.pl-name {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 1.35;\n  color: #111827;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  min-height: 2.7em;\n}\n.pl-price {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 0 6px;\n}\n.pl-price strong {\n  font-size: 15.5px;\n  font-weight: 800;\n  color: #111827;\n}\n.pl-price s {\n  font-size: 12px;\n  color: #9ca3af;\n}\n.pl-meta {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  color: #6b7280;\n}\n.pl-dot {\n  flex-shrink: 0;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #059669;\n  box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.15);\n}\n.pl-dot--out {\n  background: #dc2626;\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);\n}\n.pl-actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin-top: auto;\n  padding-top: 10px;\n}\n.pl-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 34px;\n  margin: 0;\n  padding: 0 12px;\n  border-radius: 10px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.pl-btn mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.pl-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.pl-btn--edit {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  background: color-mix(in srgb, var(--accent) 10%, white);\n  color: color-mix(in srgb, var(--accent) 85%, black);\n}\n.pl-btn--edit:hover {\n  background: color-mix(in srgb, var(--accent) 16%, white);\n}\n.pl-btn--ghost {\n  height: 40px;\n  border: 1px solid #e5e7eb;\n  background: #fff;\n  color: #111827;\n}\n.pl-btn--ghost:hover {\n  background: #f9fafb;\n}\n.pl-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #eceef2;\n  border-radius: 10px;\n  background: #fff;\n  color: #6b7280;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.pl-icon mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.pl-icon:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.pl-icon:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.pl-icon--danger:hover {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #dc2626;\n}\n.pl-empty {\n  grid-column: 1/-1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n  text-align: center;\n}\n.pl-empty h3 {\n  margin: 0 0 6px;\n  font-family: var(--font-display);\n  font-size: 17px;\n  font-weight: 800;\n  color: #111827;\n}\n.pl-empty p {\n  margin: 0 0 18px;\n  max-width: 380px;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #6b7280;\n}\n.pl-empty-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 60px;\n  height: 60px;\n  margin: 0 0 14px;\n  border-radius: 18px;\n  background: color-mix(in srgb, var(--accent) 10%, white);\n  color: var(--accent);\n}\n.pl-empty-icon mat-icon {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n}\n.pl-card--skel {\n  pointer-events: none;\n}\n.skel {\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #f1f3f5 25%,\n      #e7eaee 37%,\n      #f1f3f5 63%);\n  background-size: 400% 100%;\n  animation: pl-shimmer 1.3s ease infinite;\n}\n.pl-media.skel {\n  border-radius: 0;\n  cursor: default;\n}\n.skel-line {\n  height: 12px;\n  margin: 4px 0;\n}\n@keyframes pl-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n@media (max-width: 420px) {\n  .pl-add span {\n    display: none;\n  }\n  .pl-add {\n    width: 44px;\n    padding: 0;\n    justify-content: center;\n  }\n  .pl-stock {\n    width: 100%;\n  }\n  .pl-stock button {\n    flex: 1;\n    justify-content: center;\n    padding: 0 6px;\n  }\n  .pl-body {\n    padding: 10px;\n  }\n  .pl-actions {\n    gap: 3px;\n  }\n  .pl-btn--edit {\n    padding: 0 6px;\n    font-size: 12.5px;\n  }\n  .pl-icon {\n    width: 32px;\n  }\n}\n@media (min-width: 640px) {\n  .pl-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 14px;\n  }\n}\n@media (min-width: 769px) {\n  .pl {\n    padding: 24px 24px 40px;\n  }\n  .pl-title {\n    font-size: 26px;\n  }\n}\n@media (min-width: 1100px) {\n  .pl-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: 18px;\n  }\n}\n@media (min-width: 1500px) {\n  .pl-grid {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel {\n    animation: none;\n  }\n  .pl-media img {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=product-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductListComponent, { className: "ProductListComponent", filePath: "src/app/features/products/product-list/product-list.component.ts", lineNumber: 42 });
})();
export {
  ProductListComponent
};
//# debugId=b45abbee-51df-5eda-9bc5-d76bbf4ecc60
//# sourceMappingURL=chunk-J3R4D7WB.js.map
