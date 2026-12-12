import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de', V = H.P.exemple.valeurs;
  return H.table(de ? ['Diebstahl nach', 'Neuwert', `Zeitwert bei ${H.num(V.zeitwert_verlust)} % Verlust im Jahr`, 'Lücke'] : ['Theft after', 'New value', `Current value at ${H.num(V.zeitwert_verlust)}% loss a year`, 'Gap'],
    [1, 2, 3, 4, 5].map((j) => { const z = H.M.zeitwert(V.upe, V.zeitwert_verlust, j); return [de ? `${j} ${j === 1 ? 'Jahr' : 'Jahren'}` : `${j} ${j === 1 ? 'year' : 'years'}`, H.eur(V.upe), H.eur(z), H.eur(V.upe - z)]; }),
    de ? `Rad mit ${H.eur(V.upe)} Kaufpreis; der jährliche Wertverlust ist eine Annahme, maßgeblich sind die Bedingungen Ihres Versicherers.` : `Bike bought for ${H.eur(V.upe)}; the yearly loss in value is an assumption, your insurer’s terms are what count.`,
    ['l', 'r', 'r', 'r']);
};
export default defineGuide({
  id: 'e-bike-versicherung', group: 'kaufen', order: 40, mini: 'zeitwert',
  sources: ['fzv_4', 'fzv_52', 'stvg_1'],
  related: ['s-pedelec', 'e-bike-gebraucht', 'dienstrad-rechner', 'pedelec'],
  de: {
    slug: 'e-bike-versicherung', nav: 'E-Bike-Versicherung', card: 'Neuwert oder Zeitwert, Hausrat oder eigene Police, und die Pflicht beim S-Pedelec.',
    title: 'E-Bike-Versicherung 2026: Neuwert, Zeitwert, Pflicht',
    description: 'E-Bike-Versicherung: wann die Hausrat reicht, was Neuwert und Zeitwert nach einem Diebstahl ausmachen und warum ein S-Pedelec ein Kennzeichen braucht.',
    h1: 'E-Bike-Versicherung: was Sie nach einem Diebstahl bekommen',
    h2: 'Die E-Bike-Versicherung: Neuwert gegen Zeitwert',
    intro: 'Eine E-Bike-Versicherung ist für ein Pedelec freiwillig, für ein S-Pedelec Pflicht. Geben Sie Kaufpreis und Alter ein: Sie sehen, was ein Vertrag mit Zeitwert nach einem Diebstahl noch zahlt.',
    resume: (H) => { const V = H.P.exemple.valeurs, z = H.M.zeitwert(V.upe, V.zeitwert_verlust, V['zeitwert.jahre']); return `Ein Pedelec bis ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h ist rechtlich ein Fahrrad und braucht keine Pflichtversicherung. Schäden, die Sie anderen zufügen, deckt Ihre private Haftpflicht, wenn Sie eine haben. Gegen Diebstahl hilft eine Hausratversicherung, die Fahrräder oft nur mit einer Zusatzklausel und bis zu einer Höchstsumme einschließt, oder eine eigene E-Bike-Versicherung, die manchmal auch Akku, Vandalismus und Verschleiß abdeckt. Entscheidend ist, ob der Vertrag den Neuwert ersetzt oder nur den Zeitwert: Bei einem Rad für ${H.eur(V.upe)}, das nach ${H.num(V['zeitwert.jahre'])} Jahren gestohlen wird, zahlt ein Zeitwertvertrag bei ${H.num(V.zeitwert_verlust)} % Wertverlust im Jahr nur noch ${H.eur(z)}. Ein S-Pedelec ist dagegen ein Kraftfahrzeug: Ohne Versicherungskennzeichen, das jedes Verkehrsjahr ab dem 1. März neu ausgegeben wird, darf es nicht auf öffentliche Straßen. Der Rechner zeigt die Lücke für Ihr Rad.`; },
    faqs: (H) => [
      { q: 'Ist mein E-Bike über die Hausratversicherung versichert?', a: 'Oft nur, wenn eine Fahrradklausel vereinbart ist, und dann meist bis zu einem Prozentsatz der Versicherungssumme. Manche Verträge decken einen Diebstahl nur aus verschlossenen Räumen oder nicht nachts im Freien. Lesen Sie Ihre Bedingungen und fragen Sie, ob der Akku mitversichert ist und ob der Neuwert ersetzt wird.' },
      { q: 'Brauche ich für ein Dienstrad eine eigene Versicherung?', a: 'Beim Dienstrad-Leasing ist häufig ein Versicherungspaket in der Rate enthalten, mit Diebstahlschutz und oft auch Reparaturen. Prüfen Sie im Vertrag, ob es enthalten ist, welche Schlösser vorgeschrieben sind und wer im Schadensfall die Selbstbeteiligung zahlt. Fehlt die Versicherung, haften Sie unter Umständen für die Restraten.' },
      { q: 'Muss ich mein S-Pedelec versichern?', a: 'Ja. Ein S-Pedelec ist ein Kleinkraftrad und braucht nach der Fahrzeug-Zulassungsverordnung ein Versicherungskennzeichen. Es gilt ein Verkehrsjahr, vom 1. März bis Ende Februar, und kommt mit einer Bescheinigung vom Versicherer. Wer ohne gültiges Kennzeichen fährt, fährt ohne Versicherungsschutz. Das Kennzeichen wird am Rad hinten angebracht.' },
      { q: 'Was zahlt die Versicherung, wenn nur der Akku gestohlen wird?', a: 'Das hängt am Vertrag. Manche E-Bike-Policen nennen den Akku ausdrücklich, andere nur das ganze Rad. Bei der Hausrat ist der Akku als Teil des Rads oft mitversichert, wenn das Rad selbst versichert ist. Fragen Sie vor dem Abschluss und nehmen Sie den Akku beim Abstellen in der Stadt mit, wenn es geht.' },
    ],
    body: (H) => `<h2>Wie schnell die Lücke wächst</h2>
${tabelle(H)}
<p>Der Unterschied zwischen Neuwert und Zeitwert wächst jedes Jahr. Wer ein teures Rad mehrere Jahre fährt, verliert mit einem Zeitwertvertrag nach einem Diebstahl einen großen Teil des Kaufpreises. Wie stark ein Versicherer abschreibt, steht in den Bedingungen, oft als Tabelle nach Alter; tragen Sie den Wert im Rechner ein.</p>
<h2>Worauf Sie im Vertrag achten</h2>
<p>Gilt der Schutz auch nachts im Freien, oder nur in verschlossenen Räumen? Welche Schlösser schreibt der Versicherer vor? Sind Akku, Ladegerät und Zubehör eingeschlossen? Gibt es eine Selbstbeteiligung? Werden Verschleiß, Unfall- und Sturzschäden ersetzt, oder nur Diebstahl? Und gilt der Schutz auch im Ausland, etwa auf einer Radreise?</p>
<h2>Haftpflicht nicht vergessen</h2>
<p>Unabhängig vom Diebstahlschutz zählt die Haftpflicht. Beim Pedelec trägt sie Ihre private Haftpflichtversicherung, beim S-Pedelec die Kfz-Haftpflicht hinter dem Versicherungskennzeichen. Ohne Haftpflicht haften Sie für Schäden an anderen mit Ihrem Vermögen.</p>`,
  },
  en: {
    slug: 'e-bike-insurance', nav: 'E-bike insurance', card: 'New value or current value, household or dedicated cover, and the S-Pedelec rule.',
    title: 'E-Bike Insurance Germany 2026: New Value, Current Value',
    description: 'E-bike insurance in Germany: when household cover is enough, what new and current value mean after a theft, and why an S-Pedelec needs an insurance plate.',
    h1: 'E-bike insurance: what you get after a theft',
    h2: 'E-bike insurance in Germany: new value against current value',
    intro: 'E-bike insurance is optional for a Pedelec and compulsory for an S-Pedelec. Enter the purchase price and age to see what a current-value policy still pays after a theft.',
    resume: (H) => { const V = H.P.exemple.valeurs, z = H.M.zeitwert(V.upe, V.zeitwert_verlust, V['zeitwert.jahre']); return `A Pedelec up to ${H.num(H.P.recht.pedelec_abschalt_kmh)} km/h is legally a bicycle and needs no compulsory insurance. Damage you cause to others is covered by your personal liability insurance, if you have it. Against theft you can rely on household insurance, which often includes bicycles only with an extra clause and up to a limit, or on a dedicated e-bike policy that sometimes also covers the battery, vandalism and wear. What matters is whether the policy pays the new value or only the current value: for a ${H.eur(V.upe)} bike stolen after ${H.num(V['zeitwert.jahre'])} years, a current-value policy with a ${H.num(V.zeitwert_verlust)}% loss a year pays only ${H.eur(z)}. An S-Pedelec, on the other hand, is a motor vehicle: without an insurance plate, issued afresh for each traffic year from 1 March, it may not go on public roads.`; },
    faqs: (H) => [
      { q: 'Is my e-bike covered by household insurance in Germany?', a: 'Often only if a bicycle clause has been agreed, and then usually up to a percentage of the sum insured. Some policies cover theft only from locked rooms, or not outdoors at night. Read your terms and ask whether the battery is included and whether the new value is paid.' },
      { q: 'Do I need separate insurance for a company bike?', a: 'Company bike leases often include an insurance package in the rate, with theft cover and often repairs. Check the contract to see whether it is included, which locks are required and who pays the excess after a claim. Without insurance you may be liable for the remaining rates.' },
      { q: 'Do I have to insure my S-Pedelec?', a: 'Yes. An S-Pedelec is a small motorcycle and under the Vehicle Registration Regulations needs an insurance plate. It is valid for one traffic year, from 1 March to the end of February, and comes with a certificate from the insurer. Riding without a valid plate means riding without insurance cover.' },
      { q: 'What does insurance pay if only the battery is stolen?', a: 'That depends on the policy. Some e-bike policies name the battery explicitly, others only the whole bike. Under household insurance the battery is often covered as part of the bike if the bike itself is insured. Ask before signing, and take the battery with you when parking in town if you can.' },
    ],
    body: (H) => `<h2>How fast the gap grows</h2>
${tabelle(H)}
<p>The difference between new value and current value grows every year. If you ride an expensive bike for several years, a current-value policy leaves you with a large part of the purchase price lost after a theft. How much an insurer deducts is in the terms, often as a table by age; enter the figure in the calculator.</p>
<h2>What to check in the policy</h2>
<p>Does cover apply outdoors at night, or only in locked rooms? Which locks does the insurer require? Are battery, charger and accessories included? Is there an excess? Are wear, accident and fall damage paid, or only theft? And does cover apply abroad, on a cycling holiday for example?</p>
<h2>Do not forget liability</h2>
<p>Apart from theft cover, liability matters. For a Pedelec your personal liability insurance carries it, for an S-Pedelec the motor liability insurance behind the plate. Without liability cover you are personally liable for damage to others.</p>`,
  },
});
