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
  };
  /**
   * Calcul de la dernière disponibilité reçue de GestStock (lot 4) ; `null` ou absent : stock géré par la boutique.
   * Présent : `stock` et `inStock` viennent de GestStock et ne sont pas modifiables.
   */
  availabilityAt?: string | Date | null;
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
