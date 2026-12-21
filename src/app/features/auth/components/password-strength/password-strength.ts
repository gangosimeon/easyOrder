export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;

export interface PasswordStrength {
  /** 0 : vide ; 1 : faible ; 2 : moyen ; 3 : bon ; 4 : excellent. */
  level: PasswordStrengthLevel;
  label: string;
}

const LABELS: Record<PasswordStrengthLevel, string> = {
  0: '',
  1: 'Faible',
  2: 'Moyen',
  3: 'Bon',
  4: 'Excellent',
};

/**
 * Indication de robustesse, purement informative : la règle d'acceptation reste celle du formulaire et du
 * serveur (6 caractères minimum). Un mot de passe sous ce minimum est toujours « faible ».
 */
export function passwordStrength(password: string | null | undefined): PasswordStrength {
  const value = password ?? '';
  if (!value) return { level: 0, label: LABELS[0] };
  if (value.length < 6) return { level: 1, label: LABELS[1] };

  let points = 0;
  if (value.length >= 8) points++;
  if (value.length >= 12) points++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points++;
  if (/\d/.test(value)) points++;
  if (/[^A-Za-z0-9]/.test(value)) points++;

  const level: PasswordStrengthLevel = points <= 1 ? 1 : points === 2 ? 2 : points === 3 ? 3 : 4;
  return { level, label: LABELS[level] };
}
