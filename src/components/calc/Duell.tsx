/** Duell zweier (oder dreier) Räder : Fotos einander gegenüber, Tabelle mit der Angabe in der Mitte, wer vorn liegt, « für wen ».
 *  Statisch auf den geschriebenen Duellen, lebendig in « Ihr eigenes Duell ». `links` : Adresse je Modell (die Routen bleiben
 *  außerhalb des Browser-Pakets). */
import type { Modell } from '../../lib/engine/modelle';
import { zeilen, vorsprung, aussagen, akkuText, fuerWen, fehlt, type L } from '../../lib/duell';
import { formatMoney, formatDecimal } from '../../lib/format';

export function Ring({ ms, l, links }: { ms: Modell[]; l: L; links: Record<string, string> }) {
  const de = l === 'de', na = de ? 'k. A.' : 'n/a';
  const seite = (m: Modell) => (
    <figure key={m.id}>
      <div className="rad-bild"><img data-hoch={m.foto.hoehe > m.foto.breite ? '' : undefined} src={m.foto.datei} width={m.foto.breite} height={m.foto.hoehe} alt={m.foto.alt[l]} decoding="async" /></div>
      <a href={links[m.id]} className="rad-name">{m.name}</a>
      <dl>
        <div><dd>{formatMoney(m.preis_ab, 0, l)}</dd><dt>{de ? 'Preis ab' : 'Price from'}</dt></div>
        <div><dd>{akkuText(m, l) || na}</dd><dt>{de ? 'Akku' : 'Battery'}</dt></div>
        <div><dd>{m.gewicht ? `${formatDecimal(m.gewicht, 1, l)} kg` : na}</dd><dt>{de ? 'Gewicht' : 'Weight'}</dt></div>
      </dl>
      <figcaption>{de ? 'Foto' : 'Photo'}: <a href={m.foto.seite} target="_blank" rel="nofollow noopener" className="underline">{m.foto.autor}</a>, <a href={m.foto.lizenzUrl} target="_blank" rel="nofollow noopener" className="underline">{m.foto.lizenz}</a></figcaption>
    </figure>
  );
  return <div className={`gegner ${ms.length > 2 ? 'drei' : 'zwei'}`}>{ms.map(seite)}{ms.length === 2 && <span className="gegner-mitte" aria-hidden="true">{de ? 'gegen' : 'vs'}</span>}</div>;
}
export function Tabelle({ ms, l }: { ms: Modell[]; l: L }) {
  const nv = fehlt(l);
  return (
    <div data-vergleich-tabelle className={`waage ${ms.length > 2 ? 'drei' : 'zwei'}`}>
      <div className="waage-zeile waage-kopf">{ms.map((m) => <span key={m.id}>{m.name}</span>)}</div>
      {zeilen(ms, l).map(([a, ...w]) => (
        <div key={a} className="waage-zeile"><p>{a}</p>{w.map((x, i) => <span key={i} className={x === nv ? 'italic !font-normal text-navy-600' : ''}>{x}</span>)}</div>
      ))}
    </div>
  );
}
/** Wer liegt vorn (Kacheln), was die Zahlen sagen, für wen welches Rad. */
export function Urteil({ ms, l, links, fuer }: { ms: Modell[]; l: L; links: Record<string, string>; /** Geschriebenes Duell : eigener Satz je Rad statt der Regel. */ fuer?: string[] }) {
  const v = vorsprung(ms, l), de = l === 'de', h = 'mb-3 mt-8 text-2xl font-bold text-navy-900';
  return (<>
    <h2 className={h}>{de ? 'Wer liegt vorn?' : 'Which one leads?'}</h2>
    {v.length ? <div className="vorn">{v.map((x) => <div key={x.id}><small>{x.titel}</small><strong>{x.m.name}</strong><span>{x.detail}</span></div>)}</div> : <p className="text-navy-800">{de ? 'Keine Zahl liegt deutlich genug auseinander für ein Urteil.' : 'No figure is far enough apart for a verdict.'}</p>}
    <h2 className={h}>{de ? 'Was die Zahlen sagen' : 'What the figures say'}</h2>
    <ul className="m-0 list-none space-y-1.5 p-0 text-navy-900">{aussagen(ms, l).map((x) => <li key={x}>{x}</li>)}</ul>
    <h2 className={h}>{de ? 'Welches Rad für wen?' : 'Which bike for whom?'}</h2>
    <ul className="m-0 list-none space-y-2 p-0 text-navy-900">{fuerWen(ms, l).map(([m, t], i) => <li key={m.id}><a href={links[m.id]} className="font-semibold text-accent-700 underline">{m.name}</a>{fuer ? `, ${fuer[i]}` : `: ${t}`}</li>)}</ul>
  </>);
}
export function Quellen({ ms, l, datum }: { ms: Modell[]; l: L; datum: string }) {
  return <p className="text-sm text-navy-700">{l === 'de' ? 'Quellen: Websites der Hersteller, ' : 'Sources: manufacturers’ websites, '}{ms.map((m, i) => <span key={m.id}>{i ? ', ' : ''}<a href={m.quelle} target="_blank" rel="nofollow noopener" className="underline">{m.name}</a></span>)}{l === 'de' ? `, gelesen am ${datum}. Händlerpreise können abweichen.` : `, read on ${datum}. Dealer prices may differ.`}</p>;
}
