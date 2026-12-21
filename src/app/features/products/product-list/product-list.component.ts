import { Component, inject, signal, computed, OnInit, DestroyRef, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink }  from '@angular/router';
import { FormsModule }           from '@angular/forms';
import { MatDialog }             from '@angular/material/dialog';
import { MatIconModule }         from '@angular/material/icon';
import { MatButtonModule }       from '@angular/material/button';
import { MatRippleModule }       from '@angular/material/core';
import { MatSnackBar }           from '@angular/material/snack-bar';
import { MatTooltipModule }      from '@angular/material/tooltip';
import { MatDialogModule }       from '@angular/material/dialog';
import { MatSnackBarModule }     from '@angular/material/snack-bar';
import { takeUntilDestroyed }    from '@angular/core/rxjs-interop';  // ✅ Angular 20

import { Product }               from '../../../models/product.model';
import { Category }              from '../../../models/category.model';
import { ProductService }        from '../../../core/services/product.service';
import { CategoryService }       from '../../../core/services/category.service';
import { AuthService }           from '../../../core/services/auth.service';
import { PRODUCT_RELINKED, ProductFormComponent, ProductFormData } from '../product-form/product-form.component';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { ProductDetailModalComponent } from '../../../shared/product-detail-modal/product-detail-modal.component';
import { productShareUrl, shareLink } from '../../../core/utils/share-url.util';

/** Minuscules sans accents, pour une recherche tolérante. */
function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    RouterLink, FormsModule,
    MatDialogModule, MatIconModule, MatButtonModule,
    MatRippleModule, MatSnackBarModule, MatTooltipModule,
    ProductDetailModalComponent,
  ],
  templateUrl: './product-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls:  ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  private productService  = inject(ProductService);
  private categoryService = inject(CategoryService);
  private authService     = inject(AuthService);
  private dialog          = inject(MatDialog);
  private snackBar        = inject(MatSnackBar);
  private route           = inject(ActivatedRoute);
  private router          = inject(Router);
  private destroyRef      = inject(DestroyRef);

  readonly coverColor = computed(() => this.authService.company()?.coverColor ?? '');
  // Signals locaux
  selectedCategoryId      = signal<string>('all');
  searchQuery             = signal<string>('');
  selectedDetailProduct   = signal<Product | null>(null);

  openProductDetail(product: Product, e: MouseEvent): void {
    e.stopPropagation();
    this.selectedDetailProduct.set(product);
  }

  closeProductDetail(): void {
    this.selectedDetailProduct.set(null);
  }

  readonly selectedDetailCategory = computed(() => {
    const p = this.selectedDetailProduct();
    return p ? this.getCategoryFor(p) : undefined;
  });

  // Signals dérivés des services
  readonly categories  = this.categoryService.categories;
  readonly allProducts = this.productService.products;
  readonly loading     = this.productService.loading;
  readonly skeletonRows = Array(8).fill(0);

  /** Filtre de disponibilité : tous, en stock ou en rupture. */
  readonly stockFilter = signal<'all' | 'in' | 'out'>('all');

  /** Produits de la catégorie choisie (avant recherche et filtre de stock). */
  private readonly categoryProducts = computed(() => {
    const catId = this.selectedCategoryId();
    const all = this.allProducts();
    return catId === 'all' ? all : all.filter(p => p.categoryId === catId);
  });

  /** Compteurs affichés dans les pastilles de disponibilité. */
  readonly stockCounts = computed(() => {
    const list = this.categoryProducts();
    const inStock = list.filter(p => p.inStock).length;
    return { all: list.length, in: inStock, out: list.length - inStock };
  });

  readonly filteredProducts = computed(() => {
    let result = this.categoryProducts();
    const q = normalize(this.searchQuery().trim());
    const stock = this.stockFilter();

    if (stock === 'in')  result = result.filter(p => p.inStock);
    if (stock === 'out') result = result.filter(p => !p.inStock);
    if (q) result = result.filter(p => normalize(p.name).includes(q) || normalize(p.description ?? '').includes(q));
    return result;
  });

  readonly hasActiveFilters = computed(() => !!this.searchQuery().trim() || this.stockFilter() !== 'all');

  resetFilters(): void {
    this.searchQuery.set('');
    this.stockFilter.set('all');
  }

  readonly selectedCategory = computed<Category | undefined>(() =>
    this.categories().find(c => c.id === this.selectedCategoryId())
  );

  ngOnInit(): void {
    // ✅ takeUntilDestroyed — plus besoin de Subject + ngOnDestroy
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const catId = params.get('categoryId');
      this.selectedCategoryId.set(catId ?? 'all');
    });
  }

  getCategoryFor(product: Product): Category | undefined {
    return this.categories().find(c => c.id === product.categoryId);
  }

  onCategoryChange(catId: string): void {
    this.selectedCategoryId.set(catId);
    catId === 'all'
      ? this.router.navigate(['/products'])
      : this.router.navigate(['/products', catId]);
  }

  onSearch(value: string): void { this.searchQuery.set(value); }
  clearSearch(): void           { this.searchQuery.set(''); }

  fmt(price: number): string { return this.productService.formatPrice(price); }

  openAddDialog(): void {
    if (!this.categories().length) {
      this.dialog.open<ConfirmDialogComponent, ConfirmDialogData>(ConfirmDialogComponent, {
        width: '380px', autoFocus: false,
        data: { title: 'Aucune catégorie', message: 'Créez d\'abord une catégorie avant d\'ajouter un produit.', confirmLabel: 'OK', icon: 'category', color: '#f57c00' },
      });
      return;
    }
    const category = this.selectedCategory();
    if (!category) {
      this.dialog.open<ConfirmDialogComponent, ConfirmDialogData>(ConfirmDialogComponent, {
        width: '380px', autoFocus: false,
        data: { title: 'Catégorie requise', message: 'Veuillez sélectionner une catégorie dans le filtre avant d\'ajouter un produit.', confirmLabel: 'OK', icon: 'category', color: '#1976d2' },
      });
      return;
    }

    this.dialog.open(ProductFormComponent, {
      width: '540px', maxWidth: '95vw',
      data: { mode: 'add', category } satisfies ProductFormData,
    }).afterClosed().subscribe(result => {
      if (result) {
        this.productService.add(result as Omit<Product,'id'|'createdAt'>).subscribe({
          next: () => this.snack('✅ Produit ajouté !'),
          error: () => this.snack('❌ Échec de l\'ajout du produit'),
        });
      }
    });
  }

  openEditDialog(product: Product, e: MouseEvent): void {
    e.stopPropagation();
    const category = this.getCategoryFor(product);
    if (!category) return;

    this.dialog.open(ProductFormComponent, {
      width: '540px', maxWidth: '95vw',
      data: { mode: 'edit', product, category } satisfies ProductFormData,
    }).afterClosed().subscribe(result => {
      if (!result) return;
      if (result === PRODUCT_RELINKED) {
        this.productService.reload();
        this.snack('✅ Produit mis à jour');
        return;
      }
      this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
        ConfirmDialogComponent,
        { data: { title: 'Modifier le produit', message: `Confirmer les modifications de "${product.name}" ?`, confirmLabel: 'Confirmer', icon: 'save', color: '#1976d2' }, width: '380px', autoFocus: false }
      ).afterClosed().subscribe(ok => {
        if (!ok) return;
        this.productService.update(product.id, result).subscribe({
          next: () => this.snack('✅ Produit modifié !'),
          error: () => this.snack('❌ Échec de la modification du produit'),
        });
      });
    });
  }
  /** Lien direct vers ce produit, avec aperçu (photo, nom, prix) sur WhatsApp et Facebook. */
  shareProduct(product: Product, e: MouseEvent): void {
    e.stopPropagation();
    const slug = this.authService.company()?.slug;
    if (!slug) return;
    shareLink(product.name, `${product.name} — ${this.fmt(product.price)}`, productShareUrl(slug, product.id));
  }

  duplicateProduct(product: Product, e: MouseEvent): void {
    e.stopPropagation();
    const category = this.getCategoryFor(product);
    if (!category) return;

    const { id, ...productWithoutId } = product;
    this.productService.add({ ...productWithoutId, name: `${product.name} (copie)` }).subscribe({
      next: () => this.snack('✅ Produit dupliqué !'),
      error: () => this.snack('❌ Échec de la duplication du produit'),
    });
  }
  deleteProduct(product: Product, e: MouseEvent): void {
    e.stopPropagation();
    const ref = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
      ConfirmDialogComponent,
      { data: { title: 'Supprimer le produit', message: `Supprimer "${product.name}" ? Cette action est irréversible.`, confirmLabel: 'Confirmer' }, width: '380px', autoFocus: false }
    );
    ref.afterClosed().subscribe(ok => {
      if (!ok) return;
      this.productService.delete(product.id).subscribe({
        next: () => this.snack('🗑️ Produit supprimé'),
        error: () => this.snack('❌ Échec de la suppression du produit'),
      });
    });
  }

  isUrl(value: string): boolean {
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

  private snack(msg: string): void {
    this.snackBar.open(msg, 'OK', { duration: 3000, horizontalPosition: 'center', verticalPosition: 'bottom' });
  }
}
