import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de', F = H.P.foerderung;
  return H.table(
    de ? ['Programm', 'Wer', 'Höhe', 'Stand'] : ['Programme', 'Who', 'Amount', 'Status'],
    de ? [
      ['Bund: E-Lastenfahrrad-Richtlinie (BAFA)', 'Unternehmen, Freiberufler, öffentliche Körperschaften', `${H.pct(F.bafa_anteil, 0)}, höchstens ${H.eur(F.bafa_max)}`, `endet vorzeitig am ${H.date(F.bafa_gueltig_bis)}`],
      ['Sachsen: RL Lastenfahrrad', 'KMU, gemeinnützige Vereine, Kommunen', `${H.eur(F.sachsen_lastenpedelec)} je E-Lastenrad, ${H.eur(F.sachsen_lastenrad)} ohne Motor`, 'Richtlinie in Kraft, Mittel vorher erfragen'],
      ['Stuttgart: Förderprogramm E-Lastenrad', 'Familien mit Kind', `${H.eur(F.stuttgart_basis)} plus ${H.eur(F.stuttgart_bonus_autofrei)} Bonus`, `beendet am ${H.date(F.stuttgart_ende)}`],
      ['Karlsruhe', '–', '–', `kein Programm bis ${F.karlsruhe_keine_bis} geplant`],
    ] : [
      ['Federal: e-cargo bike guideline (BAFA)', 'businesses, freelancers, public bodies', `${H.pct(F.bafa_anteil, 0)}, at most ${H.eur(F.bafa_max)}`, `ends early on ${H.date(F.bafa_gueltig_bis)}`],
      ['Saxony: RL Lastenfahrrad', 'SMEs, charitable associations, municipalities', `${H.eur(F.sachsen_lastenpedelec)} per e-cargo bike, ${H.eur(F.sachsen_lastenrad)} without motor`, 'guideline in force, ask whether funds remain'],
      ['Stuttgart: e-cargo bike programme', 'families with a child', `${H.eur(F.stuttgart_basis)} plus a ${H.eur(F.stuttgart_bonus_autofrei)} bonus`, `ended on ${H.date(F.stuttgart_ende)}`],
      ['Karlsruhe', '–', '–', `no programme planned until ${F.karlsruhe_keine_bis}`],
    ],
    de ? `Nur Programme, die wir am ${H.date(H.P.retrieved_at)} auf einer amtlichen Seite gelesen haben.` : `Only programmes we read on an official page on ${H.date(H.P.retrieved_at)}.`,
    ['l', 'l', 'l', 'l']);
};
export default defineGuide({
  id: 'lastenrad-foerderung', group: 'lastenrad', order: 20, mini: 'foerderung',
  sources: ['bafa_seite', 'bafa_richtlinie', 'foerderdatenbank_elr', 'sachsen_rl', 'stuttgart', 'karlsruhe'],
  related: ['lastenrad', 'dienstrad-rechner', 'e-bike-leasing', 'e-bike-kaufen'],
  de: {
    slug: 'lastenrad-foerderung', nav: 'Lastenrad-Förderung', card: 'Bund, Länder, Städte: welcher Zuschuss für wen gilt, mit amtlicher Quelle.',
    title: 'Lastenrad-Förderung 2026: Bund, Länder, Städte geprüft',
    description: 'Lastenrad-Förderung 2026: ein Viertel des Preises vom Bund für Firmen, was Länder und Städte zahlen, warum Privatleute meist leer ausgehen. Amtlich geprüft.',
    h1: 'Lastenrad-Förderung 2026: wer bekommt wie viel?',
    h2: 'Lastenrad-Förderung: was amtlich bestätigt ist',
    intro: 'Die Lastenrad-Förderung des Bundes gibt es nur für Unternehmen und öffentliche Einrichtungen. Wählen Sie, wer kauft und wo: Der Rechner nennt, was am Stand dieser Seite amtlich läuft.',
    resume: (H) => { const F = H.P.foerderung; return `Die Lastenrad-Förderung des Bundes läuft über die E-Lastenfahrrad-Richtlinie vom 29. August 2024, die seit dem ${H.date(F.bafa_seit)} gilt. Ursprünglich bis zum ${H.date(F.bafa_urspruenglich_bis)} befristet, läuft sie laut BAFA vorzeitig zum ${H.date(F.bafa_gueltig_bis)} aus: Wer sie nutzen will, muss den Antrag vorher stellen. Sie zahlt ${H.pct(F.bafa_anteil, 0)} der Anschaffungskosten, höchstens ${H.eur(F.bafa_max)} je E-Lastenrad oder E-Lastenanhänger. Antragsberechtigt sind private Unternehmen jeder Rechtsform, Freiberufler eingeschlossen, und Körperschaften des öffentlichen Rechts wie Hochschulen. Ausdrücklich ausgeschlossen sind Vereine, Gemeinden und Landkreise, und Privatpersonen sind nicht genannt. Das Rad muss serienmäßig und neu sein, ein zulässiges Gesamtgewicht von mindestens ${H.num(F.bafa_zgg_min)} kg haben und Lasten in einem fest verbundenen Transportraum befördern. Der Antrag kommt vor der Bestellung: Ein unterschriebener Kaufvertrag gilt als Vorhabenbeginn und schließt die Förderung aus. Länder und Städte haben eigene Programme, viele davon sind ausgelaufen; wir listen nur, was wir auf einer amtlichen Seite bestätigt gefunden haben.`; },
    faqs: (H) => [
      { q: 'Bekomme ich als Privatperson eine Lastenrad-Förderung?', a: 'Vom Bund nicht: Die E-Lastenfahrrad-Richtlinie richtet sich an Unternehmen und öffentliche Körperschaften. Privatleute waren in der Vergangenheit Zielgruppe einzelner Länder- und Stadtprogramme, etwa in Stuttgart, doch viele sind beendet. Fragen Sie bei Ihrer Stadt oder Gemeinde nach einem laufenden Programm, oder prüfen Sie, ob ein Lastenrad als Dienstrad über Ihren Arbeitgeber günstiger wird.' },
      { q: 'Wann muss ich den Antrag beim BAFA stellen?', a: `Vor dem Kauf. Nach Nr. 4.1 der Richtlinie gilt schon der Abschluss eines Liefervertrags als Beginn des Vorhabens, und begonnene Vorhaben werden nicht gefördert. Ein unverbindliches Angebot dürfen Sie einholen. Nach der Bewilligung haben Sie ${H.num(H.P.foerderung.bafa_kauf_frist_monate)} Monate Zeit für die Anschaffung und müssen das Rad mindestens ${H.num(H.P.foerderung.bafa_betrieb_jahre)} Jahre betreiben.` },
      { q: 'Wird auch ein Lastenrad ohne Motor gefördert?', a: `Vom Bund nicht, die Richtlinie fördert nur Räder mit elektrischer Unterstützung. Sachsen unterscheidet dagegen: ${H.eur(H.P.foerderung.sachsen_lastenrad)} für ein Lastenfahrrad ohne Motor, ${H.eur(H.P.foerderung.sachsen_lastenpedelec)} für ein Lastenpedelec, jeweils für kleine und mittlere Unternehmen, gemeinnützige Vereine und Kommunen. Ob dort noch Mittel bereitstehen, erfragen Sie vor dem Kauf bei der zuständigen Landesstelle.` },
      { q: 'Kann ich Bundes- und Landesförderung kombinieren?', a: 'Das regeln die einzelnen Programme, und meist schließen sie die doppelte Förderung derselben Ausgabe aus oder rechnen sie an. Prüfen Sie im Bewilligungsbescheid und in der Landesrichtlinie, ob eine Kumulierung erlaubt ist, und geben Sie andere Zuschüsse im Antrag immer an. Eine verschwiegene Doppelförderung kann zur Rückforderung führen.' },
    ],
    body: (H) => `<h2>Programme mit amtlicher Quelle</h2>
${tabelle(H)}
<h2>Warum diese Liste so kurz ist</h2>
<p>Im Netz kursieren Übersichten mit Dutzenden Kaufprämien, oft mit Programmen, die längst ausgelaufen sind oder deren Topf leer ist. Wir nehmen ein Programm erst auf, wenn wir es auf der Seite des Landes, der Förderbank oder der Stadt gelesen haben, mit Datum. Fehlt Ihr Land hier, heißt das nicht, dass es nichts gibt: Wir konnten es nur nicht amtlich bestätigen. Melden Sie uns ein laufendes Programm mit Link, wir prüfen es.</p>
<h2>Die Voraussetzungen des Bundes im Detail</h2>
<p>Gefördert werden E-Lastenfahrräder und E-Lastenanhänger, deren Transportmöglichkeit fest mit dem Rad verbunden ist und mehr Volumen aufnimmt als ein herkömmliches Fahrrad. Das zulässige Gesamtgewicht muss mindestens ${H.num(H.P.foerderung.bafa_zgg_min)} kg betragen; es steht im Datenblatt des Herstellers. Das Rad dient dem gewerblichen Lastentransport, nicht der Personenbeförderung. Das BAFA führt dazu eine Positivliste förderfähiger Modelle.</p>
<h2>Ohne Zuschuss: das Dienstrad</h2>
<p>Für Angestellte ist das Lastenrad als Dienstrad oft der bessere Weg als jede Prämie. Für ein Pedelec-Lastenrad gilt dieselbe Viertel-Regel wie für jedes Fahrrad, bei hohen Preisen fällt die Ersparnis entsprechend höher aus. Rechnen Sie es mit dem Dienstrad-Rechner nach.</p>`,
  },
  en: {
    slug: 'cargo-bike-grant-germany', nav: 'Cargo bike grants', card: 'Federal, state and city grants: who gets what, with the official source.',
    title: 'Cargo Bike Grant Germany 2026: Federal, State, City Checked',
    description: 'Cargo bike grants in Germany 2026: a quarter of the price from the federal state for firms, what states and cities pay, why private buyers rarely qualify.',
    h1: 'Cargo bike grants in Germany 2026: who gets how much?',
    h2: 'Cargo bike grants in Germany: what is officially confirmed',
    intro: 'Germany’s federal cargo bike grant is only for businesses and public bodies. Choose who is buying and where: the calculator shows what is officially running as of this page’s date.',
    resume: (H) => { const F = H.P.foerderung; return `Germany’s federal cargo bike grant runs under the e-cargo bike guideline of 29 August 2024, in force since ${H.date(F.bafa_seit)}. Originally limited until ${H.date(F.bafa_urspruenglich_bis)}, it ends early on ${H.date(F.bafa_gueltig_bis)} according to BAFA: anyone who wants it must apply before then. It pays ${H.pct(F.bafa_anteil, 0)} of the purchase cost, at most ${H.eur(F.bafa_max)} per e-cargo bike or e-cargo trailer. Private businesses of any legal form, freelancers included, and public-law bodies such as universities may apply. Associations, municipalities and districts are expressly excluded, and private persons are not listed. The bike must be series-produced and new, have a permissible total weight of at least ${H.num(F.bafa_zgg_min)} kg and carry loads in a transport space fixed to the bike. You must apply before ordering: a signed purchase contract counts as starting the project and rules out the grant. States and cities have their own schemes, many of which have ended; we list only what we found confirmed on an official page.`; },
    faqs: (H) => [
      { q: 'Can a private person get a cargo bike grant in Germany?', a: 'Not from the federal government: the e-cargo bike guideline targets businesses and public bodies. Private buyers were the target of some state and city schemes in the past, Stuttgart for example, but many have ended. Ask your town or municipality about a running scheme, or check whether a cargo bike becomes cheaper as a company bike through your employer.' },
      { q: 'When do I have to apply to BAFA?', a: `Before buying. Under point 4.1 of the guideline, signing a supply contract already counts as starting the project, and projects already started are not funded. You may ask for a non-binding quote. After approval you have ${H.num(H.P.foerderung.bafa_kauf_frist_monate)} months to make the purchase and must operate the bike for at least ${H.num(H.P.foerderung.bafa_betrieb_jahre)} years.` },
      { q: 'Are cargo bikes without a motor funded?', a: `Not by the federal government, whose guideline funds only electrically assisted bikes. Saxony distinguishes: ${H.eur(H.P.foerderung.sachsen_lastenrad)} for a cargo bike without a motor, ${H.eur(H.P.foerderung.sachsen_lastenpedelec)} for an electric one, each for small and medium-sized businesses, charitable associations and municipalities. Ask the responsible state office whether funds remain before you buy.` },
      { q: 'Can I combine federal and state grants?', a: 'Each scheme sets its own rule, and most exclude funding the same expense twice or offset one grant against the other. Check the approval notice and the state guideline to see whether combining is allowed, and always declare other grants in your application. Undeclared double funding can lead to repayment.' },
    ],
    body: (H) => `<h2>Schemes with an official source</h2>
${tabelle(H)}
<h2>Why this list is short</h2>
<p>Online overviews list dozens of purchase grants, often including schemes that ended long ago or whose budget is spent. We only add a scheme once we have read it on the website of the state, the development bank or the city, with a date. If your state is missing, that does not mean there is nothing: we simply could not confirm it officially. Send us a running scheme with a link and we will check it.</p>
<h2>The federal conditions in detail</h2>
<p>The grant covers e-cargo bikes and e-cargo trailers whose cargo space is fixed to the bike and holds more than a normal bicycle. The permissible total weight must be at least ${H.num(H.P.foerderung.bafa_zgg_min)} kg; you will find it in the manufacturer’s data sheet. The bike must be used for commercial goods transport, not passenger transport. BAFA keeps a positive list of eligible models.</p>
<h2>Without a grant: the company bike</h2>
<p>For employees, a cargo bike as a company bike is often a better route than any grant. A cargo Pedelec falls under the same quarter rule as any bicycle, and with high prices the saving grows accordingly. Work it out with the company bike calculator.</p>`,
  },
});
