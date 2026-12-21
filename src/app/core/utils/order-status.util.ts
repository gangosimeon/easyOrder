/** Statuts d'une commande et leur présentation : source unique pour la liste, la carte et le détail. */
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';

export interface OrderStatusMeta {
  label:       string;
  /** Libellé au pluriel pour les filtres (« Confirmées »). */
  plural:      string;
  color:       string;
  /** Fond clair associé (badges, tuiles). */
  soft:        string;
  icon:        string;
  /** Libellé de l'action qui mène au statut suivant. */
  actionLabel: string;
  next:        OrderStatus | null;
}

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  pending:    { label: 'En attente',   plural: 'En attente',   color: '#d97706', soft: '#fff7e6', icon: 'hourglass_empty', actionLabel: 'Confirmer',     next: 'confirmed'  },
  confirmed:  { label: 'Confirmé',     plural: 'Confirmées',   color: '#2563eb', soft: '#eef4ff', icon: 'check_circle',    actionLabel: '',              next: null         },
  preparing:  { label: 'En prépa.',    plural: 'En préparation', color: '#7c3aed', soft: '#f4f0ff', icon: 'inventory_2',   actionLabel: 'En livraison',  next: 'delivering' },
  delivering: { label: 'En livraison', plural: 'En livraison', color: '#0891b2', soft: '#e8f8fb', icon: 'local_shipping',  actionLabel: 'Marquer livré', next: 'delivered'  },
  delivered:  { label: 'Livré',        plural: 'Livrées',      color: '#059669', soft: '#e8f7f1', icon: 'done_all',        actionLabel: 'Livrer',        next: null         },
  cancelled:  { label: 'Annulé',       plural: 'Annulées',     color: '#dc2626', soft: '#fdeeee', icon: 'cancel',          actionLabel: 'Annuler',       next: null         },
};

/** Statuts proposés au commerçant (filtres et changement de statut). */
export const MERCHANT_STATUSES: OrderStatus[] = ['pending', 'confirmed', 'delivered', 'cancelled'];

export function orderStatusMeta(status: string | null | undefined): OrderStatusMeta {
  return ORDER_STATUS_META[status as OrderStatus] ?? ORDER_STATUS_META.pending;
}

/** Identifiant d'une commande, que l'API le renvoie en `_id` ou en `id`. */
export function orderId(order: { _id?: string; id?: string } | null | undefined): string {
  return order?._id || order?.id || '';
}

/** Référence courte (#abc123), même format que le message WhatsApp envoyé au client. */
export function orderReference(order: { _id?: string; id?: string } | null | undefined): string {
  const id = orderId(order);
  return id ? `#${id.slice(-6)}` : '';
}
