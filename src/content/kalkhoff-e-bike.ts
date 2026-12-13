import { markenSeite, stats } from './_marke';
export default markenSeite({
  id: 'kalkhoff-e-bike', key: 'kalkhoff', order: 60, sources: ['marke_kalkhoff', 'hersteller_kalkhoff_entice_3', 'bosch_drive_units'], related: ['trekking-e-bike', 'city-e-bike', 'gazelle-e-bike', 'e-bike-damen'],
  de: {
    slug: 'kalkhoff-e-bike', nav: 'Kalkhoff', card: 'Image, Endeavour, Entice: die drei Kalkhoff-Reihen mit Preis und Motor.',
    title: 'Kalkhoff E-Bike 2026: Image, Endeavour, Entice im Vergleich',
    description: 'Kalkhoff E-Bike 2026: Image, Endeavour und Entice mit Preis, Bosch-Motor und Akku laut deutscher Website, alle mit Wave-Rahmen, und welche zu Ihren Wegen passt.',
    h1: 'Kalkhoff E-Bike: Image, Endeavour oder Entice?',
    h2: 'Kalkhoff-E-Bikes: drei Reihen für Stadt, Tour und Allroad',
    intro: 'Kalkhoff hat sein E-Bike-Programm auf drei Reihen konzentriert: Image für die Stadt, Endeavour für Touren, Entice für Schotter und Waldwege. Sie sehen die Räder mit Foto und darunter alle Reihen mit Preis.',
    resume: (H) => { const s = stats(H, 'kalkhoff'); return `Kalkhoff, eine traditionsreiche Marke aus Cloppenburg, hat ein übersichtliches E-Bike-Programm auf der deutschen Website: drei Reihen, alle mit Bosch-Motoren des Smart System. Image ist das Stadtrad, Endeavour das Trekkingrad für Pendeln und Touren, Entice das Allroad- oder SUV-Rad mit Federgabel und breiteren Reifen. Zusammen kosten die Ausstattungen laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Alle drei Reihen gibt es mit Wave-Rahmen, also mit tiefem Einstieg, und keine mit Unterstützung bis 45 km/h. Innerhalb jeder Reihe reicht die Spanne vom Nabenmotor im Hinterrad mit kleinem Akku bis zur Performance Line CX mit großem Akku. Das Entice 3 stellen wir mit Datenblatt und Foto ausführlich vor; es ist die günstigste Allroad-Ausstattung der Marke mit dem kräftigsten Bosch-Motor. Die Tabelle zeigt, welche Reihe in Ihr Budget passt.`; },
    faqs: (H) => [
      { q: 'Was ist der Unterschied zwischen Image, Endeavour und Entice?', a: 'Image ist für kurze Wege in der Stadt gebaut, mit aufrechter Sitzposition und oft Nabenschaltung. Endeavour ist ein klassisches Trekkingrad für Arbeitsweg und Touren. Entice ist robuster, mit Federgabel und breiteren Reifen für Schotter und Waldwege. Alle drei teilen die Bosch-Technik.' },
      { q: 'Welcher Motor steckt in einem Kalkhoff?', a: 'Laut Website Bosch-Motoren des Smart System: in günstigen Ausstattungen der Nabenmotor Hub Line, darüber Active Line Plus, Performance Line, Performance Line SX und PX, in den stärksten Ausstattungen die Performance Line CX. Welcher Motor in einer Ausstattung steckt, steht in deren Datenblatt.' },
      { q: 'Gibt es Kalkhoff mit tiefem Einstieg?', a: 'Ja, laut Website gibt es alle drei Reihen mit Wave-Rahmen. Viele Ausstattungen sind zusätzlich als Trapez- oder Diamantrahmen erhältlich, mit leicht unterschiedlichem Gewicht. Die Rahmengröße richtet sich nach der Größentabelle des Herstellers. Kalkhoff nennt in jedem Datenblatt das Gewicht der jeweiligen Rahmenform und Größe.' },
      { q: 'Ist Kalkhoff als Dienstrad zu haben?', a: 'Ja, über Fachhändler, die mit dem Leasinganbieter Ihres Arbeitgebers arbeiten. Kalkhoff-Räder sind Pedelecs bis 25 km/h, für sie gilt die Viertel-Regel. Mit dem Preis Ihrer Ausstattung rechnet der Dienstrad-Rechner, was Sie netto zahlen. Die Rate richtet sich nach der Preisempfehlung der gewählten Ausstattung.' },
    ],
    body: (H) => `<h2>Welche Reihe für welche Wege</h2>
<p>Wer vor allem in der Stadt fährt und oft absteigt, ist mit einem Image gut beraten; Wege von einigen Kilometern schafft schon der kleinste Akku. Wer täglich weiter pendelt und am Wochenende Touren fährt, nimmt ein Endeavour mit Mittelmotor. Wer auf Feld- und Waldwegen unterwegs ist oder schlechte Straßen hat, findet im Entice mehr Komfort und Reserve.</p>
<h2>Das Entice 3 im Detail</h2>
<p>Auf seiner eigenen Seite finden Sie das ${H.a('kalkhoff-entice-3', 'Kalkhoff Entice 3')} mit Foto, Datenblatt, Rahmengrößen und dem Dienstrad-Preis für Ihr Gehalt.</p>
<p>Alle drei Reihen nutzen dasselbe Display und dieselbe App von Bosch, ein Umstieg innerhalb der Marke ist also leicht.</p>`,
  },
  en: {
    slug: 'kalkhoff-e-bikes', nav: 'Kalkhoff', card: 'Image, Endeavour, Entice: the three Kalkhoff lines with price and motor.',
    title: 'Kalkhoff E-Bikes Germany 2026: Image, Endeavour, Entice',
    description: 'Kalkhoff e-bikes in Germany 2026: Image, Endeavour and Entice with price, Bosch motor and battery per the German website, all with Wave frames, compared.',
    h1: 'Kalkhoff e-bikes: Image, Endeavour or Entice?',
    h2: 'Kalkhoff e-bikes: three lines for town, touring and all-road',
    intro: 'Kalkhoff has focused its e-bike range on three lines: Image for town, Endeavour for touring, Entice for gravel and forest tracks. You see the bikes with a photo and every line with its price below.',
    resume: (H) => { const s = stats(H, 'kalkhoff'); return `Kalkhoff, a long-established brand from Cloppenburg in Lower Saxony, has a clear e-bike range on its German website: three lines, all with Bosch Smart System motors. Image is the city bike, Endeavour the trekking bike for commuting and touring, Entice the all-road or SUV bike with a suspension fork and wider tyres. Together the versions cost from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturer. All three lines come with a Wave frame, meaning a low step-through, and none assists up to 45 km/h. Within each line the range runs from a rear hub motor with a small battery to the Performance Line CX with a large one. We present the Entice 3 in detail with data sheet and photo; it is the brand’s cheapest all-road version with the strongest Bosch motor.`; },
    faqs: (H) => [
      { q: 'What is the difference between Image, Endeavour and Entice?', a: 'Image is built for short trips in town, with an upright position and often a hub gear. Endeavour is a classic trekking bike for commuting and touring. Entice is sturdier, with a suspension fork and wider tyres for gravel and forest tracks. All three share the Bosch technology.' },
      { q: 'Which motor does a Kalkhoff have?', a: 'According to the website, Bosch Smart System motors: the Hub Line rear hub motor on cheaper versions, then Active Line Plus, Performance Line, Performance Line SX and PX, and the Performance Line CX on the strongest versions. Each version’s data sheet says which motor it has.' },
      { q: 'Is there a Kalkhoff with a low step-through?', a: 'Yes, according to the website all three lines come with a Wave frame. Many versions are also available with a trapeze or diamond frame, with slightly different weights. Frame size follows the manufacturer’s size chart. Each data sheet gives the weight of the frame shape and size.' },
      { q: 'Can I get a Kalkhoff as a company bike?', a: 'Yes, through specialist dealers that work with your employer’s leasing provider. Kalkhoff bikes are Pedelecs up to 25 km/h, so the quarter rule applies. With the price of your version, the company bike calculator works out what you pay net.' },
    ],
    body: (H) => `<h2>Which line for which routes</h2>
<p>If you ride mostly in town and get on and off often, an Image suits you well; trips of a few kilometres are easy even with the smallest battery. If you commute further every day and tour at weekends, take an Endeavour with a mid-drive. If you ride farm and forest tracks or have poor roads, the Entice offers more comfort and reserve.</p>
<h2>The Entice 3 in detail</h2>
<p>On its own page you will find the ${H.a('kalkhoff-entice-3', 'Kalkhoff Entice 3')} with photo, data sheet, frame sizes and the company bike price for your salary.</p>`,
  },
});
