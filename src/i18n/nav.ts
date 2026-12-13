import { route, type Locale } from './routes';
import { pageById, dePageById, PAGES, DE_PAGES } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'E-Bike 2026', 'e-bike-modelle': 'Alle E-Bikes', method: 'So rechnen wir', about: 'Über uns', widget: 'Dienstrad-Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'E-bikes 2026', 'e-bike-modelle': 'All e-bikes', method: 'How we calculate', about: 'About', widget: 'Embed the company bike calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu court (§17.9) : 6 rubriques par situation du lecteur, 7 liens au plus ; les fiches modèles se trouvent par l'accueil,
// les pages de type et de marque, et le pied de page.
const RUBRIQUES: Array<{ g: Group | 'duelle'; de: [string, string]; en: [string, string] }> = [
  { g: 'dienstrad', de: ['Dienstrad', 'Über den Arbeitgeber leasen: was es netto kostet'], en: ['Company bike', 'Leasing through your employer: the net cost'] },
  { g: 'kaufen', de: ['Kaufen', 'Neu, günstig, gebraucht, finanziert, versichert'], en: ['Buying', 'New, budget, used, financed, insured'] },
  { g: 'typen', de: ['Radtypen', 'E-MTB, Trekking, City, Damen, Herren, Lastenrad'], en: ['Bike types', 'e-MTB, trekking, city, women, men, cargo'] },
  { g: 'duelle', de: ['Duelle', 'Zwei oder drei Räder nebeneinander'], en: ['Compare', 'Two or three bikes side by side'] },
  { g: 'regeln', de: ['Regeln & Akku', 'Pedelec, S-Pedelec, Akku und Ladekosten'], en: ['Rules & battery', 'Pedelec, S-Pedelec, battery and charging cost'] },
  { g: 'marken', de: ['Marken', 'Bosch, Cube, Haibike, Riese & Müller, Gazelle, Kalkhoff'], en: ['Brands', 'Bosch, Cube, Haibike, Riese & Müller, Gazelle, Kalkhoff'] },
];
/** Duelle mit den gefragtesten Marken, im Menü zuerst. */
const BELIEBT = ['tern-gsd-gegen-urban-arrow-family', 'riese-mueller-delite5-gegen-specialized-turbo-tero-x', 'specialized-turbo-vado-3-gegen-canyon-pathlite-on', 'cube-trike-family-gegen-chike-e-kids', 'kalkhoff-entice-3-gegen-diamant-suvea'];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? dePageById(id)?.de.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const gruppe = (g: Group) => PAGES.filter((p) => p.group === g).map((p) => p.id);
/** Rubriken, die nicht einer Seitengruppe entsprechen. */
const LINKS: Partial<Record<string, (l: Locale) => string[]>> = {
  typen: () => [...gruppe('typen'), ...gruppe('lastenrad')],
  duelle: (l) => ['e-bike-vergleich', ...(l === 'de' ? BELIEBT : ['e-bike-modelle'])],
};
const rubriques = (lang: Locale): Array<NavCategory & { sub: string }> =>
  RUBRIQUES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: LINKS[c.g] ? LINKS[c.g]!(lang).map((id) => link(id, lang)) : PAGES.filter((p) => p.group === c.g && p.id !== 'e-bike-vergleich').map((p) => link(p.id, lang)) })).filter((c) => c.links.length);
export const navCategories = (lang: Locale) => rubriques(lang);
export const navDirect = (lang: Locale): NavLink[] => [link('e-bike-modelle', lang)];
const modelle = (lang: Locale): NavCategory => ({ label: lang === 'de' ? 'Modelle' : 'Models', links: [link('e-bike-modelle', lang), ...PAGES.filter((p) => p.group === 'modelle').map((p) => link(p.id, lang)), ...(lang === 'de' ? DE_PAGES.filter((p) => p.kind === 'modell').map((p) => link(p.id, lang)) : [])] });
const duelle = (lang: Locale): NavCategory => ({ label: 'Duelle', links: lang === 'de' ? DE_PAGES.filter((p) => p.kind !== 'modell').map((p) => link(p.id, lang)) : [] });
export const footerColumns = (lang: Locale): NavCategory[] => [...rubriques(lang), modelle(lang), duelle(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }].filter((c) => c.links.length);
export const popularLinks = (_lang: Locale): NavLink[] => [];
