import { Component, inject, signal, computed, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog }          from '@angular/material/dialog';
import { MatIconModule }      from '@angular/material/icon';
import { MatButtonModule }    from '@angular/material/button';
import { MatRippleModule }    from '@angular/material/core';
import { MatSnackBar }        from '@angular/material/snack-bar';
import { MatTooltipModule }   from '@angular/material/tooltip';
import { MatDialogModule }    from '@angular/material/dialog';
import { MatSnackBarModule }  from '@angular/material/snack-bar';

import { Annonce, AnnonceType, ANNONCE_TYPE_CONFIG } from '../../../models/annonce.model';
import { AnnonceService }     from '../../../core/services/annonce.service';
import { AuthService }        from '../../../core/services/auth.service';
import { AnnonceFormComponent, AnnonceFormData } from '../annonce-form/annonce-form.component';
import { SeoService } from '../../../core/services/seo.service';
import { ConfirmDialogComponent, ConfirmDialogData } from '../../../shared/confirm-dialog/confirm-dialog.component';

type FilterTab = 'toutes' | 'actives' | 'epinglees' | AnnonceType;

@Component({
  selector: 'app-annonce-list',
  standalone: true,
  imports: [
    MatDialogModule, MatIconModule, MatButtonModule,
    MatRippleModule, MatSnackBarModule, MatTooltipModule,
  ],
  templateUrl: './annonce-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls:  ['./annonce-list.component.scss'],
})
export class AnnonceListComponent implements OnInit, OnDestroy {
  private annonceService = inject(AnnonceService);
  private authService    = inject(AuthService);
  private dialog         = inject(MatDialog);
  private snackBar       = inject(MatSnackBar);
  private seo            = inject(SeoService);

  ngOnInit(): void {
    // Page privée (tableau de bord commerçant) — jamais indexée, jamais suivie.
    this.seo.setRobots('noindex,nofollow');
  }

  ngOnDestroy(): void {
    this.seo.setRobots('index,follow');
  }

  readonly coverColor = computed(() => this.authService.company()?.coverColor ?? '');

  readonly typeConfig = ANNONCE_TYPE_CONFIG;

  // ✅ Signals Angular 20
  readonly annonces      = this.annonceService.annonces;
  readonly countActives  = this.annonceService.countActives;
  readonly epinglees     = this.annonceService.epinglees;
  readonly loading       = this.annonceService.loading;
  readonly skeletonRows  = Array(4).fill(0);

  activeFilter = signal<FilterTab>('toutes');

  readonly filteredAnnonces = computed(() => {
    const f = this.activeFilter();
    const all = this.annonces();
    switch (f) {
      case 'toutes':    return all;
      case 'actives':   return all.filter(a => a.active && !this.annonceService.isExpired(a));
      case 'epinglees': return all.filter(a => a.epinglee);
      default:          return all.filter(a => a.type === f);
    }
  });

  readonly tabs = [
    { key: 'toutes'    as FilterTab, label: 'Toutes',    icon: 'list'       },
    { key: 'actives'   as FilterTab, label: 'Actives',   icon: 'visibility' },
    { key: 'epinglees' as FilterTab, label: 'Épinglées', icon: 'push_pin'   },
    { key: 'promo'     as FilterTab, label: 'Promo',     icon: 'local_offer'},
    { key: 'info'      as FilterTab, label: 'Info',      icon: 'info'       },
    { key: 'alerte'    as FilterTab, label: 'Alerte',    icon: 'warning'    },
    { key: 'evenement' as FilterTab, label: 'Événements',icon: 'event'      },
  ];

  /** Nombre d'annonces par onglet. */
  readonly tabCounts = computed<Record<string, number>>(() => {
    const all = this.annonces();
    const counts: Record<string, number> = {
      toutes: all.length,
      actives: all.filter(a => a.active && !this.annonceService.isExpired(a)).length,
      epinglees: all.filter(a => a.epinglee).length,
    };
    for (const a of all) counts[a.type] = (counts[a.type] ?? 0) + 1;
    return counts;
  });

  setFilter(f: FilterTab): void { this.activeFilter.set(f); }

  isExpired(a: Annonce): boolean { return this.annonceService.isExpired(a); }
  formatDate(d: Date): string    { return this.annonceService.formatDate(d); }

  openAddDialog(): void {
    this.dialog.open(AnnonceFormComponent, {
      width: '560px', maxWidth: '95vw',
      data: { mode: 'add' } satisfies AnnonceFormData,
    }).afterClosed().subscribe(result => {
      if (result) {
        this.annonceService.add(result).subscribe({
          next: () => this.snack('📢 Annonce publiée !'),
          error: () => this.snack('❌ Échec de la publication'),
        });
      }
    });
  }

  openEditDialog(annonce: Annonce, e: MouseEvent): void {
    e.stopPropagation();
    this.dialog.open(AnnonceFormComponent, {
      width: '560px', maxWidth: '95vw',
      data: { mode: 'edit', annonce } satisfies AnnonceFormData,
    }).afterClosed().subscribe(result => {
      if (result) {
        this.annonceService.update(annonce.id, result).subscribe({
          next: () => this.snack('✅ Annonce modifiée !'),
          error: () => this.snack('❌ Échec de la modification'),
        });
      }
    });
  }

  toggleActive(annonce: Annonce, e: MouseEvent): void {
    e.stopPropagation();
    this.annonceService.toggleActive(annonce.id).subscribe({
      next: () => this.snack(annonce.active ? '🔕 Annonce désactivée' : '✅ Annonce activée'),
      error: () => this.snack('❌ Échec de la mise à jour'),
    });
  }

  toggleEpinglee(annonce: Annonce, e: MouseEvent): void {
    e.stopPropagation();
    this.annonceService.toggleEpinglee(annonce.id).subscribe({
      next: () => this.snack(annonce.epinglee ? '📌 Désépinglée' : '📌 Épinglée !'),
      error: () => this.snack('❌ Échec de la mise à jour'),
    });
  }

  deleteAnnonce(annonce: Annonce, e: MouseEvent): void {
    e.stopPropagation();
    this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
      data: { title: "Supprimer l'annonce", message: `Supprimer "${annonce.titre}" ? Cette action est irréversible.`, confirmLabel: 'Supprimer', icon: 'delete', color: '#dc2626' },
      width: '380px', autoFocus: false,
    }).afterClosed().subscribe(ok => {
      if (!ok) return;
      this.annonceService.delete(annonce.id).subscribe({
        next: () => this.snack('🗑️ Annonce supprimée'),
        error: () => this.snack('❌ Échec de la suppression'),
      });
    });
  }

  private snack(msg: string): void {
    this.snackBar.open(msg, 'OK', { duration: 3000, horizontalPosition: 'center', verticalPosition: 'bottom' });
  }
}
