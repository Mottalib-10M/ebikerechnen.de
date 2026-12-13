import { defineGuide } from '../lib/guide-types';
import { familien, modelle, spanneFam } from './_tabellen';
export default defineGuide({
  id: 'lastenrad', group: 'lastenrad', order: 10, mini: 'cargo', liste: { kat: 'lastenrad', titel: ['Lastenräder mit Foto, Preis und Gewicht', 'Cargo bikes with photo, price and weight'] },
  sources: ['hersteller_urban_arrow_family', 'hersteller_tern_gsd', 'marke_rm', 'marke_cube', 'bafa_richtlinie'],
  related: ['lastenrad-foerderung', 'dienstrad-rechner', 'riese-und-mueller', 'e-bike-herren'],
  de: {
    slug: 'lastenrad', nav: 'Lastenrad', card: 'Box oder Longtail: Modelle, Preise und was Kinder und Einkauf wiegen dürfen.',
    title: 'Lastenrad 2026: Modelle, Preise, Zuladung für Kinder',
    description: 'E-Lastenrad 2026: Box- und Longtail-Modelle mit Herstellerpreis, zulässigem Gesamtgewicht und Kinderplätzen, Reihen großer Marken und Ihre Zuladung gerechnet.',
    h1: 'Lastenrad: welches E-Lastenrad für Kinder und Einkauf?',
    h2: 'Das E-Lastenrad: Box vorn oder Longtail hinten',
    intro: 'Ein Lastenrad ersetzt für viele Familien das Zweitauto. Wählen Sie ein Modell, geben Sie Ihr Gewicht, das der Kinder und des Einkaufs ein: Sie sehen, ob das zulässige Gesamtgewicht reicht.',
    resume: (H) => { const s = spanneFam(H, undefined, 'lastenrad'); return `Lastenräder gibt es in zwei Grundformen. Das Long-John- oder Boxrad trägt die Last in einer Box vor dem Lenker; Kinder sitzen im Blickfeld, und die Box schluckt auch einen Wocheneinkauf. Das Longtail verlängert den Gepäckträger hinten; es ist schmaler, fährt sich wie ein normales Rad und passt eher in den Hausflur. Fast alle Lastenräder sind heute Pedelecs, denn ohne Motor sind sie beladen am Berg mühsam. Die ${H.num(s.n)} Lastenrad-Reihen, die wir bei Riese & Müller, Cube, Gazelle und anderen gelesen haben, kosten laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Entscheidend ist das zulässige Gesamtgewicht: Rad, Fahrer, Kinder, Sitze und Einkauf zusammen dürfen es nicht überschreiten. Eine Kaufprämie des Bundes gibt es nur für Unternehmen; für Familien ist das Lastenrad als Dienstrad oft der günstigste Weg.`; },
    faqs: (H) => [
      { q: 'Wie viele Kinder passen in ein Lastenrad?', a: `Das gibt der Hersteller vor, oft zwei Kinder im Boxrad oder auf dem Longtail, manche Modelle mit Zusatzbank drei. Bei den Modellen dieser Website nennt Urban Arrow für das Family bis zu drei Kinder, Tern für das GSD zwei. Ausschlaggebend bleibt das zulässige Gesamtgewicht mit allen Mitfahrenden.` },
      { q: 'Box oder Longtail: was passt besser?', a: 'Das Boxrad ist bei kleinen Kindern beliebt, weil sie vorn im Blick sind und die Box Regen und Einkauf aufnimmt. Das Longtail ist schmaler, leichter zu parken und fährt sich wie ein normales Rad; ältere Kinder sitzen hinten. Probefahrten mit Kindern und Einkauf zeigen den Unterschied.' },
      { q: 'Wo parke ich ein Lastenrad?', a: 'Lastenräder sind lang und schwer. Prüfen Sie vor dem Kauf, ob es einen ebenerdigen Abstellplatz gibt, ob das Rad durch Türen passt und ob es auf dem Bürgersteig vor dem Haus stehen darf. Longtails passen öfter in Hausflure und Fahrradkeller als Boxräder.' },
      { q: 'Gibt es Lastenräder als Dienstrad?', a: 'Ja, ein Lastenrad mit Unterstützung bis 25 km/h ist ein Fahrrad und wird als Dienstrad wie jedes andere nach der Viertel-Regel bewertet. Weil Lastenräder teuer sind, ist die Ersparnis gegenüber dem Barkauf oft besonders groß. Fragen Sie Ihren Arbeitgeber, ob er Lastenräder im Leasing zulässt.' },
    ],
    body: (H) => `<h2>Lastenräder mit Datenblatt und Foto</h2>
${modelle(H, 'lastenrad')}
<h2>Lastenrad-Reihen der Hersteller</h2>
${familien(H, { kategorie: 'lastenrad', max: 14 })}
<h2>Worauf Sie beim Lastenrad achten</h2>
<p>Ein Lastenrad bremst beladen anders, also zählen kräftige Scheibenbremsen. Ein Motor mit viel Drehmoment hilft beim Anfahren mit Last; Bosch bietet dafür die Cargo Line an. Eine stufenlose Nabe oder eine Automatikschaltung erleichtert das Anfahren an der Ampel. Für Kinder brauchen Sie die zugelassenen Sitze und Gurte des Herstellers und ein Regenverdeck.</p>`,
  },
  en: {
    slug: 'cargo-bike-germany', nav: 'Cargo bikes', card: 'Box or longtail: models, prices and what children and shopping may weigh.',
    title: 'Cargo Bike Germany 2026: Models, Prices, Payload for Kids',
    description: 'E-cargo bikes in Germany 2026: box and longtail models with maker price, permissible total weight and child seats, big-brand lines, and your payload worked out.',
    h1: 'Cargo bike: which e-cargo bike for children and shopping?',
    h2: 'The e-cargo bike: box at the front or longtail at the back',
    intro: 'For many families a cargo bike replaces the second car. Choose a model and enter your weight and that of the children and shopping to see whether the permissible total weight is enough.',
    resume: (H) => { const s = spanneFam(H, undefined, 'lastenrad'); return `Cargo bikes come in two basic forms. The long-john or box bike carries the load in a box in front of the handlebar; children sit where you can see them, and the box takes a week’s shopping too. The longtail extends the rear rack; it is narrower, rides like a normal bike and fits a hallway more easily. Almost all cargo bikes today are Pedelecs, because without a motor they are hard work loaded and on hills. The ${H.num(s.n)} cargo bike lines we read at Riese & Müller, Cube, Gazelle and others cost from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturers. The permissible total weight decides: bike, rider, children, seats and shopping together must stay below it. The federal purchase grant is only for businesses; for families a cargo bike as a company bike is often the cheapest route.`; },
    faqs: (H) => [
      { q: 'How many children fit in a cargo bike?', a: 'The manufacturer sets that, often two children in a box bike or on a longtail, some models three with an extra bench. Among the models on this website, Urban Arrow states up to three children for the Family, Tern two for the GSD. The permissible total weight with everyone on board remains decisive.' },
      { q: 'Box or longtail: which suits me better?', a: 'Box bikes are popular with small children, because they sit in front where you can see them and the box takes rain and shopping. A longtail is narrower, easier to park and rides like a normal bike; older children sit behind. Test rides with children and shopping show the difference.' },
      { q: 'Where do I park a cargo bike?', a: 'Cargo bikes are long and heavy. Before buying, check whether there is ground-level parking, whether the bike fits through doors and whether it may stand on the pavement outside your home. Longtails fit hallways and bike cellars more often than box bikes.' },
      { q: 'Can I get a cargo bike as a company bike?', a: 'Yes, a cargo bike with assistance up to 25 km/h is a bicycle and is valued as a company bike under the quarter rule like any other. Because cargo bikes are expensive, the saving against paying cash is often especially large. Ask your employer whether cargo bikes are allowed in its leasing scheme.' },
    ],
    body: (H) => `<h2>Cargo bikes with a data sheet and photo</h2>
${modelle(H, 'lastenrad')}
<h2>The manufacturers’ cargo bike lines</h2>
${familien(H, { kategorie: 'lastenrad', max: 14 })}
<h2>What to look for in a cargo bike</h2>
<p>A loaded cargo bike brakes differently, so strong disc brakes matter. A high-torque motor helps when pulling away with a load; Bosch offers its Cargo Line for this. A stepless hub or automatic shifting makes starting at lights easier. For children you need the manufacturer’s approved seats and belts and a rain cover.</p>`,
  },
});
