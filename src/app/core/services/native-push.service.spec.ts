import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { NativePushService } from './native-push.service';
import { ShopOrdersService } from './shop-orders.service';

/** Inscription de l'application Android aux notifications de commande. */
describe('NativePushService', () => {
  const API = `${environment.apiUrl}/notifications/device`;
  const names = ['addListener', 'createChannel', 'requestPermissions', 'register', 'unregister', 'removeAllDeliveredNotifications'];
  let listeners: Record<string, (event: unknown) => void>;
  let mocks: Record<string, ReturnType<typeof vi.fn>>;
  let service: NativePushService;
  let http: HttpTestingController;
  const loggedIn = signal(true);
  const reload = vi.fn();
  const navigateByUrl = vi.fn();

  function setup(platform = 'android', permission = 'granted'): void {
    vi.spyOn(Capacitor, 'getPlatform').mockReturnValue(platform);
    mocks['requestPermissions'].mockResolvedValue({ receive: permission });
    TestBed.configureTestingModule({ providers: [
      provideHttpClient(withXhr()), provideHttpClientTesting(),
      { provide: AuthService, useValue: { isLoggedIn: loggedIn } },
      { provide: ShopOrdersService, useValue: { reload } },
      { provide: Router, useValue: { navigateByUrl } },
    ] });
    service = TestBed.inject(NativePushService);
    service.plugin = mocks as unknown as NativePushService['plugin'];
    http = TestBed.inject(HttpTestingController);
  }

  beforeEach(() => {
    localStorage.removeItem('bs_native_push');
    loggedIn.set(true);
    reload.mockReset();
    navigateByUrl.mockReset();
    listeners = {};
    mocks = {};
    for (const name of names) mocks[name] = vi.fn().mockResolvedValue(undefined);
    mocks['addListener'].mockImplementation(async (event: string, fn: (e: unknown) => void) => { listeners[event] = fn; });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem('bs_native_push');
  });

  it('connexion : crée le canal, s\'inscrit et envoie le jeton au serveur', async () => {
    setup();
    await service.sync(true);
    expect(mocks['createChannel'].mock.calls[0][0]).toMatchObject({ id: 'orders', importance: 5 });
    expect(mocks['register']).toHaveBeenCalledTimes(1);
    listeners['registration']({ value: 'jeton' });
    expect(http.expectOne(API).request.body).toEqual({ token: 'jeton' });
  });

  it('permission refusée, ou navigateur : aucune inscription', async () => {
    setup('android', 'denied');
    await service.sync(true);
    expect(mocks['register']).not.toHaveBeenCalled();

    vi.spyOn(Capacitor, 'getPlatform').mockReturnValue('web');
    mocks['requestPermissions'].mockClear();
    await service.sync(true);
    expect(mocks['requestPermissions']).not.toHaveBeenCalled();
  });

  it('déconnexion : l\'appareil est désinscrit, une seule fois', async () => {
    setup();
    await service.sync(false);
    expect(mocks['unregister']).not.toHaveBeenCalled();
    await service.sync(true);
    await service.sync(false);
    await service.sync(false);
    expect(mocks['unregister']).toHaveBeenCalledTimes(1);
  });

  it('notification reçue : commandes rechargées ; touchée : ouvre la page, jamais une adresse externe', async () => {
    setup();
    await service.sync(true);
    listeners['pushNotificationReceived']({});
    expect(reload).toHaveBeenCalledTimes(1);
    for (const url of ['/orders', '//exemple.com', 'https://exemple.com', undefined]) {
      listeners['pushNotificationActionPerformed']({ notification: { data: { url } } });
    }
    expect(navigateByUrl.mock.calls.map(c => c[0])).toEqual(['/orders', '/orders', '/orders', '/orders']);
  });
});
