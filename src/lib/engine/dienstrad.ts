/**
 * Dienstrad per Entgeltumwandlung gegen Barkauf (gleich lautende Ländererlasse vom 9. Januar 2020, § 3 Nr. 37 EStG).
 * Geldwerter Vorteil im Monat : 1 % eines auf volle 100 € abgerundeten Viertels der unverbindlichen Preisempfehlung.
 * Zahlt der Arbeitgeber die Rate zusätzlich zum ohnehin geschuldeten Lohn, ist die Überlassung steuerfrei (kein Vorteil).
 */
import { P } from './params';
import { netto, type Person } from './lohn';

const D = P.dienstrad;

/** Monatlicher geldwerter Vorteil nach der Viertel-Regel. */
export function vorteil(upe: number): number {
  const viertel = Math.floor((Math.max(0, upe) * D.anteil_upe) / D.abrundung) * D.abrundung;
  return (viertel * D.prozent_monat) / 100;
}

export interface Leasing {
  upe: number;
  /** Monatliche Rate laut Angebot (mit Versicherung, wenn im Angebot enthalten). */
  rate: number;
  /** Zuschuss des Arbeitgebers zur Rate, im Monat. */
  zuschuss: number;
  /** Übernahmepreis am Ende, in Prozent der Preisempfehlung. */
  uebernahme: number;
  /** Laufzeit in Monaten. */
  laufzeit: number;
  /** 1 = der Arbeitgeber zahlt die ganze Rate zusätzlich zum Lohn (§ 3 Nr. 37 EStG). */
  steuerfrei?: number;
  /** Preis bei Barkauf (Standard : die Preisempfehlung). */
  kaufpreis?: number;
}

export function dienstrad(p: Person, l: Leasing) {
  const frei = !!l.steuerfrei;
  const zuschuss = frei ? l.rate : Math.min(Math.max(0, l.zuschuss), l.rate);
  const umwandlung = Math.max(0, l.rate - zuschuss);
  const v = frei ? 0 : vorteil(l.upe);
  const ohne = netto(p.brutto, p);
  const mit = netto(Math.max(0, p.brutto - umwandlung), p, v);
  const monat = ohne.netto - mit.netto; // was das Rad Sie im Monat netto kostet
  const laufzeit = Math.max(1, Math.round(l.laufzeit));
  const uebernahme = (Math.max(0, l.upe) * Math.max(0, l.uebernahme)) / 100;
  const leasingGesamt = monat * laufzeit + uebernahme;
  const kauf = l.kaufpreis ?? l.upe;
  const rvWeniger = Math.max(0, ohne.rvBasis - mit.rvBasis) * laufzeit; // weniger rentenversichertes Entgelt
  const entgeltpunkte = rvWeniger / P.energie.durchschnittsentgelt_2026;
  const renteMonat = entgeltpunkte * P.energie.rentenwert; // so viel weniger Monatsrente, zum heutigen Rentenwert
  return {
    vorteil: v, umwandlung, zuschuss, monat, laufzeit, uebernahme, leasingGesamt, kauf,
    ersparnis: kauf - leasingGesamt,
    ersparnisProzent: kauf > 0 ? ((kauf - leasingGesamt) / kauf) * 100 : 0,
    steuerWeniger: ohne.steuer - mit.steuer, svWeniger: ohne.sv - mit.sv,
    rvWeniger, entgeltpunkte, renteMonat,
    nettoOhne: ohne.netto, nettoMit: mit.netto,
  };
}
