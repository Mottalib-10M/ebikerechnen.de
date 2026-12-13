/** « Ihr eigenes Duell » : zwei Räder wählen, gleiche Darstellung wie die geschriebenen Duelle. Zustand in der Adresse
 *  (?a=…&b=…), canonical ohne Parameter ; gibt es das Duell schon als Seite, wird es verlinkt. */
import { useEffect, useState } from 'react';
import { MODELLE, modell } from '../../lib/engine/modelle';
import { KAT_LABEL } from '../../lib/minis/_modelle';
import type { L } from '../../lib/duell';
import { Ring, Vorn, Tabelle, FuerWen, Quellen } from './Duell';

const OPTS = [...MODELLE].sort((a, b) => a.name.localeCompare(b.name, 'de'));
/** Vorschlag : ein Rad derselben Hauptkategorie mit dem nächsten Preis. */
const gegner = (id: string) => { const m = modell(id)!; return MODELLE.filter((x) => x.id !== id).sort((a, b) => Number(a.kategorie[0] !== m.kategorie[0]) - Number(b.kategorie[0] !== m.kategorie[0]) || Math.abs(a.preis_ab - m.preis_ab) - Math.abs(b.preis_ab - m.preis_ab))[0].id; };
export default function EigenesDuell({ lang: l, start, links, geschrieben, datum, raten, rechner }: { lang: L; start: [string, string]; links: Record<string, string>; geschrieben: Record<string, [string, string]>; datum: string; /** Dienstrad der Beispielperson, netto im Monat, je Modell. */ raten: Record<string, string>; rechner: { href: string; beispiel: string } }) {
  const de = l === 'de';
  const [ids, setIds] = useState<string[]>(start);
  useEffect(() => {
    const q = new URLSearchParams(location.search), a = q.get('a') ?? '', b = q.get('b') ?? '';
    if (!modell(a)) return;
    setIds([a, modell(b) && b !== a ? b : gegner(a)]);
  }, []);
  const setze = (i: number, id: string) => { const n = [...ids]; n[i] = id; setIds(n); history.replaceState(null, '', `${location.pathname}?a=${n[0]}&b=${n[1]}`); };
  const ms = ids.map((x) => modell(x)!), text = geschrieben[[...ids].sort().join('|')];
  return (
    <div data-duell>
      <form className="wahl mb-4" onSubmit={(e) => e.preventDefault()} aria-label={de ? 'Zwei Räder wählen' : 'Choose two bikes'}>
        {[0, 1].map((i) => <label key={i} className="min-w-0 flex-1 basis-64">{de ? (i ? 'Zweites Rad' : 'Erstes Rad') : i ? 'Second bike' : 'First bike'}<select value={ids[i]} onChange={(e) => setze(i, e.currentTarget.value)}>{OPTS.map((m) => <option key={m.id} value={m.id} disabled={ids[1 - i] === m.id}>{m.name}</option>)}</select></label>)}
      </form>
      <div data-resultat aria-live="polite">
        <Ring ms={ms} l={l} links={links} />
        <div className="mt-4"><Vorn ms={ms} l={l} /></div>
        <p className="mt-2 text-sm text-navy-700">{de ? 'Radtyp' : 'Bike type'}: {ms.map((m) => `${m.name} – ${m.kategorie.map((k) => KAT_LABEL[k][de ? 0 : 1]).join(', ')}`).join('; ')}.{ms[0].kategorie[0] !== ms[1].kategorie[0] && (de ? ' Entscheiden Sie zuerst nach dem Einsatz, dann nach den Zahlen.' : ' Decide by use first, then by the figures.')}</p>
        {text && de && <p className="mt-3 bg-gold-400 px-3 py-2 font-medium text-schwarz">Dieses Duell gibt es ausführlich: <a href={text[1]} className="underline">{text[0]}</a></p>}
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-bold text-navy-900">{de ? 'Alle Angaben nebeneinander' : 'Every figure side by side'}</h2>
      <Tabelle ms={ms} l={l} />
      <h2 className="mb-2 mt-8 text-2xl font-bold text-navy-900">{de ? 'Welches Rad für wen?' : 'Which bike for whom?'}</h2>
      <FuerWen ms={ms} l={l} links={links} />
      {ms.some((m) => raten[m.id]) && <><h2 className="mb-3 mt-8 text-2xl font-bold text-navy-900">{de ? 'Beide als Dienstrad gerechnet' : 'Both worked out as a company bike'}</h2>
        <p className="mb-2 text-sm text-navy-700">{rechner.beispiel}</p>
        <div className="vorn">{ms.map((m) => <div key={m.id}><small>{m.name}</small><strong className="text-2xl">{raten[m.id] ?? (de ? 'nicht als Fahrrad' : 'not as a bicycle')}</strong>{raten[m.id] && <span>{de ? 'weniger netto im Monat' : 'less net pay a month'}</span>}</div>)}</div>
        <p className="mt-2 text-sm"><a href={`${rechner.href}?upe=${ms[0].preis_ab}`} className="text-accent-700 underline">{de ? 'Mit Ihrem Gehalt rechnen' : 'Use your own salary'}</a></p></>}
      <div className="mt-4"><Quellen ms={ms} l={l} datum={datum} /></div>
      <p className="mt-2 text-sm text-navy-700">{de ? 'Ihre Auswahl steht in der Adresse der Seite: So können Sie das Duell verschicken.' : 'Your choice is in the page address, so you can share the duel.'}</p>
    </div>
  );
}
