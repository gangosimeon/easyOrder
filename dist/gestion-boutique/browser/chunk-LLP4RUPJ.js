import {
  geststockError
} from "./chunk-YFNSLXMH.js";
import {
  GeststockLinkService
} from "./chunk-DRWHOUHW.js";
import {
  AuthService
} from "./chunk-I6I5INIJ.js";
import "./chunk-VD5ELKUQ.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-ZYXMN233.js";
import {
  Location
} from "./chunk-MUVCXURX.js";
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-XPLQ4PMQ.js";
import "./chunk-FMGVFGPW.js";

// src/app/features/integrations/geststock/geststock-callback.component.ts
function GeststockCallbackComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "Finalisation de la liaison avec GestStock\u2026");
    \u0275\u0275elementEnd();
  }
}
function GeststockCallbackComponent_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 2);
    \u0275\u0275text(1, "Votre session a expir\xE9 : reconnectez-vous puis recommencez la liaison depuis votre profil.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 3);
    \u0275\u0275text(3, "Se connecter");
    \u0275\u0275elementEnd();
  }
}
function GeststockCallbackComponent_Case_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 5);
    \u0275\u0275text(1, "Recommencer la liaison");
    \u0275\u0275elementEnd();
  }
}
function GeststockCallbackComponent_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, GeststockCallbackComponent_Case_5_Conditional_2_Template, 2, 0, "a", 5);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.message());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.view() !== "forbidden" ? 2 : -1);
  }
}
var GESTSTOCK_CALLBACK_PATH = "integrations/geststock/callback";
var CODE = /^[A-Za-z0-9._~-]{16,512}$/;
var STATE = /^[A-Za-z0-9_-]{32,512}$/;
var GeststockCallbackGuard = class _GeststockCallbackGuard {
  constructor() {
    this.claimed = /* @__PURE__ */ new Set();
  }
  claim(state) {
    if (this.claimed.has(state))
      return false;
    this.claimed.add(state);
    return true;
  }
  static {
    this.\u0275fac = function GeststockCallbackGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockCallbackGuard)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GeststockCallbackGuard, factory: _GeststockCallbackGuard.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockCallbackGuard, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var GeststockCallbackComponent = class _GeststockCallbackComponent {
  constructor() {
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.location = inject(Location);
    this.document = inject(DOCUMENT);
    this.auth = inject(AuthService);
    this.api = inject(GeststockLinkService);
    this.guard = inject(GeststockCallbackGuard);
    this.view = signal(
      "working",
      ...ngDevMode ? [{ debugName: "view" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.message = signal(
      "",
      ...ngDevMode ? [{ debugName: "message" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.referrerMeta = null;
  }
  ngOnInit() {
    this.addReferrerPolicy();
    const params = this.route.snapshot.queryParamMap;
    const code = params.get("code");
    const state = params.get("state");
    const iss = params.get("iss");
    const error = params.get("error");
    const received = [code, state, iss, error].some((value) => value !== null);
    if (received)
      this.stripParameters();
    if (!received) {
      void this.router.navigate(["/profile"], { fragment: "geststock", replaceUrl: true });
      return;
    }
    if (!this.auth.isLoggedIn()) {
      this.view.set("login");
      return;
    }
    if (this.auth.company()?.role === "admin") {
      this.fail("forbidden", "La liaison GestStock est r\xE9serv\xE9e aux boutiques.");
      return;
    }
    if (error !== null) {
      this.fail("denied", error === "access_denied" ? "Vous avez refus\xE9 la liaison dans GestStock. Vous pouvez la recommencer quand vous le souhaitez." : "La liaison n\u2019a pas abouti : GestStock a renvoy\xE9 une erreur. Recommencez la liaison.");
      return;
    }
    if (!code || !CODE.test(code) || !state || !STATE.test(state) || !iss || iss.length > 200) {
      this.fail("invalid", "Lien de retour incomplet ou invalide : recommencez la liaison.");
      return;
    }
    if (!this.guard.claim(state))
      return;
    this.api.complete({ code, state, iss }).subscribe({
      next: () => void this.router.navigate(["/profile"], { fragment: "geststock", state: { geststock: "linked" }, replaceUrl: true }),
      error: (err) => this.fail("failed", geststockError(err).message)
    });
  }
  ngOnDestroy() {
    this.referrerMeta?.remove();
  }
  fail(view, message) {
    this.message.set(message);
    this.view.set(view);
  }
  /** URL du navigateur nettoyée tout de suite (history.replaceState), puis état du routeur synchronisé. */
  stripParameters() {
    const path = this.location.path().split(/[?#]/)[0];
    this.location.replaceState(path);
    if (this.router.url.includes("?")) {
      const tree = this.router.parseUrl(this.router.url);
      tree.queryParams = {};
      tree.fragment = null;
      this.router.navigateByUrl(tree, { replaceUrl: true }).catch(() => void 0);
    }
  }
  /** Aucun Referer vers un autre site depuis cette page (en complément de l'en-tête du déploiement). */
  addReferrerPolicy() {
    const meta = this.document.createElement("meta");
    meta.name = "referrer";
    meta.content = "no-referrer";
    this.document.head.appendChild(meta);
    this.referrerMeta = meta;
  }
  static {
    this.\u0275fac = function GeststockCallbackComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GeststockCallbackComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GeststockCallbackComponent, selectors: [["app-geststock-callback"]], decls: 6, vars: 1, consts: [[1, "callback"], [1, "callback-title"], [1, "callback-text"], ["routerLink", "/login", 1, "callback-link"], ["role", "alert", 1, "callback-text"], ["routerLink", "/profile", "fragment", "geststock", 1, "callback-link"]], template: function GeststockCallbackComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "h1", 1);
        \u0275\u0275text(2, "Liaison avec GestStock");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, GeststockCallbackComponent_Case_3_Template, 2, 0, "p", 2)(4, GeststockCallbackComponent_Case_4_Template, 4, 0)(5, GeststockCallbackComponent_Case_5_Template, 3, 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance(3);
        \u0275\u0275conditional((tmp_0_0 = ctx.view()) === "working" ? 3 : tmp_0_0 === "login" ? 4 : 5);
      }
    }, dependencies: [RouterLink], styles: ["\n.callback[_ngcontent-%COMP%] {\n  max-width: 520px;\n  margin: 48px auto;\n  padding: 24px 16px;\n  text-align: center;\n}\n.callback-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 1.3rem;\n  margin: 0 0 16px;\n}\n.callback-text[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  line-height: 1.5;\n}\n.callback-link[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n/*# sourceMappingURL=geststock-callback.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GeststockCallbackComponent, [{
    type: Component,
    args: [{ selector: "app-geststock-callback", standalone: true, imports: [RouterLink], template: `
    <section class="callback">
      <h1 class="callback-title">Liaison avec GestStock</h1>
      @switch (view()) {
        @case ('working') {
          <p class="callback-text">Finalisation de la liaison avec GestStock\u2026</p>
        }
        @case ('login') {
          <p class="callback-text">Votre session a expir\xE9 : reconnectez-vous puis recommencez la liaison depuis votre profil.</p>
          <a class="callback-link" routerLink="/login">Se connecter</a>
        }
        @default {
          <p class="callback-text" role="alert">{{ message() }}</p>
          @if (view() !== 'forbidden') {
            <a class="callback-link" routerLink="/profile" fragment="geststock">Recommencer la liaison</a>
          }
        }
      }
    </section>
  `, changeDetection: ChangeDetectionStrategy.Eager, styles: ["/* angular:styles/component:scss;61917bb3e83faec1;C:\\Users\\PC1\\Desktop\\Taches\\Taches\\PersonnelCodes\\burkina-shop-angular20\\gestion-boutique\\src\\app\\features\\integrations\\geststock\\geststock-callback.component.ts */\n.callback {\n  max-width: 520px;\n  margin: 48px auto;\n  padding: 24px 16px;\n  text-align: center;\n}\n.callback-title {\n  font-family: var(--font-display);\n  font-size: 1.3rem;\n  margin: 0 0 16px;\n}\n.callback-text {\n  margin: 0 0 16px;\n  line-height: 1.5;\n}\n.callback-link {\n  font-weight: 600;\n}\n/*# sourceMappingURL=geststock-callback.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GeststockCallbackComponent, { className: "GeststockCallbackComponent", filePath: "src/app/features/integrations/geststock/geststock-callback.component.ts", lineNumber: 71 });
})();
export {
  GESTSTOCK_CALLBACK_PATH,
  GeststockCallbackComponent,
  GeststockCallbackGuard
};
//# debugId=008e866f-d2c1-56f6-8b82-fd18bd61478e
//# sourceMappingURL=chunk-LLP4RUPJ.js.map
