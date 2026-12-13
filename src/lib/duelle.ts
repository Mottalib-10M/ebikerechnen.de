/** Alle geschriebenen Duelle (nur Deutsch) : für die Duellkarten, die Modellseiten und den Hinweis in « Ihr eigenes Duell ». */
import { DE_PAGES } from './guides';
import { modell, type Modell } from './engine/modelle';
import { route } from '../i18n/routes';
export interface DuellEintrag { id: string; titel: string; href: string; ms: Modell[] }
/** Reihenfolge der Karten : Räder der gefragtesten Marken und Typen zuerst. */
const VORN = ['cowboy-cross-gegen-vanmoof-s6', 'specialized-turbo-vado-3-gegen-turbo-tero', 'urban-arrow-family-gegen-gazelle-makki-load', 'tern-gsd-gegen-urban-arrow-family', 'riese-mueller-delite5-gegen-specialized-turbo-tero-x', 'specialized-turbo-vado-3-gegen-canyon-pathlite-on', 'specialized-turbo-levo-4-gegen-moustache-game', 'cube-trike-family-gegen-chike-e-kids', 'kalkhoff-entice-3-gegen-diamant-suvea'];
const rang = (id: string) => (VORN.includes(id) ? VORN.indexOf(id) : VORN.length);
export const DUELLE: DuellEintrag[] = DE_PAGES.filter((p) => p.kind === 'duell').sort((a, b) => rang(a.id) - rang(b.id)).map((p) => ({ id: p.id, titel: p.de.nav, href: route(p.id, 'de'), ms: p.modelle.map((id) => { const m = modell(id); if (!m) throw new Error(`Duell ${p.id} : Modell ${id} fehlt`); return m; }) }));
export const paarKey = (ids: string[]) => [...ids].sort().join('|');
export const geschrieben = (): Record<string, [string, string]> => Object.fromEntries(DUELLE.map((d) => [paarKey(d.ms.map((m) => m.id)), [d.titel, d.href]]));
export const duelleMit = (id: string) => DUELLE.filter((d) => d.ms.some((m) => m.id === id));
/** « Marke A oder Marke B ». */
export interface MarkenEintrag { id: string; titel: string; href: string; keys: string[] }
export const MARKENDUELLE: MarkenEintrag[] = DE_PAGES.filter((p) => p.kind === 'marken').map((p) => ({ id: p.id, titel: p.de.nav, href: route(p.id, 'de'), keys: p.marken! }));
