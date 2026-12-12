/** Outil de la page E-Bike-Vergleich : deux modèles de la base côte à côte (fiches techniques du fabricant). */
import { MODELLE } from '../engine';
import { T, eur, num, vers, type L } from './_kit';
import { MODELL_IN, modellNr, MODELL_LINK } from './_modelle';
import type { MiniSpec } from '../mini-types';
const z = (x: number, l: L, u: string, d = 0) => (x > 0 ? `${num(x, l, d)} ${u}` : T(l, 'k. A.', 'n/a'));
export default (l: L): MiniSpec => ({
  title: T(l, 'Zwei E-Bikes nebeneinander', 'Two e-bikes side by side'),
  cta: '',
  exemple: T(l, 'Beispiel: zwei Trekking- und SUV-Räder um 4.000 €', 'Example: two trekking and SUV bikes around €4,000'),
  inputs: [
    MODELL_IN(l, 'a', T(l, 'Modell A', 'Model A'), () => true, MODELLE.findIndex((m) => m.id === 'kalkhoff-entice-3') + 1),
    MODELL_IN(l, 'b', T(l, 'Modell B', 'Model B'), () => true, MODELLE.findIndex((m) => m.id === 'diamant-suvea') + 1),
  ],
  run: (v) => {
    const a = modellNr(v.a), b = modellNr(v.b);
    if (!a || !b) return { vide: true, head: ['', ''], rows: [] };
    const d = b.preis_ab - a.preis_ab;
    return {
      head: [T(l, 'Preisunterschied ab (B minus A)', 'Price difference from (B minus A)'), `${d >= 0 ? '+' : '−'}${eur(Math.abs(d), l)}`],
      rows: [
        [T(l, 'Preis ab', 'Price from'), `${eur(a.preis_ab, l)} / ${eur(b.preis_ab, l)}`],
        [T(l, 'Drehmoment', 'Torque'), `${z(a.nm, l, 'Nm')} / ${z(b.nm, l, 'Nm')}`],
        [T(l, 'Größter Akku', 'Largest battery'), `${z(Math.max(...a.wh), l, 'Wh')} / ${z(Math.max(...b.wh), l, 'Wh')}`],
      ],
      details: [
        [T(l, 'Gewicht', 'Weight'), `${z(a.gewicht, l, 'kg', 1)} / ${z(b.gewicht, l, 'kg', 1)}`],
        [T(l, 'Zulässiges Gesamtgewicht', 'Permissible total weight'), `${z(a.zgg, l, 'kg')} / ${z(b.zgg, l, 'kg')}`],
        [T(l, 'Unterstützung bis', 'Assists up to'), `${num(a.kmh, l)} / ${num(b.kmh, l)} km/h`],
        [T(l, 'Motor', 'Motor'), `${a.motor} / ${b.motor}`],
      ],
      note: T(l, 'k. A.: im Datenblatt des Herstellers nicht angegeben.', 'n/a: not stated in the manufacturer’s data sheet.'),
      go: [`${b.name} →`, MODELL_LINK(l, b.seite)],
      ensuite: { texte: T(l, 'Beide als Dienstrad rechnen: der Preisunterschied schrumpft netto.', 'Work out both as company bikes: the price gap shrinks after tax.'), lien: vers(l, 'dienstrad-rechner', 'Dienstrad-Rechner', 'Company bike calculator') },
    };
  },
  memeEnsuite: 'Le calcul Dienstrad vaut pour toute paire de modèles.',
});
