import { defineGuide } from '../lib/guide-types';
import { familien, modelle, spanneFam } from './_tabellen';
export default defineGuide({
  id: 'trekking-e-bike', group: 'typen', order: 20, mini: 'finder', outil: { kat: 1 }, locked: ['kat'],
  sources: ['marke_kalkhoff', 'marke_cube', 'marke_gazelle', 'hersteller_kalkhoff_entice_3', 'hersteller_diamant_suvea'],
  related: ['kalkhoff-e-bike', 'cube-e-bike', 'e-bike-herren', 'e-bike-akku'],
  de: {
    slug: 'trekking-e-bike', nav: 'Trekking-E-Bike', card: 'Für Pendeln und Touren: Reihen, Preise und Modelle mit Datenblatt.',
    title: 'Trekking-E-Bike 2026: Reihen, Preise, Modelle im Vergleich',
    description: 'Trekking-E-Bike 2026: Trekking- und Tourenreihen von Kalkhoff, Cube, Gazelle, Haibike und Riese & Müller mit Preis, Motor und Akku, dazu Modelle mit Foto.',
    h1: 'Trekking-E-Bike: das Rad für Arbeitsweg und Tour',
    h2: 'Trekking-E-Bikes der großen Marken: Preise und Ausstattung',
    intro: 'Ein Trekking-E-Bike ist das Allzweckrad: Licht, Gepäckträger, Schutzbleche, eine bequeme Sitzposition. Geben Sie Budget und Gewicht ein: Sie sehen die Trekkingräder mit Datenblatt, die passen.',
    resume: (H) => { const s = spanneFam(H, undefined, 'trekking'); return `Das Trekking-E-Bike ist in Deutschland der häufigste Radtyp für den Arbeitsweg und für Wochenendtouren. Es kommt verkehrssicher ausgestattet aus dem Laden, mit Licht, Schutzblechen, Seitenständer und Gepäckträger, und hat eine Sitzposition, die auch nach zwei Stunden noch angenehm ist. Die ${H.num(s.n)} Trekking- und Tourenreihen, die wir auf den Websites von Kalkhoff, Cube, Gazelle, Haibike und Riese & Müller gelesen haben, kosten von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Die Unterschiede liegen im Motor, im Akku, in der Schaltung und in der Federung: Eine Kettenschaltung ist leichter und hat mehr Gänge, eine Nabenschaltung mit Riemen braucht kaum Pflege. Für lange Touren zählen ein großer Akku und ein Gepäckträger, der viel trägt; für den täglichen Arbeitsweg ein gutes Licht und eine wartungsarme Schaltung. Fast alle Reihen gibt es mit tiefem Einstieg.`; },
    faqs: (H) => [
      { q: 'Kettenschaltung oder Nabenschaltung am Trekking-E-Bike?', a: 'Eine Kettenschaltung hat mehr Gänge, ist leichter und günstiger, braucht aber regelmäßige Pflege und verschleißt Kette und Ritzel schneller. Eine Nabenschaltung, oft mit Zahnriemen, ist fast wartungsfrei und schaltet auch im Stand, ist aber schwerer. Für Pendler mit wenig Zeit für Pflege ist sie oft die bessere Wahl.' },
      { q: 'Braucht ein Trekking-E-Bike eine Federgabel?', a: 'Auf Asphalt und gepflegten Radwegen nicht unbedingt; eine Federgabel macht das Rad schwerer und wartungsintensiver. Auf Schotter, Feldwegen und schlechtem Kopfsteinpflaster entlastet sie Hände und Arme. SUV-Räder gehen noch weiter, mit längerer Federung und breiteren Reifen. Fahren Sie beide Varianten auf Ihrer Strecke Probe.' },
      { q: 'Wie viel Gepäck darf auf den Gepäckträger?', a: 'Die Traglast steht auf dem Gepäckträger und im Datenblatt, oft zwischen zwanzig und dreißig Kilogramm. Unabhängig davon zählt das zulässige Gesamtgewicht des ganzen Rads. Prüfen Sie beides, bevor Sie Kindersitz oder schwere Packtaschen montieren. Überladen gefährdet Rahmen, Bremsen und den Versicherungsschutz.' },
      { q: 'Was unterscheidet ein Trekking- von einem SUV-E-Bike?', a: 'Ein SUV-E-Bike ist ein Trekkingrad mit mehr Geländetauglichkeit: breitere Reifen, längere Federgabel, oft ein stärkerer Motor und ein größerer Akku. Es bleibt alltagstauglich ausgestattet, wiegt aber mehr. Wer viel auf Schotter und Waldwegen fährt, wird es mögen; wer nur in der Stadt pendelt, braucht es nicht.' },
    ],
    body: (H) => `<h2>Trekking- und Tourenreihen der Hersteller</h2>
${familien(H, { kategorie: 'trekking', max: 18 })}
<h2>Trekking- und SUV-Modelle mit Datenblatt</h2>
${modelle(H, 'trekking')}
<h2>So wählen Sie aus</h2>
<p>Fahren Sie täglich zur Arbeit, zählen Licht, Schutzbleche und eine Schaltung, die auch nach Monaten ohne Pflege funktioniert. Planen Sie Touren mit Gepäck, achten Sie auf Akkugröße, Traglast des Gepäckträgers und zulässiges Gesamtgewicht. Fahren Sie bergig, hilft ein Motor mit mehr Drehmoment. Und wählen Sie die Rahmengröße nach der Tabelle des Herstellers, nicht nach Gefühl.</p>
<h2>Als Dienstrad</h2>
<p>Trekkingräder sind die Klassiker des Dienstradleasings. Wie viel Sie netto zahlen, rechnet der Dienstrad-Rechner mit Ihrem Gehalt und dem Preis Ihres Wunschmodells.</p>`,
  },
  en: {
    slug: 'trekking-e-bike-germany', nav: 'Trekking e-bikes', card: 'For commuting and touring: lines, prices and models with a data sheet.',
    title: 'Trekking E-Bike Germany 2026: Lines, Prices, Models Compared',
    description: 'Trekking e-bikes in Germany 2026: trekking and touring lines from Kalkhoff, Cube, Gazelle, Haibike and Riese & Müller with price, motor and battery data.',
    h1: 'Trekking e-bike: the bike for commuting and touring',
    h2: 'Trekking e-bikes from the big brands: prices and equipment',
    intro: 'A trekking e-bike is the all-rounder: lights, rear rack, mudguards, a comfortable riding position. Enter your budget and weight to see the trekking bikes with a data sheet that fit.',
    resume: (H) => { const s = spanneFam(H, undefined, 'trekking'); return `The trekking e-bike is the most common type in Germany for commuting and weekend rides. It leaves the shop road-legal, with lights, mudguards, kickstand and rear rack, and a riding position that stays comfortable after two hours. The ${H.num(s.n)} trekking and touring lines we read on the websites of Kalkhoff, Cube, Gazelle, Haibike and Riese & Müller cost from ${H.eur(s.von)} to ${H.eur(s.bis)}. The differences lie in motor, battery, gears and suspension: a derailleur is lighter and has more gears, a hub gear with a belt needs almost no care. For long tours a big battery and a strong rear rack matter; for daily commuting, good lights and low-maintenance gears. Almost every line comes with a low step-through frame. The calculator shows the models that fit.`; },
    faqs: (H) => [
      { q: 'Derailleur or hub gear on a trekking e-bike?', a: 'A derailleur has more gears, is lighter and cheaper, but needs regular care and wears chain and sprockets faster. A hub gear, often with a belt, is almost maintenance-free and shifts at a standstill, but is heavier. For commuters with little time for upkeep it is often the better choice.' },
      { q: 'Does a trekking e-bike need a suspension fork?', a: 'On tarmac and well-kept cycle paths not necessarily; a suspension fork adds weight and maintenance. On gravel, farm tracks and rough cobbles it relieves your hands and arms. SUV bikes go further, with longer travel and wider tyres. Test-ride both versions on your own route.' },
      { q: 'How much luggage may go on the rear rack?', a: 'The load limit is printed on the rack and in the data sheet, often between twenty and thirty kilograms. Separately, the permissible total weight of the whole bike counts. Check both before fitting a child seat or heavy panniers. Overloading puts frame, brakes and insurance cover at risk.' },
      { q: 'How does a trekking e-bike differ from an SUV e-bike?', a: 'An SUV e-bike is a trekking bike made more capable off-road: wider tyres, a longer fork, often a stronger motor and bigger battery. It keeps its everyday equipment but weighs more. If you ride a lot on gravel and forest tracks you will like it; if you only commute in town, you do not need it.' },
    ],
    body: (H) => `<h2>The manufacturers’ trekking and touring lines</h2>
${familien(H, { kategorie: 'trekking', max: 18 })}
<h2>Trekking and SUV models with a data sheet</h2>
${modelle(H, 'trekking')}
<h2>How to choose</h2>
<p>If you ride to work every day, lights, mudguards and gears that still work after months without care count. If you plan tours with luggage, look at battery size, rack capacity and permissible total weight. In hilly country, a motor with more torque helps. And pick the frame size from the manufacturer’s chart, not by feel.</p>
<h2>As a company bike</h2>
<p>Trekking bikes are the classic company bike. The company bike calculator works out what you pay net with your salary and the price of the model you want.</p>`,
  },
});
