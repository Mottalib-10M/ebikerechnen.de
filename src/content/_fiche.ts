/** Fabrique des fiches modèles : outil « modellrate » fixé sur le prix du modèle, fiche technique et photo (ModellKarte). */
import { defineGuide, type PageDef, type PageText } from '../lib/guide-types';
import modelle from '../data/modelle.json';
export function fiche(o: { id: string; order: number; sources: PageDef['sources']; related: string[]; de: PageText; en: PageText }) {
  const m = (modelle as unknown as { modelle: Array<{ id: string; preis_ab: number }> }).modelle.find((x) => x.id === o.id);
  if (!m) throw new Error(`fiche ${o.id} : modèle absent de data/modelle.json`);
  return defineGuide({ id: o.id, group: 'modelle', order: o.order, mini: 'modellrate', outil: { upe: m.preis_ab }, locked: ['upe'], modell: o.id, sources: o.sources, related: o.related, de: o.de, en: o.en });
}
