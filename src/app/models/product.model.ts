export interface Product {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  originalPrice?: number;
  promotion?: number;
  image: string;
  description?: string;
  unit?: string;
  stock?: number;
  createdAt: Date;
  inStock: boolean;
  /** Prix de référence reçu de GestStock (JA2). */
  externalPrice?: number;
  /** Identification de la source externe (JA2). */
  external?: {
    source: 'geststock';
    id: string;
    version: number;
    /** Rapprochement (J11) : produit de la boutique associé par le commerçant ; absent si importé de GestStock. */
    matchedAt?: string;
  };
  /**
   * Calcul de la dernière disponibilité reçue de GestStock (lot 4) ; `null` ou absent : stock géré par la boutique.
   * Présent : `stock` et `inStock` viennent de GestStock et ne sont pas modifiables.
   */
  availabilityAt?: string | Date | null;
  /**
   * Prix de la liaison GestStock (lot 3, G22 ; D2) ; présent : le prix vendable est celui validé dans GestStock, il ne
   * se modifie pas ici mais par une proposition de prix.
   */
  channelPrice?: ChannelPrice | null;
}

export interface ChannelPrice {
  approvedPrice: number | null;
  approvedVersion: number | null;
  approvedAt: string | Date | null;
  currency: string | null;
  referencePrice: number;
  referenceVersion: number;
  referenceChangedSinceApproval: boolean;
  pending: {
    proposalId: string;
    price: number;
    status: 'PROPOSED' | 'REJECTED' | 'SUPERSEDED' | 'WITHDRAWN';
    rejectionReason: string | null;
  } | null;
  syncedAt: string | Date;
}

/** Réponse des routes de prix GestStock : prix affiché et prix de la liaison. */
export interface ProductPrice {
  productId: string;
  price: number;
  channelPrice: ChannelPrice | null;
}

export const PRODUCT_UNITS = [
  'pièce','kg','g','litre','cl','sachet','boîte','paquet','lot','douzaine','complet','mètre',
];

export const PRODUCT_EMOJIS = [
  '🛍️','🥘','🌾','🥩','🐟','🥦','🍅','🧅','🧄','🌽',
  '🥐','🍞','🧃','💧','🥤','☕','🍵','🫙','🧴','💊',
  '📱','💡','🔌','🔧','🏠','👔','👗','🧵','🎒','🌱',
  '🐄','🐐','🐓','🥚','🧀','🫒','🍯','🌿','🪴','⚡',
];
