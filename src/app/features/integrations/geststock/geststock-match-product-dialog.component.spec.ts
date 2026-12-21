import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { environment } from '../../../../environments/environment';
import { MatchCandidate } from '../../../core/services/geststock-sync.service';
import { Product } from '../../../models/product.model';
import { GeststockMatchProductData, GeststockMatchProductDialogComponent } from './geststock-match-product-dialog.component';

const BASE = `${environment.apiUrl}/integrations/geststock`;

function candidate(overrides: Partial<MatchCandidate> = {}): MatchCandidate {
  return {
    id: '3c1d2a4e-5b6f-4a7b-8c9d-0e1f2a3b4c5d', sku: 'RIZ-25', name: 'Riz parfumé 25 kg', description: 'Sac de 25 kg',
    categoryId: '9a8b7c6d-5e4f-4a3b-9c1d-2e3f4a5b6c7d', unit: 'UNIT', referencePrice: 18500, version: 7,
    categoryName: 'Céréales', matchedProduct: null, ...overrides,
  };
}

const product: Product = {
  id: 'p2', categoryId: 'cat1', name: 'Riz 25kg', description: 'Mon riz', unit: 'sac', price: 19000,
  image: '', createdAt: new Date(), inStock: true,
};

/** Rapprochement d'un produit de la boutique avec un produit GestStock (lot 3, J11). */
describe('GeststockMatchProductDialogComponent', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<GeststockMatchProductDialogComponent>;
  let closed: unknown[];

  function create(): void {
    closed = [];
    TestBed.configureTestingModule({
      imports: [GeststockMatchProductDialogComponent],
      providers: [
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        provideNoopAnimations(),
        { provide: MAT_DIALOG_DATA, useValue: { product, categoryName: 'Épicerie' } satisfies GeststockMatchProductData },
        { provide: MatDialogRef, useValue: { close: (v: unknown) => closed.push(v) } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(GeststockMatchProductDialogComponent);
    fixture.detectChanges();
  }

  const el = () => fixture.nativeElement as HTMLElement;
  const button = (test: string) => el().querySelector<HTMLButtonElement>(`[data-test="${test}"]`);

  function searchFor(q: string, items: MatchCandidate[]): void {
    fixture.componentInstance.query.setValue(q);
    fixture.detectChanges();
    button('search')!.click();
    http.expectOne((req) => req.url === `${BASE}/products/search` && req.params.get('q') === q).flush({ items });
    fixture.detectChanges();
  }

  afterEach(() => http.verify());

  it('recherche désactivée sous deux caractères ; terme pré-rempli avec le nom du produit', () => {
    create();
    expect(fixture.componentInstance.query.value).toBe('Riz 25kg');
    fixture.componentInstance.query.setValue('r');
    fixture.detectChanges();
    expect(button('search')!.disabled).toBe(true);
  });

  it('candidats affichés ; déjà associé ou catégorie absente : non sélectionnables, avec la raison', () => {
    create();
    searchFor('riz', [
      candidate(),
      candidate({ id: 'b', name: 'Riz brisé', matchedProduct: { id: 'p9', name: 'Riz cassé' } }),
      candidate({ id: 'c', name: 'Riz rouge', categoryName: null }),
    ]);
    const items = el().querySelectorAll<HTMLButtonElement>('[data-test="candidate"]');
    expect(items).toHaveLength(3);
    expect(items[0].disabled).toBe(false);
    expect(items[0].textContent).toContain('RIZ-25');
    expect(items[1].disabled).toBe(true);
    expect(items[1].textContent).toContain('Déjà associé à « Riz cassé »');
    expect(items[2].disabled).toBe(true);
    expect(items[2].textContent).toContain('Catégorie pas encore synchronisée');
  });

  it('aucun résultat → message', () => {
    create();
    searchFor('zzz', []);
    expect(el().textContent).toContain('Aucun produit GestStock');
  });

  it('choix d’un candidat → différences affichées avant confirmation', () => {
    create();
    searchFor('riz', [candidate()]);
    expect(el().querySelector('[data-test="match-diff"]')).toBeNull();
    el().querySelector<HTMLButtonElement>('[data-test="candidate"]')!.click();
    fixture.detectChanges();
    const diff = el().querySelector('[data-test="match-diff"]')!.textContent ?? '';
    for (const value of ['Riz 25kg', 'Riz parfumé 25 kg', 'sac', 'UNIT', 'Épicerie', 'Céréales', 'Mon riz', 'Sac de 25 kg']) {
      expect(diff).toContain(value);
    }
    expect(diff).toMatch(/19\s000/);
    expect(diff).toMatch(/18\s500/);
    expect(diff).toContain('validé dans GestStock');
  });

  it('confirmation → association envoyée avec le terme de recherche ; dialogue fermé avec le résultat', () => {
    create();
    searchFor('riz', [candidate()]);
    el().querySelector<HTMLButtonElement>('[data-test="candidate"]')!.click();
    fixture.detectChanges();
    button('confirm-match')!.click();
    const req = http.expectOne(`${BASE}/products/p2/match`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ geststockProductId: candidate().id, q: 'riz' });
    const result = { productId: 'p2', name: 'Riz parfumé 25 kg', price: 18000, external: null, channelPrice: null };
    req.flush(result);
    expect(closed).toEqual([result]);
  });

  it('refus du serveur → message affiché, dialogue ouvert', () => {
    create();
    searchFor('riz', [candidate()]);
    el().querySelector<HTMLButtonElement>('[data-test="candidate"]')!.click();
    fixture.detectChanges();
    button('confirm-match')!.click();
    http.expectOne(`${BASE}/products/p2/match`).flush(
      { success: false, code: 'GESTSTOCK_PRODUCT_ALREADY_MATCHED', message: 'Ce produit GestStock est déjà associé à un autre produit de votre boutique.' },
      { status: 409, statusText: 'Conflict' },
    );
    fixture.detectChanges();
    expect(el().querySelector('[data-test="match-error"]')?.textContent).toContain('déjà associé à un autre produit');
    expect(closed).toEqual([]);
  });

  it('erreur de recherche → message', () => {
    create();
    fixture.componentInstance.query.setValue('riz');
    fixture.detectChanges();
    button('search')!.click();
    http.expectOne((req) => req.url === `${BASE}/products/search`).flush(
      { success: false, code: 'MATCH_NOT_ALLOWED', message: 'La liaison n’autorise pas le rapprochement des produits.' },
      { status: 403, statusText: 'Forbidden' },
    );
    fixture.detectChanges();
    expect(el().querySelector('[data-test="match-error"]')?.textContent).toContain('n’autorise pas le rapprochement');
  });
});
