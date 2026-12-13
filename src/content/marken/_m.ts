/** Zahlen zweier Marken für den Text (aus data/marken.json, nichts von Hand). */
import type { Helpers } from '../../lib/guide-types';
import { marke } from '../../lib/marken-duell';
export const zwei = (H: Helpers, a: string, b: string) => {
  const w = (key: string) => { const f = marke(key).familien, typ = (t: string) => H.eur(Math.min(...f.filter((x) => x.kategorie.includes(t)).map((x) => x.preis_von))); const r = (n: string) => { const x = f.find((y) => y.name === n); if (!x) throw new Error(`${key} : ${n}`); return { von: H.eur(x.preis_von), bis: H.eur(x.preis_bis) }; };
    return { n: H.num(f.length), ab: H.eur(Math.min(...f.map((x) => x.preis_von))), bis: H.eur(Math.max(...f.map((x) => x.preis_bis))), akku: `${H.num(Math.max(...f.flatMap((x) => x.wh)))} Wh`, typ, r }; };
  return { a: w(a), b: w(b) };
};
