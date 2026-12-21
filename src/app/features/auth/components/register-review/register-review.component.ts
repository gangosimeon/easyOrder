import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface RegisterSummary {
  name: string;
  /** Numéro complet affiché, indicatif compris (ex. « +226 70123456 »). */
  phone: string;
  description: string;
  address: string;
  logo: string;
  coverColor: string;
}

/** Récapitulatif avant création du compte, avec un accès direct à chaque étape pour corriger. */
@Component({
  selector: 'app-register-review',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './register-review.component.html',
  styleUrl: './register-review.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterReviewComponent {
  readonly summary = input.required<RegisterSummary>();
  /** Index de l'étape à rouvrir. */
  readonly edit = output<number>();

  isImage(logo: string): boolean {
    return logo.startsWith('data:') || logo.startsWith('http');
  }
}
