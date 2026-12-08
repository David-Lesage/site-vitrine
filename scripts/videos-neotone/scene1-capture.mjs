// Scène 1 « Tu frappes, la main frappe » — partie APP : vraie réaction de l'app aux frappes MIDI.
// Sortie : audits/2026-12-08-videos-midi-neotone/brut/scene1/ (images horodatées + son + frappes.json)
import path from 'node:path';
import fs from 'node:fs';
import { PHRASE, BOUCLE_S } from './scene1-phrase.mjs';
import { lancer, ouvrirApp, enregistrer, notesDuPan, attendre, SITE, LANG_APP } from './lib.mjs';

const VP = { width: 1800, height: 1500 };
const DOSSIER = path.join(SITE, 'audits/2026-12-08-videos-midi-neotone/brut', LANG_APP, 'scene1');


const { browser, page } = await lancer({ largeur: VP.width, hauteur: VP.height, echelle: 1 });
await ouvrirApp(page, '/');
const pan = await notesDuPan(page);
const principaux = pan.filter((n) => !n.mutant);
const rect = await page.evaluate(() => { const r = {}; for (const [k, s] of [['svg', '#handpan-svg'], ['mains', '.pr-mains-webgl']]) { const e = document.querySelector(s); if (e) { const b = e.getBoundingClientRect(); r[k] = [b.x, b.y, b.width, b.height]; } } return r; });
await page.screenshot({ path: path.join(path.dirname(DOSSIER), 'scene1-repere.png') });
const res = await enregistrer(page, DOSSIER, (BOUCLE_S + 3) * 1000, async () => {
  await page.evaluate(({ phrase, notes }) => {
    const t0 = performance.now();
    window.__frappes = [];
    for (const [t, i] of phrase) setTimeout(() => { window.__frappes.push({ t: performance.now() - window.__sonApp.t0, i, midi: notes[i].midi }); window.__fauxNeotone.frappe(notes[i].midi, 112, 220); }, t * 1000 - (performance.now() - t0));
  }, { phrase: PHRASE, notes: principaux });
});
const frappes = await page.evaluate(() => window.__frappes);
fs.writeFileSync(path.join(DOSSIER, 'frappes.json'), JSON.stringify({ frappes, principaux, rect, viewport: VP }, null, 1));
console.log('images', res.images.length, 'son', !!res.audio, 'frappes', frappes.length, JSON.stringify(rect));
await browser.close();
