/** Lastenrad-Förderung : Bund (BAFA, E-Lastenfahrrad-Richtlinie) und die amtlich geprüften Landes- und Stadtprogramme. */
import { P } from './params';
const F = P.foerderung;

/** nutzer : 1 Unternehmen oder Freiberufler, 2 Verein, 3 Gemeinde oder Landkreis, 4 Privatperson, 5 andere Körperschaft des
 *  öffentlichen Rechts (z. B. Hochschule). Antragsberechtigt nach Nr. 3 der Richtlinie : 1 und 5 ; nicht : Vereine, Gebietskörperschaften. */
export function bafa(nutzer: number, preis: number, zgg: number, heute: string) {
  const berechtigt = nutzer === 1 || nutzer === 5;
  const offen = heute <= F.bafa_gueltig_bis;
  const zggOk = zgg >= F.bafa_zgg_min;
  const betrag = Math.min((Math.max(0, preis) * F.bafa_anteil) / 100, F.bafa_max);
  return { berechtigt, offen, zggOk, betrag: berechtigt && offen && zggOk ? betrag : 0, theoretisch: betrag };
}

export type Programm = { id: string; ort: string; land: number; stand: 'offen' | 'leer' | 'beendet'; nutzer: number[]; anteil?: number; max?: number; fest?: number; netto?: boolean; vor_kauf?: boolean; bis?: string; ab?: string; quelle: string };
export const PROGRAMME = (F.programme as unknown as Programm[]);
/** Zuschuss einer Stadt für ein neues E-Lastenrad : 0, wenn beendet, abgelaufen, leer oder für diesen Käufer nicht vorgesehen.
 *  Ein Betrag heißt nur « so viel höchstens » : ob noch Mittel da sind, sagt die Stadt. */
export function stadt(p: Programm, nutzer: number, preis: number, heute: string) {
  if (p.stand !== 'offen' || (p.bis && heute > p.bis) || !p.nutzer.includes(nutzer) || !(preis > 0)) return 0;
  if (p.fest) return Math.min(p.fest, preis);
  return Math.min(((p.netto ? preis / 1.19 : preis) * p.anteil!) / 100, p.max!);
}
