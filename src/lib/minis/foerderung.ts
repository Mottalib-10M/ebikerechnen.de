/** Outil de la page Lastenrad-Förderung : aide fédérale (BAFA, E-Lastenfahrrad-Richtlinie) selon le statut, plus les programmes
 *  de Land ou de ville relus sur leur page officielle. Un Land sans programme confirmé le dit, sans montant inventé. */
import { bafa, stadt, PROGRAMME } from '../engine';
import { P } from '../engine/params';
import { heute } from '../today';
import { T, eur, num, jour, officiel, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const F = P.foerderung;
const LAENDER = ['Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen', 'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz', 'Saarland', 'Sachsen', 'Sachsen-Anhalt', 'Schleswig-Holstein', 'Thüringen'];
/** Landesprogramme, deren Ende oder Pause wir auf der Seite der Behörde gelesen haben. */
const LAND = F.laender as unknown as Record<string, { stand: 'beendet' | 'pausiert'; am?: string }>;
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
    { id: 'ort', label: T(l, 'Stadt mit geprüftem Programm', 'City with a checked programme'), def: 0, options: [{ value: '0', label: T(l, 'Andere Stadt', 'Another town') }, ...PROGRAMME.map((p, i) => ({ value: String(i + 1), label: p.ort })).sort((a, b) => a.label.localeCompare(b.label, 'de'))], help: T(l, 'Nur Städte, deren Seite wir gelesen haben. Fehlt Ihre, fragen Sie im Rathaus nach.', 'Only towns whose page we have read. If yours is missing, ask the town hall.') },
  ],
  run: (v) => {
    const b = bafa(v.nutzer, v.preis, F.bafa_zgg_min, heute());
    const p = PROGRAMME[v.ort - 1], h = heute(), kommune = p ? stadt(p, v.nutzer, v.preis, h) : 0, land = LAND[String(p?.land ?? v.land)];
    const rows: Array<[string, string]> = [];
    rows.push([T(l, 'Bund (BAFA)', 'Federal (BAFA)'), b.berechtigt ? (b.offen ? eur(b.betrag, l) : T(l, 'Richtlinie abgelaufen', 'guideline expired')) : T(l, 'nicht antragsberechtigt', 'not eligible')]);
    if (!p && v.land) rows.push([LAENDER[v.land - 1], land?.stand === 'pausiert' ? T(l, 'Programm ausgesetzt, keine Bewilligung 2026', 'programme suspended, no approvals in 2026') : land ? T(l, `Landesprogramm beendet${land.am ? ` am ${jour(land.am, l)}` : ''}`, `state programme ended${land.am ? ` on ${jour(land.am, l)}` : ''}`) : T(l, 'kein Landesprogramm amtlich bestätigt', 'no state programme confirmed on an official page')]);
    if (p) rows.push([p.ort, kommune ? T(l, `bis ${eur(kommune, l)}, wenn noch Mittel da sind`, `up to ${eur(kommune, l)} if funds remain`) : p.stand === 'beendet' ? T(l, 'Programm beendet', 'programme ended') : p.stand === 'leer' ? (p.ab && h < p.ab ? T(l, `Topf für 2026 leer, neue Anträge ab ${jour(p.ab, l)}`, `2026 budget spent, new applications from ${jour(p.ab, l)}`) : T(l, 'letzter Topf ausgeschöpft', 'last budget spent')) : !p.nutzer.includes(v.nutzer) ? T(l, 'nicht für diesen Käufer', 'not for this buyer') : T(l, 'abgelaufen', 'expired')]);
    // Doppelförderung schließen die Richtlinien meist aus : der höhere Betrag zählt, nie die Summe.
    const gesamt = Math.max(b.betrag || 0, kommune);
    if (gesamt > 0) rows.push([T(l, 'Preis nach diesem Zuschuss', 'Price after this grant'), eur(v.preis - gesamt, l)]);
    return {
      head: [T(l, 'Höchster Zuschuss, den Sie beantragen können', 'Highest grant you can apply for'), ''],
      reponse: gesamt > 0 ? T(l, `bis ${eur(gesamt, l)}, zu beantragen`, `up to ${eur(gesamt, l)}, on application`) : T(l, 'Kein laufendes Programm für Sie bestätigt', 'No running programme confirmed for you'),
      ton: gesamt > 0 ? 'favorable' : 'attention',
      verdict: true,
      rows,
      alert: b.berechtigt && b.offen ? T(l, `Antrag vor der Bestellung und vor dem ${jour(F.bafa_gueltig_bis, l)} stellen: Danach läuft die Richtlinie aus, und ein unterschriebener Kaufvertrag schließt die Förderung aus.`, `Apply before you order and before ${jour(F.bafa_gueltig_bis, l)}: the guideline ends then, and a signed purchase contract rules out the grant.`) : kommune ? (p.vor_kauf ? T(l, `${p.ort}: Antrag vor dem Kauf stellen und die Zusage abwarten. Es gibt keinen Anspruch, der Topf kann leer sein.`, `${p.ort}: apply before buying and wait for approval. There is no entitlement, and the budget may be spent.`) : T(l, `${p.ort}: Es gibt keinen Anspruch, der Topf kann leer sein. Fragen Sie vor dem Kauf bei der Stadt nach.`, `${p.ort}: there is no entitlement and the budget may be spent. Ask the city before you buy.`)) : undefined,
      details: T(l, `Bund: ${num(F.bafa_anteil, l)} % der Anschaffung, höchstens ${eur(F.bafa_max, l)}, zulässiges Gesamtgewicht mindestens ${num(F.bafa_zgg_min, l)} kg, Kauf innerhalb von ${num(F.bafa_kauf_frist_monate, l)} Monaten nach Bewilligung, Betrieb mindestens ${num(F.bafa_betrieb_jahre, l)} Jahre. Nicht antragsberechtigt: Privatpersonen, Vereine, Gemeinden und Landkreise.`, `Federal: ${num(F.bafa_anteil, l)}% of the purchase, at most ${eur(F.bafa_max, l)}, permissible total weight at least ${num(F.bafa_zgg_min, l)} kg, purchase within ${num(F.bafa_kauf_frist_monate, l)} months of approval, use for at least ${num(F.bafa_betrieb_jahre, l)} years. Not eligible: private persons, associations, municipalities and districts.`),
      sources: T(l, `E-Lastenfahrrad-Richtlinie vom 29. August 2024, läuft laut BAFA vorzeitig zum ${jour(F.bafa_gueltig_bis, l)} aus; Sachsen: Landesamt für Straßenbau und Verkehr; L-Bank, NBank, Thüringer Aufbaubank; Seiten der genannten Städte, gelesen am ${jour(F.gelesen, l)}.`, `E-cargo bike guideline of 29 August 2024, ending early on ${jour(F.bafa_gueltig_bis, l)} according to BAFA; Saxony: state road and transport office; L-Bank, NBank, Thuringia development bank; pages of the cities named, read on ${jour(F.gelesen, l)}.`),
      ensuite: b.berechtigt ? { texte: T(l, 'Antrag beim BAFA stellen, dann erst bestellen.', 'Apply to BAFA first, then order.'), lien: officiel(l, 'foerderdatenbank_elr', 'Programm beim Bund', 'Federal programme') }
        : { texte: T(l, 'Ohne Zuschuss lohnt sich oft das Dienstrad: ein Lastenrad geht auch über den Arbeitgeber.', 'Without a grant, a company bike often pays: a cargo bike can also go through your employer.'), lien: vers(l, 'dienstrad-rechner', 'Lastenrad als Dienstrad rechnen', 'Work out a cargo bike as a company bike') },
    };
  },
});
