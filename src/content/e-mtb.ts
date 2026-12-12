import { defineGuide } from '../lib/guide-types';
import { familien, modelle, spanneFam } from './_tabellen';
export default defineGuide({
  id: 'e-mtb', group: 'typen', order: 10, mini: 'finder', outil: { kat: 4 }, locked: ['kat'],
  sources: ['marke_haibike', 'marke_cube', 'bosch_drive_units', 'hersteller_specialized_turbo_levo_4'],
  related: ['haibike', 'cube-e-bike', 'bosch-e-bike', 'e-bike-akku'],
  de: {
    slug: 'e-mtb', nav: 'E-MTB', card: 'E-Mountainbikes: Reihen, Preise, Motoren und Federweg, nach Datenblatt.',
    title: 'E-MTB 2026: Reihen, Preise und Motoren im Vergleich',
    description: 'E-MTB 2026: alle E-Mountainbike-Reihen von Haibike, Cube, Riese & Müller und Co. mit Herstellerpreis, Motor und Akku, dazu Hardtail oder Fully für Ihr Gelände.',
    h1: 'E-MTB: welches E-Mountainbike für Ihr Gelände?',
    h2: 'E-MTB-Reihen der großen Marken: Preise und Antriebe',
    intro: 'Ein E-MTB unterscheidet sich vom Trekkingrad durch Federweg, Reifen und Drehmoment. Geben Sie Budget und Gewicht ein: Sie sehen die E-Mountainbikes mit Datenblatt, die passen.',
    resume: (H) => { const s = spanneFam(H, undefined, 'emtb'); return `Ein E-MTB, also ein elektrisch unterstütztes Mountainbike, ist rechtlich ein Pedelec wie jedes andere: höchstens ${H.num(H.P.recht.pedelec_leistung_w)} Watt Nenndauerleistung, Unterstützung bis ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h. Was es ausmacht, sind Federung, Geometrie und ein Motor mit viel Drehmoment für steile Anstiege. Hardtails haben nur eine Federgabel, sind leichter und günstiger und reichen für Forstwege und leichte Trails. Fullys federn auch hinten und sind für ruppiges Gelände gebaut. Die ${H.num(s.n)} E-MTB-Reihen, die wir bei Haibike, Cube, Riese & Müller, Kalkhoff und Gazelle gelesen haben, kosten laut Hersteller von ${H.eur(s.von)} bis ${H.eur(s.bis)}. Beim Akku setzen viele Reihen auf große Kapazitäten, weil Höhenmeter Energie kosten. Für Waldwege gilt in den meisten Ländern dasselbe wie für Fahrräder; achten Sie auf die Regeln Ihres Bundeslands und auf gesperrte Wege. Der Rechner zeigt die Modelle mit Datenblatt.`; },
    faqs: (H) => [
      { q: 'Hardtail oder Fully: welches E-MTB brauche ich?', a: 'Für Forstwege, Schotter und gelegentliche leichte Trails reicht ein Hardtail: Es ist leichter, günstiger und braucht weniger Wartung. Wer regelmäßig wurzelige, steinige Abfahrten fährt, ist mit einem Fully sicherer und bequemer unterwegs. Ein Fully kostet bei gleichem Motor und Akku spürbar mehr und wiegt mehr.' },
      { q: 'Wie viel Drehmoment braucht ein E-MTB?', a: `Steile Anstiege und technische Passagen profitieren von viel Drehmoment; die aktuellen Bosch-Mittelmotoren für E-MTBs liegen laut Hersteller bei bis zu ${H.num(Math.max(...H.M.BOSCH.filter((m) => m.kmh <= 25).map((m) => m.nm)))} Newtonmeter. Leichte E-MTBs mit kleineren Motoren fahren sich natürlicher und wiegen weniger, unterstützen aber am steilen Hang weniger. Probefahren am Berg zeigt den Unterschied.` },
      { q: 'Darf ich mit dem E-MTB im Wald fahren?', a: 'Ein Pedelec gilt wie ein Fahrrad, also gelten die Regeln der Landeswaldgesetze für Radfahrer. Viele Länder erlauben das Radfahren auf Wegen, manche schränken schmale Pfade ein. Ein S-Pedelec ist dagegen ein Kraftfahrzeug und hat auf Waldwegen in der Regel nichts zu suchen.' },
      { q: 'Wie weit komme ich mit einem E-MTB?', a: 'Im Gelände sinkt die Reichweite deutlich, weil Höhenmeter, grobe Reifen und hohe Unterstützungsstufen viel Energie kosten. Rechnen Sie für Ihre Hausrunde mit dem tatsächlichen Verbrauch nach einigen Fahrten. Für lange Touren bieten einige Systeme einen zweiten Akku oder einen Range Extender an.' },
    ],
    body: (H) => `<h2>E-MTB-Reihen der Hersteller</h2>
${familien(H, { kategorie: 'emtb' })}
<h2>E-MTBs mit Datenblatt auf dieser Website</h2>
${modelle(H, 'emtb')}
<h2>Worauf es beim E-MTB ankommt</h2>
<p>Neben Motor und Akku zählen Federweg, Laufradgröße und Bremsen. Mehr Federweg schluckt grobe Schläge, macht das Rad aber schwerer und träger bergauf. Große Laufräder rollen besser über Hindernisse, kleinere hinten machen das Rad wendiger; manche Modelle mischen beides. Vierkolbenbremsen mit großen Scheiben sind bei schweren E-MTBs Standard. Prüfen Sie außerdem das zulässige Gesamtgewicht, denn mit Rucksack und Ausrüstung ist es schnell erreicht.</p>
<h2>Ein E-MTB als Dienstrad</h2>
<p>E-MTBs sind teuer, und gerade deshalb lohnt sich das Dienstrad: Die Ersparnis wächst mit der Rate. Der Dienstrad-Rechner zeigt, was ein E-MTB über Ihren Arbeitgeber netto kostet.</p>`,
  },
  en: {
    slug: 'electric-mountain-bike', nav: 'e-MTB', card: 'Electric mountain bikes: lines, prices, motors and travel, from data sheets.',
    title: 'Electric Mountain Bike Germany 2026: Lines, Prices, Motors',
    description: 'Electric mountain bikes in Germany 2026: every e-MTB line from Haibike, Cube and others with maker price, motor and battery, plus hardtail or full suspension.',
    h1: 'Electric mountain bikes: which e-MTB for your terrain?',
    h2: 'Electric mountain bike lines from the big brands: prices and motors',
    intro: 'An electric mountain bike differs from a trekking bike in suspension, tyres and torque. Enter your budget and weight to see the e-MTBs with a data sheet that fit.',
    resume: (H) => { const s = spanneFam(H, undefined, 'emtb'); return `An electric mountain bike is legally a Pedelec like any other: at most ${H.num(H.P.recht.pedelec_leistung_w)} watts of rated continuous power and assistance up to ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h. What sets it apart is suspension, geometry and a motor with plenty of torque for steep climbs. Hardtails have only a suspension fork, are lighter and cheaper, and suit forest roads and easy trails. Full-suspension bikes also have rear suspension and are built for rough ground. The ${H.num(s.n)} e-MTB lines we read at Haibike, Cube, Riese & Müller, Kalkhoff and Gazelle cost from ${H.eur(s.von)} to ${H.eur(s.bis)} according to the manufacturers. Many lines use large batteries, because climbing costs energy. On forest tracks most German states apply the same rules as for bicycles; check your state’s rules and closed paths.`; },
    faqs: (H) => [
      { q: 'Hardtail or full suspension: which e-MTB do I need?', a: 'For forest roads, gravel and the occasional easy trail a hardtail is enough: it is lighter, cheaper and needs less maintenance. If you regularly ride rooty, rocky descents, a full-suspension bike is safer and more comfortable. With the same motor and battery it costs noticeably more and weighs more.' },
      { q: 'How much torque does an e-MTB need?', a: `Steep climbs and technical sections benefit from high torque; current Bosch mid-drive motors for e-MTBs reach up to ${H.num(Math.max(...H.M.BOSCH.filter((m) => m.kmh <= 25).map((m) => m.nm)))} newton metres according to the manufacturer. Light e-MTBs with smaller motors ride more naturally and weigh less but help less on steep slopes. A test ride on a hill shows the difference.` },
      { q: 'May I ride an e-MTB in German forests?', a: 'A Pedelec counts as a bicycle, so the state forest laws for cyclists apply. Many states allow cycling on tracks; some restrict narrow paths. An S-Pedelec, by contrast, is a motor vehicle and generally has no place on forest tracks.' },
      { q: 'How far can I ride on an e-MTB?', a: 'Off-road, range drops markedly, because climbing, knobbly tyres and high assistance use a lot of energy. Plan your usual loop using your actual consumption after a few rides. For long tours some systems offer a second battery or a range extender.' },
    ],
    body: (H) => `<h2>The manufacturers’ e-MTB lines</h2>
${familien(H, { kategorie: 'emtb' })}
<h2>E-MTBs with a data sheet on this website</h2>
${modelle(H, 'emtb')}
<h2>What matters on an e-MTB</h2>
<p>Besides motor and battery, suspension travel, wheel size and brakes count. More travel absorbs big hits but makes the bike heavier and slower uphill. Large wheels roll over obstacles better, a smaller rear wheel makes the bike nimbler, and some models mix both. Four-piston brakes with large rotors are standard on heavy e-MTBs. Check the permissible total weight too, because with a backpack and kit it is reached quickly.</p>
<h2>An e-MTB as a company bike</h2>
<p>E-MTBs are expensive, which is exactly why a company bike pays: the saving grows with the rate. The company bike calculator shows what an e-MTB costs you net through your employer.</p>`,
  },
});
