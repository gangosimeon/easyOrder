import { TestBed } from '@angular/core/testing';

import { OrderDetailDrawerComponent } from './order-detail-drawer.component';
import { Order } from '../../core/services/orders-api.service';

/** Tiroir de détail d'une commande : état de la transmission à GestStock. */
describe('OrderDetailDrawerComponent — GestStock', () => {
  const order = (patch: Partial<Order>): Order => ({
    _id: '64b000000000000000000001', shopId: 's1', customerName: 'Awa', customerPhone: '70000000',
    items: [{ productId: 'p1', productName: 'Riz', price: 6000, quantity: 1, image: '', unit: 'sac' }],
    total: 6000, status: 'pending', whatsappSent: false,
    createdAt: '2026-12-20T09:00:00Z', updatedAt: '2026-12-20T09:00:00Z', ...patch,
  });

  function render(value: Order) {
    TestBed.configureTestingModule({ imports: [OrderDetailDrawerComponent] });
    const fixture = TestBed.createComponent(OrderDetailDrawerComponent);
    fixture.componentInstance.order = value;
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('affiche l’état GestStock quand la commande est liée', () => {
    const element = render(order({
      geststock: { transmission: 'SENT', status: 'REJECTED_STOCK', reason: null, lastError: null, reservationExpiresAt: null, cancelRequested: false },
    }));
    const notice = element.querySelector('[data-test="geststock-order"]');
    expect(notice?.textContent).toContain('Rupture de stock confirmée par GestStock');
    expect(notice?.classList).toContain('danger');
  });

  it('rien pour une commande sans GestStock', () => {
    const element = render(order({}));
    expect(element.querySelector('[data-test="geststock-order"]')).toBeNull();
  });
});
