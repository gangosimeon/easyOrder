import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { Order } from '../../core/services/orders-api.service';
import { GeststockOrderNotice, geststockOrderNotice } from '../../core/utils/geststock-order.util';

@Component({
  selector: 'app-order-detail-drawer',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, MatRippleModule],
  templateUrl: './order-detail-drawer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./order-detail-drawer.component.scss'],
})
export class OrderDetailDrawerComponent {
  private _order: Order | null = null;
  @Input() set order(val: Order | null) {
    this._order = val;
    this.selectedItemIndex = 0;
  }
  get order(): Order | null { return this._order; }

  @Input() statusColor = '';
  @Input() statusLabel = '';
  @Input() formatDate: (dateStr: string) => string = () => '';
  @Input() fmtPrice: (price: number) => string = () => '';

  @Output() closed = new EventEmitter<void>();
  @Output() statusChanged = new EventEmitter<{
    orderId: string;
    status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';
  }>();

  zoomedImages: string[] = [];
  zoomedIndex = 0;

  get zoomedImage(): string | null {
    return this.zoomedImages.length > 0 ? this.zoomedImages[this.zoomedIndex] : null;
  }

  get itemImages(): string[] {
    return this.order?.items.filter(i => !!i.image).map(i => i.image!) ?? [];
  }

  selectedItemIndex = 0;

  get heroImage(): string | null {
    const images = this.itemImages;
    return images[this.selectedItemIndex] ?? images[0] ?? null;
  }

  selectHeroImage(i: number): void {
    this.selectedItemIndex = i;
  }

  openZoom(src: string): void {
    this.zoomedImages = this.itemImages;
    this.zoomedIndex = Math.max(0, this.zoomedImages.indexOf(src));
  }

  closeZoom(): void {
    this.zoomedImages = [];
    this.zoomedIndex = 0;
  }

  prevImage(e: MouseEvent): void {
    e.stopPropagation();
    if (this.zoomedIndex > 0) this.zoomedIndex--;
  }

  nextImage(e: MouseEvent): void {
    e.stopPropagation();
    if (this.zoomedIndex < this.zoomedImages.length - 1) this.zoomedIndex++;
  }

  get geststockNotice(): GeststockOrderNotice | null {
    return geststockOrderNotice(this.order?.geststock);
  }

  get displayOrderId(): string {
    const id = (this.order as any)?._id;
    if (!id) return '---';
    return `#${id.slice(-6)}`;
  }

  close(): void {
    this.closed.emit();
  }

  stopProp(e: MouseEvent): void {
    e.stopPropagation();
  }

  callClient(): void {
    const phone = this.order?.customerPhone;
    if (!phone) return;
    window.open(`tel:${phone.replace(/[\s\-\+]/g, '')}`, '_self');
  }

  openWhatsApp(): void {
    const order = this.order;
    if (!order) return;
    const orderId = (order as any)._id || (order as any).id || '';
    const lines = order.items
      .map(i => `• *${i.productName}* ×${i.quantity} — ${this.fmtPrice(i.price * i.quantity)}`)
      .join('\n');

    const msg =
      `🛒 *Commande #${orderId.slice(-6)}*\n` +
      `Client : ${order.customerName}\n` +
      `Tél : ${order.customerPhone}\n` +
      (order.deliveryMode === 'delivery' ? `Livraison : ${order.deliveryAddress}\n` : '') +
      (order.deliveryMode === 'pickup' ? `Retrait en boutique\n` : '') +
      `━━━━━━━━━━━━━━━━━━\n` +
      `${lines}\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `💰 *Total : ${this.fmtPrice(order.total)}*\n` +
      `Statut : ${this.statusLabel}`;

    window.open(
      `https://wa.me/${order.customerPhone?.replace(/[\s\-\+]/g, '') ?? ''}?text=${encodeURIComponent(msg)}`,
      '_blank',
    );
  }

  selectStatus(status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled'): void {
    if (this.order?.status === status) return;
    const orderId = (this.order as any)?._id || (this.order as any)?.id;
    if (!orderId) return;
    this.statusChanged.emit({ orderId, status });
    this.closed.emit();
  }

  readonly statuses: { value: 'pending' | 'confirmed' | 'delivered' | 'cancelled'; label: string; color: string; icon: string }[] = [
    { value: 'pending',   label: 'En attente', color: '#f59e0b', icon: 'hourglass_empty' },
    { value: 'confirmed', label: 'Confirmé',   color: '#10b981', icon: 'check_circle'    },
    { value: 'delivered', label: 'Livré',      color: '#059669', icon: 'done_all'        },
    { value: 'cancelled', label: 'Annulé',     color: '#ef4444', icon: 'cancel'          },
  ];
}
