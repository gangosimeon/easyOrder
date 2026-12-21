import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export interface StepDefinition {
  title: string;
  /** Libellé court affiché sous la pastille (ordinateur). */
  shortTitle: string;
  icon: string;
}

/**
 * Indicateur de progression d'un formulaire en plusieurs étapes. Une étape déjà atteinte est cliquable ;
 * le parent décide si l'on peut s'y rendre (`select`).
 */
@Component({
  selector: 'app-form-stepper',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './form-stepper.component.html',
  styleUrl: './form-stepper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormStepperComponent {
  readonly steps    = input.required<readonly StepDefinition[]>();
  readonly current  = input.required<number>();
  /** Étape la plus avancée déjà atteinte. */
  readonly reached  = input<number>(0);
  readonly select   = output<number>();

  readonly progress = computed(() => {
    const count = this.steps().length;
    return count > 1 ? (this.current() / (count - 1)) * 100 : 100;
  });
}
