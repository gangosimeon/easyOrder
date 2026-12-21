import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { Router }              from '@angular/router';
import { MatDialog }           from '@angular/material/dialog';
import { MatIconModule }       from '@angular/material/icon';
import { MatButtonModule }     from '@angular/material/button';
import { MatRippleModule }     from '@angular/material/core';
import { MatSnackBar }         from '@angular/material/snack-bar';
import { MatTooltipModule }    from '@angular/material/tooltip';
import { MatDialogModule }     from '@angular/material/dialog';
import { MatSnackBarModule }   from '@angular/material/snack-bar';

import { Category }            from '../../../models/category.model';
import { CategoryService }     from '../../../core/services/category.service';
import { ProductService }      from '../../../core/services/product.service';
import { AuthService }         from '../../../core/services/auth.service';
import { CategoryFormComponent, CategoryFormData } from '../category-form/category-form.component';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
    MatDialogModule, MatIconModule, MatButtonModule,
    MatRippleModule, MatSnackBarModule, MatTooltipModule,
  ],
  templateUrl: './category-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls:  ['./category-list.component.scss'],
})
export class CategoryListComponent {
  // ✅ Angular 20 — inject() function (pas de constructeur)
  private categoryService = inject(CategoryService);
  private productService  = inject(ProductService);
  private authService     = inject(AuthService);
  private dialog          = inject(MatDialog);
  private snackBar        = inject(MatSnackBar);
  private router          = inject(Router);

  readonly coverColor = computed(() => this.authService.company()?.coverColor ?? '');

  // Signals consommés directement dans le template
  readonly categories   = this.categoryService.categories;
  readonly loading      = this.categoryService.loading;
  readonly count        = this.categoryService.count;
  readonly skeletonRows = Array(6).fill(0);

  // Signal calculé : stats par catégorie pour la barre
  readonly statsBar = computed(() =>
    this.categories().slice(0, 4).map(c => ({
      ...c,
      productCount: this.productService.countForCategory(c.id),
    }))
  );

  /** Nombre total de produits, toutes catégories confondues. */
  readonly totalProducts = computed(() =>
    this.categories().reduce((n, c) => n + this.productService.countForCategory(c.id), 0)
  );

  /** Catégories sans aucun produit (à compléter). */
  readonly emptyCount = computed(() =>
    this.categories().filter(c => this.productService.countForCategory(c.id) === 0).length
  );

  countFor(categoryId: string): number {
    return this.productService.countForCategory(categoryId);
  }

  openAddDialog(): void {
    this.dialog.open(CategoryFormComponent, {
      width: '520px', maxWidth: '95vw',
      data: { mode: 'add' } satisfies CategoryFormData,
    }).afterClosed().subscribe(result => {
      if (!result) return;
      this.categoryService.add(result).subscribe({
        next: () => this.snack('✅ Catégorie créée !'),
        error: err => this.snack(this.errorMessage(err, 'Échec de la création de la catégorie')),
      });
    });
  }

  openEditDialog(cat: Category, e: MouseEvent): void {
    e.stopPropagation();
    this.dialog.open(CategoryFormComponent, {
      width: '520px', maxWidth: '95vw',
      data: { mode: 'edit', category: cat } satisfies CategoryFormData,
    }).afterClosed().subscribe(result => {
      if (!result) return;
      this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
        ConfirmDialogComponent,
        { data: { title: 'Modifier la catégorie', message: `Confirmer les modifications de "${cat.name}" ?`, confirmLabel: 'Confirmer', icon: 'save', color: result.color ?? cat.color }, width: '380px', autoFocus: false }
      ).afterClosed().subscribe(ok => {
        if (!ok) return;
        this.categoryService.update(cat.id, result).subscribe({
          next: () => this.snack('✅ Catégorie modifiée !'),
          error: err => this.snack(this.errorMessage(err, 'Échec de la modification de la catégorie')),
        });
      });
    });
  }

  deleteCategory(cat: Category, e: MouseEvent): void {
    e.stopPropagation();
    const n = this.countFor(cat.id);
    const message = n > 0
      ? `Supprimer "${cat.name}" et ses ${n} produit(s) associés ? Cette action est irréversible.`
      : `Supprimer "${cat.name}" ? Cette action est irréversible.`;
    const ref = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
      ConfirmDialogComponent,
      { data: { title: 'Supprimer la catégorie', message, color: cat.color, confirmLabel: 'Confirmer' }, width: '380px', autoFocus: false }
    );
    ref.afterClosed().subscribe(ok => {
      if (!ok) return;
      this.categoryService.delete(cat.id).subscribe({
        next: () => {
          this.productService.deleteByCategory(cat.id);
          this.snack('🗑️ Catégorie supprimée');
        },
        error: err => this.snack(this.errorMessage(err, 'Échec de la suppression de la catégorie')),
      });
    });
  }

  private errorMessage(err: unknown, fallback: string): string {
    const message = (err as { error?: { message?: string } })?.error?.message;
    return message ? `❌ ${message}` : `❌ ${fallback}`;
  }

  goToProducts(categoryId: string): void {
    this.router.navigate(['/products', categoryId]);
  }

  private snack(msg: string): void {
    this.snackBar.open(msg, 'OK', {
      duration: 3000, horizontalPosition: 'center', verticalPosition: 'bottom',
    });
  }
}
