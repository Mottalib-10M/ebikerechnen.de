import { fiche } from './_fiche';
import { rateModell, dienstradAbsatz } from './_fiche-rate';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('diamant-suvea')!;
export default fiche({
  id: 'diamant-suvea', order: 80, sources: ['hersteller_diamant_suvea', 'bosch_drive_units', 'fev_6'], related: ['trekking-e-bike', 'kalkhoff-entice-3', 'specialized-turbo-tero', 's-pedelec'],
  de: {
    slug: 'diamant-suvea', nav: 'Diamant Suvea', card: 'SUV-E-Bike aus Sachsen: Preise der Varianten, CX-Motor, Größen, Dienstrad-Preis.',
    title: 'Diamant Suvea 2026: Preise, Daten, Größen, Dienstrad netto',
    description: 'Diamant Suvea: Preise von Trip Plus, Style und Trip Pro, Bosch Performance Line CX, Akku, Gewicht und Rahmengrößen laut Diamant, mit Foto und Dienstrad-Preis.',
    h1: 'Diamant Suvea: das SUV-E-Bike mit Gepäckträger und Federgabel',
    h2: 'Das Diamant Suvea: Varianten, Antrieb und Zuladung',
    intro: 'Das Diamant Suvea ist ein SUV-E-Bike für Pendeln, Touren und Schotter. Was das Rad kann und was es als Dienstrad kostet, zeigen die Zahlen darunter.',
    resume: (H) => { const m = M(H); return `Das Suvea ist das SUV-E-Bike von Diamant, einer Marke mit langer Geschichte aus Sachsen. Es verbindet die Ausstattung eines Trekkingrads mit Gepäckträger, Licht und Schutzblechen mit einer Luftfedergabel und breiten Reifen für Wege abseits des Asphalts. Auf der deutschen Website gibt es mehrere Varianten, ab ${H.eur(m.preis_ab)} für das Suvea Trip Plus bis ab ${H.eur(m.preis_bis)} für das Suvea Trip Pro mit automatischer Schaltung; das Suvea Style fährt mit stufenloser Nabe und Riemen. Alle haben die Bosch Performance Line CX, ab Werk mit ${H.num(m.nm)} Newtonmetern, laut Diamant per App auf mehr einstellbar, und einen Akku mit ${H.num(m.wh[0])} oder ${H.num(m.wh[1])} Wattstunden. Das Trip Plus wiegt ${H.num(m.gewicht, 1)} Kilogramm, das zulässige Gesamtgewicht liegt bei ${H.num(m.zgg)} Kilogramm. Es gibt zwei Rahmengrößen und Speed-Versionen bis 45 km/h. Als Dienstrad kostet das Trip Plus die Beispielperson dieser Website rund ${H.eur(rateModell(H, 'diamant-suvea').monat)} netto im Monat. Fahren Sie es vor dem Kauf beim Händler Probe, am besten mit Gepäck.`; },
    faqs: (H) => [
      { q: 'Welche Suvea-Variante passt zu mir?', a: 'Das Trip Plus ist die Einstiegsvariante mit Kettenschaltung. Das Style hat eine stufenlose Enviolo-Nabe mit Riemen, die kaum Pflege braucht. Das Trip Pro schaltet elektronisch und automatisch und hat eine hochwertigere Federgabel. Wer viel pendelt und wenig schrauben will, schaut auf das Style.' },
      { q: 'Gibt es das Suvea als S-Pedelec?', a: 'Ja, laut Diamant als Suvea Style Speed und Suvea Trip Pro Speed mit Bosch Performance Line Speed bis 45 km/h und ABS. Einen Preis für die Speed-Versionen zeigte die deutsche Website am Lesedatum nicht. Für sie gelten Führerschein AM, Versicherungskennzeichen, Helm und die Dienstwagenregel.' },
      { q: 'Welche Rahmengröße beim Suvea?', a: `Diamant nennt für S-M ${H.num(M(H).groessen[0].von)} bis ${H.num(M(H).groessen[0].bis)} Zentimeter und für L-XL ${H.num(M(H).groessen[1].von)} bis ${H.num(M(H).groessen[1].bis)} Zentimeter Körpergröße. Im Überschneidungsbereich entscheidet die Probefahrt mit eingestelltem Sattel. Lassen Sie sich beide Größen beim Händler einstellen, wenn Sie genau an der Grenze liegen, und achten Sie auf die Reichweite zum Lenker.` },
      { q: 'Wie viel trägt das Suvea?', a: `Das zulässige Gesamtgewicht liegt laut Diamant bei ${H.num(M(H).zgg)} Kilogramm, der Gepäckträger trägt 27 Kilogramm. Ziehen Sie das Gewicht des Rads ab, dann bleibt die Reserve für Sie und Ihr Gepäck. Der Zuladungsrechner auf der Seite für Herrenräder rechnet es für Ihr Gewicht.` },
    ],
    body: (H) => `${dienstradAbsatz(H, 'diamant-suvea')}
<h2>Suvea oder Entice?</h2>
<p>Das Suvea und das ${H.a('kalkhoff-entice-3', 'Kalkhoff Entice 3')} zielen auf dieselben Fahrer: Pendeln unter der Woche, Schotter am Wochenende. Beide fahren mit der Performance Line CX. Den direkten Vergleich von Preis, Akku, Gewicht und Zuladung zeigt der ${H.a('e-bike-vergleich', 'E-Bike-Vergleich')}.</p>
<h2>Was Sie bei der Probefahrt prüfen</h2>
<p>Das Suvea ist mit Federgabel, großem Akku und kräftigem Motor kein leichtes Rad. Prüfen Sie, ob Sie es in Keller oder Fahrradraum bekommen, und fahren Sie eine Steigung mit Gepäck. Vergleichen Sie Trip Plus und Style direkt hintereinander: Die Kettenschaltung fühlt sich sportlicher an, die stufenlose Nabe ruhiger, und der Riemen bleibt im Winter sauber. Fragen Sie außerdem, ob die per App freischaltbare höhere Unterstützung Ihre Garantie oder Ihre Leasingbedingungen berührt.</p>`,
  },
  en: {
    slug: 'diamant-suvea', nav: 'Diamant Suvea', card: 'SUV e-bike from Saxony: version prices, CX motor, sizes, company bike cost.',
    title: 'Diamant Suvea Germany 2026: Prices, Specs, Sizes, Lease',
    description: 'Diamant Suvea in Germany: Trip Plus, Style and Trip Pro prices, Bosch Performance Line CX, battery, weight and frame sizes per Diamant, with a photo too.',
    h1: 'Diamant Suvea: the SUV e-bike with rack and suspension fork',
    h2: 'The Diamant Suvea: versions, drive and payload',
    intro: 'The Diamant Suvea is an SUV e-bike for commuting, touring and gravel. The figures below show what the bike can do and what it costs as a company bike.',
    resume: (H) => { const m = M(H); return `The Suvea is the SUV e-bike from Diamant, a brand with a long history in Saxony. It combines trekking equipment, with rack, lights and mudguards, with an air suspension fork and wide tyres for paths off the tarmac. The German website lists several versions, from ${H.eur(m.preis_ab)} for the Suvea Trip Plus to from ${H.eur(m.preis_bis)} for the Suvea Trip Pro with automatic shifting; the Suvea Style runs a stepless hub with a belt. All have the Bosch Performance Line CX, set to ${H.num(m.nm)} newton metres from the factory and, according to Diamant, adjustable upwards via the app, and a battery of ${H.num(m.wh[0])} or ${H.num(m.wh[1])} Wh. The Trip Plus weighs ${H.num(m.gewicht, 1)} kilograms and the permissible total weight is ${H.num(m.zgg)} kilograms. There are two frame sizes and Speed versions up to 45 km/h. As a company bike the Trip Plus costs this website’s example person about ${H.eur(rateModell(H, 'diamant-suvea').monat)} net a month.`; },
    faqs: (H) => [
      { q: 'Which Suvea version suits me?', a: 'The Trip Plus is the entry version with a derailleur. The Style has a stepless Enviolo hub with a belt that needs hardly any care. The Trip Pro shifts electronically and automatically and has a higher-end fork. If you commute a lot and want little maintenance, look at the Style.' },
      { q: 'Is the Suvea available as an S-Pedelec?', a: 'Yes, according to Diamant as the Suvea Style Speed and Suvea Trip Pro Speed with the Bosch Performance Line Speed up to 45 km/h and ABS. The German website showed no price for the Speed versions on the date we read it. They require an AM licence, an insurance plate, a helmet and the company car tax rule.' },
      { q: 'Which Suvea frame size?', a: `Diamant gives ${H.num(M(H).groessen[0].von)} to ${H.num(M(H).groessen[0].bis)} centimetres of rider height for S-M and ${H.num(M(H).groessen[1].von)} to ${H.num(M(H).groessen[1].bis)} centimetres for L-XL. In the overlap, a test ride with the saddle set decides. If you are right at the boundary, have the dealer set up both sizes and pay attention to the reach to the handlebar.` },
      { q: 'How much does the Suvea carry?', a: `According to Diamant the permissible total weight is ${H.num(M(H).zgg)} kilograms and the rack carries 27 kilograms. Subtract the bike’s weight and the rest is your margin for you and your luggage. The payload calculator on the men’s e-bike page works it out for your weight.` },
    ],
    body: (H) => `${dienstradAbsatz(H, 'diamant-suvea')}
<h2>Suvea or Entice?</h2>
<p>The Suvea and the ${H.a('kalkhoff-entice-3', 'Kalkhoff Entice 3')} target the same riders: commuting during the week, gravel at weekends. Both use the Performance Line CX. The ${H.a('e-bike-vergleich', 'e-bike comparison')} shows price, battery, weight and payload side by side.</p>
<h2>What to check on a test ride</h2>
<p>With a suspension fork, large battery and strong motor, the Suvea is not a light bike. Check whether you can get it into your cellar or bike room, and ride a climb with luggage. Compare Trip Plus and Style back to back: the derailleur feels sportier, the stepless hub calmer, and the belt stays clean in winter. Also ask whether the higher assistance you can unlock in the app affects your warranty or lease terms.</p>`,
  },
});
