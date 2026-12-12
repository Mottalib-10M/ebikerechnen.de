/** Outil de la page E-Bike gebraucht : occasion contre neuf, avec une réserve pour une nouvelle batterie. */
import { gebrauchtVergleich } from '../engine';
import { T, eur, num, pct, vers, EX, ouiNon, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Lohnt sich das gebrauchte E-Bike?', 'Is the used e-bike worth it?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${num(v.alter, l)} Jahre altes Rad für ${eur(v.gebraucht, l)}, neu ${eur(v.neu, l)}`, `Example: ${num(v.alter, l)}-year-old bike for ${eur(v.gebraucht, l)}, new ${eur(v.neu, l)}`),
  inputs: [
    { id: 'gebraucht', label: T(l, 'Angebotspreis gebraucht', 'Asking price, used'), def: EX.gebraucht_preis, unit: '€', max: 20000, decisif: true },
    { id: 'neu', label: T(l, 'Preis eines vergleichbaren neuen Rads', 'Price of a comparable new bike'), def: EX.upe, unit: '€', max: 20000, decisif: true },
    { id: 'alter', label: T(l, 'Alter des Gebrauchten', 'Age of the used bike'), def: EX['gebraucht.alter'], unit: T(l, 'Jahre', 'years'), max: 20, decisif: true },
    { id: 'akku', label: T(l, 'Einen neuen Akku mit einrechnen?', 'Include a new battery in the sum?'), def: 1, options: ouiNon(l), decisif: true, help: T(l, 'Bei einem Rad, das schon einige Jahre alt ist, sicherer mit Ja.', 'For a bike that is already a few years old, Yes is the safer choice.') },
    { id: 'akkuPreis', label: T(l, 'Preis eines Ersatzakkus', 'Price of a replacement battery'), def: EX.akku_ersatz, unit: '€', max: 3000, avance: true, help: T(l, 'Beim Händler oder Hersteller für genau dieses Modell erfragen.', 'Ask the dealer or manufacturer for this exact model.') },
    { id: 'jahre', label: T(l, 'Gesamte Nutzungsdauer, die Sie erwarten', 'Total service life you expect'), def: EX.jahre, unit: T(l, 'Jahre', 'years'), max: 20, avance: true },
  ],
  run: (v) => {
    const g = gebrauchtVergleich({ neu: v.neu, gebraucht: v.gebraucht, alter: v.alter, nutzungJahre: v.jahre, akkuErsatz: v.akkuPreis, akkuNoetig: v.akku === 1 });
    const besser = g.proJahrGebraucht < g.proJahrNeu;
    return {
      verdict: true,
      reponse: besser ? T(l, 'Ja, günstiger pro Jahr als neu', 'Yes, cheaper per year than new') : T(l, 'Nein, neu ist pro Jahr günstiger', 'No, new is cheaper per year'),
      ton: besser ? 'favorable' : 'defavorable',
      head: [T(l, 'Gebraucht pro verbleibendem Jahr', 'Used, per remaining year'), eur(g.proJahrGebraucht, l)],
      rows: [[T(l, 'Neu pro Jahr', 'New, per year'), eur(g.proJahrNeu, l)], [v.akku === 1 ? T(l, 'Gebraucht insgesamt, mit neuem Akku', 'Used in total, with a new battery') : T(l, 'Gebraucht insgesamt, ohne neuen Akku', 'Used in total, without a new battery'), eur(g.gebrauchtGesamt, l)], [T(l, 'Abschlag gegenüber neu', 'Discount compared with new'), pct(g.abschlag, l, 0)]],
      note: T(l, `Angenommen: ein E-Bike hält ${num(v.jahre, l)} Jahre. Bei ${num(v.alter, l)} Jahren Alter bleiben ${num(g.restJahre, l)} Jahre (änderbar unter „Genauer rechnen“).`, `Assumed: an e-bike lasts ${num(v.jahre, l)} years. At ${num(v.alter, l)} years old, ${num(g.restJahre, l)} years remain (change it under “Refine the result”).`),
      ensuite: besser ? { texte: T(l, 'Lassen Sie sich Rechnung, Akku-Diagnose und Rahmennummer zeigen.', 'Ask to see the invoice, a battery diagnosis and the frame number.'), lien: vers(l, 'e-bike-akku', 'Was der Akku kostet', 'What the battery costs') }
        : { texte: T(l, 'Verhandeln Sie den Preis oder lassen Sie den Akku beim Händler auslesen, bevor Sie zahlen.', 'Negotiate the price or have the battery read out by a dealer before you pay.'), lien: vers(l, 'e-bike-akku', 'Was der Akku kostet', 'What the battery costs') },
    };
  },
});
