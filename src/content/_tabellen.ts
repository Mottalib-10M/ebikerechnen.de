/** Tableaux communs aux pages de type, de marque et de modèle, tirés des données (aucun chiffre écrit à la main). */
import { akkuText } from '../lib/duell';
import type { Helpers } from '../lib/guide-types';
type Fam = { name: string; kategorie: string[]; preis_von: number; preis_bis: number; nur_ab: boolean; motoren: string[]; wh: number[]; tief: boolean | null; s45: boolean | null };
const preis = (H: Helpers, f: Fam) => (f.preis_von === f.preis_bis || f.nur_ab ? `${H.lang === 'de' ? 'ab' : 'from'} ${H.eur(f.preis_von)}` : `${H.eur(f.preis_von)} – ${H.eur(f.preis_bis)}`);
const ja = (H: Helpers, b: boolean | null) => (b === true ? (H.lang === 'de' ? 'ja' : 'yes') : b === false ? (H.lang === 'de' ? 'nein' : 'no') : (H.lang === 'de' ? 'k. A.' : 'n/a'));
/** Gammes d'une marque (ou d'un type, toutes marques). */
export function familien(H: Helpers, o: { marke?: string; kategorie?: string; max?: number }) {
  const de = H.lang === 'de';
  const rows = H.M.MARKEN.filter((m) => !o.marke || m.key === o.marke).flatMap((m) => m.familien.map((f) => ({ m: m.name, f })))
    .filter((x) => !o.kategorie || x.f.kategorie.includes(o.kategorie)).sort((a, b) => a.f.preis_von - b.f.preis_von).slice(0, o.max ?? 99);
  const head = o.marke ? [de ? 'Reihe' : 'Line', de ? 'Preis' : 'Price', 'Motor', de ? 'Akku' : 'Battery', de ? 'Tiefeinstieg' : 'Step-through']
    : [de ? 'Marke und Reihe' : 'Brand and line', de ? 'Preis' : 'Price', 'Motor', de ? 'Akku' : 'Battery', de ? 'Tiefeinstieg' : 'Step-through'];
  return H.table(head, rows.map((x) => [o.marke ? x.f.name : `${x.m} ${x.f.name}`, preis(H, x.f), x.f.motoren.slice(0, 2).join(', ') || (de ? 'k. A.' : 'n/a'), x.f.wh.length ? `${x.f.wh.length > 1 ? `${H.num(Math.min(...x.f.wh))}–${H.num(Math.max(...x.f.wh))}` : H.num(x.f.wh[0])} Wh` : (de ? 'k. A.' : 'n/a'), ja(H, x.f.tief)]),
    de ? `Laut deutscher Website des Herstellers, gelesen am ${H.date(H.P.gelesen)}; k. A. = dort nicht angegeben. Händlerpreise können abweichen.` : `Per the manufacturer’s German website, read on ${H.date(H.P.gelesen)}; n/a = not stated there. Dealer prices may differ.`,
    ['l', 'r', 'l', 'r', 'l']);
}
export const nFam = (H: Helpers, marke?: string, kategorie?: string) => H.M.MARKEN.filter((m) => !marke || m.key === marke).flatMap((m) => m.familien).filter((f) => !kategorie || f.kategorie.includes(kategorie));
export const spanneFam = (H: Helpers, marke?: string, kategorie?: string) => { const f = nFam(H, marke, kategorie).filter((x) => x.preis_von > 0); return { n: f.length, von: Math.min(...f.map((x) => x.preis_von)), bis: Math.max(...f.map((x) => x.preis_bis)) }; };
/** Modèles avec fiche d'une catégorie, avec lien. */
export function modelle(H: Helpers, kategorie?: string) {
  const de = H.lang === 'de';
  const ms = H.M.MODELLE.filter((m) => !kategorie || m.kategorie.includes(kategorie as never));
  return H.table([de ? 'Modell' : 'Model', de ? 'Preis ab' : 'Price from', de ? 'Drehmoment' : 'Torque', de ? 'Akku' : 'Battery', de ? 'Zul. Gesamtgewicht' : 'Perm. total weight'],
    ms.map((m) => [H.a(m.seite, m.name), H.eur(m.preis_ab), `${H.num(m.nm)} Nm`, akkuText(m, de ? 'de' : 'en'), m.zgg > 0 ? `${H.num(m.zgg)} kg` : (de ? 'k. A.' : 'n/a')]),
    de ? 'Modelle mit Datenblatt und Foto auf dieser Website.' : 'Models with a data sheet and photo on this website.', ['l', 'r', 'r', 'r', 'r']);
}
