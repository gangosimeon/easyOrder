import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, of, throwError } from 'rxjs';
import { AuthService, Company } from '../../core/services/auth.service';
import { ShopStatsService } from '../../core/services/shop-stats.service';
import { UploadService } from '../../core/services/upload.service';
import { ProfileComponent } from './profile.component';

const URL_A = 'https://res.cloudinary.com/x/image/upload/a.jpg';
const URL_B = 'https://res.cloudinary.com/x/image/upload/b.jpg';

/** Image de couverture dans « Mon profil ». */
describe('ProfileComponent — couverture', () => {
  let fixture: ComponentFixture<ProfileComponent>;
  let component: ProfileComponent;
  let sent: Partial<Company>[];
  const upload = vi.fn();

  function create(coverImage?: string): void {
    const company = signal<Company | null>({
      id: '1', name: 'Awa', slug: 'awa', phone: '70000000', description: '', logo: '🏪', address: '',
      coverColor: '#a04343', coverImage,
    });
    sent = [];
    upload.mockReset().mockReturnValue(of(URL_B));
    TestBed.configureTestingModule({
      imports: [ProfileComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { company, updateProfile: (data: Partial<Company>) => {
          sent.push(data);
          company.update(c => ({ ...c!, ...data }));
          return of({ success: true });
        } } },
        { provide: UploadService, useValue: { upload } },
        { provide: ShopStatsService, useValue: { getStats: () => NEVER } },
      ],
    });
    TestBed.overrideComponent(ProfileComponent, { set: { template: '' } });
    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  const select = (size = 10) => component.onCoverFileSelected(
    { target: { files: [{ size } as File], value: 'x' } } as unknown as Event);

  it('ajout : image envoyée en format couverture, puis enregistrée', () => {
    create();
    expect(component.appearanceDirty()).toBe(false);
    select();
    expect(upload.mock.calls[0][1]).toBe('cover');
    expect(component.appearanceDirty()).toBe(true);
    component.onSubmit();
    expect(sent[0].coverImage).toBe(URL_B);
    expect(component.appearanceDirty()).toBe(false);
  });

  it('retrait : enregistre une valeur vide ; « Annuler » rétablit l\'image', () => {
    create(URL_A);
    component.removeCover();
    component.resetAppearance();
    expect(component.coverImage()).toBe(URL_A);
    component.removeCover();
    component.onSubmit();
    expect(sent[0].coverImage).toBe('');
  });

  it('non modifiée : elle n\'est pas envoyée avec le reste du profil', () => {
    create(URL_A);
    component.onSubmit();
    expect(sent[0]).not.toHaveProperty('coverImage');
    expect(sent[0]).not.toHaveProperty('coverMode');
  });

  it('choix « image seule » : enregistré ; « Annuler » rétablit le mode précédent', () => {
    create(URL_A);
    component.coverMode.set('banner');
    expect(component.appearanceDirty()).toBe(true);
    component.resetAppearance();
    expect(component.coverMode()).toBe('background');
    component.coverMode.set('banner');
    component.onSubmit();
    expect(sent[0].coverMode).toBe('banner');
    expect(component.appearanceDirty()).toBe(false);
  });

  it('fichier trop lourd ou envoi en échec : message, image actuelle conservée', () => {
    create(URL_A);
    select(6 * 1024 * 1024);
    expect(upload).not.toHaveBeenCalled();
    expect(component.coverUploadErr()).toContain('5 Mo');
    upload.mockReturnValue(throwError(() => new Error('réseau')));
    select();
    expect(component.coverUploadErr()).not.toBe('');
    expect(component.coverImage()).toBe(URL_A);
  });
});
