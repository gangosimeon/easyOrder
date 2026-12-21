import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../../../../models/category.model';
import { PriceFilter, PriceRange, samePriceFilter } from '../../storefront.utils';

@Component({
  selector: 'app-shop-filters',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './shop-filters.component.html',
  styleUrl: './shop-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopFiltersComponent {
  readonly categories       = input<Category[]>([]);
  readonly activeCategoryId = input<string | null>(null);
  /** Nombre de produits par catégorie, ou null s'il ne peut pas encore être calculé exactement. */
  readonly categoryCounts   = input<ReadonlyMap<string, number> | null>(null);
  readonly totalCount       = input<number | null>(null);
  readonly priceRanges      = input<PriceRange[]>([]);
  readonly price            = input<PriceFilter | null>(null);
  /** Nombre de produits correspondant aux filtres (bouton du panneau mobile). */
  readonly resultCount      = input(0);
  readonly hasActiveFilters = input(false);

  readonly categorySelected = output<string | null>();
  readonly priceChange      = output<PriceFilter | null>();
  readonly resetAll         = output<void>();
  readonly closed           = output<void>();

  /** Tranche sélectionnée parmi les tranches proposées (null : aucune ou prix personnalisé). */
  readonly selectedRangeId = computed(() => {
    const p = this.price();
    return this.priceRanges().find(r => samePriceFilter(r, p))?.id ?? null;
  });

  private readonly isCustom = computed(() => !!this.price() && this.selectedRangeId() === null);

  readonly minDraft = linkedSignal<string>(() => (this.isCustom() && this.price()?.min != null ? String(this.price()!.min) : ''));
  readonly maxDraft = linkedSignal<string>(() => (this.isCustom() && this.price()?.max != null ? String(this.price()!.max) : ''));

  readonly draftMin = computed(() => this.parse(this.minDraft()));
  readonly draftMax = computed(() => this.parse(this.maxDraft()));
  readonly draftInvalid = computed(() => {
    const min = this.draftMin(), max = this.draftMax();
    return min !== null && max !== null && min > max;
  });
  readonly canApply = computed(() =>
    !this.draftInvalid() && (this.draftMin() !== null || this.draftMax() !== null)
  );

  toggleRange(range: PriceRange): void {
    this.priceChange.emit(this.selectedRangeId() === range.id ? null : { min: range.min, max: range.max, maxExclusive: range.maxExclusive });
  }

  applyCustom(): void {
    if (!this.canApply()) return;
    this.priceChange.emit({ min: this.draftMin(), max: this.draftMax() });
  }

  private parse(value: string): number | null {
    const cleaned = value.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
    if (cleaned === '') return null;
    const n = Number(cleaned);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
}
