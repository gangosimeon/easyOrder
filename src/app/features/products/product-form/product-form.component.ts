import { Component, ElementRef, Inject, OnInit, ViewChild, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule }           from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { catchError, of } from 'rxjs';
import { MatFormFieldModule }     from '@angular/material/form-field';
import { MatInputModule }         from '@angular/material/input';
import { MatButtonModule }        from '@angular/material/button';
import { MatIconModule }          from '@angular/material/icon';
import { MatSelectModule }        from '@angular/material/select';
import { MatSlideToggleModule }   from '@angular/material/slide-toggle';
import { MatRippleModule }        from '@angular/material/core';
import { MatTooltipModule }       from '@angular/material/tooltip';
import { ChannelPrice, Product, ProductPrice, PRODUCT_UNITS, PRODUCT_EMOJIS } from '../../../models/product.model';
import { Category }               from '../../../models/category.model';
import { UploadService }          from '../../../core/services/upload.service';
import { GeststockSyncService, MatchedProduct } from '../../../core/services/geststock-sync.service';
import { GeststockLinkService }   from '../../../core/services/geststock-link.service';
import { GeststockMatchProductData, GeststockMatchProductDialogComponent } from '../../integrations/geststock/geststock-match-product-dialog.component';

/** Au-delà, une disponibilité GestStock est affichée « à confirmer » (plan, lot 4 : seuil de 15 min). */
export const AVAILABILITY_STALE_MS = 15 * 60_000;

/**
 * Valeur de fermeture quand le produit a été associé à GestStock ou détaché (lot 3, J11) : déjà enregistré par le
 * serveur, la liste est à recharger et le formulaire ne doit pas être enregistré par-dessus.
 */
export const PRODUCT_RELINKED = 'geststock-relinked' as const;

export interface ProductFormData {
  product?: Product;
  category: Category;
  mode: 'add' | 'edit';
}

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatRippleModule,
    MatTooltipModule,
  ],
  templateUrl: './product-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls:  ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  form!: FormGroup;

  readonly productUnits  = PRODUCT_UNITS;
  readonly productEmojis = PRODUCT_EMOJIS;

  @ViewChild('fileInputRef') fileInputRef!: ElementRef<HTMLInputElement>;

  private uploadService = inject(UploadService);
  private syncService   = inject(GeststockSyncService);
  private linkService   = inject(GeststockLinkService);
  private dialog        = inject(MatDialog);

  /** Rapprochement proposé : produit indépendant existant, boutique liée à GestStock (liaison active). */
  readonly canMatch = signal(false);
  /** Produit associé par le commerçant (rapprochement), détachable ; une fiche importée ne l'est pas. */
  readonly isMatched = computed(() => !!this.data.product?.external?.matchedAt);
  readonly detachConfirm = signal(false);
  readonly matchBusy = signal(false);
  readonly matchError = signal<string | null>(null);

  /** Le produit est synchronise par GestStock. */
  readonly isGeststock = computed(() => this.data.product?.external?.source === 'geststock');

  /** Un prix de reference GestStock different du prix actuel est disponible. */
  readonly hasPriceSuggestion = computed(() => {
    const p = this.data.product;
    // Prix validé dans GestStock : le prix de référence se propose (panneau des prix), il ne s'applique pas.
    if (!p || !this.isGeststock() || p.channelPrice) return false;
    return p.externalPrice !== undefined && p.externalPrice !== p.price;
  });

  readonly acceptingPrice = signal(false);
  readonly acceptPriceError = signal<string | null>(null);

  /** Disponibilité fournie par GestStock (lot 4) : date du dernier calcul, ou `null` si le stock est géré ici. */
  readonly availabilityAt = computed<Date | null>(() => {
    const p = this.data.product;
    if (!p || !this.isGeststock() || !p.availabilityAt) return null;
    const date = new Date(p.availabilityAt);
    return Number.isNaN(date.getTime()) ? null : date;
  });

  /** Disponibilité reçue il y a plus de {@link AVAILABILITY_STALE_MS} : « à confirmer » (plan lot 4, seuil 15 min). */
  readonly availabilityStale = computed(() => {
    const at = this.availabilityAt();
    return at !== null && Date.now() - at.getTime() > AVAILABILITY_STALE_MS;
  });

  /**
   * Prix de la liaison GestStock (lot 3, G22 ; D2), mis à jour par les propositions et retraits faits ici. Présent :
   * le prix vendable est celui validé dans GestStock (prix et promotion non modifiables dans ce formulaire).
   */
  readonly channelPrice = signal<ChannelPrice | null>(this.data.product?.channelPrice ?? null);
  readonly priceFromGeststock = computed(() => this.isGeststock() && this.channelPrice() !== null);
  readonly displayedPrice = signal<number | null>(this.data.product?.price ?? null);

  /** Prix à proposer, prérempli avec le prix de référence GestStock. */
  readonly proposedPrice = new FormControl<number | null>(this.data.product?.channelPrice?.referencePrice ?? null, [
    Validators.required, Validators.min(0.01),
  ]);
  readonly priceBusy = signal(false);
  readonly priceError = signal<string | null>(null);
  /** Clé d'idempotence de la proposition en cours : réutilisée tant que le prix proposé ne change pas (nouvel essai). */
  private proposal: { price: number; key: string } | null = null;

  imageMode      = signal<'emoji' | 'url' | 'upload'>('upload');
  selectedEmoji  = signal<string>('🛍️');
  imageUrl       = signal<string>('');
  uploadedImage  = signal<string>('');
  uploading      = signal<boolean>(false);
  uploadError    = signal<string>('');
  hasPromo       = signal<boolean>(!!this.data.product?.promotion && !this.data.product?.channelPrice);

  readonly promoPresets: number[] = [5, 10, 20, 30, 50];
  /** Bouton de réduction actuellement mis en avant ('other' = pourcentage saisi manuellement). */
  promoPreset = signal<number | 'other' | null>(null);

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ProductFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ProductFormData,
  ) {}

  ngOnInit(): void {
    if (this.data.mode === 'edit' && this.data.product && !this.isGeststock()) {
      this.linkService.getLink().pipe(catchError(() => of(null)))
        .subscribe((state) => this.canMatch.set(state?.link?.status === 'ACTIVE'));
    }

    const existingImage = this.data.product?.image ?? '';
    if (existingImage.startsWith('data:image/')) {
      this.imageMode.set('upload');
      this.uploadedImage.set(existingImage);
    } else if (existingImage.startsWith('http')) {
      this.imageMode.set('url');
      this.imageUrl.set(existingImage);
    } else if (existingImage) {
      this.selectedEmoji.set(existingImage);
    }

    // Si le toggle promo est éteint, le champ promotion doit démarrer vide :
    // sinon une valeur résiduelle (ex: 0) invaliderait silencieusement tout
    // le formulaire alors que ce bloc n'est même pas affiché à l'écran.
    const promotionValue = this.hasPromo() ? (this.data.product?.promotion ?? null) : null;

    // En base, quand une promo est active, `price` est déjà le prix remisé et
    // `originalPrice` le prix normal — c'est bien ce dernier qu'il faut
    // proposer dans le champ "Prix (FCFA)", sans quoi rouvrir un produit en
    // promo réappliquerait la réduction sur un prix déjà réduit à chaque édition.
    const normalPrice = this.hasPromo()
      ? (this.data.product?.originalPrice ?? this.data.product?.price ?? null)
      : (this.data.product?.price ?? null);
    const finalPriceValue = this.hasPromo() && this.data.product ? this.data.product.price : null;

    this.form = this.fb.group({
      name:        [this.data.product?.name        ?? ''],
      price:       [normalPrice, [Validators.required, Validators.min(0)]],
      promotion:   [promotionValue, [Validators.min(0), Validators.max(99)]],
      finalPrice:  [finalPriceValue, [Validators.min(0)]],
      unit:        [this.data.product?.unit        ?? ''],
      stock:       [this.data.product?.stock       ?? null, [Validators.min(0)]],
      inStock:     [this.data.product?.inStock      ?? true],
      description: [this.data.product?.description ?? ''],
    });

    if (this.hasPromo() && promotionValue != null) {
      this.promoPreset.set(this.promoPresets.includes(promotionValue) ? promotionValue : 'other');
    }

    // Champs en lecture seule si le produit est synchronise par GestStock.
    if (this.isGeststock()) {
      this.form.get('name')?.disable();
      this.form.get('unit')?.disable();
    }
    // Stock fourni par GestStock (lot 4) : désactivés, donc absents de form.value (non envoyés).
    if (this.availabilityAt()) {
      this.form.get('stock')?.disable();
      this.form.get('inStock')?.disable();
    }
    // Prix validé dans GestStock (lot 3, D2) : le prix se change par une proposition ; champs non envoyés.
    if (this.priceFromGeststock()) {
      this.form.get('price')?.disable();
      this.form.get('promotion')?.disable();
      this.form.get('finalPrice')?.disable();
    }

    // Le prix normal change → le prix final est recalculé à partir de la
    // réduction actuellement sélectionnée (elle reste la référence).
    this.form.get('price')?.valueChanges.subscribe(() => {
      if (this.hasPromo()) this.syncFinalPriceFromPercent();
    });
  }

  setImageMode(mode: 'emoji' | 'url' | 'upload'): void { this.imageMode.set(mode); }

  triggerUpload(): void { this.fileInputRef.nativeElement.click(); }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    (event.target as HTMLInputElement).value = '';

    this.uploading.set(true);
    this.uploadError.set('');

    this.uploadService.upload(file).subscribe({
      next: url => {
        this.uploadedImage.set(url);
        this.uploading.set(false);
      },
      error: () => {
        this.uploadError.set('Échec de l\'upload, réessayez.');
        this.uploading.set(false);
      },
    });
  }
  selectEmoji(e: string): void              { this.selectedEmoji.set(e); }
  setImageUrl(event: Event): void {
    this.imageUrl.set((event.target as HTMLInputElement).value);
  }
  imgError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  togglePromo(checked: boolean): void {
    this.hasPromo.set(checked);
    if (!checked) {
      this.form.get('promotion')?.setValue(null);
      this.form.get('finalPrice')?.setValue(null);
      this.promoPreset.set(null);
    }
  }

  discountedPrice(): number {
    const price = +(this.form.get('price')?.value ?? 0);
    const promo = +(this.form.get('promotion')?.value ?? 0);
    return Math.round(price * (1 - promo / 100));
  }

  /** Prix normal actuellement saisi, 0 si vide/invalide (aucun calcul possible). */
  private normalPrice(): number {
    const n = Number(this.form.get('price')?.value);
    return !isNaN(n) && n > 0 ? n : 0;
  }

  /** Sélection d'un pourcentage prédéfini (5/10/20/30/50 %). */
  selectPromoPreset(percent: number): void {
    this.promoPreset.set(percent);
    this.form.get('promotion')?.setValue(percent, { emitEvent: false });
    this.syncFinalPriceFromPercent();
  }

  /** Passage en mode « Autre » : pourcentage saisi manuellement. */
  selectPromoOther(): void {
    this.promoPreset.set('other');
  }

  /** Saisie manuelle du pourcentage (mode « Autre ») → recalcule le prix final. */
  onPromotionInput(): void {
    this.promoPreset.set('other');
    this.syncFinalPriceFromPercent();
  }

  /** Saisie manuelle du prix final → recalcule le pourcentage correspondant. */
  onFinalPriceInput(): void {
    const normal = this.normalPrice();
    const finalRaw = this.form.get('finalPrice')?.value;
    const final = Number(finalRaw);
    if (!normal || finalRaw === null || finalRaw === '' || isNaN(final)) return;

    const percent = Math.round(((normal - final) / normal) * 100);
    this.form.get('promotion')?.setValue(percent, { emitEvent: false });
    this.promoPreset.set(this.promoPresets.includes(percent) ? percent : 'other');
    // Réaligne l'affichage sur le montant réellement enregistré (le backend
    // ne stocke qu'un pourcentage entier, un léger arrondi est possible).
    this.syncFinalPriceFromPercent();
  }

  /** Recalcule le prix final à partir du prix normal + pourcentage sélectionné. */
  private syncFinalPriceFromPercent(): void {
    if (!this.normalPrice()) return;
    this.form.get('finalPrice')?.setValue(this.discountedPrice(), { emitEvent: false });
  }

  /** Le prix final doit être positif et strictement inférieur au prix normal. */
  isFinalPriceInvalid(): boolean {
    if (!this.hasPromo()) return false;
    const price = this.normalPrice();
    const finalRaw = this.form.get('finalPrice')?.value;
    if (!price || finalRaw === null || finalRaw === '') return false;
    const final = Number(finalRaw);
    return isNaN(final) || final <= 0 || final >= price;
  }

  fmt(price: number): string {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  }

  onSubmit(): void {
    if (this.form.valid && !this.isFinalPriceInvalid()) {
      const v = this.form.value;
      const image = this.imageMode() === 'url'
        ? this.imageUrl().trim()
        : this.imageMode() === 'upload'
          ? this.uploadedImage()
          : this.selectedEmoji();
      const prices: Partial<Product> = this.priceFromGeststock() ? {} : {
        price:         this.hasPromo() ? this.discountedPrice() : +v.price,
        originalPrice: this.hasPromo() ? +v.price : undefined,
        promotion:     this.hasPromo() ? +v.promotion : undefined,
      };
      const result: Partial<Product> = {
        name:          v.name,
        ...prices,
        image,
        unit:          v.unit,
        stock:         v.stock ? +v.stock : undefined,
        inStock:       v.inStock,
        description:   v.description,
        categoryId:    this.data.category.id,
      };
      this.dialogRef.close(result);
    }
  }

  onCancel(): void { this.dialogRef.close(null); }

  /** Ouvre la recherche GestStock ; une association faite ferme la fiche (produit déjà enregistré). */
  openMatch(): void {
    const product = this.data.product;
    if (!product) return;
    this.dialog.open<GeststockMatchProductDialogComponent, GeststockMatchProductData, MatchedProduct>(
      GeststockMatchProductDialogComponent,
      { width: '560px', maxWidth: '95vw', data: { product, categoryName: this.data.category.name } },
    ).afterClosed().subscribe((result) => {
      if (result) this.dialogRef.close(PRODUCT_RELINKED);
    });
  }

  /** Détache le produit de GestStock (il redevient indépendant, avec ses valeurs actuelles). */
  detach(): void {
    const product = this.data.product;
    if (!product || this.matchBusy()) return;
    this.matchBusy.set(true);
    this.matchError.set(null);
    this.syncService.detachProduct(product.id).subscribe({
      next: () => this.dialogRef.close(PRODUCT_RELINKED),
      error: (err: unknown) => {
        this.matchBusy.set(false);
        const message = (err as { error?: { message?: unknown } })?.error?.message;
        this.matchError.set(typeof message === 'string' && message ? message : 'Le détachement a échoué. Réessayez.');
      },
    });
  }

  /** Propose le prix saisi à GestStock (vendable une fois validé dans GestStock). */
  proposePrice(): void {
    const id = this.data.product?.id;
    const price = Number(this.proposedPrice.value);
    if (!id || this.priceBusy() || this.proposedPrice.invalid || !(price > 0)) return;
    if (!this.proposal || this.proposal.price !== price) {
      this.proposal = { price, key: `jcmb-ui-${crypto.randomUUID()}` };
    }
    this.priceBusy.set(true);
    this.priceError.set(null);
    this.syncService.proposePrice(id, price, this.proposal.key).subscribe({
      next: (result) => {
        this.proposal = null;
        this.applyPriceResult(result);
      },
      error: (err) => this.priceFailed(err, 'La proposition n’a pas pu être envoyée. Réessayez.'),
    });
  }

  /** Retire la proposition de prix en attente. */
  withdrawPrice(): void {
    const id = this.data.product?.id;
    if (!id || this.priceBusy()) return;
    this.priceBusy.set(true);
    this.priceError.set(null);
    this.syncService.withdrawPriceProposal(id).subscribe({
      next: (result) => this.applyPriceResult(result),
      error: (err) => this.priceFailed(err, 'Le retrait n’a pas pu être effectué. Réessayez.'),
    });
  }

  private applyPriceResult(result: ProductPrice): void {
    this.priceBusy.set(false);
    this.channelPrice.set(result.channelPrice);
    this.displayedPrice.set(result.price);
    this.form.get('price')?.setValue(result.price, { emitEvent: false });
    if (this.data.product) {
      this.data.product = { ...this.data.product, price: result.price, channelPrice: result.channelPrice };
    }
  }

  private priceFailed(err: unknown, fallback: string): void {
    this.priceBusy.set(false);
    const message = (err as { error?: { message?: unknown } })?.error?.message;
    this.priceError.set(typeof message === 'string' && message ? message : fallback);
  }

  acceptExternalPrice(): void {
    const id = this.data.product?.id;
    if (!id || this.acceptingPrice()) return;
    this.acceptingPrice.set(true);
    this.acceptPriceError.set(null);
    this.syncService.acceptExternalPrice(id).subscribe({
      next: (updated) => {
        this.acceptingPrice.set(false);
        // Applique le nouveau prix dans le formulaire.
        this.form.get('price')?.setValue(updated.price);
        // Met a jour la reference locale pour que le bandeau disparaisse.
        if (this.data.product) {
          this.data.product = { ...this.data.product, price: updated.price };
        }
      },
      error: () => {
        this.acceptingPrice.set(false);
        this.acceptPriceError.set('Echec de l\'application du prix. Reessayez.');
      },
    });
  }
}
