import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const pflichten = (H: Helpers) => {
  const de = H.lang === 'de', R = H.P.recht, w = H.M.naechsterKennzeichenwechsel(H.today);
  return H.table(
    de ? ['Pflicht', 'Was gilt', 'Rechtsgrundlage'] : ['Obligation', 'What applies', 'Legal basis'],
    de ? [
      ['Führerschein', 'Klasse AM; im Autoführerschein Klasse B enthalten', '§ 6 FeV'],
      ['Mindestalter', `${H.num(R.am_mindestalter)} Jahre, bis ${H.num(R.am_inland_bis_alter)} nur in Deutschland`, '§ 10 FeV'],
      ['Zulassung', 'zulassungsfrei, aber Versicherungskennzeichen', '§ 3, § 4 FZV'],
      ['Versicherungskennzeichen', `jedes Verkehrsjahr neu, nächstes ab ${H.date(w)}`, '§ 52 FZV'],
      ['Helm', 'geeigneter Schutzhelm', '§ 21a Abs. 2 StVO'],
      ['Radweg', 'nicht erlaubt (kein E-Bike im Sinne der StVO)', '§ 2 Abs. 4, § 39 Abs. 7 StVO'],
    ] : [
      ['Licence', 'class AM; included in a class B car licence', 'section 6 FeV'],
      ['Minimum age', `${H.num(R.am_mindestalter)}, only in Germany until ${H.num(R.am_inland_bis_alter)}`, 'section 10 FeV'],
      ['Registration', 'exempt, but needs an insurance plate', 'sections 3 and 4 FZV'],
      ['Insurance plate', `new for each traffic year, next from ${H.date(w)}`, 'section 52 FZV'],
      ['Helmet', 'suitable protective helmet', 'section 21a(2) StVO'],
      ['Cycle path', 'not allowed (not an e-bike under the StVO)', 'sections 2(4) and 39(7) StVO'],
    ],
    de ? 'Gelesen auf gesetze-im-internet.de.' : 'Read on gesetze-im-internet.de, the federal law portal.',
    ['l', 'l', 'l']);
};
export default defineGuide({
  id: 's-pedelec', group: 'regeln', order: 20, mini: 'spedelec',
  sources: ['fev_6', 'fev_10', 'fzv_3', 'fzv_4', 'fzv_52', 'stvo_21a', 'stvo_2', 'stvo_39', 'erlass_fahrrad_2020', 'huk_spedelec'],
  related: ['pedelec', 'e-bike-versicherung', 'dienstrad-rechner', 'e-bike-akku'],
  de: {
    slug: 's-pedelec', nav: 'S-Pedelec', card: 'Führerschein, Alter, Kennzeichen, Helm und Radweg: was für 45 km/h gilt.',
    title: 'S-Pedelec 2026: Führerschein, Kennzeichen, Helm, Radweg',
    description: 'S-Pedelec bis 45 km/h: Führerschein, Mindestalter, Versicherungskennzeichen, Helm und Radwegverbot. Prüfen Sie mit Alter und Führerschein, ob Sie dürfen.',
    h1: 'S-Pedelec: was Sie für 45 km/h brauchen',
    h2: 'S-Pedelec im Straßenverkehr: die sechs Pflichten',
    intro: 'Ein S-Pedelec unterstützt bis 45 km/h und ist damit ein Kleinkraftrad. Geben Sie Alter und Führerschein ein: Sie sehen, ob Sie fahren dürfen und was Sie vorher erledigen müssen.',
    resume: (H) => { const R = H.P.recht; return `Ein S-Pedelec, auch Speed-Pedelec, unterstützt das Treten bis ${H.num(R.spedelec_kmh)} km/h. Damit fällt es aus der Fahrraddefinition des § 1 Abs. 3 StVG heraus und gilt als Kleinkraftrad der Klasse L1e-B. Daraus folgen sechs Pflichten. Sie brauchen die Fahrerlaubnis der Klasse AM, die in jedem Autoführerschein der Klasse B enthalten ist; das Mindestalter beträgt nach § 10 FeV ${H.num(R.am_mindestalter)} Jahre, bis zum ${H.num(R.am_inland_bis_alter)}. Geburtstag gilt die Erlaubnis nur in Deutschland. Das Rad ist zulassungsfrei, braucht aber ein Versicherungskennzeichen, das jedes Jahr zum 1. März wechselt, weil das Verkehrsjahr dann beginnt. Ein geeigneter Schutzhelm ist Pflicht, da die Helmregel der StVO für Krafträder über ${H.num(R.helm_ab_kmh)} km/h gilt. Und Radwege sind tabu: Die Ausnahme für Mofas und E-Bikes erfasst nach § 39 Abs. 7 StVO nur Fahrzeuge bis ${H.num(R.pedelec_abschalt_kmh)} km/h.`; },
    faqs: (H) => [
      { q: 'Reicht mein Autoführerschein für ein S-Pedelec?', a: 'Ja. Nach § 6 Abs. 3 FeV schließt die Klasse B die Klasse AM ein, und AM ist die Klasse für leichte zweirädrige Kraftfahrzeuge der Klasse L1e-B, zu denen S-Pedelecs gehören. Eine eigene Prüfung brauchen Sie nicht. Wer keinen Autoführerschein hat, macht die Klasse AM in der Fahrschule mit Theorie und Praxis.' },
      { q: 'Was kostet das Versicherungskennzeichen für ein S-Pedelec?', a: 'Das hängt vom Versicherer ab und wird nicht amtlich festgelegt; Preise vergleichen Sie direkt bei den Anbietern. Fest steht nach § 52 FZV nur, dass das Kennzeichen mit Bescheinigung vom Versicherer kommt und mit Ende Februar ungültig wird. Ohne gültiges Kennzeichen ist jede Fahrt auf öffentlichen Straßen verboten.' },
      { q: 'Darf ich mit dem S-Pedelec einen Kinderanhänger ziehen?', a: 'Das legt die Betriebserlaubnis Ihres Modells fest, nicht eine allgemeine Regel: Ob Anhänger oder Kindersitz erlaubt sind, steht in den Unterlagen des Herstellers. Schauen Sie in die Übereinstimmungsbescheinigung und die Anleitung, bevor Sie etwas montieren. Ohne Freigabe erlischt die Betriebserlaubnis, und damit der Versicherungsschutz.' },
      { q: 'Ist ein S-Pedelec als Dienstrad steuerlich günstig?', a: 'Weniger als ein Pedelec. Die Ländererlasse ordnen es als Kraftfahrzeug ein: Es wird wie ein Dienstwagen nach der 1-%-Regel bewertet, bei einem reinen Elektrofahrzeug mit einem Viertel der Bemessungsgrundlage, und dazu kommen die Fahrten zwischen Wohnung und Arbeit. Die Steuerbefreiung des § 3 Nr. 37 EStG gilt für Kraftfahrzeuge nicht.' },
    ],
    body: (H) => `<h2>Die Pflichten auf einen Blick</h2>
${pflichten(H)}
<h2>Fahrbahn statt Radweg</h2>
<p>Im Alltag ist das Radwegverbot die Regel, die am meisten ändert. Mit dem S-Pedelec fahren Sie auf der Fahrbahn, auch neben einem benutzungspflichtigen Radweg, und außerorts nicht auf einem gemeinsamen Geh- und Radweg. Achten Sie trotzdem auf die Beschilderung vor Ort: Zusatzzeichen gehen der allgemeinen Regel vor.</p>
<h2>Kauf und Umbau</h2>
<p>Kaufen Sie ein S-Pedelec nur mit Übereinstimmungsbescheinigung des Herstellers: Sie ist die Grundlage für das Versicherungskennzeichen. Reifen, Lenker, Beleuchtung oder Gepäckträger dürfen Sie nur gegen Teile tauschen, die für Ihr Modell freigegeben sind.</p>
<h2>Was sich ab März ändert</h2>
<p>Das Versicherungskennzeichen gilt ein Verkehrsjahr, vom 1. März bis Ende Februar. Wer im Winter kauft, braucht im März schon das nächste Kennzeichen. Planen Sie den Wechsel ein und bewahren Sie die Bescheinigung des Versicherers auf.</p>`,
  },
  en: {
    slug: 's-pedelec-germany', nav: 'S-Pedelec rules', card: 'Licence, age, plate, helmet and cycle paths: what applies at 45 km/h.',
    title: 'S-Pedelec Germany 2026: Licence, Plate, Helmet, Cycle Path',
    description: 'S-Pedelec up to 45 km/h in Germany: licence, minimum age, insurance plate, helmet and the cycle path ban. Check with your age and licence whether you may ride.',
    h1: 'S-Pedelec in Germany: what you need for 45 km/h',
    h2: 'The S-Pedelec on German roads: six obligations',
    intro: 'An S-Pedelec assists up to 45 km/h, which makes it a small motorcycle in German law. Enter your age and licence to see whether you may ride and what to sort out first.',
    resume: (H) => { const R = H.P.recht; return `An S-Pedelec, or speed pedelec, assists your pedalling up to ${H.num(R.spedelec_kmh)} km/h. That takes it outside the bicycle definition in section 1(3) of the Road Traffic Act: it is a small motorcycle of class L1e-B. Six obligations follow. You need a class AM licence, which is included in every class B car licence; the minimum age under section 10 of the Driving Licence Regulations is ${H.num(R.am_mindestalter)}, and until your ${H.num(R.am_inland_bis_alter)}th birthday the licence is valid only in Germany. The bike needs no registration but does need an insurance plate, which changes every year on 1 March when the traffic year begins. A suitable helmet is compulsory, because the helmet rule covers motorcycles above ${H.num(R.helm_ab_kmh)} km/h. And cycle paths are off limits: the exception for mopeds and e-bikes covers, under section 39(7) of the road traffic regulations, only vehicles up to ${H.num(R.pedelec_abschalt_kmh)} km/h.`; },
    faqs: (H) => [
      { q: 'Is my car driving licence enough for an S-Pedelec?', a: 'Yes. Under section 6(3) of the Driving Licence Regulations class B includes class AM, the class for light two-wheeled vehicles of category L1e-B, which covers S-Pedelecs. No extra test is needed. If you have no car licence, you take class AM at a driving school, with a theory and a practical test.' },
      { q: 'How much does an S-Pedelec insurance plate cost?', a: 'That depends on the insurer and is not set officially, so compare prices directly with providers. What section 52 of the Vehicle Registration Regulations does fix is that the insurer issues the plate with a certificate and that it expires at the end of February. Without a valid plate, riding on public roads is not allowed.' },
      { q: 'May I tow a child trailer with an S-Pedelec?', a: 'That depends on your model’s type approval, not a general rule: whether a trailer or child seat is allowed is stated in the manufacturer’s documents. Check the certificate of conformity and the manual before fitting anything. Without approval, the type approval lapses, and with it your insurance cover.' },
      { q: 'Is an S-Pedelec tax-efficient as a company bike?', a: 'Less so than a Pedelec. The state tax decrees treat it as a motor vehicle: it is valued like a company car under the 1% rule, with a quarter of the base for a pure electric vehicle, plus the trips between home and work. The exemption in section 3 no. 37 of the Income Tax Act does not apply to motor vehicles.' },
    ],
    body: (H) => `<h2>The obligations at a glance</h2>
${pflichten(H)}
<h2>The road, not the cycle path</h2>
<p>In daily riding the cycle path ban changes the most. On an S-Pedelec you ride on the carriageway, even next to a compulsory cycle path, and outside towns not on a shared footpath and cycle path. Still watch the local signs: additional signs take precedence over the general rule.</p>
<h2>Buying and modifying</h2>
<p>Buy an S-Pedelec only with the manufacturer’s certificate of conformity, which you need to get the insurance plate. Tyres, handlebars, lights or racks may only be swapped for parts approved for your model.</p>
<h2>What changes every March</h2>
<p>The insurance plate is valid for one traffic year, from 1 March to the end of February. If you buy in winter, you will need the next plate in March already. Plan for the change and keep the insurer’s certificate safe.</p>`,
  },
});
