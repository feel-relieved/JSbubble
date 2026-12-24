import { describe, expect, it } from 'vitest';
import { parseNumbers } from '../src/parseNumbers.js';

describe('parseNumbers', () => {
  it.each([
    ['5 3 9 1', [5, 3, 9, 1]],
    ['7', [7]],
    ['-4 0 12', [-4, 0, 12]],
    ['+5 -3', [5, -3]],
    ['  5   3\n9\t1  ', [5, 3, 9, 1]],
  ])('zamienia %j na liczby', (tekst, liczby) => {
    expect(parseNumbers(tekst)).toEqual({ liczby });
  });

  it.each(['', '   ', '\n\t'])('dla pustego pola %j prosi o wpisanie liczby', (tekst) => {
    expect(parseNumbers(tekst)).toEqual({ blad: 'Wpisz co najmniej jedną liczbę.' });
  });

  it.each([
    ['abc', 'abc'],
    ['5 x 3', 'x'],
    ['3.5', '3.5'],
    ['3,5', '3,5'],
    ['1e3', '1e3'],
    ['5 -', '-'],
    ['+', '+'],
    ['+-5', '+-5'],
  ])('odrzuca %j', (tekst, element) => {
    expect(parseNumbers(tekst)).toEqual({ blad: `„${element}” nie jest liczbą całkowitą.` });
  });

  it('odrzuca liczbę, której JavaScript nie zapisze dokładnie', () => {
    expect(parseNumbers('1 9007199254740993')).toEqual({
      blad: 'Liczba „9007199254740993” jest poza obsługiwanym zakresem.',
    });
  });
});
