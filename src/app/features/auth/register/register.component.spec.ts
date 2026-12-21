import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';

import { environment } from '../../../../environments/environment';
import { REVIEW_SUBMIT_GUARD_MS, RegisterComponent } from './register.component';

@Component({ changeDetection: ChangeDetectionStrategy.Eager, template: 'page' })
class PageComponent {}

const REGISTER_URL = `${environment.apiUrl}/auth/register`;

/** Inscription en 4 étapes : validation par étape, données conservées, un seul envoi identique à l'ancien. */
describe('RegisterComponent', () => {
  let fixture: ComponentFixture<RegisterComponent>;
  let component: RegisterComponent;
  let http: HttpTestingController;
  let now: number;

  beforeEach(() => {
    localStorage.clear();
    now = 1_000_000;
    vi.spyOn(Date, 'now').mockImplementation(() => now);
    TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        provideRouter([{ path: '**', component: PageComponent }]),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  const shop = () => component.form.controls.shop;
  const security = () => component.form.controls.security;

  function text(): string {
    fixture.detectChanges();
    return (fixture.nativeElement as HTMLElement).textContent ?? '';
  }

  /** Remplit les étapes obligatoires et ouvre le récapitulatif. */
  function reachReview(): void {
    shop().setValue({ name: 'Boutique Awa', phone: '70123456' });
    component.next();
    component.form.controls.details.setValue({ description: 'Pagnes et bijoux', address: 'Secteur 15' });
    component.next();
    security().setValue({ password: 'secret12', confirmPassword: 'secret12' });
    component.next();
    expect(component.current()).toBe(3);
    now += REVIEW_SUBMIT_GUARD_MS + 1;
  }

  it('commence à l\'étape 1 et n\'affiche que ses champs', () => {
    const page = text();
    expect(page).toContain('Étape 1 sur 4');
    expect(page).toContain('Nom de la boutique');
    expect(page).not.toContain('Confirmer le mot de passe');
  });

  it('étape 1 incomplète : on reste dessus, erreurs sous les champs, aucune requête', () => {
    component.onSubmit();
    expect(component.current()).toBe(0);
    const page = text();
    expect(page).toContain('Le nom de la boutique est requis');
    expect(page).toContain('Le numéro est requis');

    shop().setValue({ name: 'Bo', phone: '7012' });
    component.next();
    expect(component.current()).toBe(0);
    expect(text()).toContain('Minimum 3 caractères');
    expect(text()).toContain('Numéro invalide pour le pays sélectionné');
    http.expectNone(REGISTER_URL);
  });

  it('étape 2 facultative ; étape 3 : mots de passe différents refusés', () => {
    shop().setValue({ name: 'Boutique Awa', phone: '70123456' });
    component.next();
    expect(component.current()).toBe(1);
    component.next();
    expect(component.current()).toBe(2);

    security().setValue({ password: 'secret12', confirmPassword: 'autre123' });
    component.next();
    expect(component.current()).toBe(2);
    expect(text()).toContain('Les mots de passe ne correspondent pas');

    security().setValue({ password: 'abc', confirmPassword: 'abc' });
    component.next();
    expect(component.current()).toBe(2);
    expect(text()).toContain('Minimum 6 caractères');
  });

  it('revenir en arrière conserve les saisies, et le récapitulatif les reprend', () => {
    reachReview();
    expect(text()).toContain('Boutique Awa');
    expect(text()).toContain('+226 70123456');
    expect(text()).toContain('Pagnes et bijoux');

    component.openStep(0);
    expect(component.current()).toBe(0);
    expect(shop().value).toEqual({ name: 'Boutique Awa', phone: '70123456' });
    fixture.detectChanges();
    expect((fixture.nativeElement.querySelector('#reg-name') as HTMLInputElement).value).toBe('Boutique Awa');

    component.previous();
    expect(component.current()).toBe(0);
    component.openStep(3);   // étape déjà atteinte et précédentes valides : accès direct
    expect(component.current()).toBe(3);
  });

  it('une étape précédente devenue invalide bloque l\'accès direct aux suivantes', () => {
    reachReview();
    component.openStep(0);
    shop().controls.name.setValue('');
    component.openStep(3);
    expect(component.current()).toBe(0);
    expect(text()).toContain('Le nom de la boutique est requis');
  });

  it('envoi final : un seul POST, avec exactement les champs attendus par le backend', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate');
    reachReview();
    component.onSubmit();
    component.onSubmit();   // double clic : ignoré pendant le chargement

    const req = http.expectOne(REGISTER_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Boutique Awa',
      phone: '70123456',
      countryCode: '226',
      password: 'secret12',
      description: 'Pagnes et bijoux',
      logo: '🏪',
      address: 'Secteur 15',
      coverColor: '#00897B',
    });
    req.flush({ user: { id: 'u1', name: 'Boutique Awa' }, token: 'jeton', refreshToken: 'refresh' });
    expect(localStorage.getItem('bs_token')).toBe('jeton');
    expect(navigate).toHaveBeenCalledWith(['/categories']);
  });

  it('un double clic sur « Continuer » n\'envoie pas le formulaire à l\'ouverture du récapitulatif', () => {
    shop().setValue({ name: 'Boutique Awa', phone: '70123456' });
    component.next();
    component.next();
    security().setValue({ password: 'secret12', confirmPassword: 'secret12' });
    component.onSubmit();   // ouvre le récapitulatif
    component.onSubmit();   // second clic immédiat, au même endroit
    expect(component.current()).toBe(3);
    http.expectNone(REGISTER_URL);
  });

  it('numéro déjà utilisé (409) : retour à l\'étape 1 avec le message sous le champ', () => {
    reachReview();
    component.submit();
    http.expectOne(REGISTER_URL).flush({ message: 'Ce numéro est déjà utilisé' }, { status: 409, statusText: 'Conflict' });

    expect(component.current()).toBe(0);
    expect(component.phoneError()).toBe('Ce numéro est déjà utilisé');
    expect(text()).toContain('Ce numéro est déjà utilisé');

    shop().controls.phone.setValue('70123457');
    expect(component.phoneError()).toBeNull();
  });

  it('autre erreur serveur : bandeau sur le récapitulatif, saisies intactes', () => {
    reachReview();
    component.submit();
    http.expectOne(REGISTER_URL).flush({ message: 'Erreur serveur' }, { status: 500, statusText: 'Server Error' });
    expect(component.current()).toBe(3);
    expect(text()).toContain('Erreur serveur');
    expect(shop().value.name).toBe('Boutique Awa');
  });
});
