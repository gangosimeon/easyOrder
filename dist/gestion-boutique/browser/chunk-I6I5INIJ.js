import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  Router
} from "./chunk-ZYXMN233.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  Injectable,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  constructor() {
    this.http = inject(HttpClient);
    this.router = inject(Router);
    this._isLoggedIn = signal(
      false,
      ...ngDevMode ? [{ debugName: "_isLoggedIn" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this._company = signal(
      null,
      ...ngDevMode ? [{ debugName: "_company" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.apiUrl = environment.apiUrl;
    this.isLoggedIn = this._isLoggedIn.asReadonly();
    this.company = this._company.asReadonly();
    const stored = localStorage.getItem("bs_auth");
    const token = localStorage.getItem("bs_token");
    if (stored && token) {
      try {
        this._company.set(JSON.parse(stored));
        this._isLoggedIn.set(true);
      } catch (e) {
      }
    }
  }
  login(phone, password, countryCode = "226") {
    return this.http.post(`${this.apiUrl}/auth/login`, { phone, password, countryCode }).pipe(tap(({ user, token, refreshToken }) => {
      localStorage.setItem("bs_token", token);
      localStorage.setItem("bs_refresh", refreshToken);
      localStorage.setItem("bs_auth", JSON.stringify(user));
      this._company.set(user);
      this._isLoggedIn.set(true);
    }), map(() => ({ success: true })), catchError((err) => of({
      success: false,
      banned: err.status === 403,
      error: err.error?.message ?? "Num\xE9ro ou mot de passe incorrect."
    })));
  }
  register(data) {
    return this.http.post(`${this.apiUrl}/auth/register`, data).pipe(tap(({ user, token, refreshToken }) => {
      localStorage.setItem("bs_token", token);
      localStorage.setItem("bs_refresh", refreshToken);
      localStorage.setItem("bs_auth", JSON.stringify(user));
      this._company.set(user);
      this._isLoggedIn.set(true);
    }), map(() => ({ success: true })), catchError((err) => of({
      success: false,
      conflict: err.status === 409,
      error: err.error?.message ?? "Erreur lors de l'inscription."
    })));
  }
  updateProfile(data) {
    return this.http.put(`${this.apiUrl}/auth/me`, data).pipe(tap((user) => {
      localStorage.setItem("bs_auth", JSON.stringify(user));
      this._company.set(user);
    }), map(() => ({ success: true })), catchError((err) => of({
      success: false,
      error: err.error?.message ?? "Erreur lors de la mise \xE0 jour."
    })));
  }
  logout() {
    if (localStorage.getItem("bs_token")) {
      this.http.post(`${this.apiUrl}/auth/logout`, {}).subscribe({ error: () => {
      } });
    }
    this._isLoggedIn.set(false);
    this._company.set(null);
    localStorage.removeItem("bs_token");
    localStorage.removeItem("bs_refresh");
    localStorage.removeItem("bs_auth");
    this.router.navigate(["/login"]);
  }
  refreshToken() {
    const refreshToken = localStorage.getItem("bs_refresh");
    if (!refreshToken) {
      this.logout();
      return of({ success: false, error: "Session expir\xE9e. Veuillez vous reconnecter." });
    }
    return this.http.post(`${this.apiUrl}/auth/refresh`, { refreshToken }).pipe(tap(({ user, token, refreshToken: newRefreshToken }) => {
      localStorage.setItem("bs_token", token);
      localStorage.setItem("bs_refresh", newRefreshToken);
      localStorage.setItem("bs_auth", JSON.stringify(user));
      this._company.set(user);
      this._isLoggedIn.set(true);
    }), map(() => ({ success: true })), catchError(() => {
      this.logout();
      return of({
        success: false,
        error: "Session expir\xE9e. Veuillez vous reconnecter."
      });
    }));
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  AuthService
};
//# debugId=f193b1e8-02a4-546e-90e8-beaf640c0efc
//# sourceMappingURL=chunk-I6I5INIJ.js.map
