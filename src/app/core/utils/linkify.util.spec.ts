import { splitLinks } from './linkify.util';

/** Rendu des messages d'annonce : liens cliquables sans HTML construit à la main (XSS). */
describe('splitLinks', () => {
  it('texte sans lien : un seul morceau texte ; vide ou absent : aucun morceau', () => {
    expect(splitLinks('Promo ce week-end')).toEqual([{ text: 'Promo ce week-end' }]);
    expect(splitLinks('')).toEqual([]);
    expect(splitLinks(undefined)).toEqual([]);
  });

  it('isole les liens http(s) du texte qui les entoure, sauts de ligne conservés', () => {
    expect(splitLinks('Voir https://exemple.com/promo\net http://a.bf')).toEqual([
      { text: 'Voir ' },
      { text: 'https://exemple.com/promo', url: 'https://exemple.com/promo' },
      { text: '\net ' },
      { text: 'http://a.bf', url: 'http://a.bf' },
    ]);
  });

  it('un guillemet ne prolonge pas le lien : impossible de sortir de l\'attribut href', () => {
    const segments = splitLinks('https://x"onmouseover="alert(1)"');
    expect(segments[0]).toEqual({ text: 'https://x', url: 'https://x' });
    expect(segments.slice(1).every(s => s.url === undefined)).toBe(true);
    expect(segments.map(s => s.text).join('')).toBe('https://x"onmouseover="alert(1)"');
  });

  it('balises et javascript: restent du texte, jamais des liens', () => {
    expect(splitLinks('<img src=x onerror=alert(1)> javascript:alert(1)')).toEqual([
      { text: '<img src=x onerror=alert(1)> javascript:alert(1)' },
    ]);
  });
});
