// Outils communs aux scènes vidéo « Neotone en USB/MIDI » (08/12/2026).
// - lance un Chromium headless (Playwright déjà en cache sur le Mac, rien n'est ajouté au dépôt) ;
// - remplace navigator.requestMIDIAccess par un faux périphérique nommé comme le vrai Neotone
//   en USB (« Ploytec USB MIDI Junction II », cf. app/neotone-port-nom.ts) ;
// - expose window.__fauxNeotone.frappe(note, vel, durMs) pour envoyer note-on / note-off.
// Variables d'environnement :
//   PW_CORE  chemin du module playwright-core (défaut : ~/OmniRoute/node_modules/playwright-core)
//   APP_URL  adresse de l'app lancée en local (défaut http://localhost:5391)
//   LANG_APP langue de l'app (fr, en, es, de, hu, zh) — défaut fr
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const PW = process.env.PW_CORE || path.join(os.homedir(), 'OmniRoute/node_modules/playwright-core');
export const { chromium } = require(PW);
export const APP_URL = process.env.APP_URL || 'http://localhost:5391';
export const LANG_APP = process.env.LANG_APP || 'fr';

export function trouverChromium() {
  const base = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  const dirs = fs.readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse();
  for (const d of dirs) {
    for (const sub of ['chrome-mac-arm64', 'chrome-mac', 'chrome-mac-x64']) {
      const p = path.join(base, d, sub, 'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
      if (fs.existsSync(p)) return p;
      const p2 = path.join(base, d, sub, 'Chromium.app/Contents/MacOS/Chromium');
      if (fs.existsSync(p2)) return p2;
    }
  }
  return undefined;
}

/** Script injecté AVANT le chargement : faux Neotone USB. */
export const FAUX_MIDI = `(() => {
  const ecouteurs = new Set();
  const input = {
    id: 'faux-neotone-in', name: 'Ploytec USB MIDI Junction II', manufacturer: 'Ploytec GmbH',
    type: 'input', state: 'connected', connection: 'open', version: '1.0',
    onmidimessage: null, onstatechange: null,
    addEventListener(t, f) { if (t === 'midimessage') ecouteurs.add(f); },
    removeEventListener(t, f) { if (t === 'midimessage') ecouteurs.delete(f); },
    open() { return Promise.resolve(input); }, close() { return Promise.resolve(input); },
  };
  const output = {
    id: 'faux-neotone-out', name: 'Ploytec USB MIDI Junction II', manufacturer: 'Ploytec GmbH',
    type: 'output', state: 'connected', connection: 'open', version: '1.0', onstatechange: null,
    send() {}, clear() {}, addEventListener() {}, removeEventListener() {},
    open() { return Promise.resolve(output); }, close() { return Promise.resolve(output); },
  };
  let branche = ${process.env.BRANCHE_TARDIF ? 'false' : 'true'};
  const accesListe = [];
  function fabriqueAcces() {
    const sl = new Set();
    const acces = {
      get inputs() { return new Map(branche ? [[input.id, input]] : []); },
      get outputs() { return new Map(branche ? [[output.id, output]] : []); },
      sysexEnabled: false, onstatechange: null,
      addEventListener(t, f) { if (t === 'statechange') sl.add(f); },
      removeEventListener(t, f) { if (t === 'statechange') sl.delete(f); },
      _emit(port) { const ev = { port, type: 'statechange' }; try { acces.onstatechange && acces.onstatechange(ev); } catch (e) {} sl.forEach((f) => { try { f(ev); } catch (e) {} }); },
    };
    accesListe.push(acces);
    return acces;
  }
  function envoyer(bytes) {
    const ev = { data: new Uint8Array(bytes), timeStamp: performance.now(), receivedTime: performance.now(), target: input, currentTarget: input, type: 'midimessage' };
    try { input.onmidimessage && input.onmidimessage(ev); } catch (e) { console.error(e); }
    ecouteurs.forEach((f) => { try { f(ev); } catch (e) { console.error(e); } });
  }
  window.__fauxNeotone = {
    journal: [],
    noteOn(n, v = 100) { this.journal.push(['on', n, performance.now()]); envoyer([0x90, n, v]); },
    noteOff(n) { envoyer([0x80, n, 0]); },
    frappe(n, v = 100, d = 180) { this.noteOn(n, v); setTimeout(() => this.noteOff(n), d); },
    brancher() { branche = true; accesListe.forEach((a) => { a._emit(input); a._emit(output); }); },
    estBranche() { return branche; },
  };
  Object.defineProperty(Navigator.prototype, 'requestMIDIAccess', {
    configurable: true, writable: true,
    value: function () { return Promise.resolve(fabriqueAcces()); },
  });
})();`;

/** Script injecté AVANT le chargement : tout ce qui part vers ctx.destination est aussi
 *  envoyé dans un MediaStreamAudioDestinationNode, enregistrable par MediaRecorder.
 *  C'est le VRAI son produit par l'app (rien n'est rajouté). */
export const CROCHET_AUDIO = `(() => {
  const proto = AudioNode.prototype;
  const connectNatif = proto.connect;
  const prises = new WeakMap();
  const S = window.__sonApp = { contextes: [], enr: null, morceaux: [], t0: 0, mix: null, mixDest: null };
  function brancherAuMix(p) {
    if (!S.mix) return;
    try { S.mix.createMediaStreamSource(p.stream).connect(S.mixDest); } catch (e) { console.error('[V] mix', e); }
  }
  function prise(ctx) {
    let p = prises.get(ctx);
    if (!p) {
      p = ctx.createMediaStreamDestination();
      prises.set(ctx, p);
      S.contextes.push({ ctx, prise: p });
      brancherAuMix(p);
    }
    return p;
  }
  proto.connect = function (dest, ...rest) {
    const r = connectNatif.apply(this, [dest, ...rest]);
    try {
      if (dest && dest instanceof AudioDestinationNode && this.context !== S.mix) connectNatif.call(this, prise(this.context));
    } catch (e) {}
    return r;
  };
  S.demarrer = () => {
    if (!S.mix) {
      S.mix = new AudioContext({ sampleRate: 48000 });
      S.mixDest = S.mix.createMediaStreamDestination();
      S.contextes.forEach((x) => brancherAuMix(x.prise));
    }
    try { S.mix.resume(); } catch (e) {}
    S.morceaux = [];
    S.enr = new MediaRecorder(S.mixDest.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 192000 });
    S.enr.ondataavailable = (e) => { if (e.data && e.data.size) S.morceaux.push(e.data); };
    S.enr.start(100);
    S.t0 = performance.now();
    return true;
  };
  S.arreter = () => new Promise((res) => {
    if (!S.enr) return res(null);
    S.enr.onstop = async () => {
      const b = new Blob(S.morceaux, { type: 'audio/webm' });
      const buf = new Uint8Array(await b.arrayBuffer());
      let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      res(btoa(bin));
    };
    S.enr.stop();
  });
})();`;

export async function lancer({ largeur = 1600, hauteur = 1000, echelle = 2 } = {}) {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME || trouverChromium(),
    args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--use-angle=metal'],
  });
  const context = await browser.newContext({
    viewport: { width: largeur, height: hauteur }, deviceScaleFactor: echelle,
    locale: LANG_APP === 'zh' ? 'zh-CN' : LANG_APP, permissions: ['midi'],
  });
  await context.addInitScript(FAUX_MIDI);
  await context.addInitScript(CROCHET_AUDIO);
  // Langue de l'app : pré-réglée avant le chargement (clé lue par language-manager).
  await context.addInitScript(`try { localStorage.setItem('handpan_lang', '${LANG_APP}'); try { sessionStorage.setItem('nsync_plus_tard_at', String(Date.now())); } catch (e) {} if (!localStorage.getItem('__init_video')) { localStorage.setItem('__init_video','1'); localStorage.setItem('hps_beta_welcome_seen', new Date().toISOString()); localStorage.setItem('hps_propositions_aide_v1', '0'); localStorage.setItem('hps_tuto_invite_answered', '1'); localStorage.setItem('hps_startup_mode', 'neotone'); localStorage.setItem('hps_startup_mode_asked', new Date().toISOString()); localStorage.setItem('neotone_usb_vu', '1'); localStorage.setItem('neotone_usb_son_jeu', 'app'); localStorage.setItem('neotone_usb_jeu_app', '0'); localStorage.setItem('hs_assistant_soucoupe_garee_v1', '1'); } } catch (e) {}`);
  const page = await context.newPage();
  page.on('pageerror', (e) => console.error('[pageerror]', e.message));
  return { browser, context, page };
}

export const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

/** Capture d'images successives (screenshot PNG) à cadence fixe pendant `dureeMs`. */
export async function capturerSequence(page, dossier, { fps = 25, dureeMs = 8000, clip, pendant } = {}) {
  fs.mkdirSync(dossier, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  let n = 0;
  const frames = [];
  await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 });
  cdp.on('Page.screencastFrame', async (f) => {
    frames.push({ t: Date.now(), data: f.data });
    try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch {}
  });
  const t0 = Date.now();
  const tache = pendant ? pendant() : Promise.resolve();
  await Promise.all([tache, attendre(dureeMs)]);
  await cdp.send('Page.stopScreencast');
  // ré-échantillonnage à fps fixe (on garde la dernière image reçue avant chaque instant)
  const total = Math.round((dureeMs / 1000) * fps);
  let j = 0;
  for (let i = 0; i < total; i++) {
    const t = t0 + (i * 1000) / fps;
    while (j + 1 < frames.length && frames[j + 1].t <= t) j++;
    const f = frames[j];
    if (!f) continue;
    fs.writeFileSync(path.join(dossier, String(n++).padStart(5, '0') + '.png'), Buffer.from(f.data, 'base64'));
  }
  return { images: n, recues: frames.length };
}

/** Notes MIDI du pan affiché (hauteurs exactes, convention 60 = C4), dans l'ordre du dessin. */
export async function notesDuPan(page) {
  return page.evaluate(async () => {
    const st = await import('/state.ts');
    const N = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
    return st.appState.handpanLayout.map((n, i) => {
      const m = /^([A-G][#b]?)(-?\d)$/.exec(n.note);
      return { i, note: n.note, midi: m ? 12 * (Number(m[2]) + 1) + N[m[1]] : null, cx: n.cx, cy: n.cy, r: n.r, ding: !!n.isDing, mutant: !!n.isMutant };
    });
  });
}

/** Ouvre l'app (entrée de test locale, sans compte) sur `route`, ferme la bulle d'accueil. */
export async function ouvrirApp(page, route = '/', attenteMs = 10000) {
  const sep = route.includes('?') ? '&' : '?';
  await page.goto(APP_URL + route + sep + 'test-sans-compte&devgroup=super_beta');
  await attendre(attenteMs);
  await fermerBulles(page);
}
export async function fermerBulles(page) {
  for (let i = 0; i < 2; i++) { await page.keyboard.press('Escape'); await attendre(250); }
  // La soucoupe d'aide flotte au-dessus du pan : on la démonte par sa propre fonction (hors sujet ici).
  await page.evaluate(() => import('/assistant-soucoupe/assistant.ts').then((m) => m.demonterAssistant()).catch(() => {}));
  await attendre(300);
}

/**
 * Enregistre image + VRAI son de l'app pendant `dureeMs` en jouant `choregraphie()`.
 * Renvoie { dossier, images:[{t,f}], audio:chemin|null, decalageAudioMs }.
 * t = ms depuis le début de l'enregistrement (horloge murale).
 */
export async function enregistrer(page, dossier, dureeMs, choregraphie, { qualite = 92, region = null } = {}) {
  fs.rmSync(dossier, { recursive: true, force: true });
  fs.mkdirSync(dossier, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const images = [];
  let k = 0;
  cdp.on('Page.screencastFrame', async (f) => {
    const nom = String(k++).padStart(5, '0') + '.jpg';
    fs.writeFileSync(path.join(dossier, nom), Buffer.from(f.data, 'base64'));
    images.push({ w: f.metadata.timestamp * 1000, f: nom });
    try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch {}
  });
  const vp = page.viewportSize();
  // Zoom de capture (invisible pour la page) : la zone `region` (px CSS) remplit l'image à l'échelle
  // vp.width / region.w — rendu réel à cette échelle, donc net (×2 = Retina).
  if (region) {
    const scale = vp.width / region.w;
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: false, viewport: { x: region.x, y: region.y, width: region.w, height: vp.height / scale, scale } });
    await attendre(300);
  }
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: qualite, everyNthFrame: 1, maxWidth: vp.width, maxHeight: vp.height });
  await attendre(400);
  // Le son : démarré au même instant (horloge murale notée dans la page)
  const sonOk = await page.evaluate(() => window.__sonApp.demarrer());
  const t0Son = await page.evaluate(() => performance.timeOrigin + window.__sonApp.t0);
  const t0 = t0Son;
  // Repère de synchro image : carré magenta 16 px dans le coin haut-gauche (hors recadrage) pendant 0,5 s
  const tRepere = await page.evaluate((o) => new Promise((res) => {
    const d = document.createElement('div');
    d.style.cssText = `position:fixed;left:${o.x}px;top:${o.y}px;width:16px;height:16px;background:#ff00ff;z-index:2147483647;pointer-events:none`;
    document.documentElement.appendChild(d);
    requestAnimationFrame(() => { const t = performance.now() - window.__sonApp.t0; setTimeout(() => d.remove(), 500); res(t); });
  }), region ? { x: region.x, y: region.y } : { x: 0, y: 0 });
  await Promise.all([choregraphie(), attendre(dureeMs)]);
  const b64 = sonOk ? await page.evaluate(() => window.__sonApp.arreter()) : null;
  await cdp.send('Page.stopScreencast');
  if (region) { try { await page.setViewportSize(vp); } catch {} }
  let audio = null;
  if (b64) { audio = path.join(dossier, 'son.webm'); fs.writeFileSync(audio, Buffer.from(b64, 'base64')); }
  let liste = images.map((x) => ({ t: x.w - t0, f: x.f })).sort((a, b) => a.t - b.t);
  // recale l'horloge des images sur le repère magenta
  const kr = trouverRepere(dossier, liste);
  let correction = 0;
  if (kr >= 0) { correction = liste[kr].t - tRepere; liste = liste.map((x) => ({ t: x.t - correction, f: x.f })); }
  console.log(`[image] ${liste.length} images, repère ${kr >= 0 ? 'trouvé' : 'ABSENT'}, correction ${correction.toFixed(0)} ms`);
  fs.writeFileSync(path.join(dossier, 'images.json'), JSON.stringify(liste));
  return { dossier, images: liste, audio, t0 };
}

function trouverRepere(dossier, liste) {
  const n = Math.min(liste.length, 120);
  const tmp = path.join(dossier, '_rep');
  fs.mkdirSync(tmp, { recursive: true });
  liste.slice(0, n).forEach((x, i) => fs.copyFileSync(path.join(dossier, x.f), path.join(tmp, String(i).padStart(5, '0') + '.jpg')));
  const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-framerate', '30', '-i', path.join(tmp, '%05d.jpg'), '-vf', 'crop=8:8:4:4,scale=1:1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  fs.rmSync(tmp, { recursive: true, force: true });
  for (let i = 0; i < raw.length / 3; i++) { const [r, g, b] = [raw[3 * i], raw[3 * i + 1], raw[3 * i + 2]]; if (r > 200 && g < 80 && b > 200) return i; }
  return -1;
}

/**
 * Fabrique un dossier d'images à cadence fixe (fps) à partir des captures horodatées,
 * de `debutMs` à `debutMs + dureeMs`.
 */
export function cadencer(dossier, images, { fps = 30, debutMs = 0, dureeMs }) {
  const out = path.join(dossier, 'cadence');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out);
  const total = Math.round((dureeMs / 1000) * fps);
  let j = 0;
  for (let i = 0; i < total; i++) {
    const t = debutMs + (i * 1000) / fps;
    while (j + 1 < images.length && images[j + 1].t <= t) j++;
    fs.copyFileSync(path.join(dossier, images[j].f), path.join(out, String(i).padStart(5, '0') + '.jpg'));
  }
  return out;
}

export const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
export function sortieMedias(langue = LANG_APP) {
  const d = path.join(SITE, 'public/handpan-app/video/neotone', langue);
  fs.mkdirSync(d, { recursive: true });
  return d;
}
function ff(args) { execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' }); }

/**
 * Encode une boucle : vidéo (dossier cadencé ou fichier) + son.
 * - `video` : motif d'images (…/%05d.jpg) à `fps`, ou un fichier vidéo ;
 * - `filtreVideo` : chaîne -vf (recadrage, échelle) ;
 * - `audio` : fichier son, `audioDebutS` = instant (dans le fichier son) qui correspond à l'image 0 ;
 * - `queueS` : la résonance après la fin de boucle est REPLIÉE sur le début (bouclage sans coupure).
 * Produit <nom>.mp4 (H.264 + AAC), <nom>.webm (VP9 + Opus), <nom>-poster.webp (image `posterS`).
 */
export function encoderBoucle({ nom, video, fps = 30, filtreVideo, fonduS = 0, audio, audioDebutS = 0, dureeS, queueS = 2.5, posterS = 1, crf = 24, crfVp9 = 36, langue }) {
  const dest = sortieMedias(langue);
  const tmp = path.join(os.tmpdir(), 'boucle-' + nom);
  fs.mkdirSync(tmp, { recursive: true });
  const entreeV = video.includes('%') ? ['-framerate', String(fps), '-i', video] : ['-i', video];
  let mixWav = null;
  if (audio) {
    mixWav = path.join(tmp, 'mix.wav');
    const a = audioDebutS, L = dureeS, q = queueS;
    // corps [a, a+L] + queue [a+L, a+L+q] repliée sur le début ; normalisation ≈ -16 LUFS
    const fc = `[0:a]aresample=48000,asplit=2[x][y];` +
      `[x]atrim=start=${a}:end=${a + L},asetpts=PTS-STARTPTS[corps];` +
      `[y]atrim=start=${a + L}:end=${a + L + q},asetpts=PTS-STARTPTS,apad=whole_dur=${L}[queue];` +
      `[corps][queue]amix=inputs=2:duration=first:normalize=0,atrim=end=${L}${fonduS > 0 ? `,afade=t=out:st=${L - fonduS}:d=${fonduS}` : ''},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[o]`;
    ff(['-i', audio, '-filter_complex', fc, '-map', '[o]', '-ac', '2', mixWav]);
  }
  // Vidéo de travail (lossless-ish) : recadrage + fondu final vers la 1re image (bouclage sans saut)
  const travail = path.join(tmp, 'travail.mp4');
  const base = `[0:v]${filtreVideo ? filtreVideo + ',' : ''}fps=${fps},format=yuv444p`;
  const fc = fonduS > 0
    ? `${base},split[a][b];[a]trim=end=${dureeS},setpts=PTS-STARTPTS,fps=${fps},settb=AVTB[c];[b]trim=end=${fonduS},setpts=PTS-STARTPTS,fps=${fps},settb=AVTB[d];[c][d]xfade=transition=fade:duration=${fonduS}:offset=${dureeS - fonduS}[v]`
    : `${base},trim=end=${dureeS},setpts=PTS-STARTPTS[v]`;
  ff([...entreeV, '-filter_complex', fc, '-map', '[v]', '-c:v', 'libx264', '-crf', '10', '-preset', 'fast', '-pix_fmt', 'yuv444p', travail]);
  const vEntree = ['-i', travail];
  const vf = 'format=yuv420p';
  const audIn = mixWav ? ['-i', mixWav] : [];
  const mapA = mixWav ? ['-map', '1:a'] : [];
  ff([...vEntree, ...audIn, '-t', String(dureeS), '-vf', vf, '-map', '0:v', ...mapA,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-profile:v', 'high', '-r', String(fps),
    ...(mixWav ? ['-c:a', 'aac', '-b:a', '128k'] : []), '-movflags', '+faststart', path.join(dest, nom + '.mp4')]);
  ff([...vEntree, ...audIn, '-t', String(dureeS), '-vf', vf, '-map', '0:v', ...mapA,
    '-c:v', 'libvpx-vp9', '-crf', String(crfVp9), '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-r', String(fps),
    ...(mixWav ? ['-c:a', 'libopus', '-b:a', '96k'] : []), path.join(dest, nom + '.webm')]);
  ff(['-ss', String(posterS), '-i', path.join(dest, nom + '.mp4'), '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', path.join(dest, nom + '-poster.webp')]);
  const poids = ['.mp4', '.webm', '-poster.webp'].map((s) => `${nom}${s} ${(fs.statSync(path.join(dest, nom + s)).size / 1e6).toFixed(2)} Mo`);
  console.log(poids.join(' · '));
  return dest;
}

/** Attaques détectées dans un fichier son (s). Simple enveloppe crête, suffisante pour caler. */
export function attaques(fichier, seuil = 0.06) {
  const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', fichier, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const d = new Int16Array(raw.buffer, raw.byteOffset, raw.length >> 1);
  const win = 40, env = [];
  for (let i = 0; i + win < d.length; i += win) { let m = 0; for (let j = i; j < i + win; j++) m = Math.max(m, Math.abs(d[j])); env.push(m / 32768); }
  const on = [];
  for (let k = 4; k < env.length; k++) {
    const avant = Math.max(...env.slice(k - 4, k)) || 1e-4;
    if (env[k] > seuil && env[k] > 1.6 * avant) { const t = (k * win) / 8000; if (!on.length || t - on[on.length - 1] > 0.1) on.push(t); }
  }
  return on;
}

/**
 * Décalage son ↔ horloge des frappes : renvoie delta (s) tel que le son d'une frappe envoyée à
 * l'instant T (s, depuis t0) se trouve à T - delta dans le fichier son. Médiane sur les frappes.
 */
export function decalageSon(fichier, frappesS) {
  const on = attaques(fichier);
  const ecarts = [];
  for (const f of frappesS) {
    let best = null;
    for (const o of on) if (Math.abs(o - f) < 0.35 && (best === null || Math.abs(o - f) < Math.abs(best - f))) best = o;
    if (best !== null) ecarts.push(f - best);
  }
  ecarts.sort((a, b) => a - b);
  const delta = ecarts.length ? ecarts[ecarts.length >> 1] : 0;
  console.log(`[son] ${on.length} attaques, ${ecarts.length}/${frappesS.length} appariées, décalage ${(delta * 1000).toFixed(0)} ms`);
  return delta;
}

/** Ouvre une destination de l'app par sa propre navigation (guide/app-navigate.ts). */
export async function aller(page, dest, attenteMs = 3000) {
  await page.evaluate((d) => import('/guide/app-navigate.ts').then((m) => m.navigateTo({ dest: d })), dest);
  await attendre(attenteMs);
}

/** Programme des frappes MIDI dans la page : [[t (s), midi, vélocité?, durée ms?], …]. Instants notés. */
export async function programmerFrappes(page, phrase) {
  await page.evaluate((phrase) => {
    const t0 = performance.now();
    window.__frappes = [];
    for (const [t, m, v = 110, d = 200] of phrase) setTimeout(() => {
      window.__frappes.push({ t: performance.now() - window.__sonApp.t0, midi: m });
      window.__fauxNeotone.frappe(m, v, d);
    }, Math.max(0, t * 1000 - (performance.now() - t0)));
  }, phrase);
}
export const frappesNotees = (page) => page.evaluate(() => window.__frappes || []);

/** Capture + encodage d'une scène « une seule vue » (cas général). */
export async function sceneSimple({ page, nom, dossier, region, phrase, dureeS, debutS = 1.2, fonduS = 0, posterS = 1, decalageVisuelS = 0.06, attenteAvantS = 0.6 }) {
  const res = await enregistrer(page, dossier, (debutS + dureeS + 3) * 1000, async () => {
    await attendre(attenteAvantS * 1000 * 0);
    await programmerFrappes(page, phrase.map(([t, ...r]) => [t + debutS, ...r]));
  }, { region });
  const frappes = await frappesNotees(page);
  fs.writeFileSync(path.join(dossier, 'frappes.json'), JSON.stringify({ frappes, region, phrase }, null, 1));
  const cad = cadencer(dossier, res.images, { fps: 30, debutMs: debutS * 1000, dureeMs: dureeS * 1000 });
  let audioDebutS = debutS;
  if (res.audio && frappes.length) audioDebutS = debutS - decalageSon(res.audio, frappes.map((f) => f.t / 1000)) - decalageVisuelS;
  return encoderBoucle({ nom, video: path.join(cad, '%05d.jpg'), fps: 30, audio: res.audio, audioDebutS, dureeS, fonduS, queueS: fonduS ? 0.05 : 2.5, posterS });
}
