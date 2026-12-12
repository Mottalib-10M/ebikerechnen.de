/** Outil de la page S-Pedelec : ce que le lecteur doit avoir (permis AM, âge, Versicherungskennzeichen, casque, pistes). */
import { spedelecPflichten, naechsterKennzeichenwechsel } from '../engine';
import { P } from '../engine/params';
import { heute } from '../today';
import { T, num, eur, jour, vers, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const R = P.recht;
export default (l: L): MiniSpec => ({
  title: T(l, 'Darf ich ein S-Pedelec fahren, und was brauche ich?', 'May I ride an S-Pedelec, and what do I need?'),
  cta: '',
  lignesLibres: 'Obligations, dates et prix indicatif de la plaque (prix d’assureur, pas un montant calculé).',
  exemple: T(l, 'Beispiel: 34 Jahre, Autoführerschein Klasse B', 'Example: aged 34, car licence class B'),
  inputs: [
    { id: 'alter', label: T(l, 'Ihr Alter', 'Your age'), def: EX.alter, unit: T(l, 'Jahre', 'years'), max: 110, decisif: true },
    { id: 'fs', label: T(l, 'Ihr Führerschein', 'Your licence'), def: EX.fs, decisif: true, options: [
      { value: '0', label: T(l, 'keiner', 'none') }, { value: '1', label: T(l, 'Klasse AM', 'class AM') }, { value: '2', label: T(l, 'Klasse B (Auto)', 'class B (car)') }, { value: '3', label: T(l, 'nur Mofa-Prüfbescheinigung', 'moped test certificate only') }] },
  ],
  run: (v) => {
    const p = spedelecPflichten(v.alter, v.fs);
    const wechsel = naechsterKennzeichenwechsel(heute());
    const rows: Array<[string, string]> = [
      [T(l, 'Versicherungskennzeichen', 'Insurance plate'), T(l, `Pflicht, ab ${eur(R.kennzeichen_haftpflicht_ab, l, 2)} im Jahr (Haftpflicht, Fahrer ab ${num(R.kennzeichen_ab_fahreralter, l)}, Preis eines großen Versicherers)`, `required, from ${eur(R.kennzeichen_haftpflicht_ab, l, 2)} a year (liability, riders ${num(R.kennzeichen_ab_fahreralter, l)}+, a large insurer's price)`)],
      [T(l, 'Gültig', 'Valid'), T(l, `jeweils bis Ende Februar; ab ${jour(wechsel, l)} brauchen Sie ein neues Kennzeichen`, `until the end of February; from ${jour(wechsel, l)} you need a new plate`)],
      [T(l, 'Helm', 'Helmet'), T(l, 'Pflicht (geeigneter Schutzhelm)', 'required (suitable protective helmet)')],
      [T(l, 'Radweg', 'Cycle path'), T(l, 'nicht erlaubt, Sie fahren auf der Fahrbahn', 'not allowed, you ride on the road')],
    ];
    if (p.darf && p.nurInland) rows.unshift([T(l, 'Bis zum 16. Geburtstag', 'Until your 16th birthday'), T(l, 'nur in Deutschland', 'only in Germany')]);
    return {
      verdict: true,
      reponse: p.darf ? T(l, 'Ja, Sie dürfen', 'Yes, you may') : !p.altGenug ? T(l, `Nein, erst ab ${num(R.am_mindestalter, l)} Jahren`, `No, not before age ${num(R.am_mindestalter, l)}`) : T(l, 'Nein, Ihnen fehlt die Klasse AM', 'No, you need a class AM licence'),
      ton: p.darf ? 'favorable' : 'defavorable',
      head: [p.darf ? (v.fs === 2 ? T(l, 'Ihr Autoführerschein Klasse B enthält Klasse AM. Das brauchen Sie noch', 'Your class B car licence includes class AM. You still need') : T(l, 'Sie haben Klasse AM. Das brauchen Sie noch', 'You hold class AM. You still need')) : T(l, 'Die Mofa-Prüfbescheinigung reicht nicht', 'A moped test certificate is not enough'), ''],
      rows,
      sources: T(l, '§ 6 Abs. 3 und § 10 FeV; § 3 Abs. 3, § 4 Abs. 3 und § 52 FZV (Verkehrsjahr ab 1. März); § 21a Abs. 2, § 2 Abs. 4 und § 39 Abs. 7 StVO; Preis: HUK-Coburg, Verkehrsjahr 2026/2027.', 'Sections 6(3) and 10 Driving Licence Regulations; sections 3(3), 4(3) and 52 Vehicle Registration Regulations (traffic year from 1 March); sections 21a(2), 2(4) and 39(7) Road Traffic Regulations; price: HUK-Coburg, traffic year 2026/2027.'),
      ensuite: p.darf
        ? { texte: T(l, 'Schließen Sie die Versicherung ab, bevor Sie losfahren: ohne Kennzeichen ist die Fahrt nicht erlaubt.', 'Take out the insurance before you ride: without the plate the trip is not allowed.'), lien: vers(l, 'e-bike-versicherung', 'Versicherungskennzeichen und Versicherung', 'Insurance plate and cover') }
        : { texte: T(l, 'Ein Pedelec bis 25 km/h dürfen Sie ohne Führerschein fahren.', 'You may ride a Pedelec up to 25 km/h without a licence.'), lien: vers(l, 'pedelec', 'Was ein Pedelec ist', 'What counts as a Pedelec') },
    };
  },
});
