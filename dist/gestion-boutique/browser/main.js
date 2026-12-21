import {
  CartDrawerService
} from "./chunk-AB3M6PCF.js";
import {
  CartLineComponent,
  OrderService
} from "./chunk-WKG2KY6D.js";
import {
  cartSavings,
  cartUnitCount,
  readableTextOn
} from "./chunk-NUWHHGQU.js";
import {
  ShopOrdersService
} from "./chunk-RSWWVAPJ.js";
import {
  AdminAnnouncementService
} from "./chunk-5G7IYWBO.js";
import {
  PushNotificationService,
  provideServiceWorker
} from "./chunk-FTNFKZIN.js";
import {
  PhoneInputComponent,
  isValidPhone
} from "./chunk-6XFF7HIV.js";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-2V4D5XJH.js";
import {
  Capacitor,
  SystemBarType,
  SystemBars,
  SystemBarsStyle,
  registerPlugin
} from "./chunk-62U5VGSF.js";
import {
  CartService
} from "./chunk-BZ5YEMDW.js";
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
  MatTooltip,
  MatTooltipModule
} from "./chunk-O3J4DD5E.js";
import {
  MatSnackBar
} from "./chunk-5WXYXENV.js";
import "./chunk-LZKIVSNC.js";
import {
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-7NHOTCMK.js";
import "./chunk-2P43YVJ5.js";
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
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling
} from "./chunk-ZYXMN233.js";
import {
  DomRendererFactory2,
  HttpResponse,
  Meta,
  bootstrapApplication,
  disableThrowOnSyntheticProps,
  provideHttpClient,
  withFetch,
  withInterceptors
} from "./chunk-MUVCXURX.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  EventEmitter,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgZone,
  Output,
  RendererFactory2,
  RuntimeError,
  ViewChild,
  catchError,
  computed,
  effect,
  filter,
  inject,
  input,
  isDevMode,
  makeEnvironmentProviders,
  map,
  of,
  performanceMarkFeature,
  retry,
  setClassMetadata,
  signal,
  switchMap,
  throwError,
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
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinvalidFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-XPLQ4PMQ.js";
import {
  __async
} from "./chunk-FMGVFGPW.js";

// src/app/shared/top-ticker/top-ticker.component.ts
var _c0 = (a0) => ({ "--tc": a0 });
function TopTickerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
    \u0275\u0275text(3, "\u{1F4C5}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "span", 4);
    \u0275\u0275text(5);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "span", 5);
    \u0275\u0275text(7);
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "div", 6)(9, "span");
    \u0275\u0275text(10, "\u{1F4E2}");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(11, "span");
    \u0275\u0275text(12, "INFO");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(13, "div", 7)(14, "div", 8);
    \u0275\u0275domListener("mouseenter", function TopTickerComponent_Conditional_0_Template_div_mouseenter_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.hovered.set(true));
    })("mouseleave", function TopTickerComponent_Conditional_0_Template_div_mouseleave_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.hovered.set(false));
    });
    \u0275\u0275domElementStart(15, "span", 9)(16, "strong", 10);
    \u0275\u0275text(17);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(18, "span", 11);
    \u0275\u0275text(19, "\u2014");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(20);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(21, "span", 12)(22, "strong", 10);
    \u0275\u0275text(23);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(24, "span", 11);
    \u0275\u0275text(25, "\u2014");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(26);
    \u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleMap(\u0275\u0275pureFunction1(11, _c0, ctx_r1.coverColor || null));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r1.dateLabel, " \xB7 ", ctx_r1.timeLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.shortDate);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("paused", ctx_r1.hovered());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ann().title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.ann().content, " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ann().title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.ann().content, " ");
  }
}
var TopTickerComponent = class _TopTickerComponent {
  constructor() {
    this.svc = inject(AdminAnnouncementService);
    this.auth = inject(AuthService);
    this.destroyRef = inject(DestroyRef);
    this.ann = signal(
      null,
      ...ngDevMode ? [{ debugName: "ann" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hovered = signal(
      false,
      ...ngDevMode ? [{ debugName: "hovered" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._now = signal(
      /* @__PURE__ */ new Date(),
      ...ngDevMode ? [{ debugName: "_now" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.hasContent = new EventEmitter();
  }
  ngOnInit() {
    if (!this.auth.isLoggedIn()) {
      this.hasContent.emit(false);
      this.clockInterval = setInterval(() => this._now.set(/* @__PURE__ */ new Date()), 3e4);
      return;
    }
    this.svc.getActiveForShop().pipe(
      retry(1),
      // 1 retry pour les erreurs de refresh de token au démarrage
      catchError(() => of([])),
      // erreur résiduelle → tableau vide, pas de crash
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((list) => {
      const first = list[0] ?? null;
      this.ann.set(first);
      this.hasContent.emit(!!first);
    });
    this.clockInterval = setInterval(() => this._now.set(/* @__PURE__ */ new Date()), 3e4);
  }
  ngOnDestroy() {
    if (this.clockInterval)
      clearInterval(this.clockInterval);
  }
  get dateLabel() {
    return new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(this._now()).replace(/^\w/, (c) => c.toUpperCase());
  }
  get shortDate() {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(this._now());
  }
  get timeLabel() {
    return new Intl.DateTimeFormat("fr-FR", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(this._now());
  }
  static {
    this.\u0275fac = function TopTickerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopTickerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopTickerComponent, selectors: [["app-top-ticker"]], inputs: { coverColor: "coverColor" }, outputs: { hasContent: "hasContent" }, decls: 1, vars: 1, consts: [["role", "marquee", "aria-live", "polite", "aria-label", "Annonce de la plateforme", 1, "ticker-bar", 3, "style"], ["role", "marquee", "aria-live", "polite", "aria-label", "Annonce de la plateforme", 1, "ticker-bar"], [1, "ticker-date"], [1, "ticker-cal-icon"], [1, "ticker-date-long"], [1, "ticker-date-short"], ["aria-hidden", "true", 1, "ticker-badge"], [1, "ticker-scroll-zone"], [1, "ticker-track", 3, "mouseenter", "mouseleave"], [1, "ticker-text"], [1, "ticker-title"], [1, "ticker-sep"], ["aria-hidden", "true", 1, "ticker-text"]], template: function TopTickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, TopTickerComponent_Conditional_0_Template, 27, 13, "div", 0);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.ann() ? 0 : -1);
      }
    }, styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.ticker-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 400;\n  height: 42px;\n  background:\n    linear-gradient(\n      90deg,\n      color-mix(in srgb, var(--%NS%tc, #00695c) 85%, #000) 0%,\n      var(--%NS%tc, #00897b) 100%);\n  display: flex;\n  align-items: stretch;\n  overflow: hidden;\n  font-size: 14px;\n  color: #fff;\n  font-family: var(--%NS%font-body, "Outfit", sans-serif);\n}\n.ticker-date[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 0 28px 0 14px;\n  background: color-mix(in srgb, var(--%NS%tc, #00695c) 60%, #000);\n  flex-shrink: 0;\n  white-space: nowrap;\n  font-size: 12.5px;\n  font-weight: 600;\n  clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%);\n}\n.ticker-cal-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1;\n}\n.ticker-date-short[_ngcontent-%COMP%] {\n  display: none;\n}\n.ticker-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 10px;\n  background: #ffb300;\n  color: #3e2700;\n  font-size: 11px;\n  font-weight: 800;\n  border-radius: 20px;\n  margin: 7px 10px 7px 14px;\n  flex-shrink: 0;\n  white-space: nowrap;\n  letter-spacing: 0.3px;\n}\n.ticker-scroll-zone[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow: hidden;\n  position: relative;\n  mask-image:\n    linear-gradient(\n      90deg,\n      transparent 0,\n      #000 18px,\n      #000 calc(100% - 18px),\n      transparent 100%);\n  -webkit-mask-image:\n    linear-gradient(\n      90deg,\n      transparent 0,\n      #000 18px,\n      #000 calc(100% - 18px),\n      transparent 100%);\n}\n.ticker-track[_ngcontent-%COMP%] {\n  display: flex;\n  width: max-content;\n  align-items: center;\n  height: 100%;\n  animation: _ngcontent-%COMP%_ticker-scroll 32s linear infinite;\n}\n.ticker-track.paused[_ngcontent-%COMP%] {\n  animation-play-state: paused;\n}\n.ticker-text[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  padding: 0 48px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ticker-title[_ngcontent-%COMP%] {\n  color: #ffe082;\n  font-weight: 700;\n}\n.ticker-sep[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n@keyframes _ngcontent-%COMP%_ticker-scroll {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(-50%);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ticker-track[_ngcontent-%COMP%] {\n    animation: none;\n    width: 100%;\n  }\n  .ticker-text[_ngcontent-%COMP%]:last-child {\n    display: none;\n  }\n  .ticker-text[_ngcontent-%COMP%] {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    display: block;\n    max-width: 100%;\n  }\n  .ticker-scroll-zone[_ngcontent-%COMP%] {\n    mask-image: none;\n    -webkit-mask-image: none;\n  }\n}\n@media (max-width: 639px) {\n  .ticker-bar[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .ticker-date[_ngcontent-%COMP%] {\n    padding: 0 22px 0 10px;\n    font-size: 11px;\n    gap: 5px;\n  }\n  .ticker-date-long[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .ticker-date-short[_ngcontent-%COMP%] {\n    display: inline;\n  }\n  .ticker-badge[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=top-ticker.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopTickerComponent, [{
    type: Component,
    args: [{ selector: "app-top-ticker", standalone: true, template: `
    @if (ann()) {
      <div class="ticker-bar" role="marquee" aria-live="polite" aria-label="Annonce de la plateforme"
           [style]="{'--tc': coverColor || null}">

        <!-- Bloc date fixe -->
        <div class="ticker-date">
          <span class="ticker-cal-icon">\u{1F4C5}</span>
          <span class="ticker-date-long">{{ dateLabel }} \xB7 {{ timeLabel }}</span>
          <span class="ticker-date-short">{{ shortDate }}</span>
        </div>

        <!-- Badge INFO (masqu\xE9 sur mobile) -->
        <div class="ticker-badge" aria-hidden="true">
          <span>\u{1F4E2}</span>
          <span>INFO</span>
        </div>

        <!-- Zone de d\xE9filement -->
        <div class="ticker-scroll-zone">
          <div class="ticker-track"
               [class.paused]="hovered()"
               (mouseenter)="hovered.set(true)"
               (mouseleave)="hovered.set(false)">
            <span class="ticker-text">
              <strong class="ticker-title">{{ ann()!.title }}</strong>
              <span class="ticker-sep">\u2014</span>
              {{ ann()!.content }}
            </span>
            <!-- Copie pour le d\xE9filement sans saut -->
            <span class="ticker-text" aria-hidden="true">
              <strong class="ticker-title">{{ ann()!.title }}</strong>
              <span class="ticker-sep">\u2014</span>
              {{ ann()!.content }}
            </span>
          </div>
        </div>

      </div>
    }
  `, changeDetection: ChangeDetectionStrategy.Eager, styles: ['@charset "UTF-8";\n\n/* angular:styles/component:scss;fe997a7d8909de1c;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\shared\\top-ticker\\top-ticker.component.ts */\n:host {\n  display: block;\n}\n.ticker-bar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 400;\n  height: 42px;\n  background:\n    linear-gradient(\n      90deg,\n      color-mix(in srgb, var(--tc, #00695c) 85%, #000) 0%,\n      var(--tc, #00897b) 100%);\n  display: flex;\n  align-items: stretch;\n  overflow: hidden;\n  font-size: 14px;\n  color: #fff;\n  font-family: var(--font-body, "Outfit", sans-serif);\n}\n.ticker-date {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 0 28px 0 14px;\n  background: color-mix(in srgb, var(--tc, #00695c) 60%, #000);\n  flex-shrink: 0;\n  white-space: nowrap;\n  font-size: 12.5px;\n  font-weight: 600;\n  clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%);\n}\n.ticker-cal-icon {\n  font-size: 14px;\n  line-height: 1;\n}\n.ticker-date-short {\n  display: none;\n}\n.ticker-badge {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 0 10px;\n  background: #ffb300;\n  color: #3e2700;\n  font-size: 11px;\n  font-weight: 800;\n  border-radius: 20px;\n  margin: 7px 10px 7px 14px;\n  flex-shrink: 0;\n  white-space: nowrap;\n  letter-spacing: 0.3px;\n}\n.ticker-scroll-zone {\n  flex: 1;\n  overflow: hidden;\n  position: relative;\n  mask-image:\n    linear-gradient(\n      90deg,\n      transparent 0,\n      #000 18px,\n      #000 calc(100% - 18px),\n      transparent 100%);\n  -webkit-mask-image:\n    linear-gradient(\n      90deg,\n      transparent 0,\n      #000 18px,\n      #000 calc(100% - 18px),\n      transparent 100%);\n}\n.ticker-track {\n  display: flex;\n  width: max-content;\n  align-items: center;\n  height: 100%;\n  animation: ticker-scroll 32s linear infinite;\n}\n.ticker-track.paused {\n  animation-play-state: paused;\n}\n.ticker-text {\n  white-space: nowrap;\n  padding: 0 48px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ticker-title {\n  color: #ffe082;\n  font-weight: 700;\n}\n.ticker-sep {\n  opacity: 0.6;\n}\n@keyframes ticker-scroll {\n  0% {\n    transform: translateX(0);\n  }\n  100% {\n    transform: translateX(-50%);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .ticker-track {\n    animation: none;\n    width: 100%;\n  }\n  .ticker-text:last-child {\n    display: none;\n  }\n  .ticker-text {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    display: block;\n    max-width: 100%;\n  }\n  .ticker-scroll-zone {\n    mask-image: none;\n    -webkit-mask-image: none;\n  }\n}\n@media (max-width: 639px) {\n  .ticker-bar {\n    font-size: 12px;\n  }\n  .ticker-date {\n    padding: 0 22px 0 10px;\n    font-size: 11px;\n    gap: 5px;\n  }\n  .ticker-date-long {\n    display: none;\n  }\n  .ticker-date-short {\n    display: inline;\n  }\n  .ticker-badge {\n    display: none;\n  }\n}\n/*# sourceMappingURL=top-ticker.component.css.map */\n'] }]
  }], null, { coverColor: [{
    type: Input
  }], hasContent: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopTickerComponent, { className: "TopTickerComponent", filePath: "src/app/shared/top-ticker/top-ticker.component.ts", lineNumber: 192 });
})();

// src/app/shared/topbar/topbar.component.ts
var _c02 = (a0) => ["/shop", a0];
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.route;
function TopbarComponent_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "mat-icon", 22);
    \u0275\u0275text(3, "chevron_right");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const crumb_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(crumb_r1.label);
  }
}
function TopbarComponent_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20)(1, "mat-icon", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const crumb_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.pageIcon());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", crumb_r1.label, " ");
  }
}
function TopbarComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, TopbarComponent_For_3_Conditional_0_Template, 4, 1)(1, TopbarComponent_For_3_Conditional_1_Template, 4, 2, "span", 20);
  }
  if (rf & 2) {
    const \u0275$index_5_r3 = ctx.$index;
    const \u0275$count_5_r4 = ctx.$count;
    \u0275\u0275conditional(!(\u0275$index_5_r3 === \u0275$count_5_r4 - 1) ? 0 : 1);
  }
}
function TopbarComponent_Conditional_9_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 26);
    \u0275\u0275listener("click", function TopbarComponent_Conditional_9_For_4_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeAll());
    });
    \u0275\u0275elementStart(1, "span", 27)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 28);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-icon", 29);
    \u0275\u0275text(7, "arrow_forward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r6 = ctx.$implicit;
    \u0275\u0275property("routerLink", a_r6.route);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", a_r6.color + "1a")("color", a_r6.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r6.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r6.label);
  }
}
function TopbarComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 24);
    \u0275\u0275text(2, "Actions rapides");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, TopbarComponent_Conditional_9_For_4_Template, 8, 7, "a", 25, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.quickActions);
  }
}
function TopbarComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.pendingCount());
  }
}
function TopbarComponent_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.pendingCount(), " nouvelles");
  }
}
function TopbarComponent_Conditional_15_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 34);
    \u0275\u0275listener("click", function TopbarComponent_Conditional_15_Conditional_5_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeAll());
    });
    \u0275\u0275elementStart(1, "div", 35)(2, "mat-icon");
    \u0275\u0275text(3, "receipt_long");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 36)(5, "p", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 38);
    \u0275\u0275text(8, "\xC0 traiter maintenant");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "mat-icon", 39);
    \u0275\u0275text(10, "chevron_right");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r1.pendingCount(), " commande(s) en attente");
  }
}
function TopbarComponent_Conditional_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "mat-icon");
    \u0275\u0275text(2, "notifications_none");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Aucune notification");
    \u0275\u0275elementEnd()();
  }
}
function TopbarComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 30)(2, "span", 24);
    \u0275\u0275text(3, "Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, TopbarComponent_Conditional_15_Conditional_4_Template, 2, 1, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, TopbarComponent_Conditional_15_Conditional_5_Template, 11, 1, "a", 32)(6, TopbarComponent_Conditional_15_Conditional_6_Template, 5, 0, "div", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.pendingCount() > 0 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.pendingCount() > 0 ? 5 : 6);
  }
}
function TopbarComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 40);
    \u0275\u0275listener("error", function TopbarComponent_Conditional_20_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", (tmp_1_0 = ctx_r1.authService.company()) == null ? null : tmp_1_0.logo)("alt", (tmp_2_0 = ctx_r1.authService.company()) == null ? null : tmp_2_0.name);
  }
}
function TopbarComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.authService.company()?.logo || "\u{1F3EA}");
  }
}
function TopbarComponent_Conditional_29_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 51);
    \u0275\u0275listener("error", function TopbarComponent_Conditional_29_Conditional_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", (tmp_2_0 = ctx_r1.authService.company()) == null ? null : tmp_2_0.logo);
  }
}
function TopbarComponent_Conditional_29_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.authService.company()?.logo || "\u{1F3EA}");
  }
}
function TopbarComponent_Conditional_29_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 52);
    \u0275\u0275listener("click", function TopbarComponent_Conditional_29_Conditional_11_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeAll());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Voir ma boutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 53);
    \u0275\u0275text(6, "open_in_new");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c02, (tmp_2_0 = ctx_r1.authService.company()) == null ? null : tmp_2_0.slug));
  }
}
function TopbarComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 41)(2, "div", 42);
    \u0275\u0275conditionalCreate(3, TopbarComponent_Conditional_29_Conditional_3_Template, 1, 1, "img", 43)(4, TopbarComponent_Conditional_29_Conditional_4_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44)(6, "p", 45);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 46);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(10, "div", 47);
    \u0275\u0275conditionalCreate(11, TopbarComponent_Conditional_29_Conditional_11_Template, 7, 3, "a", 48);
    \u0275\u0275elementStart(12, "a", 49);
    \u0275\u0275listener("click", function TopbarComponent_Conditional_29_Template_a_click_12_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAll());
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "manage_accounts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16, "Mon profil");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(17, "div", 47);
    \u0275\u0275elementStart(18, "button", 50);
    \u0275\u0275listener("click", function TopbarComponent_Conditional_29_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.authService.logout());
    });
    \u0275\u0275elementStart(19, "mat-icon");
    \u0275\u0275text(20, "logout");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span");
    \u0275\u0275text(22, "Se d\xE9connecter");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isUrl((tmp_1_0 = ctx_r1.authService.company()) == null ? null : tmp_1_0.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.authService.company()?.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("@", ctx_r1.authService.company()?.slug);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.authService.company()?.slug ? 11 : -1);
  }
}
function TopbarComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275listener("click", function TopbarComponent_Conditional_30_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAll());
    });
    \u0275\u0275elementEnd();
  }
}
var TopbarComponent = class _TopbarComponent {
  constructor() {
    this.coverColor = input(
      "",
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isAdmin = input(
      false,
      ...ngDevMode ? [{ debugName: "isAdmin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.authService = inject(AuthService);
    this.orders = inject(ShopOrdersService);
    this.router = inject(Router);
    this.pendingCount = computed(
      () => this.orders.orders().filter((o) => o.status === "pending").length,
      ...ngDevMode ? [{ debugName: "pendingCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showQuick = signal(
      false,
      ...ngDevMode ? [{ debugName: "showQuick" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showNotif = signal(
      false,
      ...ngDevMode ? [{ debugName: "showNotif" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showUser = signal(
      false,
      ...ngDevMode ? [{ debugName: "showUser" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ROUTE_META = {
      // '/dashboard':           { label: 'Tableau de bord', icon: 'dashboard'        },
      "/categories": { label: "Cat\xE9gories", icon: "category" },
      "/products": { label: "Produits", icon: "inventory_2" },
      "/annonces": { label: "Annonces", icon: "campaign" },
      "/orders": { label: "Commandes", icon: "receipt_long" },
      "/profile": { label: "Mon Profil", icon: "manage_accounts" },
      "/admin/shops": { label: "Boutiques", icon: "storefront", parent: "Administration" },
      "/admin/announcements": { label: "Annonces", icon: "campaign", parent: "Administration" }
    };
    this.url$ = toSignal(this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map((e) => e.urlAfterRedirects.split("?")[0])), { initialValue: this.router.url.split("?")[0] });
    this.breadcrumb = computed(
      () => {
        const url = this.url$() ?? "/";
        const meta = this.ROUTE_META[url];
        if (!meta)
          return [{ label: "Tableau de bord" }];
        const crumbs = [];
        if (meta.parent)
          crumbs.push({ label: meta.parent });
        crumbs.push({ label: meta.label, route: url });
        return crumbs;
      },
      ...ngDevMode ? [{ debugName: "breadcrumb" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pageIcon = computed(
      () => this.ROUTE_META[this.url$() ?? ""]?.icon ?? "dashboard",
      ...ngDevMode ? [{ debugName: "pageIcon" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quickActions = [
      { label: "Nouveau produit", icon: "inventory_2", route: "/products", color: "#3b82f6" },
      { label: "Nouvelle cat\xE9gorie", icon: "category", route: "/categories", color: "#8b5cf6" },
      { label: "Nouvelle annonce", icon: "campaign", route: "/annonces", color: "#f59e0b" }
    ];
  }
  closeAll() {
    this.showQuick.set(false);
    this.showNotif.set(false);
    this.showUser.set(false);
  }
  toggle(p) {
    const was = p === "quick" ? this.showQuick() : p === "notif" ? this.showNotif() : this.showUser();
    this.closeAll();
    if (!was) {
      if (p === "quick")
        this.showQuick.set(true);
      else if (p === "notif")
        this.showNotif.set(true);
      else
        this.showUser.set(true);
    }
  }
  isUrl(v) {
    return !!v && (v.startsWith("http") || v.startsWith("data:"));
  }
  onImgError(e) {
    e.target.style.display = "none";
  }
  static {
    this.\u0275fac = function TopbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopbarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopbarComponent, selectors: [["app-topbar"]], inputs: { coverColor: [1, "coverColor"], isAdmin: [1, "isAdmin"] }, decls: 31, vars: 19, consts: [[1, "topbar"], ["aria-label", "Fil d'Ariane", 1, "tb-breadcrumb"], [1, "tb-actions"], [1, "tb-group"], ["matRipple", "", "matTooltip", "Actions rapides", "matTooltipPosition", "below", 1, "tb-btn", "tb-btn-add", 3, "click"], [1, "tb-drop", "tb-drop-quick"], ["matRipple", "", "matTooltip", "Notifications", "matTooltipPosition", "below", 1, "tb-btn", "tb-btn-notif", 3, "click"], [1, "tb-badge"], [1, "tb-drop", "tb-drop-notif"], [1, "tb-divider"], ["matRipple", "", 1, "tb-user-btn", 3, "click"], [1, "tb-avatar"], [3, "src", "alt"], [1, "tb-avatar-emoji"], [1, "tb-user-meta"], [1, "tb-user-name"], [1, "tb-user-role"], [1, "tb-chevron"], [1, "tb-drop", "tb-drop-user"], [1, "tb-backdrop"], [1, "crumb", "crumb-current"], [1, "crumb", "crumb-parent"], [1, "crumb-sep"], [1, "crumb-icon"], [1, "tb-drop-heading"], [1, "tb-quick-row", 3, "routerLink"], [1, "tb-quick-row", 3, "click", "routerLink"], [1, "tb-quick-icon"], [1, "tb-quick-label"], [1, "tb-quick-arr"], [1, "tb-drop-header"], [1, "tb-new-pill"], ["routerLink", "/orders", 1, "tb-notif-row"], [1, "tb-empty"], ["routerLink", "/orders", 1, "tb-notif-row", 3, "click"], [1, "tb-notif-icon"], [1, "tb-notif-body"], [1, "tb-notif-text"], [1, "tb-notif-sub"], [1, "tb-notif-arr"], [3, "error", "src", "alt"], [1, "tb-user-head"], [1, "tb-user-avatar-lg"], [3, "src"], [1, "tb-user-head-info"], [1, "tb-user-hname"], [1, "tb-user-hslug"], [1, "tb-hr"], [1, "tb-menu-item", 3, "routerLink"], ["routerLink", "/profile", 1, "tb-menu-item", 3, "click"], [1, "tb-menu-item", "tb-logout", 3, "click"], [3, "error", "src"], [1, "tb-menu-item", 3, "click", "routerLink"], [1, "tb-ext"], [1, "tb-backdrop", 3, "click"]], template: function TopbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "nav", 1);
        \u0275\u0275repeaterCreate(2, TopbarComponent_For_3_Template, 2, 1, null, null, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "div", 2)(5, "div", 3)(6, "button", 4);
        \u0275\u0275listener("click", function TopbarComponent_Template_button_click_6_listener() {
          return ctx.toggle("quick");
        });
        \u0275\u0275elementStart(7, "mat-icon");
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(9, TopbarComponent_Conditional_9_Template, 5, 0, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 3)(11, "button", 6);
        \u0275\u0275listener("click", function TopbarComponent_Template_button_click_11_listener() {
          return ctx.toggle("notif");
        });
        \u0275\u0275elementStart(12, "mat-icon");
        \u0275\u0275text(13, "notifications");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(14, TopbarComponent_Conditional_14_Template, 2, 1, "span", 7);
        \u0275\u0275conditionalCreate(15, TopbarComponent_Conditional_15_Template, 7, 2, "div", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275element(16, "div", 9);
        \u0275\u0275elementStart(17, "div", 3)(18, "button", 10);
        \u0275\u0275listener("click", function TopbarComponent_Template_button_click_18_listener() {
          return ctx.toggle("user");
        });
        \u0275\u0275elementStart(19, "div", 11);
        \u0275\u0275conditionalCreate(20, TopbarComponent_Conditional_20_Template, 1, 2, "img", 12)(21, TopbarComponent_Conditional_21_Template, 2, 1, "span", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 14)(23, "span", 15);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span", 16);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "mat-icon", 17);
        \u0275\u0275text(28, " keyboard_arrow_down ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(29, TopbarComponent_Conditional_29_Template, 23, 4, "div", 18);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(30, TopbarComponent_Conditional_30_Template, 1, 0, "div", 19);
      }
      if (rf & 2) {
        let tmp_9_0;
        \u0275\u0275styleProp("--%NS%cover-color", ctx.coverColor());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.breadcrumb());
        \u0275\u0275advance(4);
        \u0275\u0275classProp("is-open", ctx.showQuick());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.showQuick() ? "close" : "add");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showQuick() ? 9 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275classProp("is-open", ctx.showNotif());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.pendingCount() > 0 ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showNotif() ? 15 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275classProp("is-open", ctx.showUser());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isUrl((tmp_9_0 = ctx.authService.company()) == null ? null : tmp_9_0.logo) ? 20 : 21);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.authService.company()?.name ?? "Boutique");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.isAdmin() ? "Administrateur" : "G\xE9rant");
        \u0275\u0275advance();
        \u0275\u0275classProp("rotated", ctx.showUser());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.showUser() ? 29 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showQuick() || ctx.showNotif() || ctx.showUser() ? 30 : -1);
      }
    }, dependencies: [RouterLink, MatIconModule, MatIcon, MatRippleModule, MatRipple, MatTooltipModule, MatTooltip], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.topbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: var(--%NS%ticker-h, 0);\n  z-index: 200;\n  height: 64px;\n  background: #ffffff;\n  border-bottom: 1px solid #f3f4f6;\n  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  gap: 16px;\n  flex-shrink: 0;\n}\n.tb-breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: 1;\n  min-width: 0;\n}\n.crumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-family: var(--%NS%font-display);\n  white-space: nowrap;\n}\n.crumb-parent[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #9ca3af;\n}\n.crumb-sep[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.crumb-current[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #111827;\n  gap: 7px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.crumb-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--%NS%cover-color, var(--%NS%primary));\n  flex-shrink: 0;\n}\n.tb-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.tb-divider[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 28px;\n  background: #e5e7eb;\n  margin: 0 4px;\n}\n.tb-group[_ngcontent-%COMP%] {\n  position: relative;\n}\n.tb-btn[_ngcontent-%COMP%] {\n  position: relative;\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  border: 1.5px solid #e5e7eb;\n  background: #ffffff;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.15s;\n}\n.tb-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #6b7280;\n}\n.tb-btn[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-btn[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  color: #374151;\n}\n.tb-btn.is-open[_ngcontent-%COMP%] {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-btn-add[_ngcontent-%COMP%] {\n  border-color: var(--%NS%cover-color, var(--%NS%primary));\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 8%, white);\n}\n.tb-btn-add[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.tb-btn-add[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 14%, white);\n  border-color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.tb-btn-add[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.tb-btn-add.is-open[_ngcontent-%COMP%] {\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  border-color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.tb-btn-add.is-open[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.tb-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -5px;\n  right: -5px;\n  z-index: 300;\n  min-width: 18px;\n  height: 18px;\n  background: var(--%NS%primary);\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n  border: 2px solid #fff;\n  pointer-events: none;\n}\n.tb-user-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 5px 10px 5px 5px;\n  border-radius: 10px;\n  border: 1.5px solid #e5e7eb;\n  background: #ffffff;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.tb-user-btn[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-user-btn.is-open[_ngcontent-%COMP%] {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-avatar[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.tb-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.tb-avatar[_ngcontent-%COMP%]   .tb-avatar-emoji[_ngcontent-%COMP%] {\n  font-size: 16px;\n  line-height: 1;\n}\n.tb-user-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  text-align: left;\n  min-width: 0;\n}\n.tb-user-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 13px;\n  color: #111827;\n  white-space: nowrap;\n  max-width: 160px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tb-user-role[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #9ca3af;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.tb-chevron[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #9ca3af;\n  transition: transform 0.2s;\n}\n.tb-chevron.rotated[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.tb-drop[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 8px);\n  right: 0;\n  background: #ffffff;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06);\n  z-index: 10;\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_dropIn 0.15s cubic-bezier(0.16, 1, 0.3, 1);\n}\n@keyframes _ngcontent-%COMP%_dropIn {\n  from {\n    opacity: 0;\n    transform: translateY(-8px) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.tb-drop-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 14px 16px 10px;\n}\n.tb-drop-heading[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 800;\n  font-size: 12px;\n  color: #374151;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  margin: 0;\n}\n.tb-new-pill[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 11px;\n  background: color-mix(in srgb, var(--%NS%primary) 12%, white);\n  color: var(--%NS%primary);\n  padding: 3px 9px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.tb-hr[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #f3f4f6;\n  margin: 4px 0;\n}\n.tb-drop-quick[_ngcontent-%COMP%] {\n  width: 248px;\n  padding: 12px 0 8px;\n}\n.tb-drop-quick[_ngcontent-%COMP%]   .tb-drop-heading[_ngcontent-%COMP%] {\n  padding: 0 16px 8px;\n  display: block;\n}\n.tb-quick-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 9px 16px;\n  text-decoration: none;\n  color: #374151;\n  font-family: var(--%NS%font-display);\n  font-weight: 600;\n  font-size: 13px;\n  transition: background 0.1s;\n  cursor: pointer;\n}\n.tb-quick-row[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n}\n.tb-quick-row[_ngcontent-%COMP%]:hover   .tb-quick-arr[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateX(3px);\n}\n.tb-quick-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.tb-quick-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.tb-quick-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.tb-quick-arr[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #9ca3af;\n  opacity: 0;\n  transition: all 0.15s;\n}\n.tb-drop-notif[_ngcontent-%COMP%] {\n  width: 300px;\n}\n.tb-notif-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  text-decoration: none;\n  color: #374151;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 4%, white);\n  transition: background 0.1s;\n  cursor: pointer;\n}\n.tb-notif-row[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 8%, white);\n}\n.tb-notif-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.tb-notif-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.tb-notif-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.tb-notif-text[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 13px;\n  color: #111827;\n  margin: 0 0 2px;\n}\n.tb-notif-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #9ca3af;\n}\n.tb-notif-arr[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.tb-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  padding: 28px 16px;\n  color: #d1d5db;\n}\n.tb-empty[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 38px;\n  width: 38px;\n  height: 38px;\n}\n.tb-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  margin: 0;\n  color: #9ca3af;\n}\n.tb-drop-user[_ngcontent-%COMP%] {\n  width: 230px;\n}\n.tb-user-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n}\n.tb-user-avatar-lg[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.tb-user-avatar-lg[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 10px;\n}\n.tb-user-avatar-lg[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 22px;\n  line-height: 1;\n}\n.tb-user-head-info[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.tb-user-hname[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 800;\n  font-size: 14px;\n  color: #111827;\n  margin: 0 0 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 150px;\n}\n.tb-user-hslug[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #9ca3af;\n  margin: 0;\n}\n.tb-menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  color: #374151;\n  font-family: var(--%NS%font-display);\n  font-weight: 600;\n  font-size: 13px;\n  text-decoration: none;\n  transition: background 0.1s;\n  cursor: pointer;\n  background: transparent;\n  border: none;\n  width: 100%;\n  box-sizing: border-box;\n  text-align: left;\n}\n.tb-menu-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af;\n  flex-shrink: 0;\n}\n.tb-menu-item[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n}\n.tb-menu-item[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.tb-ext[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  color: #d1d5db !important;\n}\n.tb-logout[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.tb-logout[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n.tb-logout[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n}\n.tb-logout[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n@media (max-width: 768px) {\n  [_nghost-%COMP%] {\n    display: none;\n  }\n}\n.tb-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 199;\n  background: transparent;\n  cursor: default;\n}\n/*# sourceMappingURL=topbar.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopbarComponent, [{
    type: Component,
    args: [{ selector: "app-topbar", standalone: true, imports: [RouterLink, MatIconModule, MatRippleModule, MatTooltipModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<header class="topbar" [style.--cover-color]="coverColor()">\r
\r
  <!-- \u2500\u2500 Breadcrumb \u2500\u2500 -->\r
  <nav class="tb-breadcrumb" aria-label="Fil d'Ariane">\r
    @for (crumb of breadcrumb(); track crumb.label; let last = $last) {\r
      @if (!last) {\r
        <span class="crumb crumb-parent">{{ crumb.label }}</span>\r
        <mat-icon class="crumb-sep">chevron_right</mat-icon>\r
      } @else {\r
        <span class="crumb crumb-current">\r
          <mat-icon class="crumb-icon">{{ pageIcon() }}</mat-icon>\r
          {{ crumb.label }}\r
        </span>\r
      }\r
    }\r
  </nav>\r
\r
  <!-- \u2500\u2500 Right actions \u2500\u2500 -->\r
  <div class="tb-actions">\r
\r
    <!-- Quick add -->\r
    <div class="tb-group">\r
      <button class="tb-btn tb-btn-add"\r
              (click)="toggle('quick')"\r
              [class.is-open]="showQuick()"\r
              matRipple\r
              matTooltip="Actions rapides"\r
              matTooltipPosition="below">\r
        <mat-icon>{{ showQuick() ? 'close' : 'add' }}</mat-icon>\r
      </button>\r
\r
      @if (showQuick()) {\r
        <div class="tb-drop tb-drop-quick">\r
          <p class="tb-drop-heading">Actions rapides</p>\r
          @for (a of quickActions; track a.route) {\r
            <a [routerLink]="a.route" class="tb-quick-row" (click)="closeAll()">\r
              <span class="tb-quick-icon"\r
                    [style.background]="a.color + '1a'"\r
                    [style.color]="a.color">\r
                <mat-icon>{{ a.icon }}</mat-icon>\r
              </span>\r
              <span class="tb-quick-label">{{ a.label }}</span>\r
              <mat-icon class="tb-quick-arr">arrow_forward</mat-icon>\r
            </a>\r
          }\r
        </div>\r
      }\r
    </div>\r
\r
    <!-- Notifications -->\r
    <div class="tb-group">\r
      <button class="tb-btn tb-btn-notif"\r
              (click)="toggle('notif')"\r
              [class.is-open]="showNotif()"\r
              matRipple\r
              matTooltip="Notifications"\r
              matTooltipPosition="below">\r
        <mat-icon>notifications</mat-icon>\r
      </button>\r
      @if (pendingCount() > 0) {\r
        <span class="tb-badge">{{ pendingCount() }}</span>\r
      }\r
\r
      @if (showNotif()) {\r
        <div class="tb-drop tb-drop-notif">\r
          <div class="tb-drop-header">\r
            <span class="tb-drop-heading">Notifications</span>\r
            @if (pendingCount() > 0) {\r
              <span class="tb-new-pill">{{ pendingCount() }} nouvelles</span>\r
            }\r
          </div>\r
\r
          @if (pendingCount() > 0) {\r
            <a routerLink="/orders" class="tb-notif-row" (click)="closeAll()">\r
              <div class="tb-notif-icon">\r
                <mat-icon>receipt_long</mat-icon>\r
              </div>\r
              <div class="tb-notif-body">\r
                <p class="tb-notif-text">{{ pendingCount() }} commande(s) en attente</p>\r
                <span class="tb-notif-sub">\xC0 traiter maintenant</span>\r
              </div>\r
              <mat-icon class="tb-notif-arr">chevron_right</mat-icon>\r
            </a>\r
          } @else {\r
            <div class="tb-empty">\r
              <mat-icon>notifications_none</mat-icon>\r
              <p>Aucune notification</p>\r
            </div>\r
          }\r
        </div>\r
      }\r
    </div>\r
\r
    <!-- Divider -->\r
    <div class="tb-divider"></div>\r
\r
    <!-- User menu -->\r
    <div class="tb-group">\r
      <button class="tb-user-btn"\r
              (click)="toggle('user')"\r
              [class.is-open]="showUser()"\r
              matRipple>\r
        <div class="tb-avatar">\r
          @if (isUrl($safeNavigationMigration(authService.company()?.logo))) {\r
            <img [src]="$safeNavigationMigration(authService.company()?.logo)"\r
                 [alt]="$safeNavigationMigration(authService.company()?.name)"\r
                 (error)="onImgError($event)" />\r
          } @else {\r
            <span class="tb-avatar-emoji">{{ authService.company()?.logo || '\u{1F3EA}' }}</span>\r
          }\r
        </div>\r
        <div class="tb-user-meta">\r
          <span class="tb-user-name">{{ authService.company()?.name ?? 'Boutique' }}</span>\r
          <span class="tb-user-role">{{ isAdmin() ? 'Administrateur' : 'G\xE9rant' }}</span>\r
        </div>\r
        <mat-icon class="tb-chevron" [class.rotated]="showUser()">\r
          keyboard_arrow_down\r
        </mat-icon>\r
      </button>\r
\r
      @if (showUser()) {\r
        <div class="tb-drop tb-drop-user">\r
          <div class="tb-user-head">\r
            <div class="tb-user-avatar-lg">\r
              @if (isUrl($safeNavigationMigration(authService.company()?.logo))) {\r
                <img [src]="$safeNavigationMigration(authService.company()?.logo)" (error)="onImgError($event)" />\r
              } @else {\r
                <span>{{ authService.company()?.logo || '\u{1F3EA}' }}</span>\r
              }\r
            </div>\r
            <div class="tb-user-head-info">\r
              <p class="tb-user-hname">{{ authService.company()?.name }}</p>\r
              <p class="tb-user-hslug">@{{ authService.company()?.slug }}</p>\r
            </div>\r
          </div>\r
\r
          <div class="tb-hr"></div>\r
\r
          @if (authService.company()?.slug) {\r
            <a [routerLink]="['/shop', $safeNavigationMigration(authService.company()?.slug)]"\r
               class="tb-menu-item" (click)="closeAll()">\r
              <mat-icon>storefront</mat-icon>\r
              <span>Voir ma boutique</span>\r
              <mat-icon class="tb-ext">open_in_new</mat-icon>\r
            </a>\r
          }\r
\r
          <a routerLink="/profile" class="tb-menu-item" (click)="closeAll()">\r
            <mat-icon>manage_accounts</mat-icon>\r
            <span>Mon profil</span>\r
          </a>\r
\r
          <div class="tb-hr"></div>\r
\r
          <button class="tb-menu-item tb-logout" (click)="authService.logout()">\r
            <mat-icon>logout</mat-icon>\r
            <span>Se d\xE9connecter</span>\r
          </button>\r
        </div>\r
      }\r
    </div>\r
\r
  </div><!-- /tb-actions -->\r
</header>\r
\r
<!-- Transparent backdrop \u2014 closes any open dropdown -->\r
@if (showQuick() || showNotif() || showUser()) {\r
  <div class="tb-backdrop" (click)="closeAll()"></div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/topbar/topbar.component.scss */\n:host {\n  display: block;\n}\n.topbar {\n  position: sticky;\n  top: var(--ticker-h, 0);\n  z-index: 200;\n  height: 64px;\n  background: #ffffff;\n  border-bottom: 1px solid #f3f4f6;\n  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  gap: 16px;\n  flex-shrink: 0;\n}\n.tb-breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: 1;\n  min-width: 0;\n}\n.crumb {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-family: var(--font-display);\n  white-space: nowrap;\n}\n.crumb-parent {\n  font-size: 13px;\n  font-weight: 600;\n  color: #9ca3af;\n}\n.crumb-sep {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.crumb-current {\n  font-size: 16px;\n  font-weight: 800;\n  color: #111827;\n  gap: 7px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.crumb-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: var(--cover-color, var(--primary));\n  flex-shrink: 0;\n}\n.tb-actions {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n.tb-divider {\n  width: 1px;\n  height: 28px;\n  background: #e5e7eb;\n  margin: 0 4px;\n}\n.tb-group {\n  position: relative;\n}\n.tb-btn {\n  position: relative;\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  border: 1.5px solid #e5e7eb;\n  background: #ffffff;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.15s;\n}\n.tb-btn mat-icon {\n  font-size: 20px;\n  color: #6b7280;\n}\n.tb-btn:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-btn:hover mat-icon {\n  color: #374151;\n}\n.tb-btn.is-open {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-btn-add {\n  border-color: var(--cover-color, var(--primary));\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 8%, white);\n}\n.tb-btn-add mat-icon {\n  color: var(--cover-color, var(--primary));\n}\n.tb-btn-add:hover {\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 14%, white);\n  border-color: var(--cover-color, var(--primary));\n}\n.tb-btn-add:hover mat-icon {\n  color: var(--cover-color, var(--primary));\n}\n.tb-btn-add.is-open {\n  background: var(--cover-color, var(--primary));\n  border-color: var(--cover-color, var(--primary));\n}\n.tb-btn-add.is-open mat-icon {\n  color: #fff;\n}\n.tb-badge {\n  position: absolute;\n  top: -5px;\n  right: -5px;\n  z-index: 300;\n  min-width: 18px;\n  height: 18px;\n  background: var(--primary);\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n  border: 2px solid #fff;\n  pointer-events: none;\n}\n.tb-user-btn {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 5px 10px 5px 5px;\n  border-radius: 10px;\n  border: 1.5px solid #e5e7eb;\n  background: #ffffff;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.tb-user-btn:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-user-btn.is-open {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.tb-avatar {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.tb-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.tb-avatar .tb-avatar-emoji {\n  font-size: 16px;\n  line-height: 1;\n}\n.tb-user-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  text-align: left;\n  min-width: 0;\n}\n.tb-user-name {\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 13px;\n  color: #111827;\n  white-space: nowrap;\n  max-width: 160px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tb-user-role {\n  font-size: 11px;\n  color: #9ca3af;\n  font-weight: 500;\n  white-space: nowrap;\n}\n.tb-chevron {\n  font-size: 18px;\n  color: #9ca3af;\n  transition: transform 0.2s;\n}\n.tb-chevron.rotated {\n  transform: rotate(180deg);\n}\n.tb-drop {\n  position: absolute;\n  top: calc(100% + 8px);\n  right: 0;\n  background: #ffffff;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06);\n  z-index: 10;\n  overflow: hidden;\n  animation: dropIn 0.15s cubic-bezier(0.16, 1, 0.3, 1);\n}\n@keyframes dropIn {\n  from {\n    opacity: 0;\n    transform: translateY(-8px) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n.tb-drop-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 14px 16px 10px;\n}\n.tb-drop-heading {\n  font-family: var(--font-display);\n  font-weight: 800;\n  font-size: 12px;\n  color: #374151;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n  margin: 0;\n}\n.tb-new-pill {\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 11px;\n  background: color-mix(in srgb, var(--primary) 12%, white);\n  color: var(--primary);\n  padding: 3px 9px;\n  border-radius: 20px;\n  white-space: nowrap;\n}\n.tb-hr {\n  height: 1px;\n  background: #f3f4f6;\n  margin: 4px 0;\n}\n.tb-drop-quick {\n  width: 248px;\n  padding: 12px 0 8px;\n}\n.tb-drop-quick .tb-drop-heading {\n  padding: 0 16px 8px;\n  display: block;\n}\n.tb-quick-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 9px 16px;\n  text-decoration: none;\n  color: #374151;\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: 13px;\n  transition: background 0.1s;\n  cursor: pointer;\n}\n.tb-quick-row:hover {\n  background: #f9fafb;\n}\n.tb-quick-row:hover .tb-quick-arr {\n  opacity: 1;\n  transform: translateX(3px);\n}\n.tb-quick-icon {\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.tb-quick-icon mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.tb-quick-label {\n  flex: 1;\n}\n.tb-quick-arr {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #9ca3af;\n  opacity: 0;\n  transition: all 0.15s;\n}\n.tb-drop-notif {\n  width: 300px;\n}\n.tb-notif-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  text-decoration: none;\n  color: #374151;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 4%, white);\n  transition: background 0.1s;\n  cursor: pointer;\n}\n.tb-notif-row:hover {\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 8%, white);\n}\n.tb-notif-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.tb-notif-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--cover-color, var(--primary));\n}\n.tb-notif-body {\n  flex: 1;\n  min-width: 0;\n}\n.tb-notif-text {\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 13px;\n  color: #111827;\n  margin: 0 0 2px;\n}\n.tb-notif-sub {\n  font-size: 11px;\n  color: #9ca3af;\n}\n.tb-notif-arr {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.tb-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  padding: 28px 16px;\n  color: #d1d5db;\n}\n.tb-empty mat-icon {\n  font-size: 38px;\n  width: 38px;\n  height: 38px;\n}\n.tb-empty p {\n  font-size: 13px;\n  margin: 0;\n  color: #9ca3af;\n}\n.tb-drop-user {\n  width: 230px;\n}\n.tb-user-head {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 16px;\n}\n.tb-user-avatar-lg {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.tb-user-avatar-lg img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 10px;\n}\n.tb-user-avatar-lg span {\n  font-size: 22px;\n  line-height: 1;\n}\n.tb-user-head-info {\n  min-width: 0;\n}\n.tb-user-hname {\n  font-family: var(--font-display);\n  font-weight: 800;\n  font-size: 14px;\n  color: #111827;\n  margin: 0 0 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 150px;\n}\n.tb-user-hslug {\n  font-size: 12px;\n  color: #9ca3af;\n  margin: 0;\n}\n.tb-menu-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 16px;\n  color: #374151;\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: 13px;\n  text-decoration: none;\n  transition: background 0.1s;\n  cursor: pointer;\n  background: transparent;\n  border: none;\n  width: 100%;\n  box-sizing: border-box;\n  text-align: left;\n}\n.tb-menu-item mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #9ca3af;\n  flex-shrink: 0;\n}\n.tb-menu-item:hover {\n  background: #f9fafb;\n}\n.tb-menu-item:hover mat-icon {\n  color: var(--cover-color, var(--primary));\n}\n.tb-ext {\n  margin-left: auto;\n  font-size: 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  color: #d1d5db !important;\n}\n.tb-logout {\n  color: #ef4444;\n}\n.tb-logout mat-icon {\n  color: #fca5a5;\n}\n.tb-logout:hover {\n  background: #fef2f2;\n}\n.tb-logout:hover mat-icon {\n  color: #ef4444;\n}\n@media (max-width: 768px) {\n  :host {\n    display: none;\n  }\n}\n.tb-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 199;\n  background: transparent;\n  cursor: default;\n}\n/*# sourceMappingURL=topbar.component.css.map */\n'] }]
  }], null, { coverColor: [{ type: Input, args: [{ isSignal: true, alias: "coverColor", required: false }] }], isAdmin: [{ type: Input, args: [{ isSignal: true, alias: "isAdmin", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopbarComponent, { className: "TopbarComponent", filePath: "src/app/shared/topbar/topbar.component.ts", lineNumber: 25 });
})();

// src/app/shared/public-topbar/public-topbar.component.ts
function PublicTopbarComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 15);
    \u0275\u0275listener("error", function PublicTopbarComponent_Conditional_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", (tmp_1_0 = ctx_r1.cartService.company()) == null ? null : tmp_1_0.logo)("alt", (tmp_2_0 = ctx_r1.cartService.company()) == null ? null : tmp_2_0.name);
  }
}
function PublicTopbarComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cartService.company()?.logo || "\u{1F3EA}");
  }
}
function PublicTopbarComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function PublicTopbarComponent_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.contactWhatsApp());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 17);
    \u0275\u0275element(2, "path", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4, "WhatsApp");
    \u0275\u0275elementEnd()();
  }
}
function PublicTopbarComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cartCount());
  }
}
function PublicTopbarComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", ctx_r1.cartCount(), " article", ctx_r1.cartCount() > 1 ? "s" : "", " ");
  }
}
function PublicTopbarComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Panier ");
  }
}
var PublicTopbarComponent = class _PublicTopbarComponent {
  constructor() {
    this.coverColor = input(
      "",
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cartService = inject(CartService);
    this.drawerService = inject(CartDrawerService);
    this.router = inject(Router);
    this.cartCount = toSignal(this.cartService.items$.pipe(map((i) => i.length)), { initialValue: 0 });
    this.url$ = toSignal(this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map((e) => e.urlAfterRedirects)), { initialValue: this.router.url });
    this.isCartPage = computed(
      () => (this.url$() ?? "").startsWith("/cart"),
      ...ngDevMode ? [{ debugName: "isCartPage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentCategory = computed(
      () => {
        const id = this.cartService.selectedCategoryId();
        if (!id)
          return null;
        return this.cartService.categories().find((c) => c.id === id) ?? null;
      },
      ...ngDevMode ? [{ debugName: "currentCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.crumbLabel = computed(
      () => {
        if (this.isCartPage())
          return "Mon Panier";
        return this.currentCategory()?.name ?? "Tous les produits";
      },
      ...ngDevMode ? [{ debugName: "crumbLabel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.crumbIcon = computed(
      () => {
        if (this.isCartPage())
          return "shopping_cart";
        return this.currentCategory()?.icon ?? "store";
      },
      ...ngDevMode ? [{ debugName: "crumbIcon" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  openCart() {
    if (window.innerWidth > 768) {
      this.drawerService.open();
    } else {
      this.router.navigate(["/cart"]);
    }
  }
  contactWhatsApp() {
    const co = this.cartService.company();
    if (!co)
      return;
    const phone = co.fullPhone ?? co.phone;
    const msg = encodeURIComponent("Bonjour, je viens de votre boutique en ligne");
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  }
  isUrl(v) {
    return !!v && (v.startsWith("http") || v.startsWith("data:"));
  }
  onImgError(e) {
    e.target.style.display = "none";
  }
  static {
    this.\u0275fac = function PublicTopbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PublicTopbarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PublicTopbarComponent, selectors: [["app-public-topbar"]], inputs: { coverColor: [1, "coverColor"] }, decls: 23, vars: 11, consts: [[1, "pub-topbar"], ["aria-label", "Navigation boutique", 1, "pub-breadcrumb"], [1, "pub-shop-logo"], [3, "src", "alt"], [1, "pub-logo-emoji"], [1, "pub-crumb", "pub-crumb-shop"], [1, "pub-crumb-sep"], [1, "pub-crumb", "pub-crumb-active"], [1, "pub-crumb-icon"], [1, "pub-actions"], ["matRipple", "", 1, "pub-btn", "pub-wa"], ["matRipple", "", 1, "pub-btn", "pub-cart", 3, "click"], [1, "pub-cart-icon-wrap"], [1, "pub-badge"], [1, "pub-btn-label"], [3, "error", "src", "alt"], ["matRipple", "", 1, "pub-btn", "pub-wa", 3, "click"], ["viewBox", "0 0 32 32", "xmlns", "http://www.w3.org/2000/svg", 1, "pub-wa-logo"], ["d", "M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.822 6.51L4 29l7.695-1.793A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22a9.94 9.94 0 0 1-5.09-1.396l-.364-.216-4.566 1.064 1.088-4.44-.237-.373A9.96 9.96 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.47-7.47c-.3-.15-1.77-.873-2.044-.972-.273-.1-.472-.15-.67.15-.2.298-.772.972-.946 1.17-.174.2-.348.224-.647.075-.3-.15-1.265-.466-2.41-1.485-.89-.794-1.491-1.774-1.665-2.073-.175-.3-.019-.462.131-.61.135-.134.3-.35.45-.524.15-.175.2-.3.3-.498.1-.2.05-.374-.025-.524-.075-.15-.67-1.614-.917-2.21-.242-.58-.488-.5-.67-.51l-.57-.01c-.2 0-.524.075-.798.374-.273.3-1.04 1.017-1.04 2.48s1.065 2.877 1.213 3.075c.15.2 2.096 3.2 5.077 4.487.71.307 1.263.49 1.695.627.712.227 1.36.195 1.872.118.571-.085 1.77-.724 2.02-1.422.248-.698.248-1.297.174-1.422-.075-.124-.273-.2-.572-.348z", "fill", "currentColor"]], template: function PublicTopbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "nav", 1)(2, "div", 2);
        \u0275\u0275conditionalCreate(3, PublicTopbarComponent_Conditional_3_Template, 1, 2, "img", 3)(4, PublicTopbarComponent_Conditional_4_Template, 2, 1, "span", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 5);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "mat-icon", 6);
        \u0275\u0275text(8, "chevron_right");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 7)(10, "mat-icon", 8);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd();
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 9);
        \u0275\u0275conditionalCreate(14, PublicTopbarComponent_Conditional_14_Template, 5, 0, "button", 10);
        \u0275\u0275elementStart(15, "button", 11);
        \u0275\u0275listener("click", function PublicTopbarComponent_Template_button_click_15_listener() {
          return ctx.openCart();
        });
        \u0275\u0275elementStart(16, "div", 12)(17, "mat-icon");
        \u0275\u0275text(18, "shopping_cart");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(19, PublicTopbarComponent_Conditional_19_Template, 2, 1, "span", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "span", 14);
        \u0275\u0275conditionalCreate(21, PublicTopbarComponent_Conditional_21_Template, 1, 2)(22, PublicTopbarComponent_Conditional_22_Template, 1, 0);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        let tmp_1_0;
        \u0275\u0275styleProp("--%NS%cover-color", ctx.coverColor());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isUrl((tmp_1_0 = ctx.cartService.company()) == null ? null : tmp_1_0.logo) ? 3 : 4);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.cartService.company()?.name ?? "Boutique", " ");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.crumbIcon());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.crumbLabel(), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.cartService.company()?.phone || ctx.cartService.company()?.fullPhone ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("pub-cart-filled", ctx.cartCount() > 0);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.cartCount() > 0 ? 19 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.cartCount() > 0 ? 21 : 22);
      }
    }, dependencies: [MatIconModule, MatIcon, MatRippleModule, MatRipple], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.pub-topbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: var(--%NS%ticker-h, 0);\n  z-index: 200;\n  height: 64px;\n  background: #ffffff;\n  border-bottom: 1px solid #f3f4f6;\n  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  gap: 16px;\n  flex-shrink: 0;\n}\n.pub-breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n}\n.pub-shop-logo[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.pub-shop-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 9px;\n}\n.pub-shop-logo[_ngcontent-%COMP%]   .pub-logo-emoji[_ngcontent-%COMP%] {\n  font-size: 18px;\n  line-height: 1;\n}\n.pub-crumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-family: var(--%NS%font-display);\n  white-space: nowrap;\n}\n.pub-crumb-shop[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #6b7280;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 160px;\n}\n.pub-crumb-sep[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.pub-crumb-active[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 200px;\n}\n.pub-crumb-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: var(--%NS%cover-color, var(--%NS%primary));\n  flex-shrink: 0;\n}\n.pub-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n}\n.pub-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 14px;\n  border-radius: 10px;\n  border: 1.5px solid #e5e7eb;\n  background: #ffffff;\n  cursor: pointer;\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 13px;\n  text-decoration: none;\n  transition: all 0.15s;\n  white-space: nowrap;\n}\n.pub-btn[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.pub-wa[_ngcontent-%COMP%] {\n  color: #25D366;\n  border-color: rgba(37, 211, 102, 0.35);\n  background: rgba(37, 211, 102, 0.06);\n}\n.pub-wa[_ngcontent-%COMP%]   .pub-wa-logo[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.pub-wa[_ngcontent-%COMP%]:hover {\n  background: rgba(37, 211, 102, 0.12);\n  border-color: rgba(37, 211, 102, 0.6);\n}\n.pub-cart[_ngcontent-%COMP%] {\n  position: relative;\n  color: #374151;\n  border-color: #e5e7eb;\n}\n.pub-cart[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #6b7280;\n}\n.pub-cart.pub-cart-filled[_ngcontent-%COMP%] {\n  border-color: var(--%NS%cover-color, var(--%NS%primary));\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 8%, white);\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.pub-cart.pub-cart-filled[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.pub-cart.pub-cart-filled[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 14%, white);\n}\n.pub-cart-icon-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.pub-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -6px;\n  right: -8px;\n  min-width: 17px;\n  height: 17px;\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n  border: 2px solid #fff;\n  pointer-events: none;\n}\n@media (max-width: 900px) {\n  .pub-btn-label[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .pub-btn[_ngcontent-%COMP%] {\n    padding: 8px 10px;\n  }\n  .pub-crumb-shop[_ngcontent-%COMP%] {\n    max-width: 100px;\n  }\n  .pub-crumb-active[_ngcontent-%COMP%] {\n    max-width: 120px;\n  }\n}\n@media (max-width: 768px) {\n  .pub-topbar[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=public-topbar.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PublicTopbarComponent, [{
    type: Component,
    args: [{ selector: "app-public-topbar", standalone: true, imports: [MatIconModule, MatRippleModule], changeDetection: ChangeDetectionStrategy.Eager, template: `<header class="pub-topbar" [style.--cover-color]="coverColor()">\r
\r
  <!-- \u2500\u2500 Breadcrumb \u2500\u2500 -->\r
  <nav class="pub-breadcrumb" aria-label="Navigation boutique">\r
    <div class="pub-shop-logo">\r
      @if (isUrl($safeNavigationMigration(cartService.company()?.logo))) {\r
        <img [src]="$safeNavigationMigration(cartService.company()?.logo)"\r
             [alt]="$safeNavigationMigration(cartService.company()?.name)"\r
             (error)="onImgError($event)" />\r
      } @else {\r
        <span class="pub-logo-emoji">{{ cartService.company()?.logo || '\u{1F3EA}' }}</span>\r
      }\r
    </div>\r
    <span class="pub-crumb pub-crumb-shop">\r
      {{ cartService.company()?.name ?? 'Boutique' }}\r
    </span>\r
    <mat-icon class="pub-crumb-sep">chevron_right</mat-icon>\r
    <span class="pub-crumb pub-crumb-active">\r
      <mat-icon class="pub-crumb-icon">{{ crumbIcon() }}</mat-icon>\r
      {{ crumbLabel() }}\r
    </span>\r
  </nav>\r
\r
  <!-- \u2500\u2500 Right actions \u2500\u2500 -->\r
  <div class="pub-actions">\r
\r
    <!-- WhatsApp -->\r
    @if (cartService.company()?.phone || cartService.company()?.fullPhone) {\r
      <button class="pub-btn pub-wa" (click)="contactWhatsApp()" matRipple>\r
        <svg class="pub-wa-logo" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\r
          <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.822 6.51L4 29l7.695-1.793A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22a9.94 9.94 0 0 1-5.09-1.396l-.364-.216-4.566 1.064 1.088-4.44-.237-.373A9.96 9.96 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.47-7.47c-.3-.15-1.77-.873-2.044-.972-.273-.1-.472-.15-.67.15-.2.298-.772.972-.946 1.17-.174.2-.348.224-.647.075-.3-.15-1.265-.466-2.41-1.485-.89-.794-1.491-1.774-1.665-2.073-.175-.3-.019-.462.131-.61.135-.134.3-.35.45-.524.15-.175.2-.3.3-.498.1-.2.05-.374-.025-.524-.075-.15-.67-1.614-.917-2.21-.242-.58-.488-.5-.67-.51l-.57-.01c-.2 0-.524.075-.798.374-.273.3-1.04 1.017-1.04 2.48s1.065 2.877 1.213 3.075c.15.2 2.096 3.2 5.077 4.487.71.307 1.263.49 1.695.627.712.227 1.36.195 1.872.118.571-.085 1.77-.724 2.02-1.422.248-.698.248-1.297.174-1.422-.075-.124-.273-.2-.572-.348z" fill="currentColor"/>\r
        </svg>\r
        <span class="pub-btn-label">WhatsApp</span>\r
      </button>\r
    }\r
\r
    <!-- Cart -->\r
    <button class="pub-btn pub-cart" matRipple\r
            (click)="openCart()"\r
            [class.pub-cart-filled]="cartCount() > 0">\r
      <div class="pub-cart-icon-wrap">\r
        <mat-icon>shopping_cart</mat-icon>\r
        @if (cartCount() > 0) {\r
          <span class="pub-badge">{{ cartCount() }}</span>\r
        }\r
      </div>\r
      <span class="pub-btn-label">\r
        @if (cartCount() > 0) {\r
          {{ cartCount() }} article{{ cartCount() > 1 ? 's' : '' }}\r
        } @else {\r
          Panier\r
        }\r
      </span>\r
    </button>\r
\r
  </div>\r
</header>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/public-topbar/public-topbar.component.scss */\n:host {\n  display: block;\n}\n.pub-topbar {\n  position: sticky;\n  top: var(--ticker-h, 0);\n  z-index: 200;\n  height: 64px;\n  background: #ffffff;\n  border-bottom: 1px solid #f3f4f6;\n  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  gap: 16px;\n  flex-shrink: 0;\n}\n.pub-breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n}\n.pub-shop-logo {\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.pub-shop-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 9px;\n}\n.pub-shop-logo .pub-logo-emoji {\n  font-size: 18px;\n  line-height: 1;\n}\n.pub-crumb {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-family: var(--font-display);\n  white-space: nowrap;\n}\n.pub-crumb-shop {\n  font-size: 13px;\n  font-weight: 700;\n  color: #6b7280;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 160px;\n}\n.pub-crumb-sep {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #d1d5db;\n  flex-shrink: 0;\n}\n.pub-crumb-active {\n  font-size: 15px;\n  font-weight: 800;\n  color: #111827;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 200px;\n}\n.pub-crumb-icon {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n  color: var(--cover-color, var(--primary));\n  flex-shrink: 0;\n}\n.pub-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n}\n.pub-btn {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 14px;\n  border-radius: 10px;\n  border: 1.5px solid #e5e7eb;\n  background: #ffffff;\n  cursor: pointer;\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 13px;\n  text-decoration: none;\n  transition: all 0.15s;\n  white-space: nowrap;\n}\n.pub-btn:hover {\n  background: #f9fafb;\n  border-color: #d1d5db;\n}\n.pub-wa {\n  color: #25D366;\n  border-color: rgba(37, 211, 102, 0.35);\n  background: rgba(37, 211, 102, 0.06);\n}\n.pub-wa .pub-wa-logo {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.pub-wa:hover {\n  background: rgba(37, 211, 102, 0.12);\n  border-color: rgba(37, 211, 102, 0.6);\n}\n.pub-cart {\n  position: relative;\n  color: #374151;\n  border-color: #e5e7eb;\n}\n.pub-cart mat-icon {\n  font-size: 20px;\n  color: #6b7280;\n}\n.pub-cart.pub-cart-filled {\n  border-color: var(--cover-color, var(--primary));\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 8%, white);\n  color: var(--cover-color, var(--primary));\n}\n.pub-cart.pub-cart-filled mat-icon {\n  color: var(--cover-color, var(--primary));\n}\n.pub-cart.pub-cart-filled:hover {\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 14%, white);\n}\n.pub-cart-icon-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.pub-badge {\n  position: absolute;\n  top: -6px;\n  right: -8px;\n  min-width: 17px;\n  height: 17px;\n  background: var(--cover-color, var(--primary));\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n  border: 2px solid #fff;\n  pointer-events: none;\n}\n@media (max-width: 900px) {\n  .pub-btn-label {\n    display: none;\n  }\n  .pub-btn {\n    padding: 8px 10px;\n  }\n  .pub-crumb-shop {\n    max-width: 100px;\n  }\n  .pub-crumb-active {\n    max-width: 120px;\n  }\n}\n@media (max-width: 768px) {\n  .pub-topbar {\n    display: none;\n  }\n}\n/*# sourceMappingURL=public-topbar.component.css.map */\n'] }]
  }], null, { coverColor: [{ type: Input, args: [{ isSignal: true, alias: "coverColor", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PublicTopbarComponent, { className: "PublicTopbarComponent", filePath: "src/app/shared/public-topbar/public-topbar.component.ts", lineNumber: 18 });
})();

// src/app/shared/cart-drawer/cart-drawer.component.ts
var _c03 = () => ({ standalone: true });
var _forTrack02 = ($index, $item) => $item.product.id;
function CartDrawerComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelOrderForm());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "arrow_back");
    \u0275\u0275elementEnd()();
  }
}
function CartDrawerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" \xC9tape 2 sur 2 \xB7 commande chez ", ctx_r1.company()?.name, " ");
  }
}
function CartDrawerComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate3(" ", ctx_r1.unitCount(), " article", ctx_r1.unitCount() > 1 ? "s" : "", " \xB7 ", ctx_r1.company()?.name, " ");
  }
}
function CartDrawerComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.company()?.name, " ");
  }
}
function CartDrawerComponent_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearCart());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("confirm", ctx_r1.confirmClear());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.confirmClear() ? "warning_amber" : "delete_sweep");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.confirmClear() ? "Confirmer ?" : "Vider", " ");
  }
}
function CartDrawerComponent_Conditional_0_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 12)(2, "span", 13)(3, "mat-icon");
    \u0275\u0275text(4, "shopping_cart");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6, "Votre panier est vide");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8, "Parcourez la boutique et ajoutez vos produits pr\xE9f\xE9r\xE9s pour passer commande.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 14);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_15_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.drawerService.close());
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " Continuer mes achats ");
    \u0275\u0275elementEnd()()();
  }
}
function CartDrawerComponent_Conditional_0_Conditional_16_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-cart-line", 25);
    \u0275\u0275listener("increment", function CartDrawerComponent_Conditional_0_Conditional_16_For_3_Template_app_cart_line_increment_0_listener() {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateQty(item_r8.product.id, 1));
    })("decrement", function CartDrawerComponent_Conditional_0_Conditional_16_For_3_Template_app_cart_line_decrement_0_listener() {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.updateQty(item_r8.product.id, -1));
    })("removed", function CartDrawerComponent_Conditional_0_Conditional_16_For_3_Template_app_cart_line_removed_0_listener() {
      const item_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.remove(item_r8.product.id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275property("item", item_r8);
  }
}
function CartDrawerComponent_Conditional_0_Conditional_16_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19)(1, "span");
    \u0275\u0275text(2, "\xC9conomies");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u2212", ctx_r1.formatPrice(ctx_r1.savings()));
  }
}
function CartDrawerComponent_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 15);
    \u0275\u0275repeaterCreate(2, CartDrawerComponent_Conditional_0_Conditional_16_For_3_Template, 1, 1, "app-cart-line", 16, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 17)(5, "p", 18)(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, CartDrawerComponent_Conditional_0_Conditional_16_Conditional_10_Template, 5, 1, "p", 19);
    \u0275\u0275elementStart(11, "div", 20)(12, "span");
    \u0275\u0275text(13, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "p", 21)(17, "mat-icon");
    \u0275\u0275text(18, "info_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, " Les frais de livraison \xE9ventuels sont \xE0 convenir avec la boutique. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "footer", 22)(21, "button", 14);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_16_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.orderViaWhatsApp());
    });
    \u0275\u0275text(22, " Passer la commande ");
    \u0275\u0275elementStart(23, "span", 23);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "button", 24);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_16_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.drawerService.close());
    });
    \u0275\u0275text(26, "Continuer mes achats");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.cartItems());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("Sous-total (", ctx_r1.unitCount(), " article", ctx_r1.unitCount() > 1 ? "s" : "", ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getTotal() + ctx_r1.savings()));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.savings() > 0 ? 10 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getTotal()));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getTotal()));
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "Indiquez votre nom (2 caract\xE8res minimum)");
    \u0275\u0275elementEnd();
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "Num\xE9ro invalide pour le pays s\xE9lectionn\xE9");
    \u0275\u0275elementEnd();
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_33_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1, "Indiquez votre quartier ou un point de rep\xE8re");
    \u0275\u0275elementEnd();
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 45);
    \u0275\u0275text(1, "Quartier et point de rep\xE8re");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 31)(3, "mat-icon");
    \u0275\u0275text(4, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 46);
    \u0275\u0275listener("input", function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_33_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.deliveryAddress.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_33_Conditional_6_Template, 2, 0, "span", 33);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("invalid", ctx_r1.submitted() && !ctx_r1.isAddressValid);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.deliveryAddress());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.submitted() && !ctx_r1.isAddressValid ? 6 : -1);
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "mat-icon");
    \u0275\u0275text(2, "error_outline");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.orderService.submitError(), " ");
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 47);
    \u0275\u0275text(1, " Envoi en cours\u2026 ");
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 48);
    \u0275\u0275element(1, "path", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Confirmer la commande ");
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "span", 23);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getTotal()));
  }
}
function CartDrawerComponent_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 26)(2, "mat-icon");
    \u0275\u0275text(3, "shopping_bag");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 28);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_17_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelOrderForm());
    });
    \u0275\u0275text(9, "Modifier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "form", 29);
    \u0275\u0275listener("submit", function CartDrawerComponent_Conditional_0_Conditional_17_Template_form_submit_10_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.submitOrder());
    });
    \u0275\u0275elementStart(11, "label", 30);
    \u0275\u0275text(12, "Nom complet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 31)(14, "mat-icon");
    \u0275\u0275text(15, "badge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 32);
    \u0275\u0275listener("input", function CartDrawerComponent_Conditional_0_Conditional_17_Template_input_input_16_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.customerName.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_17_Template, 2, 0, "span", 33);
    \u0275\u0275elementStart(18, "span", 34);
    \u0275\u0275text(19, "Num\xE9ro WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "app-phone-input", 35);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ngModelChange", function CartDrawerComponent_Conditional_0_Conditional_17_Template_app_phone_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onPhoneChange($event));
    })("countryCodeChange", function CartDrawerComponent_Conditional_0_Conditional_17_Template_app_phone_input_countryCodeChange_20_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.countryCode.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_21_Template, 2, 0, "span", 33);
    \u0275\u0275elementStart(22, "span", 34);
    \u0275\u0275text(23, "R\xE9ception");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 36)(25, "button", 37);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_17_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deliveryMode.set("delivery"));
    });
    \u0275\u0275elementStart(26, "mat-icon");
    \u0275\u0275text(27, "two_wheeler");
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Livraison ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 37);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_17_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deliveryMode.set("pickup"));
    });
    \u0275\u0275elementStart(30, "mat-icon");
    \u0275\u0275text(31, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275text(32, " Retrait en boutique ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(33, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_33_Template, 7, 4);
    \u0275\u0275elementStart(34, "label", 38);
    \u0275\u0275text(35, "Note ");
    \u0275\u0275elementStart(36, "small");
    \u0275\u0275text(37, "(optionnel)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 31)(39, "mat-icon");
    \u0275\u0275text(40, "edit_note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 39);
    \u0275\u0275listener("input", function CartDrawerComponent_Conditional_0_Conditional_17_Template_input_input_41_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.customerNote.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "input", 40);
    \u0275\u0275listener("input", function CartDrawerComponent_Conditional_0_Conditional_17_Template_input_input_42_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.honeypot.set($event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(43, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_43_Template, 4, 1, "div", 41);
    \u0275\u0275element(44, "button", 42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "footer", 22)(46, "button", 43);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Conditional_17_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.submitOrder());
    });
    \u0275\u0275conditionalCreate(47, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_47_Template, 2, 0)(48, CartDrawerComponent_Conditional_0_Conditional_17_Conditional_48_Template, 5, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "p", 44)(50, "mat-icon");
    \u0275\u0275text(51, "lock");
    \u0275\u0275elementEnd();
    \u0275\u0275text(52, " Vos donn\xE9es servent uniquement \xE0 traiter votre commande. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", ctx_r1.unitCount(), " article", ctx_r1.unitCount() > 1 ? "s" : "", " \xB7 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatPrice(ctx_r1.getTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275classProp("invalid", ctx_r1.submitted() && ctx_r1.customerName().trim().length < 2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.customerName());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.submitted() && ctx_r1.customerName().trim().length < 2 ? 17 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.customerPhone())("ngModelOptions", \u0275\u0275pureFunction0(23, _c03))("defaultDialCode", (tmp_9_0 = ctx_r1.company()) == null ? null : tmp_9_0.countryCode);
    \u0275\u0275control();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.submitted() && !ctx_r1.isPhoneValid ? 21 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.deliveryMode() === "delivery");
    \u0275\u0275attribute("aria-checked", ctx_r1.deliveryMode() === "delivery");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.deliveryMode() === "pickup");
    \u0275\u0275attribute("aria-checked", ctx_r1.deliveryMode() === "pickup");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.deliveryMode() === "delivery" ? 33 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("value", ctx_r1.customerNote());
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.honeypot());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.orderService.submitError() ? 43 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.orderService.submitting());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.orderService.submitting() ? 47 : 48);
  }
}
function CartDrawerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.drawerService.close());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "aside", 1)(2, "header", 2);
    \u0275\u0275conditionalCreate(3, CartDrawerComponent_Conditional_0_Conditional_3_Template, 3, 0, "button", 3);
    \u0275\u0275elementStart(4, "div", 4)(5, "h2", 5);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 6);
    \u0275\u0275conditionalCreate(8, CartDrawerComponent_Conditional_0_Conditional_8_Template, 1, 1)(9, CartDrawerComponent_Conditional_0_Conditional_9_Template, 1, 3)(10, CartDrawerComponent_Conditional_0_Conditional_10_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, CartDrawerComponent_Conditional_0_Conditional_11_Template, 4, 4, "button", 7);
    \u0275\u0275elementStart(12, "button", 8);
    \u0275\u0275listener("click", function CartDrawerComponent_Conditional_0_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.drawerService.close());
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(15, CartDrawerComponent_Conditional_0_Conditional_15_Template, 13, 0, "div", 9)(16, CartDrawerComponent_Conditional_0_Conditional_16_Template, 27, 6)(17, CartDrawerComponent_Conditional_0_Conditional_17_Template, 53, 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r1.company()?.coverColor)("--%NS%ck-on-accent", ctx_r1.onAccent())("--%NS%ck-accent-text", ctx_r1.accentText());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.showOrderForm() ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.showOrderForm() ? "Vos coordonn\xE9es" : "Mon panier");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.showOrderForm() ? 8 : ctx_r1.cartItems().length ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.cartItems().length > 0 && !ctx_r1.showOrderForm() ? 11 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.cartItems().length === 0 ? 15 : !ctx_r1.showOrderForm() ? 16 : 17);
  }
}
var CLEAR_CONFIRM_MS = 3e3;
var CartDrawerComponent = class _CartDrawerComponent {
  constructor() {
    this.drawerService = inject(CartDrawerService);
    this.cartService = inject(CartService);
    this.orderService = inject(OrderService);
    this.snackBar = inject(MatSnackBar);
    this.cartItems = toSignal(this.cartService.items$, { initialValue: [] });
    this.company = this.cartService.company;
    this.showOrderForm = signal(
      false,
      ...ngDevMode ? [{ debugName: "showOrderForm" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.customerName = signal(
      "",
      ...ngDevMode ? [{ debugName: "customerName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.customerPhone = signal(
      "",
      ...ngDevMode ? [{ debugName: "customerPhone" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.countryCode = signal(
      this.cartService.company()?.countryCode || "226",
      ...ngDevMode ? [{ debugName: "countryCode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.customerNote = signal(
      "",
      ...ngDevMode ? [{ debugName: "customerNote" }] : (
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
    this.honeypot = signal(
      "",
      ...ngDevMode ? [{ debugName: "honeypot" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deliveryMode = signal(
      "delivery",
      ...ngDevMode ? [{ debugName: "deliveryMode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.deliveryAddress = signal(
      "",
      ...ngDevMode ? [{ debugName: "deliveryAddress" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.unitCount = computed(
      () => cartUnitCount(this.cartItems()),
      ...ngDevMode ? [{ debugName: "unitCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.savings = computed(
      () => cartSavings(this.cartItems()),
      ...ngDevMode ? [{ debugName: "savings" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.onAccent = computed(
      () => readableTextOn(this.company()?.coverColor || "#008060"),
      ...ngDevMode ? [{ debugName: "onAccent" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.accentText = computed(
      () => {
        const color = this.company()?.coverColor || "#008060";
        return this.onAccent() === "#ffffff" ? color : `color-mix(in srgb, ${color} 45%, #000)`;
      },
      ...ngDevMode ? [{ debugName: "accentText" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.confirmClear = signal(
      false,
      ...ngDevMode ? [{ debugName: "confirmClear" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onPhoneChange(val) {
    this.customerPhone.set(val);
    this.submitted.set(false);
  }
  get isPhoneValid() {
    return isValidPhone(this.countryCode(), this.customerPhone());
  }
  /** En livraison, un quartier ou repère est indispensable : les adresses postales sont rares. */
  get isAddressValid() {
    return this.deliveryMode() === "pickup" || this.deliveryAddress().trim().length >= 3;
  }
  get formValid() {
    return this.customerName().trim().length >= 2 && this.isPhoneValid && this.isAddressValid;
  }
  getTotal() {
    return this.cartItems().reduce((s, i) => s + i.product.price * i.quantity, 0);
  }
  formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  updateQty(productId, delta) {
    const cur = this.cartService.getItemQuantity(productId);
    this.cartService.updateQuantity(productId, cur + delta);
  }
  remove(productId) {
    this.cartService.removeProduct(productId);
  }
  clearCart() {
    if (!this.confirmClear()) {
      this.confirmClear.set(true);
      clearTimeout(this.clearTimer);
      this.clearTimer = setTimeout(() => this.confirmClear.set(false), CLEAR_CONFIRM_MS);
      return;
    }
    clearTimeout(this.clearTimer);
    this.confirmClear.set(false);
    this.cartService.clearCart();
    this.cancelOrderForm();
  }
  ngOnDestroy() {
    clearTimeout(this.clearTimer);
  }
  orderViaWhatsApp() {
    this.showOrderForm.set(true);
  }
  cancelOrderForm() {
    this.showOrderForm.set(false);
    this.orderService.submitError.set(null);
  }
  submitOrder() {
    this.submitted.set(true);
    const company = this.cartService.company();
    const items = this.cartItems();
    if (!company || items.length === 0 || !this.formValid)
      return;
    this.orderService.checkout(items, company, {
      customerName: this.customerName().trim(),
      customerPhone: this.countryCode() + this.customerPhone(),
      note: this.customerNote(),
      deliveryMode: this.deliveryMode(),
      deliveryAddress: this.deliveryAddress(),
      website: this.honeypot()
    }).subscribe((outcome) => {
      if (outcome.status === "rejected")
        return;
      this.snack(outcome.status === "saved" ? `\u2705 Commande ${outcome.reference} enregistr\xE9e` : "\u{1F4F6} Connexion faible : commande gard\xE9e sur cet appareil, elle sera envoy\xE9e automatiquement");
      this.cartService.clearCart();
      this.showOrderForm.set(false);
      this.drawerService.close();
    });
  }
  snack(msg) {
    this.snackBar.open(msg, "", { duration: 4e3, horizontalPosition: "center", verticalPosition: "top" });
  }
  static {
    this.\u0275fac = function CartDrawerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CartDrawerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartDrawerComponent, selectors: [["app-cart-drawer"]], decls: 1, vars: 1, consts: [["aria-hidden", "true", 1, "cd-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "cd-title", 1, "cd-panel"], [1, "cd-header"], ["type", "button", "aria-label", "Retour au panier", 1, "cd-icon-btn"], [1, "cd-heading"], ["id", "cd-title", 1, "cd-title"], [1, "cd-subtitle"], ["type", "button", 1, "cd-clear", 3, "confirm"], ["type", "button", "aria-label", "Fermer le panier", 1, "cd-icon-btn", 3, "click"], [1, "cd-body"], ["type", "button", "aria-label", "Retour au panier", 1, "cd-icon-btn", 3, "click"], ["type", "button", 1, "cd-clear", 3, "click"], [1, "ck-empty"], [1, "ck-empty-icon"], ["type", "button", 1, "ck-btn", "ck-btn--primary", 3, "click"], [1, "ck-lines"], [3, "item"], [1, "ck-summary"], [1, "ck-summary-row"], [1, "ck-summary-row", "ck-summary-row--save"], [1, "ck-summary-total"], [1, "ck-note"], [1, "cd-footer"], [1, "ck-btn-total"], ["type", "button", 1, "ck-link", "cd-continue", 3, "click"], [3, "increment", "decrement", "removed", "item"], [1, "ck-recap"], [1, "ck-recap-text"], ["type", "button", 1, "ck-link", 3, "click"], ["novalidate", "", 1, "ck-form", 3, "submit"], ["for", "cd-name", 1, "ck-label"], [1, "ck-field"], ["id", "cd-name", "type", "text", "placeholder", "Ex : Aminata Traor\xE9", "autocomplete", "name", 3, "input", "value"], [1, "ck-error"], [1, "ck-label"], [3, "ngModelChange", "countryCodeChange", "ngModel", "ngModelOptions", "defaultDialCode"], ["role", "radiogroup", "aria-label", "Mode de r\xE9ception", 1, "delivery-toggle"], ["type", "button", "role", "radio", 1, "delivery-option", 3, "click"], ["for", "cd-note", 1, "ck-label"], ["id", "cd-note", "type", "text", "placeholder", "Heure souhait\xE9e, pr\xE9cisions\u2026", 3, "input", "value"], ["type", "text", "name", "website", "tabindex", "-1", "autocomplete", "off", "aria-hidden", "true", 1, "hp-field", 3, "input", "value"], ["role", "alert", 1, "ck-alert"], ["type", "submit", "hidden", "", "aria-hidden", "true", "tabindex", "-1"], ["type", "button", 1, "ck-btn", "ck-btn--wa", 3, "click", "disabled"], [1, "ck-privacy"], ["for", "cd-input-address", 1, "ck-label"], ["id", "cd-input-address", "type", "text", "maxlength", "200", "placeholder", "Ex : Patte d'Oie, pr\xE8s de la pharmacie", "autocomplete", "street-address", 3, "input", "value"], ["diameter", "20", "strokeWidth", "3"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true"], ["d", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"]], template: function CartDrawerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, CartDrawerComponent_Conditional_0_Template, 18, 11);
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.drawerService.isOpen() ? 0 : -1);
      }
    }, dependencies: [MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner, MatRippleModule, FormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, PhoneInputComponent, CartLineComponent], styles: ['@charset "UTF-8";\n\n\n[_nghost-%COMP%] {\n  display: contents;\n}\n.cd-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 500;\n  background: rgba(16, 24, 40, 0.45);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: _ngcontent-%COMP%_cd-fade 0.2s ease;\n}\n.cd-panel[_ngcontent-%COMP%] {\n  --%NS%ck-accent: var(--%NS%cover-color, #008060);\n  --%NS%ck-accent-soft: color-mix(in srgb, var(--%NS%ck-accent) 10%, #fff);\n  --%NS%ck-on-accent: #fff;\n  --%NS%ck-accent-text: var(--%NS%ck-accent);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-summary[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 8px;\n  font-size: 14px;\n  color: #546563;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-summary-row--save[_ngcontent-%COMP%] {\n  color: #1a7f4b;\n  font-weight: 700;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-summary-total[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 12px;\n  margin-top: 10px;\n  padding-top: 12px;\n  border-top: 1px dashed #dfe7e4;\n  font-family: var(--%NS%font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: #1c2b2a;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-summary-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 21px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0 0;\n  font-size: 12.5px;\n  line-height: 1.45;\n  color: #7a8a88;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.cd-panel[_ngcontent-%COMP%] {\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-recap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: var(--%NS%ck-accent-soft);\n  color: #1c2b2a;\n  font-size: 14px;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-recap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ck-accent-text);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-recap[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 900;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-recap-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-link[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  padding: 4px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--%NS%ck-accent-text);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.cd-panel[_ngcontent-%COMP%] {\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-label[_ngcontent-%COMP%] {\n  display: block;\n  margin: 14px 0 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #3a4a48;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #8a9896;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: var(--%NS%input-height, 48px);\n  padding: 0 12px;\n  background: var(--%NS%input-bg, #fff);\n  border: 1px solid var(--%NS%input-border, #c9d6df);\n  border-radius: var(--%NS%input-radius, 8px);\n  transition: var(--%NS%input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%input-icon, #94a3b0);\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--%NS%font-body);\n  font-size: 15px;\n  color: #1c2b2a;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: var(--%NS%input-placeholder, #a3b1bc);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%input-border-hover, #a7bac7);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--%NS%ck-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--%NS%ck-accent) 14%, transparent);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field[_ngcontent-%COMP%]:focus-within   mat-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ck-accent);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-field.invalid[_ngcontent-%COMP%] {\n  border-color: var(--%NS%input-border-error, #d32f2f);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-error[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 6px;\n  font-size: 12.5px;\n  color: #c62828;\n}\n.cd-panel[_ngcontent-%COMP%]   .delivery-option.active[_ngcontent-%COMP%] {\n  border-color: var(--%NS%ck-accent);\n  background: var(--%NS%ck-accent-soft);\n  color: var(--%NS%ck-accent-text);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-top: 14px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #fdecec;\n  color: #8c2a2a;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-alert[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-privacy[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  margin: 8px 0 0;\n  font-size: 12px;\n  color: #8a9896;\n  text-align: center;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-privacy[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.cd-panel[_ngcontent-%COMP%] {\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 52px;\n  padding: 0 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  border: none;\n  border-radius: 14px;\n  font-family: var(--%NS%font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 21px;\n  height: 21px;\n  flex-shrink: 0;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  transform: scale(0.985);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: progress;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--%NS%ck-accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn--primary[_ngcontent-%COMP%] {\n  background: var(--%NS%ck-accent);\n  color: var(--%NS%ck-on-accent);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn--wa[_ngcontent-%COMP%] {\n  background: #25d366;\n  color: #fff;\n  box-shadow: 0 10px 22px -12px rgba(18, 140, 126, 0.9);\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn--ghost[_ngcontent-%COMP%] {\n  min-height: 46px;\n  background: #fff;\n  color: #3a4a48;\n  border: 1px solid #dfe7e4;\n  font-size: 14.5px;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-btn-total[_ngcontent-%COMP%] {\n  margin-left: auto;\n  padding-left: 12px;\n  border-left: 1px solid rgba(255, 255, 255, 0.35);\n  white-space: nowrap;\n}\n.cd-panel[_ngcontent-%COMP%] {\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 48px 24px;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.cd-panel[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-family: var(--%NS%font-display);\n  font-size: 19px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 22px;\n  max-width: 32ch;\n  font-size: 14px;\n  line-height: 1.55;\n  color: #627371;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-empty[_ngcontent-%COMP%]   .ck-btn[_ngcontent-%COMP%] {\n  width: auto;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-empty-icon[_ngcontent-%COMP%] {\n  width: 88px;\n  height: 88px;\n  margin-bottom: 18px;\n  border-radius: 50%;\n  background: var(--%NS%ck-accent-soft);\n  color: var(--%NS%ck-accent-text);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-empty-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 42px;\n  width: 42px;\n  height: 42px;\n}\n.cd-panel[_ngcontent-%COMP%]   .ck-lines[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.cd-panel[_ngcontent-%COMP%] {\n  position: fixed;\n  z-index: 501;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  width: 440px;\n  max-width: 100vw;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #f6f8f7;\n  font-family: var(--%NS%font-body);\n  box-shadow: -16px 0 48px -12px rgba(16, 24, 40, 0.35);\n  animation: _ngcontent-%COMP%_cd-slide 0.3s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.cd-header[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 16px 14px 20px;\n  background: #fff;\n  border-bottom: 1px solid #e6ece9;\n}\n.cd-heading[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.cd-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--%NS%font-display);\n  font-size: 19px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cd-subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: #7a8a88;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cd-icon-btn[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f1f5f4;\n  color: #3a4a48;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.cd-icon-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.cd-icon-btn[_ngcontent-%COMP%]:hover {\n  background: #e6ece9;\n}\n.cd-icon-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%ck-accent);\n  outline-offset: 2px;\n}\n.cd-clear[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 36px;\n  padding: 0 10px;\n  border: none;\n  border-radius: 10px;\n  background: none;\n  color: #7a8a88;\n  font-family: var(--%NS%font-body);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.cd-clear[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cd-clear[_ngcontent-%COMP%]:hover {\n  background: #fdecec;\n  color: #c62828;\n}\n.cd-clear.confirm[_ngcontent-%COMP%] {\n  background: #fdecec;\n  color: #c62828;\n}\n.cd-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  scrollbar-width: thin;\n  scrollbar-color: #d5dedb transparent;\n}\n.cd-footer[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 14px 16px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: #fff;\n  border-top: 1px solid #e6ece9;\n  box-shadow: 0 -8px 24px -16px rgba(16, 24, 40, 0.25);\n}\n.cd-continue[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  color: #5d6e6c;\n}\n@keyframes _ngcontent-%COMP%_cd-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_cd-slide {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cd-panel[_ngcontent-%COMP%], \n   .cd-backdrop[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n@media (max-width: 768px) {\n  [_nghost-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=cart-drawer.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartDrawerComponent, [{
    type: Component,
    args: [{ selector: "app-cart-drawer", standalone: true, imports: [MatIconModule, MatProgressSpinnerModule, MatRippleModule, FormsModule, PhoneInputComponent, CartLineComponent], changeDetection: ChangeDetectionStrategy.Eager, template: `@if (drawerService.isOpen()) {
  <!-- Backdrop -->
  <div class="cd-backdrop" (click)="drawerService.close()" aria-hidden="true"></div>

  <!-- Panneau -->
  <aside class="cd-panel" role="dialog" aria-modal="true" aria-labelledby="cd-title"
         [style.--cover-color]="company()?.coverColor"
         [style.--ck-on-accent]="onAccent()"
         [style.--ck-accent-text]="accentText()">

    <!-- En-t\xEAte -->
    <header class="cd-header">
      @if (showOrderForm()) {
        <button type="button" class="cd-icon-btn" (click)="cancelOrderForm()" aria-label="Retour au panier">
          <mat-icon>arrow_back</mat-icon>
        </button>
      }
      <div class="cd-heading">
        <h2 class="cd-title" id="cd-title">{{ showOrderForm() ? 'Vos coordonn\xE9es' : 'Mon panier' }}</h2>
        <p class="cd-subtitle">
          @if (showOrderForm()) {
            \xC9tape 2 sur 2 \xB7 commande chez {{ company()?.name }}
          } @else if (cartItems().length) {
            {{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }} \xB7 {{ company()?.name }}
          } @else {
            {{ company()?.name }}
          }
        </p>
      </div>
      @if (cartItems().length > 0 && !showOrderForm()) {
        <button type="button" class="cd-clear" [class.confirm]="confirmClear()" (click)="clearCart()">
          <mat-icon>{{ confirmClear() ? 'warning_amber' : 'delete_sweep' }}</mat-icon>
          {{ confirmClear() ? 'Confirmer ?' : 'Vider' }}
        </button>
      }
      <button type="button" class="cd-icon-btn" (click)="drawerService.close()" aria-label="Fermer le panier">
        <mat-icon>close</mat-icon>
      </button>
    </header>

    @if (cartItems().length === 0) {
      <!-- Panier vide -->
      <div class="cd-body">
        <div class="ck-empty">
          <span class="ck-empty-icon"><mat-icon>shopping_cart</mat-icon></span>
          <h3>Votre panier est vide</h3>
          <p>Parcourez la boutique et ajoutez vos produits pr\xE9f\xE9r\xE9s pour passer commande.</p>
          <button type="button" class="ck-btn ck-btn--primary" (click)="drawerService.close()">
            <mat-icon>storefront</mat-icon>
            Continuer mes achats
          </button>
        </div>
      </div>

    } @else if (!showOrderForm()) {
      <!-- \xC9tape 1 : articles -->
      <div class="cd-body">
        <div class="ck-lines">
          @for (item of cartItems(); track item.product.id) {
            <app-cart-line
              [item]="item"
              (increment)="updateQty(item.product.id, 1)"
              (decrement)="updateQty(item.product.id, -1)"
              (removed)="remove(item.product.id)" />
          }
        </div>

        <div class="ck-summary">
          <p class="ck-summary-row">
            <span>Sous-total ({{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }})</span>
            <span>{{ formatPrice(getTotal() + savings()) }}</span>
          </p>
          @if (savings() > 0) {
            <p class="ck-summary-row ck-summary-row--save">
              <span>\xC9conomies</span>
              <span>\u2212{{ formatPrice(savings()) }}</span>
            </p>
          }
          <div class="ck-summary-total">
            <span>Total</span>
            <strong>{{ formatPrice(getTotal()) }}</strong>
          </div>
          <p class="ck-note">
            <mat-icon>info_outline</mat-icon>
            Les frais de livraison \xE9ventuels sont \xE0 convenir avec la boutique.
          </p>
        </div>
      </div>

      <footer class="cd-footer">
        <button type="button" class="ck-btn ck-btn--primary" (click)="orderViaWhatsApp()">
          Passer la commande
          <span class="ck-btn-total">{{ formatPrice(getTotal()) }}</span>
        </button>
        <button type="button" class="ck-link cd-continue" (click)="drawerService.close()">Continuer mes achats</button>
      </footer>

    } @else {
      <!-- \xC9tape 2 : coordonn\xE9es -->
      <div class="cd-body">
        <div class="ck-recap">
          <mat-icon>shopping_bag</mat-icon>
          <span class="ck-recap-text">
            {{ unitCount() }} article{{ unitCount() > 1 ? 's' : '' }} \xB7 <strong>{{ formatPrice(getTotal()) }}</strong>
          </span>
          <button type="button" class="ck-link" (click)="cancelOrderForm()">Modifier</button>
        </div>

        <form class="ck-form" (submit)="$event.preventDefault(); submitOrder()" novalidate>
          <label class="ck-label" for="cd-name">Nom complet</label>
          <div class="ck-field" [class.invalid]="submitted() && customerName().trim().length < 2">
            <mat-icon>badge</mat-icon>
            <input id="cd-name" type="text" placeholder="Ex : Aminata Traor\xE9"
                   autocomplete="name" [value]="customerName()"
                   (input)="customerName.set($any($event.target).value)" />
          </div>
          @if (submitted() && customerName().trim().length < 2) {
            <span class="ck-error">Indiquez votre nom (2 caract\xE8res minimum)</span>
          }

          <span class="ck-label">Num\xE9ro WhatsApp</span>
          <app-phone-input [ngModel]="customerPhone()" [ngModelOptions]="{ standalone: true }"
                           [defaultDialCode]="$safeNavigationMigration(company()?.countryCode)"
                           (ngModelChange)="onPhoneChange($event)"
                           (countryCodeChange)="countryCode.set($event)" />
          @if (submitted() && !isPhoneValid) {
            <span class="ck-error">Num\xE9ro invalide pour le pays s\xE9lectionn\xE9</span>
          }

          <span class="ck-label">R\xE9ception</span>
          <div class="delivery-toggle" role="radiogroup" aria-label="Mode de r\xE9ception">
            <button type="button" role="radio" class="delivery-option" [class.active]="deliveryMode() === 'delivery'"
                    [attr.aria-checked]="deliveryMode() === 'delivery'" (click)="deliveryMode.set('delivery')">
              <mat-icon>two_wheeler</mat-icon> Livraison
            </button>
            <button type="button" role="radio" class="delivery-option" [class.active]="deliveryMode() === 'pickup'"
                    [attr.aria-checked]="deliveryMode() === 'pickup'" (click)="deliveryMode.set('pickup')">
              <mat-icon>storefront</mat-icon> Retrait en boutique
            </button>
          </div>

          @if (deliveryMode() === 'delivery') {
            <label class="ck-label" for="cd-input-address">Quartier et point de rep\xE8re</label>
            <div class="ck-field" [class.invalid]="submitted() && !isAddressValid">
              <mat-icon>location_on</mat-icon>
              <input id="cd-input-address" type="text" maxlength="200"
                     placeholder="Ex : Patte d'Oie, pr\xE8s de la pharmacie"
                     autocomplete="street-address" [value]="deliveryAddress()"
                     (input)="deliveryAddress.set($any($event.target).value)" />
            </div>
            @if (submitted() && !isAddressValid) {
              <span class="ck-error">Indiquez votre quartier ou un point de rep\xE8re</span>
            }
          }

          <label class="ck-label" for="cd-note">Note <small>(optionnel)</small></label>
          <div class="ck-field">
            <mat-icon>edit_note</mat-icon>
            <input id="cd-note" type="text" placeholder="Heure souhait\xE9e, pr\xE9cisions\u2026"
                   [value]="customerNote()"
                   (input)="customerNote.set($any($event.target).value)" />
          </div>

          <!-- Champ pi\xE8ge anti-robot : invisible et ignor\xE9 par les humains -->
          <input class="hp-field" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"
                 [value]="honeypot()" (input)="honeypot.set($any($event.target).value)" />

          @if (orderService.submitError()) {
            <div class="ck-alert" role="alert">
              <mat-icon>error_outline</mat-icon>
              {{ orderService.submitError() }}
            </div>
          }

          <!-- Envoi par Entr\xE9e depuis un champ -->
          <button type="submit" hidden aria-hidden="true" tabindex="-1"></button>
        </form>
      </div>

      <footer class="cd-footer">
        <button type="button" class="ck-btn ck-btn--wa" (click)="submitOrder()" [disabled]="orderService.submitting()">
          @if (orderService.submitting()) {
            <mat-spinner diameter="20" strokeWidth="3" />
            Envoi en cours\u2026
          } @else {
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Confirmer la commande
            <span class="ck-btn-total">{{ formatPrice(getTotal()) }}</span>
          }
        </button>
        <p class="ck-privacy">
          <mat-icon>lock</mat-icon>
          Vos donn\xE9es servent uniquement \xE0 traiter votre commande.
        </p>
      </footer>
    }
  </aside>
}
`, styles: ['@charset "UTF-8";\n\n/* src/app/shared/cart-drawer/cart-drawer.component.scss */\n:host {\n  display: contents;\n}\n.cd-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 500;\n  background: rgba(16, 24, 40, 0.45);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  animation: cd-fade 0.2s ease;\n}\n.cd-panel {\n  --ck-accent: var(--cover-color, #008060);\n  --ck-accent-soft: color-mix(in srgb, var(--ck-accent) 10%, #fff);\n  --ck-on-accent: #fff;\n  --ck-accent-text: var(--ck-accent);\n}\n.cd-panel .ck-summary {\n  padding: 16px;\n  border-radius: 16px;\n  background: #fff;\n  border: 1px solid #e6ece9;\n}\n.cd-panel .ck-summary-row {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 8px;\n  font-size: 14px;\n  color: #546563;\n}\n.cd-panel .ck-summary-row--save {\n  color: #1a7f4b;\n  font-weight: 700;\n}\n.cd-panel .ck-summary-total {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 12px;\n  margin-top: 10px;\n  padding-top: 12px;\n  border-top: 1px dashed #dfe7e4;\n  font-family: var(--font-display);\n  font-size: 15px;\n  font-weight: 800;\n  color: #1c2b2a;\n}\n.cd-panel .ck-summary-total strong {\n  font-size: 21px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cd-panel .ck-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0 0;\n  font-size: 12.5px;\n  line-height: 1.45;\n  color: #7a8a88;\n}\n.cd-panel .ck-note mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n.cd-panel {\n}\n.cd-panel .ck-recap {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: var(--ck-accent-soft);\n  color: #1c2b2a;\n  font-size: 14px;\n}\n.cd-panel .ck-recap mat-icon {\n  color: var(--ck-accent-text);\n}\n.cd-panel .ck-recap strong {\n  font-family: var(--font-display);\n  font-weight: 900;\n}\n.cd-panel .ck-recap-text {\n  flex: 1;\n  min-width: 0;\n}\n.cd-panel .ck-link {\n  border: none;\n  background: none;\n  padding: 4px;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 800;\n  color: var(--ck-accent-text);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n}\n.cd-panel {\n}\n.cd-panel .ck-form {\n  display: flex;\n  flex-direction: column;\n}\n.cd-panel .ck-label {\n  display: block;\n  margin: 14px 0 6px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #3a4a48;\n}\n.cd-panel .ck-label small {\n  font-weight: 500;\n  color: #8a9896;\n}\n.cd-panel .ck-field {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: var(--input-height, 48px);\n  padding: 0 12px;\n  background: var(--input-bg, #fff);\n  border: 1px solid var(--input-border, #c9d6df);\n  border-radius: var(--input-radius, 8px);\n  transition: var(--input-transition, border-color 0.15s ease, box-shadow 0.15s ease);\n}\n.cd-panel .ck-field mat-icon {\n  color: var(--input-icon, #94a3b0);\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.cd-panel .ck-field input {\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  border: none;\n  outline: none;\n  background: transparent;\n  font-family: var(--font-body);\n  font-size: 15px;\n  color: #1c2b2a;\n}\n.cd-panel .ck-field input::placeholder {\n  color: var(--input-placeholder, #a3b1bc);\n}\n.cd-panel .ck-field:hover {\n  border-color: var(--input-border-hover, #a7bac7);\n}\n.cd-panel .ck-field:focus-within {\n  border-color: var(--ck-accent);\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ck-accent) 14%, transparent);\n}\n.cd-panel .ck-field:focus-within mat-icon {\n  color: var(--ck-accent);\n}\n.cd-panel .ck-field.invalid {\n  border-color: var(--input-border-error, #d32f2f);\n}\n.cd-panel .ck-error {\n  display: block;\n  margin-top: 6px;\n  font-size: 12.5px;\n  color: #c62828;\n}\n.cd-panel .delivery-option.active {\n  border-color: var(--ck-accent);\n  background: var(--ck-accent-soft);\n  color: var(--ck-accent-text);\n}\n.cd-panel .ck-alert {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-top: 14px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: #fdecec;\n  color: #8c2a2a;\n  font-size: 13.5px;\n  font-weight: 600;\n}\n.cd-panel .ck-alert mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n}\n.cd-panel .ck-privacy {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  margin: 8px 0 0;\n  font-size: 12px;\n  color: #8a9896;\n  text-align: center;\n}\n.cd-panel .ck-privacy mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n.cd-panel {\n}\n.cd-panel .ck-btn {\n  width: 100%;\n  min-height: 52px;\n  padding: 0 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  border: none;\n  border-radius: 14px;\n  font-family: var(--font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: filter 0.15s ease, transform 0.1s ease;\n}\n.cd-panel .ck-btn mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.cd-panel .ck-btn svg {\n  width: 21px;\n  height: 21px;\n  flex-shrink: 0;\n}\n.cd-panel .ck-btn:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n.cd-panel .ck-btn:active:not(:disabled) {\n  transform: scale(0.985);\n}\n.cd-panel .ck-btn:disabled {\n  opacity: 0.7;\n  cursor: progress;\n}\n.cd-panel .ck-btn:focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--ck-accent) 40%, transparent);\n  outline-offset: 2px;\n}\n.cd-panel .ck-btn--primary {\n  background: var(--ck-accent);\n  color: var(--ck-on-accent);\n}\n.cd-panel .ck-btn--wa {\n  background: #25d366;\n  color: #fff;\n  box-shadow: 0 10px 22px -12px rgba(18, 140, 126, 0.9);\n}\n.cd-panel .ck-btn--ghost {\n  min-height: 46px;\n  background: #fff;\n  color: #3a4a48;\n  border: 1px solid #dfe7e4;\n  font-size: 14.5px;\n}\n.cd-panel .ck-btn-total {\n  margin-left: auto;\n  padding-left: 12px;\n  border-left: 1px solid rgba(255, 255, 255, 0.35);\n  white-space: nowrap;\n}\n.cd-panel {\n}\n.cd-panel .ck-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  padding: 48px 24px;\n}\n.cd-panel .ck-empty h2,\n.cd-panel .ck-empty h3 {\n  margin: 0 0 6px;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 900;\n  color: #1c2b2a;\n}\n.cd-panel .ck-empty p {\n  margin: 0 0 22px;\n  max-width: 32ch;\n  font-size: 14px;\n  line-height: 1.55;\n  color: #627371;\n}\n.cd-panel .ck-empty .ck-btn {\n  width: auto;\n}\n.cd-panel .ck-empty-icon {\n  width: 88px;\n  height: 88px;\n  margin-bottom: 18px;\n  border-radius: 50%;\n  background: var(--ck-accent-soft);\n  color: var(--ck-accent-text);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.cd-panel .ck-empty-icon mat-icon {\n  font-size: 42px;\n  width: 42px;\n  height: 42px;\n}\n.cd-panel .ck-lines {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.cd-panel {\n  position: fixed;\n  z-index: 501;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  width: 440px;\n  max-width: 100vw;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #f6f8f7;\n  font-family: var(--font-body);\n  box-shadow: -16px 0 48px -12px rgba(16, 24, 40, 0.35);\n  animation: cd-slide 0.3s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.cd-header {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 16px 14px 20px;\n  background: #fff;\n  border-bottom: 1px solid #e6ece9;\n}\n.cd-heading {\n  flex: 1;\n  min-width: 0;\n}\n.cd-title {\n  margin: 0;\n  font-family: var(--font-display);\n  font-size: 19px;\n  font-weight: 900;\n  color: #13221f;\n}\n.cd-subtitle {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: #7a8a88;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.cd-icon-btn {\n  width: 40px;\n  height: 40px;\n  flex-shrink: 0;\n  border: none;\n  border-radius: 50%;\n  background: #f1f5f4;\n  color: #3a4a48;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.cd-icon-btn mat-icon {\n  font-size: 21px;\n  width: 21px;\n  height: 21px;\n}\n.cd-icon-btn:hover {\n  background: #e6ece9;\n}\n.cd-icon-btn:focus-visible {\n  outline: 2px solid var(--ck-accent);\n  outline-offset: 2px;\n}\n.cd-clear {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 36px;\n  padding: 0 10px;\n  border: none;\n  border-radius: 10px;\n  background: none;\n  color: #7a8a88;\n  font-family: var(--font-body);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n.cd-clear mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.cd-clear:hover {\n  background: #fdecec;\n  color: #c62828;\n}\n.cd-clear.confirm {\n  background: #fdecec;\n  color: #c62828;\n}\n.cd-body {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  scrollbar-width: thin;\n  scrollbar-color: #d5dedb transparent;\n}\n.cd-footer {\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  padding: 14px 16px calc(16px + env(safe-area-inset-bottom, 0px));\n  background: #fff;\n  border-top: 1px solid #e6ece9;\n  box-shadow: 0 -8px 24px -16px rgba(16, 24, 40, 0.25);\n}\n.cd-continue {\n  margin-top: 6px;\n  color: #5d6e6c;\n}\n@keyframes cd-fade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes cd-slide {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cd-panel,\n  .cd-backdrop {\n    animation: none;\n  }\n}\n@media (max-width: 768px) {\n  :host {\n    display: none;\n  }\n}\n/*# sourceMappingURL=cart-drawer.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartDrawerComponent, { className: "CartDrawerComponent", filePath: "src/app/shared/cart-drawer/cart-drawer.component.ts", lineNumber: 28 });
})();

// src/app/core/services/theme.service.ts
var DEFAULT_THEME_COLOR = "#008060";
var HEX_COLOR_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
var ThemeService = class _ThemeService {
  constructor() {
    this.meta = inject(Meta);
  }
  /** Applique la couleur donnée, ou la couleur par défaut si absente/invalide. */
  setThemeColor(color) {
    const value = color && HEX_COLOR_RE.test(color) ? color : DEFAULT_THEME_COLOR;
    this.meta.updateTag({ name: "theme-color", content: value });
  }
  resetThemeColor() {
    this.setThemeColor(void 0);
  }
  static {
    this.\u0275fac = function ThemeService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ThemeService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ThemeService, factory: _ThemeService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// node_modules/@capacitor/status-bar/dist/esm/definitions.js
var Style;
(function(Style2) {
  Style2["Dark"] = "DARK";
  Style2["Light"] = "LIGHT";
  Style2["Default"] = "DEFAULT";
})(Style || (Style = {}));
var Animation;
(function(Animation2) {
  Animation2["None"] = "NONE";
  Animation2["Slide"] = "SLIDE";
  Animation2["Fade"] = "FADE";
})(Animation || (Animation = {}));

// node_modules/@capacitor/status-bar/dist/esm/index.js
var StatusBar = registerPlugin("StatusBar");

// node_modules/@capawesome/capacitor-android-edge-to-edge-support/dist/esm/index.js
var EdgeToEdge = registerPlugin("EdgeToEdge", {});

// src/app/core/services/status-bar.service.ts
var StatusBarService = class _StatusBarService {
  setPublicPageStatusBar() {
    return __async(this, null, function* () {
      if (!Capacitor.isNativePlatform()) {
        return;
      }
      try {
        yield StatusBar.show();
        yield SystemBars.setStyle({
          style: SystemBarsStyle.Light,
          bar: SystemBarType.StatusBar
        });
        yield SystemBars.setStyle({
          style: SystemBarsStyle.Light,
          bar: SystemBarType.NavigationBar
        });
        if (Capacitor.getPlatform() === "android") {
          yield EdgeToEdge.setStatusBarColor({
            color: "#FFFFFF"
          });
          yield EdgeToEdge.setNavigationBarColor({
            color: "#FFFFFF"
          });
        }
        const info = yield StatusBar.getInfo();
        document.documentElement.style.setProperty("--statusbar-inset", `${info.height}px`);
      } catch (error) {
        console.error("Erreur StatusBar publique :", error);
      }
    });
  }
  setTheme(color) {
    return __async(this, null, function* () {
      if (!Capacitor.isNativePlatform()) {
        return;
      }
      document.documentElement.style.setProperty("--cover-color", color);
      if (Capacitor.getPlatform() === "android") {
        yield EdgeToEdge.setStatusBarColor({
          color
        });
        yield EdgeToEdge.setNavigationBarColor({
          color
        });
      }
      const style = this.isDarkColor(color) ? SystemBarsStyle.Dark : SystemBarsStyle.Light;
      try {
        yield SystemBars.setStyle({
          style,
          bar: SystemBarType.StatusBar
        });
        yield SystemBars.setStyle({
          style,
          bar: SystemBarType.NavigationBar
        });
      } catch (error) {
        console.error("Erreur StatusBar :", error);
      }
    });
  }
  isDarkColor(hex) {
    const color = hex.replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(color)) {
      return true;
    }
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance < 150;
  }
  static {
    this.\u0275fac = function StatusBarService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StatusBarService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StatusBarService, factory: _StatusBarService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusBarService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// node_modules/@capawesome/capacitor-app-update/dist/esm/definitions.js
var AppUpdateAvailability;
(function(AppUpdateAvailability2) {
  AppUpdateAvailability2[AppUpdateAvailability2["UNKNOWN"] = 0] = "UNKNOWN";
  AppUpdateAvailability2[AppUpdateAvailability2["UPDATE_NOT_AVAILABLE"] = 1] = "UPDATE_NOT_AVAILABLE";
  AppUpdateAvailability2[AppUpdateAvailability2["UPDATE_AVAILABLE"] = 2] = "UPDATE_AVAILABLE";
  AppUpdateAvailability2[AppUpdateAvailability2["UPDATE_IN_PROGRESS"] = 3] = "UPDATE_IN_PROGRESS";
})(AppUpdateAvailability || (AppUpdateAvailability = {}));
var FlexibleUpdateInstallStatus;
(function(FlexibleUpdateInstallStatus2) {
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["UNKNOWN"] = 0] = "UNKNOWN";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["PENDING"] = 1] = "PENDING";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["DOWNLOADING"] = 2] = "DOWNLOADING";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["INSTALLING"] = 3] = "INSTALLING";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["INSTALLED"] = 4] = "INSTALLED";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["FAILED"] = 5] = "FAILED";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["CANCELED"] = 6] = "CANCELED";
  FlexibleUpdateInstallStatus2[FlexibleUpdateInstallStatus2["DOWNLOADED"] = 11] = "DOWNLOADED";
})(FlexibleUpdateInstallStatus || (FlexibleUpdateInstallStatus = {}));
var AppUpdateResultCode;
(function(AppUpdateResultCode2) {
  AppUpdateResultCode2[AppUpdateResultCode2["OK"] = 0] = "OK";
  AppUpdateResultCode2[AppUpdateResultCode2["CANCELED"] = 1] = "CANCELED";
  AppUpdateResultCode2[AppUpdateResultCode2["FAILED"] = 2] = "FAILED";
  AppUpdateResultCode2[AppUpdateResultCode2["NOT_AVAILABLE"] = 3] = "NOT_AVAILABLE";
  AppUpdateResultCode2[AppUpdateResultCode2["NOT_ALLOWED"] = 4] = "NOT_ALLOWED";
  AppUpdateResultCode2[AppUpdateResultCode2["INFO_MISSING"] = 5] = "INFO_MISSING";
})(AppUpdateResultCode || (AppUpdateResultCode = {}));

// node_modules/@capawesome/capacitor-app-update/dist/esm/index.js
var AppUpdate = registerPlugin("AppUpdate", {
  web: () => import("./chunk-TLAOSZ3A.js").then((m) => new m.AppUpdateWeb())
});

// src/app/core/services/app-update.service.ts
var AppUpdateService = class _AppUpdateService {
  constructor() {
    this.completingFlexibleUpdate = false;
  }
  checkForUpdate() {
    return __async(this, null, function* () {
      if (Capacitor.getPlatform() !== "android") {
        return;
      }
      try {
        const info = yield AppUpdate.getAppUpdateInfo();
        if (info.updateAvailability === AppUpdateAvailability.UPDATE_IN_PROGRESS) {
          if (info.installStatus === FlexibleUpdateInstallStatus.DOWNLOADED) {
            yield this.completeFlexibleUpdate();
          } else {
            yield this.listenForFlexibleUpdate();
          }
          return;
        }
        if (info.updateAvailability !== AppUpdateAvailability.UPDATE_AVAILABLE) {
          return;
        }
        if (info.flexibleUpdateAllowed) {
          if (!window.confirm("Une mise \xE0 jour de l\u2019application est disponible. La t\xE9l\xE9charger maintenant ?")) {
            return;
          }
          yield this.listenForFlexibleUpdate();
          this.logUpdateResult((yield AppUpdate.startFlexibleUpdate()).code);
          return;
        }
        if (info.immediateUpdateAllowed) {
          this.logUpdateResult((yield AppUpdate.performImmediateUpdate()).code);
        }
      } catch (error) {
        console.error("Erreur lors de la v\xE9rification des mises \xE0 jour :", error);
        yield this.removeFlexibleUpdateListener().catch((listenerError) => {
          console.error("Erreur lors de la suppression du suivi de mise \xE0 jour :", listenerError);
        });
      }
    });
  }
  ngOnDestroy() {
    void this.removeFlexibleUpdateListener().catch((error) => {
      console.error("Erreur lors de la suppression du suivi de mise \xE0 jour :", error);
    });
  }
  listenForFlexibleUpdate() {
    return __async(this, null, function* () {
      if (this.flexibleUpdateListener) {
        return;
      }
      this.flexibleUpdateListener = yield AppUpdate.addListener("onFlexibleUpdateStateChange", (state) => {
        if (state.installStatus === FlexibleUpdateInstallStatus.DOWNLOADED) {
          void this.completeFlexibleUpdate().catch((error) => {
            console.error("Erreur lors de l\u2019installation de la mise \xE0 jour :", error);
          });
        } else if (state.installStatus === FlexibleUpdateInstallStatus.FAILED) {
          console.error("Le t\xE9l\xE9chargement de la mise \xE0 jour a \xE9chou\xE9.");
        }
      });
    });
  }
  completeFlexibleUpdate() {
    return __async(this, null, function* () {
      if (this.completingFlexibleUpdate) {
        return;
      }
      this.completingFlexibleUpdate = true;
      try {
        yield AppUpdate.completeFlexibleUpdate();
      } catch (error) {
        this.completingFlexibleUpdate = false;
        throw error;
      }
    });
  }
  removeFlexibleUpdateListener() {
    return __async(this, null, function* () {
      const listener = this.flexibleUpdateListener;
      this.flexibleUpdateListener = void 0;
      yield listener?.remove();
    });
  }
  logUpdateResult(code) {
    if (code === AppUpdateResultCode.FAILED || code === AppUpdateResultCode.NOT_ALLOWED || code === AppUpdateResultCode.INFO_MISSING) {
      console.error("La mise \xE0 jour de l\u2019application n\u2019a pas pu d\xE9marrer :", code);
    }
  }
  static {
    this.\u0275fac = function AppUpdateService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AppUpdateService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AppUpdateService, factory: _AppUpdateService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppUpdateService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// node_modules/@capacitor/app/dist/esm/index.js
var App = registerPlugin("App", {
  web: () => import("./chunk-LHE4CGEG.js").then((m) => new m.AppWeb())
});

// src/app/app.component.ts
var _c04 = ["mobileHeaderEl"];
var _c1 = () => [0, 1, 2, 3, 4];
var _c2 = (a0) => ["/shop", a0];
var _c3 = () => [0, 1, 2];
var _forTrack03 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.route;
function AppComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}
function AppComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet")(1, "app-cart-drawer");
  }
}
function AppComponent_Conditional_3_Conditional_3_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "div", 25)(2, "div", 26);
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275element(1, "div", 18);
    \u0275\u0275elementStart(2, "div", 19);
    \u0275\u0275element(3, "div", 20)(4, "div", 21)(5, "div", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 23);
    \u0275\u0275repeaterCreate(7, AppComponent_Conditional_3_Conditional_3_For_8_Template, 3, 0, "div", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c1));
  }
}
function AppComponent_Conditional_3_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 47);
    \u0275\u0275listener("error", function AppComponent_Conditional_3_Conditional_4_Conditional_2_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", (tmp_4_0 = ctx_r2.cartService.company()) == null ? null : tmp_4_0.logo)("alt", (tmp_5_0 = ctx_r2.cartService.company()) == null ? null : tmp_5_0.name);
  }
}
function AppComponent_Conditional_3_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.logo || "\u{1F3EA}");
  }
}
function AppComponent_Conditional_3_Conditional_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.description);
  }
}
function AppComponent_Conditional_3_Conditional_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1, "Boutique en ligne");
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_3_Conditional_4_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "mat-icon");
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.address);
  }
}
function AppComponent_Conditional_3_Conditional_4_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_4_For_17_Template_button_click_0_listener() {
      const cat_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.selectPublicCategory(cat_r5.id));
    });
    \u0275\u0275elementStart(1, "mat-icon", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", ctx_r2.cartService.selectedCategoryId() === cat_r5.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r5.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(cat_r5.name);
  }
}
function AppComponent_Conditional_3_Conditional_4_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartService.getItems().length);
  }
}
function AppComponent_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28);
    \u0275\u0275conditionalCreate(2, AppComponent_Conditional_3_Conditional_4_Conditional_2_Template, 1, 2, "img", 29)(3, AppComponent_Conditional_3_Conditional_4_Conditional_3_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31)(5, "h1", 32);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, AppComponent_Conditional_3_Conditional_4_Conditional_7_Template, 2, 1, "p", 33)(8, AppComponent_Conditional_3_Conditional_4_Conditional_8_Template, 2, 0, "span", 34);
    \u0275\u0275conditionalCreate(9, AppComponent_Conditional_3_Conditional_4_Conditional_9_Template, 5, 1, "div", 35);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "nav", 36)(11, "button", 37);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_4_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectPublicCategory(null));
    });
    \u0275\u0275elementStart(12, "mat-icon", 38);
    \u0275\u0275text(13, "store");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 39);
    \u0275\u0275text(15, "Tous les produits");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(16, AppComponent_Conditional_3_Conditional_4_For_17_Template, 5, 4, "button", 40, _forTrack03);
    \u0275\u0275elementStart(18, "button", 41);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_4_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openCart());
    });
    \u0275\u0275elementStart(19, "mat-icon", 38);
    \u0275\u0275text(20, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 39);
    \u0275\u0275text(22, "Mon panier");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(23, AppComponent_Conditional_3_Conditional_4_Conditional_23_Template, 2, 1, "span", 42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 43)(25, "button", 44);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_4_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.contactWhatsApp());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(26, "svg", 45);
    \u0275\u0275element(27, "path", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275text(28, " Contacter via WhatsApp ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isUrl((tmp_3_0 = ctx_r2.cartService.company()) == null ? null : tmp_3_0.logo) ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.cartService.company()?.name ?? "Boutique", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.cartService.company()?.description ? 7 : 8);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.cartService.company()?.address ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r2.cartService.selectedCategoryId() === null);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r2.cartService.categories());
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r2.cartService.getItems().length > 0 ? 23 : -1);
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 47);
    \u0275\u0275listener("error", function AppComponent_Conditional_3_Conditional_5_Conditional_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", (tmp_4_0 = ctx_r2.authService.company()) == null ? null : tmp_4_0.logo)("alt", (tmp_5_0 = ctx_r2.authService.company()) == null ? null : tmp_5_0.name);
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.authService.company()?.logo || "\u{1F3EA}");
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53)(1, "mat-icon");
    \u0275\u0275text(2, "location_on");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.authService.company()?.address);
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53)(1, "span");
    \u0275\u0275text(2, "Boutique en ligne");
    \u0275\u0275elementEnd()();
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 54)(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Voir ma boutique");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "mat-icon", 65);
    \u0275\u0275text(6, "arrow_outward");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c2, (tmp_4_0 = ctx_r2.authService.company()) == null ? null : tmp_4_0.slug));
  }
}
function AppComponent_Conditional_3_Conditional_5_For_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275attribute("aria-label", ctx_r2.pendingOrdersCount() + " commande(s) en attente");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.pendingOrdersCount());
  }
}
function AppComponent_Conditional_3_Conditional_5_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 57)(1, "span", 66)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 67);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AppComponent_Conditional_3_Conditional_5_For_15_Conditional_6_Template, 2, 2, "span", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", item_r7.route);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r7.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r7.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r7.route === "/orders" && ctx_r2.pendingOrdersCount() > 0 ? 6 : -1);
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_16_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 70)(1, "span", 66)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 67);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r8.route);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r8.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.label);
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69)(1, "mat-icon");
    \u0275\u0275text(2, "admin_panel_settings");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Administration ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(4, AppComponent_Conditional_3_Conditional_5_Conditional_16_For_5_Template, 6, 3, "a", 70, _forTrack12);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.adminNavItems);
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 71);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_5_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.authService.logout());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "logout");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Se d\xE9connecter");
    \u0275\u0275elementEnd()();
  }
}
function AppComponent_Conditional_3_Conditional_5_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 64)(1, "mat-icon");
    \u0275\u0275text(2, "login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Se connecter");
    \u0275\u0275elementEnd()();
  }
}
function AppComponent_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49)(2, "div", 50);
    \u0275\u0275conditionalCreate(3, AppComponent_Conditional_3_Conditional_5_Conditional_3_Template, 1, 2, "img", 29)(4, AppComponent_Conditional_3_Conditional_5_Conditional_4_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 51)(6, "p", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, AppComponent_Conditional_3_Conditional_5_Conditional_8_Template, 5, 1, "p", 53)(9, AppComponent_Conditional_3_Conditional_5_Conditional_9_Template, 3, 0, "p", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(10, AppComponent_Conditional_3_Conditional_5_Conditional_10_Template, 7, 3, "a", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "nav", 55)(12, "p", 56);
    \u0275\u0275text(13, "Gestion");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(14, AppComponent_Conditional_3_Conditional_5_For_15_Template, 7, 4, "a", 57, _forTrack12);
    \u0275\u0275conditionalCreate(16, AppComponent_Conditional_3_Conditional_5_Conditional_16_Template, 6, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 58)(18, "a", 59)(19, "span", 60)(20, "mat-icon");
    \u0275\u0275text(21, "support_agent");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "span", 61)(23, "strong");
    \u0275\u0275text(24, "Besoin d'aide ?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275text(26, "+226 65 70 46 96");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "mat-icon", 62);
    \u0275\u0275text(28, "call");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(29, AppComponent_Conditional_3_Conditional_5_Conditional_29_Template, 5, 0, "button", 63)(30, AppComponent_Conditional_3_Conditional_5_Conditional_30_Template, 5, 0, "a", 64);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isUrl((tmp_3_0 = ctx_r2.authService.company()) == null ? null : tmp_3_0.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.authService.company()?.name ?? "Boutique");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.authService.company()?.address ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.authService.company()?.slug ? 10 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.navItems);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isAdmin() ? 16 : -1);
    \u0275\u0275advance(13);
    \u0275\u0275conditional(ctx_r2.authService.isLoggedIn() ? 29 : 30);
  }
}
function AppComponent_Conditional_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-topbar", 6);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("coverColor", ctx_r2.coverColor())("isAdmin", ctx_r2.isAdmin());
  }
}
function AppComponent_Conditional_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-public-topbar", 7);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("coverColor", ctx_r2.coverColor());
  }
}
function AppComponent_Conditional_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-cart-drawer");
  }
}
function AppComponent_Conditional_3_Conditional_14_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 78);
  }
}
function AppComponent_Conditional_3_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275element(1, "div", 73);
    \u0275\u0275elementStart(2, "div", 74);
    \u0275\u0275element(3, "div", 75)(4, "div", 76);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 77);
    \u0275\u0275repeaterCreate(6, AppComponent_Conditional_3_Conditional_14_For_7_Template, 1, 0, "div", 78, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(6);
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c3));
  }
}
function AppComponent_Conditional_3_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 47);
    \u0275\u0275listener("error", function AppComponent_Conditional_3_Conditional_15_Conditional_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", (tmp_4_0 = ctx_r2.cartService.company()) == null ? null : tmp_4_0.logo)("alt", (tmp_5_0 = ctx_r2.cartService.company()) == null ? null : tmp_5_0.name);
  }
}
function AppComponent_Conditional_3_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.logo || "\u{1F3EA}");
  }
}
function AppComponent_Conditional_3_Conditional_15_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartCount());
  }
}
function AppComponent_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 79)(2, "div", 28);
    \u0275\u0275conditionalCreate(3, AppComponent_Conditional_3_Conditional_15_Conditional_3_Template, 1, 2, "img", 29)(4, AppComponent_Conditional_3_Conditional_15_Conditional_4_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1", 32);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 80)(8, "a", 81)(9, "mat-icon");
    \u0275\u0275text(10, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, AppComponent_Conditional_3_Conditional_15_Conditional_11_Template, 2, 1, "span", 82);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isUrl((tmp_3_0 = ctx_r2.cartService.company()) == null ? null : tmp_3_0.logo) ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r2.cartService.company()?.name ?? "Boutique", " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r2.cartCount() > 0 ? 11 : -1);
  }
}
function AppComponent_Conditional_3_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 47);
    \u0275\u0275listener("error", function AppComponent_Conditional_3_Conditional_16_Conditional_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", (tmp_4_0 = ctx_r2.authService.company()) == null ? null : tmp_4_0.logo)("alt", (tmp_5_0 = ctx_r2.authService.company()) == null ? null : tmp_5_0.name);
  }
}
function AppComponent_Conditional_3_Conditional_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.authService.company()?.logo || "\u{1F3EA}");
  }
}
function AppComponent_Conditional_3_Conditional_16_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 91)(1, "mat-icon");
    \u0275\u0275text(2, "storefront");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c2, (tmp_5_0 = ctx_r2.authService.company()) == null ? null : tmp_5_0.slug));
  }
}
function AppComponent_Conditional_3_Conditional_16_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, AppComponent_Conditional_3_Conditional_16_Conditional_11_Conditional_0_Template, 3, 3, "a", 91);
    \u0275\u0275elementStart(1, "button", 92);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_16_Conditional_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.authService.logout());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "logout");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275conditional(ctx_r2.authService.company()?.slug ? 0 : -1);
  }
}
function AppComponent_Conditional_3_Conditional_16_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 90)(1, "span");
    \u0275\u0275text(2, "Connexion");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon");
    \u0275\u0275text(4, "login");
    \u0275\u0275elementEnd()();
  }
}
function AppComponent_Conditional_3_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83)(1, "div", 84)(2, "div", 85);
    \u0275\u0275conditionalCreate(3, AppComponent_Conditional_3_Conditional_16_Conditional_3_Template, 1, 2, "img", 29)(4, AppComponent_Conditional_3_Conditional_16_Conditional_4_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 86)(6, "p", 87);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 88);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 89);
    \u0275\u0275conditionalCreate(11, AppComponent_Conditional_3_Conditional_16_Conditional_11_Template, 4, 1)(12, AppComponent_Conditional_3_Conditional_16_Conditional_12_Template, 5, 0, "a", 90);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r2.authService.company()?.coverColor);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isUrl((tmp_4_0 = ctx_r2.authService.company()) == null ? null : tmp_4_0.logo) ? 3 : 4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.authService.company()?.name ?? "Boutique");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.currentPageLabel());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.authService.isLoggedIn() ? 11 : 12);
  }
}
function AppComponent_Conditional_3_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 98);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_17_For_2_Template_img_click_0_listener() {
      const product_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openBannerProduct(product_r14.id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r14 = ctx.$implicit;
    const \u0275$index_345_r15 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", \u0275$index_345_r15 === ctx_r2.bannerIndex());
    \u0275\u0275property("src", product_r14.image)("alt", product_r14.name);
  }
}
function AppComponent_Conditional_3_Conditional_17_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 100);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_17_Conditional_6_For_2_Template_button_click_0_listener() {
      const \u0275$index_356_r17 = \u0275\u0275restoreView(_r16).$index;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.setBannerIndex(\u0275$index_356_r17));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const \u0275$index_356_r17 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("active", \u0275$index_356_r17 === ctx_r2.bannerIndex());
    \u0275\u0275attribute("aria-label", "Image " + (\u0275$index_356_r17 + 1));
  }
}
function AppComponent_Conditional_3_Conditional_17_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275repeaterCreate(1, AppComponent_Conditional_3_Conditional_17_Conditional_6_For_2_Template, 1, 3, "button", 99, _forTrack03);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.bannerProducts());
  }
}
function AppComponent_Conditional_3_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275repeaterCreate(1, AppComponent_Conditional_3_Conditional_17_For_2_Template, 1, 4, "img", 94, _forTrack03);
    \u0275\u0275element(3, "div", 95);
    \u0275\u0275elementStart(4, "span", 96);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, AppComponent_Conditional_3_Conditional_17_Conditional_6_Template, 3, 0, "div", 97);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("margin-top", ctx_r2.totalHeaderOffset(), "px");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.bannerProducts());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.name ?? "Boutique");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.bannerProducts().length > 1 ? 6 : -1);
  }
}
function AppComponent_Conditional_3_Conditional_18_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 47);
    \u0275\u0275listener("error", function AppComponent_Conditional_3_Conditional_18_Conditional_3_Template_img_error_0_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onImgError($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("src", (tmp_4_0 = ctx_r2.cartService.company()) == null ? null : tmp_4_0.logo)("alt", (tmp_5_0 = ctx_r2.cartService.company()) == null ? null : tmp_5_0.name);
  }
}
function AppComponent_Conditional_3_Conditional_18_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.logo || "\u{1F3EA}");
  }
}
function AppComponent_Conditional_3_Conditional_18_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 109);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_18_Conditional_11_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.descExpanded.set(!ctx_r2.descExpanded()));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.descExpanded() ? "R\xE9duire" : "Lire tout", " ");
  }
}
function AppComponent_Conditional_3_Conditional_18_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 107);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, AppComponent_Conditional_3_Conditional_18_Conditional_11_Conditional_2_Template, 2, 1, "button", 108);
  }
  if (rf & 2) {
    const desc_r20 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("expanded", ctx_r2.descExpanded());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(desc_r20);
    \u0275\u0275advance();
    \u0275\u0275conditional(desc_r20.length > 40 ? 2 : -1);
  }
}
function AppComponent_Conditional_3_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 101)(1, "div", 102)(2, "div", 103);
    \u0275\u0275conditionalCreate(3, AppComponent_Conditional_3_Conditional_18_Conditional_3_Template, 1, 2, "img", 29)(4, AppComponent_Conditional_3_Conditional_18_Conditional_4_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 104)(6, "mat-icon");
    \u0275\u0275text(7, "check");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 105)(9, "h2", 106);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, AppComponent_Conditional_3_Conditional_18_Conditional_11_Template, 3, 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("margin-top", ctx_r2.bannerProducts().length === 0 ? ctx_r2.totalHeaderOffset() : 0, "px");
    \u0275\u0275advance();
    \u0275\u0275styleProp("margin-top", ctx_r2.bannerProducts().length > 0 ? "-28px" : "0");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isUrl((tmp_5_0 = ctx_r2.cartService.company()) == null ? null : tmp_5_0.logo) ? 3 : 4);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.cartService.company()?.name ?? "Boutique");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_7_0 = ctx_r2.cartService.company()?.description) ? 11 : -1, tmp_7_0);
  }
}
function AppComponent_Conditional_3_Conditional_21_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.pendingOrdersCount());
  }
}
function AppComponent_Conditional_3_Conditional_21_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 111)(1, "div", 112)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, AppComponent_Conditional_3_Conditional_21_For_2_Conditional_4_Template, 2, 1, "span", 113);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 114);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r21 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("routerLink", item_r21.route);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r21.icon);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r21.route === "/orders" && ctx_r2.pendingOrdersCount() > 0 ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r21.label);
  }
}
function AppComponent_Conditional_3_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 110);
    \u0275\u0275repeaterCreate(1, AppComponent_Conditional_3_Conditional_21_For_2_Template, 7, 4, "a", 111, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r2.coverColor());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.mobileNavItems);
  }
}
function AppComponent_Conditional_3_Conditional_22_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 113);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.cartCount());
  }
}
function AppComponent_Conditional_3_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 115)(1, "a", 116);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_22_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.cartService.selectCategory(null));
    });
    \u0275\u0275elementStart(2, "div", 112)(3, "mat-icon");
    \u0275\u0275text(4, "store");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 114);
    \u0275\u0275text(6, "Boutique");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "a", 117)(8, "div", 112)(9, "mat-icon");
    \u0275\u0275text(10, "shopping_cart");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, AppComponent_Conditional_3_Conditional_22_Conditional_11_Template, 2, 1, "span", 113);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 114);
    \u0275\u0275text(13, "Panier");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 118);
    \u0275\u0275listener("click", function AppComponent_Conditional_3_Conditional_22_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.contactWhatsApp());
    });
    \u0275\u0275elementStart(15, "div", 112)(16, "mat-icon");
    \u0275\u0275text(17, "chat");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "span", 114);
    \u0275\u0275text(19, "Contact");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r2.coverColor());
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c2, (tmp_4_0 = ctx_r2.cartService.company()) == null ? null : tmp_4_0.slug));
    \u0275\u0275advance(10);
    \u0275\u0275conditional(ctx_r2.cartCount() > 0 ? 11 : -1);
  }
}
function AppComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "aside", 3);
    \u0275\u0275element(2, "div", 4);
    \u0275\u0275conditionalCreate(3, AppComponent_Conditional_3_Conditional_3_Template, 9, 1)(4, AppComponent_Conditional_3_Conditional_4_Template, 29, 7)(5, AppComponent_Conditional_3_Conditional_5_Template, 31, 6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "main", 5);
    \u0275\u0275conditionalCreate(7, AppComponent_Conditional_3_Conditional_7_Template, 1, 2, "app-topbar", 6);
    \u0275\u0275conditionalCreate(8, AppComponent_Conditional_3_Conditional_8_Template, 1, 1, "app-public-topbar", 7);
    \u0275\u0275conditionalCreate(9, AppComponent_Conditional_3_Conditional_9_Template, 1, 0, "app-cart-drawer");
    \u0275\u0275elementStart(10, "header", 8, 0);
    \u0275\u0275element(12, "div", 4);
    \u0275\u0275elementStart(13, "div", 9);
    \u0275\u0275conditionalCreate(14, AppComponent_Conditional_3_Conditional_14_Template, 8, 1)(15, AppComponent_Conditional_3_Conditional_15_Template, 12, 3, "div", 10)(16, AppComponent_Conditional_3_Conditional_16_Template, 13, 6, "div", 11);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, AppComponent_Conditional_3_Conditional_17_Template, 7, 4, "div", 12);
    \u0275\u0275conditionalCreate(18, AppComponent_Conditional_3_Conditional_18_Template, 12, 7, "div", 13);
    \u0275\u0275elementStart(19, "div", 14);
    \u0275\u0275element(20, "router-outlet");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, AppComponent_Conditional_3_Conditional_21_Template, 3, 2, "nav", 15);
    \u0275\u0275conditionalCreate(22, AppComponent_Conditional_3_Conditional_22_Template, 20, 6, "nav", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r2.coverColor());
    \u0275\u0275classProp("sidebar--admin", !ctx_r2.isPublicRoute());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isPublicRoute() && !ctx_r2.cartService.company() ? 3 : ctx_r2.isPublicRoute() ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r2.coverColor());
    \u0275\u0275classProp("main--admin", !ctx_r2.isPublicRoute())("with-topbar", ctx_r2.authService.isLoggedIn() || ctx_r2.isPublicRoute());
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isPublicRoute() && ctx_r2.authService.isLoggedIn() ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isPublicRoute() && ctx_r2.cartService.company() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isPublicRoute() ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275styleProp("--%NS%cover-color", ctx_r2.coverColor());
    \u0275\u0275classProp("is-public", ctx_r2.isPublicRoute());
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.isPublicRoute() && !ctx_r2.cartService.company() ? 14 : ctx_r2.isPublicRoute() ? 15 : 16);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isPublicRoute() && ctx_r2.bannerProducts().length > 0 ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isPublicRoute() && ctx_r2.cartService.company() ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("public-page", ctx_r2.isPublicRoute());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.isPublicRoute() && ctx_r2.authService.isLoggedIn() ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isPublicRoute() && ctx_r2.cartService.company() ? 22 : -1);
  }
}
var AppComponent = class _AppComponent {
  constructor() {
    this.headerHeight = signal(
      56,
      ...ngDevMode ? [{ debugName: "headerHeight" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.router = inject(Router);
    this.currentUrl = signal(
      this.router.url,
      ...ngDevMode ? [{ debugName: "currentUrl" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusBarQueue = Promise.resolve();
    this.statusBarRevision = 0;
    this.cartService = inject(CartService);
    this.authService = inject(AuthService);
    this.cartDrawer = inject(CartDrawerService);
    this.ordersService = inject(ShopOrdersService);
    this.productService = inject(ProductService);
    this.categoryService = inject(CategoryService);
    this.pushService = inject(PushNotificationService);
    this.themeService = inject(ThemeService);
    this.orderService = inject(OrderService);
    this.statusBarService = inject(StatusBarService);
    this.appUpdateService = inject(AppUpdateService);
    this.cartCount = toSignal(this.cartService.items$.pipe(map((items) => items.length)), { initialValue: 0 });
    this.pendingOrdersCount = computed(
      () => this.ordersService.orders().filter((o) => o.status === "pending").length,
      ...ngDevMode ? [{ debugName: "pendingOrdersCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.onlineHandler = () => this.orderService.retryPending();
    this.isPublicRoute = signal(
      window.location.pathname.startsWith("/shop/") || window.location.pathname.startsWith("/cart"),
      ...ngDevMode ? [{ debugName: "isPublicRoute" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isStorefrontRoute = signal(
      window.location.pathname.startsWith("/shop/"),
      ...ngDevMode ? [{ debugName: "isStorefrontRoute" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isAuthRoute = signal(
      window.location.pathname.startsWith("/login") || window.location.pathname.startsWith("/register") || window.location.pathname.startsWith("/auth/") || window.location.pathname.startsWith("/shops") || window.location.pathname === "/discover-shop" || window.location.pathname.startsWith("/discover-shop/") || window.location.pathname === "/",
      ...ngDevMode ? [{ debugName: "isAuthRoute" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.coverColor = computed(
      () => this.isPublicRoute() ? this.cartService.company()?.coverColor : this.authService.company()?.coverColor,
      ...ngDevMode ? [{ debugName: "coverColor" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.navItems = [
      // { label: 'Tableau de bord', icon: 'dashboard',       route: '/dashboard'     },
      { label: "Cat\xE9gories", icon: "category", route: "/categories" },
      { label: "Produits", icon: "inventory_2", route: "/products" },
      { label: "Annonces", icon: "campaign", route: "/annonces" },
      { label: "Mes Commandes", icon: "receipt_long", route: "/orders" },
      { label: "Mon Profil", icon: "manage_accounts", route: "/profile" }
    ];
    this.adminNavItems = [
      { label: "Boutiques", icon: "storefront", route: "/admin/shops" },
      { label: "Annonces", icon: "campaign", route: "/admin/announcements" }
    ];
    this.mobileNavItems = [
      { label: "Cat\xE9gories", icon: "category", route: "/categories" },
      { label: "Produits", icon: "inventory_2", route: "/products" },
      { label: "Commandes", icon: "receipt_long", route: "/orders" },
      { label: "Annonces", icon: "campaign", route: "/annonces" },
      { label: "Profil", icon: "manage_accounts", route: "/profile" }
    ];
    this.isAdmin = computed(
      () => this.authService.company()?.role === "admin",
      ...ngDevMode ? [{ debugName: "isAdmin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentPageLabel = computed(
      () => {
        const path = this.currentUrl().split("?")[0].split("#")[0];
        const pages = [
          ["/admin/shops", "Administration \xB7 Boutiques"],
          ["/admin/announcements", "Administration \xB7 Annonces"],
          ["/admin", "Administration"],
          ["/categories", "Cat\xE9gories"],
          ["/products", "Produits"],
          ["/annonces", "Annonces"],
          ["/orders", "Mes commandes"],
          ["/profile", "Mon profil"],
          ["/change-password", "Mot de passe"]
        ];
        return pages.find(([prefix]) => path === prefix || path.startsWith(prefix + "/"))?.[1] ?? "Espace vendeur";
      },
      ...ngDevMode ? [{ debugName: "currentPageLabel" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tickerVisible = signal(
      false,
      ...ngDevMode ? [{ debugName: "tickerVisible" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalHeaderOffset = computed(
      () => this.headerHeight() + (this.tickerVisible() ? 42 : 0),
      ...ngDevMode ? [{ debugName: "totalHeaderOffset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bannerProducts = computed(
      () => this.cartService.previewProducts(),
      ...ngDevMode ? [{ debugName: "bannerProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bannerIndex = signal(
      0,
      ...ngDevMode ? [{ debugName: "bannerIndex" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.descExpanded = signal(
      false,
      ...ngDevMode ? [{ debugName: "descExpanded" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      const url = e.urlAfterRedirects;
      this.currentUrl.set(url);
      const pathname = url.split("?")[0].split("#")[0];
      this.isPublicRoute.set(pathname.startsWith("/shop/") || pathname === "/cart" || pathname.startsWith("/cart/"));
      this.isStorefrontRoute.set(pathname.startsWith("/shop/"));
      this.isAuthRoute.set(pathname.startsWith("/login") || pathname.startsWith("/register") || pathname.startsWith("/auth/") || pathname === "/shops" || pathname.startsWith("/shops/") || pathname === "/discover-shop" || pathname.startsWith("/discover-shop/") || pathname === "/");
    });
    effect(() => {
      const count = this.bannerProducts().length;
      this.bannerIndex.set(0);
      clearInterval(this.bannerTimer);
      if (count > 1) {
        this.bannerTimer = setInterval(() => {
          this.bannerIndex.update((i) => (i + 1) % count);
        }, 3500);
      }
    });
    effect(() => {
      this.cartService.company()?.slug;
      this.descExpanded.set(false);
    });
    effect(() => {
      const pathname = this.currentUrl().split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
      const isWhitePublicPage = pathname === "/" || pathname === "/shops" || pathname.startsWith("/shops/") || pathname === "/discover-shop" || pathname.startsWith("/discover-shop/") || pathname === "/login" || pathname.startsWith("/login/") || pathname === "/register" || pathname.startsWith("/register/") || pathname === "/auth" || pathname.startsWith("/auth/");
      const color = isWhitePublicPage ? void 0 : this.coverColor();
      if (color) {
        document.documentElement.style.setProperty("--cover-color", color);
      } else {
        document.documentElement.style.removeProperty("--cover-color");
      }
      this.themeService.setThemeColor(color);
      const revision = ++this.statusBarRevision;
      this.statusBarQueue = this.statusBarQueue.catch((error) => {
        console.error("Erreur pr\xE9c\xE9dente de la barre syst\xE8me :", error);
      }).then(() => __async(this, null, function* () {
        if (revision !== this.statusBarRevision) {
          return;
        }
        try {
          if (isWhitePublicPage) {
            yield this.statusBarService.setPublicPageStatusBar();
          } else {
            yield this.statusBarService.setTheme(color || "#526E78");
          }
        } catch (error) {
          console.error("Erreur de mise \xE0 jour de la barre syst\xE8me :", error);
        }
      }));
    });
    effect(() => {
      const root = document.documentElement;
      root.style.setProperty("--statusbar-inset", "var(--safe-area-inset-top, env(safe-area-inset-top, 0px))");
      const tickerHeight = this.tickerVisible() ? "calc(42px + var(--statusbar-inset))" : "var(--statusbar-inset)";
      root.style.setProperty("--ticker-h", tickerHeight);
    });
  }
  onTickerContent(hasContent) {
    this.tickerVisible.set(hasContent);
  }
  setBannerIndex(i) {
    this.bannerIndex.set(i);
  }
  openBannerProduct(productId) {
    this.cartService.requestOpenProduct(productId);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.orderService.retryPending();
      window.addEventListener("online", this.onlineHandler);
      if (this.authService.isLoggedIn()) {
        this.pushService.init();
      }
      this.visibilityHandler = () => {
        if (!document.hidden && this.authService.isLoggedIn()) {
          this.ordersService.reload();
          this.productService.reload();
          this.categoryService.reload();
        }
      };
      document.addEventListener("visibilitychange", this.visibilityHandler);
      if (!Capacitor.isNativePlatform()) {
        return;
      }
      void this.appUpdateService.checkForUpdate();
      this.backButtonListener = App.addListener("backButton", ({ canGoBack }) => {
        if (canGoBack) {
          window.history.back();
        } else {
          App.exitApp();
        }
      });
    });
  }
  ngAfterViewInit() {
    return __async(this, null, function* () {
      const el = this.mobileHeaderEl?.nativeElement;
      if (!el || typeof ResizeObserver === "undefined")
        return;
      this.headerResizeObserver = new ResizeObserver((entries) => {
        const height = entries[0]?.contentRect.height;
        if (height)
          this.headerHeight.set(Math.ceil(height));
      });
      this.headerResizeObserver.observe(el);
    });
  }
  ngOnDestroy() {
    return __async(this, null, function* () {
      if (this.visibilityHandler) {
        document.removeEventListener("visibilitychange", this.visibilityHandler);
      }
      window.removeEventListener("online", this.onlineHandler);
      clearInterval(this.bannerTimer);
      this.headerResizeObserver?.disconnect();
      if (this.backButtonListener) {
        const listener = yield this.backButtonListener;
        yield listener.remove();
      }
    });
  }
  selectPublicCategory(id) {
    this.cartService.selectCategory(id);
    const slug = this.cartService.company()?.slug;
    if (slug && !this.router.url.startsWith("/shop")) {
      this.router.navigate(["/shop", slug]);
    }
  }
  openCart() {
    if (window.innerWidth > 768) {
      this.cartDrawer.open();
    } else {
      this.router.navigate(["/cart"]);
    }
  }
  contactWhatsApp() {
    const company = this.cartService.company();
    if (!company)
      return;
    const msg = encodeURIComponent("Bonjour, je viens de votre boutique en ligne");
    const phone = company.fullPhone ?? company.phone;
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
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
  static {
    this.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], viewQuery: function AppComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c04, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.mobileHeaderEl = _t.first);
      }
    }, decls: 4, vars: 2, consts: [["mobileHeaderEl", ""], [3, "hasContent", "coverColor"], [1, "app-layout"], [1, "sidebar", "sidebar-light"], [1, "header-bg"], [1, "main-content"], [3, "coverColor", "isAdmin"], [3, "coverColor"], [1, "mobile-header"], [1, "header-content"], [1, "mobile-header-public"], [1, "mobile-header-admin", 3, "--%NS%cover-color"], [1, "mobile-shop-banner", 3, "margin-top"], [1, "mobile-shop-card", 3, "margin-top"], [1, "page-container"], ["aria-label", "Navigation", 1, "mobile-bottom-nav", "mobile-bottom-nav--admin", 3, "--%NS%cover-color"], [1, "mobile-bottom-nav", 3, "--%NS%cover-color"], [1, "skel-sidebar-logo"], [1, "skel-white", "skel-sidebar-avatar"], [1, "skel-sidebar-meta"], [1, "skel-white", "skel-sidebar-name"], [1, "skel-white", "skel-sidebar-desc"], [1, "skel-white", "skel-sidebar-loc"], [1, "skel-sidebar-nav"], [1, "skel-nav-item"], [1, "skel-white", "skel-nav-icon"], [1, "skel-white", "skel-nav-label"], [1, "sidebar-logo"], [1, "shop-logo"], [3, "src", "alt"], [1, "product-emoji"], [1, "shop-meta"], [1, "shop-name"], [1, "shop-desc"], [1, "logo-tagline"], [1, "shop-location"], [1, "sidebar-nav"], ["matRipple", "", 1, "nav-item", 3, "click"], [1, "nav-icon"], [1, "nav-label"], ["matRipple", "", 1, "nav-item", 3, "active"], ["matRipple", "", 1, "nav-item", "nav-cart", 3, "click"], [1, "nav-badge"], [1, "sidebar-footer"], [1, "wa-sidebar-btn", 3, "click"], ["viewBox", "0 0 32 32", "xmlns", "http://www.w3.org/2000/svg", 1, "wa-sidebar-logo"], ["d", "M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.822 6.51L4 29l7.695-1.793A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22a9.94 9.94 0 0 1-5.09-1.396l-.364-.216-4.566 1.064 1.088-4.44-.237-.373A9.96 9.96 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.47-7.47c-.3-.15-1.77-.873-2.044-.972-.273-.1-.472-.15-.67.15-.2.298-.772.972-.946 1.17-.174.2-.348.224-.647.075-.3-.15-1.265-.466-2.41-1.485-.89-.794-1.491-1.774-1.665-2.073-.175-.3-.019-.462.131-.61.135-.134.3-.35.45-.524.15-.175.2-.3.3-.498.1-.2.05-.374-.025-.524-.075-.15-.67-1.614-.917-2.21-.242-.58-.488-.5-.67-.51l-.57-.01c-.2 0-.524.075-.798.374-.273.3-1.04 1.017-1.04 2.48s1.065 2.877 1.213 3.075c.15.2 2.096 3.2 5.077 4.487.71.307 1.263.49 1.695.627.712.227 1.36.195 1.872.118.571-.085 1.77-.724 2.02-1.422.248-.698.248-1.297.174-1.422-.075-.124-.273-.2-.572-.348z", "fill", "currentColor"], [3, "error", "src", "alt"], [1, "as-brand"], [1, "as-shop"], [1, "as-logo"], [1, "as-shop-meta"], [1, "as-shop-name"], [1, "as-shop-sub"], [1, "as-view-shop", 3, "routerLink"], ["aria-label", "Navigation principale", 1, "as-nav"], [1, "as-section"], ["routerLinkActive", "active", "ariaCurrentWhenActive", "page", "matRipple", "", 1, "as-item", 3, "routerLink"], [1, "as-footer"], ["href", "tel:+22665704696", 1, "as-help"], [1, "as-help-icon"], [1, "as-help-text"], [1, "as-help-call"], ["type", "button", "matRipple", "", 1, "as-logout"], ["routerLink", "/login", "matRipple", "", 1, "as-logout"], [1, "as-view-arrow"], [1, "as-item-icon"], [1, "as-item-label"], [1, "as-badge"], [1, "as-section", "as-section--admin"], ["routerLinkActive", "active", "ariaCurrentWhenActive", "page", "matRipple", "", 1, "as-item", "as-item--admin", 3, "routerLink"], ["type", "button", "matRipple", "", 1, "as-logout", 3, "click"], [1, "skel-mobile-logo"], [1, "skel-white", "skel-mobile-avatar"], [1, "skel-mobile-meta"], [1, "skel-white", "skel-mobile-name"], [1, "skel-white", "skel-mobile-desc"], [1, "skel-mobile-nav"], [1, "skel-white", "skel-mobile-nav-item"], [1, "mobile-logo"], [1, "mobile-header-actions"], ["routerLink", "/cart", "aria-label", "Panier", 1, "icon-btn", "cart-btn"], [1, "cart-badge"], [1, "mobile-header-admin"], [1, "mh-brand"], [1, "mh-logo"], [1, "mh-meta"], [1, "mh-name"], [1, "mh-page"], [1, "mh-actions"], ["routerLink", "/login", 1, "mh-btn", "mh-btn--text"], ["aria-label", "Voir ma boutique", "title", "Voir ma boutique", 1, "mh-btn", 3, "routerLink"], ["type", "button", "aria-label", "Se d\xE9connecter", "title", "Se d\xE9connecter", 1, "mh-btn", 3, "click"], [1, "mobile-shop-banner"], [1, "banner-img", 3, "active", "src", "alt"], [1, "banner-overlay"], [1, "banner-shop-name"], [1, "banner-dots"], [1, "banner-img", 3, "click", "src", "alt"], ["type", "button", 1, "banner-dot", 3, "active"], ["type", "button", 1, "banner-dot", 3, "click"], [1, "mobile-shop-card"], [1, "mobile-shop-avatar"], [1, "avatar-img-wrap"], [1, "verified-badge"], [1, "mobile-shop-info"], [1, "mobile-shop-name"], [1, "mobile-shop-desc"], ["type", "button", 1, "mobile-shop-desc-toggle"], ["type", "button", 1, "mobile-shop-desc-toggle", 3, "click"], ["aria-label", "Navigation", 1, "mobile-bottom-nav", "mobile-bottom-nav--admin"], ["routerLinkActive", "mbn-active", "ariaCurrentWhenActive", "page", 1, "mbn-item", 3, "routerLink"], [1, "mbn-icon-wrap"], [1, "mbn-badge"], [1, "mbn-label"], [1, "mobile-bottom-nav"], ["routerLinkActive", "mbn-active", 1, "mbn-item", 3, "click", "routerLink"], ["routerLink", "/cart", "routerLinkActive", "mbn-active", 1, "mbn-item"], [1, "mbn-item", 3, "click"]], template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-top-ticker", 1);
        \u0275\u0275listener("hasContent", function AppComponent_Template_app_top_ticker_hasContent_0_listener($event) {
          return ctx.onTickerContent($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(1, AppComponent_Conditional_1_Template, 1, 0, "router-outlet")(2, AppComponent_Conditional_2_Template, 2, 0)(3, AppComponent_Conditional_3_Template, 23, 25, "div", 2);
      }
      if (rf & 2) {
        \u0275\u0275property("coverColor", ctx.coverColor());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isAuthRoute() ? 1 : ctx.isStorefrontRoute() ? 2 : 3);
      }
    }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, MatIcon, MatRippleModule, MatRipple, TopTickerComponent, TopbarComponent, PublicTopbarComponent, CartDrawerComponent], styles: ['@charset "UTF-8";\n\n\n.app-layout[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  padding-top: var(--%NS%ticker-h, 0);\n}\n@media (max-width: 768px) {\n  .app-layout[_ngcontent-%COMP%] {\n    padding-top: 0;\n  }\n}\n.header-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(0, 0, 0, 0.35),\n      rgba(0, 0, 0, 0.1));\n  pointer-events: none;\n}\n.sidebar[_ngcontent-%COMP%] {\n  width: 340px;\n  min-height: 100vh;\n  background: var(--%NS%cover-color, var(--%NS%bg-sidebar));\n  display: flex;\n  flex-direction: column;\n  position: fixed;\n  left: 0;\n  top: var(--%NS%ticker-h, 0);\n  bottom: 0;\n  z-index: 300;\n  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.2);\n}\n.shop-logo[_ngcontent-%COMP%] {\n  font-size: 52px;\n  width: 80px;\n  height: 80px;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.18);\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.shop-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n  border-radius: 20px;\n  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));\n}\n.shop-meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.shop-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 900;\n  font-size: 26px;\n  color: white;\n  margin: 0 0 6px;\n  line-height: 1.2;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\n}\n.shop-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: rgba(255, 255, 255, 0.8);\n  margin: 0 0 8px;\n  line-height: 1.5;\n}\n.shop-location[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.shop-location[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.sidebar-logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 28px 20px 24px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.sidebar-logo[_ngcontent-%COMP%]   .logo-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  width: 48px;\n  height: 48px;\n  background: var(--%NS%primary);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(232, 82, 26, 0.4);\n}\n.sidebar-logo[_ngcontent-%COMP%]   .logo-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 900;\n  font-size: 18px;\n  color: white;\n  display: block;\n}\n.sidebar-logo[_ngcontent-%COMP%]   .logo-tagline[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n}\n.sidebar-nav[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(255, 255, 255, 0.2) transparent;\n}\n.sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 4px;\n}\n.sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 4px;\n}\n.sidebar-nav[_ngcontent-%COMP%] {\n  padding: 20px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: var(--%NS%radius-sm);\n  text-decoration: none;\n  color: rgba(255, 255, 255, 0.6);\n  font-family: var(--%NS%font-display);\n  font-weight: 600;\n  font-size: 15px;\n  transition: var(--%NS%transition);\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  width: 100%;\n  box-sizing: border-box;\n}\n.nav-item[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: rgba(255, 255, 255, 0.5);\n  transition: var(--%NS%transition);\n}\n.nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.12);\n  color: white;\n}\n.nav-item[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.9);\n}\n.nav-item.active[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: white;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.3);\n}\n.nav-item.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: white;\n}\n@keyframes _ngcontent-%COMP%_shimmer-white {\n  0% {\n    background-position: -400px 0;\n  }\n  100% {\n    background-position: 400px 0;\n  }\n}\n.skel-white[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0.07) 25%,\n      rgba(255, 255, 255, 0.18) 50%,\n      rgba(255, 255, 255, 0.07) 75%);\n  background-size: 800px 100%;\n  animation: _ngcontent-%COMP%_shimmer-white 1.4s infinite linear;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.skel-sidebar-logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 28px 20px 24px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.skel-sidebar-avatar[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 20px;\n}\n.skel-sidebar-meta[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.skel-sidebar-name[_ngcontent-%COMP%] {\n  height: 22px;\n  width: 75%;\n  border-radius: 6px;\n}\n.skel-sidebar-desc[_ngcontent-%COMP%] {\n  height: 12px;\n  width: 90%;\n  border-radius: 6px;\n}\n.skel-sidebar-loc[_ngcontent-%COMP%] {\n  height: 11px;\n  width: 55%;\n  border-radius: 6px;\n}\n.skel-sidebar-nav[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 20px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 10px;\n}\n.skel-nav-icon[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n}\n.skel-nav-label[_ngcontent-%COMP%] {\n  height: 13px;\n  flex: 1;\n  border-radius: 6px;\n}\n.skel-mobile-logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding-bottom: 12px;\n}\n.skel-mobile-avatar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 14px;\n  flex-shrink: 0;\n}\n.skel-mobile-meta[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.skel-mobile-name[_ngcontent-%COMP%] {\n  height: 16px;\n  width: 60%;\n  border-radius: 6px;\n}\n.skel-mobile-desc[_ngcontent-%COMP%] {\n  height: 11px;\n  width: 80%;\n  border-radius: 6px;\n}\n.skel-mobile-nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n}\n.skel-mobile-nav-item[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 52px;\n  border-radius: 10px 10px 0 0;\n}\n.admin-divider[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 16px 6px;\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.3);\n}\n.admin-divider[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #a5b4fc;\n}\n.nav-item-admin[_ngcontent-%COMP%] {\n  color: rgba(165, 180, 252, 0.7);\n}\n.nav-item-admin[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: rgba(165, 180, 252, 0.5);\n}\n.nav-item-admin[_ngcontent-%COMP%]:hover {\n  background: rgba(99, 102, 241, 0.15);\n  color: #a5b4fc;\n}\n.nav-item-admin[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n}\n.nav-item-admin.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #818cf8);\n  color: #fff;\n  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.4);\n}\n.nav-item-admin.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.sidebar-footer[_ngcontent-%COMP%] {\n  padding: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.sidebar-footer[_ngcontent-%COMP%]   .country-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.4);\n}\n.wa-sidebar-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #25D366,\n      #128C7E);\n  border: none;\n  border-radius: var(--%NS%radius-sm);\n  padding: 10px 14px;\n  color: #fff;\n  font-family: var(--%NS%font-display);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n}\n.wa-sidebar-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.wa-sidebar-btn[_ngcontent-%COMP%]   .wa-sidebar-logo[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.user-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 12px 4px;\n  padding: 12px 14px;\n  background: rgba(255, 255, 255, 0.07);\n  border-radius: var(--%NS%radius-sm);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.user-card[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n  font-size: 26px;\n  width: 44px;\n  height: 44px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.user-card[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.user-card[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 800;\n  font-size: 14px;\n  color: #fff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.user-card[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n}\n.btn-logout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 11px 14px;\n  background: rgba(229, 57, 53, 0.12);\n  border: 1px solid rgba(229, 57, 53, 0.3);\n  border-radius: var(--%NS%radius-sm);\n  color: #ff7979;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n}\n.btn-logout[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.btn-logout[_ngcontent-%COMP%]:hover {\n  background: rgba(229, 57, 53, 0.22);\n  border-color: rgba(229, 57, 53, 0.6);\n}\n.btn-login[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 11px 14px;\n  background: rgba(232, 82, 26, 0.15);\n  border: 1px solid rgba(232, 82, 26, 0.35);\n  border-radius: var(--%NS%radius-sm);\n  color: var(--%NS%secondary);\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n}\n.btn-login[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.btn-login[_ngcontent-%COMP%]:hover {\n  background: rgba(232, 82, 26, 0.25);\n}\n.mobile-user[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.mobile-user[_ngcontent-%COMP%]   .mobile-user-avatar[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.mobile-user[_ngcontent-%COMP%]   .mobile-user-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 13px;\n  color: #fff;\n  max-width: 120px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mobile-header-public[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  gap: 10px;\n}\n.mobile-header-public[_ngcontent-%COMP%]   .mobile-logo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n}\n.mobile-menu-btn[_ngcontent-%COMP%], \n.icon-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  background: none;\n  border: none;\n  color: #374151;\n  cursor: pointer;\n  text-decoration: none;\n}\n.mobile-menu-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], \n.icon-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.mobile-header-actions[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.cart-btn[_ngcontent-%COMP%] {\n  position: relative;\n}\n.cart-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  min-width: 16px;\n  height: 16px;\n  background: var(--%NS%primary);\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n}\n.mobile-shop-banner[_ngcontent-%COMP%] {\n  display: none;\n  position: relative;\n  width: 100%;\n  height: 250px;\n  overflow: hidden;\n  background: var(--%NS%cover-color, var(--%NS%bg-sidebar));\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-img[_ngcontent-%COMP%] {\n  display: block;\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  object-position: center;\n  opacity: 0;\n  cursor: pointer;\n  pointer-events: none;\n  transition: opacity 0.6s ease;\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-img.active[_ngcontent-%COMP%] {\n  opacity: 1;\n  pointer-events: auto;\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.4),\n      rgba(0, 0, 0, 0) 40%);\n  pointer-events: none;\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-shop-name[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 16px;\n  bottom: 16px;\n  max-width: calc(100% - 70px);\n  font-family: var(--%NS%font-display);\n  font-weight: 900;\n  font-size: 21px;\n  color: #fff;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-dots[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 16px;\n  bottom: 20px;\n  display: flex;\n  gap: 6px;\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.5);\n  border: none;\n  padding: 0;\n  cursor: pointer;\n  transition: background 0.2s, width 0.2s;\n}\n.mobile-shop-banner[_ngcontent-%COMP%]   .banner-dot.active[_ngcontent-%COMP%] {\n  background: #fff;\n  width: 16px;\n  border-radius: 3px;\n}\n.mobile-shop-card[_ngcontent-%COMP%] {\n  display: none;\n  align-items: flex-end;\n  gap: 12px;\n  padding: 0 16px 14px;\n  background: #fff;\n}\n@media (max-width: 768px) {\n  .mobile-shop-card[_ngcontent-%COMP%] {\n    padding: 0 5px 14px;\n  }\n}\n.mobile-shop-avatar[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n  width: 64px;\n  height: 64px;\n  border-radius: 16px;\n  border: 3px solid #fff;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\n  background: #f3f4f6;\n}\n.mobile-shop-avatar[_ngcontent-%COMP%]   .avatar-img-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border-radius: 13px;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.mobile-shop-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.mobile-shop-avatar[_ngcontent-%COMP%]   .product-emoji[_ngcontent-%COMP%] {\n  font-size: 30px;\n}\n.mobile-shop-avatar[_ngcontent-%COMP%]   .verified-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -4px;\n  bottom: -4px;\n  width: 22px;\n  height: 22px;\n  background: #22c55e;\n  border-radius: 50%;\n  border: 2.5px solid #fff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1;\n}\n.mobile-shop-avatar[_ngcontent-%COMP%]   .verified-badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n  line-height: 13px;\n  color: #fff;\n}\n.mobile-shop-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding-bottom: 2px;\n}\n.mobile-shop-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 800;\n  font-size: 17px;\n  color: #111827;\n  margin: 0 0 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mobile-shop-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n  margin: 0;\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.mobile-shop-desc.expanded[_ngcontent-%COMP%] {\n  -webkit-line-clamp: unset;\n  line-clamp: unset;\n  overflow: visible;\n}\n.mobile-shop-desc-toggle[_ngcontent-%COMP%] {\n  display: block;\n  margin: 2px 0 0;\n  padding: 0;\n  background: none;\n  border: none;\n  color: var(--%NS%cover-color, var(--%NS%primary));\n  font-family: var(--%NS%font-display);\n  font-size: 11.5px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.mobile-logout-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  background: rgba(229, 57, 53, 0.2);\n  border: 1px solid rgba(229, 57, 53, 0.4);\n  border-radius: 8px;\n  color: #ff9090;\n  cursor: pointer;\n  transition: var(--%NS%transition);\n}\n.mobile-logout-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.mobile-logout-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(229, 57, 53, 0.35);\n}\n.mobile-login-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 12px;\n  background: rgba(232, 82, 26, 0.2);\n  border-radius: 8px;\n  color: var(--%NS%secondary);\n  font-family: var(--%NS%font-display);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n}\n.mobile-login-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.nav-cart[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  padding-top: 16px;\n}\n.nav-badge[_ngcontent-%COMP%] {\n  margin-left: auto;\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  min-width: 20px;\n  height: 20px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n}\n.nav-badge-warning[_ngcontent-%COMP%] {\n  background: #f59e0b;\n  color: #fff;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%] {\n  background: #ffffff;\n  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.08);\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .header-bg[_ngcontent-%COMP%] {\n  display: none;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .shop-name[_ngcontent-%COMP%] {\n  color: #111827;\n  text-shadow: none;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .shop-desc[_ngcontent-%COMP%] {\n  color: #6b7280;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .shop-location[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .logo-tagline[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .sidebar-logo[_ngcontent-%COMP%] {\n  border-bottom-color: #f3f4f6;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .sidebar-nav[_ngcontent-%COMP%] {\n  scrollbar-color: rgba(0, 0, 0, 0.1) transparent;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.1);\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%] {\n  color: #374151;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  color: #111827;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--%NS%cover-color, var(--%NS%primary)),\n      color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 80%, white));\n  color: #ffffff;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .admin-divider[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .admin-divider[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #d1d5db;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item-admin[_ngcontent-%COMP%] {\n  color: #6b7280;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item-admin[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item-admin[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  color: #374151;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item-admin[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%] {\n  color: #6366f1;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item-admin.active[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #818cf8);\n  color: #fff;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .nav-item-admin.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .sidebar-footer[_ngcontent-%COMP%] {\n  border-top-color: #f3f4f6;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .btn-logout[_ngcontent-%COMP%] {\n  background: rgba(229, 57, 53, 0.06);\n  border-color: rgba(229, 57, 53, 0.2);\n  color: #ef4444;\n}\n.sidebar.sidebar-light[_ngcontent-%COMP%]   .btn-logout[_ngcontent-%COMP%]:hover {\n  background: rgba(229, 57, 53, 0.12);\n}\n.help-widget[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--%NS%cover-color, var(--%NS%primary)),\n      color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 70%, black));\n  border-radius: var(--%NS%radius-sm);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.help-widget[_ngcontent-%COMP%]   .help-widget-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-weight: 800;\n  font-size: 13px;\n  color: #ffffff;\n  margin: 0;\n}\n.help-widget[_ngcontent-%COMP%]   .help-widget-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.7);\n  margin: 0;\n  line-height: 1.5;\n}\n.help-widget[_ngcontent-%COMP%]   .help-widget-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 4px;\n  padding: 8px 10px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 8px;\n  text-decoration: none;\n  color: #ffffff;\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n  font-size: 11px;\n  transition: background 0.15s;\n}\n.help-widget[_ngcontent-%COMP%]   .help-widget-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  flex-shrink: 0;\n}\n.help-widget[_ngcontent-%COMP%]   .help-widget-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  margin-left: 340px;\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-x: hidden;\n}\n.main-content.with-topbar[_ngcontent-%COMP%]   .page-container[_ngcontent-%COMP%] {\n  padding: 4px;\n}\n@media (max-width: 768px) {\n  .main-content.with-topbar[_ngcontent-%COMP%]   .page-container[_ngcontent-%COMP%]:not(.public-page) {\n    padding: 10px 8px 80px !important;\n    padding-top: calc(var(--%NS%ticker-h, 0px) + var(--%NS%mobile-header-height, 84px) + 8px) !important;\n    margin-top: 0 !important;\n    box-sizing: border-box;\n  }\n}\n.mobile-header[_ngcontent-%COMP%] {\n  display: none;\n}\n.mobile-header-admin[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n}\n.mobile-header-admin[_ngcontent-%COMP%]   .mobile-actions.btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.mobile-header-admin[_ngcontent-%COMP%]   .mobile-actions.btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 11px;\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n}\n.page-container[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 32px;\n  min-height: 100vh;\n}\n.page-container.public-page[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow: hidden;\n}\n@media (min-width: 769px) and (max-width: 1100px) {\n  .sidebar[_ngcontent-%COMP%] {\n    width: 240px;\n  }\n  .main-content[_ngcontent-%COMP%] {\n    margin-left: 240px;\n  }\n  .sidebar-logo[_ngcontent-%COMP%] {\n    padding: 20px 14px 18px;\n    gap: 10px;\n  }\n  .sidebar-logo[_ngcontent-%COMP%]   .logo-name[_ngcontent-%COMP%], \n   .sidebar-logo[_ngcontent-%COMP%]   .logo-tagline[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .shop-logo[_ngcontent-%COMP%] {\n    width: 58px;\n    height: 58px;\n    font-size: 36px;\n  }\n  .shop-name[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n  .shop-desc[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .nav-item[_ngcontent-%COMP%] {\n    padding: 11px 12px;\n    font-size: 13px;\n    gap: 10px;\n  }\n  .nav-badge[_ngcontent-%COMP%] {\n    font-size: 9px;\n    min-width: 16px;\n    height: 16px;\n  }\n}\n@media (max-width: 768px) {\n  .sidebar[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .main-content[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  .mobile-shop-banner[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .mobile-shop-card[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .mobile-header[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n    position: relative;\n    box-sizing: border-box;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public) {\n    position: fixed;\n    top: var(--%NS%ticker-h, var(--%NS%statusbar-inset, 0px));\n    left: 0;\n    right: 0;\n    width: 100%;\n    height: 84px;\n    min-height: 84px;\n    z-index: 60;\n    padding: 6px 12px;\n    box-sizing: border-box;\n    display: flex;\n    align-items: center;\n    background: var(--%NS%cover-color, #008060);\n    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)::before {\n    content: "";\n    position: absolute;\n    bottom: 100%;\n    left: 0;\n    right: 0;\n    height: var(--%NS%statusbar-inset, 0px);\n    background: var(--%NS%cover-color, #008060);\n    pointer-events: none;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .header-bg[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .header-content[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%] {\n    display: flex;\n    width: 100%;\n    height: 100%;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .mobile-logo[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 9px;\n    flex: 1;\n    min-width: 0;\n    padding-bottom: 0;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .shop-logo[_ngcontent-%COMP%] {\n    width: 48px;\n    height: 48px;\n    min-width: 48px;\n    font-size: 28px;\n    border-radius: 12px;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .shop-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    border-radius: 12px;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .shop-name[_ngcontent-%COMP%] {\n    font-size: 17px;\n    line-height: 1.2;\n    margin: 0 0 3px;\n    color: #fff;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .shop-desc[_ngcontent-%COMP%] {\n    font-size: 11px;\n    line-height: 1.2;\n    margin: 0 0 3px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .shop-location[_ngcontent-%COMP%] {\n    font-size: 10px;\n    line-height: 1.2;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-header-admin[_ngcontent-%COMP%]   .shop-location[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 13px;\n    width: 13px;\n    height: 13px;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public)   .mobile-actions[_ngcontent-%COMP%] {\n    flex-shrink: 0;\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%] {\n    position: fixed;\n    top: var(--%NS%ticker-h, var(--%NS%statusbar-inset, 0px));\n    left: 0;\n    right: 0;\n    z-index: 60;\n    box-sizing: border-box;\n    background: var(--%NS%cover-color, var(--%NS%bg-sidebar));\n    padding: 10px 5px;\n    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%]::before {\n    content: "";\n    position: absolute;\n    bottom: 100%;\n    left: 0;\n    right: 0;\n    height: var(--%NS%statusbar-inset, 0px);\n    background: var(--%NS%cover-color, var(--%NS%bg-sidebar));\n    pointer-events: none;\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%]   .header-bg[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%]   .shop-logo[_ngcontent-%COMP%] {\n    width: 34px;\n    height: 34px;\n    font-size: 20px;\n    border-radius: 10px;\n    background: rgba(255, 255, 255, 0.18);\n    box-shadow: none;\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%]   .shop-name[_ngcontent-%COMP%] {\n    font-family: var(--%NS%font-display);\n    font-weight: 800;\n    font-size: 16px;\n    color: #fff;\n    text-shadow: none;\n    margin: 0;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%]   .mobile-menu-btn[_ngcontent-%COMP%], \n   .mobile-header.is-public[_ngcontent-%COMP%]   .icon-btn[_ngcontent-%COMP%] {\n    color: #fff;\n  }\n  .mobile-header.is-public[_ngcontent-%COMP%]   .mobile-logo[_ngcontent-%COMP%] {\n    padding-bottom: 0;\n  }\n  .mobile-header[_ngcontent-%COMP%]   .mobile-logo[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding-bottom: 12px;\n  }\n  .mobile-header[_ngcontent-%COMP%]   .mobile-logo[_ngcontent-%COMP%]   .mobile-title[_ngcontent-%COMP%] {\n    font-family: var(--%NS%font-display);\n    font-weight: 900;\n    font-size: 18px;\n    color: white;\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 3px;\n    margin-top: 6px;\n    background: rgba(99, 102, 241, 0.18);\n    border-radius: var(--%NS%radius-sm);\n    padding: 4px 6px;\n    border: 1px solid rgba(165, 180, 252, 0.25);\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%]   .admin-bar-label[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    gap: 3px;\n    font-size: 9px;\n    font-weight: 800;\n    letter-spacing: 0.6px;\n    text-transform: uppercase;\n    color: rgba(165, 180, 252, 0.7);\n    padding: 0 6px;\n    white-space: nowrap;\n    flex-shrink: 0;\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%]   .admin-bar-label[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 12px;\n    width: 12px;\n    height: 12px;\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%]   .mobile-admin-item[_ngcontent-%COMP%] {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 2px;\n    padding: 7px 6px;\n    text-decoration: none;\n    font-size: 11px;\n    font-family: var(--%NS%font-display);\n    font-weight: 700;\n    border-radius: var(--%NS%radius-sm);\n    color: rgba(165, 180, 252, 0.85);\n    transition: var(--%NS%transition);\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%]   .mobile-admin-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 18px;\n    width: 18px;\n    height: 18px;\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%]   .mobile-admin-item.active-admin-mobile[_ngcontent-%COMP%] {\n    background: rgba(99, 102, 241, 0.5);\n    color: #fff;\n  }\n  .mobile-admin-bar[_ngcontent-%COMP%]   .mobile-admin-item[_ngcontent-%COMP%]:hover {\n    background: rgba(99, 102, 241, 0.3);\n    color: #fff;\n  }\n  .mobile-nav[_ngcontent-%COMP%] {\n    display: flex;\n    gap: 4px;\n  }\n  .mobile-nav[_ngcontent-%COMP%]   .mobile-nav-item[_ngcontent-%COMP%] {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    padding: 10px 8px;\n    background: rgba(255, 255, 255, 0.2);\n    text-decoration: none;\n    font-size: 13px;\n    font-family: var(--%NS%font-display);\n    font-weight: 700;\n    border-radius: var(--%NS%radius-sm) var(--%NS%radius-sm) 0 0;\n    border: none;\n    cursor: pointer;\n    box-sizing: border-box;\n    color: white;\n    transition: var(--%NS%transition);\n  }\n  .mobile-nav[_ngcontent-%COMP%]   .mobile-nav-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n    width: 20px;\n    height: 20px;\n  }\n  .mobile-nav[_ngcontent-%COMP%]   .mobile-nav-item.active-mobile[_ngcontent-%COMP%] {\n    background: var(--%NS%cover-color, var(--%NS%primary));\n    color: white;\n  }\n  .mobile-nav[_ngcontent-%COMP%]   .mobile-nav-item[_ngcontent-%COMP%]   .mobile-cart-icon[_ngcontent-%COMP%] {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n  .mobile-nav[_ngcontent-%COMP%]   .mobile-nav-item[_ngcontent-%COMP%]   .mobile-badge[_ngcontent-%COMP%] {\n    position: absolute;\n    top: -6px;\n    right: -8px;\n    background: var(--%NS%cover-color, var(--%NS%primary));\n    color: #fff;\n    font-size: 9px;\n    font-weight: 800;\n    min-width: 16px;\n    height: 16px;\n    border-radius: 8px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0 4px;\n  }\n  .mobile-nav[_ngcontent-%COMP%]   .mobile-nav-item[_ngcontent-%COMP%]   .mobile-badge-warning[_ngcontent-%COMP%] {\n    background: #f59e0b;\n  }\n  .page-container[_ngcontent-%COMP%] {\n    padding: 16px;\n    margin-bottom: 70px;\n    min-height: auto;\n  }\n}\n.mobile-bottom-nav[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 768px) {\n  .mobile-bottom-nav[_ngcontent-%COMP%] {\n    display: flex;\n    position: fixed;\n    bottom: 0;\n    left: 0;\n    right: 0;\n    width: 100%;\n    box-sizing: border-box;\n    background: #ffffff;\n    border-top: 2px solid var(--%NS%cover-color, #f3f4f6);\n    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);\n    z-index: 100;\n    padding-bottom: max(6px, env(safe-area-inset-bottom));\n    overflow: hidden;\n  }\n}\n.mbn-item[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  padding: 8px 4px 6px;\n  text-decoration: none;\n  color: #9ca3af;\n  font-family: var(--%NS%font-display);\n  font-size: 10px;\n  font-weight: 700;\n  transition: color 0.15s;\n  position: relative;\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n.mbn-item[_ngcontent-%COMP%]   .mbn-icon-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  transition: background 0.15s;\n}\n.mbn-item[_ngcontent-%COMP%]   .mbn-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.mbn-item.mbn-active[_ngcontent-%COMP%] {\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.mbn-item.mbn-active[_ngcontent-%COMP%]   .mbn-icon-wrap[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n}\n.mbn-label[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  width: 100%;\n  text-align: center;\n  font-size: clamp(8px, 2.5vw, 10px);\n}\n.mbn-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -3px;\n  right: -5px;\n  min-width: 16px;\n  height: 16px;\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n  border: 1.5px solid #fff;\n}\n.sidebar.sidebar--admin[_ngcontent-%COMP%] {\n  width: 272px;\n  background: #fff;\n  border-right: 1px solid #eef0f3;\n  box-shadow: none;\n}\n.main-content.main--admin[_ngcontent-%COMP%] {\n  margin-left: 272px;\n  background: #f8fafc;\n  --%NS%mobile-header-height: 64px;\n}\n.as-brand[_ngcontent-%COMP%] {\n  padding: 18px 16px 16px;\n  border-bottom: 1px solid #f1f3f5;\n}\n.as-shop[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.as-logo[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 46px;\n  height: 46px;\n  overflow: hidden;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 18%, white);\n  font-size: 24px;\n}\n.as-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.as-shop-meta[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.as-shop-name[_ngcontent-%COMP%] {\n  margin: 0 0 2px;\n  overflow: hidden;\n  font-family: var(--%NS%font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  line-height: 1.25;\n  color: #111827;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.as-shop-sub[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin: 0;\n  overflow: hidden;\n  font-size: 12px;\n  color: #6b7280;\n}\n.as-shop-sub[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.as-shop-sub[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #9ca3af;\n}\n.as-view-shop[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 14px 0 0;\n  padding: 9px 12px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 8%, white);\n  border: 1px solid color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 16%, white);\n  color: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 80%, black);\n  font-family: var(--%NS%font-display);\n  font-size: 13px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: background 0.15s, border-color 0.15s;\n}\n.as-view-shop[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.as-view-shop[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.as-view-shop[_ngcontent-%COMP%]   .as-view-arrow[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  opacity: 0.7;\n  transition: transform 0.15s;\n}\n.as-view-shop[_ngcontent-%COMP%]:hover {\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 13%, white);\n  border-color: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 30%, white);\n}\n.as-view-shop[_ngcontent-%COMP%]:hover   .as-view-arrow[_ngcontent-%COMP%] {\n  transform: translate(2px, -2px);\n}\n.as-view-shop[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cover-color, var(--%NS%primary));\n  outline-offset: 2px;\n}\n.as-nav[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 14px 12px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(0, 0, 0, 0.1) transparent;\n}\n.as-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 6px 0 6px;\n  padding: 0 10px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.as-section[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.as-section--admin[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  color: #6366f1;\n}\n.as-item[_ngcontent-%COMP%] {\n  --%NS%item-accent: var(--%NS%cover-color, var(--%NS%primary));\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 44px;\n  padding: 0 10px;\n  border-radius: 12px;\n  color: #374151;\n  font-family: var(--%NS%font-display);\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background 0.15s, color 0.15s;\n}\n.as-item[_ngcontent-%COMP%]:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.as-item[_ngcontent-%COMP%]:hover   .as-item-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%item-accent);\n}\n.as-item[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%item-accent);\n  outline-offset: 1px;\n}\n.as-item.active[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--%NS%item-accent) 10%, white);\n  color: color-mix(in srgb, var(--%NS%item-accent) 85%, black);\n  font-weight: 700;\n}\n.as-item.active[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: -12px;\n  top: 10px;\n  bottom: 10px;\n  width: 4px;\n  border-radius: 0 4px 4px 0;\n  background: var(--%NS%item-accent);\n}\n.as-item.active[_ngcontent-%COMP%]   .as-item-icon[_ngcontent-%COMP%] {\n  background: var(--%NS%item-accent);\n  color: #fff;\n}\n.as-item--admin[_ngcontent-%COMP%] {\n  --%NS%item-accent: #6366f1;\n}\n.as-item-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  color: #9ca3af;\n  transition: background 0.15s, color 0.15s;\n}\n.as-item-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.as-item-label[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.as-badge[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 22px;\n  height: 22px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: #d97706;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n}\n.as-footer[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px;\n  border-top: 1px solid #f1f3f5;\n}\n.as-help[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eef0f3;\n  color: inherit;\n  text-decoration: none;\n  transition: border-color 0.15s, background 0.15s;\n}\n.as-help[_ngcontent-%COMP%]:hover {\n  background: #fff;\n  border-color: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 30%, white);\n}\n.as-help[_ngcontent-%COMP%]:hover   .as-help-call[_ngcontent-%COMP%] {\n  background: var(--%NS%cover-color, var(--%NS%primary));\n  color: #fff;\n}\n.as-help[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--%NS%cover-color, var(--%NS%primary));\n  outline-offset: 2px;\n}\n.as-help-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 12%, white);\n  color: var(--%NS%cover-color, var(--%NS%primary));\n}\n.as-help-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.as-help-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  line-height: 1.3;\n}\n.as-help-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 13px;\n  font-weight: 800;\n  color: #111827;\n}\n.as-help-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n  white-space: nowrap;\n}\n.as-help-call[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  color: #6b7280;\n  font-size: 16px;\n  transition: background 0.15s, color 0.15s;\n}\n.as-logout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 42px;\n  margin: 0;\n  padding: 0 12px;\n  border: none;\n  border-radius: 12px;\n  background: transparent;\n  color: #6b7280;\n  font: inherit;\n  font-family: var(--%NS%font-display);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-decoration: none;\n  cursor: pointer;\n  transition: background 0.15s, color 0.15s;\n}\n.as-logout[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.as-logout[_ngcontent-%COMP%]:hover {\n  background: #fef2f2;\n  color: #dc2626;\n}\n.as-logout[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #dc2626;\n  outline-offset: 1px;\n}\n@media (min-width: 769px) and (max-width: 1100px) {\n  .sidebar.sidebar--admin[_ngcontent-%COMP%] {\n    width: 236px;\n  }\n  .main-content.main--admin[_ngcontent-%COMP%] {\n    margin-left: 236px;\n  }\n  .as-item[_ngcontent-%COMP%] {\n    font-size: 13.5px;\n    gap: 10px;\n  }\n}\n@media (max-width: 768px) {\n  .main-content.main--admin[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  .mobile-header[_ngcontent-%COMP%]:not(.is-public) {\n    height: 64px;\n    min-height: 64px;\n    padding: 0 12px 0 14px;\n    background:\n      linear-gradient(\n        135deg,\n        rgba(255, 255, 255, 0.08),\n        rgba(0, 0, 0, 0.08)),\n      var(--%NS%cover-color, #008060);\n    box-shadow: 0 6px 18px -10px rgba(0, 0, 0, 0.45);\n  }\n  .mh-brand[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 10px;\n  }\n  .mh-logo[_ngcontent-%COMP%] {\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 40px;\n    height: 40px;\n    overflow: hidden;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.2);\n    border: 1px solid rgba(255, 255, 255, 0.28);\n    font-size: 22px;\n  }\n  .mh-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n  .mh-meta[_ngcontent-%COMP%] {\n    min-width: 0;\n  }\n  .mh-name[_ngcontent-%COMP%] {\n    margin: 0;\n    overflow: hidden;\n    font-family: var(--%NS%font-display);\n    font-size: 16px;\n    font-weight: 800;\n    line-height: 1.2;\n    color: #fff;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .mh-page[_ngcontent-%COMP%] {\n    margin: 1px 0 0;\n    overflow: hidden;\n    font-size: 12px;\n    font-weight: 600;\n    color: rgba(255, 255, 255, 0.78);\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .mh-actions[_ngcontent-%COMP%] {\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n  }\n  .mh-btn[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    min-width: 38px;\n    height: 38px;\n    margin: 0;\n    padding: 0;\n    border: 1px solid rgba(255, 255, 255, 0.25);\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.14);\n    color: #fff;\n    font: inherit;\n    font-size: 13px;\n    font-weight: 700;\n    text-decoration: none;\n    cursor: pointer;\n    transition: background 0.15s;\n  }\n  .mh-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n    width: 20px;\n    height: 20px;\n  }\n  .mh-btn[_ngcontent-%COMP%]:active {\n    background: rgba(255, 255, 255, 0.26);\n  }\n  .mh-btn[_ngcontent-%COMP%]:focus-visible {\n    outline: 2px solid #fff;\n    outline-offset: 2px;\n  }\n  .mh-btn--text[_ngcontent-%COMP%] {\n    padding: 0 12px;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%] {\n    padding: 6px 6px max(6px, env(safe-area-inset-bottom));\n    border-top: 1px solid #eef0f3;\n    box-shadow: 0 -8px 24px -12px rgba(15, 23, 42, 0.18);\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(10px);\n    -webkit-backdrop-filter: blur(10px);\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-item[_ngcontent-%COMP%] {\n    gap: 2px;\n    padding: 4px 2px 2px;\n    color: #6b7280;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-item[_ngcontent-%COMP%]   .mbn-icon-wrap[_ngcontent-%COMP%] {\n    width: 52px;\n    height: 30px;\n    border-radius: 999px;\n    transition: background 0.2s, transform 0.2s;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-item.mbn-active[_ngcontent-%COMP%] {\n    color: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 85%, black);\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-item.mbn-active[_ngcontent-%COMP%]   .mbn-icon-wrap[_ngcontent-%COMP%] {\n    background: color-mix(in srgb, var(--%NS%cover-color, var(--%NS%primary)) 14%, white);\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-item.mbn-active[_ngcontent-%COMP%]   .mbn-label[_ngcontent-%COMP%] {\n    font-weight: 800;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-item[_ngcontent-%COMP%]:focus-visible {\n    outline: 2px solid var(--%NS%cover-color, var(--%NS%primary));\n    outline-offset: -2px;\n    border-radius: 12px;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-label[_ngcontent-%COMP%] {\n    font-size: clamp(9.5px, 2.7vw, 11px);\n    font-weight: 600;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin[_ngcontent-%COMP%]   .mbn-badge[_ngcontent-%COMP%] {\n    top: -2px;\n    right: 6px;\n    background: #d97706;\n  }\n}\n/*# sourceMappingURL=app.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, MatRippleModule, TopTickerComponent, TopbarComponent, PublicTopbarComponent, CartDrawerComponent], changeDetection: ChangeDetectionStrategy.Eager, template: `<app-top-ticker [coverColor]="coverColor()" (hasContent)="onTickerContent($event)" />\r
\r
@if (isAuthRoute()) {\r
  <router-outlet />\r
} @else if (isStorefrontRoute()) {\r
  <!-- Vitrine d'une boutique : mise en page compl\xE8te g\xE9r\xE9e par la page elle-m\xEAme -->\r
  <router-outlet />\r
  <app-cart-drawer />\r
} @else {\r
  <div class="app-layout">\r
    <!-- ===== SIDEBAR ===== -->\r
    <aside\r
      class="sidebar sidebar-light"\r
      [class.sidebar--admin]="!isPublicRoute()"\r
      [style.--cover-color]="coverColor()"\r
    >\r
      <div class="header-bg"></div>\r
      @if (isPublicRoute() && !cartService.company()) {\r
        <!-- \u2500\u2500 SIDEBAR SKELETON \u2500\u2500 -->\r
        <div class="skel-sidebar-logo">\r
          <div class="skel-white skel-sidebar-avatar"></div>\r
          <div class="skel-sidebar-meta">\r
            <div class="skel-white skel-sidebar-name"></div>\r
            <div class="skel-white skel-sidebar-desc"></div>\r
            <div class="skel-white skel-sidebar-loc"></div>\r
          </div>\r
        </div>\r
        <div class="skel-sidebar-nav">\r
          @for (i of [0,1,2,3,4]; track i) {\r
            <div class="skel-nav-item">\r
              <div class="skel-white skel-nav-icon"></div>\r
              <div class="skel-white skel-nav-label"></div>\r
            </div>\r
          }\r
        </div>\r
\r
      } @else if (isPublicRoute()) {\r
        <!-- \u2500\u2500 SIDEBAR PUBLIQUE \u2500\u2500 -->\r
        <div class="sidebar-logo">\r
          <div class="shop-logo">\r
            @if (isUrl($safeNavigationMigration(cartService.company()?.logo))) {\r
              <img [src]="$safeNavigationMigration(cartService.company()?.logo)" [alt]="$safeNavigationMigration(cartService.company()?.name)" (error)="onImgError($event)" />\r
            } @else {\r
              <span class="product-emoji">{{ cartService.company()?.logo || '\u{1F3EA}' }}</span>\r
            }\r
          </div>\r
          <div class="shop-meta">\r
            <h1 class="shop-name">\r
              {{ cartService.company()?.name ?? "Boutique" }}\r
            </h1>\r
            @if (cartService.company()?.description) {\r
              <p class="shop-desc">{{ cartService.company()?.description }}</p>\r
            } @else {\r
              <span class="logo-tagline">Boutique en ligne</span>\r
            }\r
            @if (cartService.company()?.address) {\r
              <div class="shop-location">\r
                <mat-icon>location_on</mat-icon>\r
                <span>{{ cartService.company()?.address }}</span>\r
              </div>\r
            }\r
          </div>\r
          <!-- <div class="logo-text">\r
          <span class="logo-name">{{ cartService.company()?.name ?? 'Boutique' }}</span>\r
          <span class="logo-tagline">Boutique en ligne</span>\r
        </div> -->\r
        </div>\r
\r
        <nav class="sidebar-nav">\r
          <button\r
            class="nav-item"\r
            [class.active]="cartService.selectedCategoryId() === null"\r
            (click)="selectPublicCategory(null)"\r
            matRipple\r
          >\r
            <mat-icon class="nav-icon">store</mat-icon>\r
            <span class="nav-label">Tous les produits</span>\r
          </button>\r
          @for (cat of cartService.categories(); track cat.id) {\r
            <button\r
              class="nav-item"\r
              [class.active]="cartService.selectedCategoryId() === cat.id"\r
              (click)="selectPublicCategory(cat.id)"\r
              matRipple\r
            >\r
              <mat-icon class="nav-icon">{{ cat.icon }}</mat-icon>\r
              <span class="nav-label">{{ cat.name }}</span>\r
            </button>\r
          }\r
          <button\r
            class="nav-item nav-cart"\r
            (click)="openCart()"\r
            matRipple\r
          >\r
            <mat-icon class="nav-icon">shopping_cart</mat-icon>\r
            <span class="nav-label">Mon panier</span>\r
            @if (cartService.getItems().length > 0) {\r
              <span class="nav-badge">{{ cartService.getItems().length }}</span>\r
            }\r
          </button>\r
        </nav>\r
\r
        <div class="sidebar-footer">\r
          <button class="wa-sidebar-btn" (click)="contactWhatsApp()">\r
            <svg class="wa-sidebar-logo" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">\r
              <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.61 1.822 6.51L4 29l7.695-1.793A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22a9.94 9.94 0 0 1-5.09-1.396l-.364-.216-4.566 1.064 1.088-4.44-.237-.373A9.96 9.96 0 0 1 6 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.47-7.47c-.3-.15-1.77-.873-2.044-.972-.273-.1-.472-.15-.67.15-.2.298-.772.972-.946 1.17-.174.2-.348.224-.647.075-.3-.15-1.265-.466-2.41-1.485-.89-.794-1.491-1.774-1.665-2.073-.175-.3-.019-.462.131-.61.135-.134.3-.35.45-.524.15-.175.2-.3.3-.498.1-.2.05-.374-.025-.524-.075-.15-.67-1.614-.917-2.21-.242-.58-.488-.5-.67-.51l-.57-.01c-.2 0-.524.075-.798.374-.273.3-1.04 1.017-1.04 2.48s1.065 2.877 1.213 3.075c.15.2 2.096 3.2 5.077 4.487.71.307 1.263.49 1.695.627.712.227 1.36.195 1.872.118.571-.085 1.77-.724 2.02-1.422.248-.698.248-1.297.174-1.422-.075-.124-.273-.2-.572-.348z" fill="currentColor"/>\r
            </svg>\r
            Contacter via WhatsApp\r
          </button>\r
          <!-- <div class="country-badge">\r
            <span>\u{1F1E7}\u{1F1EB}</span>\r
            <span>Burkina Faso</span>\r
          </div> -->\r
        </div>\r
      } @else {\r
        <!-- \u2500\u2500 SIDEBAR ADMIN \u2500\u2500 -->\r
        <div class="as-brand">\r
          <div class="as-shop">\r
            <div class="as-logo">\r
              @if (isUrl($safeNavigationMigration(authService.company()?.logo))) {\r
                <img [src]="$safeNavigationMigration(authService.company()?.logo)" [alt]="$safeNavigationMigration(authService.company()?.name)" (error)="onImgError($event)" />\r
              } @else {\r
                <span class="product-emoji">{{ authService.company()?.logo || '\u{1F3EA}' }}</span>\r
              }\r
            </div>\r
            <div class="as-shop-meta">\r
              <p class="as-shop-name">{{ authService.company()?.name ?? "Boutique" }}</p>\r
              @if (authService.company()?.address) {\r
                <p class="as-shop-sub">\r
                  <mat-icon>location_on</mat-icon>\r
                  <span>{{ authService.company()?.address }}</span>\r
                </p>\r
              } @else {\r
                <p class="as-shop-sub"><span>Boutique en ligne</span></p>\r
              }\r
            </div>\r
          </div>\r
          @if (authService.company()?.slug) {\r
            <a class="as-view-shop" [routerLink]="['/shop', $safeNavigationMigration(authService.company()?.slug)]">\r
              <mat-icon>storefront</mat-icon>\r
              <span>Voir ma boutique</span>\r
              <mat-icon class="as-view-arrow">arrow_outward</mat-icon>\r
            </a>\r
          }\r
        </div>\r
\r
        <nav class="as-nav" aria-label="Navigation principale">\r
          <p class="as-section">Gestion</p>\r
          @for (item of navItems; track item.route) {\r
            <a\r
              [routerLink]="item.route"\r
              routerLinkActive="active"\r
              ariaCurrentWhenActive="page"\r
              class="as-item"\r
              matRipple\r
            >\r
              <span class="as-item-icon"><mat-icon>{{ item.icon }}</mat-icon></span>\r
              <span class="as-item-label">{{ item.label }}</span>\r
              @if (item.route === '/orders' && pendingOrdersCount() > 0) {\r
                <span class="as-badge" [attr.aria-label]="pendingOrdersCount() + ' commande(s) en attente'">{{ pendingOrdersCount() }}</span>\r
              }\r
            </a>\r
          }\r
\r
          @if (isAdmin()) {\r
            <p class="as-section as-section--admin">\r
              <mat-icon>admin_panel_settings</mat-icon>\r
              Administration\r
            </p>\r
            @for (item of adminNavItems; track item.route) {\r
              <a\r
                [routerLink]="item.route"\r
                routerLinkActive="active"\r
                ariaCurrentWhenActive="page"\r
                class="as-item as-item--admin"\r
                matRipple\r
              >\r
                <span class="as-item-icon"><mat-icon>{{ item.icon }}</mat-icon></span>\r
                <span class="as-item-label">{{ item.label }}</span>\r
              </a>\r
            }\r
          }\r
        </nav>\r
\r
        <div class="as-footer">\r
          <a href="tel:+22665704696" class="as-help">\r
            <span class="as-help-icon"><mat-icon>support_agent</mat-icon></span>\r
            <span class="as-help-text">\r
              <strong>Besoin d'aide ?</strong>\r
              <span>+226 65 70 46 96</span>\r
            </span>\r
            <mat-icon class="as-help-call">call</mat-icon>\r
          </a>\r
\r
          @if (authService.isLoggedIn()) {\r
            <button type="button" class="as-logout" (click)="authService.logout()" matRipple>\r
              <mat-icon>logout</mat-icon>\r
              <span>Se d\xE9connecter</span>\r
            </button>\r
          } @else {\r
            <a routerLink="/login" class="as-logout" matRipple>\r
              <mat-icon>login</mat-icon>\r
              <span>Se connecter</span>\r
            </a>\r
          }\r
        </div>\r
      }\r
    </aside>\r
\r
    <!-- ===== MAIN CONTENT ===== -->\r
    <main class="main-content" [class.main--admin]="!isPublicRoute()" [class.with-topbar]="authService.isLoggedIn() || isPublicRoute()" [style.--cover-color]="coverColor()">\r
\r
      <!-- Desktop Admin Topbar -->\r
      @if (!isPublicRoute() && authService.isLoggedIn()) {\r
        <app-topbar\r
          [coverColor]="coverColor()"\r
          [isAdmin]="isAdmin()"\r
        />\r
      }\r
\r
      <!-- Desktop Public Topbar -->\r
      @if (isPublicRoute() && cartService.company()) {\r
        <app-public-topbar [coverColor]="coverColor()" />\r
      }\r
\r
      <!-- Cart Drawer (desktop only, hidden on mobile via CSS) -->\r
      @if (isPublicRoute()) {\r
        <app-cart-drawer />\r
      }\r
\r
      <!-- Mobile Header -->\r
      <header\r
        #mobileHeaderEl\r
        class="mobile-header"\r
        [class.is-public]="isPublicRoute()"\r
        [style.--cover-color]="coverColor()"\r
      >\r
        <div class="header-bg"></div>\r
        <div class="header-content">\r
          @if (isPublicRoute() && !cartService.company()) {\r
            <!-- \u2500\u2500 MOBILE HEADER SKELETON \u2500\u2500 -->\r
            <div class="skel-mobile-logo">\r
              <div class="skel-white skel-mobile-avatar"></div>\r
              <div class="skel-mobile-meta">\r
                <div class="skel-white skel-mobile-name"></div>\r
                <div class="skel-white skel-mobile-desc"></div>\r
              </div>\r
            </div>\r
            <div class="skel-mobile-nav">\r
              @for (i of [0,1,2]; track i) {\r
                <div class="skel-white skel-mobile-nav-item"></div>\r
              }\r
            </div>\r
\r
          } @else if (isPublicRoute()) {\r
            <!-- \u2500\u2500 MOBILE HEADER PUBLIC \u2500\u2500 -->\r
            <div class="mobile-header-public">\r
              <!-- <button class="mobile-menu-btn" type="button" aria-label="Menu">\r
                <mat-icon>menu</mat-icon>\r
              </button> -->\r
\r
              <div class="mobile-logo">\r
                <div class="shop-logo">\r
                  @if (isUrl($safeNavigationMigration(cartService.company()?.logo))) {\r
                    <img [src]="$safeNavigationMigration(cartService.company()?.logo)" [alt]="$safeNavigationMigration(cartService.company()?.name)" (error)="onImgError($event)" />\r
                  } @else {\r
                    <span class="product-emoji">{{ cartService.company()?.logo || '\u{1F3EA}' }}</span>\r
                  }\r
                </div>\r
                <h1 class="shop-name">\r
                  {{ cartService.company()?.name ?? "Boutique" }}\r
                </h1>\r
              </div>\r
\r
              <div class="mobile-header-actions">\r
                <!-- <button class="icon-btn" type="button" aria-label="Rechercher">\r
                  <mat-icon>search</mat-icon>\r
                </button> -->\r
                <!-- <button class="icon-btn" type="button" aria-label="Compte">\r
                  <mat-icon>person_outline</mat-icon>\r
                </button> -->\r
                <a routerLink="/cart" class="icon-btn cart-btn" aria-label="Panier">\r
                  <mat-icon>shopping_cart</mat-icon>\r
                  @if (cartCount() > 0) {\r
                    <span class="cart-badge">{{ cartCount() }}</span>\r
                  }\r
                </a>\r
              </div>\r
            </div>\r
\r
          } @else {\r
            <!-- \u2500\u2500 MOBILE HEADER ADMIN \u2500\u2500 -->\r
            <div\r
              class="mobile-header-admin"\r
              [style.--cover-color]="authService.company()?.coverColor"\r
            >\r
              <div class="mh-brand">\r
                <div class="mh-logo">\r
                  @if (isUrl($safeNavigationMigration(authService.company()?.logo))) {\r
                    <img [src]="$safeNavigationMigration(authService.company()?.logo)" [alt]="$safeNavigationMigration(authService.company()?.name)" (error)="onImgError($event)" />\r
                  } @else {\r
                    <span class="product-emoji">{{ authService.company()?.logo || '\u{1F3EA}' }}</span>\r
                  }\r
                </div>\r
                <div class="mh-meta">\r
                  <p class="mh-name">{{ authService.company()?.name ?? "Boutique" }}</p>\r
                  <p class="mh-page">{{ currentPageLabel() }}</p>\r
                </div>\r
              </div>\r
              <div class="mh-actions">\r
                @if (authService.isLoggedIn()) {\r
                  @if (authService.company()?.slug) {\r
                    <a class="mh-btn" [routerLink]="['/shop', $safeNavigationMigration(authService.company()?.slug)]"\r
                       aria-label="Voir ma boutique" title="Voir ma boutique">\r
                      <mat-icon>storefront</mat-icon>\r
                    </a>\r
                  }\r
                  <button type="button" class="mh-btn" (click)="authService.logout()"\r
                          aria-label="Se d\xE9connecter" title="Se d\xE9connecter">\r
                    <mat-icon>logout</mat-icon>\r
                  </button>\r
                } @else {\r
                  <a routerLink="/login" class="mh-btn mh-btn--text">\r
                    <span>Connexion</span>\r
                    <mat-icon>login</mat-icon>\r
                  </a>\r
                }\r
              </div>\r
            </div>\r
          }\r
        </div>\r
      </header>\r
\r
      @if (isPublicRoute() && bannerProducts().length > 0) {\r
        <div class="mobile-shop-banner" [style.margin-top.px]="totalHeaderOffset()">\r
          @for (product of bannerProducts(); track product.id; let i = $index) {\r
            <img\r
              class="banner-img"\r
              [class.active]="i === bannerIndex()"\r
              [src]="product.image"\r
              [alt]="product.name"\r
              (click)="openBannerProduct(product.id)"\r
            />\r
          }\r
          <div class="banner-overlay"></div>\r
          <span class="banner-shop-name">{{ cartService.company()?.name ?? "Boutique" }}</span>\r
          @if (bannerProducts().length > 1) {\r
            <div class="banner-dots">\r
              @for (product of bannerProducts(); track product.id; let i = $index) {\r
                <button\r
                  type="button"\r
                  class="banner-dot"\r
                  [class.active]="i === bannerIndex()"\r
                  (click)="setBannerIndex(i)"\r
                  [attr.aria-label]="'Image ' + (i + 1)"\r
                ></button>\r
              }\r
            </div>\r
          }\r
        </div>\r
      }\r
\r
      @if (isPublicRoute() && cartService.company()) {\r
        <div\r
          class="mobile-shop-card"\r
          [style.margin-top.px]="bannerProducts().length === 0 ? totalHeaderOffset() : 0"\r
        >\r
          <div\r
            class="mobile-shop-avatar"\r
            [style.margin-top]="bannerProducts().length > 0 ? '-28px' : '0'"\r
          >\r
            <div class="avatar-img-wrap">\r
              @if (isUrl($safeNavigationMigration(cartService.company()?.logo))) {\r
                <img [src]="$safeNavigationMigration(cartService.company()?.logo)" [alt]="$safeNavigationMigration(cartService.company()?.name)" (error)="onImgError($event)" />\r
              } @else {\r
                <span class="product-emoji">{{ cartService.company()?.logo || '\u{1F3EA}' }}</span>\r
              }\r
            </div>\r
            <span class="verified-badge">\r
              <mat-icon>check</mat-icon>\r
            </span>\r
          </div>\r
          <div class="mobile-shop-info">\r
            <h2 class="mobile-shop-name">{{ cartService.company()?.name ?? "Boutique" }}</h2>\r
            @if (cartService.company()?.description; as desc) {\r
              <p class="mobile-shop-desc" [class.expanded]="descExpanded()">{{ desc }}</p>\r
              @if (desc.length > 40) {\r
                <button type="button" class="mobile-shop-desc-toggle" (click)="descExpanded.set(!descExpanded())">\r
                  {{ descExpanded() ? 'R\xE9duire' : 'Lire tout' }}\r
                </button>\r
              }\r
            }\r
          </div>\r
        </div>\r
      }\r
\r
      <div class="page-container" [class.public-page]="isPublicRoute()">\r
        <router-outlet />\r
      </div>\r
\r
      <!-- \u2500\u2500 Mobile bottom nav (admin only) \u2500\u2500 -->\r
      @if (!isPublicRoute() && authService.isLoggedIn()) {\r
        <nav class="mobile-bottom-nav mobile-bottom-nav--admin" [style.--cover-color]="coverColor()" aria-label="Navigation">\r
          @for (item of mobileNavItems; track item.route) {\r
            <a [routerLink]="item.route"\r
               routerLinkActive="mbn-active"\r
               ariaCurrentWhenActive="page"\r
               class="mbn-item">\r
              <div class="mbn-icon-wrap">\r
                <mat-icon>{{ item.icon }}</mat-icon>\r
                @if (item.route === '/orders' && pendingOrdersCount() > 0) {\r
                  <span class="mbn-badge">{{ pendingOrdersCount() }}</span>\r
                }\r
              </div>\r
              <span class="mbn-label">{{ item.label }}</span>\r
            </a>\r
          }\r
        </nav>\r
      }\r
\r
      <!-- \u2500\u2500 Mobile bottom nav (public shop) \u2500\u2500 -->\r
      @if (isPublicRoute() && cartService.company()) {\r
        <nav class="mobile-bottom-nav" [style.--cover-color]="coverColor()">\r
          <a [routerLink]="['/shop', $safeNavigationMigration(cartService.company()?.slug)]"\r
             routerLinkActive="mbn-active"\r
             class="mbn-item"\r
             (click)="cartService.selectCategory(null)">\r
            <div class="mbn-icon-wrap">\r
              <mat-icon>store</mat-icon>\r
            </div>\r
            <span class="mbn-label">Boutique</span>\r
          </a>\r
          <a routerLink="/cart"\r
             routerLinkActive="mbn-active"\r
             class="mbn-item">\r
            <div class="mbn-icon-wrap">\r
              <mat-icon>shopping_cart</mat-icon>\r
              @if (cartCount() > 0) {\r
                <span class="mbn-badge">{{ cartCount() }}</span>\r
              }\r
            </div>\r
            <span class="mbn-label">Panier</span>\r
          </a>\r
          <button class="mbn-item" (click)="contactWhatsApp()">\r
            <div class="mbn-icon-wrap">\r
              <mat-icon>chat</mat-icon>\r
            </div>\r
            <span class="mbn-label">Contact</span>\r
          </button>\r
        </nav>\r
      }\r
\r
    </main>\r
  </div>\r
}\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/app.component.scss */\n.app-layout {\n  display: flex;\n  min-height: 100vh;\n  padding-top: var(--ticker-h, 0);\n}\n@media (max-width: 768px) {\n  .app-layout {\n    padding-top: 0;\n  }\n}\n.header-bg {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      135deg,\n      rgba(0, 0, 0, 0.35),\n      rgba(0, 0, 0, 0.1));\n  pointer-events: none;\n}\n.sidebar {\n  width: 340px;\n  min-height: 100vh;\n  background: var(--cover-color, var(--bg-sidebar));\n  display: flex;\n  flex-direction: column;\n  position: fixed;\n  left: 0;\n  top: var(--ticker-h, 0);\n  bottom: 0;\n  z-index: 300;\n  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.2);\n}\n.shop-logo {\n  font-size: 52px;\n  width: 80px;\n  height: 80px;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.18);\n  border-radius: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n}\n.shop-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n  border-radius: 20px;\n  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));\n}\n.shop-meta {\n  flex: 1;\n  min-width: 0;\n}\n.shop-name {\n  font-family: var(--font-display);\n  font-weight: 900;\n  font-size: 26px;\n  color: white;\n  margin: 0 0 6px;\n  line-height: 1.2;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\n}\n.shop-desc {\n  font-size: 14px;\n  color: rgba(255, 255, 255, 0.8);\n  margin: 0 0 8px;\n  line-height: 1.5;\n}\n.shop-location {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.7);\n}\n.shop-location mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.sidebar-logo {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 28px 20px 24px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.sidebar-logo .logo-icon {\n  font-size: 32px;\n  width: 48px;\n  height: 48px;\n  background: var(--primary);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 4px 12px rgba(232, 82, 26, 0.4);\n}\n.sidebar-logo .logo-name {\n  font-family: var(--font-display);\n  font-weight: 900;\n  font-size: 18px;\n  color: white;\n  display: block;\n}\n.sidebar-logo .logo-tagline {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n}\n.sidebar-nav {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(255, 255, 255, 0.2) transparent;\n}\n.sidebar-nav::-webkit-scrollbar {\n  width: 4px;\n}\n.sidebar-nav::-webkit-scrollbar-track {\n  background: transparent;\n}\n.sidebar-nav::-webkit-scrollbar-thumb {\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 4px;\n}\n.sidebar-nav {\n  padding: 20px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.nav-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: var(--radius-sm);\n  text-decoration: none;\n  color: rgba(255, 255, 255, 0.6);\n  font-family: var(--font-display);\n  font-weight: 600;\n  font-size: 15px;\n  transition: var(--transition);\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  width: 100%;\n  box-sizing: border-box;\n}\n.nav-item .nav-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  color: rgba(255, 255, 255, 0.5);\n  transition: var(--transition);\n}\n.nav-item:hover {\n  background: rgba(255, 255, 255, 0.12);\n  color: white;\n}\n.nav-item:hover .nav-icon {\n  color: rgba(255, 255, 255, 0.9);\n}\n.nav-item.active {\n  background: rgba(255, 255, 255, 0.22);\n  color: white;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.3);\n}\n.nav-item.active .nav-icon {\n  color: white;\n}\n@keyframes shimmer-white {\n  0% {\n    background-position: -400px 0;\n  }\n  100% {\n    background-position: 400px 0;\n  }\n}\n.skel-white {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(255, 255, 255, 0.07) 25%,\n      rgba(255, 255, 255, 0.18) 50%,\n      rgba(255, 255, 255, 0.07) 75%);\n  background-size: 800px 100%;\n  animation: shimmer-white 1.4s infinite linear;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n.skel-sidebar-logo {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 28px 20px 24px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.skel-sidebar-avatar {\n  width: 80px;\n  height: 80px;\n  border-radius: 20px;\n}\n.skel-sidebar-meta {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.skel-sidebar-name {\n  height: 22px;\n  width: 75%;\n  border-radius: 6px;\n}\n.skel-sidebar-desc {\n  height: 12px;\n  width: 90%;\n  border-radius: 6px;\n}\n.skel-sidebar-loc {\n  height: 11px;\n  width: 55%;\n  border-radius: 6px;\n}\n.skel-sidebar-nav {\n  flex: 1;\n  padding: 20px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.skel-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 10px;\n}\n.skel-nav-icon {\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n}\n.skel-nav-label {\n  height: 13px;\n  flex: 1;\n  border-radius: 6px;\n}\n.skel-mobile-logo {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding-bottom: 12px;\n}\n.skel-mobile-avatar {\n  width: 44px;\n  height: 44px;\n  border-radius: 14px;\n  flex-shrink: 0;\n}\n.skel-mobile-meta {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.skel-mobile-name {\n  height: 16px;\n  width: 60%;\n  border-radius: 6px;\n}\n.skel-mobile-desc {\n  height: 11px;\n  width: 80%;\n  border-radius: 6px;\n}\n.skel-mobile-nav {\n  display: flex;\n  gap: 4px;\n}\n.skel-mobile-nav-item {\n  flex: 1;\n  height: 52px;\n  border-radius: 10px 10px 0 0;\n}\n.admin-divider {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 16px 6px;\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  color: rgba(255, 255, 255, 0.3);\n}\n.admin-divider mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #a5b4fc;\n}\n.nav-item-admin {\n  color: rgba(165, 180, 252, 0.7);\n}\n.nav-item-admin .nav-icon {\n  color: rgba(165, 180, 252, 0.5);\n}\n.nav-item-admin:hover {\n  background: rgba(99, 102, 241, 0.15);\n  color: #a5b4fc;\n}\n.nav-item-admin:hover .nav-icon {\n  color: #a5b4fc;\n}\n.nav-item-admin.active {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #818cf8);\n  color: #fff;\n  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.4);\n}\n.nav-item-admin.active .nav-icon {\n  color: #fff;\n}\n.sidebar-footer {\n  padding: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.sidebar-footer .country-badge {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  color: rgba(255, 255, 255, 0.4);\n}\n.wa-sidebar-btn {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  background:\n    linear-gradient(\n      135deg,\n      #25D366,\n      #128C7E);\n  border: none;\n  border-radius: var(--radius-sm);\n  padding: 10px 14px;\n  color: #fff;\n  font-family: var(--font-display);\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.wa-sidebar-btn:hover {\n  opacity: 0.9;\n  transform: translateY(-1px);\n}\n.wa-sidebar-btn .wa-sidebar-logo {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.user-card {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 12px 4px;\n  padding: 12px 14px;\n  background: rgba(255, 255, 255, 0.07);\n  border-radius: var(--radius-sm);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.user-card .user-avatar {\n  font-size: 26px;\n  width: 44px;\n  height: 44px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.user-card .user-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.user-card .user-info .user-name {\n  font-family: var(--font-display);\n  font-weight: 800;\n  font-size: 14px;\n  color: #fff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.user-card .user-info .user-sub {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.45);\n}\n.btn-logout {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 11px 14px;\n  background: rgba(229, 57, 53, 0.12);\n  border: 1px solid rgba(229, 57, 53, 0.3);\n  border-radius: var(--radius-sm);\n  color: #ff7979;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.btn-logout mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.btn-logout:hover {\n  background: rgba(229, 57, 53, 0.22);\n  border-color: rgba(229, 57, 53, 0.6);\n}\n.btn-login {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 11px 14px;\n  background: rgba(232, 82, 26, 0.15);\n  border: 1px solid rgba(232, 82, 26, 0.35);\n  border-radius: var(--radius-sm);\n  color: var(--secondary);\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 700;\n  text-decoration: none;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.btn-login mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.btn-login:hover {\n  background: rgba(232, 82, 26, 0.25);\n}\n.mobile-user {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.mobile-user .mobile-user-avatar {\n  font-size: 20px;\n}\n.mobile-user .mobile-user-name {\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 13px;\n  color: #fff;\n  max-width: 120px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mobile-header-public {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  gap: 10px;\n}\n.mobile-header-public .mobile-logo {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n}\n.mobile-menu-btn,\n.icon-btn {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  background: none;\n  border: none;\n  color: #374151;\n  cursor: pointer;\n  text-decoration: none;\n}\n.mobile-menu-btn mat-icon,\n.icon-btn mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.mobile-header-actions {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.cart-btn {\n  position: relative;\n}\n.cart-badge {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  min-width: 16px;\n  height: 16px;\n  background: var(--primary);\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n}\n.mobile-shop-banner {\n  display: none;\n  position: relative;\n  width: 100%;\n  height: 250px;\n  overflow: hidden;\n  background: var(--cover-color, var(--bg-sidebar));\n}\n.mobile-shop-banner .banner-img {\n  display: block;\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  object-position: center;\n  opacity: 0;\n  cursor: pointer;\n  pointer-events: none;\n  transition: opacity 0.6s ease;\n}\n.mobile-shop-banner .banner-img.active {\n  opacity: 1;\n  pointer-events: auto;\n}\n.mobile-shop-banner .banner-overlay {\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.4),\n      rgba(0, 0, 0, 0) 40%);\n  pointer-events: none;\n}\n.mobile-shop-banner .banner-shop-name {\n  position: absolute;\n  left: 16px;\n  bottom: 16px;\n  max-width: calc(100% - 70px);\n  font-family: var(--font-display);\n  font-weight: 900;\n  font-size: 21px;\n  color: #fff;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mobile-shop-banner .banner-dots {\n  position: absolute;\n  right: 16px;\n  bottom: 20px;\n  display: flex;\n  gap: 6px;\n}\n.mobile-shop-banner .banner-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.5);\n  border: none;\n  padding: 0;\n  cursor: pointer;\n  transition: background 0.2s, width 0.2s;\n}\n.mobile-shop-banner .banner-dot.active {\n  background: #fff;\n  width: 16px;\n  border-radius: 3px;\n}\n.mobile-shop-card {\n  display: none;\n  align-items: flex-end;\n  gap: 12px;\n  padding: 0 16px 14px;\n  background: #fff;\n}\n@media (max-width: 768px) {\n  .mobile-shop-card {\n    padding: 0 5px 14px;\n  }\n}\n.mobile-shop-avatar {\n  position: relative;\n  flex-shrink: 0;\n  width: 64px;\n  height: 64px;\n  border-radius: 16px;\n  border: 3px solid #fff;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\n  background: #f3f4f6;\n}\n.mobile-shop-avatar .avatar-img-wrap {\n  width: 100%;\n  height: 100%;\n  border-radius: 13px;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.mobile-shop-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.mobile-shop-avatar .product-emoji {\n  font-size: 30px;\n}\n.mobile-shop-avatar .verified-badge {\n  position: absolute;\n  right: -4px;\n  bottom: -4px;\n  width: 22px;\n  height: 22px;\n  background: #22c55e;\n  border-radius: 50%;\n  border: 2.5px solid #fff;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1;\n}\n.mobile-shop-avatar .verified-badge mat-icon {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n  line-height: 13px;\n  color: #fff;\n}\n.mobile-shop-info {\n  flex: 1;\n  min-width: 0;\n  padding-bottom: 2px;\n}\n.mobile-shop-name {\n  font-family: var(--font-display);\n  font-weight: 800;\n  font-size: 17px;\n  color: #111827;\n  margin: 0 0 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.mobile-shop-desc {\n  font-size: 12px;\n  color: #6b7280;\n  margin: 0;\n  line-height: 1.35;\n  display: -webkit-box;\n  -webkit-line-clamp: 1;\n  line-clamp: 1;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.mobile-shop-desc.expanded {\n  -webkit-line-clamp: unset;\n  line-clamp: unset;\n  overflow: visible;\n}\n.mobile-shop-desc-toggle {\n  display: block;\n  margin: 2px 0 0;\n  padding: 0;\n  background: none;\n  border: none;\n  color: var(--cover-color, var(--primary));\n  font-family: var(--font-display);\n  font-size: 11.5px;\n  font-weight: 800;\n  cursor: pointer;\n}\n.mobile-logout-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  background: rgba(229, 57, 53, 0.2);\n  border: 1px solid rgba(229, 57, 53, 0.4);\n  border-radius: 8px;\n  color: #ff9090;\n  cursor: pointer;\n  transition: var(--transition);\n}\n.mobile-logout-btn mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.mobile-logout-btn:hover {\n  background: rgba(229, 57, 53, 0.35);\n}\n.mobile-login-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 12px;\n  background: rgba(232, 82, 26, 0.2);\n  border-radius: 8px;\n  color: var(--secondary);\n  font-family: var(--font-display);\n  font-size: 12px;\n  font-weight: 700;\n  text-decoration: none;\n}\n.mobile-login-btn mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n.nav-cart {\n  margin-top: 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  padding-top: 16px;\n}\n.nav-badge {\n  margin-left: auto;\n  background: var(--cover-color, var(--primary));\n  color: #fff;\n  font-size: 10px;\n  font-weight: 800;\n  min-width: 20px;\n  height: 20px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n}\n.nav-badge-warning {\n  background: #f59e0b;\n  color: #fff;\n}\n.sidebar.sidebar-light {\n  background: #ffffff;\n  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.08);\n}\n.sidebar.sidebar-light .header-bg {\n  display: none;\n}\n.sidebar.sidebar-light .shop-name {\n  color: #111827;\n  text-shadow: none;\n}\n.sidebar.sidebar-light .shop-desc {\n  color: #6b7280;\n}\n.sidebar.sidebar-light .shop-location {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light .logo-tagline {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light .sidebar-logo {\n  border-bottom-color: #f3f4f6;\n}\n.sidebar.sidebar-light .sidebar-nav {\n  scrollbar-color: rgba(0, 0, 0, 0.1) transparent;\n}\n.sidebar.sidebar-light .sidebar-nav::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.1);\n}\n.sidebar.sidebar-light .nav-item {\n  color: #374151;\n}\n.sidebar.sidebar-light .nav-item .nav-icon {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light .nav-item:hover {\n  background: #f9fafb;\n  color: #111827;\n}\n.sidebar.sidebar-light .nav-item:hover .nav-icon {\n  color: var(--cover-color, var(--primary));\n}\n.sidebar.sidebar-light .nav-item.active {\n  background:\n    linear-gradient(\n      135deg,\n      var(--cover-color, var(--primary)),\n      color-mix(in srgb, var(--cover-color, var(--primary)) 80%, white));\n  color: #ffffff;\n}\n.sidebar.sidebar-light .nav-item.active .nav-icon {\n  color: #ffffff;\n}\n.sidebar.sidebar-light .admin-divider {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light .admin-divider mat-icon {\n  color: #d1d5db;\n}\n.sidebar.sidebar-light .nav-item-admin {\n  color: #6b7280;\n}\n.sidebar.sidebar-light .nav-item-admin .nav-icon {\n  color: #9ca3af;\n}\n.sidebar.sidebar-light .nav-item-admin:hover {\n  background: #f9fafb;\n  color: #374151;\n}\n.sidebar.sidebar-light .nav-item-admin:hover .nav-icon {\n  color: #6366f1;\n}\n.sidebar.sidebar-light .nav-item-admin.active {\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #818cf8);\n  color: #fff;\n}\n.sidebar.sidebar-light .nav-item-admin.active .nav-icon {\n  color: #fff;\n}\n.sidebar.sidebar-light .sidebar-footer {\n  border-top-color: #f3f4f6;\n}\n.sidebar.sidebar-light .btn-logout {\n  background: rgba(229, 57, 53, 0.06);\n  border-color: rgba(229, 57, 53, 0.2);\n  color: #ef4444;\n}\n.sidebar.sidebar-light .btn-logout:hover {\n  background: rgba(229, 57, 53, 0.12);\n}\n.help-widget {\n  background:\n    linear-gradient(\n      135deg,\n      var(--cover-color, var(--primary)),\n      color-mix(in srgb, var(--cover-color, var(--primary)) 70%, black));\n  border-radius: var(--radius-sm);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.help-widget .help-widget-title {\n  font-family: var(--font-display);\n  font-weight: 800;\n  font-size: 13px;\n  color: #ffffff;\n  margin: 0;\n}\n.help-widget .help-widget-sub {\n  font-size: 11px;\n  color: rgba(255, 255, 255, 0.7);\n  margin: 0;\n  line-height: 1.5;\n}\n.help-widget .help-widget-btn {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 4px;\n  padding: 8px 10px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 8px;\n  text-decoration: none;\n  color: #ffffff;\n  font-family: var(--font-display);\n  font-weight: 700;\n  font-size: 11px;\n  transition: background 0.15s;\n}\n.help-widget .help-widget-btn mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  flex-shrink: 0;\n}\n.help-widget .help-widget-btn:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n.main-content {\n  flex: 1;\n  margin-left: 340px;\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  overflow-x: hidden;\n}\n.main-content.with-topbar .page-container {\n  padding: 4px;\n}\n@media (max-width: 768px) {\n  .main-content.with-topbar .page-container:not(.public-page) {\n    padding: 10px 8px 80px !important;\n    padding-top: calc(var(--ticker-h, 0px) + var(--mobile-header-height, 84px) + 8px) !important;\n    margin-top: 0 !important;\n    box-sizing: border-box;\n  }\n}\n.mobile-header {\n  display: none;\n}\n.mobile-header-admin {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n}\n.mobile-header-admin .mobile-actions.btn {\n  display: flex;\n  align-items: center;\n}\n.mobile-header-admin .mobile-actions.btn span {\n  color: rgba(255, 255, 255, 0.5);\n  font-size: 11px;\n  font-family: var(--font-display);\n  font-weight: 700;\n}\n.page-container {\n  flex: 1;\n  padding: 32px;\n  min-height: 100vh;\n}\n.page-container.public-page {\n  padding: 0;\n  overflow: hidden;\n}\n@media (min-width: 769px) and (max-width: 1100px) {\n  .sidebar {\n    width: 240px;\n  }\n  .main-content {\n    margin-left: 240px;\n  }\n  .sidebar-logo {\n    padding: 20px 14px 18px;\n    gap: 10px;\n  }\n  .sidebar-logo .logo-name,\n  .sidebar-logo .logo-tagline {\n    font-size: 14px;\n  }\n  .shop-logo {\n    width: 58px;\n    height: 58px;\n    font-size: 36px;\n  }\n  .shop-name {\n    font-size: 18px;\n  }\n  .shop-desc {\n    font-size: 12px;\n  }\n  .nav-item {\n    padding: 11px 12px;\n    font-size: 13px;\n    gap: 10px;\n  }\n  .nav-badge {\n    font-size: 9px;\n    min-width: 16px;\n    height: 16px;\n  }\n}\n@media (max-width: 768px) {\n  .sidebar {\n    display: none;\n  }\n  .main-content {\n    margin-left: 0;\n  }\n  .mobile-shop-banner {\n    display: block;\n  }\n  .mobile-shop-card {\n    display: flex;\n  }\n  .mobile-header {\n    display: block;\n    width: 100%;\n    position: relative;\n    box-sizing: border-box;\n  }\n  .mobile-header:not(.is-public) {\n    position: fixed;\n    top: var(--ticker-h, var(--statusbar-inset, 0px));\n    left: 0;\n    right: 0;\n    width: 100%;\n    height: 84px;\n    min-height: 84px;\n    z-index: 60;\n    padding: 6px 12px;\n    box-sizing: border-box;\n    display: flex;\n    align-items: center;\n    background: var(--cover-color, #008060);\n    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);\n  }\n  .mobile-header:not(.is-public)::before {\n    content: "";\n    position: absolute;\n    bottom: 100%;\n    left: 0;\n    right: 0;\n    height: var(--statusbar-inset, 0px);\n    background: var(--cover-color, #008060);\n    pointer-events: none;\n  }\n  .mobile-header:not(.is-public) .header-bg {\n    display: none;\n  }\n  .mobile-header:not(.is-public) .header-content {\n    width: 100%;\n    min-width: 0;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin {\n    display: flex;\n    width: 100%;\n    height: 100%;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .mobile-logo {\n    display: flex;\n    align-items: center;\n    gap: 9px;\n    flex: 1;\n    min-width: 0;\n    padding-bottom: 0;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .shop-logo {\n    width: 48px;\n    height: 48px;\n    min-width: 48px;\n    font-size: 28px;\n    border-radius: 12px;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .shop-logo img {\n    border-radius: 12px;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .shop-name {\n    font-size: 17px;\n    line-height: 1.2;\n    margin: 0 0 3px;\n    color: #fff;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .shop-desc {\n    font-size: 11px;\n    line-height: 1.2;\n    margin: 0 0 3px;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .shop-location {\n    font-size: 10px;\n    line-height: 1.2;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header:not(.is-public) .mobile-header-admin .shop-location mat-icon {\n    font-size: 13px;\n    width: 13px;\n    height: 13px;\n  }\n  .mobile-header:not(.is-public) .mobile-actions {\n    flex-shrink: 0;\n  }\n  .mobile-header.is-public {\n    position: fixed;\n    top: var(--ticker-h, var(--statusbar-inset, 0px));\n    left: 0;\n    right: 0;\n    z-index: 60;\n    box-sizing: border-box;\n    background: var(--cover-color, var(--bg-sidebar));\n    padding: 10px 5px;\n    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);\n  }\n  .mobile-header.is-public::before {\n    content: "";\n    position: absolute;\n    bottom: 100%;\n    left: 0;\n    right: 0;\n    height: var(--statusbar-inset, 0px);\n    background: var(--cover-color, var(--bg-sidebar));\n    pointer-events: none;\n  }\n  .mobile-header.is-public .header-bg {\n    display: none;\n  }\n  .mobile-header.is-public .shop-logo {\n    width: 34px;\n    height: 34px;\n    font-size: 20px;\n    border-radius: 10px;\n    background: rgba(255, 255, 255, 0.18);\n    box-shadow: none;\n  }\n  .mobile-header.is-public .shop-name {\n    font-family: var(--font-display);\n    font-weight: 800;\n    font-size: 16px;\n    color: #fff;\n    text-shadow: none;\n    margin: 0;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .mobile-header.is-public .mobile-menu-btn,\n  .mobile-header.is-public .icon-btn {\n    color: #fff;\n  }\n  .mobile-header.is-public .mobile-logo {\n    padding-bottom: 0;\n  }\n  .mobile-header .mobile-logo {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding-bottom: 12px;\n  }\n  .mobile-header .mobile-logo .mobile-title {\n    font-family: var(--font-display);\n    font-weight: 900;\n    font-size: 18px;\n    color: white;\n  }\n  .mobile-admin-bar {\n    display: flex;\n    align-items: center;\n    gap: 3px;\n    margin-top: 6px;\n    background: rgba(99, 102, 241, 0.18);\n    border-radius: var(--radius-sm);\n    padding: 4px 6px;\n    border: 1px solid rgba(165, 180, 252, 0.25);\n  }\n  .mobile-admin-bar .admin-bar-label {\n    display: flex;\n    align-items: center;\n    gap: 3px;\n    font-size: 9px;\n    font-weight: 800;\n    letter-spacing: 0.6px;\n    text-transform: uppercase;\n    color: rgba(165, 180, 252, 0.7);\n    padding: 0 6px;\n    white-space: nowrap;\n    flex-shrink: 0;\n  }\n  .mobile-admin-bar .admin-bar-label mat-icon {\n    font-size: 12px;\n    width: 12px;\n    height: 12px;\n  }\n  .mobile-admin-bar .mobile-admin-item {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 2px;\n    padding: 7px 6px;\n    text-decoration: none;\n    font-size: 11px;\n    font-family: var(--font-display);\n    font-weight: 700;\n    border-radius: var(--radius-sm);\n    color: rgba(165, 180, 252, 0.85);\n    transition: var(--transition);\n  }\n  .mobile-admin-bar .mobile-admin-item mat-icon {\n    font-size: 18px;\n    width: 18px;\n    height: 18px;\n  }\n  .mobile-admin-bar .mobile-admin-item.active-admin-mobile {\n    background: rgba(99, 102, 241, 0.5);\n    color: #fff;\n  }\n  .mobile-admin-bar .mobile-admin-item:hover {\n    background: rgba(99, 102, 241, 0.3);\n    color: #fff;\n  }\n  .mobile-nav {\n    display: flex;\n    gap: 4px;\n  }\n  .mobile-nav .mobile-nav-item {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    padding: 10px 8px;\n    background: rgba(255, 255, 255, 0.2);\n    text-decoration: none;\n    font-size: 13px;\n    font-family: var(--font-display);\n    font-weight: 700;\n    border-radius: var(--radius-sm) var(--radius-sm) 0 0;\n    border: none;\n    cursor: pointer;\n    box-sizing: border-box;\n    color: white;\n    transition: var(--transition);\n  }\n  .mobile-nav .mobile-nav-item mat-icon {\n    font-size: 20px;\n    width: 20px;\n    height: 20px;\n  }\n  .mobile-nav .mobile-nav-item.active-mobile {\n    background: var(--cover-color, var(--primary));\n    color: white;\n  }\n  .mobile-nav .mobile-nav-item .mobile-cart-icon {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n  .mobile-nav .mobile-nav-item .mobile-badge {\n    position: absolute;\n    top: -6px;\n    right: -8px;\n    background: var(--cover-color, var(--primary));\n    color: #fff;\n    font-size: 9px;\n    font-weight: 800;\n    min-width: 16px;\n    height: 16px;\n    border-radius: 8px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 0 4px;\n  }\n  .mobile-nav .mobile-nav-item .mobile-badge-warning {\n    background: #f59e0b;\n  }\n  .page-container {\n    padding: 16px;\n    margin-bottom: 70px;\n    min-height: auto;\n  }\n}\n.mobile-bottom-nav {\n  display: none;\n}\n@media (max-width: 768px) {\n  .mobile-bottom-nav {\n    display: flex;\n    position: fixed;\n    bottom: 0;\n    left: 0;\n    right: 0;\n    width: 100%;\n    box-sizing: border-box;\n    background: #ffffff;\n    border-top: 2px solid var(--cover-color, #f3f4f6);\n    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);\n    z-index: 100;\n    padding-bottom: max(6px, env(safe-area-inset-bottom));\n    overflow: hidden;\n  }\n}\n.mbn-item {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  padding: 8px 4px 6px;\n  text-decoration: none;\n  color: #9ca3af;\n  font-family: var(--font-display);\n  font-size: 10px;\n  font-weight: 700;\n  transition: color 0.15s;\n  position: relative;\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n.mbn-item .mbn-icon-wrap {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  transition: background 0.15s;\n}\n.mbn-item .mbn-icon-wrap mat-icon {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.mbn-item.mbn-active {\n  color: var(--cover-color, var(--primary));\n}\n.mbn-item.mbn-active .mbn-icon-wrap {\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n}\n.mbn-label {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  width: 100%;\n  text-align: center;\n  font-size: clamp(8px, 2.5vw, 10px);\n}\n.mbn-badge {\n  position: absolute;\n  top: -3px;\n  right: -5px;\n  min-width: 16px;\n  height: 16px;\n  background: var(--cover-color, var(--primary));\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 4px;\n  border: 1.5px solid #fff;\n}\n.sidebar.sidebar--admin {\n  width: 272px;\n  background: #fff;\n  border-right: 1px solid #eef0f3;\n  box-shadow: none;\n}\n.main-content.main--admin {\n  margin-left: 272px;\n  background: #f8fafc;\n  --mobile-header-height: 64px;\n}\n.as-brand {\n  padding: 18px 16px 16px;\n  border-bottom: 1px solid #f1f3f5;\n}\n.as-shop {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n.as-logo {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 46px;\n  height: 46px;\n  overflow: hidden;\n  border-radius: 14px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n  border: 1px solid color-mix(in srgb, var(--cover-color, var(--primary)) 18%, white);\n  font-size: 24px;\n}\n.as-logo img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.as-shop-meta {\n  flex: 1;\n  min-width: 0;\n}\n.as-shop-name {\n  margin: 0 0 2px;\n  overflow: hidden;\n  font-family: var(--font-display);\n  font-size: 15.5px;\n  font-weight: 800;\n  line-height: 1.25;\n  color: #111827;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.as-shop-sub {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin: 0;\n  overflow: hidden;\n  font-size: 12px;\n  color: #6b7280;\n}\n.as-shop-sub span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.as-shop-sub mat-icon {\n  flex-shrink: 0;\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  color: #9ca3af;\n}\n.as-view-shop {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 14px 0 0;\n  padding: 9px 12px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 8%, white);\n  border: 1px solid color-mix(in srgb, var(--cover-color, var(--primary)) 16%, white);\n  color: color-mix(in srgb, var(--cover-color, var(--primary)) 80%, black);\n  font-family: var(--font-display);\n  font-size: 13px;\n  font-weight: 700;\n  text-decoration: none;\n  transition: background 0.15s, border-color 0.15s;\n}\n.as-view-shop mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.as-view-shop span {\n  flex: 1;\n}\n.as-view-shop .as-view-arrow {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  opacity: 0.7;\n  transition: transform 0.15s;\n}\n.as-view-shop:hover {\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 13%, white);\n  border-color: color-mix(in srgb, var(--cover-color, var(--primary)) 30%, white);\n}\n.as-view-shop:hover .as-view-arrow {\n  transform: translate(2px, -2px);\n}\n.as-view-shop:focus-visible {\n  outline: 2px solid var(--cover-color, var(--primary));\n  outline-offset: 2px;\n}\n.as-nav {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 14px 12px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(0, 0, 0, 0.1) transparent;\n}\n.as-section {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 6px 0 6px;\n  padding: 0 10px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: #9ca3af;\n}\n.as-section mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n}\n.as-section--admin {\n  margin-top: 18px;\n  color: #6366f1;\n}\n.as-item {\n  --item-accent: var(--cover-color, var(--primary));\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 44px;\n  padding: 0 10px;\n  border-radius: 12px;\n  color: #374151;\n  font-family: var(--font-display);\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n  transition: background 0.15s, color 0.15s;\n}\n.as-item:hover {\n  background: #f6f7f9;\n  color: #111827;\n}\n.as-item:hover .as-item-icon {\n  color: var(--item-accent);\n}\n.as-item:focus-visible {\n  outline: 2px solid var(--item-accent);\n  outline-offset: 1px;\n}\n.as-item.active {\n  background: color-mix(in srgb, var(--item-accent) 10%, white);\n  color: color-mix(in srgb, var(--item-accent) 85%, black);\n  font-weight: 700;\n}\n.as-item.active::before {\n  content: "";\n  position: absolute;\n  left: -12px;\n  top: 10px;\n  bottom: 10px;\n  width: 4px;\n  border-radius: 0 4px 4px 0;\n  background: var(--item-accent);\n}\n.as-item.active .as-item-icon {\n  background: var(--item-accent);\n  color: #fff;\n}\n.as-item--admin {\n  --item-accent: #6366f1;\n}\n.as-item-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  color: #9ca3af;\n  transition: background 0.15s, color 0.15s;\n}\n.as-item-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.as-item-label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.as-badge {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 22px;\n  height: 22px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: #d97706;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n}\n.as-footer {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px;\n  border-top: 1px solid #f1f3f5;\n}\n.as-help {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px;\n  border-radius: 14px;\n  background: #f8fafc;\n  border: 1px solid #eef0f3;\n  color: inherit;\n  text-decoration: none;\n  transition: border-color 0.15s, background 0.15s;\n}\n.as-help:hover {\n  background: #fff;\n  border-color: color-mix(in srgb, var(--cover-color, var(--primary)) 30%, white);\n}\n.as-help:hover .as-help-call {\n  background: var(--cover-color, var(--primary));\n  color: #fff;\n}\n.as-help:focus-visible {\n  outline: 2px solid var(--cover-color, var(--primary));\n  outline-offset: 2px;\n}\n.as-help-icon {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 11px;\n  background: color-mix(in srgb, var(--cover-color, var(--primary)) 12%, white);\n  color: var(--cover-color, var(--primary));\n}\n.as-help-icon mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n}\n.as-help-text {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  line-height: 1.3;\n}\n.as-help-text strong {\n  font-family: var(--font-display);\n  font-size: 13px;\n  font-weight: 800;\n  color: #111827;\n}\n.as-help-text span {\n  font-size: 12px;\n  color: #6b7280;\n  white-space: nowrap;\n}\n.as-help-call {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  color: #6b7280;\n  font-size: 16px;\n  transition: background 0.15s, color 0.15s;\n}\n.as-logout {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 42px;\n  margin: 0;\n  padding: 0 12px;\n  border: none;\n  border-radius: 12px;\n  background: transparent;\n  color: #6b7280;\n  font: inherit;\n  font-family: var(--font-display);\n  font-size: 13.5px;\n  font-weight: 600;\n  text-decoration: none;\n  cursor: pointer;\n  transition: background 0.15s, color 0.15s;\n}\n.as-logout mat-icon {\n  font-size: 19px;\n  width: 19px;\n  height: 19px;\n}\n.as-logout:hover {\n  background: #fef2f2;\n  color: #dc2626;\n}\n.as-logout:focus-visible {\n  outline: 2px solid #dc2626;\n  outline-offset: 1px;\n}\n@media (min-width: 769px) and (max-width: 1100px) {\n  .sidebar.sidebar--admin {\n    width: 236px;\n  }\n  .main-content.main--admin {\n    margin-left: 236px;\n  }\n  .as-item {\n    font-size: 13.5px;\n    gap: 10px;\n  }\n}\n@media (max-width: 768px) {\n  .main-content.main--admin {\n    margin-left: 0;\n  }\n  .mobile-header:not(.is-public) {\n    height: 64px;\n    min-height: 64px;\n    padding: 0 12px 0 14px;\n    background:\n      linear-gradient(\n        135deg,\n        rgba(255, 255, 255, 0.08),\n        rgba(0, 0, 0, 0.08)),\n      var(--cover-color, #008060);\n    box-shadow: 0 6px 18px -10px rgba(0, 0, 0, 0.45);\n  }\n  .mh-brand {\n    flex: 1;\n    min-width: 0;\n    display: flex;\n    align-items: center;\n    gap: 10px;\n  }\n  .mh-logo {\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 40px;\n    height: 40px;\n    overflow: hidden;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.2);\n    border: 1px solid rgba(255, 255, 255, 0.28);\n    font-size: 22px;\n  }\n  .mh-logo img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n  .mh-meta {\n    min-width: 0;\n  }\n  .mh-name {\n    margin: 0;\n    overflow: hidden;\n    font-family: var(--font-display);\n    font-size: 16px;\n    font-weight: 800;\n    line-height: 1.2;\n    color: #fff;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .mh-page {\n    margin: 1px 0 0;\n    overflow: hidden;\n    font-size: 12px;\n    font-weight: 600;\n    color: rgba(255, 255, 255, 0.78);\n    text-overflow: ellipsis;\n    white-space: nowrap;\n  }\n  .mh-actions {\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n  }\n  .mh-btn {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    min-width: 38px;\n    height: 38px;\n    margin: 0;\n    padding: 0;\n    border: 1px solid rgba(255, 255, 255, 0.25);\n    border-radius: 12px;\n    background: rgba(255, 255, 255, 0.14);\n    color: #fff;\n    font: inherit;\n    font-size: 13px;\n    font-weight: 700;\n    text-decoration: none;\n    cursor: pointer;\n    transition: background 0.15s;\n  }\n  .mh-btn mat-icon {\n    font-size: 20px;\n    width: 20px;\n    height: 20px;\n  }\n  .mh-btn:active {\n    background: rgba(255, 255, 255, 0.26);\n  }\n  .mh-btn:focus-visible {\n    outline: 2px solid #fff;\n    outline-offset: 2px;\n  }\n  .mh-btn--text {\n    padding: 0 12px;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin {\n    padding: 6px 6px max(6px, env(safe-area-inset-bottom));\n    border-top: 1px solid #eef0f3;\n    box-shadow: 0 -8px 24px -12px rgba(15, 23, 42, 0.18);\n    background: rgba(255, 255, 255, 0.96);\n    backdrop-filter: blur(10px);\n    -webkit-backdrop-filter: blur(10px);\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-item {\n    gap: 2px;\n    padding: 4px 2px 2px;\n    color: #6b7280;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-item .mbn-icon-wrap {\n    width: 52px;\n    height: 30px;\n    border-radius: 999px;\n    transition: background 0.2s, transform 0.2s;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-item.mbn-active {\n    color: color-mix(in srgb, var(--cover-color, var(--primary)) 85%, black);\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-item.mbn-active .mbn-icon-wrap {\n    background: color-mix(in srgb, var(--cover-color, var(--primary)) 14%, white);\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-item.mbn-active .mbn-label {\n    font-weight: 800;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-item:focus-visible {\n    outline: 2px solid var(--cover-color, var(--primary));\n    outline-offset: -2px;\n    border-radius: 12px;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-label {\n    font-size: clamp(9.5px, 2.7vw, 11px);\n    font-weight: 600;\n  }\n  .mobile-bottom-nav.mobile-bottom-nav--admin .mbn-badge {\n    top: -2px;\n    right: 6px;\n    background: #d97706;\n  }\n}\n/*# sourceMappingURL=app.component.css.map */\n'] }]
  }], () => [], { mobileHeaderEl: [{
    type: ViewChild,
    args: ["mobileHeaderEl"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 38 });
})();

// node_modules/@angular/platform-browser/fesm2022/animations-async.mjs
/**
 * @license Angular v22.2.4
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var ANIMATION_PREFIX = "@";
var AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
  doc;
  delegate;
  zone;
  animationType;
  moduleImpl;
  _rendererFactoryPromise = null;
  scheduler = null;
  injector = inject(Injector);
  loadingSchedulerFn = inject(\u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN, {
    optional: true
  });
  _engine;
  constructor(doc, delegate, zone, animationType, moduleImpl) {
    this.doc = doc;
    this.delegate = delegate;
    this.zone = zone;
    this.animationType = animationType;
    this.moduleImpl = moduleImpl;
  }
  ngOnDestroy() {
    this._engine?.flush();
  }
  loadImpl() {
    const loadFn = () => this.moduleImpl ?? import("./chunk-DOV2GY44.js").then((m) => m);
    let moduleImplPromise;
    if (this.loadingSchedulerFn) {
      moduleImplPromise = this.loadingSchedulerFn(loadFn);
    } else {
      moduleImplPromise = loadFn();
    }
    return moduleImplPromise.catch((e) => {
      throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
    }).then(({
      \u0275createEngine,
      \u0275AnimationRendererFactory
    }) => {
      this._engine = \u0275createEngine(this.animationType, this.doc);
      const rendererFactory = new \u0275AnimationRendererFactory(this.delegate, this._engine, this.zone);
      this.delegate = rendererFactory;
      return rendererFactory;
    });
  }
  createRenderer(hostElement, rendererType) {
    const renderer = this.delegate.createRenderer(hostElement, rendererType);
    if (renderer.\u0275type === 0) {
      return renderer;
    }
    disableThrowOnSyntheticProps(renderer);
    const dynamicRenderer = new DynamicDelegationRenderer(renderer);
    if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) {
      this._rendererFactoryPromise = this.loadImpl();
    }
    this._rendererFactoryPromise?.then((animationRendererFactory) => {
      const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
      dynamicRenderer.use(animationRenderer);
      this.scheduler ??= this.injector.get(ChangeDetectionScheduler, null, {
        optional: true
      });
      this.scheduler?.notify(10);
    }).catch((e) => {
      dynamicRenderer.use(renderer);
    });
    return dynamicRenderer;
  }
  begin() {
    this.delegate.begin?.();
  }
  end() {
    this.delegate.end?.();
  }
  whenRenderingDone() {
    return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
  }
  componentReplaced(componentId) {
    this._engine?.flush();
    this.delegate.componentReplaced?.(componentId);
  }
  static \u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
    \u0275\u0275invalidFactory();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AsyncAnimationRendererFactory,
    factory: _AsyncAnimationRendererFactory.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{
    type: Injectable
  }], () => [{
    type: Document
  }, {
    type: RendererFactory2
  }, {
    type: NgZone
  }, {
    type: void 0
  }, {
    type: Promise
  }], null);
})();
var DynamicDelegationRenderer = class {
  delegate;
  replay = [];
  \u0275type = 1;
  constructor(delegate) {
    this.delegate = delegate;
  }
  use(impl) {
    this.delegate = impl;
    if (this.replay !== null) {
      for (const fn of this.replay) {
        fn(impl);
      }
      this.replay = null;
    }
  }
  get data() {
    return this.delegate.data;
  }
  destroy() {
    this.replay = null;
    this.delegate.destroy();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  get destroyNode() {
    return this.delegate.destroyNode;
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
  }
  insertBefore(parent, newChild, refChild, isMove) {
    this.delegate.insertBefore(parent, newChild, refChild, isMove);
  }
  removeChild(parent, oldChild, isHostElement, requireSynchronousElementRemoval) {
    this.delegate.removeChild(parent, oldChild, isHostElement, requireSynchronousElementRemoval);
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style, value, flags) {
    this.delegate.setStyle(el, style, value, flags);
  }
  removeStyle(el, style, flags) {
    this.delegate.removeStyle(el, style, flags);
  }
  setProperty(el, name, value) {
    if (this.shouldReplay(name)) {
      this.replay.push((renderer) => renderer.setProperty(el, name, value));
    }
    this.delegate.setProperty(el, name, value);
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback, options) {
    if (this.shouldReplay(eventName)) {
      this.replay.push((renderer) => renderer.listen(target, eventName, callback, options));
    }
    return this.delegate.listen(target, eventName, callback, options);
  }
  shouldReplay(propOrEventName) {
    return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
  }
};
var \u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
  performanceMarkFeature("NgAsyncAnimations");
  if (false) {
    type = "noop";
  }
  return makeEnvironmentProviders([{
    provide: RendererFactory2,
    useFactory: () => {
      return new AsyncAnimationRendererFactory(inject(DOCUMENT), inject(DomRendererFactory2), inject(NgZone), type);
    }
  }, {
    provide: ANIMATION_MODULE_TYPE,
    useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
  }]);
}

// src/app/core/guards/guest.guard.ts
var GuestGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn()) {
    router.navigate(["/categories"]);
    return false;
  }
  return true;
};

// src/app/core/guards/auth.guard.ts
var AuthGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn()) {
    router.navigate(["/login"]);
    return false;
  }
  return true;
};

// src/app/core/guards/admin.guard.ts
var AdminGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.company()?.role !== "admin") {
    router.navigate(["/categories"]);
    return false;
  }
  return true;
};

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    loadChildren: () => import("./chunk-GP3FANUD.js").then((m) => m.LANDING_ROUTES),
    canActivate: [GuestGuard]
  },
  {
    path: "categories",
    loadComponent: () => import("./chunk-F26NDSPL.js").then((m) => m.CategoryListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: "products",
    loadComponent: () => import("./chunk-J3R4D7WB.js").then((m) => m.ProductListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: "products/:categoryId",
    loadComponent: () => import("./chunk-J3R4D7WB.js").then((m) => m.ProductListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: "annonces",
    loadComponent: () => import("./chunk-YEVSUM4X.js").then((m) => m.AnnonceListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: "login",
    loadComponent: () => import("./chunk-OKORGDQB.js").then((m) => m.LoginComponent),
    canActivate: [GuestGuard]
  },
  {
    path: "register",
    loadComponent: () => import("./chunk-TCXUZXTZ.js").then((m) => m.RegisterComponent),
    canActivate: [GuestGuard]
  },
  {
    path: "auth/forgot-password",
    loadComponent: () => import("./chunk-JXEGRT7V.js").then((m) => m.ForgotPasswordComponent)
  },
  {
    path: "auth/verify-otp",
    loadComponent: () => import("./chunk-M5JP35VP.js").then((m) => m.VerifyOtpComponent)
  },
  {
    path: "auth/reset-password",
    loadComponent: () => import("./chunk-2DVAVD33.js").then((m) => m.ResetPasswordComponent)
  },
  {
    path: "auth/success",
    loadComponent: () => import("./chunk-NBM7VH2V.js").then((m) => m.SuccessComponent)
  },
  {
    path: "change-password",
    loadComponent: () => import("./chunk-VVYV2PMR.js").then((m) => m.ChangePasswordComponent),
    canActivate: [AuthGuard]
  },
  {
    path: "shops",
    loadComponent: () => import("./chunk-LKEIUOMV.js").then((m) => m.DiscoverShopsComponent)
  },
  {
    path: "shop/:slug",
    loadComponent: () => import("./chunk-PK4REDRH.js").then((m) => m.PublicShopComponent)
  },
  {
    path: "cart",
    loadComponent: () => import("./chunk-DJSGMB2I.js").then((m) => m.CartComponent)
  },
  {
    path: "profile",
    loadComponent: () => import("./chunk-36RO3E46.js").then((m) => m.ProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: "orders",
    loadComponent: () => import("./chunk-IO732LAR.js").then((m) => m.ShopOrdersComponent),
    canActivate: [AuthGuard]
  },
  // Retour de l'écran d'autorisation GestStock (lot 2, JA1) : sans AuthGuard, la page traite elle-même une session
  // absente (aucun code ni state dans une URL de retour de connexion).
  {
    path: "integrations/geststock/callback",
    loadComponent: () => import("./chunk-LLP4RUPJ.js").then((m) => m.GeststockCallbackComponent)
  },
  {
    path: "admin",
    loadChildren: () => import("./chunk-XM2EM3RJ.js").then((m) => m.ADMIN_ROUTES),
    canActivate: [AuthGuard, AdminGuard]
  }
];

// src/app/core/interceptors/auth.interceptor.ts
var isRefreshing = false;
var OWN_API_HOST = (() => {
  try {
    return new URL(environment.apiUrl).hostname;
  } catch (e) {
    return null;
  }
})();
function isOwnApi(url) {
  if (url.startsWith("/api"))
    return true;
  if (!OWN_API_HOST)
    return false;
  try {
    const host = new URL(url, window.location.origin).hostname;
    return host === OWN_API_HOST;
  } catch (e) {
    return false;
  }
}
var AUTH_ENDPOINTS_NO_RETRY = ["/auth/logout", "/auth/refresh", "/auth/login", "/auth/register"];
function isAuthEndpointNoRetry(url) {
  return AUTH_ENDPOINTS_NO_RETRY.some((path) => url.includes(path));
}
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const token = localStorage.getItem("bs_token");
  if (token && isOwnApi(req.url)) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  return next(req).pipe(catchError((error) => {
    if (error.status === 401 && !isRefreshing && !isAuthEndpointNoRetry(req.url)) {
      isRefreshing = true;
      return authService.refreshToken().pipe(switchMap(() => {
        isRefreshing = false;
        const newToken = localStorage.getItem("bs_token");
        if (newToken) {
          const clonedReq = req.clone({
            setHeaders: { Authorization: `Bearer ${newToken}` }
          });
          return next(clonedReq);
        }
        return throwError(() => error);
      }), catchError((refreshError) => {
        isRefreshing = false;
        return throwError(() => refreshError);
      }));
    }
    return throwError(() => error);
  }));
};

// src/app/core/interceptors/api-response.interceptor.ts
function mapIds(data) {
  if (Array.isArray(data))
    return data.map(mapIds);
  if (data !== null && typeof data === "object") {
    const obj = data;
    const result = {};
    for (const key of Object.keys(obj)) {
      result[key === "_id" ? "id" : key] = mapIds(obj[key]);
    }
    return result;
  }
  return data;
}
var apiResponseInterceptor = (req, next) => {
  return next(req).pipe(map((event) => {
    if (event instanceof HttpResponse) {
      const body = event.body;
      if (body && typeof body === "object" && "success" in body) {
        const unwrapped = body["data"] !== void 0 ? body["data"] : body;
        return event.clone({ body: mapIds(unwrapped) });
      }
    }
    return event;
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ anchorScrolling: "enabled", scrollPositionRestoration: "top" })),
    provideAnimationsAsync(),
    provideHttpClient(withFetch(), withInterceptors([apiResponseInterceptor, authInterceptor])),
    provideServiceWorker("ngsw-worker.js", {
      enabled: !isDevMode(),
      registrationStrategy: "registerImmediately"
    })
  ]
};

// src/main.ts
if (environment.production) {
  console.log = () => {
  };
  console.warn = () => {
  };
  console.info = () => {
  };
  console.debug = () => {
  };
  console.error = () => {
  };
}
bootstrapApplication(AppComponent, appConfig).catch(() => {
});
//# debugId=654d127d-9e13-531c-b78e-77291e1f7950
//# sourceMappingURL=main.js.map
