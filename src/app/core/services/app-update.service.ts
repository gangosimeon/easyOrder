import { Injectable, OnDestroy } from '@angular/core';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import {
  AppUpdate,
  AppUpdateAvailability,
  AppUpdateResultCode,
  FlexibleUpdateInstallStatus,
} from '@capawesome/capacitor-app-update';

@Injectable({ providedIn: 'root' })
export class AppUpdateService implements OnDestroy {
  private flexibleUpdateListener?: PluginListenerHandle;
  private completingFlexibleUpdate = false;

  async checkForUpdate(): Promise<void> {
    if (Capacitor.getPlatform() !== 'android') {
      return;
    }

    try {
      const info = await AppUpdate.getAppUpdateInfo();

      if (info.updateAvailability === AppUpdateAvailability.UPDATE_IN_PROGRESS) {
        if (info.installStatus === FlexibleUpdateInstallStatus.DOWNLOADED) {
          await this.completeFlexibleUpdate();
        } else {
          await this.listenForFlexibleUpdate();
        }
        return;
      }

      if (info.updateAvailability !== AppUpdateAvailability.UPDATE_AVAILABLE) {
        return;
      }

      if (info.flexibleUpdateAllowed) {
        if (!window.confirm('Une mise à jour de l’application est disponible. La télécharger maintenant ?')) {
          return;
        }

        await this.listenForFlexibleUpdate();
        this.logUpdateResult((await AppUpdate.startFlexibleUpdate()).code);
        return;
      }

      if (info.immediateUpdateAllowed) {
        this.logUpdateResult((await AppUpdate.performImmediateUpdate()).code);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification des mises à jour :', error);
      await this.removeFlexibleUpdateListener().catch(listenerError => {
        console.error('Erreur lors de la suppression du suivi de mise à jour :', listenerError);
      });
    }
  }

  ngOnDestroy(): void {
    void this.removeFlexibleUpdateListener().catch(error => {
      console.error('Erreur lors de la suppression du suivi de mise à jour :', error);
    });
  }

  private async listenForFlexibleUpdate(): Promise<void> {
    if (this.flexibleUpdateListener) {
      return;
    }

    this.flexibleUpdateListener = await AppUpdate.addListener(
      'onFlexibleUpdateStateChange',
      state => {
        if (state.installStatus === FlexibleUpdateInstallStatus.DOWNLOADED) {
          void this.completeFlexibleUpdate().catch(error => {
            console.error('Erreur lors de l’installation de la mise à jour :', error);
          });
        } else if (state.installStatus === FlexibleUpdateInstallStatus.FAILED) {
          console.error('Le téléchargement de la mise à jour a échoué.');
        }
      },
    );
  }

  private async completeFlexibleUpdate(): Promise<void> {
    if (this.completingFlexibleUpdate) {
      return;
    }

    this.completingFlexibleUpdate = true;
    try {
      await AppUpdate.completeFlexibleUpdate();
    } catch (error) {
      this.completingFlexibleUpdate = false;
      throw error;
    }
  }

  private async removeFlexibleUpdateListener(): Promise<void> {
    const listener = this.flexibleUpdateListener;
    this.flexibleUpdateListener = undefined;
    await listener?.remove();
  }

  private logUpdateResult(code: AppUpdateResultCode): void {
    if (
      code === AppUpdateResultCode.FAILED ||
      code === AppUpdateResultCode.NOT_ALLOWED ||
      code === AppUpdateResultCode.INFO_MISSING
    ) {
      console.error('La mise à jour de l’application n’a pas pu démarrer :', code);
    }
  }
}
