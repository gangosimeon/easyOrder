import {
  ANNONCE_EMOJIS,
  ANNONCE_TYPE_CONFIG
} from "./chunk-XV7HLYQD.js";
import {
  SeoService
} from "./chunk-NWTZC5WX.js";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-ICJ2UY22.js";
import {
  UploadService
} from "./chunk-RB27CZUW.js";
import {
  MatSelectModule
} from "./chunk-NCXUN67O.js";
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
  MatHint,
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
import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  MatRipple,
  MatRippleModule
} from "./chunk-JYN2K63X.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-RXED5YZD.js";
import "./chunk-ZYXMN233.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  Injectable,
  ViewChild,
  computed,
  effect,
  inject,
  setClassMetadata,
  signal,
  tap,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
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
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/core/services/annonce.service.ts
function parseAnnonce(a) {
  return __spreadProps(__spreadValues({}, a), {
    createdAt: new Date(a.createdAt),
    dateDebut: new Date(a.dateDebut),
    dateFin: a.dateFin ? new Date(a.dateFin) : void 0
  });
}
var AnnonceService = class _AnnonceService {
  constructor() {
    this.http = inject(HttpClient);
    this.auth = inject(AuthService);
    this._annonces = signal(
      [],
      ...ngDevMode ? [{ debugName: "_annonces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "_loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.apiUrl = environment.apiUrl;
    this.annonces = this._annonces.asReadonly();
    this.loading = this._loading.asReadonly();
    this.actives = computed(
      () => this._annonces().filter((a) => a.active),
      ...ngDevMode ? [{ debugName: "actives" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.epinglees = computed(
      () => this._annonces().filter((a) => a.epinglee && a.active),
      ...ngDevMode ? [{ debugName: "epinglees" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.count = computed(
      () => this._annonces().length,
      ...ngDevMode ? [{ debugName: "count" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countActives = computed(
      () => this.actives().length,
      ...ngDevMode ? [{ debugName: "countActives" }] : (
        /* istanbul ignore next */
        []
      )
    );
    effect(() => {
      if (this.auth.isLoggedIn()) {
        this.loadAll();
      } else {
        this._annonces.set([]);
      }
    });
  }
  loadAll() {
    this._loading.set(true);
    this.http.get(`${this.apiUrl}/annonces`).subscribe({
      next: (list) => {
        this._annonces.set(list.map(parseAnnonce));
        this._loading.set(false);
      },
      error: () => {
        this._annonces.set([]);
        this._loading.set(false);
      }
    });
  }
  add(data) {
    return this.http.post(`${this.apiUrl}/annonces`, data).pipe(tap((ann) => this._annonces.update((list) => [parseAnnonce(ann), ...list])));
  }
  update(id, changes) {
    return this.http.put(`${this.apiUrl}/annonces/${id}`, changes).pipe(tap((ann) => this._annonces.update((list) => list.map((a) => a.id === id ? parseAnnonce(ann) : a))));
  }
  toggleActive(id) {
    return this.http.patch(`${this.apiUrl}/annonces/${id}/toggle-active`, {}).pipe(tap((ann) => this._annonces.update((list) => list.map((a) => a.id === id ? parseAnnonce(ann) : a))));
  }
  toggleEpinglee(id) {
    return this.http.patch(`${this.apiUrl}/annonces/${id}/toggle-epinglee`, {}).pipe(tap((ann) => this._annonces.update((list) => list.map((a) => a.id === id ? parseAnnonce(ann) : a))));
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/annonces/${id}`).pipe(tap(() => this._annonces.update((list) => list.filter((a) => a.id !== id))));
  }
  formatDate(date) {
    return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: "numeric" }).format(date);
  }
  isExpired(annonce) {
    if (!annonce.dateFin)
      return false;
    return annonce.dateFin < /* @__PURE__ */ new Date();
  }
  static {
    this.\u0275fac = function AnnonceService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnnonceService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AnnonceService, factory: _AnnonceService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnonceService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/features/announcements/annonce-form/annonce-form.component.ts
var _c0 = ["fileInputRef"];
function AnnonceFormComponent_For_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function AnnonceFormComponent_For_34_Template_button_click_0_listener() {
      const type_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.onTypeChange(type_r2);
      return \u0275\u0275resetView(ctx_r2.form.get("type")?.setValue(type_r2));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("--%NS%type-color", ctx_r2.typeConfig[type_r2].color);
    \u0275\u0275classProp("selected", ctx_r2.selectedType() === type_r2);
    \u0275\u0275attribute("aria-checked", ctx_r2.selectedType() === type_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.typeConfig[type_r2].icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.typeConfig[type_r2].label);
  }
}
function AnnonceFormComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le titre est requis");
    \u0275\u0275elementEnd();
  }
}
function AnnonceFormComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Le message est requis");
    \u0275\u0275elementEnd();
  }
}
function AnnonceFormComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Minimum 10 caract\xE8res");
    \u0275\u0275elementEnd();
  }
}
function AnnonceFormComponent_For_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function AnnonceFormComponent_For_56_Template_button_click_0_listener() {
      const emoji_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectEmoji(emoji_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const emoji_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.selectedEmoji() === emoji_r5);
    \u0275\u0275attribute("aria-pressed", ctx_r2.selectedEmoji() === emoji_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(emoji_r5);
  }
}
function AnnonceFormComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 30);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r2.uploadedImage());
  }
}
function AnnonceFormComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 50);
    \u0275\u0275listener("error", function AnnonceFormComponent_Conditional_74_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.imgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r2.imageUrl());
  }
}
function AnnonceFormComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275text(1, "image");
    \u0275\u0275elementEnd();
  }
}
function AnnonceFormComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "mat-form-field", 51)(2, "mat-label");
    \u0275\u0275text(3, "URL de l'image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 52);
    \u0275\u0275listener("input", function AnnonceFormComponent_Conditional_76_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setImageUrl($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 19);
    \u0275\u0275text(6, "link");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 53);
    \u0275\u0275text(8, "Sans image, l'\xE9moji choisi sera affich\xE9.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r2.imageUrl());
  }
}
function AnnonceFormComponent_Conditional_77_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 57);
    \u0275\u0275text(1, "sync");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Envoi en cours\u2026");
    \u0275\u0275elementEnd();
  }
}
function AnnonceFormComponent_Conditional_77_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "upload_file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.uploadedImage() ? "Changer l'image" : "Choisir une image");
  }
}
function AnnonceFormComponent_Conditional_77_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 55)(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Image charg\xE9e");
    \u0275\u0275elementEnd();
  }
}
function AnnonceFormComponent_Conditional_77_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 56)(1, "mat-icon");
    \u0275\u0275text(2, "error");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.uploadError());
  }
}
function AnnonceFormComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "button", 54);
    \u0275\u0275listener("click", function AnnonceFormComponent_Conditional_77_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.triggerUpload());
    });
    \u0275\u0275conditionalCreate(2, AnnonceFormComponent_Conditional_77_Conditional_2_Template, 4, 0)(3, AnnonceFormComponent_Conditional_77_Conditional_3_Template, 4, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AnnonceFormComponent_Conditional_77_Conditional_4_Template, 4, 0, "p", 55);
    \u0275\u0275conditionalCreate(5, AnnonceFormComponent_Conditional_77_Conditional_5_Template, 4, 1, "p", 56);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.uploading());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.uploading() ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.uploadedImage() && !ctx_r2.uploading() ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.uploadError() ? 5 : -1);
  }
}
function AnnonceFormComponent_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-error");
    \u0275\u0275text(1, "Date requise");
    \u0275\u0275elementEnd();
  }
}
var AnnonceFormComponent = class _AnnonceFormComponent {
  get currentConfig() {
    return this.typeConfig[this.selectedType()];
  }
  constructor(fb, dialogRef, data) {
    this.fb = fb;
    this.dialogRef = dialogRef;
    this.data = data;
    this.typeConfig = ANNONCE_TYPE_CONFIG;
    this.types = Object.keys(ANNONCE_TYPE_CONFIG);
    this.emojis = ANNONCE_EMOJIS;
    this.uploadService = inject(UploadService);
    this.selectedEmoji = signal(
      this.data.annonce?.emoji ?? "\u{1F4E2}",
      ...ngDevMode ? [{ debugName: "selectedEmoji" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedType = signal(
      this.data.annonce?.type ?? "info",
      ...ngDevMode ? [{ debugName: "selectedType" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.imageMode = signal(
      "url",
      ...ngDevMode ? [{ debugName: "imageMode" }] : (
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
  }
  ngOnInit() {
    const a = this.data.annonce;
    const existingImage = a?.image ?? "";
    if (existingImage.startsWith("data:image/")) {
      this.imageMode.set("upload");
      this.uploadedImage.set(existingImage);
    } else if (existingImage) {
      this.imageMode.set("url");
      this.imageUrl.set(existingImage);
    }
    this.form = this.fb.group({
      titre: [a?.titre ?? "", [Validators.required, Validators.minLength(3)]],
      message: [a?.message ?? "", [Validators.required, Validators.minLength(10)]],
      type: [a?.type ?? "info"],
      dateDebut: [this.toInputDate(a?.dateDebut ?? /* @__PURE__ */ new Date()), Validators.required],
      dateFin: [this.toInputDate(a?.dateFin)],
      active: [a?.active ?? true],
      epinglee: [a?.epinglee ?? false]
    });
  }
  toInputDate(d) {
    if (!d)
      return "";
    return d.toISOString().split("T")[0];
  }
  onTypeChange(type) {
    this.selectedType.set(type);
  }
  selectEmoji(e) {
    this.selectedEmoji.set(e);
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
  setImageUrl(event) {
    this.imageUrl.set(event.target.value);
  }
  imgError(event) {
    event.target.style.display = "none";
  }
  onSubmit() {
    if (this.form.valid) {
      const v = this.form.value;
      const image = this.imageMode() === "url" ? this.imageUrl().trim() : this.uploadedImage();
      this.dialogRef.close(__spreadProps(__spreadValues({}, v), {
        type: this.selectedType(),
        emoji: this.selectedEmoji(),
        image,
        dateDebut: new Date(v.dateDebut),
        dateFin: v.dateFin ? new Date(v.dateFin) : void 0
      }));
    }
  }
  onCancel() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function AnnonceFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnnonceFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnonceFormComponent, selectors: [["app-annonce-form"]], viewQuery: function AnnonceFormComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInputRef = _t.first);
      }
    }, decls: 122, vars: 29, consts: [["fileInputRef", ""], [1, "form-dialog"], [1, "dialog-header"], [1, "header-icon"], [1, "header-text"], [1, "header-sub"], [1, "type-chip"], ["type", "button", "aria-label", "Fermer", 1, "close-btn", 3, "click"], [1, "preview-section"], [1, "pf-section"], [1, "preview-banner"], [1, "preview-emoji"], [1, "preview-text"], [1, "preview-badge"], [1, "form-body", 3, "ngSubmit", "formGroup"], ["role", "radiogroup", "aria-label", "Type d'annonce", 1, "type-grid"], ["type", "button", "role", "radio", 1, "type-btn", 3, "selected", "--%NS%type-color"], ["appearance", "outline"], ["matInput", "", "formControlName", "titre", "placeholder", "Ex : Grande promotion !"], ["matSuffix", ""], ["matInput", "", "formControlName", "message", "rows", "3", "placeholder", "D\xE9crivez votre annonce en d\xE9tail\u2026"], ["align", "end"], [1, "emoji-grid"], ["type", "button", 1, "emoji-btn", 3, "selected"], ["type", "file", "accept", "image/*", 1, "hidden-input", 3, "change"], [1, "image-block"], [1, "image-mode-tabs"], ["type", "button", 1, "mode-tab", 3, "click"], [1, "image-content"], [1, "image-preview"], ["alt", "Aper\xE7u", 1, "url-thumb", 3, "src"], [1, "img-placeholder"], [1, "url-input-wrap"], [1, "upload-zone"], [1, "row-2"], ["matInput", "", "type", "date", "formControlName", "dateDebut"], ["matInput", "", "type", "date", "formControlName", "dateFin"], [1, "toggles-row"], [1, "toggle-item"], [1, "toggle-info"], [1, "toggle-icon"], [1, "toggle-title"], [1, "toggle-sub"], ["formControlName", "active", "color", "primary", "aria-label", "Afficher dans la boutique"], ["formControlName", "epinglee", "color", "primary", "aria-label", "\xC9pingler l'annonce"], [1, "form-actions"], ["type", "button", "mat-stroked-button", "", 1, "btn-cancel", 3, "click"], ["type", "submit", "mat-raised-button", "", 1, "btn-save", 3, "disabled"], ["type", "button", "role", "radio", 1, "type-btn", 3, "click"], ["type", "button", 1, "emoji-btn", 3, "click"], ["alt", "Aper\xE7u", 1, "url-thumb", 3, "error", "src"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "type", "url", "placeholder", "https://example.com/image.jpg", 3, "input", "value"], [1, "url-hint"], ["type", "button", 1, "upload-btn", 3, "click", "disabled"], [1, "upload-ok"], [1, "upload-err"], [1, "spin"]], template: function AnnonceFormComponent_Template(rf, ctx) {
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
        \u0275\u0275listener("click", function AnnonceFormComponent_Template_button_click_13_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementStart(14, "mat-icon");
        \u0275\u0275text(15, "close");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "div", 8)(17, "p", 9);
        \u0275\u0275text(18, "Aper\xE7u dans votre boutique");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 10)(20, "span", 11);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 12)(23, "strong");
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "p");
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "span", 13);
        \u0275\u0275text(28);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(29, "form", 14);
        \u0275\u0275listener("ngSubmit", function AnnonceFormComponent_Template_form_ngSubmit_29_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(30, "p", 9);
        \u0275\u0275text(31, "Type d'annonce");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "div", 15);
        \u0275\u0275repeaterCreate(33, AnnonceFormComponent_For_34_Template, 5, 7, "button", 16, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "p", 9);
        \u0275\u0275text(36, "Contenu");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "mat-form-field", 17)(38, "mat-label");
        \u0275\u0275text(39, "Titre de l'annonce");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "input", 18);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "mat-icon", 19);
        \u0275\u0275text(42, "title");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(43, AnnonceFormComponent_Conditional_43_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "mat-form-field", 17)(45, "mat-label");
        \u0275\u0275text(46, "Message");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "textarea", 20);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(48, "mat-hint", 21);
        \u0275\u0275text(49);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(50, AnnonceFormComponent_Conditional_50_Template, 2, 0, "mat-error");
        \u0275\u0275conditionalCreate(51, AnnonceFormComponent_Conditional_51_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "p", 9);
        \u0275\u0275text(53, "\xC9moji");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div", 22);
        \u0275\u0275repeaterCreate(55, AnnonceFormComponent_For_56_Template, 2, 4, "button", 23, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(57, "p", 9);
        \u0275\u0275text(58, "Image (optionnel)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "input", 24, 0);
        \u0275\u0275listener("change", function AnnonceFormComponent_Template_input_change_59_listener($event) {
          return ctx.onFileSelected($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "div", 25)(62, "div", 26)(63, "button", 27);
        \u0275\u0275listener("click", function AnnonceFormComponent_Template_button_click_63_listener() {
          return ctx.setImageMode("upload");
        });
        \u0275\u0275elementStart(64, "mat-icon");
        \u0275\u0275text(65, "add_photo_alternate");
        \u0275\u0275elementEnd();
        \u0275\u0275text(66, " Photo ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "button", 27);
        \u0275\u0275listener("click", function AnnonceFormComponent_Template_button_click_67_listener() {
          return ctx.setImageMode("url");
        });
        \u0275\u0275elementStart(68, "mat-icon");
        \u0275\u0275text(69, "link");
        \u0275\u0275elementEnd();
        \u0275\u0275text(70, " URL ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(71, "div", 28)(72, "div", 29);
        \u0275\u0275conditionalCreate(73, AnnonceFormComponent_Conditional_73_Template, 1, 1, "img", 30)(74, AnnonceFormComponent_Conditional_74_Template, 1, 1, "img", 30)(75, AnnonceFormComponent_Conditional_75_Template, 2, 0, "mat-icon", 31);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(76, AnnonceFormComponent_Conditional_76_Template, 9, 1, "div", 32)(77, AnnonceFormComponent_Conditional_77_Template, 6, 4, "div", 33);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(78, "p", 9);
        \u0275\u0275text(79, "P\xE9riode de diffusion");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(80, "div", 34)(81, "mat-form-field", 17)(82, "mat-label");
        \u0275\u0275text(83, "Date de d\xE9but");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(84, "input", 35);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(85, AnnonceFormComponent_Conditional_85_Template, 2, 0, "mat-error");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(86, "mat-form-field", 17)(87, "mat-label");
        \u0275\u0275text(88, "Date de fin (optionnel)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(89, "input", 36);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(90, "p", 9);
        \u0275\u0275text(91, "Options");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(92, "div", 37)(93, "div", 38)(94, "div", 39)(95, "span", 40)(96, "mat-icon");
        \u0275\u0275text(97, "visibility");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(98, "div")(99, "span", 41);
        \u0275\u0275text(100, "Afficher dans la boutique");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(101, "span", 42);
        \u0275\u0275text(102, "Visible par vos clients pendant la p\xE9riode choisie");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(103, "mat-slide-toggle", 43);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(104, "div", 38)(105, "div", 39)(106, "span", 40)(107, "mat-icon");
        \u0275\u0275text(108, "push_pin");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(109, "div")(110, "span", 41);
        \u0275\u0275text(111, "\xC9pingler");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(112, "span", 42);
        \u0275\u0275text(113, "Afficher en priorit\xE9, avant les autres annonces");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(114, "mat-slide-toggle", 44);
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(115, "div", 45)(116, "button", 46);
        \u0275\u0275listener("click", function AnnonceFormComponent_Template_button_click_116_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275text(117, " Annuler ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(118, "button", 47)(119, "mat-icon");
        \u0275\u0275text(120);
        \u0275\u0275elementEnd();
        \u0275\u0275text(121);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%type", ctx.currentConfig.color);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "campaign" : "edit");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "Nouvelle annonce" : "Modifier l'annonce");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.currentConfig.icon);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.currentConfig.label);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.selectedEmoji());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.form.get("titre")?.value || "Titre de l'annonce");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.form.get("message")?.value || "Votre message appara\xEEtra ici\u2026");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.currentConfig.label);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.types);
        \u0275\u0275advance(7);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.form.get("titre")?.hasError("required") ? 43 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", ctx.form.get("message")?.value?.length ?? 0, " caract\xE8res");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("message")?.hasError("required") ? 50 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("message")?.hasError("minlength") ? 51 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.emojis);
        \u0275\u0275advance(8);
        \u0275\u0275classProp("active", ctx.imageMode() === "upload");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.imageMode() === "url");
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.imageMode() === "upload" && ctx.uploadedImage() ? 73 : ctx.imageMode() === "url" && ctx.imageUrl() ? 74 : 75);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.imageMode() === "url" ? 76 : 77);
        \u0275\u0275advance(8);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.get("dateDebut")?.hasError("required") ? 85 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275classProp("is-on", ctx.form.get("active")?.value);
        \u0275\u0275advance(10);
        \u0275\u0275control();
        \u0275\u0275advance();
        \u0275\u0275classProp("is-on", ctx.form.get("epinglee")?.value);
        \u0275\u0275advance(10);
        \u0275\u0275control();
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", ctx.form.invalid);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.data.mode === "add" ? "campaign" : "save");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.data.mode === "add" ? "Publier l'annonce" : "Enregistrer", " ");
      }
    }, dependencies: [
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
      MatHint,
      MatError,
      MatSuffix,
      MatInputModule,
      MatInput,
      MatButtonModule,
      MatButton,
      MatIconModule,
      MatIcon,
      MatSelectModule,
      MatSlideToggleModule,
      MatSlideToggle,
      MatRippleModule
    ], styles: ['@charset "UTF-8";\n\n\n.form-dialog[_ngcontent-%COMP%] {\n  --%NS%type: var(--%NS%primary);\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 560px;\n  max-height: 92vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  background: #fff;\n  border-radius: 20px;\n}\n.dialog-header[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 18px 14px 20px;\n  background: rgba(255, 255, 255, 0.96);\n  border-bottom: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dialog-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  background: color-mix(in srgb, var(--%NS%accent) 12%, white);\n  color: var(--%NS%accent);\n}\n.dialog-header[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.dialog-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #111827;\n}\n.dialog-header[_ngcontent-%COMP%]   .type-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 9px 2px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%type) 12%, white);\n  color: color-mix(in srgb, var(--%NS%type) 75%, black);\n  font-size: 12px;\n  font-weight: 700;\n  transition: background 0.2s, color 0.2s;\n}\n.dialog-header[_ngcontent-%COMP%]   .type-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #4b5563;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.dialog-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.pf-section[_ngcontent-%COMP%] {\n  margin: 8px 0 -4px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-section[_ngcontent-%COMP%]:first-child {\n  margin-top: 0;\n}\n.preview-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px 20px 18px;\n  background: #f8fafc;\n  border-bottom: 1px solid #f1f3f5;\n}\n.preview-section[_ngcontent-%COMP%]   .pf-section[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.preview-banner[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 14px 14px 14px 16px;\n  overflow: hidden;\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--%NS%type) 7%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%type) 22%, white);\n  transition: background 0.2s, border-color 0.2s;\n}\n.preview-banner[_ngcontent-%COMP%]   .preview-emoji[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 30px;\n  line-height: 1;\n}\n.preview-banner[_ngcontent-%COMP%]   .preview-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.preview-banner[_ngcontent-%COMP%]   .preview-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin: 0 0 3px;\n  overflow: hidden;\n  font-family: var(--%NS%font-display);\n  font-size: 14.5px;\n  font-weight: 800;\n  color: color-mix(in srgb, var(--%NS%type) 70%, black);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.preview-banner[_ngcontent-%COMP%]   .preview-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  font-size: 13px;\n  line-height: 1.5;\n  color: #4b5563;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.preview-banner[_ngcontent-%COMP%]   .preview-badge[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: var(--%NS%type);\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-size: 10.5px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.form-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 20px 0;\n}\n.type-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n}\n.type-btn[_ngcontent-%COMP%] {\n  --%NS%type-color: var(--%NS%primary);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  padding: 12px 6px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n  color: #4b5563;\n  font: inherit;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.type-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: var(--%NS%type-color);\n}\n.type-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 12px;\n  font-weight: 700;\n  text-align: center;\n}\n.type-btn[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n}\n.type-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%type-color);\n  outline-offset: 1px;\n}\n.type-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%type-color);\n  background: color-mix(in srgb, var(--%NS%type-color) 10%, white);\n  color: color-mix(in srgb, var(--%NS%type-color) 75%, black);\n}\n.emoji-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.emoji-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  border: 1.5px solid #eceef2;\n  border-radius: 11px;\n  background: #fff;\n  font-size: 20px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    transform 0.15s;\n}\n.emoji-btn[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.emoji-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 1px;\n}\n.emoji-btn.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n}\n.hidden-input[_ngcontent-%COMP%] {\n  display: none;\n}\n.image-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 14px;\n  border: 1px solid #eceef2;\n  border-radius: 16px;\n  background: #f8fafc;\n}\n.image-mode-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 12px;\n  background: #eef0f3;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 8px;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: #4b5563;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    box-shadow 0.15s;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%]:hover:not(.active) {\n  color: #111827;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 1px;\n}\n.image-mode-tabs[_ngcontent-%COMP%]   .mode-tab.active[_ngcontent-%COMP%] {\n  background: #fff;\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n.image-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.image-preview[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 80px;\n  height: 80px;\n  overflow: hidden;\n  border-radius: 14px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n}\n.image-preview[_ngcontent-%COMP%]   .url-thumb[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.image-preview[_ngcontent-%COMP%]   .img-placeholder[_ngcontent-%COMP%] {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n  color: #d1d5db;\n}\n.url-input-wrap[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.url-input-wrap[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.url-input-wrap[_ngcontent-%COMP%]   .url-hint[_ngcontent-%COMP%] {\n  margin: -8px 0 0;\n  padding: 0 4px;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.upload-zone[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.upload-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 44px;\n  margin: 0;\n  padding: 0 14px;\n  border: 1.5px dashed #d1d5db;\n  border-radius: 12px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.upload-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%accent);\n}\n.upload-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%accent);\n  background: color-mix(in srgb, var(--%NS%accent) 5%, white);\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n}\n.upload-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: progress;\n}\n.upload-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.upload-ok[_ngcontent-%COMP%], \n.upload-err[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  font-weight: 700;\n}\n.upload-ok[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.upload-err[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.upload-ok[_ngcontent-%COMP%] {\n  color: #059669;\n}\n.upload-err[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n.spin[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.row-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.toggles-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.toggle-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 14px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n  transition: border-color 0.15s, background 0.15s;\n}\n.toggle-item.is-on[_ngcontent-%COMP%] {\n  border-color: color-mix(in srgb, var(--%NS%accent) 25%, white);\n  background: color-mix(in srgb, var(--%NS%accent) 4%, white);\n}\n.toggle-item.is-on[_ngcontent-%COMP%]   .toggle-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%accent);\n  color: #fff;\n}\n.toggle-item[_ngcontent-%COMP%]   .toggle-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.toggle-item[_ngcontent-%COMP%]   .toggle-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: #f3f4f6;\n  color: #6b7280;\n  transition: background 0.15s, color 0.15s;\n}\n.toggle-item[_ngcontent-%COMP%]   .toggle-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.toggle-item[_ngcontent-%COMP%]   .toggle-title[_ngcontent-%COMP%] {\n  display: block;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  color: #111827;\n}\n.toggle-item[_ngcontent-%COMP%]   .toggle-sub[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  line-height: 1.4;\n  color: #6b7280;\n}\n.form-actions[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  gap: 10px;\n  margin: 6px -20px 0;\n  padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: rgba(255, 255, 255, 0.96);\n  border-top: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.form-actions[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 48px;\n  border-radius: 12px !important;\n  border-color: #e5e7eb !important;\n  color: #374151 !important;\n  font-family: var(--%NS%font-display) !important;\n  font-weight: 700 !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%] {\n  flex: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 48px;\n  border: none !important;\n  border-radius: 12px !important;\n  background: var(--%NS%accent) !important;\n  color: #fff !important;\n  font-family: var(--%NS%font-display) !important;\n  font-weight: 700 !important;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--%NS%accent) 90%, transparent) !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  box-shadow: none !important;\n}\n.form-actions[_ngcontent-%COMP%]   .btn-save[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@media (max-width: 480px) {\n  .form-dialog[_ngcontent-%COMP%] {\n    max-height: 92vh;\n    border-radius: 18px;\n  }\n  .dialog-header[_ngcontent-%COMP%] {\n    padding: 14px 14px 12px 16px;\n  }\n  .preview-section[_ngcontent-%COMP%] {\n    padding: 14px 16px 16px;\n  }\n  .form-body[_ngcontent-%COMP%] {\n    padding: 16px 16px 0;\n  }\n  .form-actions[_ngcontent-%COMP%] {\n    margin: 6px -16px 0;\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .type-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .row-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .image-preview[_ngcontent-%COMP%] {\n    width: 64px;\n    height: 64px;\n  }\n  .preview-badge[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .emoji-btn[_ngcontent-%COMP%], \n   .type-btn[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=annonce-form.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnonceFormComponent, [{
    type: Component,
    args: [{ selector: "app-annonce-form", standalone: true, imports: [
      ReactiveFormsModule,
      MatDialogModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatSelectModule,
      MatSlideToggleModule,
      MatRippleModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="form-dialog" [style.--type]="currentConfig.color">
  <!-- En-t\xEAte -->
  <div class="dialog-header">
    <div class="header-icon"><mat-icon>{{ data.mode === 'add' ? 'campaign' : 'edit' }}</mat-icon></div>
    <div class="header-text">
      <h2>{{ data.mode === 'add' ? 'Nouvelle annonce' : "Modifier l'annonce" }}</h2>
      <span class="header-sub">
        <span class="type-chip"><mat-icon>{{ currentConfig.icon }}</mat-icon>{{ currentConfig.label }}</span>
      </span>
    </div>
    <button type="button" class="close-btn" (click)="onCancel()" aria-label="Fermer"><mat-icon>close</mat-icon></button>
  </div>

  <!-- Aper\xE7u en direct -->
  <div class="preview-section">
    <p class="pf-section">Aper\xE7u dans votre boutique</p>
    <div class="preview-banner">
      <span class="preview-emoji">{{ selectedEmoji() }}</span>
      <div class="preview-text">
        <strong>{{ form.get('titre')?.value || "Titre de l'annonce" }}</strong>
        <p>{{ form.get('message')?.value || 'Votre message appara\xEEtra ici\u2026' }}</p>
      </div>
      <span class="preview-badge">{{ currentConfig.label }}</span>
    </div>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-body">

    <!-- Type d'annonce -->
    <p class="pf-section">Type d'annonce</p>
    <div class="type-grid" role="radiogroup" aria-label="Type d'annonce">
      @for (type of types; track type) {
        <button type="button" class="type-btn" role="radio"
                [class.selected]="selectedType() === type"
                [attr.aria-checked]="selectedType() === type"
                [style.--type-color]="typeConfig[type].color"
                (click)="onTypeChange(type); form.get('type')?.setValue(type)">
          <mat-icon>{{ typeConfig[type].icon }}</mat-icon>
          <span>{{ typeConfig[type].label }}</span>
        </button>
      }
    </div>

    <!-- Contenu -->
    <p class="pf-section">Contenu</p>
    <mat-form-field appearance="outline">
      <mat-label>Titre de l'annonce</mat-label>
      <input matInput formControlName="titre" placeholder="Ex : Grande promotion !" />
      <mat-icon matSuffix>title</mat-icon>
      @if (form.get('titre')?.hasError('required')) {
        <mat-error>Le titre est requis</mat-error>
      }
    </mat-form-field>

    <mat-form-field appearance="outline">
      <mat-label>Message</mat-label>
      <textarea matInput formControlName="message" rows="3"
                placeholder="D\xE9crivez votre annonce en d\xE9tail\u2026"></textarea>
      <mat-hint align="end">{{ form.get('message')?.value?.length ?? 0 }} caract\xE8res</mat-hint>
      @if (form.get('message')?.hasError('required')) {
        <mat-error>Le message est requis</mat-error>
      }
      @if (form.get('message')?.hasError('minlength')) {
        <mat-error>Minimum 10 caract\xE8res</mat-error>
      }
    </mat-form-field>

    <!-- \xC9moji -->
    <p class="pf-section">\xC9moji</p>
    <div class="emoji-grid">
      @for (emoji of emojis; track emoji) {
        <button type="button" class="emoji-btn"
                [class.selected]="selectedEmoji() === emoji"
                [attr.aria-pressed]="selectedEmoji() === emoji"
                (click)="selectEmoji(emoji)">{{ emoji }}</button>
      }
    </div>

    <!-- Image -->
    <p class="pf-section">Image (optionnel)</p>
    <input #fileInputRef type="file" accept="image/*" class="hidden-input" (change)="onFileSelected($event)" />
    <div class="image-block">
      <div class="image-mode-tabs">
        <button type="button" class="mode-tab" [class.active]="imageMode() === 'upload'" (click)="setImageMode('upload')">
          <mat-icon>add_photo_alternate</mat-icon> Photo
        </button>
        <button type="button" class="mode-tab" [class.active]="imageMode() === 'url'" (click)="setImageMode('url')">
          <mat-icon>link</mat-icon> URL
        </button>
      </div>
      <div class="image-content">
        <div class="image-preview">
          @if (imageMode() === 'upload' && uploadedImage()) {
            <img [src]="uploadedImage()" alt="Aper\xE7u" class="url-thumb" />
          } @else if (imageMode() === 'url' && imageUrl()) {
            <img [src]="imageUrl()" alt="Aper\xE7u" class="url-thumb" (error)="imgError($event)" />
          } @else {
            <mat-icon class="img-placeholder">image</mat-icon>
          }
        </div>

        @if (imageMode() === 'url') {
          <div class="url-input-wrap">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>URL de l'image</mat-label>
              <input matInput type="url" [value]="imageUrl()" (input)="setImageUrl($event)"
                     placeholder="https://example.com/image.jpg" />
              <mat-icon matSuffix>link</mat-icon>
            </mat-form-field>
            <p class="url-hint">Sans image, l'\xE9moji choisi sera affich\xE9.</p>
          </div>
        } @else {
          <div class="upload-zone">
            <button type="button" class="upload-btn" (click)="triggerUpload()" [disabled]="uploading()">
              @if (uploading()) {
                <mat-icon class="spin">sync</mat-icon>
                <span>Envoi en cours\u2026</span>
              } @else {
                <mat-icon>upload_file</mat-icon>
                <span>{{ uploadedImage() ? "Changer l'image" : 'Choisir une image' }}</span>
              }
            </button>
            @if (uploadedImage() && !uploading()) {
              <p class="upload-ok"><mat-icon>check_circle</mat-icon> Image charg\xE9e</p>
            }
            @if (uploadError()) {
              <p class="upload-err"><mat-icon>error</mat-icon> {{ uploadError() }}</p>
            }
          </div>
        }
      </div>
    </div>

    <!-- P\xE9riode -->
    <p class="pf-section">P\xE9riode de diffusion</p>
    <div class="row-2">
      <mat-form-field appearance="outline">
        <mat-label>Date de d\xE9but</mat-label>
        <input matInput type="date" formControlName="dateDebut" />
        @if (form.get('dateDebut')?.hasError('required')) {
          <mat-error>Date requise</mat-error>
        }
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Date de fin (optionnel)</mat-label>
        <input matInput type="date" formControlName="dateFin" />
      </mat-form-field>
    </div>

    <!-- Options -->
    <p class="pf-section">Options</p>
    <div class="toggles-row">
      <div class="toggle-item" [class.is-on]="form.get('active')?.value">
        <div class="toggle-info">
          <span class="toggle-icon"><mat-icon>visibility</mat-icon></span>
          <div>
            <span class="toggle-title">Afficher dans la boutique</span>
            <span class="toggle-sub">Visible par vos clients pendant la p\xE9riode choisie</span>
          </div>
        </div>
        <mat-slide-toggle formControlName="active" color="primary" aria-label="Afficher dans la boutique" />
      </div>

      <div class="toggle-item" [class.is-on]="form.get('epinglee')?.value">
        <div class="toggle-info">
          <span class="toggle-icon"><mat-icon>push_pin</mat-icon></span>
          <div>
            <span class="toggle-title">\xC9pingler</span>
            <span class="toggle-sub">Afficher en priorit\xE9, avant les autres annonces</span>
          </div>
        </div>
        <mat-slide-toggle formControlName="epinglee" color="primary" aria-label="\xC9pingler l'annonce" />
      </div>
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <button type="button" mat-stroked-button (click)="onCancel()" class="btn-cancel">
        Annuler
      </button>
      <button type="submit" mat-raised-button class="btn-save" [disabled]="form.invalid">
        <mat-icon>{{ data.mode === 'add' ? 'campaign' : 'save' }}</mat-icon>
        {{ data.mode === 'add' ? "Publier l'annonce" : 'Enregistrer' }}
      </button>
    </div>

  </form>
</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/announcements/annonce-form/annonce-form.component.scss */\n.form-dialog {\n  --type: var(--primary);\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 560px;\n  max-height: 92vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  background: #fff;\n  border-radius: 20px;\n}\n.dialog-header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px 18px 14px 20px;\n  background: rgba(255, 255, 255, 0.96);\n  border-bottom: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.dialog-header .header-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 13px;\n  background: color-mix(in srgb, var(--accent) 12%, white);\n  color: var(--accent);\n}\n.dialog-header .header-icon mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.dialog-header .header-text {\n  flex: 1;\n  min-width: 0;\n}\n.dialog-header .header-text h2 {\n  margin: 0 0 4px;\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.2;\n  color: #111827;\n}\n.dialog-header .type-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 9px 2px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--type) 12%, white);\n  color: color-mix(in srgb, var(--type) 75%, black);\n  font-size: 12px;\n  font-weight: 700;\n  transition: background 0.2s, color 0.2s;\n}\n.dialog-header .type-chip mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.dialog-header .close-btn {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f3f4f6;\n  color: #4b5563;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.dialog-header .close-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.dialog-header .close-btn:hover {\n  background: #e5e7eb;\n  color: #111827;\n}\n.dialog-header .close-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.pf-section {\n  margin: 8px 0 -4px;\n  font-size: 11.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.pf-section:first-child {\n  margin-top: 0;\n}\n.preview-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px 20px 18px;\n  background: #f8fafc;\n  border-bottom: 1px solid #f1f3f5;\n}\n.preview-section .pf-section {\n  margin: 0;\n}\n.preview-banner {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 14px 14px 14px 16px;\n  overflow: hidden;\n  border-radius: 16px;\n  background: color-mix(in srgb, var(--type) 7%, white);\n  border: 1px solid color-mix(in srgb, var(--type) 22%, white);\n  transition: background 0.2s, border-color 0.2s;\n}\n.preview-banner .preview-emoji {\n  flex-shrink: 0;\n  font-size: 30px;\n  line-height: 1;\n}\n.preview-banner .preview-text {\n  flex: 1;\n  min-width: 0;\n}\n.preview-banner .preview-text strong {\n  display: block;\n  margin: 0 0 3px;\n  overflow: hidden;\n  font-family: var(--font-display);\n  font-size: 14.5px;\n  font-weight: 800;\n  color: color-mix(in srgb, var(--type) 70%, black);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.preview-banner .preview-text p {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  font-size: 13px;\n  line-height: 1.5;\n  color: #4b5563;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.preview-banner .preview-badge {\n  flex-shrink: 0;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: var(--type);\n  color: #fff;\n  font-family: var(--font-display);\n  font-size: 10.5px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n.form-body {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 18px 20px 0;\n}\n.type-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n}\n.type-btn {\n  --type-color: var(--primary);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  padding: 12px 6px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n  color: #4b5563;\n  font: inherit;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.type-btn mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: var(--type-color);\n}\n.type-btn span {\n  font-family: var(--font-display);\n  font-size: 12px;\n  font-weight: 700;\n  text-align: center;\n}\n.type-btn:hover {\n  border-color: #d1d5db;\n}\n.type-btn:focus-visible {\n  outline: 2px solid var(--type-color);\n  outline-offset: 1px;\n}\n.type-btn.selected {\n  border-color: var(--type-color);\n  background: color-mix(in srgb, var(--type-color) 10%, white);\n  color: color-mix(in srgb, var(--type-color) 75%, black);\n}\n.emoji-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.emoji-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  border: 1.5px solid #eceef2;\n  border-radius: 11px;\n  background: #fff;\n  font-size: 20px;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    transform 0.15s;\n}\n.emoji-btn:hover {\n  border-color: #d1d5db;\n  transform: translateY(-1px);\n}\n.emoji-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.emoji-btn.selected {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 10%, white);\n}\n.hidden-input {\n  display: none;\n}\n.image-block {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 14px;\n  border: 1px solid #eceef2;\n  border-radius: 16px;\n  background: #f8fafc;\n}\n.image-mode-tabs {\n  display: flex;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 12px;\n  background: #eef0f3;\n}\n.image-mode-tabs .mode-tab {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 8px;\n  border: none;\n  border-radius: 9px;\n  background: transparent;\n  color: #4b5563;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    box-shadow 0.15s;\n}\n.image-mode-tabs .mode-tab mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.image-mode-tabs .mode-tab:hover:not(.active) {\n  color: #111827;\n}\n.image-mode-tabs .mode-tab:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n.image-mode-tabs .mode-tab.active {\n  background: #fff;\n  color: color-mix(in srgb, var(--accent) 85%, black);\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n.image-content {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n}\n.image-preview {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 80px;\n  height: 80px;\n  overflow: hidden;\n  border-radius: 14px;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n}\n.image-preview .url-thumb {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.image-preview .img-placeholder {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n  color: #d1d5db;\n}\n.url-input-wrap {\n  flex: 1;\n  min-width: 0;\n}\n.url-input-wrap .full-width {\n  width: 100%;\n}\n.url-input-wrap .url-hint {\n  margin: -8px 0 0;\n  padding: 0 4px;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.upload-zone {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.upload-btn {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 44px;\n  margin: 0;\n  padding: 0 14px;\n  border: 1.5px dashed #d1d5db;\n  border-radius: 12px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 700;\n  cursor: pointer;\n  transition:\n    border-color 0.15s,\n    background 0.15s,\n    color 0.15s;\n}\n.upload-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--accent);\n}\n.upload-btn:hover:not(:disabled) {\n  border-color: var(--accent);\n  background: color-mix(in srgb, var(--accent) 5%, white);\n  color: color-mix(in srgb, var(--accent) 85%, black);\n}\n.upload-btn:disabled {\n  opacity: 0.6;\n  cursor: progress;\n}\n.upload-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.upload-ok,\n.upload-err {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 2px 0 0;\n  font-size: 12.5px;\n  font-weight: 700;\n}\n.upload-ok mat-icon,\n.upload-err mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.upload-ok {\n  color: #059669;\n}\n.upload-err {\n  color: #dc2626;\n}\n.spin {\n  animation: spin 1s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.row-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n.toggles-row {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.toggle-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 14px;\n  border: 1px solid #eceef2;\n  border-radius: 14px;\n  background: #fff;\n  transition: border-color 0.15s, background 0.15s;\n}\n.toggle-item.is-on {\n  border-color: color-mix(in srgb, var(--accent) 25%, white);\n  background: color-mix(in srgb, var(--accent) 4%, white);\n}\n.toggle-item.is-on .toggle-icon {\n  background: var(--accent);\n  color: #fff;\n}\n.toggle-item .toggle-info {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.toggle-item .toggle-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: #f3f4f6;\n  color: #6b7280;\n  transition: background 0.15s, color 0.15s;\n}\n.toggle-item .toggle-icon mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.toggle-item .toggle-title {\n  display: block;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  color: #111827;\n}\n.toggle-item .toggle-sub {\n  display: block;\n  font-size: 12px;\n  line-height: 1.4;\n  color: #6b7280;\n}\n.form-actions {\n  position: sticky;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  gap: 10px;\n  margin: 6px -20px 0;\n  padding: 14px 20px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: rgba(255, 255, 255, 0.96);\n  border-top: 1px solid #f1f3f5;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.form-actions .btn-cancel {\n  flex: 1;\n  height: 48px;\n  border-radius: 12px !important;\n  border-color: #e5e7eb !important;\n  color: #374151 !important;\n  font-family: var(--font-display) !important;\n  font-weight: 700 !important;\n}\n.form-actions .btn-save {\n  flex: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 48px;\n  border: none !important;\n  border-radius: 12px !important;\n  background: var(--accent) !important;\n  color: #fff !important;\n  font-family: var(--font-display) !important;\n  font-weight: 700 !important;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 90%, transparent) !important;\n}\n.form-actions .btn-save:disabled {\n  opacity: 0.5;\n  box-shadow: none !important;\n}\n.form-actions .btn-save mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n@media (max-width: 480px) {\n  .form-dialog {\n    max-height: 92vh;\n    border-radius: 18px;\n  }\n  .dialog-header {\n    padding: 14px 14px 12px 16px;\n  }\n  .preview-section {\n    padding: 14px 16px 16px;\n  }\n  .form-body {\n    padding: 16px 16px 0;\n  }\n  .form-actions {\n    margin: 6px -16px 0;\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .type-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .row-2 {\n    grid-template-columns: 1fr;\n  }\n  .image-preview {\n    width: 64px;\n    height: 64px;\n  }\n  .preview-badge {\n    display: none;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .emoji-btn,\n  .type-btn {\n    transition: none;\n  }\n}\n/*# sourceMappingURL=annonce-form.component.css.map */\n'] }]
  }], () => [{ type: FormBuilder }, { type: MatDialogRef }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_DIALOG_DATA]
  }] }], { fileInputRef: [{
    type: ViewChild,
    args: ["fileInputRef"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnonceFormComponent, { className: "AnnonceFormComponent", filePath: "src/app/features/announcements/annonce-form/annonce-form.component.ts", lineNumber: 37 });
})();

// src/app/features/announcements/annonce-list/annonce-list.component.ts
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.id;
function AnnonceListComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" \xB7 ", ctx_r0.epinglees().length, " \xE9pingl\xE9e", ctx_r0.epinglees().length > 1 ? "s" : "", " ");
  }
}
function AnnonceListComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function AnnonceListComponent_For_18_Template_button_click_0_listener() {
      const tab_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setFilter(tab_r3.key));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 12);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r0.activeFilter() === tab_r3.key);
    \u0275\u0275attribute("aria-selected", ctx_r0.activeFilter() === tab_r3.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(tab_r3.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tab_r3.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.tabCounts()[tab_r3.key] ?? 0);
  }
}
function AnnonceListComponent_Conditional_20_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275element(1, "div", 14);
    \u0275\u0275elementStart(2, "div", 15);
    \u0275\u0275element(3, "div", 16)(4, "div", 17)(5, "div", 18);
    \u0275\u0275elementEnd()();
  }
}
function AnnonceListComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AnnonceListComponent_Conditional_20_For_1_Template, 6, 0, "div", 13, \u0275\u0275repeaterTrackByIndex);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.skeletonRows);
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 23);
  }
  if (rf & 2) {
    const ann_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", ann_r7.image);
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ann_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ann_r7.emoji);
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25)(1, "mat-icon");
    \u0275\u0275text(2, "push_pin");
    \u0275\u0275elementEnd()();
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1, "Expir\xE9e");
    \u0275\u0275elementEnd();
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1, "Masqu\xE9e");
    \u0275\u0275elementEnd();
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275element(1, "span", 6);
    \u0275\u0275text(2, "En ligne");
    \u0275\u0275elementEnd();
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 38);
    \u0275\u0275text(1, "arrow_forward");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const ann_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(ann_r7.dateFin), " ");
  }
}
function AnnonceListComponent_Conditional_21_For_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 sans date de fin ");
  }
}
function AnnonceListComponent_Conditional_21_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 21)(1, "div", 22);
    \u0275\u0275conditionalCreate(2, AnnonceListComponent_Conditional_21_For_1_Conditional_2_Template, 1, 1, "img", 23)(3, AnnonceListComponent_Conditional_21_For_1_Conditional_3_Template, 2, 1, "span", 24);
    \u0275\u0275conditionalCreate(4, AnnonceListComponent_Conditional_21_For_1_Conditional_4_Template, 3, 0, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 15)(6, "div", 26)(7, "span", 27)(8, "mat-icon");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, AnnonceListComponent_Conditional_21_For_1_Conditional_11_Template, 2, 0, "span", 28)(12, AnnonceListComponent_Conditional_21_For_1_Conditional_12_Template, 2, 0, "span", 29)(13, AnnonceListComponent_Conditional_21_For_1_Conditional_13_Template, 3, 0, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "h3", 31);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "p", 32);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 33)(19, "mat-icon");
    \u0275\u0275text(20, "calendar_today");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275conditionalCreate(22, AnnonceListComponent_Conditional_21_For_1_Conditional_22_Template, 3, 1)(23, AnnonceListComponent_Conditional_21_For_1_Conditional_23_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 34)(25, "button", 35);
    \u0275\u0275listener("click", function AnnonceListComponent_Conditional_21_For_1_Template_button_click_25_listener($event) {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.openEditDialog(ann_r7, $event));
    });
    \u0275\u0275elementStart(26, "mat-icon");
    \u0275\u0275text(27, "edit");
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Modifier ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 36);
    \u0275\u0275listener("click", function AnnonceListComponent_Conditional_21_For_1_Template_button_click_29_listener($event) {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleEpinglee(ann_r7, $event));
    });
    \u0275\u0275elementStart(30, "mat-icon");
    \u0275\u0275text(31, "push_pin");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "button", 36);
    \u0275\u0275listener("click", function AnnonceListComponent_Conditional_21_For_1_Template_button_click_32_listener($event) {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleActive(ann_r7, $event));
    });
    \u0275\u0275elementStart(33, "mat-icon");
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "button", 37);
    \u0275\u0275listener("click", function AnnonceListComponent_Conditional_21_For_1_Template_button_click_35_listener($event) {
      const ann_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.deleteAnnonce(ann_r7, $event));
    });
    \u0275\u0275elementStart(36, "mat-icon");
    \u0275\u0275text(37, "delete_outline");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ann_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%type", ctx_r0.typeConfig[ann_r7.type].color);
    \u0275\u0275classProp("is-off", !ann_r7.active || ctx_r0.isExpired(ann_r7));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ann_r7.image ? 2 : 3);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ann_r7.epinglee ? 4 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.typeConfig[ann_r7.type].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.typeConfig[ann_r7.type].label);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isExpired(ann_r7) ? 11 : !ann_r7.active ? 12 : 13);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ann_r7.titre);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r7.message);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatDate(ann_r7.dateDebut), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ann_r7.dateFin ? 22 : 23);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("is-on", ann_r7.epinglee);
    \u0275\u0275property("matTooltip", ann_r7.epinglee ? "D\xE9s\xE9pingler" : "\xC9pingler");
    \u0275\u0275attribute("aria-label", ann_r7.epinglee ? "D\xE9s\xE9pingler" : "\xC9pingler")("aria-pressed", ann_r7.epinglee);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-on", ann_r7.active);
    \u0275\u0275property("matTooltip", ann_r7.active ? "Masquer de la boutique" : "Afficher dans la boutique");
    \u0275\u0275attribute("aria-label", ann_r7.active ? "Masquer de la boutique" : "Afficher dans la boutique")("aria-pressed", ann_r7.active);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ann_r7.active ? "visibility" : "visibility_off");
  }
}
function AnnonceListComponent_Conditional_21_ForEmpty_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1, "Aucune annonce dans cet onglet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Choisissez un autre filtre pour voir vos annonces.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 40);
    \u0275\u0275listener("click", function AnnonceListComponent_Conditional_21_ForEmpty_2_Conditional_4_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.setFilter("toutes"));
    });
    \u0275\u0275text(5, "Voir toutes les annonces");
    \u0275\u0275elementEnd();
  }
}
function AnnonceListComponent_Conditional_21_ForEmpty_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "h3");
    \u0275\u0275text(1, "Aucune annonce pour le moment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Publiez une promotion, une info ou un \xE9v\xE9nement : elle s'affichera en haut de votre boutique.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 41);
    \u0275\u0275listener("click", function AnnonceListComponent_Conditional_21_ForEmpty_2_Conditional_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openAddDialog());
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Cr\xE9er une annonce ");
    \u0275\u0275elementEnd();
  }
}
function AnnonceListComponent_Conditional_21_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "span", 39)(2, "mat-icon");
    \u0275\u0275text(3, "campaign");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(4, AnnonceListComponent_Conditional_21_ForEmpty_2_Conditional_4_Template, 6, 0)(5, AnnonceListComponent_Conditional_21_ForEmpty_2_Conditional_5_Template, 8, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r0.annonces().length > 0 ? 4 : 5);
  }
}
function AnnonceListComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AnnonceListComponent_Conditional_21_For_1_Template, 38, 24, "article", 19, _forTrack1, false, AnnonceListComponent_Conditional_21_ForEmpty_2_Template, 6, 1, "div", 20);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.filteredAnnonces());
  }
}
var AnnonceListComponent = class _AnnonceListComponent {
  constructor() {
    this.annonceService = inject(AnnonceService);
    this.authService = inject(AuthService);
    this.dialog = inject(MatDialog);
    this.snackBar = inject(MatSnackBar);
    this.seo = inject(SeoService);
    this.coverColor = computed(
      () => this.authService.company()?.coverColor ?? "",
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.typeConfig = ANNONCE_TYPE_CONFIG;
    this.annonces = this.annonceService.annonces;
    this.countActives = this.annonceService.countActives;
    this.epinglees = this.annonceService.epinglees;
    this.loading = this.annonceService.loading;
    this.skeletonRows = Array(4).fill(0);
    this.activeFilter = signal(
      "toutes",
      ...ngDevMode ? [{ debugName: "activeFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredAnnonces = computed(
      () => {
        const f = this.activeFilter();
        const all = this.annonces();
        switch (f) {
          case "toutes":
            return all;
          case "actives":
            return all.filter((a) => a.active && !this.annonceService.isExpired(a));
          case "epinglees":
            return all.filter((a) => a.epinglee);
          default:
            return all.filter((a) => a.type === f);
        }
      },
      ...ngDevMode ? [{ debugName: "filteredAnnonces" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tabs = [
      { key: "toutes", label: "Toutes", icon: "list" },
      { key: "actives", label: "Actives", icon: "visibility" },
      { key: "epinglees", label: "\xC9pingl\xE9es", icon: "push_pin" },
      { key: "promo", label: "Promo", icon: "local_offer" },
      { key: "info", label: "Info", icon: "info" },
      { key: "alerte", label: "Alerte", icon: "warning" },
      { key: "evenement", label: "\xC9v\xE9nements", icon: "event" }
    ];
    this.tabCounts = computed(
      () => {
        const all = this.annonces();
        const counts = {
          toutes: all.length,
          actives: all.filter((a) => a.active && !this.annonceService.isExpired(a)).length,
          epinglees: all.filter((a) => a.epinglee).length
        };
        for (const a of all)
          counts[a.type] = (counts[a.type] ?? 0) + 1;
        return counts;
      },
      ...ngDevMode ? [{ debugName: "tabCounts" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.seo.setRobots("noindex,nofollow");
  }
  ngOnDestroy() {
    this.seo.setRobots("index,follow");
  }
  setFilter(f) {
    this.activeFilter.set(f);
  }
  isExpired(a) {
    return this.annonceService.isExpired(a);
  }
  formatDate(d) {
    return this.annonceService.formatDate(d);
  }
  openAddDialog() {
    this.dialog.open(AnnonceFormComponent, {
      width: "560px",
      maxWidth: "95vw",
      data: { mode: "add" }
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.annonceService.add(result).subscribe({
          next: () => this.snack("\u{1F4E2} Annonce publi\xE9e !"),
          error: () => this.snack("\u274C \xC9chec de la publication")
        });
      }
    });
  }
  openEditDialog(annonce, e) {
    e.stopPropagation();
    this.dialog.open(AnnonceFormComponent, {
      width: "560px",
      maxWidth: "95vw",
      data: { mode: "edit", annonce }
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.annonceService.update(annonce.id, result).subscribe({
          next: () => this.snack("\u2705 Annonce modifi\xE9e !"),
          error: () => this.snack("\u274C \xC9chec de la modification")
        });
      }
    });
  }
  toggleActive(annonce, e) {
    e.stopPropagation();
    this.annonceService.toggleActive(annonce.id).subscribe({
      next: () => this.snack(annonce.active ? "\u{1F515} Annonce d\xE9sactiv\xE9e" : "\u2705 Annonce activ\xE9e"),
      error: () => this.snack("\u274C \xC9chec de la mise \xE0 jour")
    });
  }
  toggleEpinglee(annonce, e) {
    e.stopPropagation();
    this.annonceService.toggleEpinglee(annonce.id).subscribe({
      next: () => this.snack(annonce.epinglee ? "\u{1F4CC} D\xE9s\xE9pingl\xE9e" : "\u{1F4CC} \xC9pingl\xE9e !"),
      error: () => this.snack("\u274C \xC9chec de la mise \xE0 jour")
    });
  }
  deleteAnnonce(annonce, e) {
    e.stopPropagation();
    this.dialog.open(ConfirmDialogComponent, {
      data: { title: "Supprimer l'annonce", message: `Supprimer "${annonce.titre}" ? Cette action est irr\xE9versible.`, confirmLabel: "Supprimer", icon: "delete", color: "#dc2626" },
      width: "380px",
      autoFocus: false
    }).afterClosed().subscribe((ok) => {
      if (!ok)
        return;
      this.annonceService.delete(annonce.id).subscribe({
        next: () => this.snack("\u{1F5D1}\uFE0F Annonce supprim\xE9e"),
        error: () => this.snack("\u274C \xC9chec de la suppression")
      });
    });
  }
  snack(msg) {
    this.snackBar.open(msg, "OK", { duration: 3e3, horizontalPosition: "center", verticalPosition: "bottom" });
  }
  static {
    this.\u0275fac = function AnnonceListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnnonceListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnonceListComponent, selectors: [["app-annonce-list"]], decls: 22, vars: 7, consts: [[1, "al"], [1, "al-head"], [1, "al-head-text"], [1, "al-title"], [1, "al-sub"], [1, "al-sub-live"], [1, "al-live-dot"], ["type", "button", "matRipple", "", 1, "al-add", 3, "click"], ["role", "tablist", "aria-label", "Filtrer les annonces", 1, "al-tabs"], ["type", "button", "role", "tab", 1, "al-tab", 3, "active"], [1, "al-list"], ["type", "button", "role", "tab", 1, "al-tab", 3, "click"], [1, "al-tab-count"], ["aria-hidden", "true", 1, "al-card", "al-card--skel"], [1, "al-thumb", "skel"], [1, "al-body"], [1, "skel", "skel-line", 2, "width", "30%"], [1, "skel", "skel-line", 2, "width", "70%", "height", "14px"], [1, "skel", "skel-line", 2, "width", "90%"], [1, "al-card", 3, "is-off", "--%NS%type"], [1, "al-empty"], [1, "al-card"], [1, "al-thumb"], ["alt", "", "loading", "lazy", 3, "src"], [1, "al-emoji"], ["title", "\xC9pingl\xE9e", 1, "al-pin"], [1, "al-meta"], [1, "al-type"], [1, "al-status", "al-status--expired"], [1, "al-status", "al-status--off"], [1, "al-status", "al-status--live"], [1, "al-name"], [1, "al-msg"], [1, "al-dates"], [1, "al-actions"], ["type", "button", 1, "al-btn", "al-btn--edit", 3, "click"], ["type", "button", 1, "al-icon", 3, "click", "matTooltip"], ["type", "button", "matTooltip", "Supprimer", "aria-label", "Supprimer l'annonce", 1, "al-icon", "al-icon--danger", 3, "click"], [1, "al-dates-arrow"], [1, "al-empty-icon"], ["type", "button", 1, "al-btn", "al-btn--ghost", 3, "click"], ["type", "button", 1, "al-add", 3, "click"]], template: function AnnonceListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
        \u0275\u0275text(4, "Mes annonces");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementStart(7, "span", 5);
        \u0275\u0275element(8, "span", 6);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(10, AnnonceListComponent_Conditional_10_Template, 1, 2);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "button", 7);
        \u0275\u0275listener("click", function AnnonceListComponent_Template_button_click_11_listener() {
          return ctx.openAddDialog();
        });
        \u0275\u0275elementStart(12, "mat-icon");
        \u0275\u0275text(13, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span");
        \u0275\u0275text(15, "Nouvelle annonce");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "div", 8);
        \u0275\u0275repeaterCreate(17, AnnonceListComponent_For_18_Template, 6, 6, "button", 9, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 10);
        \u0275\u0275conditionalCreate(20, AnnonceListComponent_Conditional_20_Template, 2, 0)(21, AnnonceListComponent_Conditional_21_Template, 3, 1);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275styleProp("--%NS%accent", ctx.coverColor() || null);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate2(" ", ctx.annonces().length, " annonce", ctx.annonces().length > 1 ? "s" : "", " \xB7 ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("", ctx.countActives(), " en ligne");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.epinglees().length > 0 ? 10 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275repeater(ctx.tabs);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() ? 20 : 21);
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
    ], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n.al[_ngcontent-%COMP%] {\n  --%NS%accent: var(--%NS%cover-color, var(--%NS%primary));\n  width: 100%;\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 4px 4px 24px;\n  box-sizing: border-box;\n}\n.al-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 0 0 18px;\n}\n.al-head-text[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.al-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n  color: #111827;\n}\n.al-sub[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.al-sub-live[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: #059669;\n  font-weight: 600;\n}\n.al-live-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.18);\n}\n.al-add[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  margin: 0;\n  padding: 0 18px 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--%NS%accent);\n  color: #fff;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--%NS%accent) 90%, transparent);\n  transition: filter 0.15s, transform 0.1s;\n}\n.al-add[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.al-add[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n.al-add[_ngcontent-%COMP%]:active {\n  transform: scale(0.98);\n}\n.al-add[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.al-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin: 0 -4px 16px;\n  padding: 2px 4px 4px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.al-tabs[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.al-tab[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 8px 0 10px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.al-tab[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n}\n.al-tab[_ngcontent-%COMP%]:hover {\n  border-color: #d1d5db;\n}\n.al-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.al-tab.active[_ngcontent-%COMP%] {\n  border-color: #111827;\n  background: #111827;\n  color: #fff;\n}\n.al-tab.active[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.al-tab.active[_ngcontent-%COMP%]   .al-tab-count[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.al-tab-count[_ngcontent-%COMP%] {\n  min-width: 20px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  color: #4b5563;\n  font-size: 11.5px;\n  font-weight: 700;\n  text-align: center;\n}\n.al-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.al-card[_ngcontent-%COMP%] {\n  --%NS%type: #6b7280;\n  position: relative;\n  display: grid;\n  grid-template-columns: 76px minmax(0, 1fr);\n  grid-template-areas: "thumb body" "actions actions";\n  gap: 12px 14px;\n  padding: 14px;\n  overflow: hidden;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition: box-shadow 0.2s, border-color 0.2s;\n}\n.al-card[_ngcontent-%COMP%]:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 16px 32px -24px rgba(15, 23, 42, 0.4);\n}\n.al-card.is-off[_ngcontent-%COMP%] {\n  background: #fcfcfd;\n}\n.al-card.is-off[_ngcontent-%COMP%]   .al-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], \n.al-card.is-off[_ngcontent-%COMP%]   .al-emoji[_ngcontent-%COMP%] {\n  filter: grayscale(0.8);\n  opacity: 0.65;\n}\n.al-card.is-off[_ngcontent-%COMP%]   .al-name[_ngcontent-%COMP%] {\n  color: #6b7280;\n}\n.al-thumb[_ngcontent-%COMP%] {\n  grid-area: thumb;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 76px;\n  height: 76px;\n  overflow: hidden;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--%NS%type) 10%, white);\n}\n.al-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.al-emoji[_ngcontent-%COMP%] {\n  font-size: 36px;\n  line-height: 1;\n}\n.al-pin[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 4px;\n  right: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: #fff;\n  color: var(--%NS%accent);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);\n}\n.al-pin[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.al-body[_ngcontent-%COMP%] {\n  grid-area: body;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.al-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n.al-type[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px 2px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--%NS%type) 12%, white);\n  color: color-mix(in srgb, var(--%NS%type) 75%, black);\n  font-size: 11.5px;\n  font-weight: 700;\n}\n.al-type[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.al-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 11.5px;\n  font-weight: 700;\n}\n.al-status--live[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n}\n.al-status--off[_ngcontent-%COMP%] {\n  background: #f3f4f6;\n  color: #6b7280;\n}\n.al-status--expired[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n.al-name[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  overflow: hidden;\n  font-family: var(--%NS%font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #111827;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.al-msg[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: #4b5563;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.al-dates[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.al-dates[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.al-actions[_ngcontent-%COMP%] {\n  grid-area: actions;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding-top: 12px;\n  border-top: 1px solid #f3f4f6;\n}\n.al-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 36px;\n  margin: 0;\n  padding: 0 14px;\n  border-radius: 10px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s, border-color 0.15s;\n}\n.al-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.al-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.al-btn--edit[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n  color: color-mix(in srgb, var(--%NS%accent) 85%, black);\n}\n.al-btn--%NS%edit[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%accent) 16%, white);\n}\n.al-btn--ghost[_ngcontent-%COMP%] {\n  height: 40px;\n  border: 1px solid #e5e7eb;\n  background: #fff;\n  color: #111827;\n}\n.al-btn--%NS%ghost[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n}\n.al-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #eceef2;\n  border-radius: 10px;\n  background: #fff;\n  color: #9ca3af;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.al-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.al-icon[_ngcontent-%COMP%]:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.al-icon[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%accent);\n  outline-offset: 2px;\n}\n.al-icon.is-on[_ngcontent-%COMP%] {\n  border-color: color-mix(in srgb, var(--%NS%accent) 30%, white);\n  background: color-mix(in srgb, var(--%NS%accent) 8%, white);\n  color: var(--%NS%accent);\n}\n.al-icon--%NS%danger[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #dc2626;\n}\n.al-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n  text-align: center;\n}\n.al-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  font-weight: 800;\n  color: #111827;\n}\n.al-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 18px;\n  max-width: 400px;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #6b7280;\n}\n.al-empty-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 60px;\n  height: 60px;\n  margin: 0 0 14px;\n  border-radius: 18px;\n  background: color-mix(in srgb, var(--%NS%accent) 10%, white);\n  color: var(--%NS%accent);\n}\n.al-empty-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n}\n.al-card--skel[_ngcontent-%COMP%] {\n  pointer-events: none;\n  grid-template-areas: "thumb body";\n}\n.al-card--%NS%skel[_ngcontent-%COMP%]::before {\n  display: none;\n}\n.skel[_ngcontent-%COMP%] {\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #f1f3f5 25%,\n      #e7eaee 37%,\n      #f1f3f5 63%);\n  background-size: 400% 100%;\n  animation: _ngcontent-%COMP%_al-shimmer 1.3s ease infinite;\n}\n.skel-line[_ngcontent-%COMP%] {\n  height: 12px;\n  margin: 4px 0;\n}\n@keyframes _ngcontent-%COMP%_al-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n@media (max-width: 420px) {\n  .al-head[_ngcontent-%COMP%]    > .al-add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .al-head[_ngcontent-%COMP%]    > .al-add[_ngcontent-%COMP%] {\n    width: 44px;\n    padding: 0;\n    justify-content: center;\n  }\n  .al-card[_ngcontent-%COMP%] {\n    grid-template-columns: 60px minmax(0, 1fr);\n    padding: 12px;\n  }\n  .al-thumb[_ngcontent-%COMP%] {\n    width: 60px;\n    height: 60px;\n  }\n  .al-emoji[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n@media (min-width: 769px) {\n  .al[_ngcontent-%COMP%] {\n    padding: 24px 24px 40px;\n  }\n  .al-title[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n  .al-card[_ngcontent-%COMP%] {\n    grid-template-columns: 88px minmax(0, 1fr) auto;\n    grid-template-areas: "thumb body actions";\n    align-items: center;\n    padding: 16px 16px 16px 20px;\n  }\n  .al-thumb[_ngcontent-%COMP%] {\n    width: 88px;\n    height: 88px;\n  }\n  .al-actions[_ngcontent-%COMP%] {\n    align-self: center;\n    padding: 0;\n    border: none;\n  }\n  .al-btn--edit[_ngcontent-%COMP%] {\n    flex: none;\n  }\n}\n@media (min-width: 1200px) {\n  .al-list[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .al-card[_ngcontent-%COMP%] {\n    grid-template-columns: 76px minmax(0, 1fr);\n    grid-template-areas: "thumb body" "actions actions";\n    align-items: start;\n  }\n  .al-thumb[_ngcontent-%COMP%] {\n    width: 76px;\n    height: 76px;\n  }\n  .al-actions[_ngcontent-%COMP%] {\n    padding-top: 12px;\n    border-top: 1px solid #f3f4f6;\n  }\n  .al-btn--edit[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=annonce-list.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnnonceListComponent, [{
    type: Component,
    args: [{ selector: "app-annonce-list", standalone: true, imports: [
      MatDialogModule,
      MatIconModule,
      MatButtonModule,
      MatRippleModule,
      MatSnackBarModule,
      MatTooltipModule
    ], changeDetection: ChangeDetectionStrategy.Eager, template: `<div class="al" [style.--accent]="coverColor() || null">

  <!-- \u2500\u2500 En-t\xEAte \u2500\u2500 -->
  <header class="al-head">
    <div class="al-head-text">
      <h1 class="al-title">Mes annonces</h1>
      <p class="al-sub">
        {{ annonces().length }} annonce{{ annonces().length > 1 ? 's' : '' }}
        \xB7 <span class="al-sub-live"><span class="al-live-dot"></span>{{ countActives() }} en ligne</span>
        @if (epinglees().length > 0) {
          \xB7 {{ epinglees().length }} \xE9pingl\xE9e{{ epinglees().length > 1 ? 's' : '' }}
        }
      </p>
    </div>
    <button type="button" class="al-add" (click)="openAddDialog()" matRipple>
      <mat-icon>add</mat-icon>
      <span>Nouvelle annonce</span>
    </button>
  </header>

  <!-- \u2500\u2500 Onglets \u2500\u2500 -->
  <div class="al-tabs" role="tablist" aria-label="Filtrer les annonces">
    @for (tab of tabs; track tab.key) {
      <button type="button" class="al-tab" role="tab"
              [class.active]="activeFilter() === tab.key" [attr.aria-selected]="activeFilter() === tab.key"
              (click)="setFilter(tab.key)">
        <mat-icon>{{ tab.icon }}</mat-icon>
        {{ tab.label }}
        <span class="al-tab-count">{{ tabCounts()[tab.key] ?? 0 }}</span>
      </button>
    }
  </div>

  <!-- \u2500\u2500 Liste \u2500\u2500 -->
  <div class="al-list">
    @if (loading()) {
      @for (row of skeletonRows; track $index) {
        <div class="al-card al-card--skel" aria-hidden="true">
          <div class="al-thumb skel"></div>
          <div class="al-body">
            <div class="skel skel-line" style="width: 30%"></div>
            <div class="skel skel-line" style="width: 70%; height: 14px"></div>
            <div class="skel skel-line" style="width: 90%"></div>
          </div>
        </div>
      }
    } @else {
      @for (ann of filteredAnnonces(); track ann.id) {
        <article class="al-card"
                 [class.is-off]="!ann.active || isExpired(ann)"
                 [style.--type]="typeConfig[ann.type].color">

          <div class="al-thumb">
            @if (ann.image) {
              <img [src]="ann.image" alt="" loading="lazy" />
            } @else {
              <span class="al-emoji">{{ ann.emoji }}</span>
            }
            @if (ann.epinglee) {
              <span class="al-pin" title="\xC9pingl\xE9e"><mat-icon>push_pin</mat-icon></span>
            }
          </div>

          <div class="al-body">
            <div class="al-meta">
              <span class="al-type"><mat-icon>{{ typeConfig[ann.type].icon }}</mat-icon>{{ typeConfig[ann.type].label }}</span>
              @if (isExpired(ann)) {
                <span class="al-status al-status--expired">Expir\xE9e</span>
              } @else if (!ann.active) {
                <span class="al-status al-status--off">Masqu\xE9e</span>
              } @else {
                <span class="al-status al-status--live"><span class="al-live-dot"></span>En ligne</span>
              }
            </div>

            <h3 class="al-name">{{ ann.titre }}</h3>
            <p class="al-msg">{{ ann.message }}</p>

            <p class="al-dates">
              <mat-icon>calendar_today</mat-icon>
              {{ formatDate(ann.dateDebut) }}
              @if (ann.dateFin) {
                <mat-icon class="al-dates-arrow">arrow_forward</mat-icon> {{ formatDate(ann.dateFin) }}
              } @else {
                \xB7 sans date de fin
              }
            </p>
          </div>

          <div class="al-actions">
            <button type="button" class="al-btn al-btn--edit" (click)="openEditDialog(ann, $event)">
              <mat-icon>edit</mat-icon> Modifier
            </button>
            <button type="button" class="al-icon" [class.is-on]="ann.epinglee"
                    (click)="toggleEpinglee(ann, $event)"
                    [matTooltip]="ann.epinglee ? 'D\xE9s\xE9pingler' : '\xC9pingler'"
                    [attr.aria-label]="ann.epinglee ? 'D\xE9s\xE9pingler' : '\xC9pingler'"
                    [attr.aria-pressed]="ann.epinglee">
              <mat-icon>push_pin</mat-icon>
            </button>
            <button type="button" class="al-icon" [class.is-on]="ann.active"
                    (click)="toggleActive(ann, $event)"
                    [matTooltip]="ann.active ? 'Masquer de la boutique' : 'Afficher dans la boutique'"
                    [attr.aria-label]="ann.active ? 'Masquer de la boutique' : 'Afficher dans la boutique'"
                    [attr.aria-pressed]="ann.active">
              <mat-icon>{{ ann.active ? 'visibility' : 'visibility_off' }}</mat-icon>
            </button>
            <button type="button" class="al-icon al-icon--danger" (click)="deleteAnnonce(ann, $event)"
                    matTooltip="Supprimer" aria-label="Supprimer l'annonce">
              <mat-icon>delete_outline</mat-icon>
            </button>
          </div>
        </article>
      } @empty {
        <div class="al-empty">
          <span class="al-empty-icon"><mat-icon>campaign</mat-icon></span>
          @if (annonces().length > 0) {
            <h3>Aucune annonce dans cet onglet</h3>
            <p>Choisissez un autre filtre pour voir vos annonces.</p>
            <button type="button" class="al-btn al-btn--ghost" (click)="setFilter('toutes')">Voir toutes les annonces</button>
          } @else {
            <h3>Aucune annonce pour le moment</h3>
            <p>Publiez une promotion, une info ou un \xE9v\xE9nement : elle s'affichera en haut de votre boutique.</p>
            <button type="button" class="al-add" (click)="openAddDialog()">
              <mat-icon>add</mat-icon> Cr\xE9er une annonce
            </button>
          }
        </div>
      }
    }
  </div>

</div>
`, styles: ['@charset "UTF-8";\n\n/* src/app/features/announcements/annonce-list/annonce-list.component.scss */\n:host {\n  display: block;\n  width: 100%;\n}\n.al {\n  --accent: var(--cover-color, var(--primary));\n  width: 100%;\n  max-width: 1100px;\n  margin: 0 auto;\n  padding: 4px 4px 24px;\n  box-sizing: border-box;\n}\n.al-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  margin: 0 0 18px;\n}\n.al-head-text {\n  min-width: 0;\n}\n.al-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 22px;\n  font-weight: 800;\n  line-height: 1.2;\n  letter-spacing: -0.3px;\n  color: #111827;\n}\n.al-sub {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n}\n.al-sub-live {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: #059669;\n  font-weight: 600;\n}\n.al-live-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #10b981;\n  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.18);\n}\n.al-add {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 44px;\n  margin: 0;\n  padding: 0 18px 0 14px;\n  border: none;\n  border-radius: 12px;\n  background: var(--accent);\n  color: #fff;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent) 90%, transparent);\n  transition: filter 0.15s, transform 0.1s;\n}\n.al-add mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.al-add:hover {\n  filter: brightness(0.95);\n}\n.al-add:active {\n  transform: scale(0.98);\n}\n.al-add:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.al-tabs {\n  display: flex;\n  gap: 8px;\n  margin: 0 -4px 16px;\n  padding: 2px 4px 4px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.al-tabs::-webkit-scrollbar {\n  display: none;\n}\n.al-tab {\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  margin: 0;\n  padding: 0 8px 0 10px;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  background: #fff;\n  color: #374151;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    border-color 0.15s,\n    color 0.15s;\n}\n.al-tab mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: #9ca3af;\n}\n.al-tab:hover {\n  border-color: #d1d5db;\n}\n.al-tab:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.al-tab.active {\n  border-color: #111827;\n  background: #111827;\n  color: #fff;\n}\n.al-tab.active mat-icon {\n  color: #fff;\n}\n.al-tab.active .al-tab-count {\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.al-tab-count {\n  min-width: 20px;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: #f3f4f6;\n  color: #4b5563;\n  font-size: 11.5px;\n  font-weight: 700;\n  text-align: center;\n}\n.al-list {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.al-card {\n  --type: #6b7280;\n  position: relative;\n  display: grid;\n  grid-template-columns: 76px minmax(0, 1fr);\n  grid-template-areas: "thumb body" "actions actions";\n  gap: 12px 14px;\n  padding: 14px;\n  overflow: hidden;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #eceef2;\n  transition: box-shadow 0.2s, border-color 0.2s;\n}\n.al-card:hover {\n  border-color: #dfe3e8;\n  box-shadow: 0 16px 32px -24px rgba(15, 23, 42, 0.4);\n}\n.al-card.is-off {\n  background: #fcfcfd;\n}\n.al-card.is-off .al-thumb img,\n.al-card.is-off .al-emoji {\n  filter: grayscale(0.8);\n  opacity: 0.65;\n}\n.al-card.is-off .al-name {\n  color: #6b7280;\n}\n.al-thumb {\n  grid-area: thumb;\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 76px;\n  height: 76px;\n  overflow: hidden;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--type) 10%, white);\n}\n.al-thumb img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.al-emoji {\n  font-size: 36px;\n  line-height: 1;\n}\n.al-pin {\n  position: absolute;\n  top: 4px;\n  right: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: #fff;\n  color: var(--accent);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);\n}\n.al-pin mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.al-body {\n  grid-area: body;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.al-meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n.al-type {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px 2px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--type) 12%, white);\n  color: color-mix(in srgb, var(--type) 75%, black);\n  font-size: 11.5px;\n  font-weight: 700;\n}\n.al-type mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.al-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 11.5px;\n  font-weight: 700;\n}\n.al-status--live {\n  background: #ecfdf5;\n  color: #047857;\n}\n.al-status--off {\n  background: #f3f4f6;\n  color: #6b7280;\n}\n.al-status--expired {\n  background: #fef2f2;\n  color: #b91c1c;\n}\n.al-name {\n  margin: 2px 0 0;\n  overflow: hidden;\n  font-family: var(--font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  line-height: 1.3;\n  color: #111827;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.al-msg {\n  display: -webkit-box;\n  margin: 0;\n  overflow: hidden;\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: #4b5563;\n  -webkit-line-clamp: 2;\n  line-clamp: 2;\n  -webkit-box-orient: vertical;\n}\n.al-dates {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  margin: 2px 0 0;\n  font-size: 12px;\n  color: #9ca3af;\n}\n.al-dates mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.al-actions {\n  grid-area: actions;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding-top: 12px;\n  border-top: 1px solid #f3f4f6;\n}\n.al-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 36px;\n  margin: 0;\n  padding: 0 14px;\n  border-radius: 10px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s, border-color 0.15s;\n}\n.al-btn mat-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n.al-btn:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.al-btn--edit {\n  flex: 1;\n  border: none;\n  background: color-mix(in srgb, var(--accent) 10%, white);\n  color: color-mix(in srgb, var(--accent) 85%, black);\n}\n.al-btn--edit:hover {\n  background: color-mix(in srgb, var(--accent) 16%, white);\n}\n.al-btn--ghost {\n  height: 40px;\n  border: 1px solid #e5e7eb;\n  background: #fff;\n  color: #111827;\n}\n.al-btn--ghost:hover {\n  background: #f9fafb;\n}\n.al-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #eceef2;\n  border-radius: 10px;\n  background: #fff;\n  color: #9ca3af;\n  cursor: pointer;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.al-icon mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.al-icon:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.al-icon:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n.al-icon.is-on {\n  border-color: color-mix(in srgb, var(--accent) 30%, white);\n  background: color-mix(in srgb, var(--accent) 8%, white);\n  color: var(--accent);\n}\n.al-icon--danger:hover {\n  background: #fef2f2;\n  border-color: #fecaca;\n  color: #dc2626;\n}\n.al-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 48px 20px;\n  border: 1px dashed #d1d5db;\n  border-radius: 20px;\n  background: #fff;\n  text-align: center;\n}\n.al-empty h3 {\n  margin: 0 0 6px;\n  font-family: var(--font-display);\n  font-size: 17px;\n  font-weight: 800;\n  color: #111827;\n}\n.al-empty p {\n  margin: 0 0 18px;\n  max-width: 400px;\n  font-size: 14px;\n  line-height: 1.5;\n  color: #6b7280;\n}\n.al-empty-icon {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 60px;\n  height: 60px;\n  margin: 0 0 14px;\n  border-radius: 18px;\n  background: color-mix(in srgb, var(--accent) 10%, white);\n  color: var(--accent);\n}\n.al-empty-icon mat-icon {\n  font-size: 30px;\n  width: 30px;\n  height: 30px;\n}\n.al-card--skel {\n  pointer-events: none;\n  grid-template-areas: "thumb body";\n}\n.al-card--skel::before {\n  display: none;\n}\n.skel {\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #f1f3f5 25%,\n      #e7eaee 37%,\n      #f1f3f5 63%);\n  background-size: 400% 100%;\n  animation: al-shimmer 1.3s ease infinite;\n}\n.skel-line {\n  height: 12px;\n  margin: 4px 0;\n}\n@keyframes al-shimmer {\n  0% {\n    background-position: 100% 50%;\n  }\n  100% {\n    background-position: 0 50%;\n  }\n}\n@media (max-width: 420px) {\n  .al-head > .al-add span {\n    display: none;\n  }\n  .al-head > .al-add {\n    width: 44px;\n    padding: 0;\n    justify-content: center;\n  }\n  .al-card {\n    grid-template-columns: 60px minmax(0, 1fr);\n    padding: 12px;\n  }\n  .al-thumb {\n    width: 60px;\n    height: 60px;\n  }\n  .al-emoji {\n    font-size: 28px;\n  }\n}\n@media (min-width: 769px) {\n  .al {\n    padding: 24px 24px 40px;\n  }\n  .al-title {\n    font-size: 26px;\n  }\n  .al-card {\n    grid-template-columns: 88px minmax(0, 1fr) auto;\n    grid-template-areas: "thumb body actions";\n    align-items: center;\n    padding: 16px 16px 16px 20px;\n  }\n  .al-thumb {\n    width: 88px;\n    height: 88px;\n  }\n  .al-actions {\n    align-self: center;\n    padding: 0;\n    border: none;\n  }\n  .al-btn--edit {\n    flex: none;\n  }\n}\n@media (min-width: 1200px) {\n  .al-list {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .al-card {\n    grid-template-columns: 76px minmax(0, 1fr);\n    grid-template-areas: "thumb body" "actions actions";\n    align-items: start;\n  }\n  .al-thumb {\n    width: 76px;\n    height: 76px;\n  }\n  .al-actions {\n    padding-top: 12px;\n    border-top: 1px solid #f3f4f6;\n  }\n  .al-btn--edit {\n    flex: 1;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .skel {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=annonce-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnonceListComponent, { className: "AnnonceListComponent", filePath: "src/app/features/announcements/annonce-list/annonce-list.component.ts", lineNumber: 31 });
})();
export {
  AnnonceListComponent
};
//# debugId=2ff02d20-373d-5486-824c-d28a941ea922
//# sourceMappingURL=chunk-YEVSUM4X.js.map
