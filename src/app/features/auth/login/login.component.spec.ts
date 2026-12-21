import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';

import { environment } from '../../../../environments/environment';
import { PushNotificationService } from '../../../core/services/push-notification.service';
import { LoginComponent } from './login.component';

@Component({ changeDetection: ChangeDetectionStrategy.Eager, template: 'page' })
class PageComponent {}

const LOGIN_URL = `${environment.apiUrl}/auth/login`;

/** Page de connexion refondue : même appel API, mêmes redirections, nouvelles protections d'interface. */
describe('LoginComponent', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let component: LoginComponent;
  let http: HttpTestingController;
  let pushInit: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    localStorage.clear();
    pushInit = vi.fn();
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        provideRouter([{ path: '**', component: PageComponent }]),
        { provide: PushNotificationService, useValue: { init: pushInit } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  function fill(phone: string, password: string): void {
    component.form.setValue({ phone, password });
    fixture.detectChanges();
  }

  function text(): string {
    return (fixture.nativeElement as HTMLElement).textContent ?? '';
  }

  it('affiche le formulaire refondu avec le lien « Mot de passe oublié ? » et la création de compte', () => {
    expect(text()).toContain('Bon retour parmi nous');
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'))
      .map(a => a.getAttribute('href'));
    expect(links).toContain('/auth/forgot-password');
    expect(links).toContain('/register');
  });

  it('champs vides : aucune requête, erreurs affichées sous les champs', () => {
    component.onSubmit();
    fixture.detectChanges();
    http.expectNone(LOGIN_URL);
    expect(text()).toContain('Le numéro est requis');
    expect(text()).toContain('Le mot de passe est requis');
  });

  it('identifiants valides : même appel API qu\'avant, session enregistrée, redirection vers /categories', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate');
    fill('70123456', 'secret12');
    component.onSubmit();

    const req = http.expectOne(LOGIN_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ phone: '70123456', password: 'secret12', countryCode: '226' });
    req.flush({ user: { id: 'u1', name: 'Awa' }, token: 'jeton', refreshToken: 'refresh' });

    expect(localStorage.getItem('bs_token')).toBe('jeton');
    expect(pushInit).toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith(['/categories']);
  });

  it('double soumission pendant le chargement : une seule requête, bouton désactivé', () => {
    fill('70123456', 'secret12');
    component.onSubmit();
    component.onSubmit();
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(text()).toContain('Connexion…');
    http.expectOne(LOGIN_URL).flush({ message: 'Numéro ou mot de passe incorrect' }, { status: 401, statusText: 'Unauthorized' });
  });

  it('identifiants incorrects : message du serveur affiché, puis effacé dès la saisie', () => {
    fill('70123456', 'mauvais1');
    component.onSubmit();
    http.expectOne(LOGIN_URL).flush({ message: 'Numéro ou mot de passe incorrect' }, { status: 401, statusText: 'Unauthorized' });
    fixture.detectChanges();
    expect(text()).toContain('Numéro ou mot de passe incorrect');

    fill('70123456', 'mauvais2');
    expect(text()).not.toContain('Numéro ou mot de passe incorrect');
  });

  it('compte suspendu (403) : écran dédié avec le contact WhatsApp', () => {
    fill('70123456', 'secret12');
    component.onSubmit();
    http.expectOne(LOGIN_URL).flush({ message: 'Compte suspendu' }, { status: 403, statusText: 'Forbidden' });
    fixture.detectChanges();
    expect(text()).toContain('Compte temporairement suspendu');
  });
});
