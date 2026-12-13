import { describe, it, expect } from 'vitest';
import { MODELLE, modell, type Modell } from './engine/modelle';
import { vorsprung, fuerWen, zeilen, frei, gleichauf } from './duell';
const a = { ...MODELLE[0], id: 'a', preis_ab: 3000, preis_bis: 3000, wh: [500], gewicht: 20, nm: 60, zgg: 150 } as Modell;
const b = { ...a, id: 'b', preis_ab: 4000, preis_bis: 4000, wh: [500], gewicht: 0, nm: 85 } as Modell;
describe('Duell', () => {
  it('entscheidet nur, wo beide einen Wert haben und einer vorn liegt', () => {
    const v = vorsprung([a, b], 'de');
    expect(v.map((x) => [x.id, x.m.id])).toEqual([['preis', 'a'], ['nm', 'b']]); // gleicher Akku, Gewicht und Zuladung von b fehlen
    expect(v[0].detail).toContain('1.000');
  });
  it('fehlende Werte heißen « nicht angegeben »', () => { expect(zeilen([a, b], 'de').find((z) => z[0] === 'Gewicht')![2]).toBe('nicht angegeben'); expect(frei(b)).toBe(0); });
  it('unter 5 % Abstand kein Sieger, sondern gleichauf', () => { const c = { ...a, id: 'c', gewicht: 20.8 } as Modell; expect(vorsprung([a, c], 'de')).toEqual([]); expect(gleichauf([a, c], 'de').join()).toContain('Gewicht (20 kg und 20,8 kg)'); });
  it('für wen', () => expect(fuerWen([a, b], 'de')[0][1]).toMatch(/^wenn der Preis zählt/));
  it('Daten : Kennung eindeutig, Preis, Quelle, Foto und Lizenz vorhanden', () => {
    expect(new Set(MODELLE.map((m) => m.id)).size).toBe(MODELLE.length);
    for (const m of MODELLE) {
      expect(m.preis_ab, m.id).toBeGreaterThan(500); expect(m.preis_bis, m.id).toBeGreaterThanOrEqual(m.preis_ab);
      expect(m.quelle, m.id).toMatch(/^https:\/\//); expect(m.foto.lizenz, m.id).toMatch(/^CC BY(-SA)? [234]\.0$/); expect(m.foto.autor, m.id).toBeTruthy();
      expect(modell(m.id)).toBe(m);
    }
  });
});
