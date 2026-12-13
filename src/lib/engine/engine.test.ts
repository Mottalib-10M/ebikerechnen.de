import { describe, it, expect } from 'vitest';
import { tarif, svMonat, netto, steuerJahr } from './lohn';
import { vorteil, dienstrad } from './dienstrad';
import { einordnen, spedelecPflichten, naechsterKennzeichenwechsel } from './recht';
import { bafa, stadt, PROGRAMME } from './foerderung';
import { ladung, stromJahr, finanzierung, gebrauchtVergleich, zeitwert, gesamtkosten } from './kosten';
import { P } from './params';

const ex = { brutto: 4000, stkl: 1, kinder: 0, kirche: 0, kvzusatz: 2.9, sachsen: 0 };

describe('Einkommensteuertarif 2026 (§ 32a EStG)', () => {
  it('Grundfreibetrag steuerfrei, erster Euro darüber fast null', () => { expect(tarif(12348)).toBe(0); expect(tarif(12349)).toBe(0); });
  it('Zone 2 nachgerechnet : 30.000 € → 4.217 €', () => expect(tarif(30000)).toBe(4217));
  it('Übergänge stetig (± 1 €)', () => {
    for (const g of [17799, 69878, 277825]) expect(Math.abs(tarif(g + 1) - tarif(g))).toBeLessThanOrEqual(1);
  });
  it('Spitzensteuersatz 42 % : 100.000 € → 30.864 €', () => expect(tarif(100000)).toBe(30864));
});

describe('Sozialversicherung 2026', () => {
  it('Arbeitnehmeranteile bei 4.000 €, kinderlos', () => {
    const s = svMonat(4000, ex);
    expect(s.rv).toBeCloseTo(372, 2); // 9,3 %
    expect(s.av).toBeCloseTo(52, 2); // 1,3 %
    expect(s.kv).toBeCloseTo(4000 * 0.0875, 2); // 7,3 % + 1,45 %
    expect(s.pv).toBeCloseTo(4000 * 0.024, 2); // 1,8 % + 0,6 %
  });
  it('Beitragsbemessungsgrenzen greifen', () => {
    const s = svMonat(10000, { kinder: 1, kvzusatz: 2.9, sachsen: 0 });
    expect(s.rv).toBeCloseTo(P.sv.bbg_rv_monat * 0.093, 2);
    expect(s.kv).toBeCloseTo(P.sv.bbg_kv_monat * 0.0875, 2);
  });
  it('Pflege : Abschlag ab dem zweiten Kind, Sachsen höherer Anteil', () => {
    expect(svMonat(3000, { kinder: 3, kvzusatz: 2.9, sachsen: 0 }).pv).toBeCloseTo(3000 * (0.018 - 0.005), 4);
    expect(svMonat(3000, { kinder: 1, kvzusatz: 2.9, sachsen: 1 }).pv).toBeCloseTo(3000 * 0.023, 4);
  });
});

describe('Lohnsteuer und Netto', () => {
  it('Steuerklasse III zahlt weniger als I', () => expect(steuerJahr(4000, 4000, { ...ex, stkl: 3 }).summe).toBeLessThan(steuerJahr(4000, 4000, ex).summe));
  it('Soli erst über der Freigrenze', () => { expect(steuerJahr(4000, 4000, ex).soli).toBe(0); expect(steuerJahr(9000, 9000, ex).soli).toBeGreaterThan(0); });
  it('Netto plausibel bei 4.000 € (zwischen 2.500 und 2.800 €)', () => { const n = netto(4000, ex).netto; expect(n).toBeGreaterThan(2500); expect(n).toBeLessThan(2800); });
});

describe('Dienstrad (Ländererlasse vom 9. Januar 2020)', () => {
  it('Viertel der UPE auf volle 100 € abgerundet, 1 % davon', () => {
    expect(vorteil(3999)).toBe(9); // 999,75 → 900 → 9 €
    expect(vorteil(4000)).toBe(10);
    expect(vorteil(0)).toBe(0);
  });
  it('Entgeltumwandlung : kostet netto weniger als die Rate, mehr als null', () => {
    const r = dienstrad(ex, { upe: 3999, rate: 109, zuschuss: 0, uebernahme: 17, laufzeit: 36 });
    expect(r.monat).toBeGreaterThan(0); expect(r.monat).toBeLessThan(109);
    expect(r.leasingGesamt).toBeCloseTo(r.monat * 36 + 3999 * 0.17, 6);
    expect(r.renteMonat).toBeGreaterThan(0);
  });
  it('Arbeitgeber zahlt alles zusätzlich : steuerfrei, kostet nichts', () => {
    const r = dienstrad(ex, { upe: 3999, rate: 109, zuschuss: 0, uebernahme: 17, laufzeit: 36, steuerfrei: 1 });
    expect(r.vorteil).toBe(0); expect(r.monat).toBeCloseTo(0, 6);
  });
  it('Zuschuss senkt die Nettokosten', () => {
    const a = dienstrad(ex, { upe: 3999, rate: 109, zuschuss: 0, uebernahme: 17, laufzeit: 36 }).monat;
    const b = dienstrad(ex, { upe: 3999, rate: 109, zuschuss: 30, uebernahme: 17, laufzeit: 36 }).monat;
    expect(b).toBeLessThan(a);
  });
  it('Über der Beitragsbemessungsgrenze spart man nur Steuer', () => {
    const r = dienstrad({ ...ex, brutto: 9500 }, { upe: 3999, rate: 109, zuschuss: 0, uebernahme: 17, laufzeit: 36 });
    expect(r.svWeniger).toBeCloseTo(0, 6); expect(r.steuerWeniger).toBeGreaterThan(0);
  });
});

describe('Verkehrsrecht', () => {
  it('Einordnung', () => {
    expect(einordnen(250, 25, 6)).toBe('pedelec');
    expect(einordnen(250, 25, 20)).toBe('spedelec');
    expect(einordnen(500, 45, 6)).toBe('spedelec');
    expect(einordnen(350, 25, 6)).toBe('spedelec');
    expect(einordnen(250, 60, 6)).toBe('kfz');
  });
  it('S-Pedelec : AM ab 15, B enthält AM', () => {
    expect(spedelecPflichten(15, 1)).toMatchObject({ darf: true, nurInland: true });
    expect(spedelecPflichten(30, 2).darf).toBe(true);
    expect(spedelecPflichten(30, 0).darf).toBe(false);
    expect(spedelecPflichten(14, 1).darf).toBe(false);
  });
  it('Versicherungskennzeichen : Wechsel am 1. März', () => {
    expect(naechsterKennzeichenwechsel('2026-12-12')).toBe('2027-03-01');
    expect(naechsterKennzeichenwechsel('2027-02-10')).toBe('2027-03-01');
  });
});

describe('Lastenrad-Förderung', () => {
  it('BAFA : 25 %, höchstens 3.500 €, nur Unternehmen und öffentliche Körperschaften', () => {
    expect(bafa(1, 6000, 200, '2026-12-12').betrag).toBe(1500);
    expect(bafa(1, 20000, 200, '2026-12-12').betrag).toBe(3500);
    expect(bafa(4, 6000, 200, '2026-12-12').betrag).toBe(0);
    expect(bafa(2, 6000, 200, '2026-12-12').betrag).toBe(0);
    expect(bafa(1, 6000, 150, '2026-12-12').betrag).toBe(0);
    expect(bafa(1, 6000, 200, '2027-01-17').betrag).toBe(0); // fin anticipée annoncée par le BAFA (16/01/2027)
    expect(bafa(1, 6000, 200, '2027-01-16').betrag).toBe(1500);
  });
  it('Städte : von Hand gerechnete Fälle', () => {
    const p = (id: string) => PROGRAMME.find((x) => x.id === id)!, h = '2026-12-13';
    expect(stadt(p('walldorf'), 4, 5000, h)).toBe(2000); // 40 % von 5 000
    expect(stadt(p('walldorf'), 4, 8000, h)).toBe(2500); // gedeckelt
    expect(stadt(p('walldorf'), 1, 5000, h)).toBe(0); // nur Privatpersonen
    expect(stadt(p('neumarkt'), 4, 2380, h)).toBeCloseTo(500, 6); // 25 % von 2 000 netto
    expect(stadt(p('herne'), 4, 4000, h)).toBe(1800); // 45 %
    expect(p('herne').vor_kauf).toBe(true); // Richtlinie 29.04.2026 : Kauf vor dem Bescheid schließt die Förderung aus
    expect(stadt(p('neuburg'), 4, 5000, h)).toBe(400);
    expect(stadt(p('ahaus'), 4, 3000, h)).toBe(900); expect(stadt(p('ahaus'), 4, 3000, '2027-01-01')).toBe(0);
    for (const id of ['braunschweig', 'hameln', 'verden', 'essen', 'stuttgart']) expect(stadt(p(id), 4, 5000, h), id).toBe(0);
  });
});

describe('Kosten', () => {
  it('Strom pro Ladung', () => expect(ladung(625, 40)).toBeCloseTo(0.25, 6));
  it('Strom im Jahr, 0 km = 0 €', () => { expect(stromJahr(0, 625, 90).euro).toBe(0); expect(stromJahr(900, 600, 90).ladungen).toBe(10); });
  it('Finanzierung ohne Zins = Preis / Monate', () => expect(finanzierung(3600, 0, 0, 36).rate).toBe(100));
  it('Finanzierung mit Zins kostet mehr', () => expect(finanzierung(3600, 0, 6, 36).zinsen).toBeGreaterThan(0));
  it('Gebraucht', () => { const g = gebrauchtVergleich({ neu: 4000, gebraucht: 2000, alter: 3, nutzungJahre: 8, akkuErsatz: 700, akkuNoetig: true }); expect(g.abschlag).toBe(50); expect(g.gebrauchtGesamt).toBe(2700); expect(g.restJahre).toBe(5); expect(g.hoechstpreis).toBe(1800); expect(gebrauchtVergleich({ neu: 3000, gebraucht: 1500, alter: 4, nutzungJahre: 6, akkuErsatz: 700, akkuNoetig: true }).hoechstpreis).toBe(300); });
  it('Zeitwert', () => { expect(zeitwert(1000, 10, 2)).toBeCloseTo(810, 6); expect(zeitwert(1000, 10, 0)).toBe(1000); });
  it('Gesamtkosten pro km', () => { const g = gesamtkosten({ preis: 4000, jahre: 5, restwert: 1000, wartung: 100, kmJahr: 2000, wh: 500, kmLadung: 100 }); expect(g.proKm).toBeGreaterThan(0.3); });
});
