/** Outil de la page E-Bike Herren : charge utile restante d'un modèle (poids total autorisé moins poids du vélo, du cycliste, des bagages). */
import { zuladung, MODELLE } from '../engine';
import { T, num, EX, vers, type L } from './_kit';
import { MODELL_IN, modellNr, MODELL_LINK, FAHRER_IN } from './_modelle';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Trägt das Rad mich und mein Gepäck?', 'Will the bike carry me and my luggage?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${num(v.fahrer, l)} kg, ${num(v.gepaeck, l)} kg Gepäck`, `Example: ${num(v.fahrer, l)} kg, ${num(v.gepaeck, l)} kg of luggage`),
  inputs: [
    MODELL_IN(l, 'modell', T(l, 'Modell', 'Model'), () => true, MODELLE.findIndex((m) => m.zgg > 0 && !m.kategorie.includes('lastenrad')) + 1),
    FAHRER_IN(l),
    { id: 'gepaeck', label: T(l, 'Gepäck, Taschen, Kindersitz', 'Luggage, bags, child seat'), def: EX.gepaeck, unit: 'kg', max: 250 },
  ],
  run: (v) => {
    const m = modellNr(v.modell);
    if (!m) return { vide: true, head: ['', ''], rows: [] };
    const z = zuladung(m, v.fahrer, v.gepaeck);
    if (z.ok === null) return {
      verdict: true, reponse: T(l, 'Nicht im Datenblatt', 'Not in the data sheet'), ton: 'attention', head: [T(l, 'Zulässiges Gesamtgewicht', 'Permissible total weight'), ''],
      rows: [[T(l, 'Was tun', 'What to do'), T(l, 'beim Hersteller schriftlich erfragen', 'ask the manufacturer in writing')]],
      ensuite: { texte: T(l, 'Ohne diesen Wert lässt sich die Zuladung nicht prüfen.', 'Without this figure the payload cannot be checked.'), lien: [`${m.name} →`, MODELL_LINK(l, m.seite)] },
    };
    return {
      verdict: true,
      head: [T(l, 'Reserve bis zum zulässigen Gesamtgewicht', 'Margin up to the permissible total weight'), `${num(z.rest, l)} kg`],
      reponse: z.ok ? T(l, `Ja, noch ${num(z.rest, l)} kg Reserve`, `Yes, ${num(z.rest, l)} kg to spare`) : T(l, `Nein, ${num(-z.rest, l)} kg zu viel`, `No, ${num(-z.rest, l)} kg too much`),
      ton: z.ok ? 'favorable' : 'defavorable',
      rows: [[T(l, 'Zulässiges Gesamtgewicht', 'Permissible total weight'), `${num(m.zgg, l)} kg`], [T(l, 'Gewicht des Rads', 'Bike weight'), `${num(m.gewicht, l, 1)} kg`], [T(l, 'Bleibt für Sie und Gepäck', 'Left for you and luggage'), `${num(z.frei, l, 1)} kg`]],
      note: T(l, `Gewicht laut Hersteller: ${m.gewicht_info[l]}.`, `Weight per the manufacturer: ${m.gewicht_info[l]}.`),
      ensuite: z.ok ? { texte: T(l, 'Passt: Rahmengröße prüfen und Probe fahren.', 'It fits: check the frame size and take a test ride.'), lien: vers(l, 'e-bike-damen', 'Rahmengröße prüfen', 'Check the frame size') } : { texte: T(l, 'Suchen Sie ein Modell mit höherem zulässigem Gesamtgewicht.', 'Look for a model with a higher permissible total weight.'), lien: vers(l, 'home', 'Modelle vergleichen', 'Compare models') },
    };
  },
});
