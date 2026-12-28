import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Annonce } from '../../models/annonce.model';
import { Category } from '../../models/category.model';
import { Product } from '../../models/product.model';
import { CoverMode } from './auth.service';
import { environment } from '../../../environments/environment';

export interface CompanyInfo {
  id:          string;
  name:        string;
  slug:        string;
  phone:       string;
  fullPhone?:  string;
  description: string;
  address:     string;
  logo:        string;
  coverColor:  string;
  /** Image de couverture ; vide ou absente : la couleur de la boutique sert de fond. */
  coverImage?: string;
  coverMode?:  CoverMode;
  countryCode?: string;
  country?:     string;
}

export interface PublicShopCategory {
  name:  string;
  color: string;
  icon:  string;
}

export interface PreviewProduct {
  id:    string;
  image: string;
  name:  string;
}

export interface PublicShopInfo {
  id:              string;
  name:            string;
  slug:            string;
  address:         string;
  logo:            string;
  coverColor:      string;
  /** Indicatif téléphonique du pays (ex: "226"). Vide si non renseigné. */
  countryCode:     string;
  /** Nom du pays calculé côté backend, jamais stocké en DB. */
  country:         string;
  productCount:    number;
  status:          'active' | 'inactive';
  categories:      PublicShopCategory[];
  previewProducts: PreviewProduct[];
}

export interface PublicCategory {
  name:  string;
  color: string;
  icon:  string;
  count: number;
}

/** Réponse paginée de GET /public/shops */
export interface ShopsListResponse {
  shops:      PublicShopInfo[];
  page:       number;
  limit:      number;
  totalPages: number;
  totalItems: number;
  hasMore:    boolean;
}

export interface ShopData {
  company:        CompanyInfo;
  categories:     Category[];
  products:       Product[];
  announcements:  Annonce[];
  productPage:    number;
  productLimit:   number;
  productTotal:   number;
  productHasMore: boolean;
}

export interface ShopsListParams {
  search?:      string;
  category?:    string;
  limit?:       number;
  page?:        number;
  /** Indicatif du pays visiteur — le backend place les boutiques de ce pays en tête. */
  countryCode?: string;
}

@Injectable({ providedIn: 'root' })
export class PublicShopService {
  private http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getShop(slug: string, productPage = 1, productLimit = 20): Observable<ShopData> {
    let p = new HttpParams();
    if (productPage  > 1)    p = p.set('productPage',  String(productPage));
    if (productLimit !== 20) p = p.set('productLimit', String(productLimit));
    return this.http.get<ShopData>(`${this.apiUrl}/public/shop/${slug}`, { params: p }).pipe(
      map(data => ({
        ...data,
        products: data.products.map(pr => ({ ...pr, createdAt: new Date(pr.createdAt) })),
        announcements: data.announcements.map(a => ({
          ...a,
          createdAt: new Date(a.createdAt),
          dateDebut: new Date(a.dateDebut),
          dateFin:   a.dateFin ? new Date(a.dateFin) : undefined,
        })),
      }))
    );
  }

  /** Un produit précis (lien partagé `?p=`), même s'il n'est pas dans la page déjà chargée. */
  getProduct(slug: string, productId: string): Observable<Product> {
    return this.http
      .get<Product>(`${this.apiUrl}/public/shop/${slug}/products/${encodeURIComponent(productId)}`)
      .pipe(map(pr => ({ ...pr, createdAt: new Date(pr.createdAt) })));
  }

  getShopsList(params: ShopsListParams = {}): Observable<ShopsListResponse> {
    let p = new HttpParams();
    if (params.search)                  p = p.set('search',      params.search);
    if (params.category)                p = p.set('category',    params.category);
    if (params.limit)                   p = p.set('limit',       String(params.limit));
    if (params.page && params.page > 1) p = p.set('page',        String(params.page));
    if (params.countryCode)             p = p.set('countryCode', params.countryCode);
    return this.http.get<ShopsListResponse>(`${this.apiUrl}/public/shops`, { params: p });
  }

  getPublicCategories(): Observable<PublicCategory[]> {
    return this.http.get<PublicCategory[]>(`${this.apiUrl}/public/categories`);
  }

  invalidateCategoriesCache(): void {}
}
