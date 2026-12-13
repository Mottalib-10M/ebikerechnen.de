/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://ebikerechnen.de";
export const SITE_NAMES: Record<string, string> = {"de": "E-Bike Rechnen", "en": "E-Bike Rechnen"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Rechnen";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-DE"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (pied de page, place de la FAQ et des sources) : accueils ≤ 30 % de blocs communs (check-regles, 2026-12-03). */
export const TRAME_VARIANTE = 2;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Herausgeber von E-Bike-Rechnern: Dienstrad netto nach der 0,25-%-Regel, Akku und Reichweite, Kosten pro Kilometer, Regeln für Pedelec und S-Pedelec", "en": "Publisher of e-bike calculators for Germany: company bike net cost under the 0.25 % rule, battery range, cost per kilometre, Pedelec and S-Pedelec rules"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners rechnet das Dienstrad so nach, wie die Finanzverwaltung es bewertet: ein Prozent eines auf volle 100 Euro abgerundeten Viertels der Preisempfehlung, dazu Lohnsteuertarif 2026 und Sozialversicherung bis zur Beitragsbemessungsgrenze. Die Modellangaben stammen aus den Datenblättern der Hersteller, die Regeln aus StVG, StVO und FeV. Wir verkaufen keine Räder und vermitteln keine Leasingverträge.", "en": "Radif Partners works through a company bike the way the German tax authorities value it: one percent of a quarter of the list price, rounded down to the full 100 euros, together with the 2026 income tax schedule and social security up to the contribution ceiling. Model figures come from manufacturer data sheets, the rules from the Road Traffic Act, the road traffic regulations and the driving licence regulations. We sell no bikes and broker no lease contracts."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Dienstrad-Leasing per Entgeltumwandlung (gleich lautende Ländererlasse vom 9. Januar 2020)", "Steuerfreie Fahrradüberlassung nach § 3 Nr. 37 EStG", "Pedelec und S-Pedelec im Verkehrsrecht (§ 1 Abs. 3 StVG, FeV, StVO)", "Förderung von E-Lastenrädern durch Bund und Länder"], "en": ["Salary-sacrifice company bike leasing in Germany (state tax decrees of 9 January 2020)", "Tax-free bike provision under section 3 no. 37 of the Income Tax Act", "Pedelecs and S-Pedelecs in German traffic law (StVG, FeV, StVO)", "Federal and state grants for electric cargo bikes"]};
export const CONTACT_EMAIL = "kontakt@ebikerechnen.de";
export const THEME_COLOR = '#B3121B';
export const LOGO_SYMBOL = 'EB';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-S9DXN6SD91';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmo3f6lcp';
export const INDEXNOW_KEY = 'b03531fe3284b5c9a74ac8b76e57e28a';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
