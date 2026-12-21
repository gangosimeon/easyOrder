import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

/** Lien du pied de page : ancre de la page d'accueil, route interne ou lien externe. */
interface FooterLink {
  label: string;
  anchor?: string;
  route?: string;
  href?: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const SUPPORT_WHATSAPP = 'https://wa.me/22665704696';
const SUPPORT_EMAIL = 'jecreemaboutique@gmail.com';

@Component({
  selector: 'app-landing-footer',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './landing-footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './landing-footer.component.scss'
})
export class LandingFooterComponent {
  private router = inject(Router);

  readonly currentYear = new Date().getFullYear();

  /** Index de la rubrique dépliée sur mobile (-1 : aucune). */
  readonly openSection = signal(-1);

  readonly sections: FooterSection[] = [
    {
      title: 'Plateforme',
      links: [
        { label: 'Fonctionnalités',     anchor: 'features' },
        { label: 'Comment ça marche ?', anchor: 'how-it-works' },
        { label: 'Pour qui ?',          anchor: 'for-who' },
        { label: 'Questions fréquentes', anchor: 'faq' },
      ]
    },
    {
      title: 'Boutiques',
      links: [
        { label: 'Découvrir les boutiques', route: '/shops' },
        { label: 'Créer ma boutique',       route: '/register' },
        { label: 'Se connecter',            route: '/login' },
      ]
    },
  ];

  readonly contacts = [
    { icon: 'chat',     label: 'WhatsApp', value: '+226 65 70 46 96', href: SUPPORT_WHATSAPP, external: true },
    { icon: 'mail',     label: 'Email',    value: SUPPORT_EMAIL,      href: `mailto:${SUPPORT_EMAIL}`, external: false },
    { icon: 'schedule', label: 'Horaires', value: 'Lun – Sam : 8h – 20h', href: null, external: false },
  ];

  readonly whatsappUrl = SUPPORT_WHATSAPP;

  toggleSection(index: number): void {
    this.openSection.update(current => (current === index ? -1 : index));
  }

  goToAnchor(id: string, event: Event): void {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigate(['/'], { fragment: id });
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
