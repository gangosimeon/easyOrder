import { Component, HostListener, signal, inject, effect, ChangeDetectionStrategy, OnDestroy, DOCUMENT } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

interface MenuItem {
  id: string;
  label: string;
  desc: string;
  icon: string;
}

@Component({
  selector: 'app-landing-nav',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './landing-nav.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './landing-nav.component.scss'
})
export class LandingNavComponent implements OnDestroy {
  private router = inject(Router);
  private document = inject(DOCUMENT);
  menuOpen  = signal(false);
  scrolled  = signal(false);
  activeTab = signal<string>('');

  /** Entrées du menu mobile. */
  readonly menuItems: MenuItem[] = [
    { id: 'features',     label: 'Fonctionnalités',     desc: 'Tout ce que la plateforme vous offre', icon: 'auto_awesome' },
    { id: 'how-it-works', label: 'Comment ça marche ?', desc: 'Votre boutique en quelques étapes',     icon: 'route' },
    { id: 'for-who',      label: 'Ressources',          desc: 'Pour qui et comment en profiter',       icon: 'menu_book' },
    { id: 'faq',          label: 'FAQ',                 desc: 'Les réponses à vos questions',          icon: 'help_outline' },
    { id: 'shops',        label: 'Boutiques',           desc: 'Découvrir les boutiques en ligne',      icon: 'storefront' },
  ];

  constructor() {
    const fromUrl     = this.router.url.startsWith('/shops') ? 'shops' : '';
    const fromStorage = sessionStorage.getItem('landing_active_tab') ?? '';
    const initial     = fromUrl || fromStorage;
    this.activeTab.set(initial);
    if (fromUrl) sessionStorage.setItem('landing_active_tab', 'shops');

    // Bloque le défilement de la page tant que le menu est ouvert.
    effect(() => {
      this.document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });
  }

  ngOnDestroy(): void {
    this.document.body.style.overflow = '';
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) this.closeMenu();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.menuOpen() && window.innerWidth >= 768) this.closeMenu();
  }

  toggleMenu(): void { this.menuOpen.update(v => !v); }
  closeMenu(): void  { this.menuOpen.set(false); }

  scrollTo(id: string): void {
    this.closeMenu();
    this.activeTab.set(id);
    sessionStorage.setItem('landing_active_tab', id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigate(['/'], { fragment: id });
    }
  }

  goToShops(): void {
    this.closeMenu();
    this.activeTab.set('shops');
    sessionStorage.setItem('landing_active_tab', 'shops');
    setTimeout(() => this.router.navigate(['/shops']));
  }
}
