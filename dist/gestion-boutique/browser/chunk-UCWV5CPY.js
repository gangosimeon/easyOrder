// src/app/core/utils/share-url.util.ts
var PUBLIC_SITE_URL = "https://www.jecreemaboutique.com";
function shopShareUrl(slug) {
  return `${PUBLIC_SITE_URL}/shop/${slug}`;
}
function productShareUrl(slug, productId, source = "produit") {
  return `${shopShareUrl(slug)}?p=${productId}&source=${source}`;
}
function shareLink(title, text, url) {
  if (navigator.share) {
    navigator.share({ title, text, url }).catch(() => {
    });
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}
${url}`)}`, "_blank");
  }
}

export {
  shopShareUrl,
  productShareUrl,
  shareLink
};
//# debugId=7a2711b9-82e0-51ee-96bd-b46aa35014ed
//# sourceMappingURL=chunk-UCWV5CPY.js.map
