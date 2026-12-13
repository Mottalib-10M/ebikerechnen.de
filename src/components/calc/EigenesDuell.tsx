/** « Ihr eigenes Duell » : zwei oder drei Räder wählen, gleiche Darstellung wie die geschriebenen Duelle. Zustand in der Adresse
 *  (?a=…&b=…&c=…), canonical ohne Parameter ; gibt es das Duell schon als Seite, wird es verlinkt. */
import { useEffect, useState } from 'react';
import { MODELLE, modell } from '../../lib/engine/modelle';
import { KAT_LABEL } from '../../lib/minis/_modelle';
import type { L } from '../../lib/duell';
import { Ring, Urteil, Tabelle, Quellen } from './Duell';

const OPTS = [...MODELLE].sort((a, b) => a.name.localeCompare(b.name, 'de'));
/** Vorschlag : ein Rad derselben Hauptkategorie mit dem nächsten Preis. */
const gegner = (id: string) => { const m = modell(id)!; return MODELLE.filter((x) => x.id !== id).sort((a, b) => Number(a.kategorie[0] !== m.kategorie[0]) - Number(b.kategorie[0] !== m.kategorie[0]) || Math.abs(a.preis_ab - m.preis_ab) - Math.abs(b.preis_ab - m.preis_ab))[0].id; };
export default function EigenesDuell({ lang: l, start, links, geschrieben, datum, raten, rechner }: { lang: L; start: [string, string]; links: Record<string, string>; geschrieben: Record<string, [string, string]>; datum: string; /** Dienstrad der Beispielperson, netto im Monat, je Modell. */ raten: Record<string, string>; rechner: { href: string; beispiel: string } }) {
  const de = l === 'de';
  const [ids, setIds] = useState<string[]>(start);
  useEffect(() => {
    const q = new URLSearchParams(location.search), u = [...new Set(['a', 'b', 'c'].map((x) => q.get(x) ?? '').filter((x) => modell(x)))];
    if (u.length) setIds(u.length > 1 ? u : [u[0], gegner(u[0])]);
  }, []);
  const setze = (i: number, id: string) => {
    const n = [...ids]; if (id) n[i] = id; else n.splice(i, 1);
    setIds(n); history.replaceState(null, '', `${location.pathname}?${n.map((x, j) => `${'abc'[j]}=${x}`).join('&')}`);
  };
  const ms = ids.map((x) => modell(x)!), text = geschrieben[[...ids].sort().join('|')];
  return (
    <div data-duell>
      <form className="wahl mb-4" onSubmit={(e) => e.preventDefault()} aria-label={de ? 'Räder wählen' : 'Choose the bikes'}>
        {[0, 1, 2].map((i) => <label key={i} className="min-w-0 flex-1 basis-56">{(de ? ['Erstes Rad', 'Zweites Rad', 'Drittes Rad (freiwillig)'] : ['First bike', 'Second bike', 'Third bike (optional)'])[i]}<select value={ids[i] ?? ''} onChange={(e) => setze(i, e.currentTarget.value)}>{i === 2 && <option value="">{de ? 'Kein drittes Rad' : 'No third bike'}</option>}{OPTS.map((m) => <option key={m.id} value={m.id} disabled={ids.includes(m.id) && ids[i] !== m.id}>{m.name}</option>)}</select></label>)}
      </form>
      <div data-resultat aria-live="polite">
        <Ring ms={ms} l={l} links={links} />
        <p className="mt-2 text-sm text-navy-700">{de ? 'Radtyp' : 'Bike type'}: {ms.map((m) => `${m.name} – ${m.kategorie.map((k) => KAT_LABEL[k][de ? 0 : 1]).join(', ')}`).join('; ')}.{new Set(ms.map((m) => m.kategorie[0])).size > 1 && (de ? ' Entscheiden Sie zuerst nach dem Einsatz, dann nach den Zahlen.' : ' Decide by use first, then by the figures.')}</p>
        {text && de && <p className="mt-3 bg-gold-400 px-3 py-2 font-medium text-schwarz">Dieses Duell gibt es ausführlich: <a href={text[1]} className="underline">{text[0]}</a></p>}
      </div>
      <h2 className="mb-3 mt-8 text-2xl font-bold text-navy-900">{de ? 'Alle Angaben nebeneinander' : 'Every figure side by side'}</h2>
      <Tabelle ms={ms} l={l} />
      <Urteil ms={ms} l={l} links={links} />
      {ms.some((m) => raten[m.id]) && <><h2 className="mb-3 mt-8 text-2xl font-bold text-navy-900">{de ? 'Als Dienstrad gerechnet' : 'Worked out as a company bike'}</h2>
        <p className="mb-2 text-sm text-navy-700">{rechner.beispiel}</p>
        <div className="vorn">{ms.map((m) => <div key={m.id}><small>{m.name}</small><strong className="text-2xl">{raten[m.id] ?? (de ? 'nicht als Fahrrad' : 'not as a bicycle')}</strong>{raten[m.id] && <span>{de ? 'weniger netto im Monat' : 'less net pay a month'}</span>}</div>)}</div>
        <p className="mt-2 text-sm"><a href={`${rechner.href}?upe=${ms[0].preis_ab}`} className="text-accent-700 underline">{de ? 'Mit Ihrem Gehalt rechnen' : 'Use your own salary'}</a></p></>}
      <div className="mt-4"><Quellen ms={ms} l={l} datum={datum} /></div>
      <p className="mt-2 text-sm text-navy-700">{de ? 'Ihre Auswahl steht in der Adresse der Seite: So können Sie das Duell verschicken.' : 'Your choice is in the page address, so you can share the duel.'}</p>
    </div>
  );
}
