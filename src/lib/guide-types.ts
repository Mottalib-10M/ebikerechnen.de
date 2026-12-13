/**
 * Une page = UN fichier de données dans `src/content/`. Il porte les deux langues, le texte, la FAQ,
 * les sources, l'outil et les liens ; routes, menus, pied de page, sitemap et hreflang le lisent seuls.
 */
import type { SourceKey, Params } from './engine/params';
import type { Kategorie } from './engine/modelle';

export type Lang = 'de' | 'en';
export type Group = 'dienstrad' | 'kaufen' | 'typen' | 'lastenrad' | 'regeln' | 'marken' | 'modelle';
export interface FAQ { q: string; a: string }

/** Outils d'écriture passés au texte : liens internes, nombres au format de la langue, moteur. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  ecart: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  /** Titre du bloc citable sous l'outil : porte le terme-clé de la page (RECETTE §13). */
  h2?: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
  /** Tableau toujours visible sous la liste (pages de marque : toutes les gammes). */
  vorab?: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** Mini-simulateur de la page (`lib/minis/<mini>.ts`) : seulement s'il répond à une question propre à la page. */
  mini?: string;
  /** Liste de vélos en cartes photo, en tête de page : par type (et types voisins), par marque, par prix maximal. */
  liste?: { kat?: Kategorie; auch?: Kategorie[]; marke?: string; max?: number; tief?: boolean; sortiere?: 'preis' | 'akku' | 'gewicht' };
  /** Page « votre propre duel » : deux vélos au choix, état dans l'adresse. */
  duell?: boolean;
  /** Valeurs données par la page et champs qu'elle fixe (page d'un modèle). */
  outil?: Record<string, number>;
  locked?: string[];
  /** Fiche modèle : id dans data/modelle.json ; la page montre la photo et le tableau des données du fabricant. */
  modell?: string;
  related: string[];
  sources: SourceKey[];
  de: PageText;
  en: PageText;
}
/** Page en allemand seulement (plafond de 100 pages) : duel « A gegen B » ou fiche d'un modèle. */
export interface DePageDef { id: string; kind: 'duell' | 'modell' | 'marken'; modelle: string[]; /** « Marke A oder Marke B » : Schlüssel in data/marken.json. */ marken?: [string, string]; related: string[]; sources: SourceKey[]; de: Omit<PageText, 'slug'> & { /** « Für wen » : ein von Hand geschriebener Satz je Rad oder Marke, nur für dieses Paar. */ fuer?: (h: Helpers) => [string, string] } }
export const defineDe = (g: DePageDef): DePageDef => g;
export const defineGuide = (g: PageDef): PageDef => g;
