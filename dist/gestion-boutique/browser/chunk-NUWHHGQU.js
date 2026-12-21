// src/app/core/utils/cart.util.ts
function hasRealPromotion(product) {
  return !!product.promotion && product.promotion > 0 && !!product.originalPrice && product.originalPrice > product.price;
}
function cartUnitCount(items) {
  return items.reduce((n, i) => n + i.quantity, 0);
}
function cartSavings(items) {
  return items.reduce((s, i) => hasRealPromotion(i.product) ? s + (i.product.originalPrice - i.product.price) * i.quantity : s, 0);
}
function readableTextOn(color) {
  const hex = (color ?? "").trim().replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  if (!/^[0-9a-f]{6}$/i.test(full))
    return "#ffffff";
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) >= 3 ? "#ffffff" : "#1c1c1e";
}

export {
  hasRealPromotion,
  cartUnitCount,
  cartSavings,
  readableTextOn
};
//# debugId=d8dc906d-5e6c-56dc-8784-9437b6004f8a
//# sourceMappingURL=chunk-NUWHHGQU.js.map
