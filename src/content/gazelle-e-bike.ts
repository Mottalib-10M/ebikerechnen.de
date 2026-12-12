import { markenSeite, stats } from './_marke';
export default markenSeite({
  id: 'gazelle-e-bike', key: 'gazelle', idx: 1, order: 50, sources: ['marke_gazelle', 'bosch_drive_units', 'stvg_1'], related: ['city-e-bike', 'e-bike-damen', 'kalkhoff-e-bike', 'dienstrad-rechner'],
  de: {
    slug: 'gazelle-e-bike', nav: 'Gazelle', card: 'Alle E-Bike-Reihen von Gazelle mit Preis, Motor und Akku laut Hersteller.',
    title: 'Gazelle E-Bike 2026: alle Reihen, Preise und Motoren',
    description: 'Gazelle E-Bike 2026: alle Modellreihen von Curb bis Cabby mit Preis, Motor und Akku laut deutscher Website von Gazelle, und welche Reihe in Ihr Budget passt.',
    h1: 'Gazelle E-Bike: welche Reihe passt zu Ihnen?',
    h2: 'Gazelle-E-Bikes: Stadt- und Komforträder mit tiefem Einstieg',
    intro: 'Gazelle baut vor allem Stadt-, Komfort- und Trekkingräder. Geben Sie Budget, Radtyp und den Wunsch nach tiefem Einstieg ein: Sie sehen die Gazelle-Reihen, die passen.',
    resume: (H) => { const s = stats(H, 'gazelle'); return `Gazelle ist eine niederländische Marke, deren E-Bikes in Deutschland vor allem als Stadt-, Komfort- und Trekkingräder verkauft werden. Auf der deutschen Website stehen ${H.num(s.n)} E-Bike-Reihen, von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Alle ${H.num(s.tief)} Reihen gibt es mit tiefem Einstieg, und eine Version bis 45 km/h bietet Gazelle laut Website nicht an. Die meisten Reihen fahren mit Bosch-Motoren, vom Nabenmotor bis zur Performance Line CX, einige mit Shimano. Typisch für die Marke sind eine aufrechte Sitzposition, Nabenschaltungen und eine Ausstattung für den Alltag mit Licht, Schutzblechen und Gepäckträger. Die günstigsten Reihen setzen auf einen Nabenmotor und einen kleineren Akku, die teureren auf einen Mittelmotor und größere Akkus. Für Lasten gibt es die Makki-Reihe und das Boxrad Cabby. Der Rechner filtert die Reihen nach Budget und Typ.`; },
    faqs: (H) => [
      { q: 'Welche Gazelle-Reihe ist die günstigste?', a: `Laut deutscher Website beginnen die Reihen Curb und Paris bei ${H.eur(stats(H, 'gazelle').von)}. Curb ist ein urbanes Rad mit Nabenmotor im Hinterrad, Paris ein klassisches Stadtrad mit Mittelmotor von Bosch. Für längere Strecken und Steigungen lohnt ein Blick auf die Reihen mit Performance-Line-Motor.` },
      { q: 'Gibt es Gazelle-E-Bikes mit 45 km/h?', a: 'Auf der deutschen Website von Gazelle haben wir keine Version mit Unterstützung bis 45 km/h gefunden. Alle Reihen sind Pedelecs bis 25 km/h, die rechtlich als Fahrräder gelten. Wer ein S-Pedelec sucht, findet es bei anderen Marken, braucht dann aber Führerschein AM und Versicherungskennzeichen.' },
      { q: 'Welche Motoren verbaut Gazelle?', a: 'Laut Website vor allem Bosch: Hub Line im Hinterrad, Active Line und Active Line Plus, Performance Line und bei den teuersten Reihen Performance Line PX oder CX. Einige Reihen wie Bloom, Chamonix und Easyflow fahren mit Shimano-Motoren. Für einige Reihen nennt die Website den Motor nicht.' },
      { q: 'Ist ein Gazelle als Dienstrad möglich?', a: 'Ja, Gazelle-Räder werden wie andere Marken über Dienstradanbieter geleast, wenn Ihr Arbeitgeber mitmacht und der Händler mit dem Anbieter zusammenarbeitet. Netto zahlen Sie dank der Viertel-Regel deutlich weniger als die Rate. Der Dienstrad-Rechner zeigt den Betrag für Ihr Gehalt. Fragen Sie den Händler, mit welchen Anbietern er zusammenarbeitet.' },
    ],
    body: (H) => `<h2>So lesen Sie das Gazelle-Programm</h2>
<p>Gazelle benennt die Ausstattungen innerhalb einer Reihe mit Kürzeln wie C7 oder C8; welche Schaltung und welcher Motor dahinterstecken, steht im Datenblatt der Ausstattung. Innerhalb einer Reihe wachsen Preis, Motor und Akku zusammen. Wer nur in der Stadt fährt, kommt mit den günstigeren Ausstattungen aus; wer Gepäck trägt oder in hügeligem Gelände wohnt, nimmt einen Mittelmotor mit mehr Drehmoment.</p>
<h2>Gazelle und das Dienstrad</h2>
<p>Gazelle-Komforträder sind beliebte Dienstradmodelle, weil sie täglich gefahren werden. Mit dem Preis einer Reihe aus der Tabelle rechnen Sie im Dienstrad-Rechner, was das Rad Sie netto kostet.</p>`,
  },
  en: {
    slug: 'gazelle-e-bikes', nav: 'Gazelle', card: 'Every Gazelle e-bike line with price, motor and battery per the manufacturer.',
    title: 'Gazelle E-Bikes Germany 2026: Every Line, Price and Motor',
    description: 'Gazelle e-bikes in Germany 2026: every model line from Curb to Cabby with price, motor and battery per Gazelle’s German website, and which fits your budget.',
    h1: 'Gazelle e-bikes: which line suits you?',
    h2: 'Gazelle e-bikes: city and comfort bikes with a low step-through',
    intro: 'Gazelle builds mainly city, comfort and trekking bikes. Enter your budget, bike type and whether you need a low step-through to see the Gazelle lines that fit.',
    resume: (H) => { const s = stats(H, 'gazelle'); return `Gazelle is a Dutch brand whose e-bikes are sold in Germany mainly as city, comfort and trekking bikes. Its German website lists ${H.num(s.n)} e-bike lines, from ${H.eur(s.von)} to ${H.eur(s.bis)}. All ${H.num(s.tief)} lines come with a low step-through, and according to the website Gazelle offers no 45 km/h version. Most lines use Bosch motors, from the hub motor to the Performance Line CX, some use Shimano. The brand is known for an upright riding position, hub gears and everyday equipment with lights, mudguards and rear rack. The cheapest lines use a hub motor and a smaller battery, the dearer ones a mid-drive and larger batteries. For loads there is the Makki line and the Cabby box bike. The calculator filters the lines by budget and type.`; },
    faqs: (H) => [
      { q: 'Which Gazelle line is the cheapest?', a: `According to the German website, the Curb and Paris lines start at ${H.eur(stats(H, 'gazelle').von)}. Curb is an urban bike with a rear hub motor, Paris a classic city bike with a Bosch mid-drive. For longer distances and hills it is worth looking at the lines with a Performance Line motor.` },
      { q: 'Are there 45 km/h Gazelle e-bikes?', a: 'On Gazelle’s German website we found no version with assistance up to 45 km/h. All lines are Pedelecs up to 25 km/h that legally count as bicycles. If you want an S-Pedelec you will find one from other brands, but you then need an AM licence and an insurance plate.' },
      { q: 'Which motors does Gazelle use?', a: 'According to the website mainly Bosch: Hub Line in the rear wheel, Active Line and Active Line Plus, Performance Line and, on the dearest lines, Performance Line PX or CX. Some lines such as Bloom, Chamonix and Easyflow use Shimano motors. For a few lines the website does not name the motor.' },
      { q: 'Can I get a Gazelle as a company bike?', a: 'Yes, Gazelle bikes are leased through company bike providers like other brands, if your employer takes part and the dealer works with the provider. Thanks to the quarter rule you pay much less than the rate net. The company bike calculator shows the amount for your salary.' },
    ],
    body: (H) => `<h2>How to read the Gazelle range</h2>
<p>Gazelle names the versions within a line with codes such as C7 or C8; the data sheet of each version says which gears and motor sit behind the code. Within a line, price, motor and battery rise together. If you only ride in town, the cheaper versions are enough; if you carry luggage or live in hilly country, take a mid-drive with more torque.</p>
<h2>Gazelle and the company bike</h2>
<p>Gazelle comfort bikes are popular company bikes because they are ridden every day. With the price of a line from the table, the company bike calculator shows what the bike costs you net.</p>`,
  },
});
