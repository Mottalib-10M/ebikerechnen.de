/** Outil de la page E-Bike Damen : taille de cadre d'un modèle selon la taille du lecteur, d'après le tableau du fabricant. */
import { rahmen, MODELLE } from '../engine';
import { T, num, EX, vers, type L } from './_kit';
import { MODELL_IN, modellNr, MODELL_LINK } from './_modelle';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Rahmengröße brauche ich bei diesem Modell?', 'Which frame size do I need on this model?'),
  cta: '',
  lignesLibres: 'Taille de cadre, aucun montant.',
  exemple: (v) => T(l, `Beispiel: ${num(v.koerper, l)} cm Körpergröße`, `Example: ${num(v.koerper, l)} cm tall`),
  inputs: [
    MODELL_IN(l, 'modell', T(l, 'Modell', 'Model'), () => true, MODELLE.findIndex((m) => m.groessen.length > 1) + 1),
    { id: 'koerper', label: T(l, 'Ihre Körpergröße', 'Your height'), def: EX.koerper_cm, unit: 'cm', max: 230, decisif: true, remember: 'ebikerechnen-koerper' },
  ],
  run: (v) => {
    const m = modellNr(v.modell);
    if (!m) return { vide: true, head: ['', ''], rows: [] };
    if (!m.groessen.length) return {
      head: [T(l, 'Größentabelle', 'Size chart'), ''], reponse: T(l, 'Keine Tabelle im Datenblatt', 'No chart in the data sheet'), ton: 'attention', verdict: true,
      rows: [[T(l, 'Was tun', 'What to do'), T(l, 'beim Händler Probe fahren', 'test-ride at a dealer')]],
      ensuite: { texte: T(l, 'Fragen Sie nach der Größentabelle des Herstellers oder fahren Sie Probe.', 'Ask for the manufacturer’s size chart or take a test ride.'), lien: [`${m.name} →`, MODELL_LINK(l, m.seite)] },
    };
    const r = rahmen(m, v.koerper);
    const txt = r.passt.length ? r.passt.map((g) => g.name).join(T(l, ' oder ', ' or ')) : r.zuKlein ? T(l, 'kleiner als die kleinste Größe', 'smaller than the smallest size') : T(l, 'größer als die größte Größe', 'taller than the largest size');
    return {
      verdict: true,
      head: [T(l, `${m.name}: passende Rahmengröße`, `${m.name}: matching frame size`), ''],
      reponse: txt, ton: r.passt.length ? 'favorable' : 'defavorable',
      rows: m.groessen.map((g) => [g.name, `${num(g.von, l)}–${num(g.bis, l)} cm`]),
      note: r.passt.length > 1 ? T(l, 'Zwei Größen möglich: die kleinere fährt sich wendiger, die größere gestreckter.', 'Two sizes possible: the smaller rides more nimbly, the larger more stretched out.') : undefined,
      ensuite: r.passt.length ? { texte: T(l, 'Probefahrt in dieser Größe vereinbaren.', 'Book a test ride in this size.'), lien: [`${m.name} →`, MODELL_LINK(l, m.seite)] } : { texte: T(l, 'Ein anderes Modell könnte besser passen.', 'Another model may fit you better.'), lien: vers(l, 'home', 'Modelle vergleichen', 'Compare models') },
    };
  },
});
