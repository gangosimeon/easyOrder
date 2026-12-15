
import { Injectable } from '@angular/core';
import {
    Capacitor,
    SystemBars,
    SystemBarsStyle,
    SystemBarType
} from '@capacitor/core';
import { StatusBar } from '@capacitor/status-bar';
import { EdgeToEdge } from '@capawesome/capacitor-android-edge-to-edge-support';
@Injectable({
    providedIn: 'root'
})
export class StatusBarService {

    async setPublicPageStatusBar(): Promise<void> {
        if (!Capacitor.isNativePlatform()) {
            return;
        }

        try {
            await StatusBar.show();

            // Icônes sombres sur la barre supérieure blanche
            await SystemBars.setStyle({
                style: SystemBarsStyle.Light,
                bar: SystemBarType.StatusBar
            });

            // Icônes sombres sur la barre inférieure blanche
            await SystemBars.setStyle({
                style: SystemBarsStyle.Light,
                bar: SystemBarType.NavigationBar
            });

            // Fonds réellement blancs sur Android
            if (Capacitor.getPlatform() === 'android') {
                await EdgeToEdge.setStatusBarColor({
                    color: '#FFFFFF'
                });

                await EdgeToEdge.setNavigationBarColor({
                    color: '#FFFFFF'
                });
            }

            const info = await StatusBar.getInfo();

            document.documentElement.style.setProperty(
                '--statusbar-inset',
                `${info.height}px`
            );

        } catch (error) {
            console.error('Erreur StatusBar publique :', error);
        }
    }

    async setTheme(color: string): Promise<void> {
        if (!Capacitor.isNativePlatform()) {
            return;
        }

        document.documentElement.style.setProperty(
            '--cover-color',
            color
        );
        if (Capacitor.getPlatform() === 'android') {
            await EdgeToEdge.setStatusBarColor({
                color
            });

            await EdgeToEdge.setNavigationBarColor({
                color
            });
        }
        const style = this.isDarkColor(color)
            ? SystemBarsStyle.Dark
            : SystemBarsStyle.Light;

        try {
            await SystemBars.setStyle({
                style,
                bar: SystemBarType.StatusBar
            });

            await SystemBars.setStyle({
                style,
                bar: SystemBarType.NavigationBar
            });

        } catch (error) {
            console.error('Erreur StatusBar :', error);
        }
    }

    private isDarkColor(hex: string): boolean {
        const color = hex.replace('#', '');

        if (!/^[0-9a-fA-F]{6}$/.test(color)) {
            return true;
        }

        const r = parseInt(color.substring(0, 2), 16);
        const g = parseInt(color.substring(2, 4), 16);
        const b = parseInt(color.substring(4, 6), 16);

        const luminance =
            (0.299 * r) +
            (0.587 * g) +
            (0.114 * b);

        return luminance < 150;
    }
}
