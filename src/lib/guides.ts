/** Registre des pages : chaque fichier de `src/content/` (hors accueil, tests et « _ ») est chargé ici. */
import type { PageDef, DePageDef, Group } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>(['../content/*.ts', '!../content/_*.ts', '!../content/accueil.ts', '!../content/*.test.ts'], { eager: true });
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    const base = file.split('/').pop()!.replace(/\.ts$/, '');
    if (g.id !== base) throw new Error(`${file} : id « ${g.id} » ≠ nom du fichier`);
    return g;
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
const deMods = import.meta.glob<{ default: DePageDef }>(['../content/duelle/*.ts', '../content/raeder/*.ts', '../content/marken/*.ts', '!../content/*/_*.ts'], { eager: true });
/** Pages en allemand seulement : duels et fiches supplémentaires. */
export const DE_PAGES: DePageDef[] = Object.entries(deMods).map(([file, m]) => { if (m.default.id !== file.split('/').pop()!.replace(/\.ts$/, '')) throw new Error(`${file} : id « ${m.default.id} » ≠ nom du fichier`); return m.default; });
export const dePageById = (id: string) => DE_PAGES.find((p) => p.id === id);
export const GROUPS: Group[] = ['dienstrad', 'kaufen', 'typen', 'lastenrad', 'regeln', 'marken', 'modelle'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
