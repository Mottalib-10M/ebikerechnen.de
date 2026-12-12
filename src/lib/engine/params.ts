/** Paramètres du site : `data/params-2026.json` (commun) + un fichier par sujet dans `data/p/` (MASTERFACTORY §4). */
import core from '../../data/params-2026.json';
import steuer from '../../data/p/steuer.json';
import recht from '../../data/p/recht.json';
import foerderung from '../../data/p/foerderung.json';
import energie from '../../data/p/energie.json';
import modelleSrc from '../../data/modelle.json';
import marken from '../../data/marken.json';
export type Src = { url: string; label: { de: string; en: string }; published?: string; retrieved?: string };
const parts = [steuer, recht, foerderung, energie, modelleSrc, marken] as const;
type Merged = typeof core & Omit<typeof steuer, 'sources'> & Omit<typeof recht, 'sources'> & Omit<typeof foerderung, 'sources'> & Omit<typeof energie, 'sources'> & Omit<typeof modelleSrc, 'sources'> & Omit<typeof marken, 'sources'>;
type AllSources = typeof core.sources & typeof steuer.sources & typeof recht.sources & typeof foerderung.sources & typeof energie.sources & typeof modelleSrc.sources & typeof marken.sources;
const merged: Record<string, unknown> = { ...core };
const sources: Record<string, Src> = { ...(core.sources as Record<string, Src>) };
for (const p of parts) { const { sources: s, ...rest } = p as unknown as { sources: Record<string, Src> }; Object.assign(merged, rest); Object.assign(sources, s); }
merged.sources = sources;
export const P = merged as unknown as Merged & { sources: Record<keyof AllSources, Src> };
export type Params = typeof P;
export type SourceKey = keyof AllSources;
