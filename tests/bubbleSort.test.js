import { describe, expect, it } from 'vitest';
import { bubbleSort } from '../src/bubbleSort.js';

describe('bubbleSort', () => {
  it.each([
    ['przykład z issue', [5, 3, 9, 1], [1, 3, 5, 9], 4],
    ['pusta tablica', [], [], 0],
    ['jeden element', [7], [7], 0],
    ['już posortowana', [1, 2, 3, 4], [1, 2, 3, 4], 0],
    ['odwrócona', [4, 3, 2, 1], [1, 2, 3, 4], 6],
    ['powtórzenia', [2, 1, 2, 1], [1, 1, 2, 2], 3],
    ['same równe', [3, 3, 3], [3, 3, 3], 0],
    ['liczby ujemne i wielocyfrowe', [10, -2, 9, 0], [-2, 0, 9, 10], 4],
  ])('%s', (_opis, liczby, oczekiwane, zamiany) => {
    expect(bubbleSort(liczby)).toBe(zamiany);
    // Sprawdzamy tę samą tablicę, więc test pilnuje też sortowania w miejscu.
    expect(liczby).toEqual(oczekiwane);
  });

  it('kończy po jednym przebiegu, gdy nie było zamiany', () => {
    const odczyty = new Map();
    const liczby = new Proxy([1, 2, 3, 4, 5], {
      get(cel, klucz) {
        odczyty.set(klucz, (odczyty.get(klucz) ?? 0) + 1);
        return cel[klucz];
      },
    });

    bubbleSort(liczby);

    // Pierwszy element jest porównywany raz w każdym przebiegu.
    expect(odczyty.get('0')).toBe(1);
  });
});
