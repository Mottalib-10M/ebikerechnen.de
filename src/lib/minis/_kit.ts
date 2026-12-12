/** Outils communs aux mini-simulateurs (préfixe « _ » : ignoré par le registre). */
import { formatMoney, formatPercent, formatNumber, formatDecimal, displayDate } from '../format';
import { P } from '../engine/params';
import type { MiniInput } from '../mini-types';
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x / 100, d, l);
export const num = (x: number, l: L, d = 0) => (d > 0 ? formatDecimal(x, d, l) : formatNumber(x, 0, l));
export const jour = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'de-DE');
/** Valeurs du personnage d'exemple (params.exemple) : un seul exemple pour tout le site. */
export const EX = P.exemple.valeurs as Record<string, number>;
/** Chemins en dur (pas de routeur côté client), vérifiés contre les routes dans engine/liens.test.ts. */
export const LIENS: Record<string, [string, string]> = {
  home: ['/de/', '/en/'],
  'dienstrad-rechner': ['/de/dienstrad-rechner/', '/en/company-bike-calculator/'],
  'e-bike-leasing': ['/de/e-bike-leasing/', '/en/e-bike-leasing-germany/'],
  'e-bike-kaufen': ['/de/e-bike-kaufen/', '/en/buying-an-e-bike/'],
  'e-bike-guenstig': ['/de/e-bike-guenstig/', '/en/cheap-e-bike/'],
  'e-bike-gebraucht': ['/de/e-bike-gebraucht/', '/en/used-e-bike/'],
  'e-bike-versicherung': ['/de/e-bike-versicherung/', '/en/e-bike-insurance/'],
  'e-bike-vergleich': ['/de/e-bike-vergleich/', '/en/e-bike-comparison/'],
  'e-mtb': ['/de/e-mtb/', '/en/electric-mountain-bike/'],
  'trekking-e-bike': ['/de/trekking-e-bike/', '/en/trekking-e-bike-germany/'],
  'city-e-bike': ['/de/city-e-bike/', '/en/city-e-bike-germany/'],
  'e-bike-damen': ['/de/e-bike-damen/', '/en/womens-e-bike/'],
  'e-bike-herren': ['/de/e-bike-herren/', '/en/mens-e-bike/'],
  lastenrad: ['/de/lastenrad/', '/en/cargo-bike-germany/'],
  'lastenrad-foerderung': ['/de/lastenrad-foerderung/', '/en/cargo-bike-grant-germany/'],
  pedelec: ['/de/pedelec/', '/en/pedelec-rules-germany/'],
  's-pedelec': ['/de/s-pedelec/', '/en/s-pedelec-germany/'],
  'e-bike-akku': ['/de/e-bike-akku/', '/en/e-bike-battery/'],
  'bosch-e-bike': ['/de/bosch-e-bike/', '/en/bosch-e-bike-motors/'],
  'cube-e-bike': ['/de/cube-e-bike/', '/en/cube-e-bikes/'],
  haibike: ['/de/haibike/', '/en/haibike-e-bikes/'],
  'riese-und-mueller': ['/de/riese-und-mueller/', '/en/riese-und-muller-e-bikes/'],
  'gazelle-e-bike': ['/de/gazelle-e-bike/', '/en/gazelle-e-bikes/'],
  'kalkhoff-e-bike': ['/de/kalkhoff-e-bike/', '/en/kalkhoff-e-bikes/'],
};
export const vers = (l: L, id: string, de: string, en: string): [string, string] => [`${T(l, de, en)} →`, LIENS[id][l === 'en' ? 1 : 0]];
export const officiel = (l: L, key: keyof typeof P.sources, de: string, en: string): [string, string] => [`${T(l, de, en)} →`, P.sources[key].url];
export const ouiNon = (l: L) => [{ value: '0', label: T(l, 'Nein', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }];
/** Champs partagés : même clé de mémoire sur tout le site (le salaire tapé sur une page vaut sur les autres). */
export const BRUTTO_IN = (l: L): MiniInput => ({ id: 'brutto', label: T(l, 'Ihr Bruttogehalt im Monat', 'Your gross salary per month'), def: EX.brutto, unit: '€', max: 30000, decisif: true, remember: 'ebikerechnen-brutto' });
export const STKL_IN = (l: L): MiniInput => ({ id: 'stkl', label: T(l, 'Steuerklasse', 'Tax class'), def: EX.stkl, decisif: true, remember: 'ebikerechnen-stkl', options: [
  { value: '1', label: T(l, 'I oder IV', 'I or IV') }, { value: '2', label: T(l, 'II (alleinerziehend)', 'II (single parent)') }, { value: '3', label: 'III' }] });
export const UPE_IN = (l: L): MiniInput => ({ id: 'upe', label: T(l, 'Preisempfehlung des Rads (UVP)', 'List price of the bike (RRP)'), def: EX.upe, unit: '€', max: 20000, decisif: true, remember: 'ebikerechnen-upe', help: T(l, 'Die unverbindliche Preisempfehlung des Herstellers, nicht der Rabattpreis.', 'The manufacturer’s recommended retail price, not a discounted price.') });
export const KINDER_IN = (l: L): MiniInput => ({ id: 'kinder', label: T(l, 'Kinder unter 25', 'Children under 25'), def: EX.kinder, max: 10, avance: true, liste: true, options: [0, 1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: n === 5 ? '5+' : String(n) })), remember: 'ebikerechnen-kinder' });
export const KIRCHE_IN = (l: L): MiniInput => ({ id: 'kirche', label: T(l, 'Kirchensteuer', 'Church tax'), def: EX.kirche, avance: true, remember: 'ebikerechnen-kirche', options: [
  { value: '0', label: T(l, 'keine', 'none') }, { value: '8', label: T(l, '8 % (Bayern, Baden-Württemberg)', '8% (Bavaria, Baden-Württemberg)') }, { value: '9', label: T(l, '9 % (übrige Länder)', '9% (other states)') }] });
export const KVZ_IN = (l: L): MiniInput => ({ id: 'kvzusatz', label: T(l, 'Zusatzbeitrag Ihrer Krankenkasse', 'Your health insurer’s additional rate'), def: EX.kvzusatz, unit: '%', decimals: 2, max: 6, avance: true, help: T(l, `Durchschnitt 2026: ${num(P.sv.kv_zusatz_durchschnitt, l, 1)} %`, `2026 average: ${num(P.sv.kv_zusatz_durchschnitt, l, 1)}%`) });
export const SACHSEN_IN = (l: L): MiniInput => ({ id: 'sachsen', label: T(l, 'Arbeitsort in Sachsen', 'Workplace in Saxony'), def: EX.sachsen, avance: true, options: ouiNon(l), help: T(l, 'In Sachsen zahlen Beschäftigte einen höheren Anteil zur Pflegeversicherung.', 'In Saxony employees pay a higher share of long-term care insurance.') });
export const person = (v: Record<string, number>) => ({ brutto: v.brutto, stkl: v.stkl, kinder: v.kinder ?? 0, kirche: v.kirche ?? 0, kvzusatz: v.kvzusatz ?? EX.kvzusatz, sachsen: v.sachsen ?? 0 });
