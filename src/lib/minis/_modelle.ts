/** Champs et liens communs aux outils qui lisent les modèles (préfixe « _ » : ignoré par le registre). */
import { MODELLE, type Kategorie, type Modell } from '../engine';
import { T, EX, type L } from './_kit';
import type { MiniInput } from '../mini-types';
/** Eigene Seite (nur Deutsch), sonst das Datenfenster im Katalog. */
export const MODELL_LINK = (l: L, m: Modell) => (l === 'de' && m.seite ? `/de/${m.seite}/` : `${T(l, '/de/e-bike-modelle/', '/en/e-bike-models-germany/')}#${m.id}`);
export const KAT_LABEL: Record<Kategorie, [string, string]> = {
  trekking: ['Trekking', 'trekking'], city: ['City', 'city'], emtb: ['E-MTB', 'e-MTB'], lastenrad: ['Lastenrad', 'cargo bike'],
  spedelec: ['S-Pedelec', 'S-Pedelec'], klapprad: ['Klapprad', 'folding bike'], suv: ['SUV-E-Bike', 'SUV e-bike'], kompakt: ['Kompaktrad', 'compact bike'],
};
export const modellOptions = (filter?: (k: Kategorie[]) => boolean) => MODELLE.filter((m) => !filter || filter(m.kategorie)).map((m, i) => ({ value: String(MODELLE.indexOf(m) + 1), label: m.name, i }));
export const MODELL_IN = (l: L, id: string, label: string, filter?: (k: Kategorie[]) => boolean, def = 0): MiniInput => ({
  id, label, def, decisif: true, choisir: def ? undefined : T(l, 'Modell wählen', 'Choose a model'), options: modellOptions(filter).map(({ value, label }) => ({ value, label })),
});
export const FAHRER_IN = (l: L): MiniInput => ({ id: 'fahrer', label: T(l, 'Ihr Gewicht', 'Your weight'), def: EX.fahrer_kg, unit: 'kg', max: 250, decisif: true, remember: 'ebikerechnen-fahrer' });
export const modellNr = (v: number) => MODELLE[v - 1];
