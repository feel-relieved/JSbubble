/**
 * Składa tekst wyniku: posortowane liczby i liczba zamian w osobnych wierszach.
 */
export function formatResult(liczby, zamiany) {
  return `${liczby.join(' ')}\nLiczba zamian: ${zamiany}`;
}
