import { Product } from '../../../models/product.model';
import { filterProducts, StorefrontQuery } from './storefront.utils';

const product = (id: string, categoryId: string, name: string, description = ''): Product =>
  ({ id, categoryId, name, description, price: 1000, image: '', inStock: true, createdAt: new Date() });

/** Recherche dans une boutique : nom, description et catégorie du produit. */
describe('recherche de la vitrine', () => {
  const products = [
    product('sans-nom', 'c1', ''),
    product('nike', 'c1', 'Nike mind'),
    product('jeans', 'c2', 'Jeans simple', 'Coupe droite'),
  ];
  const categoryNames = new Map([['c1', 'Chaussures'], ['c2', 'Vêtements']]);
  const search = (text: string, query: Partial<StorefrontQuery> = {}) =>
    filterProducts(products, { categoryId: null, price: null, search: text, categoryNames, ...query }).map(p => p.id);

  it('trouve les produits par le nom de leur catégorie, même sans nom de produit', () => {
    expect(search('Chaussures')).toEqual(['sans-nom', 'nike']);
    expect(search('vetement')).toEqual(['jeans']);
  });

  it('trouve par nom et par description, sans tenir compte des accents ni de la casse', () => {
    expect(search('NIKE')).toEqual(['nike']);
    expect(search('droïte')).toEqual(['jeans']);
  });

  it('plusieurs mots : chacun doit être présent, dans n\'importe quel ordre', () => {
    expect(search('chaussures nike')).toEqual(['nike']);
    expect(search('chaussures jeans')).toEqual([]);
  });

  it('recherche vide : tous les produits ; les autres filtres restent appliqués', () => {
    expect(search('  ')).toEqual(['sans-nom', 'nike', 'jeans']);
    expect(search('chaussures', { categoryId: 'c2' })).toEqual([]);
  });

  it('catégorie inconnue : la recherche porte sur le nom et la description', () => {
    expect(search('nike', { categoryNames: undefined })).toEqual(['nike']);
    expect(search('chaussures', { categoryNames: undefined })).toEqual([]);
  });
});
