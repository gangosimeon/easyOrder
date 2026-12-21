import {
  CategoryService,
  ProductService
} from "./chunk-RZMEMERV.js";
import {
  ConfirmDialogComponent
} from "./chunk-S7X547SJ.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef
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
  FormControlName,
  FormGroupDirective,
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
  Router
} from "./chunk-ZYXMN233.js";
import {
  CommonModule
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  Inject,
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
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/models/category.model.ts
var CATEGORY_ICONS = [
  { label: "Alimentation", value: "lunch_dining" },
  { label: "Boissons", value: "local_drink" },
  { label: "V\xEAtements", value: "checkroom" },
  { label: "\xC9lectronique", value: "devices" },
  { label: "Beaut\xE9", value: "face" },
  { label: "Maison", value: "home" },
  { label: "Outils", value: "build" },
  { label: "Sant\xE9", value: "local_pharmacy" },
  { label: "Agriculture", value: "grass" },
  { label: "Animaux", value: "pets" },
  { label: "Sport", value: "sports_soccer" },
  { label: "\xC9cole", value: "school" },
  { label: "Moto", value: "two_wheeler" },
  { label: "T\xE9l\xE9phone", value: "phone_android" },
  { label: "L\xE9gumes", value: "eco" },
  { label: "Viande", value: "set_meal" }
];
var CATEGORY_COLORS = [
  "#FF6B35",
  "#F7931E",
  "#FFD23F",
  "#3BB273",
  "#1E88E5",
  "#8E24AA",
  "#E91E63",
  "#00ACC1",
  "#43A047",
  "#FB8C00",
  "#6D4C41",
  "#546E7A"
];

// src/app/features/categories/category-form/category-form.component.ts
var _forTrack0 = ($index, $item) => $item.value;
function CategoryFormComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le nom est requis");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Cette cat\xE9gorie existe d\xE9j\xE0 dans votre boutique.");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function CategoryFormComponent_For_48_Template_button_click_0_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectIcon(item_r2));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.selectedIcon() === item_r2.value);
    \u0275\u0275property("title", item_r2.label);
    \u0275\u0275attribute("aria-checked", ctx_r2.selectedIcon() === item_r2.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.label);
  }
}
function CategoryFormComponent_For_53_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
function CategoryFormComponent_For_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function CategoryFormComponent_For_53_Template_button_click_0_listener() {
      const color_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectColor(color_r5));
    });
    \u0275\u0275conditionalCreate(1, CategoryFormComponent_For_53_Conditional_1_Template, 2, 0, "mat-icon");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const color_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%swatch", color_r5);
    \u0275\u0275classProp("selected", ctx_r2.selectedColor() === color_r5);
    \u0275\u0275attribute("aria-checked", ctx_r2.selectedColor() === color_r5)("aria-label", "Couleur " + color_r5);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.selectedColor() === color_r5 ? 1 : -1);
  }
}
var CategoryFormComponent = class _CategoryFormComponent {
  constructor(fb, dialogRef, data) {
    this.fb = fb;
    this.dialogRef = dialogRef;
    this.data = data;
    this.categoryService = inject(CategoryService);
    this.categoryIcons = CATEGORY_ICONS;
    this.categoryColors = CATEGORY_COLORS;
    this.selectedIcon = signal(
      this.data.category?.icon ?? "category",
      ...ngDevMode ? [{ debugName: "selectedIcon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedColor = signal(
      this.data.category?.color ?? CATEGORY_COLORS[0],
      ...ngDevMode ? [{ debugName: "selectedColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.form = this.fb.group({
      name: [
        this.data.category?.name ?? "",
        [Validators.required, Validators.minLength(2), this.duplicateNameValidator()]
      ],
      description: [this.data.category?.description ?? ""]
    });
  }
  /**
   * Vérification rapide côté client à partir des catégories déjà chargées.
   * Simple confort d'UX — le backend reste la seule source de vérité
   * (contrainte d'unicité {shopId, normalizedName}).
   */
  duplicateNameValidator() {
    return (control) => {
      const value = control.value ?? "";
      return this.categoryService.isNameTaken(value, this.data.category?.id) ? { duplicateName: true } : null;
    };
  }
  selectIcon(category) {
    this.selectedIcon.set(category.value);
    this.form.get("name")?.setValue(category.label);
  }
  selectColor(color) {
    this.selectedColor.set(color);
  }
  onSubmit() {
    if (this.form.valid) {
      this.dialogRef.close(__spreadProps(__spreadValues({}, this.form.value), {
        icon: this.selectedIcon(),
        color: this.selectedColor()
      }));
    }
  }
  onCancel() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function CategoryFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryFormComponent, selectors: [["app-category-form"]], decls: 61, vars: 15, consts: [[1, "form-dialog"], [1, "dialog-header"], [1, "header-icon"], [1, "header-text"], [1, "header-sub"], ["type", "button", "aria-label", "Fermer", 1, "close-btn", 3, "click"], [1, "preview-section"], [1, "pf-section"], [1, "preview-card"], [1, "preview-icon"], [1, "preview-text"], [1, "preview-name"], [1, "preview-desc"], [1, "preview-chip"], [1, "form-body", 3, "ngSubmit", "formGroup"], ["appearance", "outline"], ["matInput", "", "formControlName", "name", "placeholder", "Ex : Alimentation"], ["matSuffix", ""], ["matInput", "", "formControlName", "description", "rows", "2", "placeholder", "Ex : Nourriture et \xE9picerie"], ["role", "radiogroup", "aria-label", "Ic\xF4ne de la cat\xE9gorie", 1, "icon-grid"], ["type", "button", "role", "radio", 1, "icon-btn", 3, "selected", "title"], ["role", "radiogroup", "aria-label", "Couleur de la cat\xE9gorie", 1, "color-grid"], ["type", "button", "role", "radio", 1, "color-btn", 3, "selected", "--%NS%swatch"], [1, "form-actions"], ["type", "button", "mat-stroked-button", "", 1, "btn-cancel", 3, "click"], ["type", "submit", "mat-raised-button", "", 1, "btn-save", 3, "disabled"], ["type", "button", "role", "radio", 1, "icon-btn", 3, "click", "title"], ["type", "button", "role", "radio", 1, "color-btn", 3, "click"]], template: function CategoryFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "mat-icon");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 3)(6, "h2");
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span", 4);
        \u0275\u0275text(9, "Regroupez vos produits pour faciliter la navigation de vos clients");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "button", 5);
        \u0275\u0275listener("click", function CategoryFormComponent_Template_button_click_10_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementStart(11, "mat-icon");
        \u0275\u0275text(12, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "div", 6)(14, "p", 7);
        \u0275\u0275text(15, "Aper\xE7u");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 8)(17, "div", 9)(18, "mat-icon");
        \u0275\u0275text(19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 10)(21, "span", 11);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "span", 12);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "span", 13)(26, "mat-icon");
        \u0275\u0275text(27);
        \u0275\u0275elementEnd();
        \u0275\u0275text(28);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(29, "form", 14);
        \u0275\u0275listener("ngSubmit", function CategoryFormComponent_Template_form_ngSubmit_29_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(30, "p", 7);
        \u0275\u0275text(31, "Informations");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "mat-form-field", 15)(33, "mat-label");
        \u0275\u0275text(34, "Nom de la cat\xE9gorie");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "input", 16);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "mat-icon", 17);
        \u0275\u0275text(37, "label");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(38, CategoryFormComponent_Conditional_38_Template, 2, 0, "mat-error");
        \u0275\u0275conditionalCreate(39, CategoryFormComponent_Conditional_39_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "mat-form-field", 15)(41, "mat-label");
        \u0275\u0275text(42, "Description (optionnel)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "textarea", 18);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(44, "p", 7);
        \u0275\u0275text(45, "Ic\xF4ne");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "div", 19);
        \u0275\u0275repeaterCreate(47, CategoryFormComponent_For_48_Template, 5, 6, "button", 20, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "p", 7);
        \u0275\u0275text(50, "Couleur");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "div", 21);
        \u0275\u0275repeaterCreate(52, CategoryFormComponent_For_53_Template, 2, 7, "button", 22, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div", 23)(55, "button", 24);
        \u0275\u0275listener("click", function CategoryFormComponent_Template_button_click_55_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275text(56, " Annuler ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "button", 25)(58, "mat-icon");
        \u0275\u0275text(59);
        \u0275\u0275elementEnd();
        \u0275\u0275text(60);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%cat", ctx.selectedColor());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "create_new_folder" : "edit");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "Nouvelle cat\xE9gorie" : "Modifier la cat\xE9gorie");
        \u0275\u0275advance(12);
        \u0275\u0275textInterpolate(ctx.selectedIcon());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.form.get("name")?.value || "Nom de la cat\xE9gorie");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.form.get("description")?.value || "Description de la cat\xE9gorie");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.selectedIcon());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.form.get("name")?.value || "Cat\xE9gorie");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(6);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.form.get("name")?.hasError("required") ? 38 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("name")?.hasError("duplicateName") ? 39 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.categoryIcons);
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.categoryColors);
        \u0275\u0275advance(5);
        \u0275\u0275property("disabled", ctx.form.invalid);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "add" : "save");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.data.mode === "add" ? "Cr\xE9er la cat\xE9gorie" : "Enregistrer", " ");
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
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
      MatRippleModule
    ], styles: ['@charset "UTF-8";\n\n\n.form-dialog[_ngcontent-%COMP%] {\n  --%NS%cat: var(--%NS%primary);\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 540px;\n  max-height: 90vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  background: #fff;\n  border-radius: 20px;\n}\n.dialog-header[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 18px 14px 20px;\n  background: rgba(255, 255, 255, 0.96);\n  border-bottom: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dialog-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  background: color-mix(in srgb, var(--%NS%accent) 12%, white);\n  color: var(--%NS%accent);\n}\n.dialog-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 2px;\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #111827;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-sub[_ngcontent-%COMP%] {\n  display: block;\n  overflow: hidden;\n  font-size: 12.5px;\n  color: #6b7280;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #4b5563;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.pf-section[_ngcontent-%COMP%] {\n  margin: 8px 0 -4px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-section[_ngcontent-%COMP%]:first-child {\n  margin-top: 0;\n}\n.preview-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px 20px 18px;\n  background: #f8fafc;\n  border-bottom: 1px solid #f1f3f5;\n}\n.preview-section[_ngcontent-%COMP%]   .pf-section[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.preview-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid color-mix(in srgb, var(--%NS%cat) 25%, white);\n  box-shadow: 0 10px 24px -18px color-mix(in srgb, var(--%NS%cat) 80%, transparent);\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.preview-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  border-radius: 15px;\n  background: color-mix(in srgb, var(--%NS%cat) 14%, white);\n  color: var(--%NS%cat);\n  transition: background 0.2s, color 0.2s;\n}\n.preview-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.preview-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.preview-name[_ngcontent-%COMP%], \n.preview-desc[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.preview-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  color: #111827;\n}\n.preview-desc[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.preview-chip[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  max-width: 130px;\n  height: 30px;\n  padding: 0 11px 0 8px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--%NS%cat);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.preview-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.form-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 20px 0;\n}\n.icon-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));\n  gap: 8px;\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  min-height: 66px;\n  margin: 0;\n  padding: 8px 4px;\n  border: 1px solid #eceef2;\n  border-radius: 12px;\n  background: #fff;\n  color: #4b5563;\n  font: inherit;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s,\n    transform 0.15s;\n}\n.icon-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.icon-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  max-width: 100%;\n  overflow: hidden;\n  font-size: 11px;\n  font-weight: 600;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.icon-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cat);\n  outline-offset: 1px;\n}\n.icon-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%cat);\n  background: color-mix(in srgb, var(--%NS%cat) 10%, white);\n  color: color-mix(in srgb, var(--%NS%cat) 85%, black);\n}\n.color-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.color-btn[_ngcontent-%COMP%] {\n  --%NS%swatch: #9ca3af;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  border: 2px solid #fff;\n  border-radius: 50%;\n  background: var(--%NS%swatch);\n  color: #fff;\n  cursor: pointer;\n  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);\n  transition: transform 0.15s, box-shadow 0.15s;\n}\n.color-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.color-btn[_ngcontent-%COMP%]:hover {\n  transform: scale(1.08);\n}\n.color-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%swatch);\n  outline-offset: 3px;\n}\n.color-btn.selected[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 2px var(--%NS%swatch);\n  transform: scale(1.05);\n}\n.form-actions[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  gap: 10px;\n  margin: 6px -20px 0;\n  padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: rgba(255, 255, 255, 0.96);\n  border-top: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 48px;\n  border-radius: 12px !important;\n  border-color: #e5e7eb !important;\n  color: #374151 !important;\n  font-family: var(--%NS%font-display) !important;\n  font-weight: 700 !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%] {\n  flex: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 48px;\n  border: none !important;\n  border-radius: 12px !important;\n  background: var(--%NS%accent) !important;\n  color: #fff !important;\n  font-family: var(--%NS%font-display) !important;\n  font-weight: 700 !important;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--%NS%accent) 90%, transparent) !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  box-shadow: none !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@media (max-width: 480px) {\n  .form-dialog[_ngcontent-%COMP%] {\n    max-height: 92vh;\n    border-radius: 18px;\n  }\n  .dialog-header[_ngcontent-%COMP%] {\n    padding: 14px 14px 12px 16px;\n  }\n  .preview-section[_ngcontent-%COMP%] {\n    padding: 14px 16px 16px;\n  }\n  .form-body[_ngcontent-%COMP%] {\n    padding: 16px 16px 0;\n  }\n  .form-actions[_ngcontent-%COMP%] {\n    margin: 6px -16px 0;\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .preview-chip[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .icon-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .icon-btn[_ngcontent-%COMP%], \n   .color-btn[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=category-form.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryFormComponent, [{
    type: Component,
    args: [{ selector: "app-category-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatRippleModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="form-dialog" [style.--cat]="selectedColor()">
  <!-- En-t\xEAte -->
  <div class="dialog-header">
    <div class="header-icon"><mat-icon>{{ data.mode === 'add' ? 'create_new_folder' : 'edit' }}</mat-icon></div>
    <div class="header-text">
      <h2>{{ data.mode === 'add' ? 'Nouvelle cat\xE9gorie' : 'Modifier la cat\xE9gorie' }}</h2>
      <span class="header-sub">Regroupez vos produits pour faciliter la navigation de vos clients</span>
    </div>
    <button type="button" class="close-btn" (click)="onCancel()" aria-label="Fermer">
      <mat-icon>close</mat-icon>
    </button>
  </div>

  <!-- Aper\xE7u en direct -->
  <div class="preview-section">
    <p class="pf-section">Aper\xE7u</p>
    <div class="preview-card">
      <div class="preview-icon"><mat-icon>{{ selectedIcon() }}</mat-icon></div>
      <div class="preview-text">
        <span class="preview-name">{{ form.get('name')?.value || 'Nom de la cat\xE9gorie' }}</span>
        <span class="preview-desc">{{ form.get('description')?.value || 'Description de la cat\xE9gorie' }}</span>
      </div>
      <span class="preview-chip"><mat-icon>{{ selectedIcon() }}</mat-icon>{{ form.get('name')?.value || 'Cat\xE9gorie' }}</span>
    </div>
  </div>

  <!-- Formulaire -->
  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-body">

    <p class="pf-section">Informations</p>
    <mat-form-field appearance="outline">
      <mat-label>Nom de la cat\xE9gorie</mat-label>
      <input matInput formControlName="name" placeholder="Ex : Alimentation" />
      <mat-icon matSuffix>label</mat-icon>
      @if (form.get('name')?.hasError('required')) {
        <mat-error>Le nom est requis</mat-error>
      }
      @if (form.get('name')?.hasError('duplicateName')) {
        <mat-error>Cette cat\xE9gorie existe d\xE9j\xE0 dans votre boutique.</mat-error>
      }
    </mat-form-field>

    <mat-form-field appearance="outline">
      <mat-label>Description (optionnel)</mat-label>
      <textarea matInput formControlName="description" rows="2"
                placeholder="Ex : Nourriture et \xE9picerie"></textarea>
    </mat-form-field>

    <p class="pf-section">Ic\xF4ne</p>
    <div class="icon-grid" role="radiogroup" aria-label="Ic\xF4ne de la cat\xE9gorie">
      @for (item of categoryIcons; track item.value) {
        <button type="button" class="icon-btn" role="radio"
                [class.selected]="selectedIcon() === item.value"
                [attr.aria-checked]="selectedIcon() === item.value"
                (click)="selectIcon(item)"
                [title]="item.label">
          <mat-icon>{{ item.value }}</mat-icon>
          <span>{{ item.label }}</span>
        </button>
      }
    </div>

    <p class="pf-section">Couleur</p>
    <div class="color-grid" role="radiogroup" aria-label="Couleur de la cat\xE9gorie">
      @for (color of categoryColors; track color) {
        <button type="button" class="color-btn" role="radio"
                [class.selected]="selectedColor() === color"
                [attr.aria-checked]="selectedColor() === color"
                [attr.aria-label]="'Couleur ' + color"
                [style.--swatch]="color"
                (click)="selectColor(color)">
          @if (selectedColor() === color) {
            <mat-icon>check</mat-icon>
          }
        </button>
      }
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <button type="button" mat-stroked-button (click)="onCancel()" class="btn-cancel">
        Annuler
      </button>
      <button type="submit" mat-raised-button class="btn-save" [disabled]="form.invalid">
        <mat-icon>{{ data.mode === 'add' ? 'add' : 'save' }}</mat-icon>
        {{ data.mode === 'add' ? 'Cr\xE9er la cat\xE9gorie' : 'Enregistrer' }}
      </button>
    </div>
  </form>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/categories/category-form/category-form.component.scss */\n.form-dialog {\n  --cat: var(--primary);\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 540px;\n  max-height: 90vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  background: #fff;\n  border-radius: 20px;\n}\n.dialog-header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 18px 14px 20px;\n  background: rgba(255, 255, 255, 0.96);\n  border-bottom: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dialog-header .header-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  background: color-mix(in srgb, var(--accent) 12%, white);\n  color: var(--accent);\n}\n.dialog-header .header-icon mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.dialog-header .header-text {\n  flex: 1;\n  min-width: 0;\n}\n.dialog-header .header-text h2 {\n  margin: 0 0 2px;\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #111827;\n}\n.dialog-header .header-sub {\n  display: block;\n  overflow: hidden;\n  font-size: 12.5px;\n  color: #6b7280;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.dialog-header .close-btn {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #4b5563;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dialog-header .close-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.dialog-header .close-btn:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.dialog-header .close-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.pf-section {\n  margin: 8px 0 -4px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-section:first-child {\n  margin-top: 0;\n}\n.preview-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px 20px 18px;\n  background: #f8fafc;\n  border-bottom: 1px solid #f1f3f5;\n}\n.preview-section .pf-section {\n  margin: 0;\n}\n.preview-card {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid color-mix(in srgb, var(--cat) 25%, white);\n  box-shadow: 0 10px 24px -18px color-mix(in srgb, var(--cat) 80%, transparent);\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.preview-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 52px;\n  height: 52px;\n  border-radius: 15px;\n  background: color-mix(in srgb, var(--cat) 14%, white);\n  color: var(--cat);\n  transition: background 0.2s, color 0.2s;\n}\n.preview-icon mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.preview-text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.preview-name,\n.preview-desc {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.preview-name {\n  font-family: var(--font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  color: #111827;\n}\n.preview-desc {\n  font-size: 12.5px;\n  color: #6b7280;\n}\n.preview-chip {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  max-width: 130px;\n  height: 30px;\n  padding: 0 11px 0 8px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--cat);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.preview-chip mat-icon {\n  flex-shrink: 0;\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.form-body {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 20px 0;\n}\n.icon-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));\n  gap: 8px;\n}\n.icon-btn {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  min-height: 66px;\n  margin: 0;\n  padding: 8px 4px;\n  border: 1px solid #eceef2;\n  border-radius: 12px;\n  background: #fff;\n  color: #4b5563;\n  font: inherit;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s,\n    transform 0.15s;\n}\n.icon-btn mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.icon-btn span {\n  max-width: 100%;\n  overflow: hidden;\n  font-size: 11px;\n  font-weight: 600;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.icon-btn:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.icon-btn:focus-visible {\n  outline: 2px solid var(--cat);\n  outline-offset: 1px;\n}\n.icon-btn.selected {\n  border-color: var(--cat);\n  background: color-mix(in srgb, var(--cat) 10%, white);\n  color: color-mix(in srgb, var(--cat) 85%, black);\n}\n.color-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.color-btn {\n  --swatch: #9ca3af;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  border: 2px solid #fff;\n  border-radius: 50%;\n  background: var(--swatch);\n  color: #fff;\n  cursor: pointer;\n  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.08);\n  transition: transform 0.15s, box-shadow 0.15s;\n}\n.color-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.color-btn:hover {\n  transform: scale(1.08);\n}\n.color-btn:focus-visible {\n  outline: 2px solid var(--swatch);\n  outline-offset: 3px;\n}\n.color-btn.selected {\n  box-shadow: 0 0 0 2px var(--swatch);\n  transform: scale(1.05);\n}\n.form-actions {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  gap: 10px;\n  margin: 6px -20px 0;\n  padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: rgba(255, 255, 255, 0.96);\n  border-top: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.form-actions .btn-cancel {\n  flex: 1;\n  height: 48px;\n  border-radius: 12px !important;\n  border-color: #e5e7eb !important;\n  color: #374151 !important;\n  font-family: var(--font-display) !important;\n  font-weight: 700 !important;\n}\n.form-actions .btn-save {\n  flex: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 48px;\n  border: none !important;\n  border-radius: 12px !important;\n  background: var(--accent) !important;\n  color: #fff !important;\n  font-family: var(--font-display) !important;\n  font-weight: 700 !important;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 90%, transparent) !important;\n}\n.form-actions .btn-save:disabled {\n  opacity: 0.5;\n  box-shadow: none !important;\n}\n.form-actions .btn-save mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@media (max-width: 480px) {\n  .form-dialog {\n    max-height: 92vh;\n    border-radius: 18px;\n  }\n  .dialog-header {\n    padding: 14px 14px 12px 16px;\n  }\n  .preview-section {\n    padding: 14px 16px 16px;\n  }\n  .form-body {\n    padding: 16px 16px 0;\n  }\n  .form-actions {\n    margin: 6px -16px 0;\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .preview-chip {\n    display: none;\n  }\n  .icon-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .icon-btn,\n  .color-btn {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=category-form.component.css.map */\n'] }]
  }], () => [{ type: FormBuilder }, { type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryFormComponent, { className: "CategoryFormComponent", filePath: "src/app/features/categories/category-form/category-form.component.ts", lineNumber: 37 });
})();

// src/app/features/categories/category-list/category-list.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function CategoryListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
    \u0275\u0275elementStart(1, "span", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.emptyCount(), " vide", ctx_r0.emptyCount() > 1 ? "s" : "");
  }
}
function CategoryListComponent_Conditional_14_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9);
    \u0275\u0275element(2, "div", 10);
    \u0275\u0275elementStart(3, "div", 11);
    \u0275\u0275element(4, "div", 12)(5, "div", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 14);
    \u0275\u0275element(7, "div", 15);
    \u0275\u0275elementEnd()();
  }
}
function CategoryListComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CategoryListComponent_Conditional_14_For_1_Template, 8, 0, "div", 8, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.skeletonRows);
  }
}
function CategoryListComponent_Conditional_15_For_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const cat_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate2(" ", ctx_r0.countFor(cat_r4.id), " produit", ctx_r0.countFor(cat_r4.id) > 1 ? "s" : "", " ");
  }
}
function CategoryListComponent_Conditional_15_For_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Aucun produit ");
  }
}
function CategoryListComponent_Conditional_15_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 19)(1, "button", 20);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_15_For_1_Template_button_click_1_listener() {
      const cat_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.goToProducts(cat_r4.id));
    });
    \u0275\u0275elementStart(2, "span", 21)(3, "mat-icon");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 11)(6, "span", 22);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 23);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-icon", 24);
    \u0275\u0275text(11, "chevron_right");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 14)(13, "span", 25)(14, "mat-icon");
    \u0275\u0275text(15, "inventory_2");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(16, CategoryListComponent_Conditional_15_For_1_Conditional_16_Template, 1, 2)(17, CategoryListComponent_Conditional_15_For_1_Conditional_17_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 26)(19, "button", 27);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_15_For_1_Template_button_click_19_listener($event) {
      const cat_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEditDialog(cat_r4, $event));
    });
    \u0275\u0275elementStart(20, "mat-icon");
    \u0275\u0275text(21, "edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 28);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_15_For_1_Template_button_click_22_listener($event) {
      const cat_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteCategory(cat_r4, $event));
    });
    \u0275\u0275elementStart(23, "mat-icon");
    \u0275\u0275text(24, "delete_outline");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const cat_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%cat", cat_r4.color);
    \u0275\u0275classProp("is-empty", ctx_r0.countFor(cat_r4.id) === 0);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Voir les produits de " + cat_r4.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cat_r4.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(cat_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r4.description || "Aucune description");
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r0.countFor(cat_r4.id) > 0 ? 16 : 17);
  }
}
function CategoryListComponent_Conditional_15_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "span", 29)(2, "mat-icon");
    \u0275\u0275text(3, "category");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Aucune cat\xE9gorie pour le moment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p");
    \u0275\u0275text(7, "Cr\xE9ez votre premi\xE8re cat\xE9gorie (ex : V\xEAtements, Chaussures\u2026) pour organiser vos produits.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 30);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_15_ForEmpty_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openAddDialog());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Cr\xE9er une cat\xE9gorie ");
    \u0275\u0275elementEnd()();
  }
}
function CategoryListComponent_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_15_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openAddDialog());
    });
    \u0275\u0275elementStart(1, "span", 32)(2, "mat-icon");
    \u0275\u0275text(3, "add");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Ajouter une cat\xE9gorie");
    \u0275\u0275elementEnd()();
  }
}
function CategoryListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CategoryListComponent_Conditional_15_For_1_Template, 25, 9, "article", 16, _forTrack02, false, CategoryListComponent_Conditional_15_ForEmpty_2_Template, 12, 0, "div", 17);
    \u0275\u0275conditionalCreate(3, CategoryListComponent_Conditional_15_Conditional_3_Template, 6, 0, "button", 18);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.categories());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.categories().length > 0 ? 3 : -1);
  }
}
var CategoryListComponent = class _CategoryListComponent {
  constructor() {
    this.categoryService = inject(CategoryService);
    this.productService = inject(ProductService);
    this.authService = inject(AuthService);
    this.dialog = inject(MatDialog);
    this.snackBar = inject(MatSnackBar);
    this.router = inject(Router);
    this.coverColor = computed(
      () => this.authService.company()?.coverColor ?? "",
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categories = this.categoryService.categories;
    this.loading = this.categoryService.loading;
    this.count = this.categoryService.count;
    this.skeletonRows = Array(6).fill(0);
    this.statsBar = computed(
      () => this.categories().slice(0, 4).map((c) => __spreadProps(__spreadValues({}, c), {
        productCount: this.productService.countForCategory(c.id)
      })),
      ...ngDevMode ? [{ debugName: "statsBar" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalProducts = computed(
      () => this.categories().reduce((n, c) => n + this.productService.countForCategory(c.id), 0),
      ...ngDevMode ? [{ debugName: "totalProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.emptyCount = computed(
      () => this.categories().filter((c) => this.productService.countForCategory(c.id) === 0).length,
      ...ngDevMode ? [{ debugName: "emptyCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  countFor(categoryId) {
    return this.productService.countForCategory(categoryId);
  }
  openAddDialog() {
    this.dialog.open(CategoryFormComponent, {
      width: "520px",
      maxWidth: "95vw",
      data: { mode: "add" }
    }).afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.categoryService.add(result).subscribe({
        next: () => this.snack("\u2705 Cat\xE9gorie cr\xE9\xE9e !"),
        error: (err) => this.snack(this.errorMessage(err, "\xC9chec de la cr\xE9ation de la cat\xE9gorie"))
      });
    });
  }
  openEditDialog(cat, e) {
    e.stopPropagation();
    this.dialog.open(CategoryFormComponent, {
      width: "520px",
      maxWidth: "95vw",
      data: { mode: "edit", category: cat }
    }).afterClosed().subscribe((result) => {
      if (!result)
        return;
      this.dialog.open(ConfirmDialogComponent, { data: { title: "Modifier la cat\xE9gorie", message: `Confirmer les modifications de "${cat.name}" ?`, confirmLabel: "Confirmer", icon: "save", color: result.color ?? cat.color }, width: "380px", autoFocus: false }).afterClosed().subscribe((ok) => {
        if (!ok)
          return;
        this.categoryService.update(cat.id, result).subscribe({
          next: () => this.snack("\u2705 Cat\xE9gorie modifi\xE9e !"),
          error: (err) => this.snack(this.errorMessage(err, "\xC9chec de la modification de la cat\xE9gorie"))
        });
      });
    });
  }
  deleteCategory(cat, e) {
    e.stopPropagation();
    const n = this.countFor(cat.id);
    const message = n > 0 ? `Supprimer "${cat.name}" et ses ${n} produit(s) associ\xE9s ? Cette action est irr\xE9versible.` : `Supprimer "${cat.name}" ? Cette action est irr\xE9versible.`;
    const ref = this.dialog.open(ConfirmDialogComponent, { data: { title: "Supprimer la cat\xE9gorie", message, color: cat.color, confirmLabel: "Confirmer" }, width: "380px", autoFocus: false });
    ref.afterClosed().subscribe((ok) => {
      if (!ok)
        return;
      this.categoryService.delete(cat.id).subscribe({
        next: () => {
          this.productService.deleteByCategory(cat.id);
          this.snack("\u{1F5D1}\uFE0F Cat\xE9gorie supprim\xE9e");
        },
        error: (err) => this.snack(this.errorMessage(err, "\xC9chec de la suppression de la cat\xE9gorie"))
      });
    });
  }
  errorMessage(err, fallback) {
    const message = err?.error?.message;
    return message ? `\u274C ${message}` : `\u274C ${fallback}`;
  }
  goToProducts(categoryId) {
    this.router.navigate(["/products", categoryId]);
  }
  snack(msg) {
    this.snackBar.open(msg, "OK", {
      duration: 3e3,
      horizontalPosition: "center",
      verticalPosition: "bottom"
    });
  }
  static {
    this.\u0275fac = function CategoryListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryListComponent, selectors: [["app-category-list"]], decls: 16, vars: 8, consts: [[1, "cl"], [1, "cl-head"], [1, "cl-head-text"], [1, "cl-title"], [1, "cl-sub"], ["type", "button", "matRipple", "", 1, "cl-add", 3, "click"], [1, "cl-grid"], [1, "cl-sub-warn"], ["aria-hidden", "true", 1, "cl-card", "cl-card--skel"], [1, "cl-main"], [1, "cl-icon", "skel"], [1, "cl-text"], [1, "skel", "skel-line", 2, "width", "60%"], [1, "skel", "skel-line", 2, "width", "85%"], [1, "cl-foot"], [1, "skel", "skel-line", 2, "width", "40%"], [1, "cl-card", 3, "--%NS%cat", "is-empty"], [1, "cl-empty"], ["type", "button", 1, "cl-card", "cl-card--new"], [1, "cl-card"], ["type", "button", 1, "cl-main", 3, "click"], [1, "cl-icon"], [1, "cl-name"], [1, "cl-desc"], [1, "cl-go"], [1, "cl-count"], [1, "cl-actions"], ["type", "button", "matTooltip", "Modifier", "aria-label", "Modifier la cat\xE9gorie", 1, "cl-icon-btn", 3, "click"], ["type", "button", "matTooltip", "Supprimer", "aria-label", "Supprimer la cat\xE9gorie", 1, "cl-icon-btn", "cl-icon-btn--danger", 3, "click"], [1, "cl-empty-icon"], ["type", "button", 1, "cl-add", 3, "click"], ["type", "button", 1, "cl-card", "cl-card--new", 3, "click"], [1, "cl-new-icon"]], template: function CategoryListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
        \u0275\u0275text(4, "Mes cat\xE9gories");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275text(6);
        \u0275\u0275conditionalCreate(7, CategoryListComponent_Conditional_7_Template, 3, 2);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "button", 5);
        \u0275\u0275listener("click", function CategoryListComponent_Template_button_click_8_listener() {
          return ctx.openAddDialog();
        });
        \u0275\u0275elementStart(9, "mat-icon");
        \u0275\u0275text(10, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "span");
        \u0275\u0275text(12, "Nouvelle cat\xE9gorie");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(13, "div", 6);
        \u0275\u0275conditionalCreate(14, CategoryListComponent_Conditional_14_Template, 2, 0)(15, CategoryListComponent_Conditional_15_Template, 4, 2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%accent", ctx.coverColor() || null);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate4(" ", ctx.count(), " cat\xE9gorie", ctx.count() > 1 ? "s" : "", " \xB7 ", ctx.totalProducts(), " produit", ctx.totalProducts() > 1 ? "s" : "", " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.emptyCount() > 0 ? 7 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(ctx.loading() ? 14 : 15);
      }
    }, dependencies: [
      MatDialogModule,
      MatIconModule,
      MatIcon,
      MatButtonModule,
      MatRippleModule,
      MatRipple,
      MatSnackBarModule,
      MatTooltipModule,
      MatTooltip
    ], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.cl[_ngcontent-%COMP%] {\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4px 4px 24px;\n  box-sizing: border-box;\n}\n.cl-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 0 0 20px;\n}\n.cl-head-text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.cl-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n  color: #111827;\n}\n.cl-sub[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.cl-sub-warn[_ngcontent-%COMP%] {\n  color: #d97706;\n  font-weight: 600;\n}\n.cl-add[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  margin: 0;\n  padding: 0 18px 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--%NS%accent);\n  color: #fff;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--%NS%accent) 90%, transparent);\n  transition: filter 0.15s, transform 0.1s;\n}\n.cl-add[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cl-add[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n.cl-add[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.cl-add[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.cl-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.cl-card[_ngcontent-%COMP%] {\n  --%NS%cat: #9ca3af;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow: hidden;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition:\n    box-shadow 0.2s,\n    border-color 0.2s,\n    transform 0.2s;\n}\n.cl-card[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 16px 32px -24px rgba(15, 23, 42, 0.4);\n}\n.cl-card[_ngcontent-%COMP%]:hover   .cl-go[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n  color: var(--%NS%cat);\n}\n.cl-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  margin: 0;\n  padding: 16px 14px 14px 18px;\n  border: none;\n  background: none;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.cl-main[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cat);\n  outline-offset: -2px;\n  border-radius: 18px;\n}\n.cl-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 50px;\n  height: 50px;\n  border-radius: 15px;\n  background: color-mix(in srgb, var(--%NS%cat) 13%, white);\n  color: var(--%NS%cat);\n}\n.cl-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.cl-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cl-name[_ngcontent-%COMP%] {\n  overflow: hidden;\n  font-family: var(--%NS%font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  color: #111827;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.cl-desc[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  overflow: hidden;\n  font-size: 13px;\n  line-height: 1.45;\n  color: #6b7280;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.cl-go[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: #c4c9d0;\n  transition: transform 0.2s, color 0.2s;\n}\n.cl-foot[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: auto;\n  padding: 10px 12px 10px 18px;\n  border-top: 1px solid #f3f4f6;\n  background: #fcfcfd;\n}\n.cl-count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px 3px 8px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%cat) 10%, white);\n  color: color-mix(in srgb, var(--%NS%cat) 80%, black);\n  font-size: 12px;\n  font-weight: 700;\n}\n.cl-count[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.is-empty[_ngcontent-%COMP%]   .cl-count[_ngcontent-%COMP%] {\n  background: #fff7ed;\n  color: #b45309;\n}\n.cl-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.cl-icon-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #eceef2;\n  border-radius: 10px;\n  background: #fff;\n  color: #6b7280;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.cl-icon-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cl-icon-btn[_ngcontent-%COMP%]:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.cl-icon-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.cl-icon-btn--%NS%danger[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #dc2626;\n}\n.cl-card--new[_ngcontent-%COMP%] {\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 120px;\n  margin: 0;\n  border: 1.5px dashed #d1d5db;\n  background: transparent;\n  color: #6b7280;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.cl-card--%NS%new[_ngcontent-%COMP%]::before {\n  display: none;\n}\n.cl-card--%NS%new[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 4%, white);\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n  box-shadow: none;\n}\n.cl-card--%NS%new[_ngcontent-%COMP%]:hover   .cl-new-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%accent);\n  color: #fff;\n}\n.cl-card--%NS%new[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.cl-new-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background: #f3f4f6;\n  transition: background 0.15s, color 0.15s;\n}\n.cl-new-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.cl-empty[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n  text-align: center;\n}\n.cl-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  font-weight: 800;\n  color: #111827;\n}\n.cl-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 18px;\n  max-width: 380px;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #6b7280;\n}\n.cl-empty-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 60px;\n  height: 60px;\n  margin: 0 0 14px;\n  border-radius: 18px;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n  color: var(--%NS%accent);\n}\n.cl-empty-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n}\n.cl-card--skel[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n.cl-card--%NS%skel[_ngcontent-%COMP%]::before {\n  display: none;\n}\n.skel[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #f1f3f5 25%,\n      #e7eaee 37%,\n      #f1f3f5 63%);\n  background-size: 400% 100%;\n  animation: _ngcontent-%COMP%_cl-shimmer 1.3s ease infinite;\n}\n.skel-line[_ngcontent-%COMP%] {\n  height: 12px;\n  margin: 4px 0;\n}\n@keyframes _ngcontent-%COMP%_cl-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n@media (max-width: 420px) {\n  .cl-add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .cl-head[_ngcontent-%COMP%]    > .cl-add[_ngcontent-%COMP%] {\n    width: 44px;\n    padding: 0;\n    justify-content: center;\n  }\n}\n@media (min-width: 600px) {\n  .cl-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 14px;\n  }\n}\n@media (min-width: 769px) {\n  .cl[_ngcontent-%COMP%] {\n    padding: 24px 24px 40px;\n  }\n  .cl-title[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n}\n@media (min-width: 1100px) {\n  .cl-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 18px;\n  }\n}\n@media (min-width: 1500px) {\n  .cl-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=category-list.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryListComponent, [{
    type: Component,
    args: [{ selector: "app-category-list", standalone: true, imports: [
      MatDialogModule,
      MatIconModule,
      MatButtonModule,
      MatRippleModule,
      MatSnackBarModule,
      MatTooltipModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="cl" [style.--accent]="coverColor() || null">

  <!-- \u2500\u2500 En-t\xEAte \u2500\u2500 -->
  <header class="cl-head">
    <div class="cl-head-text">
      <h1 class="cl-title">Mes cat\xE9gories</h1>
      <p class="cl-sub">
        {{ count() }} cat\xE9gorie{{ count() > 1 ? 's' : '' }}
        \xB7 {{ totalProducts() }} produit{{ totalProducts() > 1 ? 's' : '' }}
        @if (emptyCount() > 0) {
          \xB7 <span class="cl-sub-warn">{{ emptyCount() }} vide{{ emptyCount() > 1 ? 's' : '' }}</span>
        }
      </p>
    </div>
    <button type="button" class="cl-add" (click)="openAddDialog()" matRipple>
      <mat-icon>add</mat-icon>
      <span>Nouvelle cat\xE9gorie</span>
    </button>
  </header>

  <!-- \u2500\u2500 Grille \u2500\u2500 -->
  <div class="cl-grid">
    @if (loading()) {
      @for (row of skeletonRows; track $index) {
        <div class="cl-card cl-card--skel" aria-hidden="true">
          <div class="cl-main">
            <div class="cl-icon skel"></div>
            <div class="cl-text">
              <div class="skel skel-line" style="width: 60%"></div>
              <div class="skel skel-line" style="width: 85%"></div>
            </div>
          </div>
          <div class="cl-foot"><div class="skel skel-line" style="width: 40%"></div></div>
        </div>
      }
    } @else {
      @for (cat of categories(); track cat.id) {
        <article class="cl-card" [style.--cat]="cat.color" [class.is-empty]="countFor(cat.id) === 0">
          <button type="button" class="cl-main" (click)="goToProducts(cat.id)"
                  [attr.aria-label]="'Voir les produits de ' + cat.name">
            <span class="cl-icon"><mat-icon>{{ cat.icon }}</mat-icon></span>
            <span class="cl-text">
              <span class="cl-name">{{ cat.name }}</span>
              <span class="cl-desc">{{ cat.description || 'Aucune description' }}</span>
            </span>
            <mat-icon class="cl-go">chevron_right</mat-icon>
          </button>

          <div class="cl-foot">
            <span class="cl-count">
              <mat-icon>inventory_2</mat-icon>
              @if (countFor(cat.id) > 0) {
                {{ countFor(cat.id) }} produit{{ countFor(cat.id) > 1 ? 's' : '' }}
              } @else {
                Aucun produit
              }
            </span>
            <div class="cl-actions">
              <button type="button" class="cl-icon-btn" (click)="openEditDialog(cat, $event)"
                      matTooltip="Modifier" aria-label="Modifier la cat\xE9gorie">
                <mat-icon>edit</mat-icon>
              </button>
              <button type="button" class="cl-icon-btn cl-icon-btn--danger" (click)="deleteCategory(cat, $event)"
                      matTooltip="Supprimer" aria-label="Supprimer la cat\xE9gorie">
                <mat-icon>delete_outline</mat-icon>
              </button>
            </div>
          </div>
        </article>
      } @empty {
        <div class="cl-empty">
          <span class="cl-empty-icon"><mat-icon>category</mat-icon></span>
          <h3>Aucune cat\xE9gorie pour le moment</h3>
          <p>Cr\xE9ez votre premi\xE8re cat\xE9gorie (ex : V\xEAtements, Chaussures\u2026) pour organiser vos produits.</p>
          <button type="button" class="cl-add" (click)="openAddDialog()">
            <mat-icon>add</mat-icon> Cr\xE9er une cat\xE9gorie
          </button>
        </div>
      }

      @if (categories().length > 0) {
        <button type="button" class="cl-card cl-card--new" (click)="openAddDialog()">
          <span class="cl-new-icon"><mat-icon>add</mat-icon></span>
          <span>Ajouter une cat\xE9gorie</span>
        </button>
      }
    }
  </div>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/categories/category-list/category-list.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.cl {\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4px 4px 24px;\n  box-sizing: border-box;\n}\n.cl-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 0 0 20px;\n}\n.cl-head-text {\n  min-width: 0;\n}\n.cl-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n  color: #111827;\n}\n.cl-sub {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.cl-sub-warn {\n  color: #d97706;\n  font-weight: 600;\n}\n.cl-add {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  margin: 0;\n  padding: 0 18px 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--accent);\n  color: #fff;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 90%, transparent);\n  transition: filter 0.15s, transform 0.1s;\n}\n.cl-add mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cl-add:hover {\n  filter: brightness(0.95);\n}\n.cl-add:active {\n  transform: scale(0.98);\n}\n.cl-add:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.cl-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.cl-card {\n  --cat: #9ca3af;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow: hidden;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition:\n    box-shadow 0.2s,\n    border-color 0.2s,\n    transform 0.2s;\n}\n.cl-card:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 16px 32px -24px rgba(15, 23, 42, 0.4);\n}\n.cl-card:hover .cl-go {\n  transform: translateX(3px);\n  color: var(--cat);\n}\n.cl-main {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  margin: 0;\n  padding: 16px 14px 14px 18px;\n  border: none;\n  background: none;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.cl-main:focus-visible {\n  outline: 2px solid var(--cat);\n  outline-offset: -2px;\n  border-radius: 18px;\n}\n.cl-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 50px;\n  height: 50px;\n  border-radius: 15px;\n  background: color-mix(in srgb, var(--cat) 13%, white);\n  color: var(--cat);\n}\n.cl-icon mat-icon {\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.cl-text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cl-name {\n  overflow: hidden;\n  font-family: var(--font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  color: #111827;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.cl-desc {\n  display: -webkit-box;\n  overflow: hidden;\n  font-size: 13px;\n  line-height: 1.45;\n  color: #6b7280;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.cl-go {\n  flex-shrink: 0;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: #c4c9d0;\n  transition: transform 0.2s, color 0.2s;\n}\n.cl-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: auto;\n  padding: 10px 12px 10px 18px;\n  border-top: 1px solid #f3f4f6;\n  background: #fcfcfd;\n}\n.cl-count {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 10px 3px 8px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--cat) 10%, white);\n  color: color-mix(in srgb, var(--cat) 80%, black);\n  font-size: 12px;\n  font-weight: 700;\n}\n.cl-count mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.is-empty .cl-count {\n  background: #fff7ed;\n  color: #b45309;\n}\n.cl-actions {\n  display: flex;\n  gap: 6px;\n}\n.cl-icon-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #eceef2;\n  border-radius: 10px;\n  background: #fff;\n  color: #6b7280;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.cl-icon-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cl-icon-btn:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.cl-icon-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.cl-icon-btn--danger:hover {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #dc2626;\n}\n.cl-card--new {\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 120px;\n  margin: 0;\n  border: 1.5px dashed #d1d5db;\n  background: transparent;\n  color: #6b7280;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.cl-card--new::before {\n  display: none;\n}\n.cl-card--new:hover {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 4%, white);\n  color: color-mix(in srgb, var(--accent) 85%, black);\n  box-shadow: none;\n}\n.cl-card--new:hover .cl-new-icon {\n  background: var(--accent);\n  color: #fff;\n}\n.cl-card--new:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.cl-new-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background: #f3f4f6;\n  transition: background 0.15s, color 0.15s;\n}\n.cl-new-icon mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.cl-empty {\n  grid-column: 1/-1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n  text-align: center;\n}\n.cl-empty h3 {\n  margin: 0 0 6px;\n  font-family: var(--font-display);\n  font-size: 17px;\n  font-weight: 800;\n  color: #111827;\n}\n.cl-empty p {\n  margin: 0 0 18px;\n  max-width: 380px;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #6b7280;\n}\n.cl-empty-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 60px;\n  height: 60px;\n  margin: 0 0 14px;\n  border-radius: 18px;\n  background: color-mix(in srgb, var(--accent) 10%, white);\n  color: var(--accent);\n}\n.cl-empty-icon mat-icon {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n}\n.cl-card--skel {\n  pointer-events: none;\n}\n.cl-card--skel::before {\n  display: none;\n}\n.skel {\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #f1f3f5 25%,\n      #e7eaee 37%,\n      #f1f3f5 63%);\n  background-size: 400% 100%;\n  animation: cl-shimmer 1.3s ease infinite;\n}\n.skel-line {\n  height: 12px;\n  margin: 4px 0;\n}\n@keyframes cl-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n@media (max-width: 420px) {\n  .cl-add span {\n    display: none;\n  }\n  .cl-head > .cl-add {\n    width: 44px;\n    padding: 0;\n    justify-content: center;\n  }\n}\n@media (min-width: 600px) {\n  .cl-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 14px;\n  }\n}\n@media (min-width: 769px) {\n  .cl {\n    padding: 24px 24px 40px;\n  }\n  .cl-title {\n    font-size: 26px;\n  }\n}\n@media (min-width: 1100px) {\n  .cl-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 18px;\n  }\n}\n@media (min-width: 1500px) {\n  .cl-grid {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=category-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryListComponent, { className: "CategoryListComponent", filePath: "src/app/features/categories/category-list/category-list.component.ts", lineNumber: 30 });
})();
export {
  CategoryListComponent
};
//# debugId=bf4742fc-8081-519b-8a1d-454103bb5e10
//# sourceMappingURL=chunk-F26NDSPL.js.map
