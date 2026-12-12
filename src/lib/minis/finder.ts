/** Outil de l'accueil et des pages de type : quels modèles de la base correspondent au besoin, au budget et au poids porté. */
import { finden, type Kategorie } from '../engine';
import { T, eur, num, vers, EX, type L } from './_kit';
import { KAT_LABEL, MODELL_LINK } from './_modelle';
import type { MiniSpec } from '../mini-types';
const KATS: Kategorie[] = ['trekking', 'city', 'suv', 'emtb', 'lastenrad', 'spedelec'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Welches E-Bike passt zu Ihrem Alltag?', 'Which e-bike fits your everyday riding?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Budget ${eur(v.budget, l)}, ${num(v.last, l)} kg mit Gepäck`, `Example: budget ${eur(v.budget, l)}, ${num(v.last, l)} kg with luggage`),
  inputs: [
    { id: 'kat', label: T(l, 'Wofür vor allem?', 'Mainly for what?'), def: 0, choisir: T(l, 'Einsatz wählen', 'Choose a use'), decisif: true, options: KATS.map((k, i) => ({ value: String(i + 1), label: T(l, KAT_LABEL[k][0], KAT_LABEL[k][1]) })) },
    { id: 'budget', label: T(l, 'Ihr Budget (Preisempfehlung)', 'Your budget (list price)'), def: EX.upe, unit: '€', max: 30000, decisif: true, remember: 'ebikerechnen-upe' },
    { id: 'last', label: T(l, 'Ihr Gewicht mit Gepäck', 'Your weight with luggage'), def: EX.fahrer_kg + EX.gepaeck, unit: 'kg', max: 300, avance: true },
  ],
  run: (v) => {
    const kat = KATS[v.kat - 1];
    if (!kat) return { vide: true, head: ['', ''], rows: [] };
    const liste = finden(kat, v.budget, v.last);
    const passend = liste.filter((x) => x.imBudget && x.traegt !== false);
    const zeile = (x: (typeof liste)[number]): [string, string] => [x.m.name, `${T(l, 'ab', 'from')} ${eur(x.m.preis_ab, l)}${x.traegt === false ? T(l, ' · trägt Sie nicht', ' · too little payload') : ''}${!x.imBudget ? T(l, ' · über Budget', ' · over budget') : ''}`];
    const erstes = passend[0] ?? liste[0];
    return {
      head: [T(l, 'Modelle mit Datenblatt, die passen', 'Models with a data sheet that fit'), String(passend.length)],
      reponse: passend.length ? num(passend.length, l) : T(l, 'Keins im Budget', 'None within budget'),
      rows: liste.slice(0, 4).map(zeile),
      note: T(l, 'Nur Modelle mit geprüftem Datenblatt und freiem Foto auf dieser Website, keine Marktübersicht.', 'Only models with a checked data sheet and a free photo on this website, not a market survey.'),
      go: erstes ? [`${erstes.m.name} →`, MODELL_LINK(l, erstes.m.seite)] : undefined,
      ensuite: { texte: T(l, 'Rechnen Sie das passende Rad als Dienstrad: oft der günstigste Weg.', 'Work out the right bike as a company bike: often the cheapest route.'), lien: vers(l, 'dienstrad-rechner', 'Dienstrad-Rechner', 'Company bike calculator') },
    };
  },
  memeEnsuite: 'Le calcul Dienstrad vaut pour tout modèle trouvé ; le lien propre au modèle est dans `go`.',
});
