import { passwordStrength } from './password-strength';

/** Jauge informative de robustesse du mot de passe (inscription). */
describe('passwordStrength', () => {
  it('vide : aucun niveau ; sous le minimum de 6 caractères : toujours faible', () => {
    expect(passwordStrength('')).toEqual({ level: 0, label: '' });
    expect(passwordStrength(null).level).toBe(0);
    expect(passwordStrength('Ab1!').level).toBe(1);
  });

  it('monte avec la longueur et la variété des caractères', () => {
    expect(passwordStrength('abcdef').label).toBe('Faible');
    expect(passwordStrength('abcdefg1').label).toBe('Moyen');
    expect(passwordStrength('Abcdefg1').label).toBe('Bon');
    expect(passwordStrength('Abcdefgh1234!').label).toBe('Excellent');
  });
});
