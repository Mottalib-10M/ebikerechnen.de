import { defineDe } from '../../lib/guide-types';
import { dienstradAbsatz } from '../_fiche-rate';
import { paar } from '../duelle/_h';
const A = 'ca-go-cs150';
export default defineDe({
  id: A, kind: 'modell', modelle: [A], sources: ['bosch_drive_units', 'bafa_richtlinie', 'erlass_fahrrad_2020'], related: ['lastenrad', 'ca-go-cs150-gegen-tern-quick-haul-long', 'lastenrad-foerderung', 'dienstrad-rechner'],
  de: {
    nav: 'Ca Go CS150', card: 'Kompaktes Lastenrad mit drei Ladeflächen: Preis, Akku, Zuladung.',
    title: 'Ca Go CS150: Preis, Zuladung und Daten des Lastenrads',
    description: 'Ca Go CS150 im Datenblatt: Preis der Edition 5, Bosch Cargo Line, Akku, Gewicht und drei Ladeflächen, mit Foto, Stärken und Schwächen und Dienstrad-Preis.',
    h1: 'Ca Go CS150: das kompakte Lastenrad im Datenblatt', h2: 'Das CS150: Getränkekiste im Rahmen, normale Radlänge',
    intro: 'Das Ca Go CS150 sieht aus wie ein kräftiges Stadtrad und trägt doch eine Getränkekiste mitten im Rahmen. Es kommt aus Koblenz und fährt mit dem Bosch-Motor für Lastenräder. Alle Zahlen auf einen Blick.',
    resume: (H) => { const { a } = paar(H, A, A); return `Das Ca Go CS150 löst ein altes Problem: Große Lastenräder brauchen viel Platz, normale Fahrräder tragen zu wenig. Beim CS150 sitzt das Hauptfach in der Rahmenmitte, dazu kommen ein Träger vorn und einer hinten. Ca Go nennt achtzehn, fünfunddreißig und siebenundzwanzig Kilogramm für die drei Flächen. Das Rad darf insgesamt ${a.zgg} wiegen. Angetrieben wird es von der Bosch Cargo Line mit einem Akku von ${a.wh}, geschaltet über eine stufenlose Enviolo-Nabe. In der Edition 5 steht es mit ${a.p} in der Liste; der Hersteller zog am Lesetag einen Bonus ab, den wir nicht einrechnen. Die leichteste Ausführung der CS-Reihe wiegt ${a.kg}, das CS150 mit hinterem Träger etwas mehr. Ein Rahmen passt für Menschen von ${H.num(a.m.groessen[0].von)} Zentimetern bis zwei Metern. Für Einkauf, Pendeln und ein Kind ist das Rad ideal, für zwei Kinder gibt es Besseres.`; },
    faqs: (H) => { const { a } = paar(H, A, A); return [
      { q: 'Worin unterscheiden sich CS70, CS90, CS150 und CS200?', a: 'Die Zahl steht für die Ausstattung, nicht für die Ladung. Das CS70 hat den kleinen Bosch-Motor und eine Kettenschaltung, das CS90 Allroad breite Reifen und eine gefederte Sattelstütze, das CS150 die Cargo Line mit stufenloser Nabe, das CS200 zusätzlich einen Riemen. Rahmen und Ladeflächen sind bei allen gleich. Für die Stadt ist das CS150 der Mittelweg, den die meisten nehmen dürften.' },
      { q: 'Wie steigt man auf ein Rad mit Kiste im Rahmen?', a: 'Sie schwingen das Bein wie bei einem Herrenrad nach hinten oder heben es über das Oberrohr. Ein tiefer Einstieg ist das nicht, und mit Kindersitz hinten braucht es etwas Übung. Wer in der Hüfte eingeschränkt ist, sollte das vor dem Kauf ausprobieren. Beim Fahren stört die Kiste nicht, weil Ca Go den Platz zwischen den Kurbeln breit genug gelassen hat.' },
      { q: 'Gibt es für das Ca Go CS150 eine Förderung?', a: `Der Bund fördert E-Lastenräder nur für Unternehmen, Freiberufler und öffentliche Einrichtungen, und nur mit einer Mindestnutzlast, die Sie mit dem Datenblatt prüfen müssen. Das Programm läuft am ${H.date(H.P.foerderung.bafa_gueltig_bis)} aus. Für Privatleute bleiben einzelne Städte und Länder sowie das Dienstrad über den Arbeitgeber. Unsere Seite zur Förderung zeigt, welche Programme wir auf amtlichen Seiten bestätigt gefunden haben.` },
      { q: 'Passt das CS150 in einen normalen Fahrradkeller?', a: `In der Länge ja, es braucht kaum mehr Platz als ein Trekkingrad. Schwieriger ist das Gewicht: ${a.kg} und mehr schiebt man eine Rampe hinauf, trägt sie aber nicht über Stufen. Prüfen Sie auch die Breite von Lenker und vorderem Träger an der engsten Stelle. Im Aufzug steht das Rad meist gerade, wenn die Kabine für einen Kinderwagen reicht.` },
    ]; },
    body: (H) => `${dienstradAbsatz(H, A)}
<h2>Laden in der richtigen Reihenfolge</h2>
<p>Schwere Dinge gehören in die Mitte, Sperriges nach vorn, Taschen nach hinten. So bleibt der Lenker ruhig und das Hinterrad hat genug Druck. Stellen Sie das Rad vor dem Beladen auf den Ständer und sichern Sie Kisten mit einem Gurt, auch wenn sie von selbst stehen. Auf Kopfsteinpflaster klappern leere Flaschen so laut, dass Sie schnell eine Decke einpacken. Der vordere Träger lenkt mit, deshalb kommt dort nur Leichtes hin.</p>
<h2>Motor und Akku passend wählen</h2>
<p>Der Motor für Lastenräder zieht aus dem Stand kräftig an, was mit Getränken und Kind am Berg zählt. Der Akku der Grundausstattung genügt für mehrere Einkäufe, gegen Aufpreis gibt es einen größeren. Wer das Rad auch zum Pendeln nutzt und über zwanzig Kilometer am Tag fährt, sollte ihn nehmen. Für kurze Wege lohnt sich das Geld eher für den Korb in der Mitte, weil er das Fach erst richtig nutzbar macht.</p>
<h2>Für wen es nicht das richtige Rad ist</h2>
<p>Wer zwei oder drei kleine Kinder fährt, braucht eine Kiste oder einen langen Gepäckträger. Wer sportlich unterwegs ist, wird das Gewicht nicht mögen. Und wer nur ab und zu einen Kasten Wasser holt, kommt mit einem normalen E-Bike und einem Anhänger günstiger weg. Das CS150 lohnt sich für Menschen, die mehrmals in der Woche laden und dafür kein zweites Rad in den Keller stellen wollen.</p>`,
  },
});
