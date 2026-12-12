import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const tab = (H: Helpers) => { const de = H.lang === 'de'; const seen = new Set<string>();
  const rows = H.M.BOSCH.filter((m) => { const k = `${m.name}${m.nm}`; if (seen.has(k)) return false; seen.add(k); return true; });
  return H.table(de ? ['Antrieb', 'Typ', 'Drehmoment', 'Max. Unterstützung (Ihre Kraft ×)', 'Bis', 'Gewicht'] : ['Drive unit', 'Type', 'Torque', 'Max. assistance (your power ×)', 'Up to', 'Weight'],
    rows.map((m) => [m.name, m.code, `${H.num(m.nm)} Nm`, m.unterstuetzung ? (H.lang === 'de' ? `${H.num(m.unterstuetzung / 100, 1)}-fach` : `${H.num(m.unterstuetzung / 100, 1)} times`) : '–', `${H.num(m.kmh)} km/h`, `${H.num(m.gewicht, 1)} kg`]),
    de ? `Antriebsvergleich von Bosch eBike Systems, gelesen am ${H.date(H.P.gelesen)}.` : `Bosch eBike Systems drive unit comparison, read on ${H.date(H.P.gelesen)}.`, ['l', 'l', 'r', 'r', 'r', 'r']); };
const top = (H: Helpers) => Math.max(...H.M.BOSCH.filter((m) => m.kmh <= 25).map((m) => m.nm));
export default defineGuide({
  id: 'bosch-e-bike', group: 'marken', order: 10, mini: 'motor',
  sources: ['bosch_drive_units', 'bosch_akkus', 'stvg_1'],
  related: ['e-bike-akku', 'e-mtb', 'cube-e-bike', 's-pedelec'],
  de: {
    slug: 'bosch-e-bike', nav: 'Bosch-Motoren', card: 'Alle Bosch-Antriebe mit Drehmoment, Unterstützung und Gewicht im Vergleich.',
    title: 'Bosch E-Bike 2026: alle Motoren, Drehmoment, Unterstützung',
    description: 'Bosch E-Bike-Motoren 2026: Hub Line, Active Line, Performance Line, PX, SX, CX, Cargo Line und Speed mit Drehmoment und Unterstützung laut Bosch im Vergleich.',
    h1: 'Bosch E-Bike-Motoren: welcher Antrieb für welches Rad?',
    h2: 'Bosch-Antriebe 2026: von der Hub Line bis zur Performance Line CX',
    intro: 'Bosch ist der Motor in den meisten E-Bike-Reihen, die wir gelesen haben. Wählen Sie zwei Antriebe: Sie sehen Drehmoment, höchste Unterstützung, Geschwindigkeit und Gewicht nebeneinander.',
    resume: (H) => `Wer ein E-Bike kauft, kauft in Deutschland sehr oft einen Bosch-Motor. In vier der fünf Marken, deren Programme wir gelesen haben, ist Bosch der Hauptlieferant, bei Kalkhoff der einzige. Bosch veröffentlicht für jeden Antrieb Drehmoment, höchste Unterstützung und Gewicht. Alle Pedelec-Antriebe haben dieselbe Nenndauerleistung von ${H.num(H.P.recht.pedelec_leistung_w)} Watt und unterstützen bis ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h; sie unterscheiden sich im Drehmoment, das von der Hub Line im Hinterrad bis zur Performance Line CX mit ${H.num(top(H))} Newtonmetern reicht, und in der Unterstützung im Verhältnis zur eigenen Trittkraft. Die Performance Line Speed unterstützt bis ${H.num(H.P.recht.spedelec_kmh)} km/h und macht ein Rad damit zum S-Pedelec. Die Cargo Line ist für Lastenräder abgestimmt. Mehr Drehmoment hilft am Berg und mit Last, kostet aber Akku. Welcher Antrieb passt, hängt an Gelände, Gewicht und Gepäck, nicht an der höchsten Zahl.`,
    faqs: (H) => [
      { q: 'Welcher Bosch-Motor ist der beste?', a: 'Es gibt keinen besten, nur einen passenden. Für flache Stadtwege reicht ein Nabenmotor oder die Active Line; für Touren und Hügel ist die Performance Line der Standard; für E-MTB und Lastenrad lohnt die Performance Line CX oder die Cargo Line. Die Performance Line SX ist leicht und für sportliche, leichte Räder gedacht.' },
      { q: 'Was bedeutet die maximale Unterstützung?', a: 'Der Wert gibt an, wie stark der Motor Ihre eigene Trittkraft höchstens verstärkt. Steht dort das Vierfache, legt der Motor zu jedem Teil Ihrer Kraft bis zu viermal so viel dazu. Ein hoher Wert macht Anstiege leichter, braucht aber mehr Akku. Die Werte stehen in der Tabelle laut Bosch.' },
      { q: 'Kann ich meinen Bosch-Motor nachrüsten oder tauschen?', a: 'Den Antrieb tauscht man nicht einfach: Rahmen, Akku, Display und Software sind auf ihn abgestimmt, und der Hersteller des Rads muss den Tausch freigeben. Software-Updates spielt der Händler auf. Ein schnellerer Antrieb macht aus einem Pedelec ein Kraftfahrzeug und ist ohne passende Zulassung nicht erlaubt.' },
      { q: 'Was ist das Bosch Smart System?', a: 'Das Smart System ist die aktuelle Generation der Bosch-Elektronik, in der Motor, Akku, Display und App zusammenarbeiten. Viele Hersteller geben in ihren Datenblättern Smart System an, ohne den Motor zu nennen. Fragen Sie dann nach, welcher Antrieb genau verbaut ist.' },
    ],
    body: (H) => `<h2>Alle Bosch-Antriebe im Vergleich</h2>
${tab(H)}
<h2>Nabenmotor oder Mittelmotor</h2>
<p>Die Hub Line sitzt in der Hinterradnabe; sie ist leise, einfach und günstig, unterstützt aber nicht über die Gänge. Alle anderen Antriebe sind Mittelmotoren am Tretlager, die über die Schaltung arbeiten und das Gewicht tief in die Mitte legen. Am Berg und mit Last ist der Mittelmotor überlegen.</p>
<h2>Bosch und der Akku</h2>
<p>Bosch bietet seine Akkus in mehreren Größen an, im Rahmen integriert oder aufgesetzt, und einen kleinen Range Extender. Welche Größe ein Rad hat, steht im Datenblatt. Was eine Ladung kostet, zeigt der Akku-Rechner.</p>`,
  },
  en: {
    slug: 'bosch-e-bike-motors', nav: 'Bosch motors', card: 'Every Bosch drive unit with torque, assistance and weight compared.',
    title: 'Bosch E-Bike Motors 2026: Every Unit, Torque and Assistance',
    description: 'Bosch e-bike motors 2026: Hub Line, Active Line, Performance Line, PX, SX, CX, Cargo Line and Speed, with torque, assistance and weight per Bosch, compared.',
    h1: 'Bosch e-bike motors: which drive unit for which bike?',
    h2: 'Bosch e-bike motors 2026: from Hub Line to Performance Line CX',
    intro: 'Bosch powers most of the e-bike lines we read. Choose two drive units to see torque, maximum assistance, speed and weight side by side.',
    resume: (H) => `Buying an e-bike in Germany very often means buying a Bosch motor. In four of the five brands whose ranges we read, Bosch is the main supplier, and at Kalkhoff the only one. Bosch publishes torque, maximum assistance and weight for each drive unit. All Pedelec units share the same rated continuous power of ${H.num(H.P.recht.pedelec_leistung_w)} watts and assist up to ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h; they differ in torque, from the Hub Line in the rear wheel up to the Performance Line CX with ${H.num(top(H))} newton metres, and in assistance relative to your own pedalling. The Performance Line Speed assists up to ${H.num(H.P.recht.spedelec_kmh)} km/h and so turns a bike into an S-Pedelec. The Cargo Line is tuned for cargo bikes. More torque helps on hills and with loads but uses more battery. The right unit depends on terrain, weight and luggage, not on the highest number.`,
    faqs: (H) => [
      { q: 'Which Bosch motor is the best?', a: 'There is no best, only the right one. For flat town trips a hub motor or the Active Line is enough; for touring and hills the Performance Line is the standard; for e-MTBs and cargo bikes the Performance Line CX or the Cargo Line pays off. The Performance Line SX is light and meant for sporty, light bikes.' },
      { q: 'What does maximum assistance mean?', a: 'The figure tells you how much the motor at most adds to your own pedalling force. If it says four times, the motor adds up to four times whatever you put in. A high value makes climbs easier but uses more battery. The values are in the table per Bosch.' },
      { q: 'Can I retrofit or swap my Bosch motor?', a: 'A drive unit cannot simply be swapped: frame, battery, display and software are matched to it, and the bike’s manufacturer must approve any change. The dealer installs software updates. A faster unit turns a Pedelec into a motor vehicle and is not allowed without matching approval.' },
      { q: 'What is the Bosch Smart System?', a: 'The Smart System is the current generation of Bosch electronics, in which motor, battery, display and app work together. Many manufacturers list Smart System in their data sheets without naming the motor. In that case, ask which drive unit exactly is fitted.' },
    ],
    body: (H) => `<h2>Every Bosch drive unit compared</h2>
${tab(H)}
<h2>Hub motor or mid-drive</h2>
<p>The Hub Line sits in the rear hub; it is quiet, simple and cheap but does not work through the gears. All other units are mid-drives at the bottom bracket, which work through the gears and keep the weight low in the middle. On hills and with loads the mid-drive is superior.</p>
<h2>Bosch and the battery</h2>
<p>Bosch offers its batteries in several sizes, integrated in the frame or mounted on it, plus a small range extender. The data sheet says which size a bike has. The battery calculator shows what a charge costs.</p>`,
  },
});
