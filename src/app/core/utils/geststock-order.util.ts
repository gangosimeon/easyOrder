import { OrderGeststock } from '../services/orders-api.service';

export type GeststockNoticeTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface GeststockOrderNotice {
  label: string;
  tone: GeststockNoticeTone;
}

const ERROR_CODE = /^[A-Z][A-Z0-9_]{0,63}$/;

/**
 * Libellé de l'état GestStock d'une commande pour le commerçant, ou null si la commande
 * n'est pas transmise à GestStock. Une réservation dont l'échéance est passée est montrée
 * expirée, même si GestStock n'a pas encore été relu.
 */
export function geststockOrderNotice(
  g: OrderGeststock | null | undefined,
  now: Date = new Date(),
): GeststockOrderNotice | null {
  if (!g) return null;
  switch (g.transmission) {
    case 'TO_SEND':
      return { label: 'Envoi à GestStock en cours', tone: 'info' };
    case 'ABANDONED':
      return { label: 'Non transmise à GestStock (annulée avant l’envoi)', tone: 'neutral' };
    case 'FAILED': {
      const code = g.lastError && ERROR_CODE.test(g.lastError) ? ` (${g.lastError})` : '';
      return { label: `Refusée par GestStock${code}`, tone: 'danger' };
    }
  }

  if (g.cancelRequested && g.status === 'RESERVED') {
    return { label: 'Annulation en cours dans GestStock', tone: 'info' };
  }
  switch (g.status) {
    case null:
    case undefined:
      return { label: 'Transmise à GestStock', tone: 'info' };
    case 'RESERVED': {
      const expires = g.reservationExpiresAt ? new Date(g.reservationExpiresAt) : null;
      if (expires && !isNaN(expires.getTime())) {
        if (expires.getTime() <= now.getTime()) {
          return { label: 'Réservation GestStock expirée', tone: 'warning' };
        }
        const time = expires.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        return { label: `Stock réservé dans GestStock jusqu’à ${time}`, tone: 'success' };
      }
      return { label: 'Stock réservé dans GestStock', tone: 'success' };
    }
    case 'REJECTED_STOCK':
      return { label: 'Rupture de stock confirmée par GestStock', tone: 'danger' };
    case 'CANCELLED':
      return { label: 'Annulée dans GestStock', tone: 'neutral' };
    case 'EXPIRED':
      return { label: 'Réservation GestStock expirée', tone: 'warning' };
    case 'CONVERTED':
      return { label: 'Vente enregistrée dans GestStock', tone: 'success' };
    case 'NOT_FOUND':
      return { label: 'Introuvable dans GestStock', tone: 'danger' };
    default:
      return { label: `État GestStock : ${g.status}`, tone: 'neutral' };
  }
}
