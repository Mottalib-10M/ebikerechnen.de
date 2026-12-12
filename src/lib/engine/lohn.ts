/**
 * Lohnsteuer und Sozialversicherung 2026, auf das Jahr gerechnet (§ 32a, § 39b Abs. 2 EStG ; SGB III, V, VI, XI).
 * Vereinfachung, auf der Methodenseite genannt : Jahreslohn = 12 × Monatslohn, keine Freibeträge außer den Pauschbeträgen,
 * Kinderfreibeträge nicht bei Soli und Kirchensteuer, Steuerklassen V und VI nicht gerechnet. Für den Vergleich
 * « mit und ohne Dienstrad » zählt die Differenz : beide Seiten nutzen dieselbe Rechnung.
 */
import { P } from './params';

export interface Person {
  /** Monatsbrutto in Euro. */
  brutto: number;
  /** 1 (auch IV), 2 (alleinerziehend) oder 3. */
  stkl: number;
  /** Kinder unter 25 (Pflegeversicherung ; Klasse II : Entlastungsbetrag). */
  kinder: number;
  /** 0 = keine Kirchensteuer, 8 oder 9 Prozent. */
  kirche: number;
  /** Zusatzbeitrag der Krankenkasse in Prozent. */
  kvzusatz: number;
  /** 1 = Arbeitsort in Sachsen (anderer Arbeitnehmeranteil zur Pflegeversicherung). */
  sachsen: number;
}

const S = P.steuer, V = P.sv;
const T = S.tarif_2026;

/** Einkommensteuer nach § 32a Abs. 1 EStG 2026 (Grundtarif), auf volle Euro abgerundet. */
export function tarif(zve: number): number {
  const x = Math.floor(Math.max(0, zve));
  let st: number;
  if (x <= T.gfb) st = 0;
  else if (x <= T.z1_bis) { const y = (x - T.gfb) / 10000; st = (T.z1_a * y + T.z1_b) * y; }
  else if (x <= T.z2_bis) { const z = (x - T.z1_bis) / 10000; st = (T.z2_a * z + T.z2_b) * z + T.z2_c; }
  else if (x <= T.z3_bis) st = T.z3_satz * x - T.z3_abzug;
  else st = T.z4_satz * x - T.z4_abzug;
  return Math.floor(st);
}

/** Arbeitnehmeranteile zur Sozialversicherung im Monat, gesetzlich versichert. */
export function svMonat(brutto: number, p: Pick<Person, 'kinder' | 'kvzusatz' | 'sachsen'>) {
  const rvBasis = Math.min(Math.max(0, brutto), V.bbg_rv_monat);
  const kvBasis = Math.min(Math.max(0, brutto), V.bbg_kv_monat);
  const rv = rvBasis * V.rv_satz / 200;
  const av = rvBasis * V.av_satz / 200;
  const kv = kvBasis * (V.kv_satz + p.kvzusatz) / 200;
  const halb = p.sachsen ? V.pv_an_sachsen : V.pv_satz / 2;
  const abschlag = p.kinder >= 2 ? Math.min(p.kinder, 5) - 1 : 0;
  const pvSatz = halb + (p.kinder === 0 ? V.pv_zuschlag_kinderlos : 0) - abschlag * V.pv_abschlag_je_kind;
  const pv = kvBasis * pvSatz / 100;
  return { rv, av, kv, pv, summe: rv + av + kv + pv };
}

/** Lohnsteuer, Soli und Kirchensteuer im Jahr für einen Monatslohn (steuerpflichtiger Arbeitslohn). */
export function steuerJahr(steuerBrutto: number, svBrutto: number, p: Person) {
  const jahr = 12 * Math.max(0, steuerBrutto);
  const sv = svMonat(svBrutto, p);
  // Vorsorgepauschale § 39b Abs. 2 Satz 5 Nr. 3 EStG : RV, KV, PV, dazu AV, soweit KV+PV+AV 1.900 € nicht übersteigen.
  const kvpv = 12 * (sv.kv + sv.pv);
  const av = Math.max(0, Math.min(12 * sv.av, 1900 - kvpv));
  const vorsorge = 12 * sv.rv + kvpv + av;
  const entlastung = p.stkl === 2 ? S.entlastungsbetrag_alleinerziehend : 0;
  const zve = Math.max(0, jahr - S.arbeitnehmer_pauschbetrag - S.sonderausgaben_pauschbetrag - vorsorge - entlastung);
  const est = p.stkl === 3 ? 2 * tarif(zve / 2) : tarif(zve);
  const frei = p.stkl === 3 ? S.soli_freigrenze_zusammen : S.soli_freigrenze_einzel;
  const soli = est <= frei ? 0 : Math.min(est * S.soli_satz / 100, (est - frei) * S.soli_milderung / 100);
  const kirche = est * p.kirche / 100;
  return { lohnsteuer: est, soli, kirche, summe: est + soli + kirche, zve };
}

/** Netto im Monat. `vorteil` : geldwerter Vorteil, steuer- und beitragspflichtig, aber nicht ausgezahlt. */
export function netto(barBrutto: number, p: Person, vorteil = 0) {
  const basis = barBrutto + vorteil;
  const sv = svMonat(basis, p);
  const st = steuerJahr(basis, basis, p);
  const abzuege = sv.summe + st.summe / 12;
  return { netto: barBrutto - abzuege, sv: sv.summe, steuer: st.summe / 12, rvBasis: Math.min(basis, P.sv.bbg_rv_monat) };
}
