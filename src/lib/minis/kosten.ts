/** Outil de la page E-Bike günstig : coût par mois et par kilomètre sur la durée d'usage (prix, revente, entretien, électricité). */
import { gesamtkosten } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet ein E-Bike wirklich, pro Monat und Kilometer?', 'What does an e-bike really cost, per month and per kilometre?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${eur(v.preis, l)} Kaufpreis, ${num(v.jahre, l)} Jahre, ${num(v.kmJahr, l)} km im Jahr`, `Example: ${eur(v.preis, l)} purchase price, ${num(v.jahre, l)} years, ${num(v.kmJahr, l)} km a year`),
  inputs: [
    { id: 'preis', label: T(l, 'Kaufpreis', 'Purchase price'), def: EX.upe, unit: '€', max: 20000, decisif: true, remember: 'ebikerechnen-upe' },
    { id: 'jahre', label: T(l, 'So lange wollen Sie es fahren', 'How long you plan to ride it'), def: EX.jahre, unit: T(l, 'Jahre', 'years'), max: 20, decisif: true },
    { id: 'kmJahr', label: T(l, 'Kilometer im Jahr', 'Kilometres per year'), def: EX.km_jahr, unit: 'km', max: 30000, decisif: true },
    { id: 'restwert', label: T(l, 'Erwarteter Verkaufserlös am Ende', 'Expected resale value at the end'), def: 0, unit: '€', max: 20000, avance: true, help: T(l, 'Ihre Schätzung; 0, wenn Sie das Rad bis zum Ende fahren.', 'Your estimate; 0 if you ride it until it is worn out.') },
    { id: 'wartung', label: T(l, 'Wartung und Verschleiß im Jahr', 'Servicing and wear per year'), def: EX.wartung, unit: '€', max: 3000, avance: true, help: T(l, 'Ihre Annahme: Inspektion, Reifen, Kette, Bremsbeläge.', 'Your assumption: service, tyres, chain, brake pads.') },
    { id: 'wh', label: T(l, 'Akku', 'Battery'), def: EX.akku_wh, unit: 'Wh', max: 3000, avance: true },
    { id: 'kmLadung', label: T(l, 'Kilometer pro Ladung', 'Kilometres per charge'), def: EX.km_ladung, unit: 'km', max: 400, avance: true },
  ],
  run: (v) => {
    const g = gesamtkosten({ preis: v.preis, jahre: v.jahre, restwert: v.restwert, wartung: v.wartung, kmJahr: v.kmJahr, wh: v.wh, kmLadung: v.kmLadung });
    return {
      head: [T(l, 'Kosten pro Monat', 'Cost per month'), eur(g.monat, l)],
      rows: [[T(l, 'Pro Kilometer', 'Per kilometre'), eur(g.proKm, l, 2)], [T(l, 'Wertverlust gesamt', 'Total depreciation'), eur(g.wertverlust, l)], [T(l, 'Strom im Jahr', 'Electricity per year'), eur(g.strom, l)]],
      sources: T(l, `Strompreis: Statistisches Bundesamt, ${P.energie.strompreis_stand}. Wartung und Verkaufserlös: Ihre Angaben.`, `Electricity: Federal Statistical Office, ${P.energie.strompreis_stand_en}. Servicing and resale value: your figures.`),
      ensuite: { texte: T(l, 'Ein Gebrauchtrad senkt den Wertverlust, kann aber einen neuen Akku brauchen.', 'A used bike cuts depreciation but may need a new battery.'), lien: vers(l, 'e-bike-gebraucht', 'Gebraucht gegen neu rechnen', 'Compare used and new') },
    };
  },
  memeEnsuite: 'La comparaison avec l’occasion est la question suivante pour tout budget.',
});
