import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { environment } from '../../../../environments/environment';
import { Product } from '../../../models/product.model';
import { Category } from '../../../models/category.model';
import { UploadService } from '../../../core/services/upload.service';
import { PRODUCT_RELINKED, ProductFormComponent, ProductFormData } from './product-form.component';
import { GeststockMatchProductDialogComponent } from '../../integrations/geststock/geststock-match-product-dialog.component';

const PRODUCTS_API = `${environment.apiUrl}/products`;
const LINK_API = `${environment.apiUrl}/integrations/geststock/link`;
const ACTIVE_LINK = {
  link: { status: 'ACTIVE', companyCode: 'C', companyName: 'Optique', suspensionReason: null, revocationReason: null,
    linkedAt: '2026-12-01T00:00:00Z', lastStateSyncAt: null, revokedAt: null },
  refreshed: false, stale: false,
};

function category(): Category {
  return { id: 'cat1', name: 'Boissons', icon: 'local_drink', color: '#1E88E5', createdAt: new Date() };
}

function geststockProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'p1',
    categoryId: 'cat1',
    name: 'Eau minerale',
    price: 500,
    image: '',
    createdAt: new Date(),
    inStock: true,
    external: { source: 'geststock', id: 'gs-p1', version: 1 },
    ...overrides,
  };
}

/** Formulaire produit avec produit GestStock (lot 3, JA2). */
describe('ProductFormComponent — GestStock', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<ProductFormComponent>;
  let closed: unknown[];
  let dialogResult: unknown;
  let opened: { component: unknown; data: unknown }[];

  /** `link` : état de la liaison renvoyé à la fiche d'un produit indépendant (aucune liaison par défaut). */
  function create(data: ProductFormData, link: object = { link: null, refreshed: false, stale: false }): void {
    closed = [];
    opened = [];
    dialogResult = undefined;
    TestBed.overrideProvider(MatDialog, { useValue: {
      open: (component: unknown, config: { data: unknown }) => {
        opened.push({ component, data: config.data });
        return { afterClosed: () => of(dialogResult) };
      },
    } });
    TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        provideNoopAnimations(),
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: MatDialogRef, useValue: { close: (v: unknown) => closed.push(v) } },
        { provide: UploadService, useValue: { upload: () => { throw new Error('no upload'); } } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductFormComponent);
    fixture.detectChanges();
    for (const req of http.match(LINK_API)) req.flush(link);
    fixture.detectChanges();
  }

  async function settle(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function el(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  function text(): string {
    return el().textContent ?? '';
  }

  afterEach(() => {
    http.verify();
  });

  it('affiche le badge « Synchronise par GestStock » pour un produit GestStock', () => {
    create({ mode: 'edit', product: geststockProduct(), category: category() });
    expect(el().querySelector('[data-test="geststock-badge"]')).not.toBeNull();
    expect(text()).toContain('Synchronisé par GestStock');
  });

  it('pas de badge GestStock pour un produit ordinaire', () => {
    create({
      mode: 'edit',
      product: { id: 'p2', categoryId: 'cat1', name: 'Lait', price: 300, image: '', createdAt: new Date(), inStock: true },
      category: category(),
    });
    expect(el().querySelector('[data-test="geststock-badge"]')).toBeNull();
  });

  it('champ nom desactive pour un produit GestStock', () => {
    create({ mode: 'edit', product: geststockProduct(), category: category() });
    const nameInput = el().querySelector<HTMLInputElement>('input[formcontrolname="name"], input[ng-reflect-name="name"]');
    // Le champ est desactive (FormControl.disable())
    const comp = fixture.componentInstance;
    expect(comp.form.get('name')?.disabled).toBe(true);
  });

  it('champ unite desactive pour un produit GestStock', () => {
    create({ mode: 'edit', product: geststockProduct({ unit: 'litre' }), category: category() });
    const comp = fixture.componentInstance;
    expect(comp.form.get('unit')?.disabled).toBe(true);
  });

  it('affiche l\'avis de prix GestStock si externalPrice != price', async () => {
    create({
      mode: 'edit',
      product: geststockProduct({ price: 500, externalPrice: 600 }),
      category: category(),
    });
    await settle();
    expect(el().querySelector('[data-test="price-suggestion"]')).not.toBeNull();
    expect(text()).toContain('Prix de référence GestStock');
    expect(text()).toContain('600');
  });

  it('pas d\'avis de prix si externalPrice == price', () => {
    create({
      mode: 'edit',
      product: geststockProduct({ price: 500, externalPrice: 500 }),
      category: category(),
    });
    expect(el().querySelector('[data-test="price-suggestion"]')).toBeNull();
  });

  // --- Disponibilité GestStock (lot 4) -----------------------------------------------------------

  it('disponibilité reçue de GestStock : stock en lecture seule, avis avec la date de mise à jour', () => {
    create({ mode: 'edit', product: geststockProduct({ stock: 12, inStock: true, availabilityAt: new Date().toISOString() }), category: category() });
    const comp = fixture.componentInstance;
    expect(comp.form.get('inStock')?.disabled).toBe(true);
    expect(comp.form.get('stock')?.disabled).toBe(true);
    const notice = el().querySelector('[data-test="geststock-availability"]');
    expect(notice?.textContent).toContain('Disponibilité fournie par GestStock');
    expect(notice?.textContent).toContain('12');
    expect(notice?.textContent).not.toContain('à confirmer');
  });

  it('disponibilité de plus de 15 minutes : signalée « à confirmer »', () => {
    const old = new Date(Date.now() - 20 * 60_000).toISOString();
    create({ mode: 'edit', product: geststockProduct({ stock: 3, availabilityAt: old }), category: category() });
    expect(el().querySelector('[data-test="geststock-availability"]')?.textContent).toContain('à confirmer');
  });

  it('produit GestStock sans disponibilité reçue (liaison sans stock:read) : stock modifiable, pas d’avis', () => {
    create({ mode: 'edit', product: geststockProduct({ availabilityAt: null }), category: category() });
    const comp = fixture.componentInstance;
    expect(comp.form.get('inStock')?.disabled).toBe(false);
    expect(el().querySelector('[data-test="geststock-availability"]')).toBeNull();
  });

  it('enregistrement d’un produit à disponibilité GestStock : stock et inStock non envoyés', () => {
    create({ mode: 'edit', product: geststockProduct({ stock: 12, inStock: true, availabilityAt: new Date().toISOString() }), category: category() });
    fixture.componentInstance.onSubmit();
    const result = closed[0] as Partial<Product>;
    expect(result.stock).toBeUndefined();
    expect(result.inStock).toBeUndefined();
    expect(result.price).toBe(500);
  });

  // --- Prix validé par GestStock (lot 3, G22 ; D2) -----------------------------------------------

  function channelPrice(overrides: Partial<NonNullable<Product['channelPrice']>> = {}): NonNullable<Product['channelPrice']> {
    return {
      approvedPrice: 650, approvedVersion: 2, approvedAt: '2026-12-01T09:00:00Z', currency: 'XOF',
      referencePrice: 600, referenceVersion: 4, referenceChangedSinceApproval: false, pending: null,
      syncedAt: '2026-12-20T10:00:00Z',
      ...overrides,
    };
  }

  const PRICE_API = `${environment.apiUrl}/integrations/geststock/products/p1/price`;

  it('prix validé par GestStock : prix et promotion non modifiables, prix validé affiché, pas d’avis « Appliquer »', () => {
    create({ mode: 'edit', product: geststockProduct({ price: 650, externalPrice: 600, channelPrice: channelPrice() }), category: category() });
    const comp = fixture.componentInstance;
    expect(comp.form.get('price')?.disabled).toBe(true);
    const panel = el().querySelector('[data-test="geststock-price"]');
    expect(panel?.textContent).toContain('Prix validé par GestStock');
    expect(panel?.textContent).toContain('650');
    expect(el().querySelector('[data-test="price-suggestion"]')).toBeNull();
    expect(el().querySelector('[data-test="promo-toggle"]')).toBeNull();
  });

  it('produit ordinaire : option promotion présente, pas de panneau de prix GestStock', () => {
    create({ mode: 'edit', product: { id: 'p2', categoryId: 'cat1', name: 'Lait', price: 300, image: '', createdAt: new Date(), inStock: true }, category: category() });
    expect(el().querySelector('[data-test="promo-toggle"]')).not.toBeNull();
    expect(el().querySelector('[data-test="geststock-price"]')).toBeNull();
    expect(fixture.componentInstance.form.get('price')?.disabled).toBe(false);
  });

  it('aucun prix validé : produit signalé non commandable en ligne', () => {
    create({ mode: 'edit', product: geststockProduct({ channelPrice: channelPrice({ approvedPrice: null, approvedVersion: null, approvedAt: null, currency: null }) }), category: category() });
    expect(el().querySelector('[data-test="geststock-price"]')?.textContent).toContain('Aucun prix validé');
  });

  it('proposition en attente, refusée, et prix de référence modifié : signalés', () => {
    create({ mode: 'edit', product: geststockProduct({ channelPrice: channelPrice({
      referenceChangedSinceApproval: true,
      pending: { proposalId: 'pr1', price: 700, status: 'REJECTED', rejectionReason: 'Marge trop faible' },
    }) }), category: category() });
    const panel = el().querySelector('[data-test="geststock-price"]')?.textContent ?? '';
    expect(panel).toContain('Proposition refusée');
    expect(panel).toContain('Marge trop faible');
    expect(panel).toContain('prix de référence GestStock a changé');
  });

  it('proposer un prix : POST avec Idempotency-Key, panneau mis à jour avec la réponse', async () => {
    create({ mode: 'edit', product: geststockProduct({ price: 650, channelPrice: channelPrice() }), category: category() });
    await settle();
    const comp = fixture.componentInstance;
    comp.proposedPrice.setValue(720);
    el().querySelector<HTMLButtonElement>('[data-test="propose-price"]')!.click();
    await settle();

    const req = http.expectOne(PRICE_API);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ price: 720 });
    expect(req.request.headers.get('Idempotency-Key')).toMatch(/^[A-Za-z0-9._:-]{8,100}$/);
    req.flush({ productId: 'p1', price: 650, channelPrice: channelPrice({ pending: { proposalId: 'pr2', price: 720, status: 'PROPOSED', rejectionReason: null } }) });
    await settle();

    expect(el().querySelector('[data-test="geststock-price"]')?.textContent).toContain('Proposition en attente');
    expect(el().querySelector('[data-test="withdraw-price"]')).not.toBeNull();
  });

  it('proposition refusée par le backend : message affiché', async () => {
    create({ mode: 'edit', product: geststockProduct({ channelPrice: channelPrice() }), category: category() });
    await settle();
    fixture.componentInstance.proposedPrice.setValue(720);
    fixture.componentInstance.proposePrice();
    http.expectOne(PRICE_API).flush(
      { success: false, code: 'REFERENCE_PRICE_CHANGED', message: 'Le prix de référence vient de changer dans GestStock.' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle();
    expect(el().querySelector('[data-test="price-error"]')?.textContent).toContain('Le prix de référence vient de changer');
  });

  it('retirer la proposition en attente : DELETE puis panneau mis à jour', async () => {
    create({ mode: 'edit', product: geststockProduct({ channelPrice: channelPrice({ pending: { proposalId: 'pr1', price: 700, status: 'PROPOSED', rejectionReason: null } }) }), category: category() });
    await settle();
    el().querySelector<HTMLButtonElement>('[data-test="withdraw-price"]')!.click();
    const req = http.expectOne(PRICE_API);
    expect(req.request.method).toBe('DELETE');
    req.flush({ productId: 'p1', price: 650, channelPrice: channelPrice({ pending: { proposalId: 'pr1', price: 700, status: 'WITHDRAWN', rejectionReason: null } }) });
    await settle();
    expect(el().querySelector('[data-test="withdraw-price"]')).toBeNull();
  });

  it('enregistrement d’un produit au prix GestStock : prix, prix barré et promotion non envoyés', () => {
    create({ mode: 'edit', product: geststockProduct({ price: 650, channelPrice: channelPrice() }), category: category() });
    fixture.componentInstance.onSubmit();
    const result = closed[0] as Partial<Product>;
    expect(result).not.toHaveProperty('price');
    expect(result).not.toHaveProperty('originalPrice');
    expect(result).not.toHaveProperty('promotion');
    expect(result.description).toBe('');
  });

  it('bouton Appliquer appelle POST accept-external-price', async () => {
    create({
      mode: 'edit',
      product: geststockProduct({ price: 500, externalPrice: 600 }),
      category: category(),
    });
    await settle();

    const btn = el().querySelector<HTMLButtonElement>('[data-test="accept-price"]');
    expect(btn).not.toBeNull();
    btn!.click();
    await settle();

    const req = http.expectOne(`${PRODUCTS_API}/p1/accept-external-price`);
    expect(req.request.method).toBe('POST');
    req.flush({ ...geststockProduct(), price: 600, externalPrice: 600 });
    await settle();

    // Le prix doit etre mis a jour dans le formulaire
    expect(fixture.componentInstance.form.get('price')?.value).toBe(600);
  });

  // --- Rapprochement (lot 3, J11) ---------------------------------------------------------------------------

  function localProduct(overrides: Partial<Product> = {}): Product {
    return { id: 'p2', categoryId: 'cat1', name: 'Lait', price: 300, image: '', createdAt: new Date(), inStock: true, ...overrides };
  }

  it('produit indépendant, liaison active : « Associer à un produit GestStock » ouvre la recherche', () => {
    create({ mode: 'edit', product: localProduct(), category: category() }, ACTIVE_LINK);
    const btn = el().querySelector<HTMLButtonElement>('[data-test="geststock-match"]');
    expect(btn).not.toBeNull();
    btn!.click();
    expect(opened).toHaveLength(1);
    expect(opened[0].component).toBe(GeststockMatchProductDialogComponent);
    expect(opened[0].data).toMatchObject({ product: { id: 'p2', name: 'Lait' }, categoryName: 'Boissons' });
    expect(closed).toEqual([]);
  });

  it('association faite → fiche fermée en signalant le changement (pas d’enregistrement du formulaire)', () => {
    create({ mode: 'edit', product: localProduct(), category: category() }, ACTIVE_LINK);
    dialogResult = { productId: 'p2', name: 'Lait entier', price: 350, external: null, channelPrice: null };
    el().querySelector<HTMLButtonElement>('[data-test="geststock-match"]')!.click();
    expect(closed).toEqual([PRODUCT_RELINKED]);
  });

  it('pas de rapprochement sans liaison active, pour un nouveau produit, ni pour un produit GestStock', () => {
    create({ mode: 'edit', product: localProduct(), category: category() });
    expect(el().querySelector('[data-test="geststock-match"]')).toBeNull();
    TestBed.resetTestingModule();
    create({ mode: 'edit', product: localProduct(), category: category() }, { ...ACTIVE_LINK, link: { ...ACTIVE_LINK.link, status: 'SUSPENDED' } });
    expect(el().querySelector('[data-test="geststock-match"]')).toBeNull();
    TestBed.resetTestingModule();
    create({ mode: 'add', category: category() }, ACTIVE_LINK);
    expect(el().querySelector('[data-test="geststock-match"]')).toBeNull();
    TestBed.resetTestingModule();
    create({ mode: 'edit', product: geststockProduct(), category: category() }, ACTIVE_LINK);
    expect(el().querySelector('[data-test="geststock-match"]')).toBeNull();
  });

  it('produit associé par rapprochement : détachement après confirmation', () => {
    const matched = geststockProduct({ external: { source: 'geststock', id: 'gs-p1', version: 3, matchedAt: '2026-12-20T10:00:00Z' } });
    create({ mode: 'edit', product: matched, category: category() });
    expect(el().querySelector('[data-test="confirm-detach"]')).toBeNull();
    el().querySelector<HTMLButtonElement>('[data-test="detach-geststock"]')!.click();
    fixture.detectChanges();
    el().querySelector<HTMLButtonElement>('[data-test="confirm-detach"]')!.click();
    const req = http.expectOne(`${environment.apiUrl}/integrations/geststock/products/p1/match`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ productId: 'p1', name: 'Eau minerale', price: 500, external: null, channelPrice: null });
    expect(closed).toEqual([PRODUCT_RELINKED]);
  });

  it('fiche importée de GestStock : pas de détachement', () => {
    create({ mode: 'edit', product: geststockProduct(), category: category() });
    expect(el().querySelector('[data-test="detach-geststock"]')).toBeNull();
  });
});
