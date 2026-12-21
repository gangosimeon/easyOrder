import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../../../../models/category.model';
import { SORT_OPTIONS, SortKey } from '../../storefront.utils';

@Component({
  selector: 'app-category-nav',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './category-nav.component.html',
  styleUrl: './category-nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryNavComponent {
  readonly categories        = input<Category[]>([]);
  readonly activeCategoryId  = input<string | null>(null);
  readonly sort              = model<SortKey>('recent');
  /** Nombre de filtres actifs hors catégorie (prix), affiché sur le bouton « Filtres ». */
  readonly activeFilterCount = input(0);

  readonly categorySelected = output<string | null>();
  readonly filtersOpened    = output<void>();

  readonly sortOptions = SORT_OPTIONS;

  onSort(value: string): void {
    if (SORT_OPTIONS.some(o => o.value === value)) this.sort.set(value as SortKey);
  }
}
