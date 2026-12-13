/** Duell zweier Modelle : Tabelle, Vorsprung je Kriterium und « für wen », nur aus den Datenblättern. Dieselbe Funktion
 *  für die geschriebenen Duelle (Build) und « Ihr eigenes Duell » (Browser). Fehlt ein Wert bei einem Modell, wird das
 *  Kriterium nicht entschieden. */
import { MODELLE, akkuAb, type Modell } from './engine/modelle';
import { formatMoney, formatNumber, formatDecimal, displayDate } from './format';
import { bafa } from './engine/foerderung';
import { P } from './engine/params';
import { heute } from './today';

export type L = 'de' | 'en';
const T = (l: L, de: string, en: string) => (l === 'de' ? de : en);
const eur = (n: number, l: L) => formatMoney(n, 0, l);
const num = (n: number, l: L, d = 0) => (d ? formatDecimal(n, d, l) : formatNumber(n, 0, l));
export const fehlt = (l: L) => T(l, 'nicht angegeben', 'not stated');
const k = (n: number, l: L, u: string, d = 0) => (n > 0 ? `${num(n, l, d)} ${u}` : fehlt(l));
export const preisText = (m: Modell, l: L) => (m.preis_bis > m.preis_ab ? `${eur(m.preis_ab, l)} – ${eur(m.preis_bis, l)}` : eur(m.preis_ab, l));
/** Was nach Abzug des Rads vom zulässigen Gesamtgewicht für Fahrer und Gepäck bleibt. */
export const frei = (m: Modell) => (m.zgg > 0 && m.gewicht > 0 ? m.zgg - m.gewicht : 0);

/** « 500 Wh » zum Preis « ab » ; ist er keinem Akku zugeordnet, « 600 oder 800 Wh » ; '' = nicht angegeben. */
export const akkuText = (m: Modell, l: L) => (akkuAb(m) ? `${num(akkuAb(m), l)} Wh` : m.wh.length ? `${m.wh.map((w) => num(w, l)).join(T(l, ' oder ', ' or '))} Wh` : '');

/** Preis für Unternehmen nach dem BAFA-Zuschuss : nur Lastenräder ab 170 kg zulässigem Gesamtgewicht und nur bis zum Ende der
 *  Richtlinie ; 0 = entfällt. Ob das Modell auf der Positivliste steht, entscheidet das BAFA (« falls bewilligt »). */
const BAFA_ENDE = P.foerderung.bafa_gueltig_bis;
const FIRMEN = ['Für Firmen nach Bundeszuschuss', 'For businesses after the federal grant'] as const;
const tag = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'de-DE');
export const nachBafa = (m: Modell) => { const z = m.kategorie[0] === 'lastenrad' ? bafa(1, m.preis_ab, m.zgg, heute()).betrag : 0; return z ? m.preis_ab - z : 0; };

/** Datenblatt eines Modells : [Angabe, Wert]. */
export function datenblatt(m: Modell, l: L): Array<[string, string]> {
  return [
    [T(l, 'Preisempfehlung', 'List price'), preisText(m, l)],
    ['Motor', m.nm > 0 ? `${m.motor}, ${T(l, 'bis', 'up to')} ${num(m.nm, l)} Nm${m.nm_update ? T(l, `, per Update bis ${num(m.nm_update, l)} Nm`, `, up to ${num(m.nm_update, l)} Nm after an update`) : ''}` : m.motor],
    [T(l, 'Akku', 'Battery'), m.wh.length ? [akkuText(m, l), m.wh_info?.[l]].filter(Boolean).join('; ') : fehlt(l)],
    [T(l, 'Reichweite laut Hersteller bis', 'Maker’s range up to'), k(m.reichweite ?? 0, l, 'km')],
    [T(l, 'Gewicht', 'Weight'), k(m.gewicht, l, 'kg', 1)],
    [T(l, 'Zulässiges Gesamtgewicht', 'Permissible total weight'), k(m.zgg, l, 'kg')],
    [T(l, 'Bleibt für Fahrer und Gepäck', 'Left for rider and luggage'), k(frei(m), l, 'kg')],
    [T(l, 'Unterstützung bis', 'Assists up to'), `${num(m.kmh, l)} km/h`],
    [T(l, 'Schaltung', 'Gears'), m.antrieb[l] || fehlt(l)],
    [T(l, 'Rahmengrößen', 'Frame sizes'), m.groessen.length ? m.groessen.map((g) => `${g.name}: ${num(g.von, l)}–${num(g.bis, l)} cm`).join(' · ') : fehlt(l)],
    ...(nachBafa(m) ? [[FIRMEN[l === 'de' ? 0 : 1], T(l, `${eur(nachBafa(m), l)}, falls das BAFA bewilligt; Antrag vor dem Kauf, bis ${tag(BAFA_ENDE, l)}`, `${eur(nachBafa(m), l)} if BAFA approves; apply before buying, by ${tag(BAFA_ENDE, l)}`)] as [string, string]] : []),
  ];
}
export function zeilen(ms: Modell[], l: L): Array<[string, ...string[]]> {
  // Besonderheiten aus dem Datenblatt ; der Firmenpreis steht zuletzt und nur, wenn ihn mindestens ein Rad hat.
  const firma = FIRMEN[l === 'de' ? 0 : 1], roh = ms.map((m) => datenblatt(m, l)), mit = roh.some((x) => x.some(([a]) => a === firma));
  const d = roh.map((x, i) => { const z = x.filter(([a]) => a !== firma); z.push([T(l, 'Außerdem', 'Also'), ms[i].extra[l] || fehlt(l)]); if (mit) z.push(x.find(([a]) => a === firma) ?? [firma, T(l, 'nicht bestätigt', 'not confirmed')]); return z; });
  return d[0].map(([a], i) => [a, ...d.map((x) => x[i][1])]);
}

/** Mindestabstand, ab dem ein Rad « vorn » liegt ; darunter : kein klarer Unterschied, weder Kachel noch Rat. */
const ABSTAND: Record<string, number> = { preis: 0.03, akku: 0.15, gewicht: 0.1, nm: 0.1, frei: 0.1 };
/** Bestes gegen zweitbestes Rad (bei drei Rädern zählt der Abstand zum nächsten). */
const knapp = (c: Krit, w: number[]) => { const [a, b] = [...w].sort((x, y) => (c.klein ? x - y : y - x)); return Math.abs(a - b) / Math.max(a, b) < ABSTAND[c.id]; };
const NAME: Record<string, [string, string]> = { preis: ['Preis', 'Price'], akku: ['Akku', 'Battery'], gewicht: ['Gewicht', 'Weight'], nm: ['Drehmoment', 'Torque'], frei: ['Zuladung', 'Payload'] };
/** Kriterien ohne klaren Abstand, « Gewicht (28 kg und 28,8 kg) ». */
export const gleichauf = (ms: Modell[], l: L): string[] => KRIT.flatMap((c) => {
  const w = ms.map(c.wert); if (w.some((x) => !(x > 0)) || !knapp(c, w)) return [];
  const f = [...new Set(w.map((x) => (c.id === 'preis' ? eur(x, l) : `${num(x, l, c.d)} ${c.u}`)))];
  return [`${NAME[c.id][l === 'de' ? 0 : 1]} (${f.length > 1 ? f.join(T(l, ' und ', ' and ')) : T(l, ms.length > 2 ? `alle ${f[0]}` : `beide ${f[0]}`, ms.length > 2 ? `all ${f[0]}` : `both ${f[0]}`)})`];
});

type Krit = { id: string; wert: (m: Modell) => number; klein: boolean; d?: number; u: string; titel: [string, string]; /** Rat, der auch absolut stimmen muss ; null = die Zahl allein begründet keinen. */ rat: (m: Modell) => [string, string] | null };
/** Ab hier trägt man ein Rad nicht mehr « oft » ; und « lange Strecken » nur mit veröffentlichter Reichweite. */
const TRAGBAR_KG = 20, LANG_KM = 100;
const KRIT: Krit[] = [
  { id: 'preis', wert: (m) => m.preis_ab, klein: true, u: '€', titel: ['Günstiger', 'Cheaper'], rat: () => ['der Preis zählt', 'price matters most'] },
  { id: 'akku', wert: akkuAb, klein: false, u: 'Wh', titel: ['Größerer Akku', 'Bigger battery'], rat: (m) => ((m.reichweite ?? 0) >= LANG_KM ? ['lange Strecken ohne Steckdose anstehen', 'you ride long distances between sockets'] : ['Sie seltener laden möchten', 'you want to charge less often']) },
  { id: 'gewicht', wert: (m) => m.gewicht, klein: true, d: 1, u: 'kg', titel: ['Leichter', 'Lighter'], rat: (m) => (m.gewicht < TRAGBAR_KG ? ['Sie das Rad oft tragen oder heben', 'you often carry or lift the bike'] : ['Ihnen leichteres Schieben und Rangieren wichtig ist (zum Tragen bleibt es schwer)', 'easier pushing and manoeuvring matters to you (it is still heavy to carry)']) },
  { id: 'nm', wert: (m) => (m.nm_update ? 0 : m.nm), klein: false, u: 'Nm', titel: ['Stärkerer Motor', 'Stronger motor'], rat: (m) => (m.nm >= 75 ? ['Steigungen oder Last zum Alltag gehören', 'hills or loads are part of your day'] : null) },
  { id: 'frei', wert: frei, klein: false, u: 'kg', titel: ['Mehr Zuladung', 'More payload'], rat: (m) => (frei(m) >= 130 ? ['viel Gewicht mitfährt', 'you carry a lot of weight'] : null) },
];
/** Vorsprung je Kriterium : das Modell vorn und der Abstand ; Gleichstand und fehlende Werte entfallen. */
export function vorsprung(ms: Modell[], l: L): Array<{ id: string; titel: string; m: Modell; detail: string }> {
  const out: Array<{ id: string; titel: string; m: Modell; detail: string }> = [];
  for (const c of KRIT) {
    const w = ms.map(c.wert); if (w.some((x) => !(x > 0))) continue;
    const best = c.klein ? Math.min(...w) : Math.max(...w); if (w.filter((x) => x === best).length > 1 || knapp(c, w)) continue;
    const zweit = [...w].sort((a, b) => (c.klein ? a - b : b - a))[1];
    const f = (x: number) => (c.id === 'preis' ? eur(x, l) : `${num(x, l, c.d)} ${c.u}`);
    out.push({ id: c.id, titel: c.titel[l === 'de' ? 0 : 1], m: ms[w.indexOf(best)], detail: c.id === 'preis' ? T(l, `${f(zweit - best)} weniger`, `${f(zweit - best)} less`) : T(l, `${f(best)} statt ${f(zweit)}`, `${f(best)} rather than ${f(zweit)}`) });
  }
  // Fest eingebauter Akku : zählt nur, wenn der Hersteller des anderen Rads « herausnehmbar » schreibt.
  const raus = ms.filter((m) => !m.akku_fest && /herausnehmbar/.test(m.extra.de)), fest = ms.filter((m) => m.akku_fest);
  if (raus.length === 1 && fest.length === ms.length - 1) out.unshift({ id: 'laden', titel: T(l, 'Laden in der Wohnung', 'Charging indoors'), m: raus[0], detail: T(l, 'Akku herausnehmbar statt fest eingebaut', 'removable rather than built-in battery') });
  return out;
}
/** « Was die Zahlen sagen » : je Kriterium ein Satz, dazu, wo kein Urteil möglich ist und was Wh und Nm bedeuten. */
export function aussagen(ms: Modell[], l: L): string[] {
  const g = gleichauf(ms, l), mehrere = ms.filter((m) => m.wh.length > 1);
  const ohne = (m: Modell, id: string) => KRIT.find((c) => c.id === id)!.wert(m) === 0;
  const fehlend = [['gewicht', T(l, 'Gewicht', 'weight')], ['frei', T(l, 'Zuladung', 'payload')]].map(([id, n]) => [n, ms.filter((m) => ohne(m, id))] as const).filter(([, o]) => o.length);
  return [
    ...ms.filter((m) => m.akku_fest).map((m) => T(l, `${m.name}: Der Akku ist fest eingebaut. Zum Laden braucht das ganze Rad eine Steckdose in der Nähe; ohne Aufzug oder Steckdose im Keller ist das ein Problem.`, `${m.name}: the battery is built in. To charge, the whole bike needs a socket nearby, which is a problem without a lift or a socket in the basement.`)),
    ...(g.length ? [T(l, `Kein klarer Abstand: ${g.join(', ')}.`, `No clear gap: ${g.join(', ')}.`)] : []),
    ...(mehrere.length ? [T(l, 'Beim Akku vergleichen wir die Größe zum Preis „ab“; größere Akkus stehen in der Tabelle.', 'For the battery we compare the size at the “from” price; bigger ones are in the table.')] : []),
    ...mehrere.filter((m) => !m.wh_ab).map((m) => T(l, `${m.name}: Welcher Akku im Ab-Preis steckt, nennt der Hersteller nicht, deshalb kein Urteil zum Akku.`, `${m.name}: the maker does not say which battery the starting price covers, so no verdict on the battery.`)),
    ...ms.filter((m) => m.nm_update).map((m) => T(l, `${m.name}: Der Motor lässt sich laut Hersteller per Update auf bis zu ${m.nm_update} Nm stellen, deshalb kein Urteil zur Motorkraft.`, `${m.name}: per the maker a software update raises the motor to as much as ${m.nm_update} Nm, so no verdict on motor strength.`)),
    ...(ms.some((m) => nachBafa(m)) ? [T(l, 'Der Preis nach Bundeszuschuss gilt nur für Firmen. Privat zahlen einzelne Städte mit; das prüfen Sie auf unserer Seite zur Lastenrad-Förderung.', 'The price after the federal grant is for companies only. Private buyers may get money from some towns; check our cargo bike grant page.')] : []),
    ...fehlend.map(([n, o]) => T(l, `${n} nicht vergleichbar: ${o.map((m) => m.name).join(', ')} ohne Angabe des Herstellers.`, `No comparison of ${n}: the maker gives no figure for ${o.map((m) => m.name).join(', ')}.`)),
    T(l, 'Wh ist die Größe des Akkus, bei gleichem Verbrauch heißt mehr Wh mehr Reichweite; Nm ist die Kraft des Motors am Berg und beim Anfahren.', 'Wh is the size of the battery; at the same consumption, more Wh means more range. Nm is the strength of the motor uphill and when setting off.'),
    ...(ms.filter((m) => m.reichweite).length > 1 ? [T(l, 'Die Kilometer sind Höchstwerte der Hersteller, jeder misst anders: Für den Alltag sind sie nicht direkt vergleichbar.', 'The kilometres are the makers’ best figures and each measures differently, so they are not directly comparable in daily use.')] : []),
  ];
}
export function fuerWen(ms: Modell[], l: L): Array<[Modell, string]> {
  const v = vorsprung(ms, l);
  return ms.map((m) => {
    const p = v.filter((x) => x.m.id === m.id).flatMap((x) => x.id === 'laden' ? T(l, 'Sie den Akku in der Wohnung laden müssen, etwa ohne Aufzug', 'you have to charge the battery in your flat, for instance without a lift') : KRIT.find((c) => c.id === x.id)!.rat(m)?.[l === 'de' ? 0 : 1] ?? []);
    if (m.akku_fest && p.length) p.push(T(l, 'am Stellplatz eine Steckdose ist', 'there is a socket where you park it'));
    const liste = p.length > 1 ? `${p.slice(0, -1).join(', ')} ${T(l, 'und', 'and')} ${p[p.length - 1]}` : p[0];
    return [m, p.length ? T(l, `wenn ${liste}.`, `if ${liste}.`) : T(l, `bei keiner dieser Zahlen deutlich vorn. Was das Rad ausmacht: ${m.extra.de}.`, `not clearly ahead on any of these figures. What sets it apart: ${m.extra.en}.`)];
  });
}
/** Stärken und Schwächen : Platz unter allen Modellen des Haupttyps mit Angabe (dieselbe Gruppe wie der Filter « Radtyp ») ; oberstes bzw. unterstes Drittel. */
export function plaetze(m: Modell, l: L): Array<{ gut: boolean; text: string }> {
  const g = MODELLE.filter((x) => x.kategorie.includes(m.kategorie[0]));
  return KRIT.flatMap((c) => {
    const w = c.wert(m), alle = g.map(c.wert).filter((x) => x > 0); if (!(w > 0) || alle.length < 4) return [];
    const platz = 1 + alle.filter((x) => (c.klein ? x < w : x > w)).length, n = alle.length, dr = Math.ceil(n / 3);
    if (platz > dr && platz <= n - dr) return [];
    const name = NAME[c.id][l === 'de' ? 0 : 1];
    const val = c.id === 'preis' ? `${T(l, 'ab', 'from')} ${eur(w, l)}` : `${num(w, l, c.d)} ${c.u}`;
    return [{ gut: platz <= dr, text: `${name}: ${val}, ${T(l, `Platz ${platz} von ${n}`, `rank ${platz} of ${n}`)}` }];
  });
}
