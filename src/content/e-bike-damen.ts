import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
import { nFam } from './_tabellen';
const groessen = (H: Helpers) => { const de = H.lang === 'de';
  const ms = H.M.MODELLE.filter((m) => m.groessen.length);
  return H.table([de ? 'Modell' : 'Model', de ? 'Rahmengrößen und Körpergröße laut Hersteller' : 'Frame sizes and rider height per the manufacturer'],
    ms.map((m) => [H.a(m.seite, m.name), m.groessen.map((g) => `${g.name}: ${H.num(g.von)}–${H.num(g.bis)} cm`).join(' · ')]),
    de ? 'Größentabellen der Hersteller; Überschneidungen sind normal, dann entscheidet die Probefahrt.' : 'Manufacturers’ size charts; overlaps are normal, a test ride then decides.', ['l', 'l']); };
const tief = (H: Helpers) => { const alle = nFam(H); return { n: alle.filter((f) => f.tief === true).length, total: alle.length }; };
export default defineGuide({
  id: 'e-bike-damen', group: 'typen', order: 40, mini: 'rahmen', liste: { tief: true, titel: ['E-Bikes mit tiefem Einstieg', 'E-bikes with a low step-through frame'] },
  sources: ['hersteller_kalkhoff_entice_3', 'hersteller_diamant_suvea', 'hersteller_tern_orox', 'marke_gazelle', 'marke_kalkhoff'],
  related: ['e-bike-herren', 'city-e-bike', 'trekking-e-bike', 'gazelle-e-bike'],
  de: {
    slug: 'e-bike-damen', nav: 'E-Bike Damen', card: 'Tiefer Einstieg und die richtige Rahmengröße nach der Tabelle des Herstellers.',
    title: 'E-Bike Damen 2026: Tiefeinsteiger und richtige Rahmengröße',
    description: 'E-Bike für Damen: wann ein Tiefeinsteiger hilft, wie Sie die Rahmengröße nach der Tabelle des Herstellers finden und welche Reihen es mit Wave-Rahmen gibt.',
    h1: 'E-Bike für Damen: Rahmenform und Rahmengröße',
    h2: 'Damen-E-Bike: der Rahmen ist wichtiger als die Farbe',
    intro: 'Ein E-Bike für Damen unterscheidet sich vor allem in Rahmenform und Größe. Wählen Sie ein Modell und geben Sie Ihre Körpergröße ein: Sie sehen die passende Rahmengröße laut Hersteller.',
    resume: (H) => { const t = tief(H); return `Ein Damen-E-Bike ist technisch dasselbe Rad wie ein Herrenrad; der Unterschied liegt im Rahmen. Ein Tiefeinsteiger, bei den Herstellern Wave oder Low-Step genannt, hat kein hohes Oberrohr: Man steigt durch den Rahmen, statt das Bein über den Sattel zu schwingen. Das hilft beim häufigen Halten in der Stadt, mit Rock, mit Kindersitz und mit Gepäck, und es macht das Rad für viele Menschen sicherer. Von den ${H.num(t.total)} E-Bike-Reihen, die wir bei Gazelle, Haibike, Cube, Riese & Müller und Kalkhoff gelesen haben, gibt es ${H.num(t.n)} ausdrücklich mit tiefem Einstieg. Wichtiger als die Rahmenform ist die Rahmengröße: Sie richtet sich nach der Körpergröße, und jeder Hersteller veröffentlicht eine eigene Tabelle. Zwischen zwei Größen entscheidet die Probefahrt. Ein zu großer Rahmen streckt die Sitzposition, ein zu kleiner macht das Rad unruhig und belastet die Knie.`; },
    faqs: (H) => [
      { q: `Welche Rahmengröße brauche ich bei ${H.num(H.P.exemple.valeurs.koerper_cm)} cm?`, a: `Das hängt am Modell, denn jeder Hersteller misst anders. Bei ${H.num(H.P.exemple.valeurs.koerper_cm)} cm passen bei den Modellen mit Größentabelle auf dieser Website oft zwei Größen, weil sich die Bereiche überschneiden; der Rechner zeigt es für jedes Modell. Messen Sie zusätzlich Ihre Schrittlänge, wenn der Händler danach fragt.` },
      { q: 'Ist ein Tiefeinsteiger weniger stabil?', a: 'Ein tiefer Einstieg braucht einen kräftiger gebauten Rahmen, weil das stabilisierende Oberrohr fehlt; deshalb wiegen Wave-Rahmen oft etwas mehr. Bei sehr schwerer Beladung kann der Rahmen etwas nachgeben. Für Alltag und Touren ist das bei Markenrädern kein Problem; das zulässige Gesamtgewicht im Datenblatt zählt.' },
      { q: 'Sind Damen-E-Bikes leichter?', a: 'Nicht grundsätzlich. Motor und Akku sind dieselben, und ein Tiefeinsteiger wiegt wegen des verstärkten Rahmens eher mehr. Leichter wird ein Rad durch einen kleineren Akku, einen leichteren Motor oder eine einfachere Ausstattung. Wer das Rad oft tragen muss, achtet auf das Gewicht im Datenblatt.' },
      { q: 'Gibt es E-Bikes für sehr kleine Frauen?', a: `Viele Hersteller bieten eine sehr kleine Rahmengröße an, manchmal mit kleineren Laufrädern. Bei den Modellen dieser Website beginnt die kleinste Größe ab ${H.num(Math.min(...H.M.MODELLE.flatMap((m) => m.groessen.map((g) => g.von))))} cm. Darunter lohnt die Suche nach Kompakträdern mit kleineren Laufrädern, die sich für viele Körpergrößen einstellen lassen.` },
    ],
    body: (H) => `<h2>Rahmengrößen der Modelle mit Tabelle</h2>
${groessen(H)}
<h2>Tiefeinsteiger, Trapez oder Diamant</h2>
<p>Der Diamantrahmen mit waagerechtem Oberrohr ist am steifsten und leichtesten. Der Trapezrahmen, bei manchen Marken Mixte, senkt das Oberrohr und erleichtert den Einstieg etwas. Der Tiefeinsteiger verzichtet ganz darauf und ist am bequemsten. Viele Reihen gibt es in zwei oder drei Rahmenformen bei gleicher Technik; vergleichen Sie dann Gewicht und zulässiges Gesamtgewicht der Varianten.</p>
<h2>Sitzposition und Lenker</h2>
<p>Neben der Rahmengröße bestimmen Sattelstütze, Vorbau und Lenker die Sitzposition. Ein verstellbarer Vorbau und ein Sattel mit passender Breite machen viel aus. Lassen Sie das Rad beim Händler einstellen, bevor Sie die erste lange Tour fahren.</p>
<h2>Probefahrt mit Gepäck</h2>
<p>Fahren Sie das Rad so Probe, wie Sie es nutzen werden: mit Tasche oder Kindersitz und auf einer Strecke mit Ampeln. Dann merken Sie, ob Auf- und Absteigen leicht fällt.</p>`,
  },
  en: {
    slug: 'womens-e-bike', nav: 'Women’s e-bikes', card: 'Low step-through and the right frame size from the manufacturer’s chart.',
    title: 'Women’s E-Bike Germany 2026: Step-Through and Frame Size',
    description: 'Women’s e-bikes in Germany: when a step-through helps, how to find your frame size from the manufacturer’s chart, and which big-brand lines have a Wave frame.',
    h1: 'Women’s e-bike: frame shape and frame size',
    h2: 'A women’s e-bike: the frame matters more than the colour',
    intro: 'A women’s e-bike differs mainly in frame shape and size. Choose a model and enter your height to see the matching frame size according to the manufacturer.',
    resume: (H) => { const t = tief(H); return `Technically a women’s e-bike is the same bike as a men’s; the difference is the frame. A step-through, called Wave or Low-Step by manufacturers, has no high top tube: you step through the frame instead of swinging a leg over the saddle. That helps with frequent stops in town, in a skirt, with a child seat or luggage, and makes the bike safer for many people. Of the ${H.num(t.total)} e-bike lines we read at Gazelle, Haibike, Cube, Riese & Müller and Kalkhoff, ${H.num(t.n)} are explicitly offered with a low step-through. More important than frame shape is frame size: it follows your height, and every manufacturer publishes its own chart. Between two sizes, a test ride decides. A frame that is too big stretches you out; one that is too small makes the bike twitchy and strains the knees.`; },
    faqs: (H) => [
      { q: `Which frame size do I need at ${H.num(H.P.exemple.valeurs.koerper_cm)} cm?`, a: `That depends on the model, because every manufacturer measures differently. At ${H.num(H.P.exemple.valeurs.koerper_cm)} cm, two sizes often fit the models with a size chart on this website, because the ranges overlap; the calculator shows it for each model. Measure your inside leg too if the dealer asks.` },
      { q: 'Is a step-through frame less stable?', a: 'A low step-through needs a more strongly built frame because the stabilising top tube is missing, so Wave frames often weigh a little more. Under very heavy loads the frame may flex a little. For everyday riding and touring this is no problem on branded bikes; the permissible total weight in the data sheet is what counts.' },
      { q: 'Are women’s e-bikes lighter?', a: 'Not as a rule. Motor and battery are the same, and a step-through tends to weigh more because of the reinforced frame. A bike becomes lighter through a smaller battery, a lighter motor or simpler equipment. If you often have to carry the bike, check the weight in the data sheet.' },
      { q: 'Are there e-bikes for very petite women?', a: `Many manufacturers offer a very small frame size, sometimes with smaller wheels. For the models on this website, the smallest size starts from ${H.num(Math.min(...H.M.MODELLE.flatMap((m) => m.groessen.map((g) => g.von))))} cm. Below that, look at compact bikes with smaller wheels that adjust to many different heights.` },
    ],
    body: (H) => `<h2>Frame sizes of the models with a chart</h2>
${groessen(H)}
<h2>Step-through, trapeze or diamond</h2>
<p>The diamond frame with a level top tube is stiffest and lightest. The trapeze frame, called Mixte by some brands, lowers the top tube and eases getting on a little. The step-through drops it altogether and is the most comfortable. Many lines come in two or three frame shapes with the same components; compare weight and permissible total weight of the versions.</p>
<h2>Riding position and handlebar</h2>
<p>Besides frame size, seatpost, stem and handlebar set your riding position. An adjustable stem and a saddle of the right width make a big difference. Have the dealer set the bike up before your first long ride.</p>`,
  },
});
