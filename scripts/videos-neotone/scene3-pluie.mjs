// Scène 3 « Façon Guitar Hero » — Pluie de notes / Handpan Hero, frappes MIDI jugées par l'app
// (✓ juste · ⏪ trop tôt · ⏩ trop tard · ✗ mauvaise note), mélodie « Au clair de la lune ».
// Pour viser des instants précis, on lit (sans rien modifier) l'instance de la Pluie : son origine de
// temps audio et les notes attendues. Les décalages voulus sont joués exprès pour montrer chaque verdict.
import path from 'node:path';
import fs from 'node:fs';
import { lancer, ouvrirApp, aller, attendre, enregistrer, cadencer, encoderBoucle, decalageSon, SITE, LANG_APP } from './lib.mjs';

const MORCEAU = { fr: 'Au clair de la lune' }[LANG_APP] || 'Au clair de la lune';
// décalage voulu (ms) par note jouée, dans l'ordre ; 'faux' = autre note du pan
const DECALAGES = [0, 10, -10, -230, 0, 220, 0, 'faux', 0, 0, 0, 0, 0, 0, 0, 0];
const DOSSIER = path.join(SITE, 'audits/2026-12-08-videos-midi-neotone/brut', LANG_APP, 'scene3');

const { browser, page } = await lancer({ largeur: 2200, hauteur: 1650, echelle: 1 });
await ouvrirApp(page, '/');
// lecture seule : on garde une référence à l'instance de la Pluie quand elle tourne
await page.evaluate(async () => {
  const { RainView } = await import('/melody/rain-view.ts');
  const p = RainView.prototype; const o = p.tick;
  p.tick = function (...a) { window.__pluie = this; return o.apply(this, a); };
});
await aller(page, 'pluie-notes', 3000);
await page.getByText(MORCEAU, { exact: true }).first().click();
await attendre(4000);

const DEBUT_S = 1.0, DUREE_S = 10, CLIP_S = 1.4; // CLIP_S : la boucle démarre pendant le décompte (≈ « 2 »)
const res = await enregistrer(page, DOSSIER, (DEBUT_S + CLIP_S + DUREE_S + 2.5) * 1000, async () => {
  await attendre(DEBUT_S * 1000 - 600);
  await page.evaluate(() => document.querySelector('.rain-play').click());
  await page.waitForFunction(() => window.__pluie && window.__pluie.playing, null, { timeout: 5000 });
  await page.evaluate((DEC) => {
    const rv = window.__pluie; const ctx = rv.audio();
    const m = rv.ctx.getMelody();
    const msq = 60000 / ((m.bpm * rv.tempoMult) || 80);
    const N = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
    const midi = (s) => { const x = /^([A-G][#b]?)(-?\d)$/.exec(s); return x ? 12 * (+x[2] + 1) + N[x[1]] : null; };
    const at = rv.attendus().filter((a) => a.surPan && a.noteName).sort((a, b) => a.startTicks - b.startTicks);
    const pan = [...rv.targets.keys()].map(midi).filter((x) => x);
    window.__frappes = []; window.__plan = [];
    at.slice(0, DEC.length).forEach((a, i) => {
      const d = DEC[i];
      let n = midi(a.noteName);
      if (d === 'faux') n = pan.find((p) => p !== n && Math.abs(p - n) <= 5 && p !== midi(at[i + 1]?.noteName || '')) ?? pan[0];
      const T = rv.tickToAudio(a.startTicks, msq) + (typeof d === 'number' ? d : 0) / 1000;
      const ms = (T - ctx.currentTime) * 1000;
      window.__plan.push({ i, note: a.noteName, d, ms: Math.round(ms) });
      if (ms > 0) setTimeout(() => { window.__frappes.push({ t: performance.now() - window.__sonApp.t0, midi: n }); window.__fauxNeotone.frappe(n, 110, 180); }, ms);
    });
  }, DECALAGES);
});
const plan = await page.evaluate(() => { const rv = window.__pluie; const at = rv.attendus().filter((a) => a.surPan && a.noteName).sort((a, b) => a.startTicks - b.startTicks); return { plan: window.__plan, frappes: window.__frappes, verdicts: at.slice(0, 16).map((a) => a.noteName + ':' + (rv.judged.get(a.id) || '-')) }; });
console.log(plan.verdicts.join(' '));
fs.writeFileSync(path.join(DOSSIER, 'frappes.json'), JSON.stringify(plan, null, 1));
console.log(JSON.stringify(plan.plan.slice(0, 10)));
const region = null;
const cad = cadencer(DOSSIER, res.images, { fps: 30, debutMs: (DEBUT_S + CLIP_S) * 1000, dureeMs: DUREE_S * 1000 });
const delta = res.audio && plan.frappes.length ? decalageSon(res.audio, plan.frappes.map((f) => f.t / 1000)) : 0;
encoderBoucle({ nom: 'pluie-de-notes', video: path.join(cad, '%05d.jpg'), fps: 30, filtreVideo: process.env.FILTRE || 'crop=1080:1520:560:112', audio: res.audio, audioDebutS: DEBUT_S + CLIP_S - delta - 0.06, dureeS: DUREE_S, fonduS: 0.7, queueS: 0.05, posterS: 4 });
await browser.close();
