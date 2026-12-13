import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const M = (H: Helpers) => H.M.modell('urban-arrow-family')!;
const r = (H: Helpers) => { const V = H.P.exemple.valeurs, m = M(H); return H.M.dienstrad({ brutto: V.brutto, stkl: V.stkl, kinder: V.kinder, kirche: V.kirche, kvzusatz: V.kvzusatz, sachsen: V.sachsen }, { upe: m.preis_ab, rate: (m.preis_ab * V.rate) / V.upe, zuschuss: 0, uebernahme: V.uebernahme, laufzeit: V.laufzeit }); };
export default defineDe({
  id: 'urban-arrow-family', kind: 'modell', modelle: ['urban-arrow-family'], sources: ['hersteller_urban_arrow_family', 'bosch_drive_units', 'bafa_richtlinie'], related: ['lastenrad', 'tern-gsd', 'lastenrad-foerderung', 'dienstrad-rechner'],
  de: {
    nav: 'Urban Arrow Family', card: 'Boxrad für bis zu drei Kinder: Preis, Motor, Gewicht und Dienstrad-Preis.',
    title: 'Urban Arrow Family 2026: Preis, Daten, Dienstrad netto',
    description: 'Urban Arrow Family: Preis, Bosch-Motor, Akku, Gewicht und zulässiges Gesamtgewicht laut Hersteller, mit Foto, und was das Lastenrad als Dienstrad netto kostet.',
    h1: 'Urban Arrow Family: das Boxrad für drei Kinder',
    h2: 'Das Urban Arrow Family im Alltag: was die Daten sagen',
    intro: 'Das Urban Arrow Family ist ein Boxrad für bis zu drei Kinder. Alle Daten des Herstellers und ein gerechnetes Dienstrad-Beispiel stehen auf dieser Seite.',
    resume: (H) => { const m = M(H); return `Das Urban Arrow Family ist ein Long-John-Lastenrad aus den Niederlanden mit einer großen Box vor dem Lenker, in der laut Hersteller bis zu drei Kinder Platz finden, die kleinsten im Babyschalen-Adapter. Auf der deutschen Website kostet es ab ${H.eur(m.preis_ab)}. Angetrieben wird es von der Bosch Performance Line mit ${H.num(m.nm)} Newtonmetern und einem Akku mit ${H.num(m.wh[0])} Wattstunden in der Grundausstattung; geschaltet wird stufenlos mit einer Enviolo-Nabe, was das Anfahren an der Ampel mit voller Box erleichtert. Das Rad selbst wiegt laut Hersteller ${H.num(m.gewicht)} Kilogramm, das zulässige Gesamtgewicht liegt bei ${H.num(m.zgg)} Kilogramm. Damit bleibt viel Reserve für Fahrer, Kinder und Einkauf. Als Dienstrad kostet das Family bei ${H.eur(H.P.exemple.valeurs.brutto)} brutto rund ${H.eur(r(H).monat)} netto im Monat, wenn die Rate im gleichen Verhältnis zum Preis steht wie im Beispiel dieser Website.`; },
    faqs: (H) => [
      { q: 'Wie viele Kinder passen ins Urban Arrow Family?', a: 'Laut Hersteller bis zu drei, auf einer Bank in der Box und mit Zusatzbank. Für Babys gibt es einen Adapter für die Babyschale. Ausschlaggebend bleibt das zulässige Gesamtgewicht: Rad, Fahrer, Kinder, Sitze und Einkauf zusammen dürfen es nicht überschreiten. Gurte und Sitze kommen vom Hersteller.' },
      { q: 'Wie weit fährt das Urban Arrow Family mit einer Ladung?', a: 'Urban Arrow nennt auf seiner Website eine durchschnittliche Reichweite; tatsächlich hängt sie an Beladung, Unterstützungsstufe, Steigung und Temperatur. Mit voller Box und viel Stop-and-go in der Stadt ist sie kleiner als beim leeren Rad auf flacher Strecke. Rechnen Sie nach einigen Fahrten mit Ihrem eigenen Verbrauch.' },
      { q: 'Passt das Urban Arrow Family durch eine normale Tür?', a: 'Das Rad ist laut Hersteller deutlich länger als ein normales Fahrrad und so breit wie seine Box. Messen Sie vor dem Kauf Tür, Flur und Abstellplatz. Viele Familien parken es im Hof oder in einer Garage; prüfen Sie, ob Ihr Vermieter das erlaubt.' },
      { q: 'Bekomme ich für das Urban Arrow Family eine Förderung?', a: `Die Bundesförderung für E-Lastenräder gilt nur für Unternehmen, Freiberufler und öffentliche Körperschaften und setzt ein zulässiges Gesamtgewicht von mindestens ${H.num(H.P.foerderung.bafa_zgg_min)} Kilogramm voraus, das das Family erfüllt. Privatleute sind auf Programme ihres Landes oder ihrer Stadt angewiesen. Für Angestellte ist das Dienstrad oft günstiger.` },
    ],
    body: (H) => { const m = M(H), d = r(H); return `<h2>Als Dienstrad gerechnet</h2>
<p>Bei einer Preisempfehlung von ${H.eur(m.preis_ab)} beträgt der monatliche geldwerte Vorteil ${H.eur(d.vorteil)}. Mit einer Rate von ${H.eur(d.umwandlung)} im Monat sinkt das Netto der Beispielperson um ${H.eur(d.monat)}; über ${H.num(d.laufzeit)} Monate mit Übernahme zahlt sie ${H.eur(d.leasingGesamt)} statt ${H.eur(d.kauf)}. Den Wert für Ihr Gehalt zeigt der Dienstrad-Rechner.</p>
<h2>Für wen es passt</h2>
<p>Das Family ist für Familien mit kleinen Kindern gebaut, die tägliche Wege zu Kita, Schule und Einkauf mit dem Rad machen wollen. Wer nur gelegentlich Last fährt oder wenig Abstellplatz hat, ist mit einem Longtail wie dem ${H.a('tern-gsd', 'Tern GSD')} oft besser bedient. Fahren Sie beide Bauformen mit Kindern Probe.</p>
<h2>Was Sie vor dem Kauf klären</h2>
<p>Fragen Sie nach dem Preis von Regenverdeck, Babyschalen-Adapter und Zusatzbank, denn sie kommen zum Grundpreis hinzu. Klären Sie, welche Akkugrößen es gibt und ob ein größerer Akku für Ihre Wege nötig ist. Und machen Sie eine Probefahrt mit beladener Box: Ein Boxrad lenkt sich anders als ein normales Rad, und nach einigen Minuten fühlt es sich vertraut an.</p>`; },
  },
});
