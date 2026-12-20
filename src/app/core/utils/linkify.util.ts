/** Morceau d'un texte saisi par un utilisateur : du texte brut, ou un lien http(s) vérifié. */
export interface TextSegment {
  text: string;
  /** Présent seulement pour un lien : URL absolue en http ou https. */
  url?: string;
}

const URL_PATTERN = /https?:\/\/[^\s<>"'`]+/g;

/**
 * Découpe un texte en morceaux texte / lien, pour un affichage par le template (interpolation et [href]) sans
 * jamais construire de HTML : le texte d'un utilisateur ne peut donc ni fermer un attribut ni injecter de balise
 * (faille XSS de l'ancien rendu par [innerHTML] + bypassSecurityTrustHtml).
 */
export function splitLinks(text: string | null | undefined): TextSegment[] {
  if (!text) return [];
  const segments: TextSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(URL_PATTERN)) {
    const start = match.index ?? 0;
    const candidate = match[0];
    if (start > last) segments.push({ text: text.slice(last, start) });
    segments.push(isHttpUrl(candidate) ? { text: candidate, url: candidate } : { text: candidate });
    last = start + candidate.length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}
