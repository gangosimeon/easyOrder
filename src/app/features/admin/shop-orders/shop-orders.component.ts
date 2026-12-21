import { Component, inject, signal, computed, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { ShopOrdersService, Order } from '../../../core/services/shop-orders.service';
import { OrderCardComponent } from '../../../shared/order-card/order-card.component';
import { OrderDetailDrawerComponent } from '../../../shared/order-detail-drawer/order-detail-drawer.component';
import { MERCHANT_STATUSES, ORDER_STATUS_META } from '../../../core/utils/order-status.util';

@Component({
  selector: 'app-shop-orders',
  standalone: true,
  imports: [
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    OrderCardComponent,
    OrderDetailDrawerComponent,
  ],
  templateUrl: './shop-orders.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./shop-orders.component.scss'],
})
export class ShopOrdersComponent implements OnInit {
  private ordersService = inject(ShopOrdersService);

  // ── Filter values (regular properties for ngModel) ───────────────────────────

  searchValue = '';
  statusValue = '';

  // ── State from service ───────────────────────────────────────────────────

  readonly loading = this.ordersService.loading;
  readonly error = this.ordersService.error;
  readonly orders = this.ordersService.orders;
  readonly filteredOrders = this.ordersService.filteredOrders;
  readonly hasMore = this.ordersService.hasMore;
  readonly totalCount = this.ordersService.totalCount;
  readonly displayCount = this.ordersService.displayCount;

  /** Pastilles de filtre par statut (mêmes couleurs que les cartes). */
  readonly statusFilters = MERCHANT_STATUSES.map(value => ({ value, ...ORDER_STATUS_META[value] }));

  // ── Detail drawer ────────────────────────────────────────────────────────

  readonly selectedOrder = signal<Order | null>(null);
  readonly selectedOrderStatusColor = computed(() => {
    const o = this.selectedOrder();
    return o ? this.ordersService.getStatusColor(o.status) : '';
  });
  readonly selectedOrderStatusLabel = computed(() => {
    const o = this.selectedOrder();
    return o ? this.ordersService.getStatusLabel(o.status) : '';
  });

  // ── Initialization ───────────────────────────────────────────────────────

  ngOnInit(): void {
    // Orders loaded automatically by service constructor
  }

  // ── Load More ─────────────────────────────────────────────────────────

  loadNext(): void {
    this.ordersService.loadNext();
  }

  // ── Filter Actions ─────────────────────────────────────────────────────

  onSearchChange(value: string): void {
    this.searchValue = value;
    this.ordersService.onSearchChange(value);
  }

  onStatusChange(value: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled' | ''): void {
    this.statusValue = value;
    this.ordersService.onStatusChange(value);
  }

  clearFilters(): void {
    this.searchValue = '';
    this.statusValue = '';
    this.ordersService.clearFilters();
  }

  manualRefresh(): void {
    this.ordersService.manualRefresh();
  }

  // ── Order Actions ───────────────────────────────────────────────────────

  onCallClient(phone: string): void {
    window.open(this.ordersService.buildCallUrl(phone), '_self');
  }

  onOpenWhatsApp(order: Order): void {
    const url = this.ordersService.buildWhatsAppUrl(order);
    window.open(url, '_blank');
  }

  onOpenDetail(order: Order): void {
    this.selectedOrder.set(order);
  }

  closeOrderDetail(): void {
    this.selectedOrder.set(null);
  }

  // Le service met la commande à jour dans la liste : pas de rechargement
  // complet, qui renverrait le commerçant en haut de la liste.
  onStatusChangedFromDrawer(data: { orderId: string; status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled' }): void {
    this.ordersService.updateOrderStatus(data.orderId, data.status).subscribe(updated => {
      this.selectedOrder.update(o => (o ? { ...o, ...updated } : o));
    });
  }

  onChangeStatus(data: { orderId: string; status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered' | 'cancelled' }): void {
    this.ordersService.updateOrderStatus(data.orderId, data.status).subscribe();
  }

  // ── Helpers ───────────────────────────────────────────────────────────

  readonly getStatusColor = (status: string): string => {
    return this.ordersService.getStatusColor(status);
  };

  readonly getStatusLabel = (status: string): string => {
    return this.ordersService.getStatusLabel(status);
  };

  readonly formatDate = (dateStr: string): string => {
    return this.ordersService.formatDate(dateStr);
  };

  readonly fmtPrice = (price: number): string => {
    return this.ordersService.fmt(price);
  };
}
