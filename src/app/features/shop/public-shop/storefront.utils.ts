import { Product } from '../../../models/product.model';
import { hasRealPromotion } from '../../../core/utils/cart.util';

export { hasRealPromotion, readableTextOn } from '../../../core/utils/cart.util';

/** Couleur par défaut de la vitrine quand la boutique n'a pas choisi de couleur. */
export const DEFAULT_SHOP_ACCENT = '#008060';

/** Un produit est « nouveau » s'il a été ajouté il y a 7 jours ou moins (règle existante de la vitrine). */
export const NEW_PRODUCT_DAYS = 7;

/** En dessous de ce stock (connu et positif), le produit est signalé « Stock limité ». */
export const LOW_STOCK_THRESHOLD = 5;

export type SortKey = 'recent' | 'price-asc' | 'price-desc' | 'name';

export const SORT_OPTIONS: ReadonlyArray<{ value: SortKey; label: string }> = [
  { value: 'recent',     label: 'Plus récents' },
  { value: 'price-asc',  label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'name',       label: 'Nom A-Z' },
];

/** Filtre de prix : bornes incluses, sauf `max` quand `maxExclusive` (tranches calculées). */
export interface PriceFilter {
  min: number | null;
  max: number | null;
  maxExclusive?: boolean;
}

export interface PriceRange extends PriceFilter {
  id: string;
  label: string;
  count: number;
}

export interface StorefrontQuery {
  categoryId: string | null;
  search: string;
  price: PriceFilter | null;
  /** Noms des catégories par identifiant : la recherche porte aussi sur la catégorie du produit. */
  categoryNames?: ReadonlyMap<string, string>;
}

export type ProductBadgeKind = 'promo' | 'new' | 'low-stock' | 'out';

export interface ProductBadge {
  kind: ProductBadgeKind;
  label: string;
}

const priceFormatter = new Intl.NumberFormat('fr-FR');

export function formatPrice(price: number): string {
  return priceFormatter.format(price) + ' FCFA';
}

function createdTime(p: Product): number {
  const t = new Date(p.createdAt).getTime();
  return Number.isNaN(t) ? 0 : t;
}

export function isNewProduct(product: Product, now = Date.now()): boolean {
  const t = createdTime(product);
  return t > 0 && (now - t) / 86_400_000 <= NEW_PRODUCT_DAYS;
}


export function isLowStock(product: Product): boolean {
  return product.inStock !== false
    && typeof product.stock === 'number'
    && product.stock > 0
    && product.stock <= LOW_STOCK_THRESHOLD;
}

/** Badges affichés sur une carte : uniquement tirés des données du produit. */
export function productBadges(product: Product, now = Date.now()): ProductBadge[] {
  if (product.inStock === false) return [{ kind: 'out', label: 'Épuisé' }];
  const badges: ProductBadge[] = [];
  if (hasRealPromotion(product)) badges.push({ kind: 'promo', label: `-${product.promotion}%` });
  if (isNewProduct(product, now)) badges.push({ kind: 'new', label: 'Nouveau' });
  if (isLowStock(product)) badges.push({ kind: 'low-stock', label: 'Stock limité' });
  return badges;
}

export function matchesPrice(price: number, filter: PriceFilter | null): boolean {
  if (!filter) return true;
  if (filter.min !== null && price < filter.min) return false;
  if (filter.max !== null) {
    if (filter.maxExclusive ? price >= filter.max : price > filter.max) return false;
  }
  return true;
}

function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

/**
 * Recherche insensible à la casse et aux accents : chaque mot saisi doit être présent dans le nom, la description
 * ou la catégorie du produit (beaucoup de produits n'ont pas de nom, ou seulement un nom de modèle).
 */
export function matchesSearch(product: Product, search: string, categoryName = ''): boolean {
  const words = normalize(search).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = normalize([product.name, product.description, categoryName].filter(Boolean).join('\n'));
  return words.every(word => text.includes(word));
}

export function filterProducts(products: readonly Product[], query: StorefrontQuery): Product[] {
  return products.filter(p =>
    (!query.categoryId || p.categoryId === query.categoryId)
    && matchesPrice(p.price, query.price)
    && matchesSearch(p, query.search, query.categoryNames?.get(p.categoryId))
  );
}

export function sortProducts(products: readonly Product[], sort: SortKey): Product[] {
  const list = [...products];
  switch (sort) {
    case 'price-asc':  return list.sort((a, b) => a.price - b.price);
    case 'price-desc': return list.sort((a, b) => b.price - a.price);
    case 'name':       return list.sort((a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));
    default:           return list.sort((a, b) => createdTime(b) - createdTime(a));
  }
}

/** Arrondi « lisible » à deux chiffres significatifs (3 487 → 3 500, 12 345 → 12 000). */
export function niceRound(value: number): number {
  if (value < 100) return Math.max(1, Math.round(value / 5) * 5 || Math.round(value));
  const step = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / step) * step;
}

/**
 * Tranches de prix adaptées aux produits de la boutique : bornes aux quartiles des prix,
 * arrondies, sans tranche vide. Aucune tranche s'il y a moins de 2 prix distincts.
 */
export function buildPriceRanges(prices: readonly number[]): PriceRange[] {
  const sorted = prices.filter(p => Number.isFinite(p) && p >= 0).sort((a, b) => a - b);
  if (new Set(sorted).size < 2) return [];

  const at = (q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];
  const bounds = [...new Set([at(0.25), at(0.5), at(0.75)].map(niceRound))]
    .filter(b => b > sorted[0] && b <= sorted[sorted.length - 1])
    .sort((a, b) => a - b);
  if (bounds.length === 0) return [];

  const ranges: PriceRange[] = [];
  const count = (f: PriceFilter) => sorted.filter(p => matchesPrice(p, f)).length;

  const first: PriceFilter = { min: null, max: bounds[0], maxExclusive: true };
  ranges.push({ id: `lt-${bounds[0]}`, label: `Moins de ${formatPrice(bounds[0])}`, ...first, count: count(first) });

  for (let i = 0; i < bounds.length - 1; i++) {
    const f: PriceFilter = { min: bounds[i], max: bounds[i + 1], maxExclusive: true };
    ranges.push({
      id: `${bounds[i]}-${bounds[i + 1]}`,
      label: `${priceFormatter.format(bounds[i])} – ${formatPrice(bounds[i + 1])}`,
      ...f,
      count: count(f),
    });
  }

  const lastBound = bounds[bounds.length - 1];
  const last: PriceFilter = { min: lastBound, max: null };
  ranges.push({ id: `gte-${lastBound}`, label: `${formatPrice(lastBound)} et plus`, ...last, count: count(last) });

  return ranges.filter(r => r.count > 0);
}

export function samePriceFilter(a: PriceFilter | null, b: PriceFilter | null): boolean {
  if (!a || !b) return a === b;
  return a.min === b.min && a.max === b.max && !!a.maxExclusive === !!b.maxExclusive;
}

export function describePriceFilter(f: PriceFilter): string {
  if (f.min !== null && f.max !== null) {
    return `${priceFormatter.format(f.min)} – ${formatPrice(f.max)}`;
  }
  if (f.min !== null) return `Dès ${formatPrice(f.min)}`;
  if (f.max !== null) return `${f.maxExclusive ? 'Moins de' : "Jusqu'à"} ${formatPrice(f.max)}`;
  return '';
}


/** Lien WhatsApp vers le numéro de la boutique, ou null sans numéro exploitable. */
export function whatsappUrl(
  company: { phone?: string; fullPhone?: string } | null | undefined,
  message = 'Bonjour, je viens de votre boutique en ligne',
): string | null {
  const phone = (company?.fullPhone || company?.phone || '').replace(/\D/g, '');
  if (!phone) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function isImageUrl(value: string | null | undefined): boolean {
  return !!value && (value.startsWith('http') || value.startsWith('data:'));
}
