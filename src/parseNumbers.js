/**
 * Zamienia tekst z liczbami całkowitymi rozdzielonymi białymi znakami na tablicę.
 * Zwraca `{ liczby }` albo `{ blad }` z komunikatem dla użytkownika.
 */
export function parseNumbers(tekst) {
  const elementy = tekst.trim().split(/\s+/).filter(Boolean);
  if (elementy.length === 0) return { blad: 'Wpisz co najmniej jedną liczbę.' };

  const liczby = [];
  for (const element of elementy) {
    if (!/^[+-]?\d+$/.test(element)) {
      return { blad: `„${element}” nie jest liczbą całkowitą.` };
    }

    const liczba = Number(element);
    if (!Number.isSafeInteger(liczba)) {
      return { blad: `Liczba „${element}” jest poza obsługiwanym zakresem.` };
    }
    liczby.push(liczba);
  }

  return { liczby };
}
