/** Outil de la page Lastenrad : enfants et courses dans la charge utile d'un vélo cargo de la base. */
import { zuladung } from '../engine';
import { T, num, vers, EX, type L } from './_kit';
import { MODELL_IN, modellNr, MODELL_LINK, FAHRER_IN } from './_modelle';
import { MODELLE } from '../engine';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Passen Kinder und Einkauf aufs Lastenrad?', 'Will children and shopping fit on the cargo bike?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${num(v.fahrer, l)} kg Fahrerin, zwei Kinder mit zusammen ${num(v.kinderkg, l)} kg`, `Example: ${num(v.fahrer, l)} kg rider, two children weighing ${num(v.kinderkg, l)} kg together`),
  inputs: [
    MODELL_IN(l, 'modell', T(l, 'Lastenrad', 'Cargo bike'), (k) => k.includes('lastenrad'), MODELLE.findIndex((m) => m.id === 'urban-arrow-family') + 1),
    FAHRER_IN(l),
    { id: 'kinderkg', label: T(l, 'Kinder zusammen', 'Children together'), def: EX.kinderkg, unit: 'kg', max: 150, decisif: true },
    { id: 'einkauf', label: T(l, 'Einkauf, Taschen, Sitze', 'Shopping, bags, seats'), def: EX.gepaeck, unit: 'kg', max: 150 },
  ],
  run: (v) => {
    const m = modellNr(v.modell);
    if (!m) return { vide: true, head: ['', ''], rows: [] };
    const z = zuladung(m, v.fahrer, v.kinderkg + v.einkauf);
    if (z.ok === null) return { verdict: true, reponse: T(l, 'Nicht im Datenblatt', 'Not in the data sheet'), ton: 'attention', head: ['', ''], rows: [], ensuite: { texte: T(l, 'Fragen Sie den Hersteller nach dem zulässigen Gesamtgewicht.', 'Ask the manufacturer for the permissible total weight.'), lien: [`${m.name} →`, MODELL_LINK(l, m.seite)] } };
    return {
      verdict: true,
      head: [T(l, 'Reserve bis zum zulässigen Gesamtgewicht', 'Margin to the permissible total weight'), `${num(z.rest, l)} kg`],
      reponse: z.ok ? T(l, `Ja, ${num(z.rest, l)} kg Reserve`, `Yes, ${num(z.rest, l)} kg to spare`) : T(l, `Nein, ${num(-z.rest, l)} kg zu viel`, `No, ${num(-z.rest, l)} kg too much`),
      ton: z.ok ? 'favorable' : 'defavorable',
      rows: [[T(l, 'Zulässiges Gesamtgewicht', 'Permissible total weight'), `${num(m.zgg, l)} kg`], [T(l, 'Rad', 'Bike'), `${num(m.gewicht, l, 1)} kg`], [T(l, 'Laut Hersteller', 'Per the manufacturer'), m.extra[l]]],
      ensuite: { texte: T(l, 'Als Dienstrad über den Arbeitgeber wird ein Lastenrad deutlich günstiger.', 'As a company bike through your employer, a cargo bike gets much cheaper.'), lien: vers(l, 'dienstrad-rechner', 'Lastenrad als Dienstrad', 'Cargo bike as a company bike') },
    };
  },
  memeEnsuite: 'Le calcul Dienstrad vaut pour tout vélo cargo.',
});
