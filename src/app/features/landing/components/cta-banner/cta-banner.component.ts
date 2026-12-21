import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './cta-banner.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './cta-banner.component.scss'
})
export class CtaBannerComponent {
  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
