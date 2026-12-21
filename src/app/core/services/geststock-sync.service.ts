import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChannelPrice, Product, ProductPrice } from '../../models/product.model';

export interface GeststockCategory {
  id: string;
  name: string;
}

export interface UnmatchedCategories {
  geststockCategories: GeststockCategory[];
  localCategories: GeststockCategory[];
}

/** Produit GestStock proposé au rapprochement (lot 3, J11). */
export interface MatchCandidate {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  categoryId: string;
  unit: string;
  referencePrice: number;
  version: number;
  /** Catégorie synchronisée correspondante ; `null` : pas encore dans la boutique. */
  categoryName: string | null;
  /** Produit de la boutique déjà associé à ce produit GestStock. */
  matchedProduct: { id: string; name: string } | null;
}

/** Produit après association ou détachement. */
export interface MatchedProduct {
  productId: string;
  name: string;
  price: number;
  external: Product['external'] | null;
  channelPrice: ChannelPrice | null;
}

/**
 * Appels HTTP liés à la synchronisation GestStock/JCMB (lot 3, JA2) :
 * rapprochement des catégories et validation des prix proposés.
 */
@Injectable({ providedIn: 'root' })
export class GeststockSyncService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/integrations/geststock`;
  private readonly productsBase = `${environment.apiUrl}/products`;

  /** Catégories non encore rapprochées des deux côtés. */
  getUnmatched(): Observable<UnmatchedCategories> {
    return this.http.get<UnmatchedCategories>(`${this.base}/unmatched`);
  }

  /** Fusionne une catégorie locale dans une catégorie GestStock. */
  matchCategory(geststockCategoryId: string, localCategoryId: string): Observable<void> {
    return this.http.post<void>(`${this.base}/match-category`, { geststockCategoryId, localCategoryId });
  }

  /** Produits dont le prix GestStock diffère du prix de vente en boutique. */
  getPriceSuggestions(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.productsBase}/price-suggestions`);
  }

  /** Applique le prix de référence GestStock comme prix de vente (produit sans liaison active). */
  acceptExternalPrice(productId: string): Observable<Product> {
    return this.http.post<Product>(`${this.productsBase}/${productId}/accept-external-price`, {});
  }

  /**
   * Propose un prix à GestStock (lot 3, G22 ; D2) ; vendable seulement une fois validé dans GestStock. La clé
   * d'idempotence est à garder pour un nouvel essai de la même proposition.
   */
  proposePrice(productId: string, price: number, idempotencyKey: string): Observable<ProductPrice> {
    return this.http.post<ProductPrice>(`${this.base}/products/${productId}/price`, { price }, {
      headers: { 'Idempotency-Key': idempotencyKey },
    });
  }

  /** Produits GestStock dont le nom ou la référence contient `q` (2 à 100 caractères). */
  searchProductsToMatch(q: string): Observable<{ items: MatchCandidate[] }> {
    return this.http.get<{ items: MatchCandidate[] }>(`${this.base}/products/search`, { params: new HttpParams().set('q', q) });
  }

  /** Associe un produit de la boutique au produit GestStock trouvé par la recherche `q`. */
  matchProduct(productId: string, geststockProductId: string, q: string): Observable<MatchedProduct> {
    return this.http.post<MatchedProduct>(`${this.base}/products/${productId}/match`, { geststockProductId, q });
  }

  /** Rend indépendant un produit associé par rapprochement. */
  detachProduct(productId: string): Observable<MatchedProduct> {
    return this.http.delete<MatchedProduct>(`${this.base}/products/${productId}/match`);
  }

  /** Retire la proposition de prix encore en attente. */
  withdrawPriceProposal(productId: string): Observable<ProductPrice> {
    return this.http.delete<ProductPrice>(`${this.base}/products/${productId}/price`);
  }
}
