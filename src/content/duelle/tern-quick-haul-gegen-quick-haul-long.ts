import { defineDe } from '../../lib/guide-types';
import { paar } from './_h';
const A = 'tern-quick-haul', B = 'tern-quick-haul-long';
export default defineDe({
  id: 'tern-quick-haul-gegen-quick-haul-long', kind: 'duell', modelle: [A, B], sources: ['bosch_drive_units', 'bafa_seite'], related: ['lastenrad', 'tern-gsd-gegen-tern-quick-haul-long', 'ca-go-cs150-gegen-tern-quick-haul-long', 'lastenrad-foerderung'],
  de: {
    nav: 'Tern Quick Haul gegen Quick Haul Long', card: 'Ein Kind oder zwei: kurzes und langes Lastenrad von Tern.',
    title: 'Tern Quick Haul oder Quick Haul Long: ein Kind, zwei?',
    description: 'Tern Quick Haul oder Quick Haul Long: Preis, Motor, Akku, Gewicht und Tragkraft der beiden kompakten Lastenräder nach Datenblatt, mit klarer Empfehlung dazu.',
    h1: 'Tern Quick Haul oder Quick Haul Long?', h2: 'Kurz oder lang: zwei Größen desselben Lastenrads',
    intro: 'Das Quick Haul ist das günstigste Tern in unserem Katalog, das Quick Haul Long streckt die Idee auf zwei Kinder. Hier sehen Sie, was die zusätzliche Länge kostet und was sie bringt.',
    resume: (H) => { const { a, b, dp, dkg } = paar(H, A, B); return `Die Namen unterscheiden sich um ein Wort, die Räder um einen halben Alltag. Das Quick Haul kostet ${a.p} und trägt auf dem Gepäckträger fünfzig Kilogramm, also ein Kind oder einen Wocheneinkauf. Das Quick Haul Long kostet ${b.p}, ${dp} mehr, und nimmt hinten bis zu neunzig Kilogramm auf, genug für zwei Kinder. Passend dazu steckt im langen Rad die Bosch Cargo Line mit ${b.nm} und ein Akku mit ${b.wh}; das kurze fährt mit der Performance Line, ${a.nm} und ${a.wh}. Beim Gewicht liegen ${dkg} dazwischen: ${a.kg} gegen ${b.kg}. Insgesamt darf das Quick Haul ${a.zgg} wiegen, das Long ${b.zgg}. Interessant für kleine Betriebe: Nur das Long liegt über der Schwelle von ${H.num(H.P.foerderung.bafa_zgg_min)} Kilogramm, die der Bund für seinen Zuschuss verlangt. Bei der Reichweite nennt Tern für beide rund hundert Kilometer unter guten Bedingungen. Wer genau ein Kind hat und dabei bleibt, braucht das lange Rad nicht.`; },
    faqs: (H) => { return [
      { q: 'Wann wird das Tern Quick Haul zu klein?', a: `Sobald ein zweites Kind regelmäßig mitfährt oder das erste schwerer wird als die Freigabe des Trägers abzüglich Sitz. Rechnen Sie beides zusammen: Ein Kindersitz wiegt einige Kilogramm, dazu kommt der Schulranzen. Auch große Einkäufe und ein Kind zugleich passen schlecht. Wer ein zweites Kind plant, kauft besser gleich das lange Modell, der Verkauf und Neukauf kostet mehr als der Aufpreis.` },
      { q: 'Passt das Quick Haul Long noch in den Fahrradkeller?', a: `Es ist länger als ein normales Rad, aber deutlich kürzer als ein Boxrad. Tern baut viele Modelle so, dass sie auf dem Gepäckträger stehend geparkt werden können; lassen Sie sich zeigen, ob das bei Ihrer Version mit Zubehör geht. Messen Sie die engste Stelle Ihres Kellers, meist ist es die Kurve vor der Tür und nicht die Tür selbst.` },
      { q: 'Welche Version des Quick Haul: P9, P8i oder P5i?', a: `Die P9 hat eine Kettenschaltung mit neun Gängen und ist leicht zu reparieren. Die i-Versionen schalten in der Nabe, auch im Stand, was mit Kind an der Ampel sehr angenehm ist. In flachen Städten ist die Nabe die entspanntere Wahl, am Berg hilft der leichtere erste Gang der Kettenschaltung. Fragen Sie, welche Version der Händler mit Kindersitz vorführen kann.` },
      { q: 'Lohnt sich statt des Quick Haul Long ein gebrauchtes GSD?', a: `Das kann gut sein, wenn der Akku geprüft und das Rad ohne Unfall ist. Ein GSD hat mehr erlaubtes Gesamtgewicht und je nach Version eine bessere Schaltung. Schauen Sie bei gebrauchten Lastenrädern besonders auf Bremsen, Speichen und Ständer, denn dort hinterlässt die Last zuerst Spuren. Ein neues Quick Haul Long kommt dafür mit voller Garantie und frischem Akku.` },
    ]; },
    body: (H) => { const { a } = paar(H, A, B); return `<h2>Der Praxistest: Kita, Markt, Bahnhof</h2>
<p>Mit einem Kind hinten und einer Tasche vorn fährt sich das kurze Quick Haul fast wie ein Kompaktrad. Sie finden überall einen Bügel zum Anschließen und heben es zur Not eine Stufe hoch. Das lange Modell verlangt an der Kita mehr Platz, trägt aber beide Kinder und den Einkauf in einer Fahrt. Wer die Runde heute zweimal fährt, gewinnt damit jeden Tag eine halbe Stunde.</p>
<h2>Zubehör ist die halbe Miete</h2>
<p>Haltebügel, Sitzkissen, Fußstützen und Regenschutz kauft man bei Tern dazu. Beim Long brauchen Sie davon mehr, und das summiert sich. Lassen Sie sich ein Angebot mit allem geben, was für die erste Fahrt mit Kindern nötig ist. Ein stabiler Ständer mit zwei Beinen gehört unbedingt dazu, sonst kippt das Rad beim Einsteigen.</p>
<h2>Wenn der Betrieb zahlt</h2>
<p>Für Lieferungen im Viertel ist das Long das passendere Werkzeug. Unternehmen können dafür einen Antrag beim Bund stellen, allerdings nur noch bis zum ${H.date(H.P.foerderung.bafa_gueltig_bis)} und immer vor dem Kauf. Ob das Modell anerkannt wird, entscheidet das BAFA nach seiner Liste. Alle Bedingungen stehen auf der Seite zur ${H.a('lastenrad-foerderung', 'Lastenrad-Förderung')}.</p>`; },
  },
});
