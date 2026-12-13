import { fiche } from './_fiche';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('stromer-st5')!;
export default fiche({
  id: 'stromer-st5', order: 70, sources: ['hersteller_stromer_st5', 'fev_6', 'fzv_4', 'erlass_fahrrad_2020', 'estg_6'], related: ['s-pedelec', 'e-bike-versicherung', 'pedelec', 'riese-und-mueller'],
  de: {
    slug: 'stromer-st5', nav: 'Stromer ST5', card: 'S-Pedelec bis 45 km/h: Preis, Motor, Akku, Pflichten und Dienstwagenregel.',
    title: 'Stromer ST5 2026: Preis, Daten, Pflichten als S-Pedelec',
    description: 'Stromer ST5: Preis, Nabenmotor, Akku und Pinion-Getriebe laut Stromer, mit Foto, dazu Führerschein, Kennzeichen und Helm fürs S-Pedelec und die Besteuerung.',
    h1: 'Stromer ST5: das S-Pedelec für lange Pendelwege',
    h2: 'Das Stromer ST5: schnell, teuer und rechtlich ein Kleinkraftrad',
    intro: 'Das Stromer ST5 unterstützt bis 45 km/h und ist damit ein S-Pedelec. Preis, Akku und Motor stehen oben; beachten Sie beim Dienstrad, dass für S-Pedelecs die Dienstwagenregel gilt.',
    resume: (H) => { const m = M(H); return `Das Stromer ST5 ist ein S-Pedelec des Schweizer Herstellers Stromer: Es unterstützt bis ${H.num(m.kmh)} km/h und gehört zur Fahrzeugklasse L1e-B. Auf der Website von Stromer kostet es ab ${H.eur(m.preis_ab)}. Angetrieben wird es von einem Nabenmotor im Hinterrad, dem SYNO Sport, mit ${H.num(m.nm)} Newtonmetern; das ist weniger Drehmoment als bei Mittelmotoren, aber ein Nabenmotor schiebt gleichmäßig bis zur Höchstgeschwindigkeit. Der Akku hat ${H.num(m.wh[0])} Wattstunden, geschaltet wird mit einem Pinion-Getriebe und Riemen, gebremst mit ABS. Ein Gewicht und ein zulässiges Gesamtgewicht nennt die Website nicht. Wer das ST5 fährt, braucht die Führerscheinklasse AM, die im Autoführerschein steckt, ein Versicherungskennzeichen und einen Helm, und darf nicht auf Radwege. Als Dienstrad wird es nicht nach der Fahrradregel, sondern wie ein Dienstwagen bewertet; der Dienstrad-Rechner dieser Website gilt deshalb nicht für dieses Rad. Vergleichen Sie es deshalb nicht mit gewöhnlichen Pedelecs, sondern mit anderen schnellen Rädern.`; },
    faqs: (H) => [
      { q: 'Warum ist das Stromer ST5 so teuer?', a: 'Es ist ein S-Pedelec mit großem Akku, Pinion-Getriebe mit elektronischer Schaltung, Riemenantrieb und ABS. Diese Ausstattung treibt den Preis. Für lange tägliche Pendelstrecken kann es ein Auto ersetzen, was die Rechnung anders aussehen lässt. Ob sich das lohnt, zeigt der Vergleich mit den Kosten eines Autos auf derselben Strecke.' },
      { q: 'Wie wird das ST5 als Dienstrad besteuert?', a: 'Weil das ST5 ein Kraftfahrzeug ist, gilt nach den Ländererlassen nicht die Fahrradregel. Es wird nach der Dienstwagenregel des § 6 Abs. 1 Nr. 4 EStG bewertet, bei einem reinen Elektrofahrzeug mit einem Viertel der Bemessungsgrundlage, dazu kommen die Fahrten zwischen Wohnung und Arbeitsstätte. Fragen Sie Ihre Lohnbuchhaltung.' },
      { q: 'Wie weit fährt das Stromer ST5?', a: `Stromer nennt auf seiner Website eine Reichweite von bis zu ${H.num((M(H) as unknown as { reichweite_max: number }).reichweite_max)} Kilometern. Das ist ein Bestwert unter günstigen Bedingungen; bei hohem Tempo, Kälte und Steigungen ist die Reichweite deutlich kleiner. Für tägliches Pendeln planen Sie mit Ihrem eigenen Verbrauch. Ein zweites Ladegerät am Arbeitsplatz hilft.` },
      { q: 'Darf ich mit dem ST5 auf den Radweg?', a: 'Nein. Ein S-Pedelec ist ein Kleinkraftrad; die Ausnahme der StVO für Mofas und E-Bikes auf Radwegen außerorts gilt nur für Fahrzeuge bis 25 km/h. Sie fahren auf der Fahrbahn, auch wenn daneben ein Radweg ist, und beachten Zusatzzeichen vor Ort.' },
    ],
    body: (H) => { const m = M(H); return `<h2>Was Sie vor dem Kauf brauchen</h2>
<p>Ein Versicherungskennzeichen vom Versicherer, das jedes Jahr zum 1. März wechselt, die Fahrerlaubnis der Klasse AM, die in Klasse B enthalten ist, und einen geeigneten Helm. Lassen Sie sich beim Kauf die Übereinstimmungsbescheinigung des Herstellers geben, die Sie für die Versicherung brauchen. Alle Pflichten im Einzelnen stehen auf der Seite ${H.a('s-pedelec', 'S-Pedelec')}.</p>
<h2>Nabenmotor statt Mittelmotor</h2>
<p>Stromer setzt beim ST5 auf einen Nabenmotor im Hinterrad. Er belastet Getriebe und Riemen nicht und schiebt bei hohem Tempo gleichmäßig; am steilen Berg mit Last hat ein Mittelmotor Vorteile. Mit ${H.num(m.wh[0])} Wattstunden ist der Akku groß, weil schnelles Fahren viel Energie braucht.</p>
<h2>Was die Website nicht nennt</h2>
<p>Stromer gibt auf der Modellseite weder das Gewicht noch das zulässige Gesamtgewicht an. Beides ist für die Zuladung wichtig, besonders wenn Sie mit Rucksack oder Packtaschen pendeln. Fragen Sie beim Händler schriftlich nach, bevor Sie kaufen oder einen Leasingvertrag unterschreiben.</p>`; },
  },
  en: {
    slug: 'stromer-st5', nav: 'Stromer ST5', card: 'S-Pedelec up to 45 km/h: price, motor, battery, obligations and company car rule.',
    title: 'Stromer ST5 Germany 2026: Price, Specs, S-Pedelec Rules',
    description: 'Stromer ST5 in Germany: price, hub motor, battery and Pinion gearbox per Stromer, with photo, plus licence, plate and helmet rules and how it is taxed at work.',
    h1: 'Stromer ST5: the S-Pedelec for long commutes',
    h2: 'The Stromer ST5: fast, expensive and legally a small motorcycle',
    intro: 'The Stromer ST5 assists up to 45 km/h, which makes it an S-Pedelec. Price, battery and motor come first; for a company bike, note that the company car rule applies to S-Pedelecs.',
    resume: (H) => { const m = M(H); return `The Stromer ST5 is an S-Pedelec from the Swiss maker Stromer: it assists up to ${H.num(m.kmh)} km/h and belongs to vehicle class L1e-B. On Stromer’s website it costs from ${H.eur(m.preis_ab)}. It is driven by a rear hub motor, the SYNO Sport, with ${H.num(m.nm)} newton metres; that is less torque than mid-drives offer, but a hub motor pushes evenly up to top speed. The battery holds ${H.num(m.wh[0])} Wh, gears come from a Pinion gearbox with a belt, and the brakes have ABS. The website states neither the weight nor the permissible total weight. To ride the ST5 you need licence class AM, which is part of a car licence, an insurance plate and a helmet, and you may not use cycle paths. As a company bike it is valued not under the bicycle rule but like a company car; this website’s company bike calculator therefore does not apply to this bike.`; },
    faqs: (H) => [
      { q: 'Why is the Stromer ST5 so expensive?', a: 'It is an S-Pedelec with a large battery, a Pinion gearbox with electronic shifting, belt drive and ABS. This equipment drives the price. For long daily commutes it can replace a car, which changes the sum. Whether it pays off shows when you compare it with a car on the same route.' },
      { q: 'How is the ST5 taxed as a company bike?', a: 'Because the ST5 is a motor vehicle, the state decrees do not apply the bicycle rule. It is valued under the company car rule in section 6(1) no. 4 of the Income Tax Act, with a quarter of the base for a pure electric vehicle, plus trips between home and work. Ask your payroll department.' },
      { q: 'How far does the Stromer ST5 go?', a: `Stromer states a range of up to ${H.num((M(H) as unknown as { reichweite_max: number }).reichweite_max)} kilometres on its website. That is a best case under favourable conditions; at high speed, in the cold and on climbs, range is much lower. For daily commuting, plan with your own consumption.` },
      { q: 'May I ride the ST5 on cycle paths?', a: 'No. An S-Pedelec is a small motorcycle; the road traffic regulations’ exception for mopeds and e-bikes on cycle paths outside towns covers only vehicles up to 25 km/h. You ride on the road, even next to a cycle path, and follow additional signs on site.' },
    ],
    body: (H) => { const m = M(H); return `<h2>What you need before buying</h2>
<p>An insurance plate from an insurer, changing every 1 March, licence class AM, which is part of class B, and a suitable helmet. When buying, ask for the manufacturer’s certificate of conformity, which you need for insurance. All obligations in detail are on the ${H.a('s-pedelec', 'S-Pedelec')} page.</p>
<h2>Hub motor instead of mid-drive</h2>
<p>For the ST5 Stromer uses a rear hub motor. It puts no strain on gearbox and belt and pushes evenly at high speed; on steep climbs with a load, a mid-drive has the edge. At ${H.num(m.wh[0])} Wh the battery is large, because riding fast takes a lot of energy.</p>
<h2>What the website does not state</h2>
<p>Stromer gives neither the weight nor the permissible total weight on the model page. Both matter for payload, especially if you commute with a backpack or panniers. Ask the dealer in writing before you buy or sign a lease.</p>`; },
  },
});
