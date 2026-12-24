import { bubbleSort } from './bubbleSort.js';
import { formatResult } from './formatResult.js';
import { parseNumbers } from './parseNumbers.js';

const pole = document.querySelector('#liczby');
const wynik = document.querySelector('#wynik');
const komunikat = document.querySelector('#komunikat');

document.querySelector('#wersja').textContent = __APP_VERSION__;

document.querySelector('#formularz').addEventListener('submit', (zdarzenie) => {
  zdarzenie.preventDefault();
  wynik.textContent = '';
  komunikat.textContent = '';

  const { liczby, blad } = parseNumbers(pole.value);
  if (blad) {
    komunikat.textContent = blad;
    return;
  }

  const zamiany = bubbleSort(liczby);
  wynik.textContent = formatResult(liczby, zamiany);
});
