import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const M = (H: Helpers) => H.M.modell('stromer-st5')!;
export default defineDe({
  id: 'stromer-st5', kind: 'modell', modelle: ['stromer-st5'], sources: ['hersteller_stromer_st5', 'fev_6', 'fzv_4', 'erlass_fahrrad_2020', 'estg_6'], related: ['s-pedelec', 'e-bike-versicherung', 'pedelec', 'riese-und-mueller'],
  de: {
    nav: 'Stromer ST5', card: 'S-Pedelec bis 45 km/h: Preis, Motor, Akku, Pflichten und Dienstwagenregel.',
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
});
