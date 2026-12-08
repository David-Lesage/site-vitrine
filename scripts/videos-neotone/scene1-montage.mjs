// Scène 1 — montage : instrument (illustration) | app (capture réelle) + vrai son de l'app.
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium, trouverChromium, SITE, LANG_APP, cadencer, encoderBoucle, decalageSon } from './lib.mjs';
import { TEXTES, COULEURS } from './textes.mjs';
import { BOUCLE_S } from './scene1-phrase.mjs';

const FPS = 30, DEBUT_S = 0.25, HALF = { w: 800, h: 660 };
const B = path.join(SITE, 'audits/2026-12-08-videos-midi-neotone/brut', LANG_APP, 'scene1');
const T = TEXTES[LANG_APP];
const meta = JSON.parse(fs.readFileSync(path.join(B, 'frappes.json')));
const images = JSON.parse(fs.readFileSync(path.join(B, 'images.json')));
const angles = meta.principaux.map((n) => Math.atan2(n.cx - 500, -(n.cy - 490)) * 180 / Math.PI);
const frappesS = meta.frappes.map((f) => f.t / 1000);

// 1) moitié « app » : images cadencées
const cad = cadencer(B, images, { fps: FPS, debutMs: DEBUT_S * 1000, dureeMs: BOUCLE_S * 1000 });

// 2) moitié « instrument » : rendue image par image aux instants exacts des frappes
const instDir = path.join(B, 'instrument'); fs.rmSync(instDir, { recursive: true, force: true }); fs.mkdirSync(instDir);
const br = await chromium.launch({ executablePath: trouverChromium() });
const pg = await br.newPage({ viewport: { width: HALF.w, height: HALF.h }, deviceScaleFactor: 1 });
await pg.goto('file://' + path.join(path.dirname(new URL(import.meta.url).pathname), 'instrument.html') + `?w=${HALF.w}&h=${HALF.h}&img=` + encodeURIComponent('file://' + path.join(SITE, 'public/images/neotone-1-cutout.webp')));
await pg.waitForFunction(() => window.pret());
await pg.evaluate((c) => window.configurer(c), {
  angles, labels: { titre: T.instrument, sous: T.illustration },
  frappes: meta.frappes.map((f) => ({ t: f.t / 1000 + 0.03, i: f.i, couleur: COULEURS[meta.principaux[f.i].note[0]] })),
});
const N = Math.round(BOUCLE_S * FPS);
for (let i = 0; i < N; i++) {
  await pg.evaluate((t) => window.dessiner(t), DEBUT_S + i / FPS);
  await pg.screenshot({ path: path.join(instDir, String(i).padStart(5, '0') + '.png') });
}
// libellé de la moitié app (PNG transparent)
await pg.setContent(`<html><body style="margin:0;background:transparent"><div style="width:${HALF.w}px;height:90px;background:linear-gradient(#070b1a 55%,rgba(7,11,26,0));text-align:center;font-family:Poppins,'Helvetica Neue',Arial,sans-serif;font-size:30px;font-weight:600;color:#f4d27a;padding-top:22px;box-sizing:border-box">${T.app}</div></body></html>`);
await pg.screenshot({ path: path.join(B, 'label-app.png'), omitBackground: true, clip: { x: 0, y: 0, width: HALF.w, height: 90 } });
await br.close();

// 3) composition (intermédiaire quasi sans perte)
const s = 1; // capture 1:1 dans une grande fenêtre (1800×1500) : le pan est dessiné en pixels réels
const crop = { x: 450, y: 178, w: 900, h: 742 };
const inter = path.join(B, 'compose.mp4');
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
  '-framerate', String(FPS), '-i', path.join(instDir, '%05d.png'),
  '-framerate', String(FPS), '-i', path.join(cad, '%05d.jpg'),
  '-i', path.join(B, 'label-app.png'),
  '-filter_complex', `[1:v]crop=${crop.w}:${crop.h}:${crop.x}:${crop.y},scale=${HALF.w}:${HALF.h}:flags=lanczos[app];[app][2:v]overlay=0:0[appl];[0:v][appl]hstack=2,drawbox=x=${HALF.w - 1}:y=0:w=2:h=ih:color=0x2a3352@1:t=fill[v]`,
  '-map', '[v]', '-c:v', 'libx264', '-crf', '12', '-preset', 'medium', '-pix_fmt', 'yuv444p', inter], { stdio: 'inherit' });

// 4) son : calé sur les frappes, résonance repliée, normalisé
const delta = decalageSon(path.join(B, 'son.webm'), frappesS);
encoderBoucle({ nom: 'tu-frappes-la-main-frappe', video: inter, fps: FPS, audio: path.join(B, 'son.webm'), audioDebutS: DEBUT_S - delta - 0.06, dureeS: BOUCLE_S, posterS: 1.7 });
