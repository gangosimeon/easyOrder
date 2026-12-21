import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { GeststockSyncService, MatchCandidate, MatchedProduct } from '../../../core/services/geststock-sync.service';
import { Product } from '../../../models/product.model';

export interface GeststockMatchProductData {
  product: Product;
  /** Catégorie actuelle du produit, pour la comparaison. */
  categoryName: string;
}

/**
 * Rapprochement d'un produit de la boutique avec un produit GestStock (lot 3, J11 ; plan § 5.3) : recherche chez
 * GestStock, comparaison des champs qui seront remplacés, puis confirmation. Ferme avec le produit associé.
 */
@Component({
  selector: 'app-geststock-match-product-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title>Associer à un produit GestStock</h2>
    <mat-dialog-content>
      <p class="muted">Cherchez le produit correspondant dans GestStock (nom ou référence).</p>
      <div class="search">
        <input class="search-input" [formControl]="query" (keydown.enter)="search()" maxlength="100" placeholder="Nom ou référence" aria-label="Recherche GestStock" />
        <button mat-stroked-button type="button" data-test="search" (click)="search()" [disabled]="!canSearch() || searching()">
          <mat-icon>search</mat-icon> {{ searching() ? 'Recherche…' : 'Rechercher' }}
        </button>
      </div>

      @if (results(); as items) {
        @if (items.length === 0) {
          <p class="muted">Aucun produit GestStock ne correspond à cette recherche.</p>
        }
        <div class="candidates">
          @for (item of items; track item.id) {
            <button type="button" class="candidate" data-test="candidate"
              [class.selected]="selected()?.id === item.id"
              [disabled]="!!item.matchedProduct || !item.categoryName"
              (click)="select(item)">
              <span class="c-name">{{ item.name }}</span>
              <span class="c-meta">{{ item.sku }} · {{ fmt(item.referencePrice) }}</span>
              @if (item.matchedProduct) {
                <span class="c-why">Déjà associé à « {{ item.matchedProduct.name }} »</span>
              } @else if (!item.categoryName) {
                <span class="c-why">Catégorie pas encore synchronisée : attendez la synchronisation ou rapprochez la catégorie</span>
              }
            </button>
          }
        </div>
      }

      @if (selected(); as c) {
        <div class="diff" data-test="match-diff">
          <h3>Ce qui va changer</h3>
          <table>
            <thead><tr><th></th><th>Actuel</th><th>GestStock</th></tr></thead>
            <tbody>
              <tr><th>Nom</th><td>{{ data.product.name }}</td><td>{{ c.name }}</td></tr>
              <tr><th>Description</th><td>{{ data.product.description || '—' }}</td><td>{{ c.description || '—' }}</td></tr>
              <tr><th>Unité</th><td>{{ data.product.unit || '—' }}</td><td>{{ c.unit }}</td></tr>
              <tr><th>Catégorie</th><td>{{ data.categoryName }}</td><td>{{ c.categoryName }}</td></tr>
              <tr><th>Prix</th><td>{{ fmt(data.product.price) }}</td><td>{{ fmt(c.referencePrice) }} (référence)</td></tr>
            </tbody>
          </table>
          <p class="note">
            Le prix vendu sera celui validé dans GestStock : tant qu'aucun prix n'est validé, ce produit ne peut pas être
            commandé. Le stock viendra de GestStock. Votre photo est conservée ; la fiche importée de GestStock, si elle
            existe, est masquée (pas supprimée).
          </p>
        </div>
      }

      @if (error()) {
        <p class="err" role="alert" data-test="match-error">{{ error() }}</p>
      }
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-stroked-button type="button" (click)="close()">Annuler</button>
      <button mat-flat-button color="primary" type="button" data-test="confirm-match"
        [disabled]="!selected() || matching()" (click)="confirm()">
        <mat-icon>link</mat-icon> {{ matching() ? 'Association…' : 'Associer' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .muted { color: #6b7280; font-size: 0.9rem; }
    .search { display: flex; gap: 8px; margin: 8px 0 12px; }
    .search-input {
      flex: 1; min-height: 44px; padding: 0 12px; font: inherit; font-size: 0.95rem;
      background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--input-radius);
      transition: var(--input-transition);
    }
    .search-input:hover { border-color: var(--input-border-hover); }
    .search-input:focus { outline: none; border-color: var(--input-border-focus); box-shadow: var(--input-focus-ring); }
    .search-input::placeholder { color: var(--input-placeholder); }
    .candidates { display: flex; flex-direction: column; gap: 6px; max-height: 240px; overflow: auto; }
    .candidate {
      display: flex; flex-direction: column; align-items: flex-start; gap: 2px; text-align: left;
      background: #f5f5f5; border: 2px solid transparent; border-radius: 8px; padding: 8px 10px; cursor: pointer;
    }
    .candidate:disabled { cursor: not-allowed; opacity: 0.6; }
    .candidate.selected { border-color: #1a73e8; background: #e8f0fe; }
    .c-name { font-weight: 600; }
    .c-meta { font-size: 0.85rem; color: #4b5563; }
    .c-why { font-size: 0.8rem; color: #b45309; }
    .diff { margin-top: 14px; }
    .diff h3 { font-size: 0.95rem; margin: 0 0 6px; }
    .diff table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
    .diff th, .diff td { text-align: left; padding: 4px 6px; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
    .diff tbody th { color: #6b7280; font-weight: 500; white-space: nowrap; }
    .note { font-size: 0.82rem; color: #92400e; background: #fffbeb; border-radius: 6px; padding: 8px 10px; margin: 10px 0 0; }
    .err { color: #b71c1c; background: #fdecea; border-radius: 6px; padding: 8px 12px; }
  `],
})
export class GeststockMatchProductDialogComponent {
  private readonly sync = inject(GeststockSyncService);
  private readonly dialogRef = inject(MatDialogRef<GeststockMatchProductDialogComponent, MatchedProduct>);
  readonly data = inject<GeststockMatchProductData>(MAT_DIALOG_DATA);

  readonly query = new FormControl(this.data.product.name.slice(0, 100), { nonNullable: true });
  private readonly queryValue = toSignal(this.query.valueChanges, { initialValue: this.query.value });
  readonly results = signal<MatchCandidate[] | null>(null);
  readonly selected = signal<MatchCandidate | null>(null);
  readonly searching = signal(false);
  readonly matching = signal(false);
  readonly error = signal<string | null>(null);
  /** Terme de la dernière recherche réussie : renvoyé à la confirmation pour relire le produit chez GestStock. */
  private lastQuery = '';

  canSearch(): boolean {
    const length = Array.from(this.queryValue().trim()).length;
    return length >= 2 && length <= 100;
  }

  search(): void {
    if (!this.canSearch() || this.searching()) return;
    const q = this.query.value.trim();
    this.searching.set(true);
    this.error.set(null);
    this.selected.set(null);
    this.sync.searchProductsToMatch(q).subscribe({
      next: ({ items }) => {
        this.searching.set(false);
        this.lastQuery = q;
        this.results.set(items);
      },
      error: (err: unknown) => {
        this.searching.set(false);
        this.showError(err, 'La recherche a échoué. Réessayez.');
      },
    });
  }

  select(item: MatchCandidate): void {
    if (item.matchedProduct || !item.categoryName) return;
    this.selected.set(item);
  }

  confirm(): void {
    const candidate = this.selected();
    if (!candidate || this.matching()) return;
    this.matching.set(true);
    this.error.set(null);
    this.sync.matchProduct(this.data.product.id, candidate.id, this.lastQuery).subscribe({
      next: (result) => this.dialogRef.close(result),
      error: (err: unknown) => {
        this.matching.set(false);
        this.showError(err, 'L’association a échoué. Réessayez.');
      },
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  fmt(price: number): string {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  }

  private showError(err: unknown, fallback: string): void {
    const message = (err as { error?: { message?: unknown } })?.error?.message;
    this.error.set(typeof message === 'string' && message ? message : fallback);
  }
}
