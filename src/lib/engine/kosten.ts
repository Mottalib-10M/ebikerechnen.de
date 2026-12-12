/** Kosten rund ums E-Bike : Strom pro Ladung, Kosten pro Kilometer, Finanzierung, Gebrauchtkauf, Zeitwert. Nur Rechnung mit Ihren Zahlen
 *  und dem amtlichen Strompreis (Destatis) : keine erfundenen Durchschnittswerte. */
import { P } from './params';

/** Strom für eine volle Ladung in Euro (ohne Ladeverluste). */
export const ladung = (wh: number, ct = P.energie.strompreis_ct) => (Math.max(0, wh) / 1000) * ct / 100;

/** Stromkosten im Jahr für eine Strecke, aus der Reichweite pro Ladung. */
export function stromJahr(kmJahr: number, wh: number, kmLadung: number, ct = P.energie.strompreis_ct) {
  const ladungen = kmLadung > 0 ? Math.max(0, kmJahr) / kmLadung : 0;
  return { ladungen, euro: ladungen * ladung(wh, ct), proKm: kmLadung > 0 ? ladung(wh, ct) / kmLadung : 0, whProKm: kmLadung > 0 ? wh / kmLadung : 0 };
}

/** Kosten pro Monat und pro Kilometer über die Nutzungsdauer : Kaufpreis minus Restwert, Wartung, Strom. */
export function gesamtkosten(o: { preis: number; jahre: number; restwert: number; wartung: number; kmJahr: number; wh: number; kmLadung: number }) {
  const jahre = Math.max(1, o.jahre);
  const strom = stromJahr(o.kmJahr, o.wh, o.kmLadung).euro;
  const wertverlust = Math.max(0, o.preis - o.restwert);
  const gesamt = wertverlust + jahre * (Math.max(0, o.wartung) + strom);
  const km = jahre * Math.max(0, o.kmJahr);
  return { gesamt, monat: gesamt / (jahre * 12), proKm: km > 0 ? gesamt / km : 0, strom, wertverlust };
}

/** Ratenkredit (Annuität) : Monatsrate, Zinsen gesamt. */
export function finanzierung(preis: number, anzahlung: number, zinsProzent: number, monate: number) {
  const k = Math.max(0, preis - anzahlung), n = Math.max(1, Math.round(monate)), i = Math.max(0, zinsProzent) / 1200;
  const rate = i === 0 ? k / n : (k * i) / (1 - Math.pow(1 + i, -n));
  return { kredit: k, rate, zinsen: rate * n - k, gesamt: anzahlung + rate * n };
}

/** Gebraucht gegen neu : Abschlag in Prozent und Kosten pro verbleibendem Jahr, mit Rücklage für einen neuen Akku. */
export function gebrauchtVergleich(o: { neu: number; gebraucht: number; alter: number; nutzungJahre: number; akkuErsatz: number; akkuNoetig: boolean }) {
  const abschlag = o.neu > 0 ? ((o.neu - o.gebraucht) / o.neu) * 100 : 0;
  const restJahre = Math.max(1, o.nutzungJahre - o.alter);
  const gebrauchtGesamt = o.gebraucht + (o.akkuNoetig ? o.akkuErsatz : 0);
  const proJahrNeu = o.neu / Math.max(1, o.nutzungJahre);
  // Höchstpreis, bei dem das Gebrauchte pro verbleibendem Jahr so viel kostet wie neu (auf 10 € abgerundet, 0 = zu keinem Preis).
  const hoechstpreis = Math.max(0, Math.floor((proJahrNeu * restJahre - (o.akkuNoetig ? o.akkuErsatz : 0)) / 10) * 10);
  return { abschlag, restJahre, gebrauchtGesamt, proJahrGebraucht: gebrauchtGesamt / restJahre, proJahrNeu, hoechstpreis };
}

/** Zeitwert nach n Jahren bei einem jährlichen Wertverlust in Prozent (Ihre Annahme). */
export const zeitwert = (neu: number, verlustProzent: number, jahre: number) => Math.max(0, neu) * Math.pow(1 - Math.min(100, Math.max(0, verlustProzent)) / 100, Math.max(0, jahre));
