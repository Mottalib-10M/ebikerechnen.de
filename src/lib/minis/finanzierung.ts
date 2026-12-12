/** Outil de la page E-Bike kaufen : paiement comptant ou crédit en mensualités (annuité). */
import { finanzierung } from '../engine';
import { T, eur, num, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bar zahlen oder in Raten?', 'Pay cash or in instalments?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Rad für ${eur(v.preis, l)}, ${num(v.monate, l)} Monate, ${num(v.zins, l, 1)} % Sollzins`, `Example: bike for ${eur(v.preis, l)}, ${num(v.monate, l)} months, ${num(v.zins, l, 1)}% borrowing rate`),
  inputs: [
    { id: 'preis', label: T(l, 'Kaufpreis', 'Purchase price'), def: EX.upe, unit: '€', max: 20000, decisif: true, remember: 'ebikerechnen-upe' },
    { id: 'anzahlung', label: T(l, 'Anzahlung', 'Down payment'), def: EX.anzahlung, unit: '€', max: 20000 },
    { id: 'zins', label: T(l, 'Sollzins pro Jahr laut Angebot', 'Annual borrowing rate from the offer'), def: EX.zins, unit: '%', decimals: 2, max: 30, decisif: true, help: T(l, '0 eintragen bei einer 0-%-Finanzierung.', 'Enter 0 for a 0% finance offer.') },
    { id: 'monate', label: T(l, 'Laufzeit', 'Term'), def: EX.finanz_monate, unit: T(l, 'Monate', 'months'), max: 120 },
  ],
  run: (v) => {
    const f = finanzierung(v.preis, v.anzahlung, v.zins, v.monate);
    return {
      head: [T(l, 'Monatliche Rate', 'Monthly instalment'), eur(f.rate, l)],
      rows: [[T(l, 'Zinsen insgesamt', 'Total interest'), eur(f.zinsen, l)], [T(l, 'Sie zahlen insgesamt', 'You pay in total'), eur(f.gesamt, l)], [T(l, 'Barkauf', 'Cash purchase'), eur(v.preis, l)]],
      note: T(l, 'Rechnung mit festem Sollzins, ohne Gebühren und ohne Restschuldversicherung.', 'Fixed borrowing rate, no fees, no payment protection insurance.'),
      ensuite: { texte: T(l, 'Als Angestellte zahlen Sie die Rate beim Dienstrad aus dem Brutto: vergleichen Sie.', 'As an employee, a company bike rate comes out of gross pay: compare.'), lien: vers(l, 'dienstrad-rechner', 'Dienstrad gegenrechnen', 'Compare with a company bike') },
    };
  },
  memeEnsuite: 'La comparaison avec le Dienstrad vaut pour toute mensualité.',
});
