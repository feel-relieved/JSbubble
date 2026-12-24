/**
 * Sortuje tablicę liczb rosnąco, w miejscu, i zwraca liczbę wykonanych zamian.
 */
export function bubbleSort(liczby) {
  let zamiany = 0;

  for (let koniec = liczby.length - 1; koniec > 0; koniec--) {
    let bylaZamiana = false;

    for (let i = 0; i < koniec; i++) {
      const lewa = liczby[i];
      const prawa = liczby[i + 1];
      if (lewa > prawa) {
        liczby[i] = prawa;
        liczby[i + 1] = lewa;
        zamiany++;
        bylaZamiana = true;
      }
    }

    if (!bylaZamiana) break;
  }

  return zamiany;
}
