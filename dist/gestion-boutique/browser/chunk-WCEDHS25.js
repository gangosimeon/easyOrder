import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  HttpClient
} from "./chunk-MUVCXURX.js";
import {
  Injectable,
  catchError,
  of,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-XPLQ4PMQ.js";

// src/app/features/auth/services/auth.service.ts
var AuthService = class _AuthService {
  constructor(http) {
    this.http = http;
    this.apiUrl = environment.apiUrl;
  }
  // ── Envoi OTP par email ──────────────────────────────────────────────────────
  forgotPassword(email) {
    return this.http.post(`${this.apiUrl}/auth/forgot-password`, { email }).pipe(tap(() => {
      localStorage.setItem("reset_email", email);
    }), catchError((err) => {
      const message = err.error?.message || "Erreur lors de l'envoi du code";
      return of({ success: false, message });
    }));
  }
  // ── Vérification OTP ─────────────────────────────────────────────────────────
  verifyOtp(email, otp) {
    return this.http.post(`${this.apiUrl}/auth/verify-otp`, { email, otp }).pipe(tap((res) => {
      if (res.token) {
        localStorage.setItem("reset_token", res.token);
      }
    }), catchError((err) => {
      const message = err.error?.message || "Code invalide ou expir\xE9";
      return of({ success: false, message });
    }));
  }
  // ── Réinitialisation mot de passe ─────────────────────────────────────────────
  resetPassword(token, newPassword) {
    return this.http.post(`${this.apiUrl}/auth/reset-password`, { token, newPassword }).pipe(tap(() => {
      localStorage.removeItem("reset_email");
      localStorage.removeItem("reset_token");
    }), catchError((err) => {
      const message = err.error?.message || "Erreur lors de la r\xE9initialisation";
      return of({ success: false, message });
    }));
  }
  // ── Renvoi OTP ───────────────────────────────────────────────────────────────
  resendOtp(email) {
    return this.http.post(`${this.apiUrl}/auth/forgot-password`, { email }).pipe(catchError((err) => {
      const message = err.error?.message || "Erreur lors du renvoi";
      return of({ success: false, message });
    }));
  }
  // ── Helpers ──────────────────────────────────────────────────────────────────
  getStoredEmail() {
    return localStorage.getItem("reset_email");
  }
  getStoredToken() {
    return localStorage.getItem("reset_token");
  }
  clearResetData() {
    localStorage.removeItem("reset_email");
    localStorage.removeItem("reset_token");
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  AuthService
};
//# debugId=e5d8b81c-fc09-5bab-978a-a2018d4e2ad8
//# sourceMappingURL=chunk-WCEDHS25.js.map
