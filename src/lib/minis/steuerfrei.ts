/** Outil de la page E-Bike-Leasing : Entgeltumwandlung contre vélo payé en plus par l'employeur (§ 3 Nr. 37 EStG, steuerfrei). */
import { dienstrad } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, vers, EX, BRUTTO_IN, STKL_IN, UPE_IN, person, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Gehaltsumwandlung oder vom Arbeitgeber obendrauf?', 'Salary sacrifice or paid on top by the employer?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${eur(v.brutto, l)} brutto, Rad mit ${eur(v.upe, l)} UVP, Rate ${eur(v.rate, l)}`, `Example: ${eur(v.brutto, l)} gross, bike with a ${eur(v.upe, l)} list price, rate ${eur(v.rate, l)}`),
  inputs: [
    BRUTTO_IN(l), STKL_IN(l), UPE_IN(l),
    { id: 'rate', label: T(l, 'Monatliche Leasingrate', 'Monthly lease rate'), def: EX.rate, unit: '€', max: 2000, decisif: true },
    { id: 'zuschuss', label: T(l, 'Davon zahlt der Arbeitgeber im Monat', 'Of which the employer pays per month'), def: EX.zuschuss, unit: '€', max: 2000, decisif: true, help: T(l, 'Zahlt er die ganze Rate zusätzlich zum Lohn, ist das Rad steuerfrei.', 'If the employer pays the whole rate on top of your salary, the bike is tax-free.') },
  ],
  run: (v) => {
    const base = { upe: v.upe, rate: v.rate, uebernahme: 0, laufzeit: P.dienstrad.laufzeit_monate };
    const umw = dienstrad(person(v), { ...base, zuschuss: v.zuschuss });
    const frei = dienstrad(person(v), { ...base, zuschuss: 0, steuerfrei: 1 });
    const alles = v.zuschuss >= v.rate;
    return {
      head: [alles ? T(l, 'Arbeitgeber zahlt die ganze Rate: steuerfrei', 'Employer pays the whole rate: tax-free') : T(l, 'Sie zahlen netto im Monat', 'You pay net each month'), alles ? eur(0, l) : eur(umw.monat, l)],
      rows: [
        [T(l, 'Mit Gehaltsumwandlung, wie eingegeben', 'With salary sacrifice, as entered'), eur(umw.monat, l)],
        [T(l, 'Wenn der Arbeitgeber alles zusätzlich zahlt', 'If the employer pays everything on top'), eur(frei.monat, l)],
        [T(l, `Unterschied über ${num(P.dienstrad.laufzeit_monate, l)} Monate`, `Difference over ${num(P.dienstrad.laufzeit_monate, l)} months`), eur((umw.monat - frei.monat) * P.dienstrad.laufzeit_monate, l)],
      ],
      details: [[T(l, 'Geldwerter Vorteil bei Umwandlung', 'Taxable benefit with salary sacrifice'), eur(umw.vorteil, l, 2)], [T(l, 'Geldwerter Vorteil, wenn zusätzlich gezahlt', 'Taxable benefit if paid on top'), eur(0, l, 2)]],
      sources: T(l, `§ 3 Nr. 37 EStG (letztmals für ${P.dienstrad.steuerfrei_3_37_letztmals}); gleich lautende Ländererlasse vom 9. Januar 2020.`, `Section 3 no. 37 Income Tax Act (last applies for ${P.dienstrad.steuerfrei_3_37_letztmals}); state tax decrees of 9 January 2020.`),
      ensuite: { texte: T(l, 'Rechnen Sie den ganzen Vertrag mit Übernahme und Rente durch.', 'Work through the whole contract, including buy-out and pension.'), lien: vers(l, 'dienstrad-rechner', 'Zum Dienstrad-Rechner', 'Open the company bike calculator') },
    };
  },
  memeEnsuite: 'Le calcul complet (reprise, retraite) est toujours l’étape suivante, quelle que soit la réponse.',
});
