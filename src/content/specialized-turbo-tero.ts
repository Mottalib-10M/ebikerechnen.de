import { fiche } from './_fiche';
import { rateModell, dienstradAbsatz } from './_fiche-rate';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('specialized-turbo-tero')!;
export default fiche({
  id: 'specialized-turbo-tero', order: 60, sources: ['hersteller_specialized_turbo_tero', 'stvg_1'], related: ['trekking-e-bike', 'city-e-bike', 'diamant-suvea', 'e-bike-vergleich'],
  de: {
    slug: 'specialized-turbo-tero', nav: 'Specialized Turbo Tero', card: 'SUV-E-Bike von Alltag bis Schotter: Preise der Varianten, Motor, Dienstrad.',
    title: 'Specialized Turbo Tero 2026: Preise, Daten, Dienstrad netto',
    description: 'Specialized Turbo Tero: Preise von Tero 3.0 bis 5.0, Motoren und Drehmoment, Akku und Gewicht laut Specialized, mit Foto, und was das Rad als Dienstrad kostet.',
    h1: 'Specialized Turbo Tero: das SUV-E-Bike für Alltag und Schotter',
    h2: 'Das Turbo Tero: ein Rahmen, drei Antriebsstufen',
    intro: 'Das Specialized Turbo Tero ist ein Hardtail mit Alltagsausstattung für Stadt, Pendeln und Schotter. Geben Sie Ihr Gehalt ein: Sie sehen, was das Tero als Dienstrad netto kostet.',
    resume: (H) => { const m = M(H); return `Das Turbo Tero von Specialized ist ein SUV-E-Bike: ein Hardtail mit Federgabel, breiten Reifen und je nach Ausstattung mit Licht, Schutzblechen und Gepäckträger, gebaut für den Weg zur Arbeit wie für Schotter und Waldwege. Die Reihe reicht auf der deutschen Website von der Tero 3.0 bis zur Tero 5.0 EQ, mit regulären Preisen von ${H.eur(m.preis_ab)} bis ${H.eur(m.preis_bis)}; die vollgefederte Tero X liegt darüber. Je nach Stufe treiben unterschiedliche Specialized-Motoren das Rad an, mit Drehmomenten bis ${H.num(m.nm)} Newtonmetern, und Akkus mit ${H.num(m.wh[0])} bis ${H.num(m.wh[1])} Wattstunden. Die Tero 4.0 EQ wiegt laut Specialized ${H.num(m.gewicht, 1)} Kilogramm. Einige Varianten gibt es mit tiefem Einstieg. Ein zulässiges Gesamtgewicht nennt die Website nicht. Als Dienstrad kostet die günstigste Stufe die Beispielperson dieser Website rund ${H.eur(rateModell(H, 'specialized-turbo-tero').monat)} netto im Monat.`; },
    faqs: (H) => [
      { q: 'Wie viel Drehmoment hat das Turbo Tero?', a: 'Laut deutscher Website von Specialized hat die Tero 3.0 einen Motor mit 50 Newtonmetern, die Tero 4.0 EQ 70 und die Tero 5.0 EQ 90. Mehr Drehmoment hilft beim Anfahren, am Berg und mit Gepäck. Wer in flachem Land pendelt, kommt mit der kleinsten Stufe aus.' },
      { q: 'Tero 3.0, Tero 4.0 oder Tero 5.0: welche Stufe?', a: 'Die Stufen unterscheiden sich vor allem im Motor: Mit jeder Stufe steigt das Drehmoment, dazu kommen bessere Schaltung und Federgabel. Die Tero 3.0 hat den kleineren Akku, die Tero 4.0 und die Tero 5.0 den größeren. Für flache Wege reicht die Tero 3.0, für Hügel und Gepäck lohnt die Tero 4.0 oder die Tero 5.0.' },
      { q: 'Ist das Turbo Tero ein Mountainbike?', a: 'Eher ein Allrounder zwischen Trekkingrad und Mountainbike. Mit Federgabel und groben Reifen kommt es über Schotter und leichte Trails, für ruppiges Gelände fehlt ihm aber die Hinterradfederung. Dafür gibt es die vollgefederte Tero X oder ein echtes E-MTB. Für Touren mit Gepäck reicht die Hardtail-Version aber völlig aus.' },
      { q: 'Gibt es das Turbo Tero mit tiefem Einstieg?', a: 'Ja, laut Website gibt es die Tero 4.0 und die Tero 5.0 EQ auch als Step-Through. Der tiefe Einstieg erleichtert das Auf- und Absteigen mit Gepäck und in der Stadt. Prüfen Sie bei der Probefahrt, welche Rahmengröße Ihnen passt. Die Größentabelle steht auf der Website von Specialized.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'specialized-turbo-tero')}
<h2>Regulärer Preis und Aktionspreis</h2>
<p>Specialized zeigt bei einigen Varianten einen durchgestrichenen regulären Preis und einen niedrigeren Aktionspreis. Für das Dienstrad zählt die unverbindliche Preisempfehlung; wir rechnen mit dem regulären Preis. Beim Barkauf zahlen Sie den Preis, den Händler oder Website gerade verlangen.</p>
<h2>Tero oder Tero X</h2>
<p>Die Tero X ist die vollgefederte Schwester des Tero, mit Federung auch am Hinterrad und laut Website ab einem höheren Preis. Sie lohnt sich für Fahrer, die regelmäßig ruppige Wege fahren. Für Pendeln mit gelegentlichen Schotterpassagen reicht das Hardtail, das leichter, günstiger und wartungsärmer ist. Vergleichen Sie beide bei einer Probefahrt auf Ihrer typischen Strecke, am besten mit dem Gepäck, das Sie im Alltag dabeihaben.</p>`,
  },
  en: {
    slug: 'specialized-turbo-tero', nav: 'Specialized Turbo Tero', card: 'SUV e-bike from everyday to gravel: version prices, motor, company bike.',
    title: 'Specialized Turbo Tero Germany 2026: Prices, Specs, Lease',
    description: 'Specialized Turbo Tero in Germany: prices from Tero 3.0 to 5.0, motors and torque, battery and weight per Specialized, with photo and its company bike cost.',
    h1: 'Specialized Turbo Tero: the SUV e-bike for everyday and gravel',
    h2: 'Specialized Turbo Tero: one frame, three drive levels',
    intro: 'The Specialized Turbo Tero is a hardtail with everyday equipment for town, commuting and gravel. Enter your salary to see what the Tero costs net as a company bike.',
    resume: (H) => { const m = M(H); return `The Specialized Turbo Tero is an SUV e-bike: a hardtail with a suspension fork, wide tyres and, depending on the version, lights, mudguards and rack, built for the commute as well as gravel and forest tracks. On the German website the line runs from the Tero 3.0 to the Tero 5.0 EQ, with regular prices from ${H.eur(m.preis_ab)} to ${H.eur(m.preis_bis)}; the full-suspension Tero X sits above. Different Specialized motors drive each level, with torque up to ${H.num(m.nm)} newton metres, and batteries from ${H.num(m.wh[0])} to ${H.num(m.wh[1])} Wh. According to Specialized the Tero 4.0 EQ weighs ${H.num(m.gewicht, 1)} kilograms. Some versions come with a low step-through. The website gives no permissible total weight. As a company bike the cheapest level costs this website’s example person about ${H.eur(rateModell(H, 'specialized-turbo-tero').monat)} net a month.`; },
    faqs: (H) => [
      { q: 'How much torque does the Turbo Tero have?', a: 'According to Specialized’s German website, the Tero 3.0 has a 50 newton-metre motor, the Tero 4.0 EQ 70 and the Tero 5.0 EQ 90. More torque helps when pulling away, on hills and with luggage. If you commute in flat country, the smallest level is enough.' },
      { q: 'Tero 3.0, Tero 4.0 or Tero 5.0: which level?', a: 'The levels differ mainly in the motor: torque rises with each level, along with better gears and fork. The 3.0 has the smaller battery, 4.0 and 5.0 the larger one. For flat routes the 3.0 is enough; for hills and luggage the 4.0 or 5.0 is worth it.' },
      { q: 'Is the Turbo Tero a mountain bike?', a: 'More an all-rounder between trekking bike and mountain bike. With its fork and knobbly tyres it handles gravel and easy trails, but lacks rear suspension for rough ground. For that there is the full-suspension Tero X or a true e-MTB.' },
      { q: 'Is there a step-through Turbo Tero?', a: 'Yes, according to the website the Tero 4.0 and Tero 5.0 EQ are also available as step-through models. The low step-through makes getting on and off with luggage and in town easier. Check which frame size suits you on a test ride.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'specialized-turbo-tero')}
<h2>Regular price and sale price</h2>
<p>For some versions Specialized shows a struck-through regular price and a lower sale price. For a company bike the recommended retail price counts; we calculate with the regular price. Paying cash, you pay whatever the dealer or website is asking at the time.</p>
<h2>Tero or Tero X</h2>
<p>The Tero X is the full-suspension sister of the Tero, with rear suspension too and, according to the website, a higher starting price. It pays off for riders who regularly take rough tracks. For commuting with occasional gravel the hardtail is enough, being lighter, cheaper and easier to maintain. Compare both on a test ride over your usual route, ideally with the luggage you carry every day.</p>`,
  },
});
