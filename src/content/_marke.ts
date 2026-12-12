/** Fabrique commune des pages de marque : outil « linie » fixé sur la marque, tableau des gammes, modèles avec fiche. Texte propre à chaque marque. */
import { defineGuide, type PageDef, type PageText, type Helpers } from '../lib/guide-types';
import { familien, spanneFam, nFam } from './_tabellen';
type Txt = Omit<PageText, 'body'> & { body: (H: Helpers) => string };
export const stats = (H: Helpers, key: string) => { const s = spanneFam(H, key); const f = nFam(H, key); return { ...s, tief: f.filter((x) => x.tief === true).length, s45: f.filter((x) => x.s45 === true).length }; };
export function markenSeite(o: { id: string; key: string; idx: number; order: number; sources: PageDef['sources']; related: string[]; de: Txt; en: Txt }) {
  const wrap = (t: Txt, de: boolean): PageText => ({ ...t, body: (H) => `<h2>${de ? 'Alle E-Bike-Reihen im Überblick' : 'Every e-bike line at a glance'}</h2>\n${familien(H, { marke: o.key })}\n${t.body(H)}` });
  return defineGuide({ id: o.id, group: 'marken', order: o.order, mini: 'linie', outil: { marke: o.idx }, locked: ['marke'], sources: o.sources, related: o.related, de: wrap(o.de, true), en: wrap(o.en, false) });
}
