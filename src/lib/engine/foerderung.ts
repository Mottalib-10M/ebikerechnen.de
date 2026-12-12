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

/** Sachsen (RL Lastenfahrrad) : fester Betrag je Rad, für KMU, gemeinnützige Vereine und Kommunen. */
export function sachsen(nutzer: number, elektrisch: boolean) {
  if (nutzer === 4 || nutzer === 5) return 0;
  return elektrisch ? F.sachsen_lastenpedelec : F.sachsen_lastenrad;
}
