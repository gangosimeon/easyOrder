import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CompanyInfo } from '../../../../../core/services/public-shop.service';
import { Category } from '../../../../../models/category.model';
import { isImageUrl } from '../../storefront.utils';
import { WaIconComponent } from '../wa-icon.component';

@Component({
  selector: 'app-shop-sidebar',
  standalone: true,
  imports: [MatIconModule, WaIconComponent],
  templateUrl: './shop-sidebar.component.html',
  styleUrl: './shop-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopSidebarComponent {
  readonly company          = input.required<CompanyInfo>();
  readonly categories       = input<Category[]>([]);
  readonly activeCategoryId = input<string | null>(null);
  /** Nombre total de produits publiés (fourni par l'API). */
  readonly totalCount       = input<number | null>(null);
  /** Nombre de produits par catégorie, ou null tant que tout le catalogue n'est pas chargé. */
  readonly categoryCounts   = input<ReadonlyMap<string, number> | null>(null);
  readonly hasWhatsapp      = input(false);

  readonly categorySelected = output<string | null>();
  readonly contact          = output<void>();

  readonly logoFailed = signal(false);
  readonly isImageUrl = isImageUrl;
}
