import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const reserve = (H: Helpers) => { const de = H.lang === 'de', V = H.P.exemple.valeurs;
  const ms = H.M.MODELLE.filter((m) => m.zgg > 0 && m.gewicht > 0);
  return H.table([de ? 'Modell' : 'Model', de ? 'Zul. Gesamtgewicht' : 'Perm. total weight', de ? 'Gewicht Rad' : 'Bike weight', de ? `Reserve bei ${H.num(V.fahrer_kg)} kg + ${H.num(V.gepaeck)} kg` : `Margin at ${H.num(V.fahrer_kg)} kg + ${H.num(V.gepaeck)} kg`],
    ms.map((m) => { const z = H.M.zuladung(m, V.fahrer_kg, V.gepaeck); return [H.a(m.seite, m.name), `${H.num(m.zgg)} kg`, `${H.num(m.gewicht, 1)} kg`, `${H.num(z.rest)} kg`]; }),
    de ? 'Werte laut Datenblatt; Modelle ohne Angabe zum zulässigen Gesamtgewicht fehlen hier.' : 'Figures per the data sheet; models without a stated permissible total weight are not listed.', ['l', 'r', 'r', 'r']); };
const leicht = (H: Helpers) => [...H.M.MODELLE].filter((m) => m.zgg > 0 && m.gewicht > 0).sort((a, b) => (a.zgg - a.gewicht) - (b.zgg - b.gewicht));
export default defineGuide({
  id: 'e-bike-herren', group: 'typen', order: 50, mini: 'zuladung', liste: { kat: 'trekking', auch: ['suv', 'emtb'], titel: ['Trekking-, SUV- und Geländeräder im Katalog', 'Trekking, SUV and trail bikes in the catalogue'] },
  sources: ['hersteller_kalkhoff_entice_3', 'hersteller_diamant_suvea', 'hersteller_tern_orox', 'hersteller_urban_arrow_family', 'hersteller_tern_gsd'],
  related: ['e-bike-damen', 'trekking-e-bike', 'e-mtb', 'e-bike-vergleich'],
  de: {
    slug: 'e-bike-herren', nav: 'E-Bike Herren', card: 'Trägt das Rad Sie und Ihr Gepäck? Zulässiges Gesamtgewicht nach Datenblatt.',
    title: 'E-Bike Herren 2026: Rahmen, Zuladung und Gesamtgewicht',
    description: 'E-Bike für Herren: Diamant- oder Trapezrahmen, die richtige Größe und vor allem die Zuladung: Trägt das zulässige Gesamtgewicht Sie und Ihr Gepäck? Mit Rechner.',
    h1: 'E-Bike für Herren: trägt das Rad Sie und Ihr Gepäck?',
    h2: 'Herren-E-Bike: das zulässige Gesamtgewicht zählt',
    intro: 'Bei einem E-Bike für Herren wird eine Zahl oft übersehen: das zulässige Gesamtgewicht. Wählen Sie ein Modell, geben Sie Ihr Gewicht und Ihr Gepäck ein: Sie sehen, wie viel Reserve bleibt.',
    resume: (H) => { const V = H.P.exemple.valeurs, l = leicht(H); const knapp = l[0]; const z = knapp ? H.M.zuladung(knapp, V.fahrer_kg, V.gepaeck) : null; return `Ein Herren-E-Bike hat meist einen Diamant- oder Trapezrahmen, also ein hohes oder leicht abgesenktes Oberrohr; das macht den Rahmen steif und leicht. Wichtiger als die Rahmenform ist bei vielen Männern das zulässige Gesamtgewicht: die Grenze, die Rad, Fahrer und Gepäck zusammen nicht überschreiten dürfen. Ein E-Bike wiegt mit Motor und Akku deutlich mehr als ein normales Rad, und was der Hersteller als Grenze nennt, schwankt stark von Modell zu Modell. Bei den Modellen dieser Website mit vollständigen Angaben hat das ${knapp ? knapp.name : ''} die kleinste Reserve: Mit ${H.num(V.fahrer_kg)} kg Fahrergewicht und ${H.num(V.gepaeck)} kg Gepäck bleiben ${z ? H.num(z.rest) : ''} kg. Wer schwerer ist, regelmäßig Gepäck trägt oder einen Kindersitz montiert, sollte diese Zahl vor dem Kauf prüfen. Eine Überschreitung kann Garantie und Versicherungsschutz kosten und belastet Rahmen, Laufräder und Bremsen.`; },
    faqs: (H) => [
      { q: 'Welches E-Bike ist für schwere Fahrer geeignet?', a: `Eines mit hohem zulässigem Gesamtgewicht und einem Rad, das selbst nicht zu schwer ist. Bei den Modellen dieser Website liegen die Grenzen zwischen ${H.num(Math.min(...H.M.MODELLE.filter((m) => m.zgg > 0).map((m) => m.zgg)))} und ${H.num(Math.max(...H.M.MODELLE.filter((m) => m.zgg > 0).map((m) => m.zgg)))} kg. Lastenräder und robuste Trekkingräder bieten oft die meiste Reserve. Fragen Sie auch nach dem höchsten Fahrergewicht, das manche Hersteller zusätzlich nennen.` },
      { q: 'Diamant- oder Trapezrahmen für Herren?', a: 'Der Diamantrahmen ist am steifsten und meist am leichtesten, verlangt aber, das Bein über den Sattel zu schwingen. Der Trapezrahmen senkt das Oberrohr und erleichtert das Aufsteigen mit Gepäck. Immer mehr Männer wählen auch den Tiefeinsteiger, weil er im Alltag bequemer ist. Technisch gibt es keinen Grund, ihn zu meiden.' },
      { q: 'Was passiert, wenn ich das zulässige Gesamtgewicht überschreite?', a: 'Rahmen, Laufräder, Bremsen und Gabel sind für das zulässige Gesamtgewicht ausgelegt. Darüber steigt das Risiko von Brüchen und längeren Bremswegen, und Hersteller wie Versicherer können Leistungen ablehnen, wenn ein Schaden auf Überladung zurückgeht. Wählen Sie lieber ein Modell mit Reserve.' },
      { q: 'Welche Rahmengröße brauchen große Männer?', a: `Die Hersteller veröffentlichen Tabellen nach Körpergröße; bei den Modellen dieser Website reicht die größte Größe bis ${H.num(Math.max(...H.M.MODELLE.flatMap((m) => m.groessen.map((g) => g.bis))))} cm. Wer größer ist, fragt nach einem XL-Rahmen oder einer längeren Sattelstütze. Die Probefahrt mit eingestellter Sitzhöhe entscheidet. Ein Rahmen, der zu klein ist, lässt sich nicht durch eine längere Stütze retten.` },
    ],
    body: (H) => `<h2>Reserve bis zum zulässigen Gesamtgewicht</h2>
${reserve(H)}
<p>Die Tabelle rechnet mit dem Beispiel dieser Website. Ihre eigene Reserve sehen Sie im Rechner. Bedenken Sie, dass Kleidung, Rucksack, Schloss und Packtaschen schnell einige Kilo ausmachen.</p>
<h2>Was das Gewicht des Rads ausmacht</h2>
<p>Ein großer Akku, ein Mittelmotor mit viel Drehmoment, eine Federgabel und eine stabile Ausstattung machen ein E-Bike schwer. Das kostet Zuladung und macht das Tragen mühsam. Wer das Rad selten tragen muss und viel Last fährt, wählt ein schweres, robustes Rad mit hohem Gesamtgewicht; wer es täglich in den Keller trägt, ein leichteres.</p>`,
  },
  en: {
    slug: 'mens-e-bike', nav: 'Men’s e-bikes', card: 'Will the bike carry you and your luggage? Permissible total weight from data sheets.',
    title: 'Men’s E-Bike Germany 2026: Frame, Payload and Total Weight',
    description: 'Men’s e-bikes in Germany: diamond or trapeze frame, the right size and above all payload: does the permissible total weight carry you and your luggage?',
    h1: 'Men’s e-bike: will the bike carry you and your luggage?',
    h2: 'A men’s e-bike: the permissible total weight counts',
    intro: 'One figure is often overlooked on a men’s e-bike: the permissible total weight. Choose a model and enter your weight and luggage to see how much margin is left.',
    resume: (H) => { const V = H.P.exemple.valeurs, l = leicht(H); const knapp = l[0]; const z = knapp ? H.M.zuladung(knapp, V.fahrer_kg, V.gepaeck) : null; return `A men’s e-bike usually has a diamond or trapeze frame, with a high or slightly lowered top tube, which makes the frame stiff and light. For many men the permissible total weight matters more than the frame shape: the limit that bike, rider and luggage together must not exceed. With motor and battery an e-bike weighs much more than a normal bike, and the limit manufacturers state varies widely from model to model. Among the models on this website with complete figures, the ${knapp ? knapp.name : ''} has the smallest margin: with a ${H.num(V.fahrer_kg)} kg rider and ${H.num(V.gepaeck)} kg of luggage, ${z ? H.num(z.rest) : ''} kg remain. If you are heavier, regularly carry luggage or fit a child seat, check this figure before buying. Exceeding it can cost you warranty and insurance cover and strains frame, wheels and brakes.`; },
    faqs: (H) => [
      { q: 'Which e-bike suits heavier riders?', a: `One with a high permissible total weight and a bike that is not too heavy itself. For the models on this website the limits range from ${H.num(Math.min(...H.M.MODELLE.filter((m) => m.zgg > 0).map((m) => m.zgg)))} to ${H.num(Math.max(...H.M.MODELLE.filter((m) => m.zgg > 0).map((m) => m.zgg)))} kg. Cargo bikes and sturdy trekking bikes often offer the most margin. Also ask for the maximum rider weight that some manufacturers state separately.` },
      { q: 'Diamond or trapeze frame for men?', a: 'The diamond frame is stiffest and usually lightest, but you have to swing a leg over the saddle. The trapeze frame lowers the top tube and makes getting on with luggage easier. More and more men also choose a step-through, which is more comfortable for everyday riding. Technically there is no reason to avoid it.' },
      { q: 'What happens if I exceed the permissible total weight?', a: 'Frame, wheels, brakes and fork are designed for the permissible total weight. Beyond it the risk of breakage and longer braking distances rises, and manufacturers and insurers may refuse claims if damage stems from overloading. Better to choose a model with a margin.' },
      { q: 'Which frame size do tall men need?', a: `Manufacturers publish charts by height; for the models on this website the largest size goes up to ${H.num(Math.max(...H.M.MODELLE.flatMap((m) => m.groessen.map((g) => g.bis))))} cm. If you are taller, ask for an XL frame or a longer seatpost. A test ride with the saddle height set decides.` },
    ],
    body: (H) => `<h2>Margin up to the permissible total weight</h2>
${reserve(H)}
<p>The table uses this website’s example. You can see your own margin in the calculator. Remember that clothing, backpack, lock and panniers quickly add a few kilos.</p>
<h2>What makes a bike heavy</h2>
<p>A big battery, a high-torque mid-drive, a suspension fork and sturdy equipment make an e-bike heavy. That costs payload and makes carrying it hard work. If you rarely carry the bike and often ride loaded, choose a heavy, robust bike with a high total weight; if you carry it into a cellar every day, a lighter one.</p>`,
  },
});
