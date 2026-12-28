import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { ShopOrdersService } from './shop-orders.service';

/** Canal Android des commandes (même identifiant que côté serveur, lib/fcm.ts). */
const ORDERS_CHANNEL = 'orders';
/** Présent tant que l'appareil est inscrit : permet de le désinscrire même après un redémarrage. */
const REGISTERED_KEY = 'bs_native_push';

/**
 * Notifications de commande dans l'application Android (Firebase).
 * La WebView Android ne prend pas en charge le Web Push utilisé sur le site (PushNotificationService).
 */
@Injectable({ providedIn: 'root' })
export class NativePushService {
  private readonly http   = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly auth   = inject(AuthService);
  private readonly orders = inject(ShopOrdersService);

  /** Plugin natif ; remplacé dans les tests. */
  plugin = PushNotifications;
  private listening = false;
  private queue: Promise<void> = Promise.resolve();

  /** À appeler à chaque connexion ou déconnexion. Les appels sont exécutés l'un après l'autre. */
  sync(loggedIn: boolean): Promise<void> {
    if (Capacitor.getPlatform() !== 'android') return Promise.resolve();
    this.queue = this.queue
      .then(() => loggedIn ? this.register() : this.unregister())
      .catch(error => console.error('Notifications Android :', error));
    return this.queue;
  }

  private async register(): Promise<void> {
    await this.listen();
    // Le canal doit exister avant la première notification : il fixe le son et l'affichage en bandeau.
    await this.plugin.createChannel({
      id: ORDERS_CHANNEL, name: 'Commandes', description: 'Nouvelles commandes de votre boutique',
      importance: 5, visibility: 0, vibration: true,
    });
    const { receive } = await this.plugin.requestPermissions();
    if (receive !== 'granted') return;
    localStorage.setItem(REGISTERED_KEY, '1');
    await this.plugin.register();
  }

  /** Compte déconnecté : cet appareil ne doit plus recevoir ses commandes. */
  private async unregister(): Promise<void> {
    if (!localStorage.getItem(REGISTERED_KEY)) return;
    await this.plugin.unregister();
    await this.plugin.removeAllDeliveredNotifications();
    localStorage.removeItem(REGISTERED_KEY);
  }

  private async listen(): Promise<void> {
    if (this.listening) return;
    this.listening = true;
    await this.plugin.addListener('registration', ({ value }) => void this.sendToken(value));
    await this.plugin.addListener('registrationError', ({ error }) =>
      console.error('Inscription aux notifications refusée :', error));
    // Application ouverte : la liste des commandes se met à jour en même temps que la notification.
    await this.plugin.addListener('pushNotificationReceived', () => {
      if (this.auth.isLoggedIn()) this.orders.reload();
    });
    await this.plugin.addListener('pushNotificationActionPerformed', ({ notification }) => {
      const url: unknown = notification.data?.url;
      void this.router.navigateByUrl(typeof url === 'string' && /^\/(?!\/)/.test(url) ? url : '/orders');
    });
  }

  private async sendToken(token: string): Promise<void> {
    if (!this.auth.isLoggedIn()) return;
    try {
      await firstValueFrom(this.http.post(`${environment.apiUrl}/notifications/device`, { token }));
    } catch (error) {
      // Réseau absent : nouvel essai au prochain démarrage de l'application.
      console.error('Appareil non enregistré pour les notifications :', error);
    }
  }
}
