import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { passwordStrength } from './password-strength';

/** Jauge de robustesse du mot de passe (4 segments + libellé). */
@Component({
  selector: 'app-password-strength',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (strength().level > 0) {
      <div class="ps" [attr.data-level]="strength().level">
        <div class="ps-bars" aria-hidden="true">
          @for (i of segments; track i) {
            <span class="ps-bar" [class.on]="i <= strength().level"></span>
          }
        </div>
        <span class="ps-label" aria-live="polite">Robustesse : <strong>{{ strength().label }}</strong></span>
      </div>
      <p class="ps-tip">Conseil : 8 caractères ou plus, avec majuscules, chiffres et symboles.</p>
    }
  `,
  styles: [`
    :host { display: block; }
    .ps { display: flex; align-items: center; gap: 12px; }
    .ps-bars { flex: 1; display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
    .ps-bar { height: 5px; border-radius: 3px; background: #E3ECE8; transition: background .2s ease; }
    .ps-label { font-size: 12.5px; color: var(--text-secondary); white-space: nowrap; }
    .ps-tip { margin: 6px 0 0; font-size: 12px; color: var(--text-muted); }
    [data-level="1"] .ps-bar.on { background: #E53935; }
    [data-level="2"] .ps-bar.on { background: #FB8C00; }
    [data-level="3"] .ps-bar.on { background: #43A047; }
    [data-level="4"] .ps-bar.on { background: #00805F; }
  `],
})
export class PasswordStrengthComponent {
  readonly password = input<string | null | undefined>('');
  readonly strength = computed(() => passwordStrength(this.password()));
  readonly segments = [1, 2, 3, 4];
}
