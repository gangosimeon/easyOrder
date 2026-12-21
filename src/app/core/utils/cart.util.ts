import { Product } from '../../models/product.model';

/** Ligne de panier minimale (compatible avec CartItem du CartService). */
export interface CartLine {
  product: Product;
  quantity: number;
}

/** Promotion réelle : pourcentage renseigné et ancien prix supérieur au prix affiché. */
export function hasRealPromotion(product: Product): boolean {
  return !!product.promotion && product.promotion > 0
    && !!product.originalPrice && product.originalPrice > product.price;
}

/** Nombre total d'unités dans le panier. */
export function cartUnitCount(items: readonly CartLine[]): number {
  return items.reduce((n, i) => n + i.quantity, 0);
}

export function cartTotal(items: readonly CartLine[]): number {
  return items.reduce((s, i) => s + i.product.price * i.quantity, 0);
}

/** Économies réalisées grâce aux promotions réelles (ancien prix − prix) × quantité. */
export function cartSavings(items: readonly CartLine[]): number {
  return items.reduce((s, i) =>
    hasRealPromotion(i.product) ? s + (i.product.originalPrice! - i.product.price) * i.quantity : s, 0);
}

/** Couleur de texte lisible (blanc ou presque noir) sur une couleur de fond. */
export function readableTextOn(color: string | null | undefined): string {
  const hex = (color ?? '').trim().replace('#', '');
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return '#ffffff';
  const [r, g, b] = [0, 2, 4].map(i => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Contraste avec le blanc ≥ 3:1 (texte gras) → texte blanc, sinon texte sombre.
  return 1.05 / (luminance + 0.05) >= 3 ? '#ffffff' : '#1c1c1e';
}
