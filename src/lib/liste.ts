/** Räder einer Liste (Radtyp, Marke, Höchstpreis) ; bei weniger als vier Rädern einer Marke : dazu vergleichbare Räder anderer Marken. */
import { MODELLE, type Modell, type Kategorie } from './engine/modelle';
import type { PageDef } from './guide-types';
import { MARKEN } from './engine';
export function raeder(l: NonNullable<PageDef['liste']>) {
  const marke = l.marke ? MARKEN.find((m) => m.key === l.marke)?.name : undefined;
  const typ = (m: Modell) => !l.kat || [l.kat, ...(l.auch ?? [])].some((k: Kategorie) => m.kategorie.includes(k));
  const ms = MODELLE.filter((m) => typ(m) && (!marke || m.marke === marke) && (!l.max || m.preis_ab <= l.max) && (!l.tief || m.tiefeinsteiger));
  if (ms.length >= 4 || !l.marke) return { ms, marke, vergleich: [] as Modell[] };
  const kat: Kategorie[] = { haibike: ['emtb', 'suv'], cube: ['emtb', 'trekking'], kalkhoff: ['trekking'] }[l.marke] as Kategorie[] ?? ['city'];
  const andere = MODELLE.filter((m) => m.marke !== marke && !m.kategorie.includes('klapprad'));
  return { ms, marke, vergleich: andere.filter((m) => m.kategorie.includes(kat[0])).concat(andere.filter((m) => !m.kategorie.includes(kat[0]) && m.kategorie.some((k) => kat.includes(k)))).slice(0, 8 - ms.length) };
}
