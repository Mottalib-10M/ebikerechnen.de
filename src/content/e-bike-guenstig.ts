import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
/** Les gammes les moins chères des cinq marques lues (data/marken.json). */
const einstieg = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = H.M.MARKEN.flatMap((m) => m.familien.map((f) => ({ m: m.name, f }))).filter((x) => x.f.preis_von > 0).sort((a, b) => a.f.preis_von - b.f.preis_von).slice(0, 8);
  return H.table(de ? ['Marke', 'Modellreihe', 'ab', 'Motor'] : ['Brand', 'Model line', 'from', 'Motor'],
    rows.map((x) => [x.m, x.f.name, H.eur(x.f.preis_von), x.f.motoren[0] ?? (de ? 'nicht angegeben' : 'not stated')]),
    de ? `Die acht günstigsten Reihen von Gazelle, Haibike, Cube, Riese & Müller und Kalkhoff laut deren deutschen Websites, gelesen am ${H.date(H.P.gelesen)}.` : `The eight cheapest lines from Gazelle, Haibike, Cube, Riese & Müller and Kalkhoff per their German websites, read on ${H.date(H.P.gelesen)}.`,
    ['l', 'l', 'r', 'l']);
};
const ex = (H: Helpers) => { const V = H.P.exemple.valeurs; return H.M.gesamtkosten({ preis: V.upe, jahre: V.jahre, restwert: 0, wartung: V.wartung, kmJahr: V.km_jahr, wh: V.akku_wh, kmLadung: V.km_ladung }); };
export default defineGuide({
  id: 'e-bike-guenstig', group: 'kaufen', order: 20, mini: 'kosten', liste: { max: 3500, titel: ['E-Bikes bis 3.500 € Preisempfehlung', 'E-bikes up to a €3,500 list price'] },
  sources: ['destatis_strom', 'marke_gazelle', 'marke_cube', 'marke_kalkhoff'],
  related: ['e-bike-gebraucht', 'e-bike-kaufen', 'dienstrad-rechner', 'city-e-bike'],
  de: {
    slug: 'e-bike-guenstig', nav: 'E-Bike günstig', card: 'Die günstigsten Reihen der großen Marken und was ein Rad pro Kilometer kostet.',
    title: 'E-Bike günstig 2026: Einstiegspreise und Kosten pro km',
    description: 'E-Bike günstig kaufen: die günstigsten Modellreihen großer Marken mit Herstellerpreis, und was ein E-Bike über die Jahre pro Monat und Kilometer kostet.',
    h1: 'E-Bike günstig: wo der Einstieg liegt und was es pro Kilometer kostet',
    h2: 'Ein günstiges E-Bike: Kaufpreis gegen Kosten pro Kilometer',
    intro: 'Ein günstiges E-Bike ist nicht unbedingt das mit dem niedrigsten Preis. Geben Sie Kaufpreis, Nutzungsdauer und Kilometer ein: Sie sehen, was das Rad pro Monat und pro Kilometer kostet.',
    resume: (H) => { const V = H.P.exemple.valeurs, g = ex(H); const min = Math.min(...H.M.MARKEN.flatMap((m) => m.familien.map((f) => f.preis_von)).filter((x) => x > 0)); return `Die günstigsten Modellreihen der großen Marken beginnen laut deren Websites bei ${H.eur(min)}; darunter liegen Discounter und Direktversender. Ob ein E-Bike günstig ist, zeigt aber erst die Rechnung über die Jahre. Ein Rad für ${H.eur(V.upe)}, das Sie ${H.num(V.jahre)} Jahre lang ${H.num(V.km_jahr)} Kilometer im Jahr fahren, kostet mit ${H.eur(V.wartung)} Wartung pro Jahr und Strom zum Haushaltspreis rund ${H.eur(g.monat)} im Monat oder ${H.eur(g.proKm, 2)} pro Kilometer. Ein billigeres Rad, das schneller verschleißt oder für das es keinen Ersatzakku gibt, kann pro Kilometer teurer werden. Sparen lässt sich bei Ausstattung, die Sie nicht brauchen: Federung für die Stadt, ein riesiger Akku für kurze Wege, eine teure Schaltung für flaches Land. Nicht sparen sollten Sie an Bremsen, am zulässigen Gesamtgewicht und an einem Händler, der das Rad wartet.`; },
    faqs: (H) => [
      { q: 'Was kostet ein gutes E-Bike mindestens?', a: `Die günstigste Reihe der fünf großen Marken, die wir gelesen haben, beginnt laut Hersteller bei ${H.eur(Math.min(...H.M.MARKEN.flatMap((m) => m.familien.map((f) => f.preis_von)).filter((x) => x > 0)))}; die meisten Einstiegsreihen liegen etwas darüber. Darunter finden Sie Räder von Discountern und Direktversendern, oft mit Nabenmotor und kleinerem Akku. Ob ein solches Rad reicht, hängt an Ihren Wegen und daran, ob es Ersatzteile und eine Werkstatt gibt.` },
      { q: 'Lohnt sich ein E-Bike mit Nabenmotor?', a: 'Für flache Wege in der Stadt kann ein Nabenmotor genügen: Er ist leiser, oft günstiger und belastet Kette und Schaltung weniger. Am Berg und mit Last ist ein Mittelmotor überlegen, weil er über die Schaltung arbeitet und das Gewicht tief in der Mitte trägt. Probefahren entscheidet.' },
      { q: 'Wo bekomme ich ein E-Bike günstiger?', a: 'Vorjahresmodelle, Ausstellungsräder beim Händler und Leasingrückläufer sind oft deutlich reduziert. Fragen Sie nach Garantie und Akkuzustand, bevor Sie zugreifen. Für Angestellte senkt das Dienstrad den Preis meist stärker als jeder Rabatt, weil Steuer und Abgaben auf die Rate entfallen. Leasingrückläufer haben oft regelmäßige Inspektionen hinter sich.' },
      { q: 'Was kostet die Wartung eines E-Bikes im Jahr?', a: 'Eine amtliche Zahl gibt es nicht; die Kosten hängen an Kilometern, Schaltung und Werkstatt. Kette, Bremsbeläge und Reifen verschleißen beim E-Bike schneller als beim normalen Rad. Fragen Sie Ihren Händler nach dem Preis der Jahresinspektion und tragen Sie ihn im Rechner ein, statt einem Pauschalwert zu vertrauen.' },
    ],
    body: (H) => `<h2>Die günstigsten Reihen großer Marken</h2>
${einstieg(H)}
<p>Die Einstiegsreihen setzen meist auf einen Nabenmotor oder einen einfachen Mittelmotor und einen kleineren Akku. Für Wege bis in die nächste Stadt reicht das oft; wer Steigungen und Gepäck hat, rechnet besser eine Stufe höher.</p>
<h2>Wo der Preis versteckt ist</h2>
<p>Der Kaufpreis ist nur der Anfang. Über die Nutzungsdauer kommen Wartung, Reifen, Bremsbeläge, Kette und irgendwann ein Akku hinzu; der Strom fällt kaum ins Gewicht. Ein Rad, das Sie verkaufen können, bringt am Ende einen Teil des Preises zurück. Tragen Sie im Rechner unter den weiteren Angaben einen erwarteten Verkaufserlös ein, wenn Sie das Rad nicht bis zum Ende fahren wollen.</p>
<h2>Woran Sie nicht sparen sollten</h2>
<p>Bremsen müssen zum Gewicht von Rad, Fahrer und Gepäck passen; hydraulische Scheibenbremsen sind bei E-Bikes üblich. Das zulässige Gesamtgewicht sollte Reserve haben. Und ein Händler in der Nähe, der Motor und Akku diagnostizieren kann, ist bei einem E-Bike mehr wert als bei einem normalen Fahrrad.</p>`,
  },
  en: {
    slug: 'cheap-e-bike', nav: 'Budget e-bikes', card: 'The cheapest lines from the big brands and what a bike costs per kilometre.',
    title: 'Cheap E-Bike Germany 2026: Entry Prices and Cost per km',
    description: 'Cheap e-bikes in Germany: the lowest-priced lines from big brands at maker prices, and what an e-bike really costs per month and per kilometre over the years.',
    h1: 'Cheap e-bikes: where prices start and what one costs per kilometre',
    h2: 'A cheap e-bike: purchase price against cost per kilometre',
    intro: 'A cheap e-bike is not necessarily the one with the lowest price. Enter purchase price, years of use and kilometres to see what the bike costs per month and per kilometre.',
    resume: (H) => { const V = H.P.exemple.valeurs, g = ex(H); const min = Math.min(...H.M.MARKEN.flatMap((m) => m.familien.map((f) => f.preis_von)).filter((x) => x > 0)); return `The cheapest model lines from the big brands start at ${H.eur(min)} according to their websites; supermarket bikes and direct sellers go lower. Whether an e-bike is cheap, though, only shows over the years. A ${H.eur(V.upe)} bike ridden ${H.num(V.km_jahr)} kilometres a year for ${H.num(V.jahre)} years, with ${H.eur(V.wartung)} of servicing a year and electricity at the household price, costs about ${H.eur(g.monat)} a month or ${H.eur(g.proKm, 2)} per kilometre. A cheaper bike that wears out faster, or for which no replacement battery exists, can end up dearer per kilometre. Save on equipment you do not need: suspension for town, a huge battery for short trips, expensive gears for flat country. Do not save on brakes, on the permissible total weight, or on a dealer who will service the bike.`; },
    faqs: (H) => [
      { q: 'What does a good e-bike cost at least?', a: `The cheapest line of the five big brands we read starts, per the manufacturer, at ${H.eur(Math.min(...H.M.MARKEN.flatMap((m) => m.familien.map((f) => f.preis_von)).filter((x) => x > 0)))}; most entry lines sit a little higher. Below that you will find bikes from supermarkets and direct sellers, often with a hub motor and smaller battery. Whether one is enough depends on your routes and on whether spare parts and a workshop exist.` },
      { q: 'Is a hub-motor e-bike worth it?', a: 'For flat routes in town a hub motor can be enough: it is quieter, often cheaper and puts less strain on chain and gears. On hills and with loads a mid-drive motor is better, because it works through the gears and carries its weight low in the middle. A test ride decides.' },
      { q: 'Where can I get an e-bike for less?', a: 'Previous-year models, dealer display bikes and bikes returned at the end of a lease are often heavily reduced. Ask about warranty and battery condition before buying. For employees a company bike usually cuts the price more than any discount, because tax and contributions do not apply to the rate.' },
      { q: 'How much does e-bike servicing cost per year?', a: 'There is no official figure; costs depend on kilometres, gears and workshop. Chain, brake pads and tyres wear faster on an e-bike than on a normal bike. Ask your dealer for the price of the yearly service and enter it in the calculator rather than trusting a flat figure.' },
    ],
    body: (H) => `<h2>The cheapest lines from big brands</h2>
${einstieg(H)}
<p>Entry lines usually use a hub motor or a basic mid-drive and a smaller battery. That is often enough for trips into the next town; with hills and luggage you are better off a step higher.</p>
<h2>Where the cost hides</h2>
<p>The purchase price is only the start. Over the bike’s life come servicing, tyres, brake pads, chain and at some point a battery; electricity hardly counts. A bike you can sell returns part of its price at the end. Enter an expected resale value in the calculator’s further details if you do not plan to ride the bike until it is worn out.</p>
<h2>Where not to save</h2>
<p>Brakes must match the weight of bike, rider and luggage; hydraulic disc brakes are standard on e-bikes. The permissible total weight should leave a margin. And a dealer nearby who can diagnose motor and battery is worth more for an e-bike than for an ordinary bicycle.</p>`,
  },
});
