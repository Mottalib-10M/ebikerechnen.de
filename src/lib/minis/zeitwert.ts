/** Outil de la page E-Bike-Versicherung : ce qu'un contrat au Zeitwert rembourse encore après n années, contre le Neuwert. */
import { zeitwert } from '../engine';
import { T, eur, num, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Neuwert oder Zeitwert: was zahlt die Versicherung nach einem Diebstahl?', 'New value or current value: what does insurance pay after a theft?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Rad für ${eur(v.preis, l)}, nach ${num(v.jahre, l)} Jahren gestohlen, ${num(v.verlust, l)} % Wertverlust im Jahr`, `Example: bike for ${eur(v.preis, l)}, stolen after ${num(v.jahre, l)} years, ${num(v.verlust, l)}% loss in value per year`),
  inputs: [
    { id: 'preis', label: T(l, 'Kaufpreis', 'Purchase price'), def: EX.upe, unit: '€', max: 20000, decisif: true, remember: 'ebikerechnen-upe' },
    { id: 'jahre', label: T(l, 'Diebstahl nach', 'Theft after'), def: EX['zeitwert.jahre'], unit: T(l, 'Jahren', 'years'), max: 15, decisif: true },
    { id: 'verlust', label: T(l, 'Wertverlust pro Jahr (Annahme)', 'Loss in value per year (assumption)'), def: EX.zeitwert_verlust, unit: '%', max: 60, decisif: true, help: T(l, 'Wie stark der Versicherer abschreibt, steht in den Bedingungen.', 'How much the insurer deducts is set out in the policy terms.') },
  ],
  run: (v) => {
    const z = zeitwert(v.preis, v.verlust, v.jahre);
    return {
      head: [T(l, 'Bei Zeitwert erstattet', 'Paid at current value'), eur(z, l)],
      rows: [[T(l, 'Bei Neuwert erstattet', 'Paid at new value'), eur(v.preis, l)], [T(l, 'Unterschied', 'Difference'), eur(v.preis - z, l)]],
      note: T(l, 'Ohne Selbstbeteiligung und ohne Höchstsummen der Hausratversicherung.', 'Before any excess and household insurance limits.'),
      ensuite: { texte: T(l, 'Fragen Sie nach Neuwertentschädigung und danach, ob das Rad nachts im Freien versichert ist.', 'Ask for new-value cover and whether the bike is insured outdoors at night.'), lien: vers(l, 's-pedelec', 'S-Pedelec: Kennzeichen-Pflicht', 'S-Pedelec: insurance plate rule') },
    };
  },
  memeEnsuite: 'Les deux questions à poser à l’assureur valent pour tout montant.',
});
