import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface Step {
  icon: string;
  step: number;
  title: string;
  description: string;
}

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [MatIconModule, RouterLink],
  templateUrl: './how-it-works.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./how-it-works.component.scss']
})
export class HowItWorksComponent {
  readonly steps: Step[] = [
    {
      icon: 'storefront',
      step: 1,
      title: 'Créez votre boutique',
      description: 'Ajoutez votre logo, vos produits, vos prix et personnalisez votre boutique en quelques clics.'
    },
    {
      icon: 'link',
      step: 2,
      title: 'Obtenez votre lien',
      description: 'Recevez un lien unique pour votre boutique et partagez-le où vous voulez — WhatsApp, TikTok, Instagram.'
    },
    {
      icon: 'shopping_bag',
      step: 3,
      title: 'Recevez des commandes',
      description: 'Vos clients commandent directement et vous recevez les commandes facilement.'
    }
  ];
}
