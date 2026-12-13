/**
 * Contrôle des pages de `src/content/` sans build (RECETTE §11, §21) : titre 50–60 caractères, description 150–160,
 * résumé ≥ 120 mots, FAQ ≥ 4 questions de 40 à 90 mots, ≥ 520 mots par page outil et ≥ 2 000 pour l'accueil,
 * questions de FAQ uniques sur le site, aucun nombre de 3 chiffres ou plus écrit en dur dans le texte.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { PAGES, DE_PAGES } from '../lib/guides';
import { KATALOG } from './_katalog';
import { HOME } from './accueil';
import { helpers } from '../lib/helpers';
import type { PageText } from '../lib/guide-types';

const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const mots = (s: string) => strip(s).split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;
function verifie(x: PageText, lang: 'de' | 'en', plancher: number) {
  const H = helpers(lang);
  const intro = typeof x.intro === 'function' ? x.intro(H) : x.intro;
  const faqs = x.faqs(H);
  const total = mots(intro) + mots(x.resume(H)) + mots(x.vorab?.(H) ?? '') + mots(x.body(H)) + faqs.reduce((s, f) => s + mots(f.q) + mots(f.a), 0);
  expect(x.title.length, `title « ${x.title} » (${x.title.length})`).toBeGreaterThanOrEqual(50);
  expect(x.title.length, `title « ${x.title} » (${x.title.length})`).toBeLessThanOrEqual(60);
  expect(x.description.length, `description (${x.description.length})`).toBeGreaterThanOrEqual(150);
  expect(x.description.length, `description (${x.description.length})`).toBeLessThanOrEqual(160);
  expect(mots(x.resume(H)), 'résumé').toBeGreaterThanOrEqual(120);
  expect(faqs.length, 'nombre de FAQ').toBeGreaterThanOrEqual(4);
  for (const f of faqs) { expect(mots(f.a), `FAQ « ${f.q} » (${mots(f.a)} mots)`).toBeGreaterThanOrEqual(40); expect(mots(f.a), `FAQ « ${f.q} » (${mots(f.a)} mots)`).toBeLessThanOrEqual(90); }
  expect(total, `mots de la page (${total})`).toBeGreaterThanOrEqual(plancher);
  expect(`${intro} ${x.resume(H)} ${x.body(H)} ${faqs.map((f) => f.q + f.a).join(' ')}`).not.toMatch(/\bundefined\b|NaN|\[object/);
}
describe('accueil', () => { for (const lang of ['de', 'en'] as const) it(lang, () => verifie(HOME[lang], lang, 2000)); });
describe('pages', () => {
  for (const p of PAGES) for (const lang of ['de', 'en'] as const) it(`${p.id} ${lang}`, () => verifie(p[lang], lang, 520));
  for (const p of DE_PAGES) it(`${p.id} de`, () => verifie({ slug: p.id, ...p.de }, 'de', 520));
  for (const lang of ['de', 'en'] as const) it(`catalogue ${lang}`, () => verifie(KATALOG[lang], lang, 520));
  it('une question de FAQ ne paraît que sur une page (§7)', () => {
    for (const lang of ['de', 'en'] as const) {
      const H = helpers(lang), vues = new Map<string, string>();
      for (const [id, x] of [['accueil', HOME[lang]] as const, ['catalogue', KATALOG[lang]] as const, ...PAGES.map((p) => [p.id, p[lang]] as const), ...(lang === 'de' ? DE_PAGES.map((p) => [p.id, { slug: p.id, ...p.de }] as const) : [])]) for (const f of x.faqs(H) as Array<{ q: string; a: string }>) { expect(vues.get(f.q), `« ${f.q} » : ${id}`).toBeUndefined(); vues.set(f.q, id); }
    }
  });
  it('aucun nombre de 3 chiffres ou plus en dur dans les textes (les montants viennent de params)', () => {
    for (const id of [...PAGES.map((p) => p.id), 'accueil', '_katalog', ...DE_PAGES.map((p) => `${{ duell: 'duelle', modell: 'raeder', marken: 'marken' }[p.kind]}/${p.id}`)]) {
      const src = readFileSync(new URL(`./${id}.ts`, import.meta.url), 'utf8')
        .replace(/^\s*(id|order|mini|related|sources|group|slug|outil)\b.*$/gm, '').replace(/^(import|const|export const) .*$/gm, '')
        .replace(/\$\{[^}]*\}/g, '').replace(/\b(19|20)\d\d\b/g, '').replace(/Game 160(\.7)?/g, '').replace(/100 ?%/g, '').replace(/H\.pct\(100, 0\)/g, '').replace(/\* 100\b/g, '');
      expect(src.match(/(?<![\w.,-])\d{3,}(?![\w])|\d{1,3}(?:[   .,]\d{3})+/g), `${id} : chiffres écrits en dur`).toBeNull();
    }
  });
  it('aucun pourcentage absurde dans les textes rendus (un taux passé deux fois par cent donnerait « 2 700 % »)', () => {
    for (const lang of ['de', 'en'] as const) {
      const H = helpers(lang);
      for (const x of [HOME[lang], ...PAGES.map((p) => p[lang])]) {
        const t = strip(`${typeof x.intro === 'function' ? x.intro(H) : x.intro} ${x.resume(H)} ${x.body(H)} ${x.faqs(H).map((f) => f.a).join(' ')}`);
        for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)[\u00a0\u202f ]?%/g)) expect(Number(m[1].replace(',', '.')), `${x.slug} : « ${m[0]} »`).toBeLessThanOrEqual(120);
      }
    }
  });
  it('pages liées existantes', () => {
    const ids = new Set(['home', 'method', 'about', ...PAGES.map((p) => p.id), ...DE_PAGES.map((p) => p.id)]);
    for (const p of [...PAGES, ...DE_PAGES]) for (const r of p.related) expect(ids.has(r), `${p.id} → ${r}`).toBe(true);
  });
});

describe('« für wen » der geschriebenen Duelle', () => {
  it('ein eigener Satz je Rad oder Marke, nie zweimal derselbe, ohne feste Zahl ab drei Ziffern im Quelltext', () => {
    const duelle = DE_PAGES.filter((p) => p.kind !== 'modell'), saetze = duelle.flatMap((p) => { const f = p.de.fuer?.(helpers('de')); expect(f, p.id).toHaveLength(2); expect(String(p.de.fuer), p.id).not.toMatch(/\d{3}/); return f!; });
    expect(duelle.length).toBe(20);
    const teile = saetze.flatMap((t) => { expect(t).toMatch(/^wenn .{50,}\.$/); expect(t).not.toMatch(/undefined|NaN|\b0 /); return t.split(/[:.;] /).filter((x) => x.length > 25); });
    expect(new Set(teile).size).toBe(teile.length);
  });
});
