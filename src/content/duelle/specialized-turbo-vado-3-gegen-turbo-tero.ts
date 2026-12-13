import { defineDe } from '../../lib/guide-types';
import { paar } from './_h';
const A = 'specialized-turbo-vado-3', B = 'specialized-turbo-tero';
export default defineDe({
  id: 'specialized-turbo-vado-3-gegen-turbo-tero', kind: 'duell', modelle: [A, B], sources: ['stvg_1', 'erlass_fahrrad_2020'], related: ['trekking-e-bike', 'specialized-turbo-vado-3', 'specialized-turbo-vado-3-gegen-canyon-pathlite-on', 'e-bike-herren'],
  de: {
    nav: 'Specialized Vado 3 gegen Turbo Tero', card: 'Straße oder Schotter: zwei Alltagsräder derselben Marke.',
    title: 'Specialized Turbo Vado 3 oder Tero 4.0: Straße, Schotter',
    description: 'Specialized Turbo Vado 3 oder Turbo Tero 4.0 EQ: Pendelrad gegen Allrounder mit Federgabel. Preis, Motor, Akku, Gewicht und wofür Sie den Aufpreis bezahlen.',
    h1: 'Specialized Turbo Vado 3 oder Turbo Tero?', h2: 'Vado oder Tero: wofür Specialized zwei Alltagsräder baut',
    intro: 'Vado heißt bei Specialized das schnelle Rad für den Asphalt, Tero das robuste für alles danach. Dieses Duell stellt das neue Vado 3 (Version 4.0) dem Tero 4.0 EQ gegenüber.',
    resume: (H) => { const { a, b, dp } = paar(H, A, B); return `Im Laden stehen beide oft nebeneinander, und beide haben Licht, Schutzbleche und Gepäckträger. Das Turbo Vado 3 in der Version 4.0 kostet ${a.p}, das Turbo Tero 4.0 EQ ${b.p}, der Abstand beträgt ${dp}. Dafür bekommen Sie beim Vado den neueren Motor mit ${a.nm} und einen Akku mit ${a.wh}; das Tero kommt auf ${b.nm} und ${b.wh}. Leichter ist trotzdem das Tero mit ${b.kg} gegen ${a.kg}. Es trägt grobe Reifen und eine Federgabel mit viel Weg, das Vado rollt auf schmaleren Reifen und fährt auf der Straße ruhiger und schneller an die Unterstützungsgrenze. Für das Vado nennt Specialized bis zu ${a.km}, für das Tero gibt die Seite keine Strecke an. Wer zwanzig Kilometer am Stück auf Radwegen pendelt, merkt den größeren Akku des Vado jeden Tag. Wer Abkürzungen durch den Wald nimmt, Bordsteine nicht scheut und weniger ausgeben will, fährt mit dem Tero besser. Ein zulässiges Gesamtgewicht nennt der Hersteller auf beiden Seiten nicht.`; },
    fuer: (H) => { const { b } = paar(H, A, B); return [`wenn Ihr Arbeitsweg lang ist und über Asphalt führt: Es hat den größeren Akku und auf Wunsch Nabe und Riemen.`, `wenn Sie durch den Wald abkürzen oder Bordsteine mitnehmen: Die Federgabel hat viel Weg, und mit ${b.kg} ist es das leichtere der beiden.`]; },
    faqs: (H) => { return [
      { q: 'Was bedeuten Version 4.0, Version 5.0 und Version 6.0 bei Specialized?', a: `Die Zahl steht für die Ausstattung. Mit ihr steigen meist Schaltung, Bremsen, Federgabel und Display, manchmal auch Motor und Akku. Das Grundrad bleibt dasselbe. Für den Alltag ist die mittlere Stufe oft genug. Der Zusatz EQ heißt, dass Schutzbleche, Licht und Träger ab Werk montiert sind; ohne ihn rüsten Sie nach, und das kostet Zeit und Geld.` },
      { q: 'Kann das Vado auch Schotterwege?', a: `Feste Schotterwege und Parkwege ja, dafür reichen Reifen und Federung. Auf losem Untergrund, Wurzeln oder nach Regen wird es unruhig, weil die Reifen schmaler und glatter sind. Sie können breitere Reifen mit mehr Profil montieren, soweit Schutzbleche und Rahmen Platz lassen. Wer das regelmäßig braucht, kauft besser gleich das Tero, das dafür gebaut wurde.` },
      { q: 'Merkt man den stärkeren Motor des Vado in der Stadt?', a: `Beim Anfahren mit Gepäck und an Rampen schon, sonst wenig. Beide Räder hören bei derselben Geschwindigkeit auf zu schieben, schneller werden Sie also nicht. Der Vorteil liegt in der Ruhe: Ein Motor mit Reserven arbeitet leiser und wird am langen Berg nicht heiß. In einer flachen Stadt fährt sich das Tero im Alltag ebenso entspannt.` },
      { q: 'Wie laden Sie die fest wirkenden Akkus bei Specialized?', a: `Die Akkus sitzen im Unterrohr und lassen sich mit Schlüssel entnehmen oder direkt am Rad laden. Am Rad ist es bequemer, weil der große Akku schwer in der Hand liegt. Prüfen Sie bei der Probefahrt, ob Sie den Verschluss mit kalten Fingern bedienen können. Ein zweites Ladegerät im Büro ist bei langen Pendelwegen oft nützlicher als der größte Akku.` },
    ]; },
    body: (H) => { const { dp } = paar(H, A, B); return `<h2>Wofür die ${dp} stehen</h2>
<p>Sie kaufen beim Vado 3 vor allem Akku und Motor der neuen Generation, dazu die digitale Sperre für Motor und Akku. Beim Tero stammt die Technik aus der Vorgängergeneration, die sich bewährt hat. Solange beide im Programm sind, ist das Tero das bessere Angebot pro Euro und das Vado das bessere Rad für lange Strecken.</p>
<h2>Kinder, Anhänger, Taschen</h2>
<p>Für einen Kindersitz brauchen Sie einen freigegebenen Gepäckträger, fragen Sie danach beim Händler, denn der Hersteller nennt online kein Gesamtgewicht. Ein Anhänger läuft hinter beiden gut, das Tero hat auf unebenen Wegen mehr Halt. Taschen mit viel Volumen gehören tief an die Seiten. Beladen Sie das Rad vor dem Kauf einmal so, wie Sie es täglich fahren, und fahren Sie eine Runde.</p>
<h2>Drei Zeilen zum Mitnehmen</h2>
<p>Asphalt und lange Wege: Vado. Wald, Schotter und kleineres Budget: Tero. Unsicher? Dann fahren Sie beide am selben Tag, erst das günstigere. Wenn Ihnen danach nichts fehlt, sparen Sie sich den Aufpreis und stecken ihn in eine Versicherung und gute Regenkleidung.</p>`; },
  },
});
