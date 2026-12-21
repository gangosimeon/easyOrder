import { Component, computed, input, output, signal, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { Order } from '../../core/services/orders-api.service';
import { ORDER_STATUS_META, OrderStatus, orderId, orderReference } from '../../core/utils/order-status.util';

export type { OrderStatus } from '../../core/utils/order-status.util';

const STATUS_META = ORDER_STATUS_META;

@Component({
  selector: 'app-order-card',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, MatRippleModule],
  templateUrl: './order-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./order-card.component.scss'],
})
export class OrderCardComponent {
  readonly order          = input.required<Order>();
  readonly statusColor    = input.required<string>();
  readonly statusLabel    = input.required<string>();
  readonly formatDate     = input.required<(dateStr: string) => string>();
  readonly fmtPrice       = input.required<(price: number) => string>();
  readonly statusUpdating = input<boolean>(false);

  readonly onCall         = output<string>();
  readonly onWhatsApp     = output<Order>();
  readonly onOpenDetail   = output<Order>();
  readonly onChangeStatus = output<{ orderId: string; status: OrderStatus }>();

  // null = mode normal ; sinon = statut cible en attente de confirmation
  readonly pendingAction = signal<OrderStatus | null>(null);

  readonly confirming     = computed(() => this.pendingAction() !== null);
  readonly showTwoActions = computed(() => this.order().status === 'confirmed');

  readonly currentMeta = computed(() =>
    STATUS_META[this.order().status as OrderStatus] ?? STATUS_META.pending
  );

  readonly itemsPreview = computed(() =>
    this.order().items.slice(0, 3).map(i => i.quantity > 1 ? `${i.productName} ×${i.quantity}` : i.productName).join(', ')
  );

  readonly reference = computed(() => orderReference(this.order() as { _id?: string; id?: string }));
  readonly unitCount = computed(() => this.order().items.reduce((n, i) => n + i.quantity, 0));

  readonly nextStatus = computed(() => this.currentMeta().next);

  readonly nextMeta = computed(() => {
    const n = this.nextStatus();
    return n ? STATUS_META[n] : null;
  });

  readonly isTerminal = computed(() =>
    !this.showTwoActions() && this.nextStatus() === null
  );

  readonly pendingMeta = computed(() => {
    const p = this.pendingAction();
    return p ? STATUS_META[p] : null;
  });

  callClient(): void {
    const phone = this.order().customerPhone;
    if (phone) this.onCall.emit(phone);
  }

  openWhatsApp(): void {
    this.onWhatsApp.emit(this.order());
  }

  openDetail(): void {
    if (this.pendingAction()) { this.pendingAction.set(null); return; }
    this.onOpenDetail.emit(this.order());
  }

  requestChange(): void {
    if (this.isTerminal() || this.statusUpdating()) return;
    this.pendingAction.set(this.nextStatus());
  }

  requestSpecificChange(target: OrderStatus): void {
    if (this.statusUpdating()) return;
    this.pendingAction.set(target);
  }

  confirmChange(): void {
    const id     = orderId(this.order() as { _id?: string; id?: string });
    const target = this.pendingAction();
    if (!id || !target) return;
    this.pendingAction.set(null);
    this.onChangeStatus.emit({ orderId: id, status: target });
  }

  cancelChange(): void {
    this.pendingAction.set(null);
  }
}
