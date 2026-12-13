import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const wege = (H: Helpers) => {
  const de = H.lang === 'de', V = H.P.exemple.valeurs;
  const f0 = H.M.finanzierung(V.upe, 0, 0, V.finanz_monate), f = H.M.finanzierung(V.upe, V.anzahlung, V.zins, V.finanz_monate);
  const d = H.M.dienstrad({ brutto: V.brutto, stkl: V.stkl, kinder: V.kinder, kirche: V.kirche, kvzusatz: V.kvzusatz, sachsen: V.sachsen }, { upe: V.upe, rate: V.rate, zuschuss: 0, uebernahme: V.uebernahme, laufzeit: V.laufzeit });
  return H.table(
    de ? ['Weg', 'Im Monat', 'Insgesamt'] : ['Route', 'Per month', 'In total'],
    [
      [de ? 'Barkauf' : 'Cash', '–', H.eur(V.upe)],
      [de ? '0-%-Finanzierung ohne Gebühren' : '0% finance, no fees', H.eur(f0.rate), H.eur(f0.gesamt)],
      [de ? `Ratenkredit mit ${H.num(V.zins, 1)} % Sollzins` : `Loan at ${H.num(V.zins, 1)}% borrowing rate`, H.eur(f.rate), H.eur(f.gesamt)],
      [de ? 'Dienstrad per Gehaltsumwandlung' : 'Company bike by salary sacrifice', H.eur(d.monat), H.eur(d.leasingGesamt)],
    ],
    de ? `Rad mit ${H.eur(V.upe)} UVP, ${H.num(V.finanz_monate)} Monate; Dienstrad bei ${H.eur(V.brutto)} brutto, Klasse I, Rate ${H.eur(V.rate)}, Übernahme ${H.num(V.uebernahme)} %.` : `Bike with a ${H.eur(V.upe)} list price, ${H.num(V.finanz_monate)} months; company bike on ${H.eur(V.brutto)} gross, class I, rate ${H.eur(V.rate)}, buy-out ${H.num(V.uebernahme)}%.`,
    ['l', 'r', 'r']);
};
export default defineGuide({
  id: 'e-bike-kaufen', group: 'kaufen', order: 10, mini: 'finanzierung',
  sources: ['erlass_fahrrad_2020', 'stvg_1', 'destatis_strom'],
  related: ['dienstrad-rechner', 'e-bike-guenstig', 'e-bike-gebraucht', 'e-bike-vergleich'],
  de: {
    slug: 'e-bike-kaufen', nav: 'E-Bike kaufen', card: 'Bar, in Raten oder als Dienstrad: was dasselbe Rad auf jedem Weg kostet.',
    title: 'E-Bike kaufen 2026: bar, in Raten oder als Dienstrad?',
    description: 'E-Bike kaufen: was dasselbe Rad bar, mit 0-%-Finanzierung, mit Ratenkredit oder als Dienstrad kostet, plus die Fragen vor dem Kauf. Ihre Rate sofort berechnet.',
    h1: 'E-Bike kaufen: bar, in Raten oder über den Arbeitgeber?',
    h2: 'E-Bike kaufen: vier Wege, dasselbe Rad zu bezahlen',
    intro: 'Wer ein E-Bike kaufen will, hat vier Wege: bar, eine 0-%-Finanzierung, einen Ratenkredit oder das Dienstrad. Geben Sie Preis, Zins und Laufzeit ein: Sie sehen Rate und Gesamtkosten.',
    resume: (H) => { const V = H.P.exemple.valeurs, f = H.M.finanzierung(V.upe, V.anzahlung, V.zins, V.finanz_monate); return `Beim E-Bike-Kauf zahlt man nicht nur für das Rad, sondern auch für den Weg, auf dem man es bezahlt. Bar ist der Preis am klarsten, und Sie haben beim Händler die beste Verhandlungsposition für einen Rabatt. Eine 0-%-Finanzierung kostet nur dann nichts extra, wenn weder Bearbeitungsgebühr noch Restschuldversicherung dazukommen; lesen Sie den effektiven Jahreszins im Vertrag. Ein gewöhnlicher Ratenkredit mit ${H.num(V.zins, 1)} % Sollzins macht aus einem Rad für ${H.eur(V.upe)} über ${H.num(V.finanz_monate)} Monate ${H.eur(f.gesamt)}, also ${H.eur(f.zinsen)} Zinsen. Für Angestellte ist das Dienstrad oft der günstigste Weg, weil die Rate aus dem Bruttogehalt kommt. Vor jedem Kauf zählen dieselben Fragen: Passt der Radtyp zu Ihren Wegen, trägt das zulässige Gesamtgewicht Sie und Ihr Gepäck, ist die Rahmengröße richtig, und gibt es für Akku und Motor Ersatzteile und eine Werkstatt in Ihrer Nähe?`; },
    faqs: (H) => [
      { q: 'Wann ist die beste Zeit, ein E-Bike zu kaufen?', a: 'Neue Modelljahre kommen meist im Spätsommer und Herbst in die Läden; danach sinken oft die Preise der Vorjahresmodelle. Im Frühjahr ist die Auswahl groß, aber die Nachfrage auch. Ein Vorjahresmodell mit gleichem Motor und Akku ist oft die vernünftigste Wahl, wenn Sie keine Neuheit brauchen.' },
      { q: 'Online kaufen oder beim Händler?', a: 'Online sind die Preise oft niedriger, aber Montage, Einstellung und die erste Inspektion fehlen, und nicht jede Werkstatt repariert Räder, die anderswo gekauft wurden. Beim Händler bekommen Sie Probefahrt, Rahmengrößenberatung und einen Ansprechpartner für die Garantie. Für Ihr erstes E-Bike lohnt sich der Händler meist.' },
      { q: 'Ist ein E-Bike vom Discounter eine gute Wahl?', a: 'Günstige Räder können für kurze Strecken reichen. Prüfen Sie vor allem, ob es Ersatzakkus und Ersatzteile gibt, wer die Garantie abwickelt und ob eine Werkstatt das Rad annimmt. Achten Sie auf das zulässige Gesamtgewicht und auf Bremsen, die zum Gewicht passen: Daran sparen billige Räder am ehesten.' },
      { q: 'Kann ich ein E-Bike von der Steuer absetzen?', a: 'Als Privatperson in der Regel nicht. Den Arbeitsweg setzen Sie über die Entfernungspauschale ab, unabhängig vom Verkehrsmittel. Selbstständige können ein betrieblich genutztes Rad als Betriebsausgabe ansetzen, und die private Nutzung eines betrieblichen Fahrrads bleibt bis Ende 2030 steuerfrei. Angestellte sparen über das Dienstrad.' },
    ],
    body: (H) => `<h2>Dasselbe Rad, vier Wege</h2>
${wege(H)}
<p>Die Tabelle zeigt die Summe, nicht nur die Monatsrate. Eine niedrige Rate über viele Monate kann teurer sein als eine höhere über kurze Zeit. Beim Dienstrad kommt die Übernahme am Ende hinzu; ohne sie ist der Vergleich mit dem Kauf zu günstig gerechnet.</p>
<h2>E-Bike-Finanzierung: worauf Sie beim Vertrag achten</h2>
<p>Händler und Banken werben mit kleinen Monatsraten. Fragen Sie nach drei Angaben: effektiver Jahreszins, Summe aller Raten und Kosten einer vorzeitigen Rückzahlung. Eine Anzahlung senkt die Rate und die Zinsen. Bei einer 0-%-Finanzierung verzichtet der Händler oft auf einen Rabatt, den ein Barzahler bekäme; lassen Sie sich deshalb beide Preise nennen. Eine Restschuldversicherung ist freiwillig und macht den Kredit teurer. Den Vertrag können Sie innerhalb von vierzehn Tagen widerrufen.</p>
<h2>Vor dem Kauf prüfen</h2>
<p>Schreiben Sie auf, wofür Sie das Rad nutzen: tägliche Wege zur Arbeit, Einkäufe, Ausflüge am Wochenende, Touren mit Gepäck, Kinder. Daraus folgt der Radtyp. Dann zählen die Zahlen aus dem Datenblatt: zulässiges Gesamtgewicht, Akkugröße, Drehmoment, Schaltung. Fahren Sie mindestens zwei Räder Probe, und fragen Sie nach Lieferzeit, erster Inspektion und Preis eines Ersatzakkus.</p>
<h2>Garantie und Gewährleistung</h2>
<p>Beim Kauf von einem Händler haben Sie die gesetzliche Gewährleistung; die Herstellergarantie kommt freiwillig hinzu und hat eigene Bedingungen, oft mit Pflichtinspektionen. Für den Akku gelten manchmal kürzere Fristen oder eine Mindestkapazität. Bewahren Sie Rechnung und Inspektionsnachweise auf.</p>
<h2>Zubehör einplanen</h2>
<p>Ein gutes Schloss, ein Helm, Packtaschen, eventuell ein Kindersitz und eine Versicherung kommen zum Radpreis hinzu. Rechnen Sie sie ins Budget, bevor Sie sich für ein Modell entscheiden.</p>`,
  },
  en: {
    slug: 'buying-an-e-bike', nav: 'Buying an e-bike', card: 'Cash, instalments or company bike: what the same bike costs each way.',
    title: 'Buying an E-Bike in Germany 2026: Cash, Loan or Company Bike',
    description: 'Buying an e-bike in Germany: what the same bike costs in cash, with 0% finance, with a loan or as a company bike, plus the checks to make before you buy.',
    h1: 'Buying an e-bike: cash, instalments or through your employer?',
    h2: 'Buying an e-bike in Germany: four ways to pay for the same bike',
    intro: 'Buying an e-bike in Germany comes down to four routes: cash, 0% finance, a loan, or a company bike. Enter price, rate and term to see the instalment and the total cost.',
    resume: (H) => { const V = H.P.exemple.valeurs, f = H.M.finanzierung(V.upe, V.anzahlung, V.zins, V.finanz_monate); return `When you buy an e-bike you pay not only for the bike but also for the way you pay for it. Cash makes the price clearest and gives you the strongest position to negotiate a discount with the dealer. A 0% finance deal costs nothing extra only if there is no arrangement fee and no payment protection insurance; check the effective annual rate in the contract. An ordinary loan at ${H.num(V.zins, 1)}% turns a ${H.eur(V.upe)} bike into ${H.eur(f.gesamt)} over ${H.num(V.finanz_monate)} months, which is ${H.eur(f.zinsen)} in interest. For employees a company bike is often the cheapest route, because the rate comes out of gross pay. The same questions come before any purchase: does the bike type suit your routes, does the permissible total weight carry you and your luggage, is the frame size right, and are there spare parts and a workshop near you for the battery and motor?`; },
    faqs: (H) => [
      { q: 'When is the best time to buy an e-bike?', a: 'New model years usually reach the shops in late summer and autumn, after which last year’s models often drop in price. In spring the choice is wide but so is demand. A previous-year model with the same motor and battery is often the sensible choice if you do not need the latest version.' },
      { q: 'Buy online or from a dealer?', a: 'Online prices are often lower, but assembly, adjustment and the first service are missing, and not every workshop repairs bikes bought elsewhere. A dealer gives you a test ride, frame size advice and a contact for warranty claims. For a first e-bike the dealer usually pays off.' },
      { q: 'Is a supermarket e-bike a good choice?', a: 'Cheap bikes can be enough for short trips. Check above all whether replacement batteries and spare parts exist, who handles the warranty and whether a workshop will take the bike. Look at the permissible total weight and at brakes that match the weight: that is where cheap bikes most often save.' },
      { q: 'Can I deduct an e-bike from my taxes in Germany?', a: 'As a private person, generally not. You claim your commute through the distance allowance, whatever the means of transport. Self-employed people can treat a bike used for business as a business expense, and private use of a business bicycle stays tax-free until the end of 2030. Employees save through a company bike.' },
    ],
    body: (H) => `<h2>The same bike, four routes</h2>
${wege(H)}
<p>The table shows the total, not just the monthly rate. A low rate over many months can cost more than a higher one over a short term. With a company bike the buy-out at the end is added; without it, the comparison with buying looks too favourable.</p>
<h2>E-bike finance: what to check in the contract</h2>
<p>Dealers and banks advertise small monthly instalments. Ask for three things: the effective annual rate, the total of all instalments, and the cost of paying off early. A down payment lowers both instalment and interest. With a 0% offer the dealer often withholds a discount a cash buyer would get, so ask for both prices. Payment protection insurance is optional and makes the loan dearer. You can withdraw from the contract within fourteen days.</p>
<h2>Checks before you buy</h2>
<p>Write down what you will use the bike for: daily commuting, shopping, weekend trips, touring with luggage, children. That sets the bike type. Then the data sheet figures count: permissible total weight, battery size, torque, gears. Test-ride at least two bikes, and ask about delivery time, the first service and the price of a replacement battery.</p>
<h2>Warranty and statutory guarantee</h2>
<p>Buying from a dealer gives you the statutory guarantee; the manufacturer’s warranty is voluntary on top and has its own conditions, often including mandatory services. The battery sometimes has a shorter period or a minimum capacity. Keep the invoice and service records.</p>
<h2>Budget for accessories</h2>
<p>A good lock, a helmet, panniers, perhaps a child seat and insurance come on top of the bike’s price. Put them in the budget before choosing a model.</p>`,
  },
});
