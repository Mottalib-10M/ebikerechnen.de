import { markenSeite, stats } from './_marke';
export default markenSeite({
  id: 'haibike', key: 'haibike', idx: 2, order: 30, sources: ['marke_haibike', 'bosch_drive_units', 'stvg_1'], related: ['e-mtb', 'cube-e-bike', 'bosch-e-bike', 'trekking-e-bike'],
  de: {
    slug: 'haibike', nav: 'Haibike', card: 'Alle Haibike-Reihen vom Trekking bis zum Enduro mit Preis und Motor.',
    title: 'Haibike 2026: alle E-Bike-Reihen, Preise und Motoren',
    description: 'Haibike 2026: alle E-Bike-Reihen von Trekking über AllMtn bis Hybe mit Preis, Motor und Akku laut deutscher Website, und welche Reihe zu Ihrem Gelände passt.',
    h1: 'Haibike: welches E-Bike aus dem Programm?',
    h2: 'Haibike-E-Bikes: vom Trekkingrad bis zum Enduro',
    intro: 'Haibike ist vor allem für E-Mountainbikes bekannt, baut aber auch Trekking- und SUV-Räder. Geben Sie Budget und Radtyp ein: Sie sehen die Haibike-Reihen, die passen.',
    resume: (H) => { const s = stats(H, 'haibike'); return `Haibike gehört zu den Marken, die das E-Mountainbike früh bekannt gemacht haben, und das Programm zeigt es: Von den ${H.num(s.n)} Reihen auf der deutschen Website sind die meisten E-MTBs, vom Hardtail Alltrack über die Trail- und All-Mountain-Fullys bis zu Enduro-Rädern wie Nduro und Hybe. Daneben gibt es Trekkingräder und mit Adventr ein gefedertes SUV-Rad für Tour und Alltag. Die Preise reichen laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Haibike verbaut Motoren von Bosch und Yamaha, im leichten Lyke den Fazua Ride 60 und in einigen Carbonmodellen ein Pinion-Getriebe mit Motor. Einen tiefen Einstieg gibt es laut Website vor allem bei den Trekking- und Adventr-Reihen, eine Version bis 45 km/h haben wir nicht gefunden. Wer ein E-MTB sucht, findet hier für fast jedes Gelände eine Reihe; wer pendelt, schaut auf Trekking und Adventr.`; },
    faqs: (H) => [
      { q: 'Welches Haibike für Einsteiger ins E-MTB?', a: `Ein Hardtail wie die Alltrack-Reihe ist der günstigste Einstieg, laut Website ab ${H.eur(stats(H, 'haibike').von)}. Es reicht für Forstwege und leichte Trails. Wer regelmäßig technische Abfahrten fährt, schaut auf die Alltrail- und Allmtn-Fullys, die mehr Federweg haben und entsprechend mehr kosten. Eine Probefahrt im Gelände zeigt den Unterschied.` },
      { q: 'Bosch oder Yamaha bei Haibike?', a: 'Haibike bietet viele Reihen mit beiden Motoren an. Bosch-Motoren sind in Deutschland weit verbreitet, was Werkstätten und Ersatzteile angeht; Yamaha-Motoren gelten als kräftig und haben ihre eigene Abstimmung. Am besten fahren Sie beide Probe auf einem Anstieg, den Sie kennen.' },
      { q: 'Hat Haibike ein E-Bike für den Alltag?', a: 'Ja, die Trekking-Reihe ist für Arbeitsweg und Touren ausgestattet, mit Licht, Schutzblechen und Gepäckträger, und es gibt sie laut Website auch mit tiefem Einstieg. Das Adventr ist ein gefedertes SUV-Rad, das Alltag und leichtes Gelände verbindet. Für tägliche Wege mit Gepäck ist das Trekking die naheliegende Wahl.' },
      { q: 'Was ist das leichteste Haibike?', a: 'Die Lyke-Reihe mit Carbonrahmen und dem leichten Fazua-Motor ist laut Website auf geringes Gewicht ausgelegt. Leichte E-MTBs fahren sich natürlicher, haben aber kleinere Akkus und weniger Unterstützung am steilen Berg. Sie sind auch die teuersten Reihen im Programm. Fragen Sie nach dem Gewicht in Ihrer Größe.' },
    ],
    body: (H) => `<h2>Hardtail, Fully, Enduro: die Haibike-Logik</h2>
<p>Die Reihennamen sagen, wofür ein Haibike gedacht ist: Alltrack für Touren im leichten Gelände, Alltrail für Trails, Allmtn für alles, was bergab ruppiger wird, Nduro und Hybe für Enduro. Mit jedem Schritt wachsen Federweg, Gewicht und Preis. Für die meisten Freizeitfahrer reicht ein Alltrail oder Allmtn; Enduros sind für steile, technische Abfahrten gebaut.</p>
<h2>Haibike als Dienstrad</h2>
<p>Teure E-MTBs sind über das Dienstrad deutlich günstiger, weil die Ersparnis mit der Rate wächst. Der Dienstrad-Rechner zeigt den Nettobetrag für den Preis Ihrer Reihe.</p>`,
  },
  en: {
    slug: 'haibike-e-bikes', nav: 'Haibike', card: 'Every Haibike line from trekking to enduro, with price and motor.',
    title: 'Haibike E-Bikes Germany 2026: Every Line, Price and Motor',
    description: 'Haibike e-bikes in Germany 2026: every line from Trekking and AllMtn to Hybe with price, motor and battery per the German website, and which suits your terrain.',
    h1: 'Haibike: which e-bike from the range?',
    h2: 'Haibike e-bikes: from trekking bike to enduro',
    intro: 'Haibike is best known for e-mountain bikes but also builds trekking and SUV bikes. Enter your budget and bike type to see the Haibike lines that fit.',
    resume: (H) => { const s = stats(H, 'haibike'); return `Haibike is one of the brands that made the e-mountain bike popular early on, and its range shows it: most of the ${H.num(s.n)} lines on the German website are e-MTBs, from the Alltrack hardtail through trail and all-mountain full-suspension bikes to enduro bikes such as Nduro and Hybe. There are also trekking bikes and, with Adventr, a suspended SUV bike for touring and everyday use. Prices run from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturer. Haibike uses motors from Bosch and Yamaha, the Fazua Ride 60 in the light Lyke, and a Pinion gearbox with motor in some carbon models. According to the website a low step-through is offered mainly on the Trekking and Adventr lines, and we found no 45 km/h version. If you want an e-MTB, there is a line for almost any terrain; if you commute, look at Trekking and Adventr.`; },
    faqs: (H) => [
      { q: 'Which Haibike for a first e-MTB?', a: `A hardtail such as the Alltrack line is the cheapest way in, from ${H.eur(stats(H, 'haibike').von)} according to the website. It is enough for forest roads and easy trails. If you regularly ride technical descents, look at the Alltrail and Allmtn full-suspension bikes, which have more travel and cost more.` },
      { q: 'Bosch or Yamaha on a Haibike?', a: 'Haibike offers many lines with both motors. Bosch motors are widespread in Germany when it comes to workshops and spare parts; Yamaha motors are considered strong and have their own tuning. Best test-ride both on a climb you know. Ask the dealer which motor they can service.' },
      { q: 'Does Haibike make an everyday e-bike?', a: 'Yes, the Trekking line is equipped for commuting and touring, with lights, mudguards and rear rack, and according to the website it also comes with a low step-through. The Adventr is a suspended SUV bike that combines everyday riding with light off-road use.' },
      { q: 'What is the lightest Haibike?', a: 'The Lyke line, with a carbon frame and the light Fazua motor, is built for low weight according to the website. Light e-MTBs ride more naturally but have smaller batteries and less help on steep climbs. They are also the most expensive lines in the range.' },
    ],
    body: (H) => `<h2>Hardtail, full suspension, enduro: the Haibike logic</h2>
<p>The line names tell you what a Haibike is for: Alltrack for touring on easy terrain, Alltrail for trails, Allmtn for anything rougher downhill, Nduro and Hybe for enduro. With each step travel, weight and price rise. For most leisure riders an Alltrail or Allmtn is enough; enduros are built for steep, technical descents.</p>
<h2>A Haibike as a company bike</h2>
<p>Expensive e-MTBs become much cheaper as a company bike, because the saving grows with the rate. The company bike calculator shows the net amount for your line’s price.</p>`,
  },
});
