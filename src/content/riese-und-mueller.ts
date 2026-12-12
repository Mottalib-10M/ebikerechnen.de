import { markenSeite, stats } from './_marke';
export default markenSeite({
  id: 'riese-und-mueller', key: 'rm', idx: 4, order: 40, sources: ['marke_rm', 'bosch_drive_units', 'fev_6'], related: ['lastenrad', 's-pedelec', 'trekking-e-bike', 'dienstrad-rechner'],
  de: {
    slug: 'riese-und-mueller', nav: 'Riese & Müller', card: 'Alle Reihen von Riese & Müller mit Preis, Motor, Akku und HS-Versionen.',
    title: 'Riese und Müller 2026: alle E-Bike-Reihen und Preise',
    description: 'Riese und Müller 2026: alle E-Bike-Reihen von Nevo bis Load mit Preis, Motor und Akku laut Hersteller, dazu die HS-Versionen bis 45 km/h und was sie bedeuten.',
    h1: 'Riese und Müller: welche Reihe für welchen Zweck?',
    h2: 'Riese & Müller: Premium-E-Bikes, Lastenräder und Speed-Pedelecs',
    intro: 'Riese & Müller aus Hessen baut hochpreisige E-Bikes, Lastenräder und S-Pedelecs. Geben Sie Budget und Radtyp ein: Sie sehen, welche Reihen in Frage kommen.',
    resume: (H) => { const s = stats(H, 'rm'); return `Riese & Müller ist ein Hersteller aus Mühltal bei Darmstadt, der sich auf hochwertige E-Bikes spezialisiert hat. Auf der deutschen Website stehen ${H.num(s.n)} Reihen: Tourenräder wie Nevo und Charger, gefederte SUV-Räder wie Delite, Superdelite und Homage, urbane Räder wie Culture und UBN und eine breite Auswahl an Lastenrädern, von Carrie und Multicharger bis Load, Packster und Transporter. Die Preise reichen laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}; günstig ist hier nichts, dafür sind viele Reihen in mehreren Ausstattungen konfigurierbar. In ${H.num(s.s45)} Reihen gibt es HS-Versionen mit Bosch Performance Line Speed, also Speed-Pedelecs bis 45 km/h, die Führerschein AM, Versicherungskennzeichen und Helm verlangen. Antriebe kommen fast immer von Bosch, in einigen Reihen auch ein Pinion-Getriebe mit integriertem Motor. Den Namen sucht man als Riese und Müller; auf den Rädern steht Riese & Müller.`; },
    faqs: (H) => [
      { q: 'Warum sind Riese & Müller E-Bikes so teuer?', a: 'Die Räder sind hochwertig ausgestattet, oft mit Vollfederung, großen Akkus, Riemenantrieb und Komfortdetails, und werden in Deutschland entwickelt. Viele Reihen lassen sich konfigurieren, was den Preis nach oben treibt. Über ein Dienstrad wird ein teures Rad netto deutlich günstiger, weil Steuer und Abgaben auf die Rate entfallen.' },
      { q: 'Was bedeutet HS bei Riese & Müller?', a: 'HS steht bei Riese & Müller für die schnellen Versionen mit Unterstützung bis 45 km/h. Laut Website verbauen sie die Bosch Performance Line Speed oder einen schnellen Pinion-Antrieb. Rechtlich sind das Kleinkrafträder: Sie brauchen Führerschein AM, Versicherungskennzeichen und Helm, und Radwege sind tabu.' },
      { q: 'Welches Riese & Müller Lastenrad für Familien?', a: 'Für Kinder in der Box sind Load und Packster die klassischen Familienräder; Carrie und Multicharger sind kompakter und fahren sich eher wie ein normales Rad. Die Wahl hängt an Zahl und Alter der Kinder, am Abstellplatz und an Ihren Wegen. Prüfen Sie das zulässige Gesamtgewicht im Datenblatt der gewählten Ausstattung.' },
      { q: 'Kann ich ein Riese & Müller als Dienstrad leasen?', a: 'Ja, über Fachhändler, die mit dem Leasinganbieter Ihres Arbeitgebers zusammenarbeiten. Bei einer HS-Version gilt allerdings nicht die Fahrradregel, sondern die Dienstwagenregel, weil das Rad ein Kraftfahrzeug ist. Der Dienstrad-Rechner gilt für die Pedelec-Versionen bis 25 km/h. Fragen Sie Ihren Arbeitgeber, ob der Vertrag auch S-Pedelecs zulässt.' },
    ],
    body: (H) => `<h2>Die Reihen nach Zweck</h2>
<p>Für Pendler und Touren sind Nevo, mit tiefem Einstieg, und Charger die Klassiker; Delite, Superdelite und Homage bringen Vollfederung für schlechte Wege. Culture und UBN sind leichter und urbaner. Bei den Lastenrädern reicht die Spanne vom kompakten Carrie über Multicharger und Multitinker bis zu den Boxrädern Load, Packster und Transporter.</p>
<h2>Konfiguration und Preis</h2>
<p>Viele Reihen gibt es mit Kettenschaltung, stufenloser Nabe, Rohloff-Nabe oder Pinion-Getriebe, mit einem oder zwei Akkus. Jede Wahl ändert Preis und Gewicht. Nehmen Sie für den Dienstrad-Rechner den Preis der Ausstattung, die Sie wirklich wollen.</p>`,
  },
  en: {
    slug: 'riese-und-muller-e-bikes', nav: 'Riese & Müller', card: 'Every Riese & Müller line with price, motor, battery and HS versions.',
    title: 'Riese und Müller E-Bikes Germany 2026: Every Line and Price',
    description: 'Riese und Müller e-bikes in Germany 2026: every line from Nevo to Load with price, motor and battery per the maker, plus the 45 km/h HS versions and rules.',
    h1: 'Riese und Müller e-bikes: which line for which purpose?',
    h2: 'Riese & Müller: premium e-bikes, cargo bikes and speed pedelecs',
    intro: 'Riese & Müller, based in Hesse, builds premium e-bikes, cargo bikes and S-Pedelecs. Enter your budget and bike type to see which lines are worth considering.',
    resume: (H) => { const s = stats(H, 'rm'); return `Riese & Müller is a manufacturer from Mühltal near Darmstadt that specialises in high-end e-bikes. Its German website lists ${H.num(s.n)} lines: touring bikes such as Nevo and Charger, suspended SUV bikes such as Delite, Superdelite and Homage, urban bikes such as Culture and UBN, and a broad choice of cargo bikes, from Carrie and Multicharger to Load, Packster and Transporter. Prices run from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturer; nothing here is cheap, but many lines can be configured in several specifications. In ${H.num(s.s45)} lines there are HS versions with the Bosch Performance Line Speed, meaning speed pedelecs up to 45 km/h that require an AM licence, an insurance plate and a helmet. Drives almost always come from Bosch, in some lines also a Pinion gearbox with integrated motor. People search for the brand as Riese und Müller; the bikes say Riese & Müller.`; },
    faqs: (H) => [
      { q: 'Why are Riese & Müller e-bikes so expensive?', a: 'The bikes are highly specified, often with full suspension, large batteries, belt drive and comfort details, and are developed in Germany. Many lines can be configured, which pushes the price up. As a company bike an expensive bike becomes much cheaper net, because tax and contributions do not apply to the rate.' },
      { q: 'What does HS mean at Riese & Müller?', a: 'At Riese & Müller HS marks the fast versions with assistance up to 45 km/h. According to the website they use the Bosch Performance Line Speed or a fast Pinion drive. Legally they are small motorcycles: you need an AM licence, an insurance plate and a helmet, and cycle paths are off limits.' },
      { q: 'Which Riese & Müller cargo bike for families?', a: 'For children in a box, Load and Packster are the classic family bikes; Carrie and Multicharger are more compact and ride more like a normal bike. The choice depends on the number and age of your children, your parking space and your routes. Check the permissible total weight in the data sheet of the chosen specification.' },
      { q: 'Can I lease a Riese & Müller as a company bike?', a: 'Yes, through specialist dealers that work with your employer’s leasing provider. For an HS version, however, the company car rule applies instead of the bicycle rule, because the bike is a motor vehicle. The company bike calculator applies to the Pedelec versions up to 25 km/h.' },
    ],
    body: (H) => `<h2>The lines by purpose</h2>
<p>For commuting and touring, Nevo, with a low step-through, and Charger are the classics; Delite, Superdelite and Homage add full suspension for poor tracks. Culture and UBN are lighter and more urban. Among the cargo bikes the range runs from the compact Carrie through Multicharger and Multitinker to the box bikes Load, Packster and Transporter.</p>
<h2>Configuration and price</h2>
<p>Many lines come with a derailleur, a stepless hub, a Rohloff hub or a Pinion gearbox, with one or two batteries. Each choice changes price and weight. For the company bike calculator, use the price of the specification you actually want.</p>`,
  },
});
