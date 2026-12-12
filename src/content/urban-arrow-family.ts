import { fiche } from './_fiche';
import type { Helpers } from '../lib/guide-types';
const M = (H: Helpers) => H.M.modell('urban-arrow-family')!;
const r = (H: Helpers) => { const V = H.P.exemple.valeurs, m = M(H); return H.M.dienstrad({ brutto: V.brutto, stkl: V.stkl, kinder: V.kinder, kirche: V.kirche, kvzusatz: V.kvzusatz, sachsen: V.sachsen }, { upe: m.preis_ab, rate: (m.preis_ab * V.rate) / V.upe, zuschuss: 0, uebernahme: V.uebernahme, laufzeit: V.laufzeit }); };
export default fiche({
  id: 'urban-arrow-family', order: 10, sources: ['hersteller_urban_arrow_family', 'bosch_drive_units', 'bafa_richtlinie'], related: ['lastenrad', 'tern-gsd', 'lastenrad-foerderung', 'dienstrad-rechner'],
  de: {
    slug: 'urban-arrow-family', nav: 'Urban Arrow Family', card: 'Boxrad für bis zu drei Kinder: Preis, Motor, Gewicht und Dienstrad-Preis.',
    title: 'Urban Arrow Family 2026: Preis, Daten, Dienstrad netto',
    description: 'Urban Arrow Family: Preis, Bosch-Motor, Akku, Gewicht und zulässiges Gesamtgewicht laut Hersteller, mit Foto, und was das Lastenrad als Dienstrad netto kostet.',
    h1: 'Urban Arrow Family: das Boxrad für drei Kinder',
    h2: 'Das Urban Arrow Family im Alltag: was die Daten sagen',
    intro: 'Das Urban Arrow Family ist ein Boxrad für bis zu drei Kinder. Geben Sie Ihr Gehalt ein: Sie sehen, was es als Dienstrad netto kostet, mit den Daten des Herstellers darunter.',
    resume: (H) => { const m = M(H); return `Das Urban Arrow Family ist ein Long-John-Lastenrad aus den Niederlanden mit einer großen Box vor dem Lenker, in der laut Hersteller bis zu drei Kinder Platz finden, die kleinsten im Babyschalen-Adapter. Auf der deutschen Website kostet es ab ${H.eur(m.preis_ab)}. Angetrieben wird es von der Bosch Performance Line mit ${H.num(m.nm)} Newtonmetern und einem Akku mit ${H.num(m.wh[0])} Wattstunden in der Grundausstattung; geschaltet wird stufenlos mit einer Enviolo-Nabe, was das Anfahren an der Ampel mit voller Box erleichtert. Das Rad selbst wiegt laut Hersteller ${H.num(m.gewicht)} Kilogramm, das zulässige Gesamtgewicht liegt bei ${H.num(m.zgg)} Kilogramm. Damit bleibt viel Reserve für Fahrer, Kinder und Einkauf. Als Dienstrad kostet das Family bei ${H.eur(H.P.exemple.valeurs.brutto)} brutto rund ${H.eur(r(H).monat)} netto im Monat, wenn die Rate im gleichen Verhältnis zum Preis steht wie im Beispiel dieser Website.`; },
    faqs: (H) => [
      { q: 'Wie viele Kinder passen ins Urban Arrow Family?', a: 'Laut Hersteller bis zu drei, auf einer Bank in der Box und mit Zusatzbank. Für Babys gibt es einen Adapter für die Babyschale. Ausschlaggebend bleibt das zulässige Gesamtgewicht: Rad, Fahrer, Kinder, Sitze und Einkauf zusammen dürfen es nicht überschreiten. Gurte und Sitze kommen vom Hersteller.' },
      { q: 'Wie weit fährt das Urban Arrow Family mit einer Ladung?', a: 'Urban Arrow nennt auf seiner Website eine durchschnittliche Reichweite; tatsächlich hängt sie an Beladung, Unterstützungsstufe, Steigung und Temperatur. Mit voller Box und viel Stop-and-go in der Stadt ist sie kleiner als beim leeren Rad auf flacher Strecke. Rechnen Sie nach einigen Fahrten mit Ihrem eigenen Verbrauch.' },
      { q: 'Passt das Urban Arrow Family durch eine normale Tür?', a: 'Das Rad ist laut Hersteller deutlich länger als ein normales Fahrrad und so breit wie seine Box. Messen Sie vor dem Kauf Tür, Flur und Abstellplatz. Viele Familien parken es im Hof oder in einer Garage; prüfen Sie, ob Ihr Vermieter das erlaubt.' },
      { q: 'Bekomme ich für das Urban Arrow Family eine Förderung?', a: `Die Bundesförderung für E-Lastenräder gilt nur für Unternehmen, Freiberufler und öffentliche Körperschaften und setzt ein zulässiges Gesamtgewicht von mindestens ${H.num(H.P.foerderung.bafa_zgg_min)} Kilogramm voraus, das das Family erfüllt. Privatleute sind auf Programme ihres Landes oder ihrer Stadt angewiesen. Für Angestellte ist das Dienstrad oft günstiger.` },
    ],
    body: (H) => { const m = M(H), d = r(H); return `<h2>Als Dienstrad gerechnet</h2>
<p>Bei einer Preisempfehlung von ${H.eur(m.preis_ab)} beträgt der monatliche geldwerte Vorteil ${H.eur(d.vorteil)}. Mit einer Rate von ${H.eur(d.umwandlung)} im Monat sinkt das Netto der Beispielperson um ${H.eur(d.monat)}; über ${H.num(d.laufzeit)} Monate mit Übernahme zahlt sie ${H.eur(d.leasingGesamt)} statt ${H.eur(d.kauf)}. Den Wert für Ihr Gehalt zeigt der Rechner oben.</p>
<h2>Für wen es passt</h2>
<p>Das Family ist für Familien mit kleinen Kindern gebaut, die tägliche Wege zu Kita, Schule und Einkauf mit dem Rad machen wollen. Wer nur gelegentlich Last fährt oder wenig Abstellplatz hat, ist mit einem Longtail wie dem ${H.a('tern-gsd', 'Tern GSD')} oft besser bedient. Fahren Sie beide Bauformen mit Kindern Probe.</p>
<h2>Was Sie vor dem Kauf klären</h2>
<p>Fragen Sie nach dem Preis von Regenverdeck, Babyschalen-Adapter und Zusatzbank, denn sie kommen zum Grundpreis hinzu. Klären Sie, welche Akkugrößen es gibt und ob ein größerer Akku für Ihre Wege nötig ist. Und machen Sie eine Probefahrt mit beladener Box: Ein Boxrad lenkt sich anders als ein normales Rad, und nach einigen Minuten fühlt es sich vertraut an.</p>`; },
  },
  en: {
    slug: 'urban-arrow-family', nav: 'Urban Arrow Family', card: 'Box bike for up to three children: price, motor, weight and company bike cost.',
    title: 'Urban Arrow Family Germany 2026: Price, Specs, Company Bike',
    description: 'Urban Arrow Family in Germany: price, Bosch motor, battery, weight and permissible total weight per the maker, with photo, and its net company bike cost.',
    h1: 'Urban Arrow Family: the box bike for three children',
    h2: 'The Urban Arrow Family in daily use: what the figures say',
    intro: 'The Urban Arrow Family is a box bike for up to three children. Enter your salary to see what it costs net as a company bike, with the manufacturer’s figures below.',
    resume: (H) => { const m = M(H); return `The Urban Arrow Family is a Dutch long-john cargo bike with a large box in front of the handlebar that, according to the manufacturer, seats up to three children, the youngest in an infant car seat adapter. On the German website it costs from ${H.eur(m.preis_ab)}. It is powered by the Bosch Performance Line with ${H.num(m.nm)} newton metres and, in the base specification, a ${H.num(m.wh[0])} Wh battery; gears are stepless through an Enviolo hub, which makes pulling away at lights with a full box easier. The bike itself weighs ${H.num(m.gewicht)} kilograms according to the manufacturer, and its permissible total weight is ${H.num(m.zgg)} kilograms. That leaves a large margin for rider, children and shopping. As a company bike the Family costs about ${H.eur(r(H).monat)} net a month on ${H.eur(H.P.exemple.valeurs.brutto)} gross, if the rate stands in the same ratio to the price as in this website’s example.`; },
    faqs: (H) => [
      { q: 'How many children fit in the Urban Arrow Family?', a: 'According to the manufacturer up to three, on a bench in the box plus an extra bench. For babies there is an adapter for an infant car seat. The permissible total weight remains decisive: bike, rider, children, seats and shopping together must stay below it.' },
      { q: 'How far does the Urban Arrow Family go on one charge?', a: 'Urban Arrow states an average range on its website; in practice it depends on load, assistance level, gradient and temperature. With a full box and lots of stop-and-go in town it is shorter than with an empty bike on a flat route. After a few rides, plan with your own consumption.' },
      { q: 'Does the Urban Arrow Family fit through a normal door?', a: 'According to the manufacturer the bike is much longer than a normal bicycle and as wide as its box. Measure door, hallway and parking space before buying. Many families park it in a courtyard or garage; check whether your landlord allows it.' },
      { q: 'Can I get a grant for the Urban Arrow Family?', a: `The federal e-cargo bike grant applies only to businesses, freelancers and public bodies and requires a permissible total weight of at least ${H.num(H.P.foerderung.bafa_zgg_min)} kilograms, which the Family meets. Private buyers depend on schemes from their state or city. For employees a company bike is often cheaper.` },
    ],
    body: (H) => { const m = M(H), d = r(H); return `<h2>Worked out as a company bike</h2>
<p>At a list price of ${H.eur(m.preis_ab)} the monthly taxable benefit is ${H.eur(d.vorteil)}. With a rate of ${H.eur(d.umwandlung)} a month, the example person’s net pay falls by ${H.eur(d.monat)}; over ${H.num(d.laufzeit)} months with the buy-out she pays ${H.eur(d.leasingGesamt)} instead of ${H.eur(d.kauf)}. The calculator above shows the figure for your salary.</p>
<h2>Who it suits</h2>
<p>The Family is built for families with small children who want to make daily trips to nursery, school and the shops by bike. If you carry loads only now and then or have little parking space, a longtail such as the ${H.a('tern-gsd', 'Tern GSD')} often suits better. Test-ride both designs with your children.</p>
<h2>What to settle before buying</h2>
<p>Ask about the price of the rain cover, infant seat adapter and extra bench, as they come on top of the base price. Check which battery sizes are available and whether a larger battery is needed for your routes. And take a test ride with a loaded box: a box bike steers differently from a normal bike, and after a few minutes it feels familiar.</p>`; },
  },
});
