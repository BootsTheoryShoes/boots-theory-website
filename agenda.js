// BOOTS THEORY — TECHNISCHE WEERGAVE VAN DE MARKTAGENDA
// Dit bestand hoef je niet aan te passen. Wijzig markten.js voor nieuwe markten.
(function () {
  'use strict';

  const agenda = window.bootsTheoryAgenda;
  const intro = document.getElementById('markt-intro');
  const lijst = document.getElementById('markt-lijst');
  const opmerking = document.getElementById('markt-opmerking');
  if (!intro || !lijst || !opmerking) return;

  if (!agenda || !Array.isArray(agenda.markten)) {
    intro.textContent = 'De marktagenda is momenteel niet beschikbaar.';
    return;
  }

  intro.textContent = agenda.introductie || '';
  opmerking.textContent = agenda.opmerking || '';
  opmerking.hidden = !agenda.opmerking;

  if (agenda.markten.length === 0) {
    const item = document.createElement('li');
    item.textContent = 'Er zijn op dit moment geen markten aangekondigd.';
    lijst.appendChild(item);
    return;
  }

  for (const markt of agenda.markten) {
    const item = document.createElement('li');
    item.className = 'market-row';

    const datum = document.createElement('strong');
    datum.textContent = markt.datum || 'Datum volgt';

    const beschrijving = document.createElement('span');
    const naam = (markt.naam || '').trim();
    const locatie = (markt.locatie || '').trim();
    beschrijving.textContent = [naam, locatie].filter(Boolean).join(' — ');

    item.append(datum, beschrijving);
    lijst.appendChild(item);
  }
})();
