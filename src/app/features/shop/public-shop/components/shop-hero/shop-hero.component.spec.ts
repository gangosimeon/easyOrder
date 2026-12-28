import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyInfo } from '../../../../../core/services/public-shop.service';
import { ShopHeroComponent } from './shop-hero.component';

/** Fond de la bannière : couleur de la boutique par défaut, image de couverture si elle existe. */
describe('ShopHeroComponent — couverture', () => {
  let fixture: ComponentFixture<ShopHeroComponent>;
  const company = (coverImage?: string, coverMode?: CompanyInfo['coverMode']): CompanyInfo => ({
    id: '1', name: 'Awa', slug: 'awa', phone: '70000000', description: '', address: '', logo: '🏪',
    coverColor: '#a04343', coverImage, coverMode,
  });
  const cover = () => fixture.nativeElement.querySelector('.hero-cover') as HTMLImageElement | null;
  const blobs = () => fixture.nativeElement.querySelectorAll('.hero-blob').length;

  function render(coverImage?: string, coverMode?: CompanyInfo['coverMode']): void {
    fixture = TestBed.createComponent(ShopHeroComponent);
    fixture.componentRef.setInput('company', company(coverImage, coverMode));
    fixture.detectChanges();
  }

  it('sans image : fond couleur inchangé', () => {
    for (const value of [undefined, '']) {
      render(value);
      expect(cover()).toBeNull();
      expect(blobs()).toBe(2);
    }
  });

  it('avec image : elle remplace le fond ; si elle ne charge pas, retour à la couleur', () => {
    render('https://exemple.com/c.jpg');
    expect(cover()!.src).toBe('https://exemple.com/c.jpg');
    expect(fixture.nativeElement.querySelector('.hero--cover')).not.toBeNull();

    cover()!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(cover()).toBeNull();
    expect(blobs()).toBe(2);
  });

  it('image seule : affichée hors du bandeau, sans texte par-dessus ; si elle ne charge pas, bandeau habituel', () => {
    const banner = () => fixture.nativeElement.querySelector('.hero-banner') as HTMLImageElement | null;
    const visual = () => fixture.nativeElement.querySelector('.hero-visual');
    render('https://exemple.com/affiche.jpg', 'banner');
    expect(banner()!.closest('.hero')).toBeNull();
    expect(cover()).toBeNull();
    expect(visual()).toBeNull();
    expect(fixture.nativeElement.querySelector('.hero-title').textContent).toContain('Awa');
    expect(fixture.nativeElement.querySelector('.hero-cta')).not.toBeNull();

    banner()!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(banner()).toBeNull();
    expect(visual()).not.toBeNull();
  });

  it('image seule choisie mais aucune image : bandeau habituel', () => {
    render('', 'banner');
    expect(fixture.nativeElement.querySelector('.hero--compact')).toBeNull();
    expect(fixture.nativeElement.querySelector('.hero-visual')).not.toBeNull();
  });
});
