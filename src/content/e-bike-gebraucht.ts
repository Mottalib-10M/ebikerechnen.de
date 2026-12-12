import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const ex = (H: Helpers, akku: boolean) => { const V = H.P.exemple.valeurs; return H.M.gebrauchtVergleich({ neu: V.upe, gebraucht: V.gebraucht_preis, alter: V.gebraucht_alter, nutzungJahre: V.jahre, akkuErsatz: V.akku_ersatz, akkuNoetig: akku }); };
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de', V = H.P.exemple.valeurs, a = ex(H, false), b = ex(H, true);
  return H.table(de ? ['Fall', 'Bezahlt', 'Pro Jahr'] : ['Case', 'Paid', 'Per year'],
    [[de ? 'Neu' : 'New', H.eur(V.upe), H.eur(a.proJahrNeu)], [de ? 'Gebraucht, Akku hält' : 'Used, battery holds up', H.eur(a.gebrauchtGesamt), H.eur(a.proJahrGebraucht)], [de ? 'Gebraucht, neuer Akku nötig' : 'Used, new battery needed', H.eur(b.gebrauchtGesamt), H.eur(b.proJahrGebraucht)]],
    de ? `Beispiel: ${H.num(V.gebraucht_alter)} Jahre altes Rad für ${H.eur(V.gebraucht_preis)}, neu ${H.eur(V.upe)}, Ersatzakku ${H.eur(V.akku_ersatz)} (Annahme), Nutzungsdauer ${H.num(V.jahre)} Jahre.` : `Example: ${H.num(V.gebraucht_alter)}-year-old bike for ${H.eur(V.gebraucht_preis)}, new ${H.eur(V.upe)}, replacement battery ${H.eur(V.akku_ersatz)} (assumption), service life ${H.num(V.jahre)} years.`,
    ['l', 'r', 'r']);
};
export default defineGuide({
  id: 'e-bike-gebraucht', group: 'kaufen', order: 30, mini: 'gebraucht',
  sources: ['stvg_1', 'fzv_4', 'bosch_akkus'],
  related: ['e-bike-akku', 'e-bike-guenstig', 'e-bike-versicherung', 'e-bike-kaufen'],
  de: {
    slug: 'e-bike-gebraucht', nav: 'E-Bike gebraucht', card: 'Gebraucht gegen neu, pro Jahr gerechnet, mit Rücklage für einen neuen Akku.',
    title: 'E-Bike gebraucht 2026: lohnt es sich? Akku, Preis, Prüfliste',
    description: 'E-Bike gebraucht kaufen: Ist es pro Jahr günstiger als neu, wenn bald ein neuer Akku fällig ist? Mit Rechner, Prüfliste zur Besichtigung und Leasingrückläufern.',
    h1: 'E-Bike gebraucht: lohnt sich das ältere Rad wirklich?',
    h2: 'Ein gebrauchtes E-Bike kaufen: die Rechnung pro Jahr',
    intro: 'Ein gebrauchtes E-Bike ist billiger, aber nicht immer günstiger. Geben Sie Angebotspreis, Neupreis, Alter und den Zustand des Akkus ein: Der Rechner vergleicht die Kosten pro verbleibendem Jahr.',
    resume: (H) => { const V = H.P.exemple.valeurs, a = ex(H, false), b = ex(H, true); return `Beim gebrauchten E-Bike entscheidet der Akku. Ein ${H.num(V.gebraucht_alter)} Jahre altes Rad für ${H.eur(V.gebraucht_preis)} liegt ${H.num(a.abschlag)} % unter dem Neupreis von ${H.eur(V.upe)}. Rechnet man auf die verbleibende Nutzungsdauer, kostet es ${H.eur(a.proJahrGebraucht)} pro Jahr, das neue Rad ${H.eur(a.proJahrNeu)}. Muss aber bald ein neuer Akku her, den wir hier mit ${H.eur(V.akku_ersatz)} annehmen, steigt das Gebrauchte auf ${H.eur(b.proJahrGebraucht)} pro Jahr. Einen amtlichen Restwert für E-Bikes gibt es nicht; den Preis machen Zustand, Nachfrage und Akku. Lassen Sie sich beim Kauf die Originalrechnung zeigen, prüfen Sie die Rahmennummer und bitten Sie um eine Akku-Diagnose beim Händler, die Ladezyklen und Restkapazität ausliest. Ein Rad ohne Rechnung und mit abgekratzter Rahmennummer lassen Sie stehen. Der Rechner zeigt, ob sich das Angebot für Sie lohnt, mit und ohne neuen Akku.`; },
    faqs: (H) => [
      { q: 'Wie erkenne ich, ob der Akku eines gebrauchten E-Bikes noch gut ist?', a: 'Viele Fachhändler lesen mit der Diagnosesoftware des Motorherstellers Ladezyklen und Restkapazität aus. Bitten Sie den Verkäufer, das vor dem Kauf machen zu lassen, oder vereinbaren Sie den Kauf unter dieser Bedingung. Eine Probefahrt über eine längere Strecke zeigt zusätzlich, ob die Anzeige plötzlich springt oder der Akku früh nachlässt.' },
      { q: 'Wie prüfe ich, ob ein gebrauchtes E-Bike gestohlen ist?', a: 'Lassen Sie sich die Originalrechnung und den Ausweis des Verkäufers zeigen und vergleichen Sie Name und Rahmennummer. Die Polizei bietet in vielen Ländern eine Abfrage gestohlener Räder an. Ein auffällig niedriger Preis, fehlende Schlüssel für Akku und Schloss oder eine abgeschliffene Rahmennummer sind Warnzeichen.' },
      { q: 'Lohnen sich Leasingrückläufer?', a: 'Räder, die nach einem Dienstradleasing zurückgegeben wurden, sind meist drei Jahre alt und wurden regelmäßig gewartet, weil Inspektionen oft Teil des Vertrags waren. Händler bieten sie mit Gewährleistung an. Fragen Sie nach den Inspektionsnachweisen und dem Akkuzustand, wie bei jedem Gebrauchtrad.' },
      { q: 'Gibt es auf ein gebrauchtes E-Bike Garantie?', a: 'Beim Kauf von einem Händler haben Sie die gesetzliche Gewährleistung, die er für Gebrauchtware verkürzen darf. Beim Kauf von privat kann sie ganz ausgeschlossen werden. Eine Herstellergarantie gilt meist nur für den Erstkäufer oder läuft nach einigen Jahren ab; fragen Sie nach.' },
    ],
    body: (H) => `<h2>Neu, gebraucht, gebraucht mit neuem Akku</h2>
${tabelle(H)}
<p>Die Rechnung teilt den Preis durch die Jahre, die das Rad noch fährt. Ein altes Rad, das nur noch wenige Jahre hält, ist deshalb nicht automatisch günstig. Der Ersatzakku ist eine Annahme: Fragen Sie den Händler nach dem Preis für genau dieses Modell und tragen Sie ihn ein.</p>
<h2>Prüfliste für die Besichtigung</h2>
<ul><li>Rechnung, Rahmennummer, Ausweis des Verkäufers.</li><li>Schlüssel für Akku und Rahmenschloss vollständig.</li><li>Akku-Diagnose mit Ladezyklen und Restkapazität.</li><li>Bremsen, Kette, Ritzel, Reifen: Verschleiß sichtbar?</li><li>Motor: Geräusche unter Last, gleichmäßige Unterstützung.</li><li>Ladegerät im Original, Anleitung, Inspektionsheft.</li></ul>
<h2>Gebrauchte S-Pedelecs</h2>
<p>Ein gebrauchtes S-Pedelec braucht ein eigenes Versicherungskennzeichen auf den neuen Halter; das alte Kennzeichen gilt nicht weiter. Lassen Sie sich die Übereinstimmungsbescheinigung des Herstellers geben, ohne sie bekommen Sie keine Versicherung.</p>
<p>Das gilt auch für den Kauf über Kleinanzeigen: Ohne Übereinstimmungsbescheinigung lässt sich ein S-Pedelec nicht versichern.</p>`,
  },
  en: {
    slug: 'used-e-bike', nav: 'Used e-bikes', card: 'Used against new, per year, with a reserve for a new battery.',
    title: 'Used E-Bike Germany 2026: Worth It? Battery, Price, Checks',
    description: 'Buying a used e-bike in Germany: is it cheaper per year than new if a new battery is due soon? With a calculator, an inspection checklist and ex-lease bikes.',
    h1: 'Used e-bike: is the older bike really cheaper?',
    h2: 'Buying a used e-bike: the sum per year',
    intro: 'A used e-bike is cheaper to buy, but not always cheaper to own. Enter the asking price, the new price, the age and the battery’s condition: the calculator compares the cost per remaining year.',
    resume: (H) => { const V = H.P.exemple.valeurs, a = ex(H, false), b = ex(H, true); return `With a used e-bike, the battery decides. A ${H.num(V.gebraucht_alter)}-year-old bike for ${H.eur(V.gebraucht_preis)} is ${H.num(a.abschlag)}% below the new price of ${H.eur(V.upe)}. Spread over its remaining life it costs ${H.eur(a.proJahrGebraucht)} a year, against ${H.eur(a.proJahrNeu)} for the new bike. But if a new battery is due soon, which we assume here at ${H.eur(V.akku_ersatz)}, the used bike rises to ${H.eur(b.proJahrGebraucht)} a year. There is no official residual value for e-bikes; condition, demand and the battery set the price. Ask to see the original invoice, check the frame number and request a battery diagnosis at a dealer, which reads out charge cycles and remaining capacity. Walk away from a bike with no invoice and a scratched-off frame number. The calculator shows whether the offer pays off for you, with and without a new battery.`; },
    faqs: (H) => [
      { q: 'How can I tell whether a used e-bike’s battery is still good?', a: 'Many specialist dealers use the motor maker’s diagnostic software to read out charge cycles and remaining capacity. Ask the seller to have this done before the sale, or agree the purchase on that condition. A longer test ride also shows whether the display jumps suddenly or the battery fades early.' },
      { q: 'How do I check that a used e-bike is not stolen?', a: 'Ask to see the original invoice and the seller’s ID and compare the name and frame number. Police in many German states offer a check for stolen bikes. An unusually low price, missing keys for battery and lock, or a ground-off frame number are warning signs.' },
      { q: 'Are ex-lease company bikes a good buy?', a: 'Bikes returned at the end of a company bike lease are usually three years old and were serviced regularly, because services were often part of the contract. Dealers sell them with a statutory guarantee. Ask for the service records and the battery condition, as with any used bike.' },
      { q: 'Is there a warranty on a used e-bike?', a: 'Buying from a dealer gives you the statutory guarantee, which the dealer may shorten for used goods. In a private sale it can be excluded entirely. A manufacturer’s warranty usually covers only the first owner or expires after a few years; ask.' },
    ],
    body: (H) => `<h2>New, used, used with a new battery</h2>
${tabelle(H)}
<p>The calculation divides the price by the years the bike still has. An old bike that will only last a few more years is therefore not automatically cheap. The replacement battery is an assumption: ask the dealer for the price for exactly this model and enter it.</p>
<h2>Inspection checklist</h2>
<ul><li>Invoice, frame number, seller’s ID.</li><li>All keys for battery and frame lock.</li><li>Battery diagnosis with charge cycles and remaining capacity.</li><li>Brakes, chain, sprockets, tyres: visible wear?</li><li>Motor: noises under load, even assistance.</li><li>Original charger, manual, service booklet.</li></ul>
<h2>Used S-Pedelecs</h2>
<p>A used S-Pedelec needs its own insurance plate for the new keeper; the old plate does not carry over. Ask for the manufacturer’s certificate of conformity, without which you cannot insure it.</p>`,
  },
});
