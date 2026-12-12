/** Outil de la page E-Bike-Akku : coût de l'électricité par charge, par an et par 100 km, au prix moyen Destatis. */
import { ladung, stromJahr } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet der Strom für mein E-Bike?', 'What does the electricity for my e-bike cost?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Akku mit ${num(v.wh, l)} Wh, ${num(v.km, l)} km pro Ladung, ${num(v.kmJahr, l)} km im Jahr`, `Example: ${num(v.wh, l)} Wh battery, ${num(v.km, l)} km per charge, ${num(v.kmJahr, l)} km a year`),
  inputs: [
    { id: 'wh', label: T(l, 'Akkukapazität', 'Battery capacity'), def: EX.akku_wh, unit: 'Wh', max: 3000, decisif: true, help: T(l, 'Steht auf dem Akku oder im Datenblatt.', 'Printed on the battery or in the data sheet.') },
    { id: 'km', label: T(l, 'So weit kommen Sie mit einer Ladung', 'How far you get on one charge'), def: EX.km_ladung, unit: 'km', max: 400, decisif: true },
    { id: 'kmJahr', label: T(l, 'Gefahrene Kilometer im Jahr', 'Kilometres ridden per year'), def: EX.km_jahr, unit: 'km', max: 30000 },
    { id: 'ct', label: T(l, 'Ihr Strompreis', 'Your electricity price'), def: P.energie.strompreis_ct, unit: 'ct/kWh', decimals: 2, max: 150, avance: true, help: T(l, `Durchschnitt privater Haushalte, ${P.energie.strompreis_stand}: ${num(P.energie.strompreis_ct, l, 2)} ct (Destatis)`, `Household average, ${P.energie.strompreis_stand_en}: ${num(P.energie.strompreis_ct, l, 2)} ct (Destatis)`) },
  ],
  run: (v) => {
    const s = stromJahr(v.kmJahr, v.wh, v.km, v.ct);
    return {
      head: [T(l, 'Strom im Jahr', 'Electricity per year'), eur(s.euro, l)],
      rows: [
        [T(l, 'Eine volle Ladung', 'One full charge'), eur(ladung(v.wh, v.ct), l, 2)],
        [T(l, 'Pro 100 km', 'Per 100 km'), eur(s.proKm * 100, l, 2)],
        [T(l, 'Ladungen im Jahr', 'Charges per year'), num(s.ladungen, l)],
      ],
      details: [[T(l, 'Verbrauch', 'Consumption'), `${num(s.whProKm, l, 1)} Wh/km`]],
      note: T(l, 'Ladeverluste des Netzteils sind nicht eingerechnet.', 'Charger losses are not included.'),
      sources: T(l, `Statistisches Bundesamt, Strompreis privater Haushalte ${P.energie.strompreis_stand}.`, `Federal Statistical Office, household electricity price, ${P.energie.strompreis_stand_en}.`),
      ensuite: { texte: T(l, 'Die Rechnung mit Wartung und Wertverlust: Kosten pro Kilometer über die Nutzungsdauer.', 'The full picture with maintenance and depreciation: cost per kilometre over the bike’s life.'), lien: vers(l, 'e-bike-guenstig', 'Kosten pro Kilometer', 'Cost per kilometre') },
    };
  },
  memeEnsuite: 'Le coût complet est l’étape logique après le seul coût de l’électricité, quel que soit le résultat.',
});
