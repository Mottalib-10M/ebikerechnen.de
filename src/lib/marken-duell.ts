/** « Marke A oder Marke B » : Zahlen aus den Reihen der deutschen Hersteller-Websites (data/marken.json). */
import { MARKEN, type Familie } from './engine';
import { formatMoney, formatNumber } from './format';
import { DE_PAGES } from './guides';
import { route } from '../i18n/routes';
type Marke = { key: string; name: string; familien: Familie[] };
const eur = (n: number) => formatMoney(n, 0, 'de'), num = (n: number) => formatNumber(n, 0, 'de');
export const marke = (key: string): Marke => { const m = MARKEN.find((x) => x.key === key); if (!m) throw new Error(`Marke ${key} fehlt`); return m; };
const TYPEN: Array<[string, string, string]> = [['city', 'City-E-Bike', 'ein City-E-Bike'], ['trekking', 'Trekking-E-Bike', 'ein Trekking-E-Bike'], ['suv', 'SUV-E-Bike', 'ein SUV-E-Bike'], ['emtb', 'E-Mountainbike', 'ein E-Mountainbike'], ['lastenrad', 'Lastenrad', 'ein Lastenrad'], ['klapprad', 'Klapprad', 'ein Klapprad']];
const ab = (m: Marke, typ?: string) => Math.min(...m.familien.filter((f) => f.preis_von > 0 && (!typ || f.kategorie.includes(typ))).map((f) => f.preis_von));
const bis = (m: Marke) => Math.max(...m.familien.map((f) => f.preis_bis));
const akku = (m: Marke) => Math.max(...m.familien.flatMap((f) => f.wh));
const motoren = (m: Marke) => [...new Set(m.familien.flatMap((f) => f.motoren.map((x) => x.split(' ')[0])))].sort().join(', ');
const zahl = (m: Marke, k: 'tief' | 's45') => m.familien.filter((f) => f[k] === true).length;
const offen = (m: Marke, k: 'tief' | 's45') => m.familien.some((f) => f[k] === null);
/** Angabe, dann ein Wert je Marke. */
export function zeilenMarken(keys: string[]): string[][] {
  const ms = keys.map(marke), z = (titel: string, f: (m: Marke) => string) => [titel, ...ms.map(f)];
  const anteil = (k: 'tief' | 's45') => (m: Marke) => { const n = zahl(m, k), alle = m.familien.length; return offen(m, k) ? (n ? `mindestens ${n} von ${alle} Reihen` : 'nicht angegeben') : n ? `${n} von ${alle} Reihen` : 'keine Reihe'; };
  return [
    z('E-Bike-Reihen auf der deutschen Website', (m) => String(m.familien.length)), z('Günstigste Reihe ab', (m) => eur(ab(m))), z('Teuerste Ausführung', (m) => eur(bis(m))),
    ...TYPEN.filter(([t]) => ms.some((m) => Number.isFinite(ab(m, t)))).map(([t, n]) => z(`${n} ab`, (m) => (Number.isFinite(ab(m, t)) ? eur(ab(m, t)) : 'keine Reihe'))),
    z('Motoren', motoren), z('Größter Akku im Programm', (m) => `${num(akku(m))} Wh`), z('Mit tiefem Einstieg', anteil('tief')), z('Versionen bis 45 km/h', anteil('s45')),
  ];
}
/** Kacheln : nur wo ein klarer Abstand besteht (3 % beim Preis, 15 % sonst). */
export function vornMarken(keys: string[]): Array<{ titel: string; name: string; detail: string }> {
  const [a, b] = keys.map(marke), out: Array<{ titel: string; name: string; detail: string }> = [];
  const preis = (titel: string, x: number, y: number) => { if (Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) / Math.max(x, y) >= 0.03) out.push({ titel, name: (x < y ? a : b).name, detail: `ab ${eur(Math.min(x, y))} statt ${eur(Math.max(x, y))}` }); };
  preis('Günstigster Einstieg', ab(a), ab(b));
  for (const [t, n] of TYPEN) if (t === 'city' || t === 'trekking' || t === 'lastenrad' || t === 'emtb') preis(`Günstigeres ${n}`, ab(a, t), ab(b, t));
  const n = [a.familien.length, b.familien.length]; if (Math.abs(n[0] - n[1]) / Math.max(...n) >= 0.15) out.push({ titel: 'Mehr Auswahl', name: (n[0] > n[1] ? a : b).name, detail: `${Math.max(...n)} Reihen statt ${Math.min(...n)}` });
  return out.slice(0, 5);
}
/** « Für wen » : Radtypen, die nur eine der beiden Marken baut, dazu der günstigere Einstieg. */
export function fuerWenMarken(keys: string[]): Array<[string, string]> {
  const ms = keys.map(marke);
  return ms.map((m, i) => {
    const o = ms[1 - i], nur = TYPEN.filter(([t]) => Number.isFinite(ab(m, t)) && !Number.isFinite(ab(o, t))).map(([, , x]) => x);
    const p = [...(ab(m) < ab(o) * 0.97 ? ['der Einstiegspreis zählt'] : []), ...(nur.length ? [`Sie ${nur.length > 1 ? `${nur.slice(0, -1).join(', ')} oder ${nur[nur.length - 1]}` : nur[0]} suchen; das führt ${o.name} nicht`] : []), ...(zahl(m, 's45') && !zahl(o, 's45') && !offen(o, 's45') ? ['Sie schneller als 25 km/h unterstützt werden wollen'] : [])];
    return [m.name, p.length ? `wenn ${p.join(', oder wenn ')}.` : 'wenn Ihnen Händler, Probefahrt und Ausstattung mehr sagen als der Einstiegspreis; bei den Radtypen deckt die andere Marke dasselbe ab.'];
  });
}
export interface MarkenEintrag { id: string; titel: string; href: string; keys: string[] }
export const MARKENDUELLE: MarkenEintrag[] = DE_PAGES.filter((p) => p.kind === 'marken').map((p) => ({ id: p.id, titel: p.de.nav, href: route(p.id, 'de'), keys: p.marken! }));
