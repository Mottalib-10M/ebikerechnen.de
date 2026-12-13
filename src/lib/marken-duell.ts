/** « Marke A oder Marke B » : Zahlen aus den Reihen der deutschen Hersteller-Websites (data/marken.json). */
import { MARKEN, type Familie } from './engine';
import { formatMoney, formatNumber } from './format';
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
/** « ab 2.599 € (Touring Hybrid) » : günstigste Reihe, die passt, mit ihrem Namen. */
const ab1 = (m: Marke, passt: (f: Familie) => boolean) => { const f = m.familien.filter((x) => x.preis_von > 0 && passt(x)).sort((x, y) => x.preis_von - y.preis_von)[0]; return f ? `${eur(f.preis_von)} (${f.name.split(' / ')[0]})` : 'keine Modellreihe'; };
/** Angabe, dann ein Wert je Marke. */
export function zeilenMarken(keys: string[]): string[][] {
  const ms = keys.map(marke), z = (titel: string, f: (m: Marke) => string) => [titel, ...ms.map(f)];
  const anteil = (k: 'tief' | 's45') => (m: Marke) => { const n = zahl(m, k), alle = m.familien.length; return offen(m, k) ? (n ? `${n} Modellreihen sicher, bei anderen keine Angabe` : 'nicht angegeben') : n === alle ? `alle ${alle} Modellreihen` : n ? `${n} von ${alle} Modellreihen` : 'keine Modellreihe'; };
  return [
    z('Günstigstes Rad ab', (m) => ab1(m, () => true)), z('Günstigste Reihe mit tiefem Einstieg ab', (m) => ab1(m, (f) => f.tief === true)), z('Tiefer Einstieg (leicht aufsteigen)', anteil('tief')),
    ...TYPEN.filter(([t]) => ms.some((m) => Number.isFinite(ab(m, t)))).map(([t, n]) => z(`${n} ab`, (m) => ab1(m, (f) => f.kategorie.includes(t)))),
    z('Teuerste Ausführung', (m) => eur(bis(m))), z('E-Bike-Modellreihen auf der deutschen Website', (m) => String(m.familien.length)),
    z('Motoren', motoren), z('Größter Akku im Programm', (m) => `${num(akku(m))} Wh`), z('Versionen bis 45 km/h', anteil('s45')),
  ];
}
/** Drei Zahlen unter dem Bild. */
export const kurzMarke = (key: string): Array<[string, string]> => { const m = marke(key); return [[eur(ab(m)), 'günstigstes Rad'], [String(m.familien.length), 'Modellreihen'], [`${num(akku(m))} Wh`, 'größter Akku']]; };
/** Kacheln : nur wo ein klarer Abstand besteht (3 % beim Preis, 15 % sonst). */
export function vornMarken(keys: string[]): Array<{ titel: string; name: string; detail: string }> {
  const [a, b] = keys.map(marke), out: Array<{ titel: string; name: string; detail: string }> = [];
  const preis = (titel: string, x: number, y: number) => { if (Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) / Math.max(x, y) >= 0.03) out.push({ titel, name: (x < y ? a : b).name, detail: `ab ${eur(Math.min(x, y))} statt ${eur(Math.max(x, y))}` }); };
  preis('Günstigstes Rad', ab(a), ab(b));
  const tiefAb = (m: Marke) => Math.min(...m.familien.filter((f) => f.tief === true && f.preis_von > 0).map((f) => f.preis_von));
  preis('Günstigstes Rad mit tiefem Einstieg', tiefAb(a), tiefAb(b));
  const alleTief = (m: Marke) => m.familien.every((f) => f.tief === true);
  if (alleTief(a) !== alleTief(b)) { const t = alleTief(a) ? a : b; out.push({ titel: 'Leichtes Aufsteigen', name: t.name, detail: `alle ${t.familien.length} Modellreihen mit tiefem Einstieg` }); }
  for (const [t, n] of TYPEN) if (t === 'city' || t === 'trekking' || t === 'lastenrad' || t === 'emtb') preis(`Günstigeres ${n}`, ab(a, t), ab(b, t));
  const n = [a.familien.length, b.familien.length]; if (Math.abs(n[0] - n[1]) / Math.max(...n) >= 0.15) out.push({ titel: 'Mehr Auswahl', name: (n[0] > n[1] ? a : b).name, detail: `${Math.max(...n)} Modellreihen statt ${Math.min(...n)}` });
  return out.slice(0, 5);
}
/** « Für wen » : Radtypen, die nur eine der beiden Marken baut, dazu der günstigere Einstieg. */
export function fuerWenMarken(keys: string[]): Array<[string, string]> {
  const ms = keys.map(marke);
  return ms.map((m, i) => {
    const o = ms[1 - i], nur = TYPEN.filter(([t]) => Number.isFinite(ab(m, t)) && !Number.isFinite(ab(o, t))).map(([, , x]) => x);
    const eigen = motoren(m).split(', ').filter((x) => !motoren(o).split(', ').includes(x));
    const alleTief = (x: Marke) => x.familien.every((f) => f.tief === true);
    const p = [...(ab(m) < ab(o) * 0.97 ? ['der niedrigste Preis zählt'] : []), ...(alleTief(m) && !alleTief(o) ? ['Sie leicht auf- und absteigen möchten; jede Modellreihe gibt es mit tiefem Einstieg'] : []), ...(nur.length ? [`Sie ${nur.length > 1 ? `${nur.slice(0, -1).join(', ')} oder ${nur[nur.length - 1]}` : nur[0]} suchen; das führt ${o.name} nicht`] : []), ...(eigen.length ? [`Sie einen Motor von ${eigen.length > 1 ? `${eigen.slice(0, -1).join(', ')} oder ${eigen[eigen.length - 1]}` : eigen[0]} wollen`] : []), ...(zahl(m, 's45') && !zahl(o, 's45') && !offen(o, 's45') ? ['Sie schneller als 25 km/h unterstützt werden wollen'] : [])];
    return [m.name, p.length ? `wenn ${p.join(', oder wenn ')}.` : `wenn Ihnen ein Rad bei der Probefahrt besser passt; alle Radtypen von ${m.name} gibt es auch bei ${o.name}.`];
  });
}
