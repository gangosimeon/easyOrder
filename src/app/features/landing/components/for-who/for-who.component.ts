import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

interface Profile {
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-for-who',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './for-who.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './for-who.component.scss'
})
export class ForWhoComponent {
  readonly profiles: Profile[] = [
    { icon: 'smartphone',    title: 'Vendeurs WhatsApp',        description: 'Transformez vos groupes WhatsApp en véritable boutique professionnelle.',  color: '#25D366' },
    { icon: 'storefront',    title: 'Commerçants locaux',       description: 'Digitalisez votre commerce et touchez des clients bien au-delà du quartier.', color: '#F59E0B' },
    { icon: 'school',        title: 'Étudiants entrepreneurs',  description: 'Lancez votre activité sans capital et vendez depuis votre téléphone.',          color: '#3B82F6' },
    { icon: 'music_note',    title: 'Influenceurs TikTok',       description: 'Monétisez votre communauté avec une boutique liée à votre profil TikTok.',      color: '#010101' },
    { icon: 'photo_camera',  title: 'Boutiques Instagram',       description: 'Un lien en bio qui dirige vos abonnés vers une boutique complète.',     color: '#E1306C' },
    { icon: 'business',      title: 'PME & Marques',            description: 'Une solution simple et abordable pour vendre en ligne sans technicité.',  color: '#5B21B6' },
  ];
}
