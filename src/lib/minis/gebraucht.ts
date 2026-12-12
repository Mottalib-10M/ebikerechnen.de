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
    { id: 'jahre', label: T(l, 'Gesamte Nutzungsdauer, die Sie erwarten', 'Total service life you expect'), def: EX.jahre, unit: T(l, 'Jahre', 'years'), max: 20, decisif: true, help: T(l, 'Annahme: so lange hält ein E-Bike insgesamt. Davon hängt ab, wie viele Jahre das Gebrauchte noch fährt.', 'Assumption: how long an e-bike lasts in total. It sets how many years the used bike has left.') },
  ],
  run: (v) => {
    const g = gebrauchtVergleich({ neu: v.neu, gebraucht: v.gebraucht, alter: v.alter, nutzungJahre: v.jahre, akkuErsatz: v.akkuPreis, akkuNoetig: v.akku === 1 });
    const besser = g.proJahrGebraucht < g.proJahrNeu;
    return {
      verdict: true,
      reponse: besser ? T(l, `Ja, pro Jahr Nutzung günstiger als neu`, `Yes, cheaper per year of use than new`) : T(l, `Nein, pro Jahr Nutzung ist neu günstiger`, `No, new is cheaper per year of use`),
      ton: besser ? 'favorable' : 'defavorable',
      head: [T(l, `Gebraucht pro Jahr (${eur(g.gebrauchtGesamt, l)} für ${num(g.restJahre, l)} verbleibende Jahre)`, `Used, per year (${eur(g.gebrauchtGesamt, l)} for ${num(g.restJahre, l)} remaining years)`), eur(g.proJahrGebraucht, l)],
      rows: [
        [T(l, `Neu pro Jahr (${eur(v.neu, l)} für ${num(v.jahre, l)} Jahre)`, `New, per year (${eur(v.neu, l)} for ${num(v.jahre, l)} years)`), eur(g.proJahrNeu, l)],
        [T(l, 'Gebraucht lohnt sich bis zu einem Preis von', 'Used pays off up to a price of'), g.hoechstpreis > 0 ? eur(g.hoechstpreis, l) : T(l, 'zu keinem Preis', 'at no price')],
        [v.akku === 1 ? T(l, 'Darin: neuer Akku', 'Included: new battery') : T(l, 'Abschlag gegenüber neu', 'Discount compared with new'), v.akku === 1 ? eur(v.akkuPreis, l) : pct(g.abschlag, l, 0)],
      ],
      note: T(l, `Neu kostet mehr, hält aber länger: Verglichen wird, was ein Jahr Fahren kostet.`, `New costs more but lasts longer: the comparison is the cost of one year of riding.`),
      ensuite: besser ? { texte: T(l, 'Lassen Sie sich Rechnung, Akku-Diagnose und Rahmennummer zeigen.', 'Ask to see the invoice, a battery diagnosis and the frame number.'), lien: vers(l, 'e-bike-akku', 'Was der Akku kostet', 'What the battery costs') }
        : { texte: g.hoechstpreis > 0 ? T(l, `Bieten Sie höchstens ${eur(g.hoechstpreis, l)} und lassen Sie den Akku beim Händler auslesen, bevor Sie zahlen.`, `Offer at most ${eur(g.hoechstpreis, l)} and have the battery read out by a dealer before you pay.`) : T(l, 'Bei diesem Alter lohnt sich ein neues Rad mehr.', 'At this age a new bike is the better buy.'), lien: vers(l, 'e-bike-akku', 'Was der Akku kostet', 'What the battery costs') },
    };
  },
});
