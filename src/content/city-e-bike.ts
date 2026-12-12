import { defineGuide } from '../lib/guide-types';
import { familien, modelle, spanneFam } from './_tabellen';
export default defineGuide({
  id: 'city-e-bike', group: 'typen', order: 30, mini: 'finder', outil: { kat: 2 }, locked: ['kat'],
  sources: ['marke_gazelle', 'marke_kalkhoff', 'marke_cube', 'hersteller_specialized_turbo_tero'],
  related: ['gazelle-e-bike', 'e-bike-damen', 'e-bike-guenstig', 'pedelec'],
  de: {
    slug: 'city-e-bike', nav: 'City-E-Bike', card: 'Für kurze Wege in der Stadt: Reihen, Preise und tiefer Einstieg.',
    title: 'City-E-Bike 2026: Reihen, Preise und tiefer Einstieg',
    description: 'City-E-Bike 2026: Stadt- und Komfortreihen von Gazelle, Kalkhoff, Cube und Riese & Müller mit Preis, Motor und Akku, und was ein Stadtrad wirklich braucht.',
    h1: 'City-E-Bike: das Rad für die Stadt',
    h2: 'City-E-Bikes der großen Marken: Preise und Ausstattung',
    intro: 'Ein City-E-Bike ist für kurze Wege, häufiges Anhalten und Absteigen gebaut: tiefer Einstieg, aufrechte Sitzposition, wartungsarme Technik. Geben Sie Budget und Gewicht ein: Sie sehen passende Modelle.',
    resume: (H) => { const s = spanneFam(H, undefined, 'city'); return `Ein City-E-Bike muss in der Stadt vor allem praktisch sein: schnell auf- und absteigen, an der Ampel sicher anfahren, im Regen funktionieren und im Hausflur nicht zu schwer sein. Typisch sind ein tiefer Einstieg, eine aufrechte Sitzposition, eine Nabenschaltung, oft mit Rücktrittbremse oder Riemen, und ein kleinerer Akku, weil die Wege kurz sind. Die ${H.num(s.n)} City- und Komfortreihen, die wir bei Gazelle, Kalkhoff, Cube, Haibike und Riese & Müller gelesen haben, kosten laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Viele günstige Reihen setzen auf einen Nabenmotor, der leise und unauffällig unterstützt; teurere auf einen Mittelmotor, der am Berg und mit Gepäck stärker ist. Für die Stadt zählt außerdem ein gutes Schloss mehr als jedes Ausstattungsdetail, denn hier werden die meisten Räder gestohlen.`; },
    faqs: (H) => [
      { q: 'Reicht für die Stadt ein E-Bike mit kleinem Akku?', a: 'Für kurze Wege meist ja: Wer täglich wenige Kilometer fährt, lädt einen kleinen Akku einfach öfter. Ein kleiner Akku macht das Rad leichter und günstiger, was beim Tragen in den Keller zählt. Wer am Wochenende auch längere Ausflüge plant, wählt eine Stufe größer.' },
      { q: 'Ist ein Tiefeinsteiger nur für Damen?', a: 'Nein. Der tiefe Einstieg hilft jedem, der oft an Ampeln hält, mit Kindersitz fährt, Gepäck auf dem Träger hat oder nicht mehr so beweglich ist. Viele Hersteller nennen den Rahmen deshalb Wave oder Low-Step statt Damenrad. Die Rahmengröße richtet sich nach der Körpergröße, nicht nach dem Rahmen.' },
      { q: 'Nabenmotor oder Mittelmotor in der Stadt?', a: 'In flachen Städten reicht ein Nabenmotor oft aus; er ist leise, einfach und günstig. In hügeligen Städten und mit Kindersitz oder Einkauf ist ein Mittelmotor überlegen, weil er über die Gänge arbeitet. Fahren Sie beide Probe, am besten auf Ihrer täglichen Strecke.' },
      { q: 'Wie schütze ich ein City-E-Bike vor Diebstahl?', a: 'Mit zwei Schlössern verschiedener Bauart, angeschlossen an einen festen Gegenstand, und indem Sie den Akku mitnehmen. Notieren Sie Rahmen- und Akkunummer, bewahren Sie die Rechnung auf und prüfen Sie, ob Ihre Versicherung das Rad nachts im Freien deckt. Ein GPS-Tracker im Rahmen hilft im Ernstfall beim Wiederfinden.' },
    ],
    body: (H) => `<h2>City- und Komfortreihen der Hersteller</h2>
${familien(H, { kategorie: 'city', max: 20 })}
<h2>Stadttaugliche Modelle mit Datenblatt</h2>
${modelle(H, 'city')}
<h2>Was ein Stadtrad braucht</h2>
<p>Ein festes Licht mit Standlicht, Schutzbleche, einen Kettenschutz oder Riemen, einen Seitenständer, der das Rad auch beladen hält, und Reifen mit Pannenschutz. Ein Gepäckträger mit Systemaufnahme erleichtert das Einkaufen. Bei Rädern, die im Hausflur oder Keller stehen, zählt das Gewicht mehr als bei jedem anderen Typ.</p>
<h2>Kosten in der Stadt</h2>
<p>Auf kurzen Wegen sind die Stromkosten kaum spürbar; ins Gewicht fallen Kaufpreis, Wartung und Versicherung. Der Kosten-Rechner zeigt, was Ihr Rad pro Monat und Kilometer kostet.</p>`,
  },
  en: {
    slug: 'city-e-bike-germany', nav: 'City e-bikes', card: 'For short trips in town: lines, prices and low step-through frames.',
    title: 'City E-Bike Germany 2026: Lines, Prices, Low Step-Through',
    description: 'City e-bikes in Germany 2026: city and comfort lines from Gazelle, Kalkhoff, Cube and Riese & Müller with price, motor and battery, and what a town bike needs.',
    h1: 'City e-bike: the bike for town',
    h2: 'City e-bikes from the big brands: prices and equipment',
    intro: 'A city e-bike is built for short trips, frequent stops and getting on and off: low step-through, upright position, low-maintenance parts. Enter your budget and weight to see matching models.',
    resume: (H) => { const s = spanneFam(H, undefined, 'city'); return `A city e-bike above all has to be practical in town: quick to get on and off, steady when pulling away at lights, reliable in the rain and not too heavy for the hallway. Typical features are a low step-through, an upright position, a hub gear, often with a coaster brake or belt, and a smaller battery, because trips are short. The ${H.num(s.n)} city and comfort lines we read at Gazelle, Kalkhoff, Cube, Haibike and Riese & Müller cost from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturers. Many cheaper lines use a hub motor that assists quietly; dearer ones use a mid-drive that is stronger on hills and with luggage. In town a good lock counts for more than any equipment detail, because this is where most bikes are stolen.`; },
    faqs: (H) => [
      { q: 'Is a small battery enough for a city e-bike?', a: 'For short trips usually yes: if you ride a few kilometres a day you simply charge a small battery more often. A small battery makes the bike lighter and cheaper, which matters when carrying it into a cellar. If you also plan longer weekend trips, choose one size up.' },
      { q: 'Is a step-through frame only for women?', a: 'No. A low step-through helps anyone who stops often at lights, rides with a child seat, carries luggage on the rack or is less flexible. Many manufacturers therefore call it a Wave or Low-Step frame rather than a women’s bike. Frame size follows your height, not the frame shape.' },
      { q: 'Hub motor or mid-drive in town?', a: 'In flat cities a hub motor is often enough; it is quiet, simple and cheap. In hilly cities and with a child seat or shopping, a mid-drive is better because it works through the gears. Test-ride both, ideally on your daily route.' },
      { q: 'How do I protect a city e-bike from theft?', a: 'With two locks of different designs, locked to a fixed object, and by taking the battery with you. Note the frame and battery numbers, keep the invoice and check whether your insurance covers the bike outdoors at night. A GPS tracker hidden in the frame can help you find it again.' },
    ],
    body: (H) => `<h2>The manufacturers’ city and comfort lines</h2>
${familien(H, { kategorie: 'city', max: 20 })}
<h2>Town-ready models with a data sheet</h2>
${modelle(H, 'city')}
<h2>What a town bike needs</h2>
<p>Fixed lights with a standlight, mudguards, a chain guard or belt, a kickstand that holds the bike when loaded, and puncture-resistant tyres. A rear rack with a system mount makes shopping easier. For bikes kept in a hallway or cellar, weight matters more than for any other type.</p>
<h2>Costs in town</h2>
<p>On short trips electricity costs are hardly noticeable; purchase price, servicing and insurance count. The cost calculator shows what your bike costs per month and per kilometre.</p>`,
  },
});
