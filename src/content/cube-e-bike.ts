import { markenSeite, stats } from './_marke';
export default markenSeite({
  id: 'cube-e-bike', key: 'cube', idx: 3, order: 20, sources: ['marke_cube', 'bosch_drive_units', 'stvg_1'], related: ['e-mtb', 'trekking-e-bike', 'haibike', 'e-bike-guenstig'],
  de: {
    slug: 'cube-e-bike', nav: 'Cube', card: 'Alle Hybrid-Reihen von Cube mit Preis, Motor und Akku laut Hersteller.',
    title: 'Cube E-Bike 2026: alle Hybrid-Reihen, Preise, Motoren',
    description: 'Cube E-Bike 2026: alle Hybrid-Reihen von Editor bis Stereo mit Preis, Motor und Akku laut deutscher Website von Cube, mit dem einzigen S-Pedelec der Marke.',
    h1: 'Cube E-Bike: welche Hybrid-Reihe passt?',
    h2: 'Cube-E-Bikes: das breiteste Programm der fünf Marken',
    intro: 'Cube nennt seine E-Bikes Hybrid und hat sie für fast jeden Einsatz im Programm. Geben Sie Budget und Radtyp ein: Sie sehen die Cube-Reihen, die in Frage kommen.',
    resume: (H) => { const s = stats(H, 'cube'); return `Cube, ein Hersteller aus der Oberpfalz, verkauft seine E-Bikes unter dem Zusatz Hybrid, und das Programm ist breit: Auf der deutschen Website stehen ${H.num(s.n)} Reihen, vom urbanen Editor über die Trekkingräder Kathmandu, Touring und Nuride bis zu den E-Mountainbikes Reaction, Stereo und AMS, dazu Klapp-, Kompakt-, Longtail-, Lasten- und Dreiräder. Die Preise reichen laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}; die günstigste Reihe aller fünf Marken, die wir gelesen haben, stammt von Cube. Fast alle Reihen fahren mit Bosch-Motoren, die Stereo Hybrid teils mit einem Motor von DJI. Mit dem Kathmandu Hybrid 45 hat Cube ein S-Pedelec bis 45 km/h im Programm. Einen tiefen Einstieg bieten laut Website ${H.num(s.tief)} Reihen, vor allem bei den Trekking- und Cityrädern. Wer ein Rad für einen bestimmten Zweck sucht, findet bei Cube meist eine passende Reihe in mehreren Preisstufen.`; },
    faqs: (H) => [
      { q: 'Welches Cube-E-Bike ist das günstigste?', a: `Laut deutscher Website beginnt die Editor-Hybrid-Reihe bei ${H.eur(stats(H, 'cube').von)}. Sie ist ein leichtes Stadtrad mit Nabenmotor oder kleinem Mittelmotor und kleinerem Akku. Für Touren und Steigungen sind die Trekkingreihen mit Performance-Line-Motor die bessere Wahl, sie kosten entsprechend mehr. Für Gelände sind Reaction und Stereo die Wahl.` },
      { q: 'Was bedeutet Hybrid bei Cube?', a: 'Hybrid ist bei Cube die Bezeichnung für E-Bikes, also Räder mit Elektromotor. Die Namen davor sagen den Einsatz: Kathmandu und Touring für Trekking, Reaction und Stereo für E-MTB, Supreme für Komfort. Mit einem Hybridantrieb im Sinne von Benzin und Strom hat das nichts zu tun.' },
      { q: 'Hat Cube ein S-Pedelec?', a: 'Ja, laut deutscher Website das Kathmandu Hybrid 45 mit Unterstützung bis 45 km/h. Es ist rechtlich ein Kleinkraftrad: Sie brauchen Führerschein AM, Versicherungskennzeichen und Helm, und Radwege sind tabu. Als Dienstrad gilt dafür die Dienstwagenregel. Prüfen Sie vor dem Kauf, ob Ihr Arbeitsweg ohne Radweg sicher zu fahren ist.' },
      { q: 'Wo kaufe ich ein Cube-E-Bike?', a: 'Cube verkauft über Fachhändler und Cube Stores; auf der Website finden Sie die Händler in Ihrer Nähe. Fragen Sie beim Händler nach Probefahrt, Lieferzeit und der ersten Inspektion. Für das Dienstrad muss der Händler mit dem Leasinganbieter Ihres Arbeitgebers zusammenarbeiten.' },
    ],
    body: (H) => `<h2>Cubes Reihen nach Einsatz</h2>
<p>Für den Alltag sind Kathmandu, Touring und Nuride die Kernreihen, für die Stadt Editor und Supreme, für das Gelände Reaction als Hardtail, Stereo als Fully und AMS als leichtes E-MTB. Für Lasten gibt es Longtail, Cargo und Trike. Innerhalb jeder Reihe steigen Preis, Motor und Akku mit der Ausstattung.</p>
<h2>Cube als Dienstrad</h2>
<p>Cube-Räder sind über Fachhändler als Dienstrad zu haben. Mit dem Preis Ihrer Reihe zeigt der Dienstrad-Rechner, was das Rad Sie netto kostet.</p>`,
  },
  en: {
    slug: 'cube-e-bikes', nav: 'Cube', card: 'Every Cube Hybrid line with price, motor and battery per the manufacturer.',
    title: 'Cube E-Bikes Germany 2026: Every Hybrid Line, Price, Motor',
    description: 'Cube e-bikes in Germany 2026: every Hybrid line from Editor to Stereo with price, motor and battery per Cube’s German website, including its only S-Pedelec.',
    h1: 'Cube e-bikes: which Hybrid line fits?',
    h2: 'Cube e-bikes: the widest range of the five brands',
    intro: 'Cube calls its e-bikes Hybrid and has them for almost every use. Enter your budget and bike type to see the Cube lines worth considering.',
    resume: (H) => { const s = stats(H, 'cube'); return `Cube, a manufacturer from the Upper Palatinate in Bavaria, sells its e-bikes under the name Hybrid, and the range is wide: its German website lists ${H.num(s.n)} lines, from the urban Editor through the Kathmandu, Touring and Nuride trekking bikes to the Reaction, Stereo and AMS e-mountain bikes, plus folding, compact, longtail, cargo and three-wheeled bikes. Prices run from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturer; the cheapest line of all five brands we read is a Cube. Almost all lines use Bosch motors, the Stereo Hybrid partly a DJI motor. With the Kathmandu Hybrid 45, Cube has an S-Pedelec up to 45 km/h. According to the website ${H.num(s.tief)} lines offer a low step-through, mainly trekking and city bikes. If you want a bike for a specific purpose, Cube usually has a line in several price steps.`; },
    faqs: (H) => [
      { q: 'Which Cube e-bike is the cheapest?', a: `According to the German website the Editor Hybrid line starts at ${H.eur(stats(H, 'cube').von)}. It is a light city bike with a hub motor or small mid-drive and a smaller battery. For touring and hills the trekking lines with a Performance Line motor are the better choice, and they cost more.` },
      { q: 'What does Hybrid mean at Cube?', a: 'At Cube, Hybrid is simply the name for e-bikes, meaning bikes with an electric motor. The names in front tell you the use: Kathmandu and Touring for trekking, Reaction and Stereo for e-MTB, Supreme for comfort. It has nothing to do with a petrol and electric hybrid drive.' },
      { q: 'Does Cube make an S-Pedelec?', a: 'Yes, according to the German website the Kathmandu Hybrid 45, with assistance up to 45 km/h. It is legally a small motorcycle: you need an AM licence, an insurance plate and a helmet, and cycle paths are off limits. As a company bike the company car rule applies.' },
      { q: 'Where can I buy a Cube e-bike?', a: 'Cube sells through specialist dealers and Cube Stores; the website lists dealers near you. Ask the dealer about a test ride, delivery time and the first service. For a company bike the dealer must work with your employer’s leasing provider.' },
    ],
    body: (H) => `<h2>Cube’s lines by use</h2>
<p>For everyday riding Kathmandu, Touring and Nuride are the core lines, for town Editor and Supreme, off-road Reaction as a hardtail, Stereo as a full-suspension bike and AMS as a light e-MTB. For loads there are Longtail, Cargo and Trike. Within each line price, motor and battery rise with the specification.</p>
<h2>A Cube as a company bike</h2>
<p>Cube bikes are available as company bikes through specialist dealers. With your line’s price, the company bike calculator shows what the bike costs you net.</p>`,
  },
});
