import { ChangeDetectionStrategy, Component, ElementRef, input, model, output, signal, viewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CompanyInfo } from '../../../../../core/services/public-shop.service';
import { isImageUrl } from '../../storefront.utils';
import { WaIconComponent } from '../wa-icon.component';

@Component({
  selector: 'app-shop-header',
  standalone: true,
  imports: [MatIconModule, WaIconComponent],
  templateUrl: './shop-header.component.html',
  styleUrl: './shop-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopHeaderComponent {
  readonly company     = input.required<CompanyInfo>();
  readonly search      = model('');
  readonly cartCount   = input(0);
  readonly hasWhatsapp = input(false);
  readonly showBack    = input(false);
  /** Sidebar masquée par le visiteur : le header affiche alors l'identité de la boutique. */
  readonly sidebarCollapsed = input(false);

  readonly sidebarToggled = output<void>();
  readonly cartOpened = output<void>();
  readonly contact    = output<void>();
  readonly shared     = output<void>();
  readonly back       = output<void>();

  readonly logoFailed = signal(false);
  readonly isImageUrl = isImageUrl;

  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  clear(): void {
    this.search.set('');
    this.searchInput()?.nativeElement.focus();
  }
}
