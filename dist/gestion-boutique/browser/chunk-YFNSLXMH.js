import {
  HttpErrorResponse
} from "./chunk-MUVCXURX.js";

// src/app/features/integrations/geststock/geststock-messages.ts
var RESTART = "Recommencez la liaison.";
var LATER = "R\xE9essayez plus tard.";
var MESSAGES = {
  ALREADY_LINKED: "Votre boutique est d\xE9j\xE0 li\xE9e \xE0 une entreprise GestStock.",
  TOO_MANY_PENDING_REQUESTS: "Trop de demandes de liaison en cours : terminez-en une ou r\xE9essayez dans quelques minutes.",
  SHOP_NOT_ELIGIBLE: "Votre boutique doit \xEAtre approuv\xE9e pour \xEAtre li\xE9e \xE0 GestStock.",
  ADMIN_FORBIDDEN: "La liaison GestStock est r\xE9serv\xE9e aux boutiques.",
  AUTHORIZATION_REQUEST_INVALID: `Demande de liaison expir\xE9e ou d\xE9j\xE0 utilis\xE9e. ${RESTART}`,
  INVALID_ISSUER: "La r\xE9ponse d\u2019autorisation ne vient pas de GestStock : recommencez la liaison.",
  AUTHORIZATION_REJECTED: "GestStock a refus\xE9 l\u2019autorisation (expir\xE9e ou d\xE9j\xE0 utilis\xE9e) : recommencez la liaison.",
  LINK_REVOKED: `La liaison a \xE9t\xE9 r\xE9voqu\xE9e par GestStock. ${RESTART}`,
  LINK_SAVE_FAILED: `La liaison n\u2019a pas pu \xEAtre enregistr\xE9e. ${RESTART}`,
  GESTSTOCK_UNAVAILABLE: "GestStock est momentan\xE9ment indisponible : r\xE9essayez plus tard.",
  GESTSTOCK_RATE_LIMITED: `GestStock re\xE7oit trop de demandes. ${LATER}`,
  GESTSTOCK_ERROR: "Erreur de communication avec GestStock. R\xE9essayez plus tard.",
  GESTSTOCK_REVOCATION_REJECTED: "GestStock a refus\xE9 la demande de r\xE9vocation. Contactez le support si le probl\xE8me persiste.",
  INTEGRATION_MISCONFIGURED: "La liaison GestStock est momentan\xE9ment indisponible.",
  RATE_LIMITED: `Trop de demandes. ${LATER}`,
  RATE_LIMIT_UNAVAILABLE: `Service momentan\xE9ment indisponible. ${LATER}`,
  INVALID_REQUEST: "Donn\xE9es invalides : v\xE9rifiez votre saisie.",
  LINK_SECRET_UNREADABLE: "La liaison est illisible : contactez le support.",
  INTERNAL_ERROR: "Une erreur est survenue : r\xE9essayez dans quelques instants."
};
function geststockError(err) {
  if (!(err instanceof HttpErrorResponse)) {
    return { message: "Une erreur est survenue : r\xE9essayez dans quelques instants." };
  }
  if (err.status === 0)
    return { message: "Serveur injoignable : v\xE9rifiez votre connexion puis r\xE9essayez." };
  const body = err.error;
  const code = typeof body?.code === "string" ? body.code : null;
  const known = code ? MESSAGES[code] : void 0;
  let message = known ?? (err.status === 401 ? "Votre session a expir\xE9 : veuillez vous reconnecter." : MESSAGES["INTERNAL_ERROR"]);
  const retryAfterSeconds = retryAfter(err);
  if (retryAfterSeconds !== void 0)
    message = `${message} R\xE9essayez dans ${duration(retryAfterSeconds)}.`;
  return retryAfterSeconds !== void 0 ? { message, retryAfterSeconds } : { message };
}
function retryAfter(err) {
  const value = err.headers?.get("Retry-After")?.trim();
  return value && /^\d{1,6}$/.test(value) ? Number(value) : void 0;
}
function duration(seconds) {
  return seconds < 60 ? `${seconds} s` : `${Math.ceil(seconds / 60)} min`;
}
var SUSPENSION_REASONS = {
  MANUAL: "Suspendue par l\u2019entreprise GestStock.",
  AUTHORIZER_LOST_ACCESS: "La personne qui avait autoris\xE9 la liaison chez GestStock n\u2019a plus les droits n\xE9cessaires."
};
function suspensionReasonLabel(reason) {
  if (!reason)
    return null;
  return SUSPENSION_REASONS[reason] ?? reason;
}
function isGeststockAuthorizationUrl(url, origin) {
  if (typeof url !== "string" || url.length === 0 || url.length > 4096 || /[\s\\]/.test(url))
    return false;
  let parsed;
  try {
    parsed = new URL(url);
  } catch (e) {
    return false;
  }
  return parsed.origin === origin && !parsed.username && !parsed.password && url.startsWith(`${origin}/`);
}
var REVOCATION_REASON_MAX = 500;
var CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
function revocationReasonError(reason) {
  const value = reason.trim();
  if (value.length > REVOCATION_REASON_MAX)
    return `Le motif doit faire ${REVOCATION_REASON_MAX} caract\xE8res au plus.`;
  if (CONTROL_CHARACTERS.test(value))
    return "Le motif contient un caract\xE8re non autoris\xE9.";
  return null;
}

export {
  geststockError,
  suspensionReasonLabel,
  isGeststockAuthorizationUrl,
  REVOCATION_REASON_MAX,
  revocationReasonError
};
//# debugId=db6ce51b-2205-536e-9c9d-f87d694d9e45
//# sourceMappingURL=chunk-YFNSLXMH.js.map
