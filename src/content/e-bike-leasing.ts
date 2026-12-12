import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const vergleich = (H: Helpers) => {
  const V = H.P.exemple.valeurs, p = { brutto: V.brutto, stkl: V.stkl, kinder: V.kinder, kirche: V.kirche, kvzusatz: V.kvzusatz, sachsen: V.sachsen };
  const base = { upe: V.upe, rate: V.rate, uebernahme: V.uebernahme, laufzeit: V.laufzeit };
  return { umw: H.M.dienstrad(p, { ...base, zuschuss: 0 }), halb: H.M.dienstrad(p, { ...base, zuschuss: V.rate / 2 }), frei: H.M.dienstrad(p, { ...base, zuschuss: 0, steuerfrei: 1 }) };
};
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de', v = vergleich(H), V = H.P.exemple.valeurs;
  return H.table(
    de ? ['Modell', 'Geldwerter Vorteil', 'Netto weniger im Monat', 'Über die Laufzeit'] : ['Model', 'Taxable benefit', 'Net pay falls by', 'Over the term'],
    [
      [de ? 'Gehaltsumwandlung, ganze Rate' : 'Salary sacrifice, whole rate', H.eur(v.umw.vorteil), H.eur(v.umw.monat), H.eur(v.umw.monat * V.laufzeit)],
      [de ? 'Umwandlung mit halbem Zuschuss' : 'Salary sacrifice, half paid by employer', H.eur(v.halb.vorteil), H.eur(v.halb.monat), H.eur(v.halb.monat * V.laufzeit)],
      [de ? 'Arbeitgeber zahlt alles zusätzlich' : 'Employer pays everything on top', H.eur(v.frei.vorteil), H.eur(v.frei.monat), H.eur(v.frei.monat * V.laufzeit)],
    ],
    de ? `Rad mit ${H.eur(V.upe)} UVP, Rate ${H.eur(V.rate)}, ${H.eur(V.brutto)} brutto, Steuerklasse I; ohne Übernahmepreis.` : `Bike with a ${H.eur(V.upe)} list price, rate ${H.eur(V.rate)}, ${H.eur(V.brutto)} gross, tax class I; buy-out not included.`,
    ['l', 'r', 'r', 'r']);
};
export default defineGuide({
  id: 'e-bike-leasing', group: 'dienstrad', order: 20, mini: 'steuerfrei',
  sources: ['estg_3', 'estg_52', 'erlass_fahrrad_2020', 'estg_6'],
  related: ['dienstrad-rechner', 's-pedelec', 'e-bike-kaufen', 'e-bike-versicherung'],
  de: {
    slug: 'e-bike-leasing', nav: 'E-Bike-Leasing', card: 'Umwandlung, Zuschuss oder steuerfrei obendrauf: die drei Modelle im Vergleich.',
    title: 'E-Bike-Leasing 2026: Umwandlung, Zuschuss oder steuerfrei',
    description: 'E-Bike-Leasing über den Arbeitgeber 2026: Gehaltsumwandlung, Arbeitgeberzuschuss oder steuerfreies Rad nach § 3 Nr. 37 EStG, mit Nettokosten im Vergleich.',
    h1: 'E-Bike-Leasing über den Arbeitgeber: welches Modell?',
    h2: 'E-Bike-Leasing in Deutschland: drei Modelle, drei Preise',
    intro: 'Beim E-Bike-Leasing über den Arbeitgeber entscheidet eine Frage über den Preis: Wandeln Sie Gehalt um, oder zahlt der Arbeitgeber die Rate zusätzlich? Der Rechner vergleicht beides.',
    resume: (H) => { const v = vergleich(H), V = H.P.exemple.valeurs; return `E-Bike-Leasing für Angestellte läuft in Deutschland fast immer als Dienstrad: Der Arbeitgeber least das Rad und überlässt es Ihnen auch privat. Steuerlich gibt es zwei Wege. Wandeln Sie einen Teil Ihres Bruttogehalts in die Rate um, versteuern Sie monatlich ein Prozent eines Viertels der Preisempfehlung, im Beispiel ${H.eur(v.umw.vorteil)}, und Ihr Netto sinkt um ${H.eur(v.umw.monat)}. Zahlt der Arbeitgeber die Rate dagegen zusätzlich zum Lohn, den er ohnehin schuldet, ist die Überlassung nach § 3 Nr. 37 EStG steuerfrei, letztmals für ${H.P.dienstrad.steuerfrei_3_37_letztmals}: Das Rad kostet Sie dann nichts. Dazwischen liegt der Zuschuss, mit dem der Arbeitgeber einen Teil der Rate übernimmt, etwa die Sozialbeiträge, die er selbst spart. Übernimmt er die Hälfte von ${H.eur(V.rate)}, sinkt Ihre Belastung auf ${H.eur(v.halb.monat)} im Monat. Welches Modell Ihr Arbeitgeber anbietet, steht im Überlassungsvertrag.`; },
    faqs: (H) => [
      { q: 'Kann ich als Privatperson ein E-Bike leasen?', a: 'Ja, einige Händler und Banken bieten Privatleasing an. Dabei zahlen Sie die Rate aus Ihrem Netto, ohne Steuer- und Abgabenvorteil, und am Ende oft einen Restwert. Rechnerisch ist das meist teurer als ein Ratenkredit über denselben Betrag, weil Versicherung und Marge in der Rate stecken. Vergleichen Sie die Summe aller Raten plus Restwert mit dem Kaufpreis.' },
      { q: 'Können Selbstständige ein E-Bike über die Firma leasen?', a: 'Ja. Für ein betriebliches Fahrrad, das kein Kraftfahrzeug ist, bleibt die private Nutzung nach § 6 Abs. 1 Nr. 4 Satz 6 EStG außer Ansatz, bis Ende 2030. Die Leasingraten sind Betriebsausgaben, wenn das Rad zum Betriebsvermögen gehört. Ein S-Pedelec ist dagegen ein Kraftfahrzeug: Dafür gilt die Bewertung wie beim Dienstwagen.' },
      { q: 'Können Rentner ein Dienstrad bekommen?', a: 'Nur wer noch Arbeitslohn bezieht, etwa aus einem Minijob oder einer Teilzeitstelle, kann ein Dienstrad über den Arbeitgeber erhalten. Bei sehr kleinem Lohn bringt die Umwandlung kaum Steuervorteil, und beim Minijob darf die Grenze nicht überschritten werden. Ein Zuschuss oder die steuerfreie Variante ist dann der einzige Weg, der wirklich spart.' },
      { q: 'Wie viele Dienstfahrräder darf ich gleichzeitig haben?', a: 'Das Gesetz begrenzt die Zahl nicht. Ob Sie ein zweites Rad bekommen, etwa für Ihren Partner, entscheiden Arbeitgeber und Leasingvertrag. Für jedes Rad gilt die Viertel-Regel getrennt, und jede Rate wird umgewandelt. Prüfen Sie, ob Ihr Gehalt nach allen Umwandlungen noch über dem Mindestlohn liegt und die Sozialversicherung nicht entfällt.' },
    ],
    body: (H) => `<h2>Die drei Modelle nebeneinander</h2>
${tabelle(H)}
<p>Die Tabelle rechnet dasselbe Rad dreimal. Beim reinen Umwandlungsmodell sparen Sie Steuer und Abgaben, zahlen aber den Großteil der Rate selbst. Jeder Euro Zuschuss senkt die Umwandlung um einen Euro, nicht um einen Nettoeuro: Deshalb wirkt ein Zuschuss stärker, als man denkt. Zahlt der Arbeitgeber alles zusätzlich, entfällt auch der geldwerte Vorteil.</p>
<h2>Was im Vertrag stehen sollte</h2>
<p>Das Dienstrad hängt an zwei Verträgen: dem Leasingvertrag zwischen Arbeitgeber und Leasinggesellschaft und dem Überlassungsvertrag mit Ihnen. Im zweiten stehen die Punkte, die Sie betreffen: Laufzeit, Höhe der Umwandlung, wer Versicherung und Inspektion zahlt, was bei Kündigung, Elternzeit oder Krankengeld passiert und zu welchem Preis Sie das Rad am Ende übernehmen können. Lassen Sie sich diesen Vertrag vor der Bestellung geben.</p>
<h2>Zusätzlich zum ohnehin geschuldeten Lohn</h2>
<p>Die Steuerfreiheit nach § 3 Nr. 37 EStG setzt voraus, dass der Arbeitgeber das Rad wirklich zusätzlich gibt: Er darf dafür kein Gehalt kürzen und keine Gehaltserhöhung streichen. Eine Gehaltsumwandlung ist genau das Gegenteil, deshalb gilt dort die Viertel-Regel. Die gleich lautenden Erlasse der Länder setzen den Vorteil ab dem ersten Monat an, auch wenn das Rad nur zum Pendeln genutzt wird, und die Freigrenze für Sachbezüge gilt nicht.</p>
<h2>Leasing oder Kauf: die Rechnung zu Ende führen</h2>
<p>Ob sich das Leasing lohnt, entscheidet nicht die Rate, sondern die Summe: Nettobelastung über die ganze Laufzeit plus Übernahmepreis, gegen den Barpreis, den Sie mit Rabatt aushandeln könnten. Der Dienstrad-Rechner führt diese Rechnung vollständig, einschließlich der etwas niedrigeren Rente.</p>`,
  },
  en: {
    slug: 'e-bike-leasing-germany', nav: 'E-bike leasing', card: 'Salary sacrifice, employer contribution or tax-free on top: the three models compared.',
    title: 'E-Bike Leasing Germany 2026: Salary Sacrifice or Tax-Free',
    description: 'E-bike leasing through your employer in Germany 2026: salary sacrifice, employer contribution or a tax-free bike under section 3 no. 37, net costs compared.',
    h1: 'E-bike leasing through your employer: which model?',
    h2: 'E-bike leasing in Germany: three models, three prices',
    intro: 'With e-bike leasing through your employer, one question sets the price: do you give up salary, or does your employer pay the rate on top? The calculator compares both.',
    resume: (H) => { const v = vergleich(H), V = H.P.exemple.valeurs; return `E-bike leasing for employees in Germany almost always takes the form of a company bike (Dienstrad): your employer leases the bike and lets you use it privately as well. For tax there are two routes. If you convert part of your gross salary into the rate, you are taxed each month on one percent of a quarter of the list price, ${H.eur(v.umw.vorteil)} in the example, and your net pay falls by ${H.eur(v.umw.monat)}. If instead your employer pays the rate on top of the salary it owes you anyway, the bike is tax-free under section 3 no. 37 of the Income Tax Act, for the last time in ${H.P.dienstrad.steuerfrei_3_37_letztmals}: the bike then costs you nothing. In between sits an employer contribution covering part of the rate, often the social contributions the employer saves. If it pays half of a ${H.eur(V.rate)} rate, your cost drops to ${H.eur(v.halb.monat)} a month.`; },
    faqs: (H) => [
      { q: 'Can I lease an e-bike privately in Germany?', a: 'Yes, some dealers and banks offer private leasing. You pay the rate out of your net income, with no tax or social contribution advantage, and often a residual value at the end. On paper this is usually dearer than a loan for the same amount, because insurance and margin are built into the rate. Compare the sum of all rates plus the residual value with the purchase price.' },
      { q: 'Can self-employed people lease an e-bike through their business?', a: 'Yes. For a business bicycle that is not a motor vehicle, private use is disregarded under section 6(1) no. 4 sentence 6 of the Income Tax Act until the end of 2030. Lease payments are business expenses if the bike is a business asset. An S-Pedelec, however, is a motor vehicle and is valued like a company car.' },
      { q: 'Can pensioners get a company bike?', a: 'Only people who still earn employment income, for example from a mini-job or part-time post, can receive a company bike through an employer. On very low pay salary sacrifice brings little tax saving, and a mini-job must stay below its earnings limit. An employer contribution or the tax-free route is then the only option that really saves money.' },
      { q: 'How many company bikes can I have at the same time?', a: 'The law sets no limit. Whether you can have a second bike, for a partner for instance, is up to your employer and the lease contract. The quarter rule applies to each bike separately and each rate is converted. Check that your pay stays above the minimum wage after all conversions and that social insurance cover continues.' },
    ],
    body: (H) => `<h2>The three models side by side</h2>
${tabelle(H)}
<p>The table works out the same bike three times. With pure salary sacrifice you save tax and contributions but still pay most of the rate yourself. Each euro of employer contribution cuts the amount converted by a full euro, not a net euro, which is why a contribution does more than people expect. If the employer pays everything on top, the taxable benefit disappears as well.</p>
<h2>What the contract should say</h2>
<p>A company bike rests on two contracts: the lease between your employer and the leasing company, and the bike use agreement with you. The second one holds what matters to you: the term, the amount converted, who pays insurance and servicing, what happens if you resign, take parental leave or receive sick pay, and the price at which you can take the bike over at the end. Ask for this agreement before ordering.</p>
<h2>On top of the salary owed anyway</h2>
<p>The tax exemption in section 3 no. 37 requires your employer to provide the bike genuinely in addition: it may not cut your salary or drop a pay rise in exchange. Salary sacrifice is exactly the opposite, which is why the quarter rule applies there. Under the identical state decrees the benefit is taxed from the first month, even if the bike is used only for commuting, and the small benefits exemption does not apply.</p>
<h2>Leasing or buying: finish the sum</h2>
<p>Whether leasing pays is decided not by the rate but by the total: your net cost over the whole term plus the buy-out price, against the cash price you could negotiate with a discount. The company bike calculator runs that sum in full, including the slightly lower pension.</p>`,
  },
});
