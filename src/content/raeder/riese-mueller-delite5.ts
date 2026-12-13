import { defineDe } from '../../lib/guide-types';
import { dienstradAbsatz } from '../_fiche-rate';
import { paar } from '../duelle/_h';
const A = 'riese-mueller-delite5';
export default defineDe({
  id: A, kind: 'modell', modelle: [A], sources: ['bosch_drive_units', 'erlass_fahrrad_2020'], related: ['riese-und-mueller', 'riese-mueller-delite5-gegen-specialized-turbo-tero-x', 'trekking-e-bike', 'dienstrad-rechner'],
  de: {
    nav: 'Riese & Müller Delite5', card: 'Vollgefedertes Tourenrad im Baukasten: Preise, Versionen, Gewicht.',
    title: 'Riese & Müller Delite5: Preise, Gewicht und Versionen 2026',
    description: 'Riese & Müller Delite5 im Datenblatt: Preise aller Versionen, Akku, Gewicht, Zuladung und Schaltungen, mit Foto, Stärken und Schwächen und Dienstrad-Preis.',
    h1: 'Riese & Müller Delite5: Daten, Versionen und Preis', h2: 'Das Delite5: vollgefedert, schwer zu schlagen, teuer',
    intro: 'Das Riese & Müller Delite5 federt vorn und hinten, trägt Gepäck wie ein Reiserad und lässt sich mit vier Arten von Schaltung bestellen. Hier stehen die Angaben des Herstellers und was das Rad als Dienstrad kostet.',
    resume: (H) => { const { a } = paar(H, A, A); return `Das Riese & Müller Delite5 ist ein vollgefedertes E-Bike für lange Strecken, schlechte Wege und viel Gepäck. Riese & Müller verkauft es im Baukasten: Die Preise beginnen bei ${a.p} für die Version mit Kettenschaltung und enden bei ${a.pb} mit der Rohloff-Nabe; dazwischen liegen die stufenlose Enviolo-Nabe und der Pinion-Motor mit eingebautem Getriebe. Jede Version bringt einen Akku von ${a.wh} mit, ein kleiner Zusatzakku kostet Aufpreis. Das leichteste Delite5 wiegt ${a.kg}, das zulässige Gesamtgewicht beträgt ${a.zgg}. Für Fahrer, Kleidung und Gepäck bleiben also ${a.frei}, und der Hersteller begrenzt das Fahrergewicht zusätzlich auf hundertzwanzig Kilogramm. Auf den Gepäckträger dürfen siebenundzwanzig Kilogramm. Wer eine Abkürzung über den Feldweg nimmt und danach trocken ins Büro will, findet kaum etwas Bequemeres. Wer nur in der Stadt fährt, bezahlt Federung, die er selten braucht.`; },
    faqs: (H) => { const { a } = paar(H, A, A); return [
      { q: 'Wie unterscheiden sich Delite5 und Superdelite5?', a: 'Das Superdelite5 ist das größere Geschwister mit zwei eingebauten Akkus und beginnt deutlich über dem Delite5. Fahrwerk und Grundidee sind verwandt. Für die meisten reicht das Delite5, zumal sich die Reichweite mit einem Zusatzakku verlängern lässt. Das Superdelite5 richtet sich an Menschen, die mehrtägige Touren ohne Steckdose planen oder sehr schwer beladen weite Strecken pendeln und dafür Gewicht und Preis akzeptieren.' },
      { q: 'Ist das Delite5 für schwere Fahrer freigegeben?', a: `Riese & Müller nennt ein zulässiges Gesamtgewicht von ${a.zgg} und ein Fahrergewicht von höchstens hundertzwanzig Kilogramm. Nach Abzug des Rads mit ${a.kg} bleiben ${a.frei} für alles zusammen. Mit hundert Kilogramm Körpergewicht und zwei vollen Packtaschen sind Sie nahe an der Grenze. Wer darüber liegt, sollte nach einem Rad mit höherer Freigabe fragen, statt die Grenze zu überziehen.` },
      { q: 'Wie lange wartet man auf ein konfiguriertes Delite5?', a: 'Das hängt von der gewählten Ausstattung und der Jahreszeit ab, eine feste Zahl nennt der Hersteller auf der Modellseite nicht. Im Frühjahr dauert es erfahrungsgemäß länger als im Herbst. Viele Händler haben fertige Räder in gängigen Größen stehen; wer bei Farbe und Schaltung flexibel ist, fährt eher los. Lassen Sie sich den Liefertermin schriftlich geben, besonders wenn ein Leasingvertrag daran hängt.' },
      { q: 'Lohnt sich ABS am Riese & Müller Delite5?', a: 'ABS verhindert, dass das Vorderrad beim starken Bremsen blockiert und das Hinterrad abhebt. Auf nasser Straße, Laub und Schotter kann das einen Sturz vermeiden. Das Delite5 ist schwer und schnell, deshalb ist der Aufpreis hier besser angelegt als an einem leichten Stadtrad. Wer viel Erfahrung hat und vorsichtig fährt, kommt ohne aus. Für Pendler, die bei jedem Wetter fahren, ist es ein echter Gewinn.' },
    ]; },
    body: (H) => `${dienstradAbsatz(H, A)}
<h2>Welche Version wofür?</h2>
<p>Die Kettenschaltung ist leicht, günstig und am Berg fein abgestuft, will aber gepflegt werden. Enviolo schaltet stufenlos und passt zu Leuten, die nicht über Gänge nachdenken wollen. Pinion sitzt im Motor, schaltet elektronisch und hält das Hinterrad leicht, was der Federung hilft. Rohloff ist die Nabe für Weltreisende: teuer, aber jahrzehntelang erprobt. Für tägliches Pendeln ab zehn Kilometern je Richtung ist eine Version mit Riemen meist die vernünftigste.</p>
<h2>Vor dem Kauf prüfen</h2>
<p>Stellen Sie die Federung auf Ihr Gewicht ein, sonst fährt sich das beste Fahrwerk schlecht; der Händler macht das in wenigen Minuten. Testen Sie das Rad mit gefüllten Taschen. Fragen Sie nach den Kosten der Inspektion, denn Dämpfer und Gabel brauchen regelmäßig Service. Und messen Sie Ihren Abstellplatz: Breiter Lenker und langer Radstand passen nicht in jeden Fahrradkeller. Einen Träger für das Auto brauchen Sie mit hoher Traglast je Rad.</p>
<h2>Gebraucht oder Vorgänger</h2>
<p>Vom Delite4 verkauft der Hersteller Restbestände zu einem niedrigeren Preis. Wer keinen Wert auf den neuesten Motor legt, spart dort viel Geld und bekommt fast dasselbe Fahrgefühl. Achten Sie bei gebrauchten Rädern auf den Zustand des Akkus und lassen Sie sich die Rechnung zeigen, denn Räder dieser Preisklasse werden oft gestohlen.</p>`,
  },
});
