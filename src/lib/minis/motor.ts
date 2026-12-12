/** Outil de la page Bosch : comparer deux moteurs Bosch (couple, assistance, vitesse, poids), table du fabricant. */
import { BOSCH } from '../engine';
import { T, num, vers, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const opts = BOSCH.map((m, i) => ({ value: String(i + 1), label: `${m.name} (${m.nm} Nm${m.kmh > 25 ? ', 45 km/h' : ''})` }));
const idx = (n: string, nm: number) => BOSCH.findIndex((m) => m.name === n && m.nm === nm) + 1;
export default (l: L): MiniSpec => ({
  title: T(l, 'Bosch-Motoren im Vergleich', 'Bosch motors compared'),
  cta: '',
  lignesLibres: 'Caractéristiques techniques, aucun montant.',
  exemple: T(l, 'Beispiel: Performance Line gegen Performance Line CX', 'Example: Performance Line versus Performance Line CX'),
  inputs: [
    { id: 'a', label: T(l, 'Motor A', 'Motor A'), def: idx('Performance Line', 75) || 1, decisif: true, options: opts },
    { id: 'b', label: T(l, 'Motor B', 'Motor B'), def: idx('Performance Line CX', 120) || 2, decisif: true, options: opts },
  ],
  run: (v) => {
    const a = BOSCH[v.a - 1], b = BOSCH[v.b - 1];
    if (!a || !b) return { vide: true, head: ['', ''], rows: [] };
    const d = b.nm - a.nm;
    return {
      head: [T(l, 'Mehr Drehmoment bei B', 'More torque on B'), `${d >= 0 ? '+' : '−'}${num(Math.abs(d), l)} Nm`],
      rows: [
        [T(l, 'Drehmoment', 'Torque'), `${num(a.nm, l)} / ${num(b.nm, l)} Nm`],
        [T(l, 'Höchste Unterstützung', 'Maximum assistance'), `${a.unterstuetzung ? T(l, `${num(a.unterstuetzung / 100, l, 1)}-fach`, `${num(a.unterstuetzung / 100, l, 1)} times`) : '–'} / ${b.unterstuetzung ? T(l, `${num(b.unterstuetzung / 100, l, 1)}-fach`, `${num(b.unterstuetzung / 100, l, 1)} times`) : '–'}`],
        [T(l, 'Unterstützung bis', 'Assists up to'), `${num(a.kmh, l)} / ${num(b.kmh, l)} km/h`],
        [T(l, 'Gewicht des Motors', 'Motor weight'), `${num(a.gewicht, l, 1)} / ${num(b.gewicht, l, 1)} kg`],
      ],
      note: T(l, `Typen ${a.code} und ${b.code}, laut Antriebsvergleich von Bosch eBike Systems.`, `Units ${a.code} and ${b.code}, per the Bosch eBike Systems drive unit comparison.`),
      alert: a.kmh > 25 || b.kmh > 25 ? T(l, 'Ein Motor bis 45 km/h macht das Rad zum S-Pedelec: Führerschein AM, Kennzeichen, Helm.', 'A 45 km/h motor makes the bike an S-Pedelec: AM licence, plate, helmet.') : undefined,
      ensuite: a.kmh > 25 || b.kmh > 25 ? { texte: T(l, 'Prüfen Sie die Pflichten fürs S-Pedelec.', 'Check the S-Pedelec obligations.'), lien: vers(l, 's-pedelec', 'S-Pedelec-Regeln', 'S-Pedelec rules') } : { texte: T(l, 'Mehr Drehmoment kostet Akku: rechnen Sie die Ladekosten.', 'More torque uses more battery: work out the charging cost.'), lien: vers(l, 'e-bike-akku', 'Akku und Strom', 'Battery and electricity') },
    };
  },
});
