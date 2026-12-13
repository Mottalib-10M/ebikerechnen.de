/** Adresse eines Modells : eigene Seite, sonst seine Karte in « Alle Modelle ». Eigene Seiten nur auf Deutsch führen auch aus
 *  dem Englischen dorthin nicht : dort zeigt der Katalog alle Daten. */
import type { Modell } from './engine/modelle';
import { altPaths, route, type Locale } from '../i18n/routes';
export const radHref = (m: Modell, lang: Locale): string => {
  const p = m.seite ? altPaths(`/de/${m.seite}/`)?.[lang] : undefined;
  return p ?? `${route('e-bike-modelle', lang)}#${m.id}`;
};
