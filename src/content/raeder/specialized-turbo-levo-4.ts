import { defineDe } from '../../lib/guide-types';
import { rateModell, dienstradAbsatz } from '../_fiche-rate';
import type { Helpers } from '../../lib/guide-types';
const M = (H: Helpers) => H.M.modell('specialized-turbo-levo-4')!;
export default defineDe({
  id: 'specialized-turbo-levo-4', kind: 'modell', modelle: ['specialized-turbo-levo-4'], sources: ['hersteller_specialized_turbo_levo_4', 'stvg_1'], related: ['e-mtb', 'haibike', 'cube-e-bike', 'e-bike-akku'],
  de: {
    nav: 'Specialized Turbo Levo 4', card: 'Vollgefedertes E-MTB der vierten Generation: Preise, Motor, Akku, Dienstrad.',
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
});
