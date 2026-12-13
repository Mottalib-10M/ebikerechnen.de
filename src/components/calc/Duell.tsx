/** Duell zweier Räder : Fotos, Vorsprung, Tabelle, « für wen ». Statisch auf den geschriebenen Duellen, lebendig in
 *  « Ihr eigenes Duell ». `links` : Adresse je Modell (die Routen bleiben außerhalb des Browser-Pakets). */
import type { Modell } from '../../lib/engine/modelle';
import { zeilen, vorsprung, gleichauf, akkuText, fuerWen, fehlt, type L } from '../../lib/duell';
import { formatMoney, formatDecimal } from '../../lib/format';

export function Ring({ ms, l, links }: { ms: Modell[]; l: L; links: Record<string, string> }) {
  const de = l === 'de';
  return (
    <div className="gegner">
      {ms.map((m) => (
        <figure key={m.id}>
          <div className="rad-bild"><img src={m.foto.datei} width={m.foto.breite} height={m.foto.hoehe} alt={m.foto.alt[l]} decoding="async" /><span className="rad-preis"><small>{de ? 'ab' : 'from'}</small>{formatMoney(m.preis_ab, 0, l)}</span></div>
          <a href={links[m.id]} className="rad-name">{m.name}</a>
          <p className="rad-werte"><span>{akkuText(m, l) || (de ? 'Akku k. A.' : 'Battery n/a')}</span><span>{m.gewicht ? `${formatDecimal(m.gewicht, 1, l)} kg` : de ? 'Gewicht k. A.' : 'Weight n/a'}</span></p>
          <figcaption>{de ? 'Foto' : 'Photo'}: <a href={m.foto.seite} target="_blank" rel="nofollow noopener" className="underline">{m.foto.autor}</a>, <a href={m.foto.lizenzUrl} target="_blank" rel="nofollow noopener" className="underline">{m.foto.lizenz}</a></figcaption>
        </figure>
      ))}
    </div>
  );
}
export function Vorn({ ms, l }: { ms: Modell[]; l: L }) {
  const v = vorsprung(ms, l), g = gleichauf(ms, l), de = l === 'de', hat = (id: string) => v.some((x) => x.id === id);
  const hilfe = [g.length && `${de ? 'Kein klarer Abstand' : 'No clear gap'}: ${g.join(', ')}.`,
    hat('akku') && (de ? 'Wh ist die Größe des Akkus: mehr Wh, mehr Reichweite.' : 'Wh is the size of the battery: more Wh, more range.'),
    ms.some((m) => m.wh.length > 1) && (de ? 'Verglichen wird der Akku zum Preis „ab“; größere Akkus stehen in der Tabelle.' : 'The battery compared is the one at the “from” price; bigger ones are in the table.'),
    ...ms.filter((m) => m.wh.length > 1 && !m.wh_ab).map((m) => (de ? `${m.name}: Welcher Akku im Ab-Preis steckt, nennt der Hersteller nicht, deshalb kein Urteil dazu.` : `${m.name}: the maker does not say which battery the starting price covers, so no verdict on it.`)),
    ...ms.filter((m) => m.nm_update).map((m) => (de ? `${m.name}: Der Motor lässt sich laut Hersteller per Update auf bis zu ${m.nm_update} Nm stellen, deshalb kein Urteil zur Motorkraft.` : `${m.name}: per the maker a software update raises the motor to as much as ${m.nm_update} Nm, so no verdict on motor strength.`)),
    hat('nm') && (de ? 'Nm ist die Kraft des Motors, am Berg und beim Anfahren.' : 'Nm is the strength of the motor, uphill and when setting off.')].filter(Boolean);
  return (<>
    {v.length ? <div className="vorn">{v.map((x) => <div key={x.id}><small>{x.titel}</small><strong>{x.m.name}</strong><span>{x.detail}</span></div>)}</div> : <p className="text-navy-800">{de ? 'Zu wenig gemeinsame Angaben für ein Urteil.' : 'Too few shared figures for a verdict.'}</p>}
    {hilfe.length > 0 && <p className="mt-2 text-sm text-navy-700">{hilfe.join(' ')}</p>}
  </>);
}
export function Tabelle({ ms, l }: { ms: Modell[]; l: L }) {
  const nv = fehlt(l);
  return (
    <div data-vergleich-tabelle className="border border-navy-300">
      <div className="grid grid-cols-2 gap-3 bg-schwarz px-3 py-2 text-sm font-bold text-white">{ms.map((m) => <span key={m.id}>{m.name}</span>)}</div>
      {zeilen(ms, l).map(([a, ...w]) => (
        <div key={a} className="border-t border-navy-200 px-3 py-2"><p className="text-sm font-medium text-navy-700">{a}</p><div className="grid grid-cols-2 gap-3 tabular-nums text-navy-900">{w.map((x, i) => <span key={i} className={x === nv ? 'italic text-navy-600' : ''}>{x}</span>)}</div></div>
      ))}
    </div>
  );
}
export function FuerWen({ ms, l, links }: { ms: Modell[]; l: L; links: Record<string, string> }) {
  return <ul className="m-0 list-none space-y-2 p-0 text-navy-900">{fuerWen(ms, l).map(([m, t]) => <li key={m.id}><a href={links[m.id]} className="font-semibold text-accent-700 underline">{m.name}</a>: {t}</li>)}</ul>;
}
export function Quellen({ ms, l, datum }: { ms: Modell[]; l: L; datum: string }) {
  return <p className="text-sm text-navy-700">{l === 'de' ? 'Quellen: Websites der Hersteller, ' : 'Sources: manufacturers’ websites, '}{ms.map((m, i) => <span key={m.id}>{i ? ', ' : ''}<a href={m.quelle} target="_blank" rel="nofollow noopener" className="underline">{m.name}</a></span>)}{l === 'de' ? `, gelesen am ${datum}. Händlerpreise können abweichen.` : `, read on ${datum}. Dealer prices may differ.`}</p>;
}
