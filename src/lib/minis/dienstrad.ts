/** Outil de la page Dienstrad-Rechner : coût net réel d'un vélo de fonction par Entgeltumwandlung, contre l'achat comptant.
 *  Moteur : engine/dienstrad.ts (0,25-%-Regel, Lohnsteuer 2026 recoupée avec le BMF, cotisations sociales 2026). */
import { dienstrad } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, pct, vers, EX, BRUTTO_IN, STKL_IN, UPE_IN, KINDER_IN, KIRCHE_IN, KVZ_IN, SACHSEN_IN, person, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet mich das Dienstrad netto?', 'What does the company bike cost me net?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${eur(v.brutto, l)} brutto, Klasse I, Rad mit ${eur(v.upe, l)} UVP, Rate ${eur(v.rate, l)}`, `Example: ${eur(v.brutto, l)} gross, class I, bike with a ${eur(v.upe, l)} list price, rate ${eur(v.rate, l)}`),
  inputs: [
    BRUTTO_IN(l), STKL_IN(l), UPE_IN(l),
    { id: 'rate', label: T(l, 'Monatliche Leasingrate laut Angebot', 'Monthly lease rate from your offer'), def: EX.rate, unit: '€', max: 2000, decisif: true, help: T(l, 'Mit Versicherung, wenn sie in der Rate steckt.', 'Including insurance if it is part of the rate.') },
    { id: 'zuschuss', label: T(l, 'Zuschuss des Arbeitgebers im Monat', 'Employer contribution per month'), def: EX.zuschuss, unit: '€', max: 2000, avance: true },
    { id: 'uebernahme', label: T(l, 'Übernahmepreis am Ende', 'Buy-out price at the end'), def: EX.uebernahme, unit: '%', max: 100, help: T(l, `In Prozent der UVP. ${num(EX.uebernahme, l)} % sind unsere Annahme; den genauen Wert nennt Ihr Angebot.`, `As a percentage of the list price. ${num(EX.uebernahme, l)}% is our assumption; your offer states the exact value.`) },
    { id: 'laufzeit', label: T(l, 'Laufzeit', 'Term'), def: EX.laufzeit, unit: T(l, 'Monate', 'months'), max: 72, avance: true },
    KINDER_IN(l), KIRCHE_IN(l), KVZ_IN(l), SACHSEN_IN(l),
  ],
  run: (v) => {
    const r = dienstrad(person(v), { upe: v.upe, rate: v.rate, zuschuss: v.zuschuss, uebernahme: v.uebernahme, laufzeit: v.laufzeit });
    const lohnt = r.ersparnis > 0;
    return {
      head: [T(l, 'Ihr Nettogehalt sinkt im Monat um', 'Your net pay falls each month by'), eur(r.monat, l)],
      reponse: lohnt ? T(l, `${eur(r.monat, l)} weniger netto im Monat; am Ende ${eur(r.ersparnis, l)} günstiger als der Kauf`, `${eur(r.monat, l)} less net pay a month; ${eur(r.ersparnis, l)} cheaper than buying in the end`) : T(l, `${eur(r.monat, l)} weniger netto im Monat; am Ende ${eur(-r.ersparnis, l)} teurer als der Kauf`, `${eur(r.monat, l)} less net pay a month; ${eur(-r.ersparnis, l)} more than buying in the end`),
      ton: lohnt ? 'favorable' : 'defavorable',
      rows: [
        [T(l, `Übernahme am Ende (${pct(v.uebernahme, l, 0)} der UVP)`, `Buy-out at the end (${pct(v.uebernahme, l, 0)} of the list price)`), eur(r.uebernahme, l)],
        [T(l, `Gesamt über ${num(r.laufzeit, l)} Monate, mit Übernahme`, `Total over ${num(r.laufzeit, l)} months, with buy-out`), eur(r.leasingGesamt, l)],
        [T(l, 'Barkauf zur UVP', 'Cash purchase at list price'), `${eur(r.kauf, l)} (${lohnt ? T(l, 'Ersparnis', 'saving') : T(l, 'Mehrkosten', 'extra cost')} ${pct(Math.abs(r.ersparnisProzent), l, 0)})`],
      ],
      alert: r.renteMonat >= 0.01 ? T(l, `Rente: rund ${eur(r.renteMonat, l, 2)} weniger im Monat, ein Leben lang. Das ist im Vergleich mit dem Kauf nicht eingerechnet.`, `Pension: about ${eur(r.renteMonat, l, 2)} less per month for life. This is not included in the comparison with buying.`) : undefined,
      details: [
        [T(l, 'Umgewandelt vom Brutto', 'Converted from gross pay'), eur(r.umwandlung, l, 2)],
        [T(l, 'Geldwerter Vorteil (1 % eines Viertels der UVP)', 'Taxable benefit (1% of a quarter of the list price)'), eur(r.vorteil, l, 2)],
        [T(l, 'Weniger Lohnsteuer, Soli, Kirchensteuer', 'Less wage tax, solidarity surcharge, church tax'), eur(r.steuerWeniger, l, 2)],
        [T(l, 'Weniger Sozialabgaben', 'Less social contributions'), eur(r.svWeniger, l, 2)],
        [T(l, 'Weniger rentenversichertes Entgelt', 'Less pensionable pay'), eur(r.rvWeniger, l)],
      ],
      sources: T(l, `Gleich lautende Ländererlasse vom 9. Januar 2020 (Viertel der UVP, auf volle ${num(P.dienstrad.abrundung, l)} € abgerundet); § 32a, § 39b EStG 2026; Beitragssätze und Bemessungsgrenzen 2026; Rentenwert ${eur(P.energie.rentenwert, l, 2)}, Durchschnittsentgelt ${eur(P.energie.durchschnittsentgelt_2026, l)} (vorläufig 2026).`, `State tax decrees of 9 January 2020 (a quarter of the list price, rounded down to the full ${num(P.dienstrad.abrundung, l)} euros); sections 32a and 39b Income Tax Act 2026; 2026 contribution rates and ceilings; pension value ${eur(P.energie.rentenwert, l, 2)}, average pay ${eur(P.energie.durchschnittsentgelt_2026, l)} (provisional 2026).`),
      ensuite: lohnt
        ? { texte: T(l, 'Fragen Sie vor der Unterschrift nach Übernahmepreis, Versicherung und was bei Jobwechsel oder Elternzeit passiert.', 'Before signing, ask about the buy-out price, insurance, and what happens if you change jobs or take parental leave.'), lien: vers(l, 'e-bike-leasing', 'Die Fragen vor dem Vertrag', 'Questions to ask before signing') }
        : { texte: T(l, 'Bei diesem Angebot ist der Barkauf günstiger. Prüfen Sie Rate und Übernahmepreis oder fragen Sie nach einem Zuschuss.', 'With this offer, paying cash is cheaper. Check the rate and buy-out price, or ask for an employer contribution.'), lien: vers(l, 'e-bike-kaufen', 'Kaufen und finanzieren', 'Buying and financing') },
    };
  },
});
