import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CartService, CartItem } from '../../../core/services/cart.service';
import { DeliveryMode } from '../../../core/services/order.mapper';
import { OrderService } from '../../../core/services/order.service';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { PhoneInputComponent } from '../../../shared/phone-input/phone-input.component';
import { isValidPhone } from '../../../shared/phone-input/phone-validator';
import { CartLineComponent } from '../../../shared/cart-line/cart-line.component';
import { cartSavings, cartUnitCount, readableTextOn } from '../../../core/utils/cart.util';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, MatDialogModule, MatProgressSpinnerModule, FormsModule, PhoneInputComponent, CartLineComponent],
  templateUrl: './cart.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent {
  private router       = inject(Router);
  private dialog       = inject(MatDialog);
  readonly cartService = inject(CartService);
  readonly orderService = inject(OrderService);
  private snackBar     = inject(MatSnackBar);
  readonly cartItems = toSignal(this.cartService.items$, { initialValue: [] });

  readonly company = this.cartService.company;

  // ── Customer form state ──────────────────────────────────────────────
  readonly showOrderForm  = signal(false);
  readonly customerName   = signal('');
  readonly customerPhone  = signal('');
  readonly countryCode    = signal(this.cartService.company()?.countryCode || '226');
  readonly customerNote   = signal('');
  readonly submitted      = signal(false);
  readonly honeypot       = signal('');   // champ caché anti-robot
  readonly deliveryMode    = signal<DeliveryMode>('delivery');
  readonly deliveryAddress = signal('');

  readonly unitCount  = computed(() => cartUnitCount(this.cartItems()));
  readonly savings    = computed(() => cartSavings(this.cartItems()));
  readonly onAccent   = computed(() => readableTextOn(this.company()?.coverColor || '#008060'));
  readonly accentText = computed(() => {
    const color = this.company()?.coverColor || '#008060';
    return this.onAccent() === '#ffffff' ? color : `color-mix(in srgb, ${color} 45%, #000)`;
  });

  onPhoneChange(val: string): void {
    this.customerPhone.set(val);
    this.submitted.set(false);
  }

  get isPhoneValid(): boolean {
    return isValidPhone(this.countryCode(), this.customerPhone());
  }

  /** En livraison, un quartier ou repère est indispensable : les adresses postales sont rares. */
  get isAddressValid(): boolean {
    return this.deliveryMode() === 'pickup' || this.deliveryAddress().trim().length >= 3;
  }

  get formValid(): boolean {
    return this.customerName().trim().length >= 2 && this.isPhoneValid && this.isAddressValid;
  }

  getTotal(): number {
    return this.cartItems().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  openOrderForm(): void {
    this.showOrderForm.set(true);
    // scroll to form on mobile
    setTimeout(() => {
      document.querySelector('.cp-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }

  cancelOrderForm(): void {
    this.showOrderForm.set(false);
    this.orderService.submitError.set(null);
  }

  submitOrder(): void {
    this.submitted.set(true);
    const company = this.cartService.company();
    const items   = this.cartItems();
    if (!company || items.length === 0 || !this.formValid) return;

    this.orderService
      .checkout(items, company, {
        customerName:  this.customerName().trim(),
        customerPhone: this.countryCode() + this.customerPhone(),
        note:          this.customerNote(),
        deliveryMode:  this.deliveryMode(),
        deliveryAddress: this.deliveryAddress(),
        website:       this.honeypot(),
      })
      .subscribe(outcome => {
        if (outcome.status === 'rejected') return;   // message affiché par submitError
        this.snack(outcome.status === 'saved'
          ? `✅ Commande ${outcome.reference} enregistrée`
          : '📶 Connexion faible : commande gardée sur votre téléphone, elle sera envoyée automatiquement');
        this.cartService.clearCart();
        this.showOrderForm.set(false);
      });
  }
  clearCart(): void {
    this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
      ConfirmDialogComponent,
      { data: { title: 'Vider le panier', message: 'Supprimer tous les articles du panier ?', confirmLabel: 'Confirmer', icon: 'delete_sweep', color: '#c62828' }, width: '360px', autoFocus: false }
    ).afterClosed().subscribe(ok => {
      if (!ok) return;
      this.cartService.clearCart();
      // this.snack('Panier vidé');
    });
  }
  orderViaWhatsApp(): void {
    this.openOrderForm();
  }

  goBack(): void {
    const slug = this.cartService.company()?.slug;
    if (slug) {
      this.router.navigate(['/shop', slug]);
    } else {
      this.router.navigate(['/']);
    }
  }

  updateQty(productId: string, delta: number): void {
    const current = this.cartService.getItemQuantity(productId);
    this.cartService.updateQuantity(productId, current + delta);
  }

  remove(productId: string): void {
    this.cartService.removeProduct(productId);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  }

  
  private snack(msg: string): void {
    this.snackBar.open(msg, '', { duration: 4000, horizontalPosition: 'center', verticalPosition: 'top' });
  }

  isUrl(value?: string): boolean {
    return !!value && (value.startsWith('http') || value.startsWith('data:'));
  }

  onImgError(event: Event): void {
    const el = event.target as HTMLImageElement;
    el.style.display = 'none';
    const parent = el.parentElement;
    if (parent) {
      const span = document.createElement('span');
      span.className = 'product-emoji';
      span.textContent = '🛍️';
      parent.appendChild(span);
    }
  }
}
