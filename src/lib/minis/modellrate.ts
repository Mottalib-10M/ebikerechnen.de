/** Outil des fiches modèles : ce que ce modèle coûte net par mois en Dienstrad, contre son prix comptant. Le prix vient de la fiche. */
import { dienstrad } from '../engine';
import { T, eur, num, vers, EX, BRUTTO_IN, STKL_IN, person, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Dieses Modell als Dienstrad: was kostet es netto?', 'This model as a company bike: what does it cost net?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: ${eur(v.brutto, l)} brutto, Klasse I, Rate ${num(v.satz, l, 1)} % der UVP im Monat`, `Example: ${eur(v.brutto, l)} gross, class I, rate ${num(v.satz, l, 1)}% of the list price a month`),
  inputs: [
    { id: 'upe', label: T(l, 'Preisempfehlung des Modells', 'List price of the model'), def: EX.upe, unit: '€', max: 20000, decisif: true },
    BRUTTO_IN(l), STKL_IN(l),
    { id: 'satz', label: T(l, 'Monatsrate in % der UVP laut Angebot', 'Monthly rate as % of list price, from the offer'), def: Math.round((EX.rate / EX.upe) * 1000) / 10, unit: '%', decimals: 1, max: 10, decisif: true },
    { id: 'uebernahme', label: T(l, 'Übernahmepreis am Ende', 'Buy-out price at the end'), def: EX.uebernahme, unit: '%', max: 100, avance: true },
  ],
  run: (v) => {
    const rate = (v.upe * v.satz) / 100;
    const r = dienstrad(person(v), { upe: v.upe, rate, zuschuss: 0, uebernahme: v.uebernahme, laufzeit: EX.laufzeit });
    return {
      head: [T(l, 'Netto weniger im Monat', 'Net pay falls each month by'), eur(r.monat, l)],
      rows: [[T(l, 'Leasingrate', 'Lease rate'), eur(rate, l)], [T(l, `Gesamt über ${num(EX.laufzeit, l)} Monate mit Übernahme`, `Total over ${num(EX.laufzeit, l)} months with buy-out`), eur(r.leasingGesamt, l)], [T(l, 'Barkauf zur UVP', 'Cash at list price'), eur(v.upe, l)]],
      ensuite: { texte: T(l, 'Mit Ihrem echten Angebot, Zuschuss und Rentenabzug rechnen.', 'Run your real offer with employer contribution and pension effect.'), lien: vers(l, 'dienstrad-rechner', 'Zum vollständigen Rechner', 'Open the full calculator') },
    };
  },
  memeEnsuite: 'Le calcul complet est l’étape suivante pour tout modèle.',
});
