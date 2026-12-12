import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Nachgerechnet von',
  skipToContent: 'Zum Inhalt springen', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrümelnavigation', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Was Radfahrer vor dem Kauf fragen', relatedCalculators: 'Weiterrechnen', sourcesTitle: 'Gesetze, Erlasse und Datenblätter', writtenBy: 'Herausgegeben von',
  asOf: 'Werte', lastUpdated: 'gelesen am', footerValidated: 'Lohnsteuer mit dem Rechner des Bundesfinanzministeriums abgeglichen, Modellwerte aus den Datenblättern der Hersteller', footerBrowser: 'Gerechnet in Ihrem Browser · ohne Anmeldung · ohne Telefonnummer · nichts wird gesendet',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Wir sind kein Leasinganbieter, kein Händler, kein Hersteller und keine Behörde, wir verkaufen nichts und leiten keine Anfrage weiter. Die Ergebnisse sind Schätzungen nach den genannten Gesetzen und Erlassen; verbindlich sind Ihre Lohnabrechnung, Ihr Leasingvertrag und die Bescheide der Behörden. Keine Steuer- oder Rechtsberatung. Fotos: Wikimedia Commons, Urheber und Lizenz auf jeder Modellseite.', footerPopular: '', notFound: 'Unter dieser Adresse gibt es keine Seite.',
  readMore: 'Ganzen Absatz lesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Worked through by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'What riders in Germany ask before buying', relatedCalculators: 'Keep calculating', sourcesTitle: 'Laws, tax decrees and data sheets', writtenBy: 'Published by',
  asOf: 'Figures', lastUpdated: 'read on', footerValidated: 'Wage tax checked against the Federal Ministry of Finance calculator, model figures from manufacturer data sheets', footerBrowser: 'Calculated in your browser · no sign-up · no phone number · nothing is sent',
  footerDisclaimer: 'Independent website published by Radif Partners. We are not a leasing company, a dealer, a manufacturer or an authority; we sell nothing and pass on no enquiry. Results are estimates under the laws and decrees cited; your payslip, your lease contract and official decisions are what count. Not tax or legal advice. Photos: Wikimedia Commons, author and licence on every model page.', footerPopular: '', notFound: 'There is no page at this address.',
  readMore: 'Read the whole paragraph',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
