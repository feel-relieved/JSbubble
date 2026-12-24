import { describe, expect, it } from 'vitest';
import { formatResult } from '../src/formatResult.js';

describe('formatResult', () => {
  it.each([
    ['kilka liczb', [1, 3, 5, 9], 4, '1 3 5 9\nLiczba zamian: 4'],
    ['jedna liczba bez zamian', [7], 0, '7\nLiczba zamian: 0'],
    ['liczby ujemne', [-2, 0], 1, '-2 0\nLiczba zamian: 1'],
  ])('%s', (_opis, liczby, zamiany, tekst) => {
    expect(formatResult(liczby, zamiany)).toBe(tekst);
  });
});
