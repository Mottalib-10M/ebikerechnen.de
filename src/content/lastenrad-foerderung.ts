import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
import { PROGRAMME } from '../lib/engine/foerderung';
import type { SourceKey } from '../lib/engine/params';
type Land = { stand: 'beendet' | 'pausiert'; am?: string; quelle: SourceKey };
/** Bund, Länder, Arbeitgeber : was es gibt, was ruht, was beendet ist. */
const ueberblick = (H: Helpers) => {
  const de = H.lang === 'de', F = H.P.foerderung, L = F.laender as unknown as Record<string, Land>, S = H.P.recht;
  const land = (k: string, n: string) => [H.src(L[k].quelle, n), L[k].stand === 'pausiert' ? (de ? 'ausgesetzt, 2026 keine Bewilligung' : 'suspended, no approvals in 2026') : (de ? `beendet${L[k].am ? ` am ${H.date(L[k].am!)}` : ''}` : `ended${L[k].am ? ` on ${H.date(L[k].am!)}` : ''}`)];
  return H.table(de ? ['Hilfe', 'Wer', 'Höhe', 'Stand'] : ['Scheme', 'Who', 'Amount', 'Status'], [
    [H.src('bafa_seite', de ? 'Bund: E-Lastenfahrrad-Richtlinie' : 'Federal: e-cargo bike guideline'), de ? 'Firmen, Freiberufler, Hochschulen' : 'businesses, freelancers, universities', `${H.pct(F.bafa_anteil, 0)}, ${de ? 'höchstens' : 'at most'} ${H.eur(F.bafa_max)}`, de ? `offen, endet am ${H.date(F.bafa_gueltig_bis)}` : `open, ends on ${H.date(F.bafa_gueltig_bis)}`],
    [H.a('dienstrad-rechner', de ? 'Dienstrad statt Gehalt' : 'Company bike from gross pay'), de ? 'Angestellte, deren Arbeitgeber mitmacht' : 'employees whose employer takes part', de ? 'je nach Gehalt, der Rechner sagt es' : 'depends on pay, see the calculator', de ? 'läuft, Viertel-Regel bis Ende 2030' : 'running, quarter rule until the end of 2030'],
    [H.a('e-bike-leasing', de ? 'Dienstrad zusätzlich zum Gehalt' : 'Company bike on top of pay'), de ? 'Angestellte, freiwillig vom Arbeitgeber' : 'employees, at the employer’s choice', de ? 'steuerfrei' : 'tax-free', de ? 'läuft bis Ende 2030' : 'running until the end of 2030'],
    ...([['13', de ? 'Sachsen' : 'Saxony'], ['1', 'Baden-Württemberg'], ['9', de ? 'Niedersachsen' : 'Lower Saxony'], ['16', de ? 'Thüringen' : 'Thuringia']] as const).map(([k, n]) => { const [q, st] = land(k, n); return [q, k === '9' ? (de ? 'Privathaushalte' : 'private households') : (de ? 'Firmen, Vereine, Kommunen' : 'businesses, associations, municipalities'), '–', st]; }),
  ], de ? `Gelesen auf den verlinkten amtlichen Seiten am ${H.date(F.gelesen)}. Für die übrigen Länder haben wir kein laufendes Landesprogramm bestätigt gefunden.` : `Read on the linked official pages on ${H.date(F.gelesen)}. For the other states we found no running state programme confirmed.`, ['l', 'l', 'l', 'l']);
};
const staedte = (H: Helpers) => {
  const de = H.lang === 'de', F = H.P.foerderung, rang = { offen: 0, leer: 1, beendet: 2 };
  const wer = (n: number[]) => (n.includes(1) ? (de ? 'Privatleute, Firmen' : 'private buyers, businesses') : n.includes(2) ? (de ? 'Privatleute, Vereine' : 'private buyers, associations') : de ? 'Privatleute' : 'private buyers');
  return H.table(de ? ['Stadt', 'Wer', 'E-Lastenrad', 'Stand'] : ['Town', 'Who', 'E-cargo bike', 'Status'], [...PROGRAMME].sort((a, b) => rang[a.stand] - rang[b.stand] || a.ort.localeCompare(b.ort, 'de')).map((p) => [
    H.src(p.quelle as SourceKey, p.ort), wer(p.nutzer), p.fest ? H.eur(p.fest) : p.anteil ? `${H.pct(p.anteil, 0)}${p.netto ? (de ? ' netto' : ' of net price') : ''}, ${de ? 'höchstens' : 'at most'} ${H.eur(p.max!)}` : '–',
    p.stand === 'offen' ? (de ? `offen${p.bis ? ` bis ${H.date(p.bis)}` : ''}, Mittel erfragen` : `open${p.bis ? ` until ${H.date(p.bis)}` : ''}, ask about funds`) : p.stand === 'beendet' ? (de ? `beendet am ${H.date(p.bis!)}` : `ended on ${H.date(p.bis!)}`) : p.ab ? (de ? `Topf leer, wieder ab ${H.date(p.ab)}` : `budget spent, reopens ${H.date(p.ab)}`) : p.id === 'essen' ? (de ? 'Topf 2025 leer, nichts Neues angekündigt' : '2025 budget spent, nothing new announced') : (de ? 'Topf 2026 ausgeschöpft' : '2026 budget spent'),
  ]), de ? `Seiten der Städte, gelesen am ${H.date(F.gelesen)}. Es gibt nirgends einen Anspruch; die Stadt entscheidet nach Haushaltslage.` : `City pages, read on ${H.date(F.gelesen)}. There is no entitlement anywhere; the city decides by budget.`, ['l', 'l', 'l', 'l']);
};
export default defineGuide({
  id: 'lastenrad-foerderung', group: 'lastenrad', order: 20, mini: 'foerderung',
  sources: ['bafa_seite', 'bafa_richtlinie', 'sachsen_lasuv', 'lbank', 'nbank', 'tab', 'walldorf', 'herne', 'ahaus', 'lingen', 'neumarkt', 'puchheim', 'straubing', 'neuburg', 'verden', 'braunschweig', 'hameln', 'unterfoehring', 'essen', 'stuttgart', 'karlsruhe'],
  related: ['lastenrad', 'dienstrad-rechner', 'e-bike-leasing', 'e-bike-kaufen'],
  de: {
    slug: 'lastenrad-foerderung', nav: 'Lastenrad-Förderung', card: 'Bund, Länder, Städte, Arbeitgeber: was offen, leer oder beendet ist.',
    title: 'Lastenrad-Förderung 2026: Bund, Länder, Städte geprüft',
    description: 'Lastenrad-Förderung 2026: ein Viertel des Preises vom Bund für Firmen, was Länder und Städte zahlen, warum Privatleute meist leer ausgehen. Amtlich geprüft.',
    h1: 'Lastenrad-Förderung 2026: wer bekommt wie viel?',
    h2: 'Lastenrad-Förderung: was amtlich bestätigt ist',
    intro: 'Die Lastenrad-Förderung des Bundes gibt es nur für Unternehmen und öffentliche Einrichtungen, für Privatleute zahlen einzelne Städte. Wählen Sie, wer kauft und wo: Der Rechner nennt den höchsten Zuschuss, den Sie beantragen können.',
    resume: (H) => { const F = H.P.foerderung; return `Die Lastenrad-Förderung des Bundes läuft über die E-Lastenfahrrad-Richtlinie vom 29. August 2024, die seit dem ${H.date(F.bafa_seit)} gilt. Ursprünglich bis zum ${H.date(F.bafa_urspruenglich_bis)} befristet, läuft sie laut BAFA vorzeitig zum ${H.date(F.bafa_gueltig_bis)} aus: Wer sie nutzen will, muss den Antrag vorher stellen. Sie zahlt ${H.pct(F.bafa_anteil, 0)} der Anschaffungskosten, höchstens ${H.eur(F.bafa_max)} je E-Lastenrad oder E-Lastenanhänger. Antragsberechtigt sind private Unternehmen jeder Rechtsform, Freiberufler eingeschlossen, und Körperschaften des öffentlichen Rechts wie Hochschulen. Ausdrücklich ausgeschlossen sind Vereine, Gemeinden und Landkreise, und Privatpersonen sind nicht genannt. Das Rad muss serienmäßig und neu sein, ein zulässiges Gesamtgewicht von mindestens ${H.num(F.bafa_zgg_min)} kg haben und Lasten in einem fest verbundenen Transportraum befördern. Der Antrag kommt vor der Bestellung: Ein unterschriebener Kaufvertrag gilt als Vorhabenbeginn und schließt die Förderung aus. Von den Ländern fördert nach unserem Stand derzeit keines: Sachsen hat sein Programm ausgesetzt, Baden-Württemberg, Niedersachsen und Thüringen haben ihre beendet. Für Privatleute bleiben einzelne Städte, deren Töpfe oft nach wenigen Wochen leer sind.`; },
    faqs: (H) => [
      { q: 'Bekomme ich als Privatperson eine Lastenrad-Förderung?', a: 'Vom Bund nicht, und ein offenes Landesprogramm für Privatleute haben wir nicht gefunden. Einige Städte zahlen aber, zum Beispiel Walldorf, Herne, Lingen oder Straubing; die Tabelle auf dieser Seite nennt Höhe und Stand. Wohnen Sie woanders, fragen Sie im Rathaus nach. Angestellte prüfen außerdem, ob das Lastenrad als Dienstrad über den Arbeitgeber günstiger wird.' },
      { q: 'Wann muss ich den Antrag beim BAFA stellen?', a: `Vor dem Kauf. Nach Nr. 4.1 der Richtlinie gilt schon der Abschluss eines Liefervertrags als Beginn des Vorhabens, und begonnene Vorhaben werden nicht gefördert. Ein unverbindliches Angebot dürfen Sie einholen. Nach der Bewilligung haben Sie ${H.num(H.P.foerderung.bafa_kauf_frist_monate)} Monate Zeit für die Anschaffung und müssen das Rad mindestens ${H.num(H.P.foerderung.bafa_betrieb_jahre)} Jahre betreiben.` },
      { q: 'Wird auch ein Lastenrad ohne Motor gefördert?', a: `Vom Bund nicht, die Richtlinie fördert nur Räder mit elektrischer Unterstützung. Mehrere Städte zahlen dagegen auch für Räder ohne Motor, meist weniger als für ein E-Lastenrad. Sachsen sah ${H.eur(H.P.foerderung.sachsen_lastenrad)} ohne und ${H.eur(H.P.foerderung.sachsen_lastenpedelec)} mit Motor vor, hat das Programm aber ausgesetzt: Im Doppelhaushalt 2025/2026 steht dafür kein Geld. Lesen Sie die Richtlinie Ihrer Stadt, bevor Sie bestellen.` },
      { q: 'Kann ich Bundes- und Landesförderung kombinieren?', a: 'Das regeln die einzelnen Programme, und meist schließen sie die doppelte Förderung derselben Ausgabe aus oder rechnen sie an. Prüfen Sie im Bewilligungsbescheid und in der Landesrichtlinie, ob eine Kumulierung erlaubt ist, und geben Sie andere Zuschüsse im Antrag immer an. Eine verschwiegene Doppelförderung kann zur Rückforderung führen.' },
    ],
    vorab: (H) => `<h2>Alle Hilfen im Überblick: Bund, Land, Arbeitgeber</h2>
${ueberblick(H)}
<h2>Städte mit eigener Lastenrad-Förderung</h2>
${staedte(H)}`,
    body: (H) => `<h2>So gehen Sie vor</h2>
<p>Die Reihenfolge ist fast überall gleich: Angebot einholen, Antrag stellen, Zusage abwarten, dann kaufen. Puchheim und Walldorf nehmen Anträge auch nach dem Kauf an. Was 2027 in den Töpfen liegt, hatten die meisten Städte bis zum 13. Dezember 2026 noch nicht veröffentlicht; Verden nennt den ${H.date('2027-01-01')} als Neustart.</p>
<h2>E-Bike-Förderung ohne Lastenrad</h2>
<p>Für ein gewöhnliches E-Bike zahlt der Bund Privatleuten nichts, und die Stadtprogramme dieser Seite verlangen ein Lastenrad mit fester Ladefläche oder verlängertem Gepäckträger. Die wirksamste Hilfe ist deshalb das Dienstrad: Der Staat verzichtet auf einen Teil der Steuer, wenn der Arbeitgeber das Rad least. Wer selbstständig ist, setzt das Rad als Betriebsausgabe an.</p>
<h2>Was 2027 auf Firmen zukommt</h2>
<p>Das BAFA begründet das frühere Ende der Bundesförderung mit den Haushaltsmitteln für 2027. Eine Nachfolge ist auf seiner Seite nicht angekündigt. Wer ein Lastenrad für den Betrieb braucht, stellt den Antrag also vor dem ${H.date(H.P.foerderung.bafa_gueltig_bis)} und kauft erst nach dem Bescheid.</p>
<h2>Warum diese Liste so kurz ist</h2>
<p>Im Netz kursieren Übersichten mit Dutzenden Kaufprämien, oft mit Programmen, die längst ausgelaufen sind oder deren Topf leer ist. Wir nehmen ein Programm erst auf, wenn wir es auf der Seite des Landes, der Förderbank oder der Stadt gelesen haben, mit Datum. Fehlt Ihr Land hier, heißt das nicht, dass es nichts gibt: Wir konnten es nur nicht amtlich bestätigen. Melden Sie uns ein laufendes Programm mit Link, wir prüfen es.</p>
<h2>Die Voraussetzungen des Bundes im Detail</h2>
<p>Gefördert werden E-Lastenfahrräder und E-Lastenanhänger, deren Transportmöglichkeit fest mit dem Rad verbunden ist und mehr Volumen aufnimmt als ein herkömmliches Fahrrad. Das zulässige Gesamtgewicht muss mindestens ${H.num(H.P.foerderung.bafa_zgg_min)} kg betragen; es steht im Datenblatt des Herstellers. Das Rad dient dem gewerblichen Lastentransport, nicht der Personenbeförderung. Das BAFA führt dazu eine Positivliste förderfähiger Modelle.</p>
<h2>Ohne Zuschuss: das Dienstrad</h2>
<p>Für Angestellte ist das Lastenrad als Dienstrad oft der bessere Weg als jede Prämie. Für ein Pedelec-Lastenrad gilt dieselbe Viertel-Regel wie für jedes Fahrrad, bei hohen Preisen fällt die Ersparnis entsprechend höher aus. Rechnen Sie es mit dem Dienstrad-Rechner nach.</p>`,
  },
  en: {
    slug: 'cargo-bike-grant-germany', nav: 'Cargo bike grants', card: 'Federal, state, city and employer help: open, spent or ended.',
    title: 'Cargo Bike Grant Germany 2026: Federal, State, City Checked',
    description: 'Cargo bike grants in Germany 2026: a quarter of the price from the federal state for firms, what states and cities pay, why private buyers rarely qualify.',
    h1: 'Cargo bike grants in Germany 2026: who gets how much?',
    h2: 'Cargo bike grants in Germany: what is officially confirmed',
    intro: 'Germany’s federal cargo bike grant is only for businesses and public bodies; for private buyers, a few cities pay. Choose who is buying and where: the calculator shows the highest grant you can apply for.',
    resume: (H) => { const F = H.P.foerderung; return `Germany’s federal cargo bike grant runs under the e-cargo bike guideline of 29 August 2024, in force since ${H.date(F.bafa_seit)}. Originally limited until ${H.date(F.bafa_urspruenglich_bis)}, it ends early on ${H.date(F.bafa_gueltig_bis)} according to BAFA: anyone who wants it must apply before then. It pays ${H.pct(F.bafa_anteil, 0)} of the purchase cost, at most ${H.eur(F.bafa_max)} per e-cargo bike or e-cargo trailer. Private businesses of any legal form, freelancers included, and public-law bodies such as universities may apply. Associations, municipalities and districts are expressly excluded, and private persons are not listed. The bike must be series-produced and new, have a permissible total weight of at least ${H.num(F.bafa_zgg_min)} kg and carry loads in a transport space fixed to the bike. You must apply before ordering: a signed purchase contract counts as starting the project and rules out the grant. As far as we could confirm, no state is paying at present: Saxony has suspended its scheme, while Baden-Württemberg, Lower Saxony and Thuringia have ended theirs. Private buyers are left with individual cities, whose budgets are often gone within weeks.`; },
    faqs: (H) => [
      { q: 'Can a private person get a cargo bike grant in Germany?', a: 'Not from the federal government, and we found no open state scheme for private buyers. Some cities do pay, such as Walldorf, Herne, Lingen or Straubing; the table on this page gives amount and status. If you live elsewhere, ask the town hall. Employees should also check whether a cargo bike works out cheaper as a company bike through the employer.' },
      { q: 'When do I have to apply to BAFA?', a: `Before buying. Under point 4.1 of the guideline, signing a supply contract already counts as starting the project, and projects already started are not funded. You may ask for a non-binding quote. After approval you have ${H.num(H.P.foerderung.bafa_kauf_frist_monate)} months to make the purchase and must operate the bike for at least ${H.num(H.P.foerderung.bafa_betrieb_jahre)} years.` },
      { q: 'Are cargo bikes without a motor funded?', a: `Not by the federal government, whose guideline funds only electrically assisted bikes. Several cities do pay for bikes without a motor, usually less than for an electric one. Saxony provided for ${H.eur(H.P.foerderung.sachsen_lastenrad)} without and ${H.eur(H.P.foerderung.sachsen_lastenpedelec)} with a motor but has suspended the scheme, because its 2025/2026 budget contains no money for it. Read your city’s guideline before you order.` },
      { q: 'Can I combine federal and state grants?', a: 'Each scheme sets its own rule, and most exclude funding the same expense twice or offset one grant against the other. Check the approval notice and the state guideline to see whether combining is allowed, and always declare other grants in your application. Undeclared double funding can lead to repayment.' },
    ],
    vorab: (H) => `<h2>Every kind of help: federal, state, employer</h2>
${ueberblick(H)}
<h2>Cities with their own cargo bike grant</h2>
${staedte(H)}`,
    body: (H) => `<h2>How to proceed</h2>
<p>The order is nearly always the same: get a quote, apply, wait for approval, then buy. Puchheim and Walldorf also accept applications after the purchase. Most cities had not published their 2027 budgets by 13 December 2026; Verden gives ${H.date('2027-01-01')} as its restart date.</p>
<h2>Grants for an ordinary e-bike</h2>
<p>For a normal e-bike the federal government pays private buyers nothing, and the city schemes on this page require a cargo bike with a fixed load area or an extended rack. The most effective help is therefore the company bike: the state gives up part of the tax when your employer leases the bike. If you are self-employed, the bike is a business expense.</p>
<h2>Why this list is short</h2>
<p>Online overviews list dozens of purchase grants, often including schemes that ended long ago or whose budget is spent. We only add a scheme once we have read it on the website of the state, the development bank or the city, with a date. If your state is missing, that does not mean there is nothing: we simply could not confirm it officially. Send us a running scheme with a link and we will check it.</p>
<h2>The federal conditions in detail</h2>
<p>The grant covers e-cargo bikes and e-cargo trailers whose cargo space is fixed to the bike and holds more than a normal bicycle. The permissible total weight must be at least ${H.num(H.P.foerderung.bafa_zgg_min)} kg; you will find it in the manufacturer’s data sheet. The bike must be used for commercial goods transport, not passenger transport. BAFA keeps a positive list of eligible models.</p>
<h2>Without a grant: the company bike</h2>
<p>For employees, a cargo bike as a company bike is often a better route than any grant. A cargo Pedelec falls under the same quarter rule as any bicycle, and with high prices the saving grows accordingly. Work it out with the company bike calculator.</p>`,
  },
});
