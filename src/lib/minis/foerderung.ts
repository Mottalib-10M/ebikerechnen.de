/** Outil de la page Lastenrad-Förderung : aide fédérale (BAFA, E-Lastenfahrrad-Richtlinie) selon le statut, plus les programmes
 *  de Land ou de ville relus sur leur page officielle. Un Land sans programme confirmé le dit, sans montant inventé. */
import { bafa, sachsen } from '../engine';
import { P } from '../engine/params';
import { heute } from '../today';
import { T, eur, num, jour, officiel, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const F = P.foerderung;
const LAENDER = ['Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen', 'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz', 'Saarland', 'Sachsen', 'Sachsen-Anhalt', 'Schleswig-Holstein', 'Thüringen'];
const SACHSEN = LAENDER.indexOf('Sachsen') + 1, BW = LAENDER.indexOf('Baden-Württemberg') + 1;
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Förderung bekomme ich für ein Lastenrad?', 'Which grant can I get for a cargo bike?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Unternehmen, E-Lastenrad für ${eur(v.preis, l)}`, `Example: business, e-cargo bike for ${eur(v.preis, l)}`),
  inputs: [
    { id: 'nutzer', label: T(l, 'Wer kauft?', 'Who is buying?'), def: EX.nutzer, decisif: true, options: [
      { value: '1', label: T(l, 'Unternehmen oder Freiberufler', 'Business or freelancer') }, { value: '4', label: T(l, 'Privatperson', 'Private person') },
      { value: '2', label: T(l, 'Verein', 'Association') }, { value: '3', label: T(l, 'Gemeinde oder Landkreis', 'Municipality or district') }, { value: '5', label: T(l, 'Hochschule, andere öffentliche Körperschaft', 'University, other public body') }] },
    { id: 'preis', label: T(l, 'Kaufpreis des E-Lastenrads', 'Purchase price of the e-cargo bike'), def: EX.preis_lastenrad, unit: '€', max: 50000, decisif: true },
    { id: 'land', label: T(l, 'Bundesland', 'German state'), def: 0, choisir: T(l, 'Bundesland wählen', 'Choose your state'), decisif: true, remember: 'ebikerechnen-land', options: LAENDER.map((n, i) => ({ value: String(i + 1), label: n })) },
  ],
  run: (v) => {
    const b = bafa(v.nutzer, v.preis, F.bafa_zgg_min, heute());
    const sx = v.land === SACHSEN ? sachsen(v.nutzer, true) : 0;
    const rows: Array<[string, string]> = [];
    rows.push([T(l, 'Bund (BAFA)', 'Federal (BAFA)'), b.berechtigt ? (b.offen ? eur(b.betrag, l) : T(l, 'Richtlinie abgelaufen', 'guideline expired')) : T(l, 'nicht antragsberechtigt', 'not eligible')]);
    if (v.land === SACHSEN) rows.push([T(l, 'Sachsen (RL Lastenfahrrad)', 'Saxony (RL Lastenfahrrad)'), sx ? T(l, `${eur(sx, l)} je E-Lastenrad, Mittel vorher erfragen`, `${eur(sx, l)} per e-cargo bike, ask whether funds remain`) : T(l, 'nicht für Privatpersonen', 'not for private persons')]);
    else if (v.land === BW) rows.push([T(l, 'Stuttgart, Karlsruhe', 'Stuttgart, Karlsruhe'), T(l, `beendet am ${jour(F.stuttgart_ende, l)} bzw. bis ${F.karlsruhe_keine_bis} keins geplant`, `ended on ${jour(F.stuttgart_ende, l)}, or none planned until ${F.karlsruhe_keine_bis}`)]);
    else if (v.land) rows.push([T(l, 'Landesprogramm', 'State programme'), T(l, 'für Ihr Land am Stand dieser Seite nicht amtlich bestätigt', 'not confirmed on an official page as of this page’s date')]);
    const gesamt = (b.betrag || 0) + sx;
    return {
      head: [T(l, 'Zuschuss, den Sie beantragen können', 'Grant you can apply for'), ''],
      reponse: gesamt > 0 ? eur(gesamt, l) : T(l, 'Kein laufendes Programm für Sie bestätigt', 'No running programme confirmed for you'),
      ton: gesamt > 0 ? 'favorable' : 'attention',
      verdict: true,
      rows,
      alert: b.berechtigt && b.offen ? T(l, `Antrag vor der Bestellung und vor dem ${jour(F.bafa_gueltig_bis, l)} stellen: Danach läuft die Richtlinie aus, und ein unterschriebener Kaufvertrag schließt die Förderung aus.`, `Apply before you order and before ${jour(F.bafa_gueltig_bis, l)}: the guideline ends then, and a signed purchase contract rules out the grant.`) : undefined,
      details: T(l, `Bund: ${num(F.bafa_anteil, l)} % der Anschaffung, höchstens ${eur(F.bafa_max, l)}, zulässiges Gesamtgewicht mindestens ${num(F.bafa_zgg_min, l)} kg, Kauf innerhalb von ${num(F.bafa_kauf_frist_monate, l)} Monaten nach Bewilligung, Betrieb mindestens ${num(F.bafa_betrieb_jahre, l)} Jahre. Nicht antragsberechtigt: Privatpersonen, Vereine, Gemeinden und Landkreise.`, `Federal: ${num(F.bafa_anteil, l)}% of the purchase, at most ${eur(F.bafa_max, l)}, permissible total weight at least ${num(F.bafa_zgg_min, l)} kg, purchase within ${num(F.bafa_kauf_frist_monate, l)} months of approval, use for at least ${num(F.bafa_betrieb_jahre, l)} years. Not eligible: private persons, associations, municipalities and districts.`),
      sources: T(l, `E-Lastenfahrrad-Richtlinie vom 29. August 2024, läuft laut BAFA vorzeitig zum ${jour(F.bafa_gueltig_bis, l)} aus; Sachsen: RL Lastenfahrrad; Stuttgart und Karlsruhe: Seiten der Städte.`, `E-cargo bike guideline of 29 August 2024, ending early on ${jour(F.bafa_gueltig_bis, l)} according to BAFA; Saxony: RL Lastenfahrrad; Stuttgart and Karlsruhe: city pages.`),
      ensuite: b.berechtigt ? { texte: T(l, 'Antrag beim BAFA stellen, dann erst bestellen.', 'Apply to BAFA first, then order.'), lien: officiel(l, 'foerderdatenbank_elr', 'Programm beim Bund', 'Federal programme') }
        : { texte: T(l, 'Ohne Zuschuss lohnt sich oft das Dienstrad: ein Lastenrad geht auch über den Arbeitgeber.', 'Without a grant, a company bike often pays: a cargo bike can also go through your employer.'), lien: vers(l, 'dienstrad-rechner', 'Lastenrad als Dienstrad rechnen', 'Work out a cargo bike as a company bike') },
    };
  },
});
