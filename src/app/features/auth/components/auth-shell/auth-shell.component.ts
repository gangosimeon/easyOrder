import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LandingNavComponent } from '../../../landing/components/landing-nav/landing-nav.component';
import { InstallPromptComponent } from '../../../../shared/install-prompt/install-prompt.component';

/**
 * Gabarit commun des pages Connexion et Inscription : panneau de marque (vert, formes arrondies) à gauche sur
 * ordinateur, en-tête compact sur mobile, et le formulaire de la page projeté à droite.
 */
@Component({
  selector: 'app-auth-shell',
  standalone: true,
  imports: [RouterLink, LandingNavComponent, InstallPromptComponent],
  templateUrl: './auth-shell.component.html',
  styleUrl: './auth-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthShellComponent {
  readonly panelTitle    = input.required<string>();
  readonly panelText     = input.required<string>();
  /** Lien vers l'autre page d'authentification, proposé dans le panneau (ordinateur et tablette). */
  readonly ctaQuestion   = input<string>('');
  readonly ctaLabel      = input<string>('');
  readonly ctaLink       = input<string>('');
}
