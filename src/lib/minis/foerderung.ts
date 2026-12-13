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
    { id: 'ort', label: T(l, 'Wo wohnen oder arbeiten Sie?', 'Where do you live or work?'), def: 0, choisir: T(l, 'Stadt oder Bundesland wählen', 'Choose a town or state'), decisif: true, remember: 'ebikerechnen-ort', options: [...PROGRAMME.map((p, i) => ({ value: String(100 + i), label: p.ort })).sort((a, b) => a.label.localeCompare(b.label, 'de')), ...LAENDER.map((n, i) => ({ value: String(i + 1), label: T(l, `${n}, andere Stadt`, `${n}, another town`) }))], help: T(l, 'Ihre Stadt fehlt? Wählen Sie Ihr Bundesland.', 'Town not listed? Choose your state.') },
  ],
  run: (v) => {
    const b = bafa(v.nutzer, v.preis, F.bafa_zgg_min, heute());
    const p = PROGRAMME[v.ort - 100], h = heute(), kommune = p ? stadt(p, v.nutzer, v.preis, h) : 0, land = LAND[String(p?.land ?? v.ort)];
    const satz = p ? (p.fest ? eur(p.fest, l) : p.anteil ? T(l, `${num(p.anteil, l)} %${p.netto ? ' vom Nettopreis' : ''}, höchstens ${eur(p.max!, l)}`, `${num(p.anteil, l)}%${p.netto ? ' of the net price' : ''}, at most ${eur(p.max!, l)}`) : '') : '';
    const rows: Array<[string, string]> = [];
    if (p) rows.push([p.ort, kommune ? T(l, `${satz}; wenn noch Mittel da sind`, `${satz}; if funds remain`) : p.stand === 'beendet' ? T(l, 'Programm beendet', 'programme ended') : p.stand === 'leer' ? (p.ab && h < p.ab ? T(l, `Topf für 2026 leer, neue Anträge ab ${jour(p.ab, l)}`, `2026 budget spent, new applications from ${jour(p.ab, l)}`) : T(l, 'letzter Topf ausgeschöpft', 'last budget spent')) : !p.nutzer.includes(v.nutzer) ? T(l, 'nicht für diesen Käufer', 'not for this buyer') : T(l, 'abgelaufen', 'expired')]);
    if (!p && v.ort) rows.push([LAENDER[v.ort - 1], land?.stand === 'pausiert' ? T(l, 'Programm ausgesetzt, keine Bewilligung 2026', 'programme suspended, no approvals in 2026') : land ? T(l, `Landesprogramm beendet${land.am ? ` am ${jour(land.am, l)}` : ''}`, `state programme ended${land.am ? ` on ${jour(land.am, l)}` : ''}`) : T(l, 'kein Landesprogramm amtlich bestätigt; einzelne Städte zahlen', 'no state programme confirmed on an official page; some cities pay')]);
    rows.push([T(l, 'Bund (BAFA)', 'Federal (BAFA)'), b.berechtigt ? (b.offen ? eur(b.betrag, l) : T(l, 'Richtlinie abgelaufen', 'guideline expired')) : T(l, 'nicht antragsberechtigt', 'not eligible')]);
    // Doppelförderung schließen die Richtlinien meist aus : der höhere Betrag zählt, nie die Summe.
    const gesamt = Math.max(b.betrag || 0, kommune);
    return {
      head: gesamt > 0 ? [T(l, 'Preis, wenn der volle Zuschuss bewilligt wird', 'Price if the full grant is approved'), eur(v.preis - gesamt, l)] : ['', ''],
      reponse: gesamt > 0 ? T(l, `bis ${eur(gesamt, l)} möglich, kein Anspruch`, `up to ${eur(gesamt, l)} possible, not guaranteed`) : T(l, 'Kein laufendes Programm für Sie bestätigt', 'No running programme confirmed for you'),
      ton: gesamt > 0 ? 'favorable' : 'attention',
      verdict: true,
      rows,
      alert: b.berechtigt && b.offen ? T(l, `Antrag vor der Bestellung und vor dem ${jour(F.bafa_gueltig_bis, l)} stellen: Danach läuft die Richtlinie aus, und ein unterschriebener Kaufvertrag schließt die Förderung aus.`, `Apply before you order and before ${jour(F.bafa_gueltig_bis, l)}: the guideline ends then, and a signed purchase contract rules out the grant.`) : kommune ? (p.vor_kauf ? T(l, `${p.ort}: Antrag vor dem Kauf stellen und die Zusage abwarten. Es gibt keinen Anspruch, der Topf kann leer sein.`, `${p.ort}: apply before buying and wait for approval. There is no entitlement, and the budget may be spent.`) : T(l, `${p.ort}: Es gibt keinen Anspruch, der Topf kann leer sein. Fragen Sie vor dem Kauf bei der Stadt nach.`, `${p.ort}: there is no entitlement and the budget may be spent. Ask the city before you buy.`)) : undefined,
      details: kommune && !b.berechtigt ? T(l, `${p.ort}: ${satz}. ${p.vor_kauf ? 'Antrag vor dem Kauf. ' : ''}Fragen Sie die Stadt: Wer darf beantragen, welche Räder zählen, wie lange muss ich das Rad behalten, gibt es noch Geld? Die Bundesförderung gilt nicht für Privatpersonen, Vereine, Gemeinden und Landkreise.`, `${p.ort}: ${satz}. ${p.vor_kauf ? 'Apply before buying. ' : ''}Ask the town: who may apply, which bikes count, how long must I keep the bike, is there money left? The federal grant is not open to private persons, associations, municipalities or districts.`) : T(l, `Bund: ${num(F.bafa_anteil, l)} % der Anschaffung, höchstens ${eur(F.bafa_max, l)}, zulässiges Gesamtgewicht mindestens ${num(F.bafa_zgg_min, l)} kg, Kauf innerhalb von ${num(F.bafa_kauf_frist_monate, l)} Monaten nach Bewilligung, Betrieb mindestens ${num(F.bafa_betrieb_jahre, l)} Jahre. Nicht antragsberechtigt: Privatpersonen, Vereine, Gemeinden und Landkreise.`, `Federal: ${num(F.bafa_anteil, l)}% of the purchase, at most ${eur(F.bafa_max, l)}, permissible total weight at least ${num(F.bafa_zgg_min, l)} kg, purchase within ${num(F.bafa_kauf_frist_monate, l)} months of approval, use for at least ${num(F.bafa_betrieb_jahre, l)} years. Not eligible: private persons, associations, municipalities and districts.`),
      sources: T(l, `E-Lastenfahrrad-Richtlinie vom 29. August 2024, läuft laut BAFA vorzeitig zum ${jour(F.bafa_gueltig_bis, l)} aus; Sachsen: Landesamt für Straßenbau und Verkehr; L-Bank, NBank, Thüringer Aufbaubank; Seiten der genannten Städte, gelesen am ${jour(F.gelesen, l)}.`, `E-cargo bike guideline of 29 August 2024, ending early on ${jour(F.bafa_gueltig_bis, l)} according to BAFA; Saxony: state road and transport office; L-Bank, NBank, Thuringia development bank; pages of the cities named, read on ${jour(F.gelesen, l)}.`),
      ensuite: b.berechtigt ? { texte: T(l, 'Antrag beim BAFA stellen, dann erst bestellen.', 'Apply to BAFA first, then order.'), lien: officiel(l, 'foerderdatenbank_elr', 'Programm beim Bund', 'Federal programme') }
        : kommune ? { texte: p.vor_kauf ? T(l, `Stellen Sie den Antrag bei der Stadt ${p.ort} und kaufen Sie erst, wenn der Bewilligungsbescheid da ist.`, `Apply to the town of ${p.ort} and buy only once you have the approval notice.`) : T(l, `Fragen Sie bei der Stadt ${p.ort}, ob noch Geld da ist, und kaufen Sie erst danach.`, `Ask the town of ${p.ort} whether money is left, and only then buy.`), lien: officiel(l, p.quelle as never, `Seite der Stadt ${p.ort}`, `Page of ${p.ort}`) }
        : { texte: T(l, 'Ohne Zuschuss lohnt sich oft das Dienstrad: ein Lastenrad geht auch über den Arbeitgeber.', 'Without a grant, a company bike often pays: a cargo bike can also go through your employer.'), lien: vers(l, 'dienstrad-rechner', 'Lastenrad als Dienstrad rechnen', 'Work out a cargo bike as a company bike') },
    };
  },
});
