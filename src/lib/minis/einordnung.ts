/** Outil de la page Pedelec : vélo au sens de la loi, S-Pedelec ou véhicule à moteur (§ 1 Abs. 3 StVG, Ländererlasse Rdnr. 5-6). */
import { einordnen } from '../engine';
import { P } from '../engine/params';
import { T, num, vers, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const R = P.recht;
export default (l: L): MiniSpec => ({
  title: T(l, 'Ist mein E-Bike rechtlich ein Fahrrad?', 'Is my e-bike legally a bicycle?'),
  cta: '',
  lignesLibres: 'Verdict juridique, aucun montant.',
  exemple: T(l, 'Beispiel: Motor mit 250 W, Unterstützung bis 25 km/h, Schiebehilfe bis 6 km/h', 'Example: 250 W motor, assistance up to 25 km/h, walk assist up to 6 km/h'),
  inputs: [
    { id: 'w', label: T(l, 'Nenndauerleistung des Motors', 'Motor’s rated continuous power'), def: R.pedelec_leistung_w, unit: 'W', max: 5000, decisif: true, help: T(l, 'Steht auf dem Typenschild oder im Datenblatt, nicht die Spitzenleistung.', 'On the rating plate or data sheet; not the peak power.') },
    { id: 'kmh', label: T(l, 'Motor unterstützt bis', 'Motor assists up to'), def: R.pedelec_abschalt_kmh, unit: 'km/h', max: 100, decisif: true },
    { id: 'ohne', label: T(l, 'Fährt ohne Treten bis (Schiebehilfe, Gasgriff)', 'Moves without pedalling up to (walk assist, throttle)'), def: R.schiebehilfe_kmh, unit: 'km/h', max: 100, decisif: true },
  ],
  run: (v) => {
    const k = einordnen(v.w, v.kmh, v.ohne);
    if (k === 'pedelec') return {
      verdict: true, reponse: T(l, 'Ja, ein Fahrrad (Pedelec)', 'Yes, a bicycle (Pedelec)'), ton: 'favorable',
      head: [T(l, 'Kein Kraftfahrzeug nach § 1 Abs. 3 StVG', 'Not a motor vehicle under section 1(3) Road Traffic Act'), ''],
      rows: [[T(l, 'Führerschein, Kennzeichen, Helmpflicht', 'Licence, plate, compulsory helmet'), T(l, 'nicht nötig', 'not required')], [T(l, 'Radwege', 'Cycle paths'), T(l, 'wie mit dem Fahrrad', 'as on a normal bicycle')], [T(l, 'Als Dienstrad', 'As a company bike'), T(l, '0,25-%-Regel', '0.25% rule')]],
      sources: T(l, `§ 1 Abs. 3 StVG: höchstens ${num(R.pedelec_leistung_w, l)} W, Abschaltung bei ${num(R.pedelec_abschalt_kmh, l)} km/h, ohne Treten höchstens ${num(R.schiebehilfe_kmh, l)} km/h.`, `Section 1(3) Road Traffic Act: at most ${num(R.pedelec_leistung_w, l)} W, cut-off at ${num(R.pedelec_abschalt_kmh, l)} km/h, at most ${num(R.schiebehilfe_kmh, l)} km/h without pedalling.`),
      ensuite: { texte: T(l, 'Sie fahren wie mit jedem Fahrrad, ein Helm bleibt freiwillig.', 'You ride as on any bicycle; a helmet is optional.'), lien: vers(l, 'dienstrad-rechner', 'Als Dienstrad durchrechnen', 'Work it out as a company bike') },
    };
    if (k === 'spedelec') return {
      verdict: true, reponse: T(l, 'Nein, ein Kleinkraftrad (S-Pedelec oder E-Bike mit Gasgriff)', 'No, a small motorcycle (S-Pedelec or throttle e-bike)'), ton: 'attention',
      head: [T(l, 'Ein Kraftfahrzeug: andere Regeln als für Fahrräder', 'A motor vehicle: rules differ from bicycles'), ''],
      rows: [[T(l, 'Führerschein', 'Licence'), T(l, 'Klasse AM (in B enthalten)', 'class AM (included in B)')], [T(l, 'Versicherungskennzeichen', 'Insurance plate'), T(l, 'Pflicht', 'required')], [T(l, 'Dienstrad-Besteuerung', 'Company bike tax'), T(l, 'wie Dienstwagen, nicht 0,25-%-Fahrradregel', 'as a company car, not the 0.25% bicycle rule')]],
      sources: T(l, '§ 1 Abs. 3 StVG; § 6 FeV; § 4 Abs. 3 FZV; Ländererlasse vom 9. Januar 2020, Rdnr. 6.', 'Section 1(3) Road Traffic Act; section 6 Driving Licence Regulations; section 4(3) Vehicle Registration Regulations; state decrees of 9 January 2020, no. 6.'),
      ensuite: { texte: T(l, 'Prüfen Sie, was Sie fürs S-Pedelec brauchen.', 'Check what you need for an S-Pedelec.'), lien: vers(l, 's-pedelec', 'S-Pedelec: Ihre Pflichten', 'S-Pedelec: your obligations') },
    };
    return {
      verdict: true, reponse: T(l, 'Nein, und auch kein S-Pedelec mehr', 'No, and no longer an S-Pedelec either'), ton: 'defavorable',
      head: [T(l, `Unterstützung über ${num(R.spedelec_kmh, l)} km/h`, `Assistance above ${num(R.spedelec_kmh, l)} km/h`), ''],
      rows: [[T(l, 'Klasse AM', 'Class AM'), T(l, 'reicht nicht', 'not sufficient')], [T(l, 'Straßenverkehr', 'Public roads'), T(l, 'nur mit passender Genehmigung und Fahrerlaubnis', 'only with the matching approval and licence')]],
      sources: T(l, '§ 1 Abs. 3 StVG; § 6 FeV (Klasse AM: Fahrzeuge der Klasse L1e-B).', 'Section 1(3) Road Traffic Act; section 6 Driving Licence Regulations (class AM: L1e-B vehicles).'),
      ensuite: { texte: T(l, 'Fragen Sie die Zulassungsstelle Ihres Kreises, bevor Sie damit fahren.', 'Ask your local vehicle registration office before riding it.'), lien: vers(l, 's-pedelec', 'Was für 45 km/h gilt', 'What applies at 45 km/h') },
    };
  },
});
