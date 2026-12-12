/** Pedelec, S-Pedelec oder Kraftfahrzeug (§ 1 Abs. 3 StVG ; FeV ; FZV ; StVO). Nur Regeln, die im Gesetz stehen. */
import { P } from './params';
const R = P.recht;

export type Klasse = 'pedelec' | 'spedelec' | 'kfz';
/** Einordnung nach Leistung, Abschaltgeschwindigkeit und Anfahrhilfe ohne Treten. */
export function einordnen(leistungW: number, abschaltKmh: number, ohneTretenKmh: number): Klasse {
  if (leistungW <= R.pedelec_leistung_w && abschaltKmh <= R.pedelec_abschalt_kmh && ohneTretenKmh <= R.schiebehilfe_kmh) return 'pedelec';
  if (abschaltKmh <= R.spedelec_kmh) return 'spedelec';
  return 'kfz';
}

/** Was ein S-Pedelec-Fahrer braucht : Führerschein AM (in B enthalten), Mindestalter, Versicherungskennzeichen, Helm. */
export function spedelecPflichten(alter: number, fuehrerschein: number) {
  // fuehrerschein : 0 keiner, 1 Klasse AM, 2 Klasse B (enthält AM, § 6 Abs. 3 FeV), 3 Mofa-Prüfbescheinigung
  const hatAM = fuehrerschein === 1 || fuehrerschein === 2;
  const altGenug = alter >= R.am_mindestalter;
  const nurInland = alter < R.am_inland_bis_alter;
  return { hatAM, altGenug, nurInland, darf: hatAM && altGenug };
}

/** Nächster Wechsel des Versicherungskennzeichens (Verkehrsjahr ab 1. März, § 52 FZV). */
export function naechsterKennzeichenwechsel(isoHeute: string): string {
  const [j, m] = isoHeute.split('-').map(Number);
  const jahr = m >= 3 ? j + 1 : j;
  return `${jahr}-${R.verkehrsjahr_beginn}`;
}
