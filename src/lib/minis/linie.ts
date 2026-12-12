/** Outil des pages de marque : familles de la gamme qui entrent dans le budget, le type et le cadre voulus (site du fabricant). */
import { linie, MARKEN } from '../engine';
import { P } from '../engine/params';
import { T, eur, vers, EX, ouiNon, jour, type L } from './_kit';
import { KAT_LABEL } from './_modelle';
import type { Kategorie } from '../engine';
import type { MiniSpec } from '../mini-types';
const KATS: Kategorie[] = ['trekking', 'city', 'suv', 'emtb', 'lastenrad', 'klapprad'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Modellreihe passt in Ihr Budget?', 'Which model line fits your budget?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Budget ${eur(v.budget, l)}, jeder Radtyp`, `Example: budget ${eur(v.budget, l)}, any bike type`),
  inputs: [
    { id: 'marke', label: T(l, 'Marke', 'Brand'), def: 1, decisif: true, options: MARKEN.map((m, i) => ({ value: String(i + 1), label: m.name })) },
    { id: 'budget', label: T(l, 'Ihr Budget', 'Your budget'), def: EX.upe, unit: '€', max: 30000, decisif: true, remember: 'ebikerechnen-upe' },
    { id: 'kat', label: T(l, 'Radtyp', 'Bike type'), def: 0, options: [{ value: '0', label: T(l, 'alle', 'all') }, ...KATS.map((k, i) => ({ value: String(i + 1), label: T(l, KAT_LABEL[k][0], KAT_LABEL[k][1]) }))] },
    { id: 'tief', label: T(l, 'Tiefer Einstieg nötig?', 'Need a low step-through?'), def: 0, options: ouiNon(l) },
  ],
  run: (v) => {
    const m = MARKEN[v.marke - 1];
    const liste = m ? linie(m.key, KATS[v.kat - 1] ?? null, v.budget, v.tief === 1) : [];
    const fmt = (f: (typeof liste)[number]) => (f.preis_von === f.preis_bis || f.nur_ab ? `${T(l, 'ab', 'from')} ${eur(f.preis_von, l)}` : `${eur(f.preis_von, l)} – ${eur(f.preis_bis, l)}`);
    return {
      head: [T(l, `${m?.name ?? ''}: Modellreihen im Budget`, `${m?.name ?? ''}: model lines within budget`), String(liste.length)],
      reponse: liste.length ? String(liste.length) : T(l, 'Keine Reihe im Budget', 'No line within budget'),
      rows: liste.slice(0, 5).map((f) => [f.name, `${fmt(f)}${f.motoren[0] ? ` · ${f.motoren[0]}` : ''}`]),
      note: T(l, `Preise und Motoren laut deutscher Website des Herstellers, gelesen am ${jour(P.gelesen, l)}. Händlerpreise können abweichen.`, `Prices and motors per the manufacturer’s German website, read on ${jour(P.gelesen, l)}. Dealer prices may differ.`),
      ensuite: { texte: T(l, 'Mit dem Preis der Reihe rechnen Sie das Dienstrad netto.', 'Use the line’s price to work out the company bike net cost.'), lien: vers(l, 'dienstrad-rechner', 'Dienstrad-Rechner', 'Company bike calculator') },
    };
  },
  memeEnsuite: 'Le calcul Dienstrad est la suite logique pour toute gamme trouvée.',
});
