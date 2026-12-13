/** Modelle aus `data/modelle.json` (Datenblätter der Hersteller, gelesen am angegebenen Tag) : Suche, Zuladung, Rahmengröße. */
import data from '../../data/modelle.json';

export type Kategorie = 'trekking' | 'city' | 'emtb' | 'lastenrad' | 'spedelec' | 'klapprad' | 'suv' | 'kompakt';
export interface Groesse { name: string; von: number; bis: number }
export interface Modell {
  id: string; marke: string; name: string; jahr: string; kategorie: Kategorie[];
  /** Seite des Modells ; '' = nur Karte in « Alle Modelle » mit ausklappbaren Daten. */
  seite: string;
  /** Reichweite laut Hersteller in km (höchster genannter Wert) ; 0 = nicht angegeben. */
  reichweite?: number;
  preis_ab: number; preis_bis: number; motor: string; nm: number; kmh: number; wh: number[];
  gewicht: number; gewicht_info: { de: string; en: string }; zgg: number; tiefeinsteiger: boolean;
  groessen: Groesse[]; antrieb: { de: string; en: string }; extra: { de: string; en: string };
  quelle: string; gelesen: string;
  foto: { datei: string; breite: number; hoehe: number; alt: { de: string; en: string }; autor: string; lizenz: string; lizenzUrl: string; seite: string; aufgenommen: string };
}
export const MODELLE = (data as unknown as { modelle: Modell[] }).modelle;
export const modell = (id: string) => MODELLE.find((m) => m.id === id);

/** Größter Akku der Reihe in Wh ; 0 = nicht angegeben. */
export const akkuMax = (m: Modell) => (m.wh.length ? Math.max(...m.wh) : 0);

/** Zuladung : was Fahrer, Gepäck, Kinder noch wiegen dürfen. */
export function zuladung(m: Modell, fahrer: number, gepaeck: number) {
  if (!(m.zgg > 0 && m.gewicht > 0)) return { frei: 0, rest: 0, ok: null as boolean | null };
  const frei = m.zgg - m.gewicht;
  const rest = frei - fahrer - gepaeck;
  return { frei, rest, ok: (rest >= 0) as boolean | null };
}

/** Rahmengröße nach Körpergröße aus der Tabelle des Herstellers ; mehrere Treffer : beide nennen. */
export function rahmen(m: Modell, cm: number) {
  const passt = m.groessen.filter((g) => cm >= g.von && cm <= g.bis);
  return { passt, zuKlein: m.groessen.length > 0 && cm < Math.min(...m.groessen.map((g) => g.von)), zuGross: m.groessen.length > 0 && cm > Math.max(...m.groessen.map((g) => g.bis)) };
}

/** Suche : Kategorie (0 alle), Budget (Höchstpreis ab), Fahrergewicht mit Gepäck. */
export function finden(kategorie: Kategorie | null, budget: number, last: number, marke?: string) {
  return MODELLE.filter((m) => (!kategorie || m.kategorie.includes(kategorie)) && (!marke || m.marke === marke))
    .map((m) => ({ m, imBudget: m.preis_ab <= budget, traegt: m.zgg > 0 && m.gewicht > 0 ? m.zgg - m.gewicht >= last : null }))
    .sort((a, b) => Number(b.imBudget && b.traegt !== false) - Number(a.imBudget && a.traegt !== false) || a.m.preis_ab - b.m.preis_ab);
}

/** Gammes des marques (sites des fabricants, `data/marken.json`) et moteurs Bosch. */
import marken from '../../data/marken.json';
export interface Familie { name: string; kategorie: string[]; preis_von: number; preis_bis: number; nur_ab: boolean; motoren: string[]; wh: number[]; tief: boolean | null; s45: boolean | null }
export const MARKEN = (marken as unknown as { marken: Array<{ key: string; name: string; familien: Familie[] }> }).marken;
export const BOSCH = (marken as unknown as { bosch: Array<{ name: string; code: string; nm: number; unterstuetzung: number; kmh: number; gewicht: number }> }).bosch;
/** Familles d'une marque dans le budget, avec ou sans cadre bas, trouvées par catégorie (0 : toutes). */
export function linie(key: string, kategorie: string | null, budget: number, tief: boolean) {
  const m = MARKEN.find((x) => x.key === key);
  if (!m) return [];
  return m.familien.filter((f) => (!kategorie || f.kategorie.includes(kategorie)) && f.preis_von <= budget && (!tief || f.tief === true)).sort((a, b) => a.preis_von - b.preis_von);
}
