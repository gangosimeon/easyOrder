import {
  Meta,
  Title
} from "./chunk-MUVCXURX.js";
import {
  DOCUMENT,
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";

// src/app/core/services/seo.service.ts
var SEO_DEFAULTS = {
  title: "JeCreeMaBoutique \u2014 Cr\xE9ez votre boutique en ligne gratuitement",
  description: "Cr\xE9ez votre boutique, partagez votre lien et commencez \xE0 vendre d\xE8s aujourd'hui. Gestion facile des produits, commandes via WhatsApp, boutique publique accessible 24/7.",
  canonical: "https://www.jecreemaboutique.com/",
  image: "https://www.jecreemaboutique.com/assets/icons/web-app-manifest-512x512.png"
};
var SeoService = class _SeoService {
  constructor() {
    this.title = inject(Title);
    this.meta = inject(Meta);
    this.doc = inject(DOCUMENT);
  }
  setTitle(title) {
    this.title.setTitle(title);
  }
  setDescription(description) {
    const content = description.replace(/\s+/g, " ").trim();
    this.meta.updateTag({ name: "description", content });
  }
  /** Ajoute/retire la balise robots. Ne rien appeler = comportement par défaut (indexable). */
  setRobots(content) {
    this.meta.updateTag({ name: "robots", content });
  }
  setCanonical(url) {
    let link = this.doc.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement("link");
      link.setAttribute("rel", "canonical");
      this.doc.head.appendChild(link);
    }
    link.setAttribute("href", url);
  }
  setSocial(tags) {
    const image = tags.image ?? SEO_DEFAULTS.image;
    const type = tags.type ?? "website";
    const entries = {
      "og:title": tags.title,
      "og:description": tags.description,
      "og:url": tags.url,
      "og:image": image,
      "og:image:secure_url": image,
      "og:type": type,
      "twitter:title": tags.title,
      "twitter:description": tags.description,
      "twitter:image": image,
      "twitter:url": tags.url
    };
    for (const [prop, content] of Object.entries(entries)) {
      const attr = prop.startsWith("twitter:") ? "name" : "property";
      this.meta.updateTag({ [attr]: prop, content });
    }
  }
  /** Remet les balises par défaut (accueil) — à appeler dans ngOnDestroy des pages dynamiques. */
  reset() {
    this.setTitle(SEO_DEFAULTS.title);
    this.setDescription(SEO_DEFAULTS.description);
    this.setCanonical(SEO_DEFAULTS.canonical);
    this.setSocial({
      title: SEO_DEFAULTS.title,
      description: SEO_DEFAULTS.description,
      url: SEO_DEFAULTS.canonical,
      image: SEO_DEFAULTS.image
    });
  }
  static {
    this.\u0275fac = function SeoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SeoService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SeoService, factory: _SeoService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SeoService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  SEO_DEFAULTS,
  SeoService
};
//# debugId=564e9f5b-142c-5832-9834-f3f70de65181
//# sourceMappingURL=chunk-NWTZC5WX.js.map
