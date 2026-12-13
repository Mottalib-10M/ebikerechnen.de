import { fiche } from './_fiche';
import { rateModell, dienstradAbsatz } from './_fiche-rate';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('specialized-turbo-levo-4')!;
export default fiche({
  id: 'specialized-turbo-levo-4', order: 50, sources: ['hersteller_specialized_turbo_levo_4', 'stvg_1'], related: ['e-mtb', 'haibike', 'cube-e-bike', 'e-bike-akku'],
  de: {
    slug: 'specialized-turbo-levo-4', nav: 'Specialized Turbo Levo 4', card: 'Vollgefedertes E-MTB der vierten Generation: Preise, Motor, Akku, Dienstrad.',
    title: 'Specialized Turbo Levo 4 2026: Preise, Daten, Dienstrad',
    description: 'Specialized Turbo Levo 4: Preise von Alloy bis S-Works, Motor 3.1, Akku, Gewicht und Federung laut Specialized, mit Foto, und was es als Dienstrad kostet.',
    h1: 'Specialized Turbo Levo 4: das Trail-E-MTB im Überblick',
    h2: 'Specialized Turbo Levo 4: was die Varianten trennt',
    intro: 'Das Specialized Turbo Levo 4 ist ein vollgefedertes E-Mountainbike für Trails. Sie sehen Stärken, Schwächen und den Dienstrad-Preis der günstigsten Variante.',
    resume: (H) => { const m = M(H); return `Das Turbo Levo von Specialized ist eines der bekanntesten vollgefederten E-Mountainbikes, und die vierte Generation ist auf der deutschen Website in mehreren Varianten zu haben, von Alloy über Comp und Pro bis zur S-Works. Laut Specialized liegt die reguläre Preisempfehlung zwischen ${H.eur(m.preis_ab)} und ${H.eur(m.preis_bis)}; am Lesedatum zeigte die Website bei mehreren Varianten zusätzlich einen niedrigeren Aktionspreis. Alle fahren mit dem eigenen Motor Specialized 3.1, in der Comp mit ${H.num(m.nm)} Newtonmetern, in der S-Works etwas stärker, und einem Akku mit ${H.num(m.wh[0])} Wattstunden, bei der S-Works ${H.num(m.wh[1])}. Das Levo ist vollgefedert, mit mehr Federweg vorn als hinten, und es rollt auf einem großen Vorder- und einem kleineren Hinterrad. Das Gewicht liegt bei der Alloy, der günstigsten Version, laut Hersteller bei ${H.num(m.gewicht, 1)} Kilogramm. Ein zulässiges Gesamtgewicht nennt die Website nicht; fragen Sie danach, wenn Sie schwer sind oder viel Ausrüstung tragen.`; },
    faqs: (H) => [
      { q: 'Welche Turbo Levo 4 Variante lohnt sich?', a: 'Motor und Akku sind bei Alloy, Comp und Pro gleich; die Varianten unterscheiden sich in Rahmenmaterial, Federung, Schaltung und Bremsen. Für die meisten Trailfahrer bietet die Comp ein gutes Verhältnis von Ausstattung zu Preis. Die S-Works ist leichter und hat den stärkeren Motor, kostet aber ein Vielfaches.' },
      { q: 'Welche Preisempfehlung gilt beim Dienstrad?', a: 'Für den geldwerten Vorteil zählt die unverbindliche Preisempfehlung des Herstellers, nicht ein Aktionspreis. Specialized zeigt auf der Website bei einigen Varianten einen durchgestrichenen regulären Preis und einen niedrigeren Angebotspreis. Wir rechnen mit dem regulären Preis; fragen Sie Ihren Leasinganbieter, welchen er ansetzt.' },
      { q: 'Wie viel wiegt das Turbo Levo 4?', a: `Laut Specialized wiegt die Alloy ${H.num(M(H).gewicht, 1)} Kilogramm, die Comp mit Carbonrahmen etwas weniger, die Pro und die S-Works noch etwas weniger. Die Angaben gelten für lackierte Rahmen, wie abgebildet, und schwanken je nach Größe und Ausstattung. Für ein vollgefedertes E-MTB mit großem Akku ist das im üblichen Rahmen.` },
      { q: 'Für welches Gelände ist das Turbo Levo gedacht?', a: 'Für Trails und All-Mountain-Touren: bergauf mit Motorhilfe, bergab mit genug Federweg für Wurzeln, Steine und Sprünge. Für reine Forstwege reicht ein günstigeres Hardtail; für sehr steile Enduro-Abfahrten gibt es Räder mit noch mehr Federweg. Für Touren mit viel Asphalt ist ein Trekking- oder SUV-Rad bequemer.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'specialized-turbo-levo-4')}
<h2>Größen</h2>
<p>Specialized bietet das Levo in den Größen S1 bis S6 an, je nach Variante ab S1 oder S2; die Größen tragen keine Zentimeterangabe im Namen. Die Tabelle steht auf der Website des Herstellers; eine Probefahrt beim Händler klärt, welche Größe zu Ihnen passt.</p>
<h2>Motor und Akku im Gelände</h2>
<p>Der Specialized-Motor arbeitet mit einer eigenen App, in der sich Unterstützung und Reichweite einstellen lassen. Der große Akku ist im Rahmen verbaut; für lange Touren mit vielen Höhenmetern lohnt es, die Reichweite zuerst auf bekannten Runden zu prüfen. Wer häufig in den Alpen fährt, plant Ladepausen ein, denn im Gelände sinkt die Reichweite schnell. Fragen Sie beim Händler, welche Wartungsintervalle Specialized für Motor und Federung vorgibt.</p>`,
  },
  en: {
    slug: 'specialized-turbo-levo-4', nav: 'Specialized Turbo Levo 4', card: 'Fourth-generation full-suspension e-MTB: prices, motor, battery, company bike.',
    title: 'Specialized Turbo Levo 4 Germany 2026: Prices, Specs, Lease',
    description: 'Specialized Turbo Levo 4 in Germany: prices from Alloy to S-Works, 3.1 motor, battery, weight and travel per Specialized, with photo and its company bike cost.',
    h1: 'Specialized Turbo Levo 4: the trail e-MTB at a glance',
    h2: 'Specialized Turbo Levo 4: what separates the versions',
    intro: 'The Specialized Turbo Levo 4 is a full-suspension e-mountain bike for trails. You see strengths, weaknesses and the company bike cost of the cheapest version.',
    resume: (H) => { const m = M(H); return `The Specialized Turbo Levo is one of the best-known full-suspension e-mountain bikes, and the fourth generation is available on the German website in several versions, from Alloy through Comp and Pro to S-Works. According to Specialized the regular list price runs from ${H.eur(m.preis_ab)} to ${H.eur(m.preis_bis)}; on the date we read it, the website also showed a lower sale price for several versions. All use Specialized’s own 3.1 motor, with ${H.num(m.nm)} newton metres on the Comp and slightly more on the S-Works, and an ${H.num(m.wh[0])} Wh battery, ${H.num(m.wh[1])} Wh on the S-Works. The Levo is fully suspended, with more travel at the front than at the rear, and rolls on a large front and smaller rear wheel. According to the manufacturer the Alloy, the cheapest version, weighs ${H.num(m.gewicht, 1)} kilograms. The website gives no permissible total weight; ask for it if you are heavy or carry a lot of kit.`; },
    faqs: (H) => [
      { q: 'Which Turbo Levo 4 version is worth it?', a: 'Motor and battery are the same on Alloy, Comp and Pro; the versions differ in frame material, suspension, gears and brakes. For most trail riders the Comp offers a good balance of equipment and price. The S-Works is lighter and has the stronger motor, but costs several times as much.' },
      { q: 'Which list price counts for a company bike?', a: 'For the taxable benefit, the manufacturer’s recommended retail price counts, not a sale price. Specialized shows a struck-through regular price and a lower offer price for some versions on its website. We calculate with the regular price; ask your leasing provider which one it uses.' },
      { q: 'How much does the Turbo Levo 4 weigh?', a: `According to Specialized the Alloy weighs ${H.num(M(H).gewicht, 1)} kilograms, the Comp with its carbon frame a little less, the Pro and S-Works less again. The figures apply to painted frames as shown and vary with size and specification. For a full-suspension e-MTB with a large battery, that is within the usual range.` },
      { q: 'What terrain is the Turbo Levo made for?', a: 'For trails and all-mountain rides: uphill with motor assistance, downhill with enough travel for roots, rocks and jumps. For forest roads only, a cheaper hardtail is enough; for very steep enduro descents there are bikes with even more travel. For tours with a lot of tarmac, a trekking or SUV bike is more comfortable.' },
    ],
    body: (H) => `${dienstradAbsatz(H, 'specialized-turbo-levo-4')}
<h2>Sizes</h2>
<p>Specialized offers the Levo in sizes S1 to S6, starting at S1 or S2 depending on the version; the size names carry no centimetre figure. The chart is on the manufacturer’s website; a test ride at a dealer settles which size suits you.</p>
<h2>Motor and battery off-road</h2>
<p>The Specialized motor works with its own app, in which you can adjust assistance and range. The large battery is built into the frame; for long rides with lots of climbing, check the range on familiar loops first. If you often ride in the Alps, plan charging stops, because range drops quickly off-road. Ask the dealer which service intervals Specialized sets for motor and suspension.</p>`,
  },
});
