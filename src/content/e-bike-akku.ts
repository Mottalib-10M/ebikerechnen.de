import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de', V = H.P.exemple.valeurs;
  const groessen = H.P.bosch_powertube_wh;
  return H.table(
    de ? ['Akku', 'Eine Ladung', `${H.num(V.km_jahr)} km im Jahr bei ${H.num(V.km_ladung)} km pro Ladung`] : ['Battery', 'One charge', `${H.num(V.km_jahr)} km a year at ${H.num(V.km_ladung)} km per charge`],
    groessen.map((wh) => [`${H.num(wh)} Wh`, H.eur(H.M.ladung(wh), 2), H.eur(H.M.stromJahr(V.km_jahr, wh, V.km_ladung).euro)]),
    de ? `Haushaltsstrompreis ${H.num(H.P.energie.strompreis_ct, 2)} ct/kWh, ${H.P.energie.strompreis_stand} (Statistisches Bundesamt), ohne Ladeverluste. Akkugrößen der Bosch PowerTube laut Hersteller.` : `Household electricity at ${H.num(H.P.energie.strompreis_ct, 2)} ct/kWh, ${H.P.energie.strompreis_stand_en} (Federal Statistical Office), excluding charger losses. Bosch PowerTube battery sizes per the manufacturer.`,
    ['l', 'r', 'r']);
};
export default defineGuide({
  id: 'e-bike-akku', group: 'regeln', order: 30, mini: 'akku',
  sources: ['destatis_strom', 'bosch_akkus', 'stvg_1'],
  related: ['e-bike-gebraucht', 'e-bike-guenstig', 'bosch-e-bike', 'pedelec'],
  de: {
    slug: 'e-bike-akku', nav: 'Akku und Ladekosten', card: 'Was eine Ladung kostet, was im Jahr, und wie der Akku lange hält.',
    title: 'E-Bike-Akku 2026: Ladekosten, Reichweite, richtig lagern',
    description: 'E-Bike-Akku: Was eine volle Ladung und ein Jahr Fahren zum aktuellen Haushaltsstrompreis kosten, was Wattstunden bedeuten und wie der Akku länger hält.',
    h1: 'E-Bike-Akku: was der Strom kostet und was der Akku braucht',
    h2: 'E-Bike-Akku laden: Kosten in Cent, nicht in Euro',
    intro: 'Ein E-Bike-Akku zu laden kostet weniger, als viele denken. Geben Sie Akkugröße, Reichweite pro Ladung und Ihre Kilometer ein: Sie sehen die Stromkosten pro Ladung, pro Jahr und pro hundert Kilometer.',
    resume: (H) => { const V = H.P.exemple.valeurs, s = H.M.stromJahr(V.km_jahr, V.akku_wh, V.km_ladung); return `Der Akku eines E-Bikes speichert Energie in Wattstunden. Ein Akku mit ${H.num(V.akku_wh)} Wattstunden fasst ${H.num(V.akku_wh / 1000, 3)} Kilowattstunden, und zum durchschnittlichen Haushaltsstrompreis von ${H.num(H.P.energie.strompreis_ct, 2)} Cent je Kilowattstunde, den das Statistische Bundesamt für das ${H.P.energie.strompreis_stand} ermittelt hat, kostet eine volle Ladung rund ${H.eur(H.M.ladung(V.akku_wh), 2)}. Wer ${H.num(V.km_jahr)} Kilometer im Jahr fährt und ${H.num(V.km_ladung)} Kilometer mit einer Ladung schafft, lädt etwa ${H.num(s.ladungen)} Mal und zahlt dafür ${H.eur(s.euro)} im Jahr. Teurer als der Strom ist der Akku selbst: Er ist das wertvollste Verschleißteil des Rads. Wie lange er hält, hängt weniger an der Zahl der Ladungen als an Hitze, Frost und Lagerung. Die Reichweite ist keine feste Größe; sie hängt an Unterstützungsstufe, Gewicht, Gelände und Temperatur. Der Rechner zeigt Ihre eigenen Zahlen. Den Rest zeigt der Rechner für Ihr Rad.`; },
    faqs: (H) => [
      { q: 'Wie lange dauert es, einen E-Bike-Akku zu laden?', a: 'Das hängt am Ladegerät und an der Akkugröße: Ein größerer Akku braucht bei gleichem Ladegerät länger, ein Schnellladegerät verkürzt die Zeit. Die Hersteller nennen die Ladedauer im Datenblatt des Ladegeräts. Laden Sie nur mit dem Originalladegerät und auf einem nicht brennbaren Untergrund, und nicht unbeaufsichtigt über Nacht.' },
      { q: 'Darf ich den Akku in der Wohnung laden?', a: 'Ja, das Laden in der Wohnung ist üblich, wenn Sie das Originalladegerät verwenden und den Akku auf einem nicht brennbaren Untergrund, fern von Wärmequellen, laden. Ein beschädigter, heruntergefallener oder aufgeblähter Akku gehört nicht mehr ans Ladegerät. Lassen Sie ihn beim Händler prüfen.' },
      { q: 'Wie lagere ich den E-Bike-Akku im Winter?', a: 'Trocken, bei Zimmertemperatur und weder voll noch leer geladen; viele Hersteller empfehlen einen mittleren Ladestand. Kälte schadet dem Akku in der Lagerung weniger als Hitze, entlädt ihn aber im Betrieb schneller. Prüfen Sie den Ladestand alle paar Wochen und laden Sie bei Bedarf nach.' },
      { q: 'Kann ich einen größeren Akku in mein E-Bike setzen?', a: 'Nur einen Akku, den der Hersteller für Ihr Modell und Ihren Motor freigibt. Andere Akkus, Nachbauten oder umgebaute Zellen gefährden die Sicherheit und kosten Garantie und Versicherungsschutz. Manche Systeme erlauben einen zweiten Akku oder einen Range Extender; ob Ihres dazu gehört, steht in der Anleitung.' },
    ],
    body: (H) => `<h2>Stromkosten nach Akkugröße</h2>
${tabelle(H)}
<p>Die Tabelle zeigt: Selbst ein großer Akku kostet pro Ladung nur Cent. Über ein Jahr bleiben die Stromkosten auch bei vielen Kilometern klein, verglichen mit Wartung, Verschleiß und Wertverlust. Wer an der Arbeit laden darf, spart sie ganz.</p>
<h2>Was die Reichweite bestimmt</h2>
<p>Hersteller geben selten eine feste Reichweite an, weil sie stark schwankt. Die höchste Unterstützungsstufe braucht ein Vielfaches der niedrigsten. Steigungen, Gegenwind, Stop-and-go in der Stadt, ein schwerer Fahrer mit Gepäck, wenig Luft in den Reifen und Kälte senken sie. Am verlässlichsten ist Ihr eigener Verbrauch: Teilen Sie die Wattstunden durch die Kilometer, die Sie mit einer Ladung schaffen. Der Rechner zeigt diesen Wert unter dem Ergebnis.</p>
<h2>Den Akku schonen</h2>
<p>Lithium-Ionen-Akkus mögen weder Hitze noch Tiefentladung. Parken Sie das Rad im Sommer nicht in der prallen Sonne, nehmen Sie den Akku im Winter mit ins Warme und lassen Sie ihn nicht wochenlang leer stehen. Ein Akku, der dauerhaft voll geladen gelagert wird, altert schneller als einer mit mittlerem Ladestand.</p>
<h2>Ersatz und Entsorgung</h2>
<p>Ein Ersatzakku kostet beim Hersteller oft einen spürbaren Teil des Radpreises. Fragen Sie beim Kauf, wie lange Ersatzakkus für Ihr Modell lieferbar sind. Alte Akkus gehören nicht in den Hausmüll: Händler, die Akkus verkaufen, nehmen sie zurück, ebenso kommunale Sammelstellen.</p>`,
  },
  en: {
    slug: 'e-bike-battery', nav: 'Battery and charging', card: 'What a charge costs, what a year costs, and how to make the battery last.',
    title: 'E-Bike Battery Germany 2026: Charging Cost, Range, Storage',
    description: 'E-bike battery in Germany: what a full charge and a year of riding cost at the current household electricity price, what watt-hours mean, how to make it last.',
    h1: 'E-bike battery: what the electricity costs and what the battery needs',
    h2: 'Charging an e-bike battery: the cost in cents, not euros',
    intro: 'Charging an e-bike battery costs less than many people think. Enter battery size, range per charge and your kilometres to see the electricity cost per charge, per year and per hundred kilometres.',
    resume: (H) => { const V = H.P.exemple.valeurs, s = H.M.stromJahr(V.km_jahr, V.akku_wh, V.km_ladung); return `An e-bike battery stores energy in watt-hours. A ${H.num(V.akku_wh)} Wh battery holds ${H.num(V.akku_wh / 1000, 3)} kilowatt-hours, and at the average household electricity price of ${H.num(H.P.energie.strompreis_ct, 2)} cents per kilowatt-hour, measured by the Federal Statistical Office for the ${H.P.energie.strompreis_stand_en}, a full charge costs about ${H.eur(H.M.ladung(V.akku_wh), 2)}. Riding ${H.num(V.km_jahr)} kilometres a year and covering ${H.num(V.km_ladung)} kilometres per charge, you charge about ${H.num(s.ladungen)} times and pay ${H.eur(s.euro)} a year. The battery itself costs far more than the electricity: it is the most valuable wear part on the bike. How long it lasts depends less on the number of charges than on heat, frost and storage. Range is not a fixed figure; it depends on assistance level, weight, terrain and temperature. The calculator shows your own figures.`; },
    faqs: (H) => [
      { q: 'How long does it take to charge an e-bike battery?', a: 'That depends on the charger and battery size: a bigger battery takes longer with the same charger, a fast charger shortens the time. Manufacturers give the charging time in the charger’s data sheet. Charge only with the original charger, on a non-flammable surface, and not unattended overnight.' },
      { q: 'May I charge the battery in my flat?', a: 'Yes, charging indoors is normal if you use the original charger and place the battery on a non-flammable surface away from heat sources. A damaged, dropped or swollen battery should not be charged any more. Have it checked by a dealer.' },
      { q: 'How should I store the e-bike battery in winter?', a: 'Dry, at room temperature and neither full nor empty; many manufacturers recommend a medium charge level. Cold harms a stored battery less than heat, but drains it faster while riding. Check the charge level every few weeks and top up if needed.' },
      { q: 'Can I fit a bigger battery to my e-bike?', a: 'Only a battery the manufacturer approves for your model and motor. Other batteries, copies or rebuilt cells put safety at risk and cost you warranty and insurance cover. Some systems allow a second battery or a range extender; the manual says whether yours does.' },
    ],
    body: (H) => `<h2>Electricity cost by battery size</h2>
${tabelle(H)}
<p>The table shows that even a large battery costs only cents per charge. Over a year the electricity bill stays small even with many kilometres, compared with servicing, wear and depreciation. If you may charge at work, you save it altogether.</p>
<h2>What determines range</h2>
<p>Manufacturers rarely state a fixed range because it varies widely. The highest assistance level uses many times more than the lowest. Hills, headwinds, stop-and-go in town, a heavy rider with luggage, soft tyres and cold weather all reduce it. Your own consumption is the most reliable figure: divide the watt-hours by the kilometres you manage on one charge. The calculator shows this value under the result.</p>
<h2>Looking after the battery</h2>
<p>Lithium-ion batteries dislike heat and deep discharge. Do not park the bike in full sun in summer, take the battery indoors in winter, and do not leave it empty for weeks. A battery stored permanently full ages faster than one kept at a medium charge.</p>
<h2>Replacement and disposal</h2>
<p>A replacement battery from the manufacturer often costs a noticeable share of the bike’s price. Ask when buying how long replacement batteries will be available for your model. Old batteries do not go in household waste: dealers who sell batteries take them back, as do municipal collection points.</p>`,
  },
});
