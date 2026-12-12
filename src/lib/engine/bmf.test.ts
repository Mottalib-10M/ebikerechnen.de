/** Abgleich mit dem Lohnsteuerrechner des BMF (externe Schnittstelle, Code LSt2026ext, Fixture vom 2026-12-12) :
 *  Lohnsteuer je Monat, Steuerklassen I, II (ein Kind) und III, 2.000 bis 9.000 € brutto. MASTERFACTORY §17.4 Punkt 8. */
import { describe, it, expect } from 'vitest';
import grid from './fixtures/bmf-2026.json';
import { steuerJahr } from './lohn';
describe('Lohnsteuer gegen BMF-Rechner 2026', () => {
  for (const f of grid.faelle) it(`Klasse ${f.stkl}, ${f.brutto} €`, () => {
    const p = { brutto: f.brutto, stkl: f.stkl, kinder: f.kinder, kirche: 0, kvzusatz: 2.9, sachsen: 0 };
    const r = steuerJahr(f.brutto, f.brutto, p);
    expect(Math.abs(r.lohnsteuer / 12 - f.lst), `Lohnsteuer ${(r.lohnsteuer / 12).toFixed(2)} gegen BMF ${f.lst}`).toBeLessThanOrEqual(Math.max(3, f.lst * 0.01));
    // Soli mit Kind : der BMF zieht den Kinderfreibetrag ab, unser Rechner nicht (Methodenseite) ; ohne Kind auf 3 € genau.
    if (f.kinder === 0) expect(Math.abs(r.soli / 12 - f.soli)).toBeLessThanOrEqual(3);
  });
});
