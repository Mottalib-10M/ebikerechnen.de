import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de', R = H.P.recht;
  return H.table(
    de ? ['', 'Pedelec', 'S-Pedelec', 'E-Bike mit Gasgriff'] : ['', 'Pedelec', 'S-Pedelec', 'Throttle e-bike'],
    de ? [
      ['Rechtlich', 'Fahrrad', 'Kleinkraftrad', 'Kleinkraftrad'],
      ['Unterstützung bis', `${H.num(R.pedelec_abschalt_kmh)} km/h`, `${H.num(R.spedelec_kmh)} km/h`, 'je nach Bauart'],
      ['Nenndauerleistung', `höchstens ${H.num(R.pedelec_leistung_w)} W`, 'mehr möglich', 'mehr möglich'],
      ['Ohne Treten', `bis ${H.num(R.schiebehilfe_kmh)} km/h (Schiebehilfe)`, `bis ${H.num(R.schiebehilfe_kmh)} km/h`, 'ja'],
      ['Führerschein, Kennzeichen', 'nein', 'Klasse AM, Versicherungskennzeichen', 'je nach Bauart'],
      ['Als Dienstrad bewertet', '0,25-%-Regel', 'wie Dienstwagen', 'wie Dienstwagen'],
    ] : [
      ['Legally', 'bicycle', 'small motorcycle', 'small motorcycle'],
      ['Assistance up to', `${H.num(R.pedelec_abschalt_kmh)} km/h`, `${H.num(R.spedelec_kmh)} km/h`, 'depends on design'],
      ['Rated continuous power', `at most ${H.num(R.pedelec_leistung_w)} W`, 'may be higher', 'may be higher'],
      ['Without pedalling', `up to ${H.num(R.schiebehilfe_kmh)} km/h (walk assist)`, `up to ${H.num(R.schiebehilfe_kmh)} km/h`, 'yes'],
      ['Licence, plate', 'no', 'class AM, insurance plate', 'depends on design'],
      ['Valued as a company bike', '0.25% rule', 'like a company car', 'like a company car'],
    ],
    de ? 'Quellen: § 1 Abs. 3 StVG, FeV, FZV, Ländererlasse vom 9. Januar 2020.' : 'Sources: section 1(3) Road Traffic Act, Driving Licence and Vehicle Registration Regulations, state decrees of 9 January 2020.',
    ['l', 'l', 'l', 'l']);
};
export default defineGuide({
  id: 'pedelec', group: 'regeln', order: 10, mini: 'einordnung',
  sources: ['stvg_1', 'erlass_fahrrad_2020', 'stvo_39', 'stvo_2', 'fev_6'],
  related: ['s-pedelec', 'e-bike-akku', 'dienstrad-rechner', 'e-bike-versicherung'],
  de: {
    slug: 'pedelec', nav: 'Pedelec', card: 'Wann ein E-Bike rechtlich ein Fahrrad ist: Leistung, Abschaltung, Schiebehilfe.',
    title: 'Pedelec 2026: wann Ihr E-Bike rechtlich ein Fahrrad ist',
    description: 'Pedelec, S-Pedelec oder Kleinkraftrad? Leistung, Abschaltgeschwindigkeit und Schiebehilfe entscheiden nach § 1 Abs. 3 StVG. Prüfen Sie Ihr Rad mit drei Angaben.',
    h1: 'Pedelec oder nicht: was Ihr E-Bike rechtlich ist',
    h2: 'Pedelec nach dem Gesetz: drei Grenzen',
    intro: 'Ein Pedelec ist im Straßenverkehr ein Fahrrad, ohne Führerschein, Kennzeichen oder Helmpflicht. Drei Angaben aus dem Datenblatt sagen, ob Ihr Rad dazugehört.',
    resume: (H) => { const R = H.P.recht; return `Rechtlich ist ein Pedelec kein Kraftfahrzeug, sondern ein Fahrrad. Das regelt § 1 Abs. 3 des Straßenverkehrsgesetzes: Der Elektromotor darf eine Nenndauerleistung von höchstens ${H.num(R.pedelec_leistung_w)} Watt haben, er muss nur unterstützen, solange Sie treten, und er muss spätestens bei ${H.num(R.pedelec_abschalt_kmh)} km/h abschalten, wobei die Unterstützung mit steigender Geschwindigkeit abnimmt. Eine Anfahr- oder Schiebehilfe ohne Treten ist bis ${H.num(R.schiebehilfe_kmh)} km/h erlaubt. Erfüllt Ihr Rad alle drei Bedingungen, gelten die Regeln für Fahrräder: kein Führerschein, kein Versicherungskennzeichen, keine Helmpflicht, Radwege wie mit jedem Rad, und als Dienstrad die günstige Viertel-Regel. Fällt eine Bedingung weg, etwa weil der Motor bis ${H.num(R.spedelec_kmh)} km/h schiebt oder ein Gasgriff ohne Treten schneller fährt, ist es ein Kleinkraftrad. Umgangssprachlich heißen beide E-Bike, im Gesetz nicht, und der Unterschied entscheidet über Führerschein, Versicherung und Steuer.`; },
    faqs: (H) => [
      { q: 'Ist E-Bike und Pedelec dasselbe?', a: `Im Alltag ja, im Gesetz nicht. Die StVO versteht unter E-Bike nach § 39 Abs. 7 einsitzige Kleinkrafträder mit Elektroantrieb bis ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h, also Fahrzeuge, die auch ohne Treten fahren. Was Händler als E-Bike verkaufen, ist meist ein Pedelec. Entscheidend ist das Datenblatt: Leistung, Abschaltung und Schiebehilfe.` },
      { q: 'Darf ich mein Pedelec tunen, damit es schneller fährt?', a: 'Wer die Abschaltung manipuliert, macht aus dem Fahrrad ein Kraftfahrzeug ohne Betriebserlaubnis, Versicherung und passenden Führerschein. Bei einem Unfall zahlt die Haftpflicht möglicherweise nicht, und es drohen Strafverfahren wegen Fahrens ohne Versicherungsschutz. Auch die Herstellergarantie deckt ein verändertes Antriebssystem in aller Regel nicht ab.' },
      { q: 'Brauche ich für ein Pedelec einen Helm?', a: `Nein. Die Helmpflicht in § 21a Abs. 2 StVO gilt für Krafträder mit über ${H.num(H.P.recht.helm_ab_kmh)} km/h bauartbedingter Höchstgeschwindigkeit, nicht für Fahrräder. Ein Pedelec gehört nicht dazu. Ein Helm schützt trotzdem, und viele Versicherungen fragen nach einem Unfall, ob einer getragen wurde.` },
      { q: 'Dürfen Kinder Pedelec fahren?', a: 'Das Gesetz nennt für Pedelecs kein Mindestalter, weil sie als Fahrräder gelten. Hersteller und Händler empfehlen oft ein Mindestalter in der Bedienungsanleitung, und Eltern haften für die Aufsicht. Für S-Pedelecs gilt dagegen das Mindestalter der Führerscheinklasse AM, und ohne diese Fahrerlaubnis darf niemand damit fahren.' },
    ],
    body: (H) => `<h2>Pedelec, S-Pedelec und Gasgriff im Vergleich</h2>
${tabelle(H)}
<h2>Wo Sie die drei Angaben finden</h2>
<p>Die Nenndauerleistung steht auf dem Typenschild des Motors und im Datenblatt. Viele Hersteller werben mit dem Drehmoment in Newtonmetern oder mit der Spitzenleistung: Beides sagt nichts über die Einordnung, die nur auf die Dauerleistung schaut. Die Abschaltgeschwindigkeit steht in der Anleitung oder im Display-Menü, die Schiebehilfe ebenfalls. Fehlt eine Angabe, fragen Sie den Händler schriftlich.</p>
<h2>Warum die Einordnung beim Dienstrad zählt</h2>
<p>Die Viertel-Regel der Finanzverwaltung gilt nur für Elektrofahrräder, die verkehrsrechtlich Fahrräder sind, also ohne Kennzeichen- und Versicherungspflicht. Ein S-Pedelec bewerten die Erlasse wie einen Dienstwagen nach § 6 Abs. 1 Nr. 4 EStG, und die Steuerfreiheit nach § 3 Nr. 37 EStG gilt für Kraftfahrzeuge nicht. Wer ein schnelles Rad als Dienstrad will, rechnet deshalb anders.</p>
<h2>Radwege und Gehwege</h2>
<p>Mit einem Pedelec fahren Sie wie mit jedem Fahrrad: auf Radwegen, wo sie vorgeschrieben sind, und auf der Fahrbahn, wo keiner ist. Gehwege sind tabu, außer für Kinder bis zu dem Alter, das die StVO für Fahrräder nennt. Für Kleinkrafträder gilt nach § 2 Abs. 4 StVO, dass sie außerorts Radwege nur als Mofas und E-Bikes bis 25 km/h nutzen dürfen.</p>`,
  },
  en: {
    slug: 'pedelec-rules-germany', nav: 'Pedelec rules', card: 'When an e-bike is legally a bicycle in Germany: power, cut-off speed, walk assist.',
    title: 'Pedelec Rules Germany 2026: When an E-Bike Is a Bicycle',
    description: 'Pedelec, S-Pedelec or small motorcycle? Under German law power, cut-off speed and walk assist decide. Check your bike with three figures from its data sheet.',
    h1: 'Pedelec or not: what your e-bike is under German law',
    h2: 'The Pedelec in German law: three limits',
    intro: 'In German traffic law a Pedelec is a bicycle: no licence, no plate, no compulsory helmet. Three figures from the data sheet tell you whether your bike qualifies.',
    resume: (H) => { const R = H.P.recht; return `In German law a Pedelec is not a motor vehicle but a bicycle. Section 1(3) of the Road Traffic Act sets the conditions: the electric motor may have a rated continuous power of no more than ${H.num(R.pedelec_leistung_w)} watts, it may only assist while you pedal, and it must cut out at ${H.num(R.pedelec_abschalt_kmh)} km/h at the latest, with assistance decreasing as speed rises. A start or walk assist without pedalling is allowed up to ${H.num(R.schiebehilfe_kmh)} km/h. If your bike meets all three conditions, bicycle rules apply: no licence, no insurance plate, no compulsory helmet, cycle paths like any bike, and the favourable quarter rule if it is a company bike. If one condition fails, for instance because the motor pushes up to ${H.num(R.spedelec_kmh)} km/h or a throttle goes faster without pedalling, it is a small motorcycle. In everyday speech both are called e-bikes; the law makes the distinction.`; },
    faqs: (H) => [
      { q: 'Is an e-bike the same as a Pedelec in Germany?', a: `In everyday speech yes, in law no. The German road traffic regulations use E-Bike, in section 39(7), for single-seat small electric motorcycles up to ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h, which move without pedalling. What shops sell as an e-bike is usually a Pedelec. The data sheet settles it: power, cut-off speed and walk assist.` },
      { q: 'May I tune my Pedelec to go faster?', a: 'Tampering with the cut-off turns the bicycle into a motor vehicle with no type approval, no insurance and no matching licence. After an accident liability insurance may refuse to pay, and riding without insurance cover is a criminal offence. A manufacturer’s warranty will generally not cover a modified drive system either.' },
      { q: 'Do I need a helmet on a Pedelec in Germany?', a: `No. The helmet rule in section 21a(2) of the road traffic regulations covers motorcycles with a design speed above ${H.num(H.P.recht.helm_ab_kmh)} km/h, not bicycles, and a Pedelec is a bicycle. A helmet still protects you, and insurers often ask after an accident whether one was worn.` },
      { q: 'May children ride a Pedelec?', a: 'The law sets no minimum age for Pedelecs because they count as bicycles. Manufacturers and dealers often recommend one in the user manual, and parents are responsible for supervision. For S-Pedelecs, by contrast, the minimum age of licence class AM applies.' },
    ],
    body: (H) => `<h2>Pedelec, S-Pedelec and throttle bike compared</h2>
${tabelle(H)}
<h2>Where to find the three figures</h2>
<p>The rated continuous power is on the motor’s rating plate and in the data sheet. Many brands advertise torque in newton metres or peak power: neither says anything about the classification, which looks only at continuous power. The cut-off speed is in the manual or the display menu, as is the walk assist. If a figure is missing, ask the dealer in writing.</p>
<h2>Why the classification matters for a company bike</h2>
<p>The tax authorities’ quarter rule applies only to electric bicycles that count as bicycles in traffic law, meaning no plate and no insurance obligation. The decrees value an S-Pedelec like a company car under section 6(1) no. 4 of the Income Tax Act, and the exemption in section 3 no. 37 does not cover motor vehicles. Anyone who wants a fast bike as a company bike therefore has to do a different sum.</p>
<h2>Cycle paths and pavements</h2>
<p>On a Pedelec you ride like on any bicycle: on cycle paths where they are compulsory, and on the road where there is none. Pavements are off limits, except for children up to the age the regulations set for bicycles. For small motorcycles, section 2(4) of the regulations allows cycle paths outside built-up areas only for mopeds and e-bikes up to 25 km/h.</p>`,
  },
});
