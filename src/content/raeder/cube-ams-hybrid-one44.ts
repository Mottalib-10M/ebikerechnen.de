import { defineDe } from '../../lib/guide-types';
import { dienstradAbsatz } from '../_fiche-rate';
import { paar } from '../duelle/_h';
const A = 'cube-ams-hybrid-one44';
export default defineDe({
  id: A, kind: 'modell', modelle: [A], sources: ['bosch_drive_units', 'marke_cube', 'erlass_fahrrad_2020'], related: ['cube-e-bike', 'e-mtb', 'cube-ams-hybrid-one44-gegen-stevens-e-maverick', 'dienstrad-rechner'],
  de: {
    nav: 'Cube AMS Hybrid ONE44', card: 'Leichtes E-Mountainbike mit Bosch SX: Versionen, Gewicht, Preis.',
    title: 'Cube AMS Hybrid ONE44: Gewicht, Preise, Versionen 2026',
    description: 'Cube AMS Hybrid ONE44 im Datenblatt: Preise der Versionen C:62 und C:68X, Bosch-Motor SX, Akku, Gewicht und Fahrergewicht, mit Foto und Dienstrad-Preis.',
    h1: 'Cube AMS Hybrid ONE44: Daten, Versionen und Preis', h2: 'Das AMS Hybrid ONE44: leicht genug, um selbst zu treten',
    intro: 'Das Cube AMS Hybrid ONE44 ist ein leichtes E-Mountainbike: Carbonrahmen, kleiner Bosch-Motor, vollgefedert. Es schiebt sanft an und fährt sich fast wie ein Rad ohne Motor. Alle Angaben stehen unter dem Foto.',
    resume: (H) => { const { a } = paar(H, A, A); return `Das Cube AMS Hybrid ONE44 richtet sich an Mountainbiker, die Hilfe wollen, aber kein schweres E-Bike. Der Bosch Performance Line SX liefert ${a.nm}, der fest verbaute Akku fasst ${a.wh}. Zusammen mit dem Carbonrahmen kommt die Einstiegsversion auf ${a.kg}, das sind sechs bis sieben Kilogramm weniger als bei einem großen E-Mountainbike. Die Preise reichen von ${a.p} bis ${a.pb}: Die Versionen mit C:62 haben den einfacheren, die mit C:68X den leichteren und teureren Carbonrahmen. Cube nennt ein Fahrergewicht samt Ausrüstung von höchstens hundertzehn Kilogramm. Für Feierabendrunden, Touren mit eigener Kraft und verwinkelte Trails ist das ONE44 stark. Wer sich auf lange Anstiege ziehen lassen will oder schwer ist, wird den großen Motor vermissen. Für Gepäck und Alltag ist das Rad nicht gebaut: Es hat weder Licht noch Träger.`; },
    faqs: (H) => { const { a } = paar(H, A, A); return [
      { q: 'Was bedeuten C:62 und C:68X beim Cube ONE44?', a: `So nennt Cube seine Carbonmischungen. C:68X ist steifer und leichter und steckt in den teuren Versionen, C:62 in den günstigen. Auf dem Trail unterscheiden sich die Räder dadurch weniger als durch Fahrwerk, Reifen und Bremsen. Wer ab ${a.p} einsteigt, steckt gespartes Geld besser in gute Reifen und eine Fahrwerkseinstellung als in ein paar hundert Gramm weniger Rahmen.` },
      { q: 'Kann man die Reichweite des AMS Hybrid ONE44 verlängern?', a: `Bosch bietet für dieses System einen kleinen Zusatzakku an, der im Flaschenhalter sitzt. Er verlängert die Tour, kostet aber mehrere hundert Euro und wiegt gut anderthalb Kilogramm. Ob Ihre Rahmengröße Platz dafür hat, sagt der Händler. Günstiger ist eine kleinere Unterstützungsstufe: Mit ${a.wh} kommen geübte Fahrer erstaunlich weit, weil das Rad auch ohne viel Hilfe gut rollt.` },
      { q: 'Wie viel Federweg hat das Cube AMS Hybrid ONE44?', a: 'Das Rad gehört zur Klasse der Trail- und All-Mountain-Räder: genug Federweg für Wurzeln, Stufen und kleine Sprünge, weniger als ein Enduro für den Bikepark. Die genauen Millimeter hängen von der Version ab und stehen in der Geometrietabelle von Cube. Entscheidend ist die richtige Einstellung auf Ihr Gewicht. Lassen Sie sich den Luftdruck in Gabel und Dämpfer beim Kauf einstellen und notieren.' },
      { q: 'Darf man ein leichtes E-Mountainbike auf jedem Waldweg fahren?', a: 'Ein Pedelec gilt als Fahrrad und darf dort fahren, wo Fahrräder erlaubt sind. Im Wald regeln das die Länder, und die Vorschriften unterscheiden sich: In Baden-Württemberg gilt eine Mindestbreite für Wege, anderswo zählt, ob der Weg geeignet ist. Schilder und Sperrungen gehen immer vor. Fahren Sie rücksichtsvoll, bremsen Sie vor Wanderern und meiden Sie aufgeweichte Pfade nach Regen.' },
    ]; },
    body: (H) => `${dienstradAbsatz(H, A)}
<h2>So fährt sich der kleine Bosch-Motor</h2>
<p>Der SX belohnt schnelles Treten. Kurbeln Sie mit hoher Frequenz, kommt viel Leistung an; treten Sie langsam und schwer, wirkt er müde. Wer vom großen Motor umsteigt, braucht ein paar Touren, um den Rhythmus zu finden. Dafür spüren Sie beim Abschalten an der Tempogrenze kaum Widerstand und rollen in der Ebene mit eigener Kraft weiter. Das Geräusch ist höher als beim großen Bosch und fällt vor allem am Berg auf.</p>
<h2>Welche Version sich lohnt</h2>
<p>Die Einstiegsversion Pro hat bereits Motor, Akku und Carbonrahmen. Mit Race, SLX und TM werden Fahrwerk, Schaltung und Laufräder besser. Für die meisten ist die Mitte der Reihe der beste Kauf, weil dort Gabel und Dämpfer stehen, die sich fein einstellen lassen. Achten Sie auf den Reifen: Manche Versionen rollen schnell, andere greifen besser, und ein Wechsel kostet wenig im Vergleich zum Rad.</p>
<h2>Abgrenzung zum AMS Hybrid mit großem Motor</h2>
<p>Cube verkauft unter dem Namen AMS Hybrid auch Räder mit dem stärkeren Motor und größerem Akku. Sie wiegen mehr, klettern schneller und kosten in ähnlicher Ausstattung nicht viel anders. Fragen Sie sich, mit wem Sie fahren: In einer Gruppe mit starken Motoren wird das ONE44 zum Trainingsgerät, unter Leuten ohne Motor sind Sie damit genau richtig unterwegs.</p>`,
  },
});
