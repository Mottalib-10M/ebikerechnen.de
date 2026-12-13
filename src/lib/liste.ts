/** Räder einer Liste (Radtyp, Marke, Höchstpreis) ; ohne Treffer bei einer Marke : die nächsten Räder anderer Marken. */
import { MODELLE, type Modell, type Kategorie } from './engine/modelle';
import type { PageDef } from './guide-types';
import { MARKEN } from './engine';
export function raeder(l: NonNullable<PageDef['liste']>): { ms: Modell[]; fremd: boolean; marke?: string } {
  const marke = l.marke ? MARKEN.find((m) => m.key === l.marke)?.name : undefined;
  const typ = (m: Modell) => !l.kat || [l.kat, ...(l.auch ?? [])].some((k: Kategorie) => m.kategorie.includes(k));
  const ms = MODELLE.filter((m) => typ(m) && (!marke || m.marke === marke) && (!l.max || m.preis_ab <= l.max) && (!l.tief || m.tiefeinsteiger));
  if (ms.length || !l.marke) return { ms, fremd: false, marke };
  const kat: Kategorie = l.marke === 'haibike' ? 'emtb' : 'city';
  return { ms: MODELLE.filter((m) => m.kategorie.includes(kat)), fremd: true, marke };
}
