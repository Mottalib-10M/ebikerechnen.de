import { defineDe } from '../../lib/guide-types';
import { dienstradAbsatz } from '../_fiche-rate';
import { paar } from '../duelle/_h';
const A = 'specialized-turbo-vado-3';
export default defineDe({
  id: A, kind: 'modell', modelle: [A], sources: ['erlass_fahrrad_2020', 'stvg_1'], related: ['trekking-e-bike', 'specialized-turbo-vado-3-gegen-canyon-pathlite-on', 'e-bike-damen', 'dienstrad-rechner'],
  de: {
    nav: 'Specialized Turbo Vado 3', card: 'Trekkingrad mit großem Akku: Versionen, Gewicht, Reichweite, Preis.',
    title: 'Specialized Turbo Vado 3: Preise, Akku, Gewicht 2026',
    description: 'Specialized Turbo Vado 3 im Datenblatt: Preise von 4.0 bis 6.0, Akku, Motor, Gewicht und Reichweite laut Hersteller, mit Foto und Dienstrad-Preis netto.',
    h1: 'Specialized Turbo Vado 3: Daten, Versionen und Preis', h2: 'Das Turbo Vado 3: Pendlerrad mit sehr großem Akku',
    intro: 'Das Turbo Vado 3 ist das Alltagsrad von Specialized: kräftiger Motor, fest eingebautes Licht, Gepäckträger und ein Akku, der für mehrere Arbeitswege reicht. Alle Zahlen stammen von der deutschen Website.',
    resume: (H) => { const { a } = paar(H, A, A); return `Mit der dritten Generation hat Specialized das Vado auf den Motor des Mountainbikes Levo umgestellt. Das Ergebnis ist ein Trekkingrad mit ${a.nm} und einem Akku von ${a.wh}, mehr als die meisten Räder dieser Klasse mitbringen. Der Hersteller nennt bis zu ${a.km} Reichweite. Das Turbo Vado 3 in der Version 4.0 kostet ${a.p}, die Versionen 5.0 und 6.0 liegen darüber, bis ${a.pb}. Der Zusatz IGH steht für eine Nabenschaltung mit Riemen. Das Gewicht beträgt ${a.kg}, das ist für den großen Akku normal, aber nichts für tägliche Treppen. Ein zulässiges Gesamtgewicht haben wir auf der Produktseite nicht gefunden; schwere Fahrer sollten danach fragen. Ab Werk sind Licht, Schutzbleche, Gepäckträger und eine digitale Sperre dabei. Wer weit pendelt und selten laden will, ist hier richtig. Wer das Rad oft trägt, schaut besser nach einem leichten Modell mit kleinem Motor.`; },
    faqs: (H) => { const { a } = paar(H, A, A); return [
      { q: 'Was ist neu am Turbo Vado 3 gegenüber dem Vado 2?', a: 'Vor allem der Antrieb: Der Motor zieht stärker, der Akku ist größer, und das Display sitzt anders. Der Vorgänger wird noch verkauft, oft mit Rabatt, und reicht für viele Arbeitswege aus. Auf älteren Fotos erkennen Sie ihn am anderen Motorgehäuse. Lassen Sie sich beim Händler genau sagen, welche Generation im Angebot steht, denn beide heißen im Alltag einfach Vado.' },
      { q: 'Sollte man beim Vado 3 die Version mit IGH nehmen?', a: 'IGH bedeutet Nabenschaltung, dazu kommt ein Riemen statt einer Kette. Das ist die richtige Wahl für Pendler, die bei Regen fahren und nicht putzen wollen. Die Kettenschaltung ist leichter, günstiger und bietet am Berg einen größeren Bereich. Probieren Sie beide an einer Steigung: Manche Naben mögen es nicht, unter voller Last geschaltet zu werden, und das merkt man sofort.' },
      { q: 'Wie oft muss man das Turbo Vado 3 laden?', a: `Bei zwanzig Kilometern am Tag und mittlerer Unterstützung etwa einmal in der Woche, im Winter öfter. Rechnen lässt sich das leicht: Teilen Sie ${a.wh} durch Ihren Verbrauch je Kilometer, den das Display nach einigen Fahrten zeigt. Der Wert von ${a.km} gilt unter guten Bedingungen. Ein voller Akku kostet an der Haushaltssteckdose nur wenige Cent, die Wahl der Unterstützung ändert daran fast nichts.` },
      { q: 'Passt ein Kindersitz auf das Specialized Turbo Vado 3?', a: 'Auf den Gepäckträger passen Sitze mit passender Aufnahme, solange dessen Traglast und das Gewicht des Kindes eingehalten werden. Mit Kindersitz ist der Rahmen mit tiefem Einstieg viel bequemer, weil Sie das Bein nicht über den Sitz schwingen müssen. Fragen Sie den Händler nach freigegebenen Modellen und fahren Sie einmal mit Kind Probe, denn der Schwerpunkt liegt hoch und das Rad ist schwer.' },
    ]; },
    body: (H) => `${dienstradAbsatz(H, A)}
<h2>Die Versionen kurz erklärt</h2>
<p>Das 4.0 ist der Einstieg und hat bereits den großen Akku und den starken Motor. Bei der Version 5.0 kommen bessere Bremsen, eine hochwertigere Schaltung und mehr Bedienkomfort dazu, bei der Version 6.0 kabelloses Laden fürs Handy und die edelsten Teile. Daneben führt Specialized geländegängige Ableger mit X und EVO im Namen. Für den Arbeitsweg bringt die Version 4.0 fast alles mit; den Aufpreis spüren Sie eher beim Anfassen als beim Ankommen.</p>
<h2>Was im Alltag auffällt</h2>
<p>Der Motor schiebt kräftig an, bleibt aber leise. An der Ampel sind Sie vorn weg, danach hört die Hilfe bei der gesetzlichen Grenze auf. Das Rad liegt durch sein Gewicht satt auf der Straße und rollt ruhig, beim Rangieren im Keller merken Sie jedes Kilo. Der Akku lässt sich entnehmen; testen Sie, ob Sie ihn mit einer Hand herausbekommen, wenn Sie ihn in der Wohnung laden müssen.</p>
<h2>Diebstahl und Versicherung</h2>
<p>Motor und Akku lassen sich per App sperren, und das Rad kann über das Netzwerk eines großen Handyherstellers gesucht werden. Das schreckt Gelegenheitsdiebe ab, ersetzt aber kein Schloss. Ein Rad dieser Klasse gehört in die Versicherung; prüfen Sie, ob Ihre Hausratpolice Fahrräder auch nachts draußen und bis zum Neuwert abdeckt, oder nehmen Sie eine eigene Police.</p>`,
  },
});
