import { describe, it, expect } from 'vitest';
import { MODELLE, modell, type Modell } from './engine/modelle';
import { akkuAb } from './engine/modelle';
import { datenblatt, nachBafa, akkuText, vorsprung, fuerWen, zeilen, frei, gleichauf } from './duell';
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
  const rat = (x: string, y: string, l: 'de' | 'en' = 'de') => fuerWen([modell(x)!, modell(y)!], l).map(([, t]) => t).join(' ');
  it('kein Rat zu langen Strecken oder zum Tragen, wenn Abstand oder Niveau nicht reichen', () => {
    expect(rat('ca-go-cs150', 'tern-quick-haul-long')).not.toMatch(/lange Strecken|laden|tragen/);
    expect(rat('ca-go-cs150', 'tern-quick-haul-long', 'en')).not.toMatch(/long distances|charge|carry or lift/);
    for (const x of MODELLE) for (const y of MODELLE) if (x.id !== y.id) for (const [m, t] of fuerWen([x, y], 'de')) {
      if (t.includes('oft tragen')) expect(m.gewicht, `${x.id}/${y.id}`).toBeLessThan(20);
      if (t.includes('lange Strecken')) expect(m.reichweite ?? 0, `${x.id}/${y.id}`).toBeGreaterThanOrEqual(100);
    }
  });
  it('rät weiter, wenn es stimmt', () => { expect(rat('brompton-electric-g-line', 'isy-n38')).toContain('oft tragen'); });
  it('mehrere Akkus : der zum Preis « ab » zählt, unbekannt = kein Urteil', () => {
    for (const m of MODELLE) if (m.wh.length > 1) { expect(m.wh_ab === 0 || m.wh.includes(m.wh_ab!), m.id).toBe(true); expect(m.wh_info?.en, m.id).toBeTruthy(); }
    expect(akkuText(modell('tern-gsd')!, 'de')).toBe('500 Wh'); expect(akkuAb(modell('canyon-pathlite-on-7-suv')!)).toBe(0);
    expect(vorsprung([modell('canyon-pathlite-on-7-suv')!, modell('kalkhoff-image-3-advance')!], 'de').some((v) => v.id === 'akku')).toBe(false);
    expect(vorsprung([modell('kalkhoff-entice-3')!, modell('diamant-suvea')!], 'de').some((v) => v.id === 'nm')).toBe(false);
  });
  it('Preis nach Bundeszuschuss nur bei geeigneten Lastenrädern, Zeilen bleiben passend', () => {
    expect(nachBafa(modell('urban-arrow-family')!)).toBeCloseTo(4999 * 0.75, 2); expect(nachBafa(modell('kalkhoff-entice-3')!)).toBe(0);
    const z = zeilen([modell('gazelle-makki-load')!, modell('urban-arrow-family')!], 'de');
    expect(z[z.length - 1]).toEqual(['Für Firmen nach Bundeszuschuss', 'nicht bestätigt', expect.stringContaining('BAFA')]); expect(z.find((x) => x[0] === 'Gewicht')![2]).toBe('50 kg');
    expect(datenblatt(modell('kalkhoff-entice-3')!, 'de').some(([a]) => a.includes('Bundeszuschuss'))).toBe(false);
  });
  it('Daten : Kennung eindeutig, Preis, Quelle, Foto und Lizenz vorhanden', () => {
    expect(new Set(MODELLE.map((m) => m.id)).size).toBe(MODELLE.length);
    for (const m of MODELLE) {
      expect(m.preis_ab, m.id).toBeGreaterThan(500); expect(m.preis_bis, m.id).toBeGreaterThanOrEqual(m.preis_ab);
      expect(m.quelle, m.id).toMatch(/^https:\/\//); expect(m.foto.lizenz, m.id).toMatch(/^CC BY(-SA)? [234]\.0$/); expect(m.foto.autor, m.id).toBeTruthy();
      expect(modell(m.id)).toBe(m);
    }
  });
});
