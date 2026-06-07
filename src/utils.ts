/**
 * Converts English GEDCOM date expressions (e.g., '12 MAY 2026', 'ABT 1910')
 * into formatted French strings (e.g., '12 mai 2026', 'vers 1910').
 */
export function formatGedcomDate(dateStr?: string): string {
  if (!dateStr) return '';
  const trimmed = dateStr.trim();
  
  const translations: Record<string, string> = {
    'JAN': 'janvier',
    'FEB': 'février',
    'MAR': 'mars',
    'APR': 'avril',
    'MAY': 'mai',
    'JUN': 'juin',
    'JUL': 'juillet',
    'AUG': 'août',
    'SEP': 'septembre',
    'OCT': 'octobre',
    'NOV': 'novembre',
    'DEC': 'décembre',
    'ABT': 'vers',
    'EST': 'estimé',
    'BEF': 'avant',
    'AFT': 'après'
  };

  return trimmed
    .split(/\s+/)
    .map((word) => {
      const upperWord = word.toUpperCase();
      if (translations[upperWord]) {
        return translations[upperWord];
      }
      // If it's a month with dot or other casing, check if we match
      const clearedWord = upperWord.replace(/[.]g/, '');
      if (translations[clearedWord]) {
        return translations[clearedWord];
      }
      return word;
    })
    .join(' ');
}
