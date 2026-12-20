import { geststockOrderNotice } from './geststock-order.util';
import { OrderGeststock } from '../services/orders-api.service';

/** Libellé de l'état GestStock d'une commande, affiché au commerçant. */
describe('geststockOrderNotice', () => {
  const now = new Date('2026-12-20T10:00:00Z');
  const base = (patch: Partial<OrderGeststock>): OrderGeststock => ({
    transmission: 'SENT', status: null, reason: null, lastError: null,
    reservationExpiresAt: null, cancelRequested: false, ...patch,
  });
  const hhmm = (iso: string) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  it('rien sans liaison GestStock', () => {
    expect(geststockOrderNotice(undefined, now)).toBeNull();
    expect(geststockOrderNotice(null, now)).toBeNull();
  });

  it('envoi en attente', () => {
    expect(geststockOrderNotice(base({ transmission: 'TO_SEND' }), now))
      .toEqual({ label: 'Envoi à GestStock en cours', tone: 'info' });
  });

  it('non transmise car annulée avant l’envoi', () => {
    expect(geststockOrderNotice(base({ transmission: 'ABANDONED' }), now)?.label)
      .toBe('Non transmise à GestStock (annulée avant l’envoi)');
  });

  it('refusée : le code est montré, un texte libre ne l’est pas', () => {
    expect(geststockOrderNotice(base({ transmission: 'FAILED', lastError: 'PRICE_NOT_APPROVED' }), now))
      .toEqual({ label: 'Refusée par GestStock (PRICE_NOT_APPROVED)', tone: 'danger' });
    expect(geststockOrderNotice(base({ transmission: 'FAILED', lastError: '<b>x</b> boom' }), now)?.label)
      .toBe('Refusée par GestStock');
  });

  it('réservée : heure de fin de réservation', () => {
    const at = '2026-12-20T10:30:00Z';
    expect(geststockOrderNotice(base({ status: 'RESERVED', reservationExpiresAt: at }), now))
      .toEqual({ label: `Stock réservé dans GestStock jusqu’à ${hhmm(at)}`, tone: 'success' });
  });

  it('réservée mais échéance passée → expirée', () => {
    expect(geststockOrderNotice(base({ status: 'RESERVED', reservationExpiresAt: '2026-12-20T09:59:00Z' }), now))
      .toEqual({ label: 'Réservation GestStock expirée', tone: 'warning' });
  });

  it('annulation demandée et pas encore confirmée', () => {
    expect(geststockOrderNotice(base({ status: 'RESERVED', cancelRequested: true }), now)?.label)
      .toBe('Annulation en cours dans GestStock');
  });

  it('états finaux', () => {
    const label = (status: string) => geststockOrderNotice(base({ status }), now);
    expect(label('REJECTED_STOCK')).toEqual({ label: 'Rupture de stock confirmée par GestStock', tone: 'danger' });
    expect(label('CANCELLED')?.label).toBe('Annulée dans GestStock');
    expect(label('EXPIRED')?.label).toBe('Réservation GestStock expirée');
    expect(label('CONVERTED')).toEqual({ label: 'Vente enregistrée dans GestStock', tone: 'success' });
    expect(label('NOT_FOUND')?.label).toBe('Introuvable dans GestStock');
    expect(label('SOMETHING_NEW')?.label).toBe('État GestStock : SOMETHING_NEW');
  });

  it('envoyée sans état encore lu', () => {
    expect(geststockOrderNotice(base({ status: null }), now)?.label).toBe('Transmise à GestStock');
  });
});
