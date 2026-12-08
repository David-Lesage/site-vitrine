// Recadre les captures brutes de Neotone Connexion et du Neotone Sampler (fenêtre Chrome entière, Retina 3070×1860)
// en webp par langue : public/handpan-app/img/neotone-v2/<lang>/<nom>.webp
// Masque le badge « Claude travaille ici » et la soucoupe quand ils tombent dans le cadre
// (remplissage ligne par ligne entre les pixels de gauche et de droite de la zone).
// Usage : node scripts/neotone-recadrer-captures.mjs [--apercu]   (--apercu : écrit aussi une planche HTML dans le scratchpad)
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'

const BRUT = 'audits/2026-12-08-captures-neotone-connexion-nettes'
const SORTIE = 'public/handpan-app/img/neotone-v2'
const W = 3070, H = 1860
const LANGUES = ['fr', 'en', 'es', 'de', 'hu', 'zh']
const BADGE = [1370, 284, 1700, 366] // x0,y0,x1,y1 (bannière « Claude travaille ici », position fixe)

// vue brute → [nom sur le site, cadre x,y,w,h]
const SAMPLER = [178, 312, 2718, 1520] // sous le liseré orange du haut de page
const VUES = {
  etat: ['connexion-etat', [560, 418, 1955, 1222]],
  memoires: ['connexion-quickload-glisser', [159, 468, 1108, 779]],
  gammes: ['connexion-synchro', [581, 610, 1916, 1198]],
  doublons: ['connexion-doublons', [780, 712, 1510, 944]],
  enregistrements: ['connexion-enregistrements', [581, 610, 1916, 1198]],
  'sampler-drum': ['sampler-vue-ensemble-drum', SAMPLER],
  'sampler-grille': ['sampler-grille-pads-mix', SAMPLER],
  'sampler-basse': ['sampler-module-basse', SAMPLER],
  'sampler-kits': ['sampler-tous-mes-kits', SAMPLER],
}
// Masques de la soucoupe (trouvés par recherche du motif, coordonnées de l'image brute x0,y0,x1,y1).
// Sauf exception, la soucoupe est au même endroit dans toutes les langues pour une même vue.
const SOUCOUPE = {"etat": [[2250, 1560, 2406, 1686]], "memoires": [[994, 1292, 1150, 1418]], "gammes": [[2518, 396, 2674, 522]], "doublons": [[2402, 308, 2558, 434]], "enregistrements": [[814, 1560, 970, 1686]], "sampler-drum": [[2070, 844, 2226, 970]], "sampler-grille": [[2070, 1472, 2226, 1598]], "sampler-basse": [[2070, 932, 2226, 1058]], "sampler-kits": [[2162, 932, 2318, 1058]]}
const SOUCOUPE_LANGUE = {"en-etat": [[2518, 396, 2674, 522]], "es-etat": [[2250, 1472, 2406, 1598]], "de-etat": [[2250, 1648, 2406, 1774]], "hu-etat": [[2250, 1560, 2406, 1686]], "hu-gammes": [[2902, 404, 3058, 530]], "hu-sampler-kits": [[2338, 1024, 2494, 1150]], "zh-etat": [[2250, 1380, 2406, 1506]]}
// La puce « Ploytec … connecté » passe sous le badge quand la puce « Copier le lien » est affichée : on l'efface en entier
const PUCE = { fr: 1102, en: 1030, es: 1214, de: 1178, hu: 1130, zh: 1010 }
const PUCE_VUES = { 'sampler-grille': 'tous', 'sampler-basse': 'tous', 'sampler-drum': ['zh'] }
const MASQUES = (l, vue) => {
  const m = [...(SOUCOUPE_LANGUE[`${l}-${vue}`] || SOUCOUPE[vue] || [])]
  const pv = PUCE_VUES[vue]
  if (pv === 'tous' || (pv && pv.includes(l))) m.push([PUCE[l], 290, 1700, 372])
  return m
}
// Le texte d'introduction des doublons n'a pas la même hauteur selon la langue : on cale le cadre sur le titre du groupe
const Y_LANGUE = { 'en-doublons': 674, 'es-doublons': 708, 'de-doublons': 708, 'hu-doublons': 712, 'zh-doublons': 638 }

const GARDER_DAVID = { 'fr-memoires': true } // le FR de la Quick Load reste l'image fournie par David

function lire(png) {
  return execFileSync('ffmpeg', ['-v', 'error', '-i', png, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: W * H * 3 + 1024 })
}
function masquer(buf, [x0, y0, x1, y1]) {
  x0 = Math.max(4, x0); x1 = Math.min(W - 5, x1); y0 = Math.max(0, y0); y1 = Math.min(H - 1, y1)
  for (let y = y0; y <= y1; y++) {
    const g = (y * W + x0 - 3) * 3, d = (y * W + x1 + 3) * 3
    for (let x = x0; x <= x1; x++) {
      const t = (x - x0) / Math.max(1, x1 - x0), o = (y * W + x) * 3
      for (let c = 0; c < 3; c++) buf[o + c] = Math.round(buf[g + c] * (1 - t) + buf[d + c] * t)
    }
  }
}

const tableau = []
for (const [vue, [nom, cadre]] of Object.entries(VUES)) {
  for (const l of LANGUES) {
    const src = `${BRUT}/brut-${l}-${vue}.png`
    if (!existsSync(src)) { tableau.push(`${l} ${nom} : brut absent`); continue }
    if (GARDER_DAVID[`${l}-${vue}`]) { tableau.push(`${l} ${nom} : image de David gardée`); continue }
    const buf = lire(src)
    for (const m of [BADGE, ...MASQUES(l, vue)]) masquer(buf, m)
    const [x, y0, w, h] = cadre, y = Y_LANGUE[`${l}-${vue}`] ?? y0
    const out = Buffer.alloc(w * h * 3)
    for (let r = 0; r < h; r++) buf.copy(out, r * w * 3, ((y + r) * W + x) * 3, ((y + r) * W + x + w) * 3)
    mkdirSync(`${SORTIE}/${l}`, { recursive: true })
    const tmp = `${process.env.TMPDIR || '/tmp'}/neo-${l}-${vue}.png`
    writeFileSync(tmp + '.rgb', out)
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', tmp + '.rgb', '-frames:v', '1', tmp])
    execFileSync('cwebp', ['-quiet', '-q', '88', '-m', '6', '-sharp_yuv', tmp, '-o', `${SORTIE}/${l}/${nom}.webp`])
    tableau.push(`${l} ${nom} : ${w}×${h}`)
  }
}
console.log(tableau.join('\n'))
