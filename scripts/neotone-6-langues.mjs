#!/usr/bin/env node
/* Page de vente Neotone en 6 langues (08/12/2026) : fr · en · es · de · hu · zh.

   1. Sur les 6 pages : sélecteur de langue à drapeaux dans le menu (même dessin que /handpan-app/, cible de 44 px),
      hreflang croisés, liens de langue du pied, captures de l'app dans la langue de la page quand elles existent.
      Les pages fr, en et es sont seulement RETOUCHÉES à ces endroits : leurs textes ne bougent pas.
   2. /de/, /hu/ et /zh/handpan-app/neotone/ sont GÉNÉRÉES depuis la page française, avec la table
      specs/traduction-neotone/de-hu-zh.txt (et, pour le chinois de la coquille, la table de generer-vente-langues.mjs).
      Le script s'arrête si un texte français de la table n'existe plus dans la page française.

   Captures par langue : public/handpan-app/img/neotone-v2/<langue>/<nom>.webp. Si le fichier manque, la page garde
   la capture française (public/handpan-app/img/neotone-v2/<nom>.webp). Relancer le script quand des captures arrivent.

   ⚠️ NE PAS lancer generer-neotone-langues.mjs (en/es) sans réaligner ses fragments : ils sont en retard sur les pages en ligne.
   Usage : node scripts/neotone-6-langues.mjs */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'

const SITE = 'https://www.lesagedavid.fr'
const LANGUES = ['fr', 'en', 'es', 'de', 'hu', 'zh']
const NOM = { fr: 'Français', en: 'English', es: 'Español', de: 'Deutsch', hu: 'Magyar', zh: '中文' }
const ARIA_LANGUE = { fr: 'Langue', en: 'Language', es: 'Idioma', de: 'Sprache', hu: 'Nyelv', zh: '语言' }
const chemin = (l) => (l === 'fr' ? '/handpan-app/neotone/' : `/${l}/handpan-app/neotone/`)
const fichier = (l) => `public${chemin(l)}index.html`

// Les 9 captures prises dans l'app, par langue (vue de l'autre agent → nom de fichier de la page).
const CAPTURES = ['connexion-etat', 'connexion-quickload-glisser', 'connexion-synchro', 'connexion-doublons', 'connexion-enregistrements',
  'sampler-vue-ensemble-drum', 'sampler-grille-pads-mix', 'sampler-module-basse', 'sampler-tous-mes-kits']
const IMG = 'public/handpan-app/img/neotone-v2/'
function tailleWebp(f) {
  const b = readFileSync(f), t = b.toString('ascii', 12, 16)
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
  if (t === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)] }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
}

const DRAPEAU = {
  fr: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#0055a4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ef4135"/></svg>',
  en: '<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"/><path d="M30 0V40M0 20H60" stroke="#c8102e" stroke-width="7"/></svg>',
  es: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#aa151b"/><rect y=".5" width="3" height="1" fill="#f1bf00"/></svg>',
  de: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#000"/><rect y=".667" width="3" height=".667" fill="#dd0000"/><rect y="1.333" width="3" height=".667" fill="#ffce00"/></svg>',
  hu: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#477050"/><rect width="3" height="1.333" fill="#fff"/><rect width="3" height=".667" fill="#ce2939"/></svg>',
  zh: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#de2910"/><polygon points="5,2 5.9,4.8 8.9,4.8 6.5,6.5 7.4,9.3 5,7.6 2.6,9.3 3.5,6.5 1.1,4.8 4.1,4.8" fill="#ffde00"/><polygon points="11,1 11.4,2.2 12.7,2.2 11.7,2.9 12.1,4.1 11,3.4 9.9,4.1 10.3,2.9 9.3,2.2 10.6,2.2" fill="#ffde00"/><polygon points="13,4 13.4,5.2 14.7,5.2 13.7,5.9 14.1,7.1 13,6.4 11.9,7.1 12.3,5.9 11.3,5.2 12.6,5.2" fill="#ffde00"/><polygon points="13,8 13.4,9.2 14.7,9.2 13.7,9.9 14.1,11.1 13,10.4 11.9,11.1 12.3,9.9 11.3,9.2 12.6,9.2" fill="#ffde00"/><polygon points="11,11 11.4,12.2 12.7,12.2 11.7,12.9 12.1,14.1 11,13.4 9.9,14.1 10.3,12.9 9.3,12.2 10.6,12.2" fill="#ffde00"/></svg>',
}

// Même dessin que les drapeaux de /handpan-app/ (30×20, contour or sur la langue courante), mais le lien fait 44×44
// pour le doigt ; les marges négatives gardent la hauteur du menu.
const CSS = '<style>/* drapeaux de langue (repris de /handpan-app/ le 08/12/2026 ; cible de 44 px au doigt) */'
  + '.drapeaux{display:flex;align-items:center;margin:-12px -7px -12px auto;flex:none}'
  + '.drapeaux a{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:8px;opacity:.7;transition:opacity .2s,transform .2s}'
  + '.drapeaux a:hover,.drapeaux a:focus-visible{opacity:1;transform:translateY(-1px)}.drapeaux a:focus-visible{outline:2px solid var(--creme);outline-offset:-2px}'
  + '.drapeaux svg{display:block;width:30px;height:20px;border-radius:4px;overflow:hidden;outline:1px solid rgba(244,235,217,.25)}'
  + '.drapeaux a[aria-current]{opacity:1}.drapeaux a[aria-current] svg{outline:2px solid var(--or);outline-offset:2px}'
  + '@media(max-width:860px){.site-menu .drapeaux{margin:-6px 0 -8px -7px}}@media(max-width:420px){.drapeaux svg{width:24px;height:16px}}</style>'

function drapeaux(page) {
  return `<div class="drapeaux" role="navigation" aria-label="${ARIA_LANGUE[page]}">` + LANGUES.map((l) =>
    `<a href="${chemin(l)}" hreflang="${l}" lang="${l}" data-lang-pick="${l}" title="${NOM[l]}" aria-label="${NOM[l]}"${l === page ? ' aria-current="true"' : ''}>${DRAPEAU[l]}</a>`).join('') + '</div>'
}

/** Retouches communes aux 6 pages : rien d'autre ne change. */
function coque(html, page) {
  const n = html.length
  const alt = LANGUES.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${chemin(l)}">`).join('\n')
    + `\n<link rel="alternate" hreflang="x-default" href="${SITE}${chemin('fr')}">`
  html = html.replace(/(<link rel="alternate" hreflang="[^"]+" href="[^"]+">\n?)+/, alt + '\n')
  html = html.replace(/<div class="drapeaux"[\s\S]*?<\/div>(?=<\/header>)/, '')
  html = html.replace(/(<header class="site-menu">[\s\S]*?<\/nav>)<\/header>/, (_, a) => `${a}${drapeaux(page)}</header>`)
  html = html.replace(/<style>\/\* drapeaux de langue[\s\S]*?<\/style>\n?/, '')
  html = html.replace('</head>', CSS + '\n</head>')
  html = html.replace(/<span class="pied-langues">[\s\S]*?<\/span>/, '<span class="pied-langues">' + LANGUES.map((l) =>
    `<a href="${chemin(l)}" hreflang="${l}" lang="${l}" data-lang-pick="${l}"${l === page ? ' aria-current="true"' : ''}>${NOM[l]}</a>`).join(' · ') + '</span>')
  for (const c of CAPTURES) {
    const propre = existsSync(`${IMG}${page}/${c}.webp`)
    const url = `/handpan-app/img/neotone-v2/${propre ? page + '/' : ''}${c}.webp`
    html = html.replace(new RegExp(`/handpan-app/img/neotone-v2/(?:[a-z]{2}/)?${c}\\.webp`, 'g'), url)
    // width/height de la balise = dimensions réelles de l'image servie
    const [w, h] = tailleWebp(`public${url}`)
    html = html.replace(new RegExp(`(<img src="${url}"[^>]*?)width="\\d+" height="\\d+"`, 'g'), `$1width="${w}" height="${h}"`)
    // Quick Load : fond du cadre « contain » = fond de l'image servie (image de David #151727, recadrages #1c1f2a)
    if (c === 'connexion-quickload-glisser') html = html.replace(new RegExp(`(<img src="${url}"[^>]*?style="object-fit:contain;background:)#[0-9a-f]{6}`), `$1${propre ? '#1c1f2a' : '#151727'}`)
  }
  for (const m of ['data-lang-pick="', '<div class="drapeaux"', 'hreflang="zh"']) if (!html.includes(m)) { console.error(`${page} : ${m} absent après retouche`); process.exit(1) }
  if (Math.abs(html.length - n) > 20000) { console.error(`${page} : retouche anormale`); process.exit(1) }
  return html
}

// ---------------------------------------------------------------- 1. fr (+ redirection automatique), en, es
let fr = readFileSync(fichier('fr'), 'utf8')
// Redirection automatique de la page française (première visite, langue du navigateur) : vers les 5 autres langues.
fr = fr.replace(/sessionStorage\.setItem\('lang-auto','1'\);location\.replace\([^\n]*\n/,
  "sessionStorage.setItem('lang-auto','1');var l=['es','de','hu','zh'].find(function(x){return code.indexOf(x)===0})||'en';location.replace('/'+l+'/handpan-app/neotone/'+location.search+location.hash)\n")
fr = coque(fr, 'fr')
writeFileSync(fichier('fr'), fr)
for (const l of ['en', 'es']) writeFileSync(fichier(l), coque(readFileSync(fichier(l), 'utf8'), l))

// ---------------------------------------------------------------- 2. de, hu, zh
const entrees = readFileSync('specs/traduction-neotone/de-hu-zh.txt', 'utf8').split(/\n----\n/).map((bloc) => {
  const e = {}
  for (const ligne of bloc.split('\n')) { const m = ligne.match(/^(fr|de|hu|zh): (.*)$/); if (m) e[m[1]] = m[2] }
  return e
}).filter((e) => e.fr)

// Chinois de la coquille : la table de la page de vente générale.
const lignes = readFileSync('scripts/generer-vente-langues.mjs', 'utf8').split(/\r?\n/)
const debut = lignes.findIndex((l) => l.startsWith('const T = [')), fin = lignes.findIndex((l, i) => i > debut && l === ']')
const VENTE = {}
for (const l of lignes.slice(debut + 1, fin).map((x) => x.trim())) if (l && !l.startsWith('//')) { const r = (0, eval)(l.replace(/,$/, '')); VENTE[r[0]] = r[3] }

// La page française porte des espaces insécables (« », ?, :, €) : la table s'écrit avec des espaces ordinaires.
const souple = (f) => new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[ \u00a0\u202f]'))
for (const e of entrees) {
  const m = fr.match(souple(e.fr))
  if (!m) { console.error(`Texte français introuvable, table à mettre à jour :\n  ${e.fr.slice(0, 140)}`); process.exit(1) }
  e.fr = m[0]
}

const META = { de: { locale: 'de_DE', app: '/en/handpan-app/' }, hu: { locale: 'hu_HU', app: '/en/handpan-app/' }, zh: { locale: 'zh_CN', app: '/zh/handpan-app/' } }
const plain = (v) => v.replace(/<br>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()

for (const [lang, m] of Object.entries(META)) {
  const T = []
  for (const e of entrees) {
    const v = e[lang] ?? (lang === 'zh' ? VENTE[e.fr] : undefined)
    if (v !== undefined) T.push([e.fr, v])
  }
  if (lang === 'zh') for (const [f, z] of Object.entries(VENTE)) if (z && fr.includes(f) && !entrees.some((e) => e.fr === f)) T.push([f, z])
  T.sort((a, b) => b[0].length - a[0].length)

  let out = fr
  for (const [f, v] of T) out = out.split(f).join(v)

  out = out.replace('<html lang="fr">', `<html lang="${lang}">`)
    .replace(`<link rel="canonical" href="${SITE}${chemin('fr')}">`, `<link rel="canonical" href="${SITE}${chemin(lang)}">`)
    .replace(`<meta property="og:url" content="${SITE}${chemin('fr')}">`, `<meta property="og:url" content="${SITE}${chemin(lang)}">`)
    .replace('<meta property="og:locale" content="fr_FR">', `<meta property="og:locale" content="${m.locale}">`)
    .replace('<a href="/handpan-app/" aria-current="page">', `<a href="${m.app}" aria-current="page">`)
    .replace(/source:'transmettre',lang:'[a-z]+',page:'[^']*'/, `source:'transmettre',lang:'${lang}',page:'${chemin(lang)}'`)
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    // Une page localisée ne redirige jamais.
    .replace(/<script>(?:(?!<\/script>)[\s\S])*?lang-auto(?:(?!<\/script>)[\s\S])*?<\/script>\s*/, '')
  if (lang === 'de') out = out.replace('#marina .grande:before{content:"« "}#marina .grande:after{content:" »"}', '#marina .grande:before{content:"„"}#marina .grande:after{content:"“"}')
  if (lang === 'hu') out = out.replace('#marina .grande:before{content:"« "}#marina .grande:after{content:" »"}', '#marina .grande:before{content:"„"}#marina .grande:after{content:"”"}')
  // Le reste du site n'existe pas en hongrois ni en chinois (ni la page de vente générale en allemand) : liens vers l'anglais.
  if (lang !== 'de') out = out.replace(new RegExp(`href="/${lang}/(?!handpan-app/)`, 'g'), 'href="/en/')

  // Données structurées : la FAQ visible, à l'identique.
  const z = out.slice(out.indexOf('<section id="faq"'), out.indexOf('<section id="fin"'))
  const faq = [...z.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)]
    .map(([, q, r]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(r) } }))
  if (faq.length !== 6) { console.error(`FAQ : 6 questions attendues, ${faq.length}`); process.exit(1) }
  out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: faq })}</script>`)

  out = coque(out, lang)
  mkdirSync(`public/${lang}/handpan-app/neotone`, { recursive: true })
  writeFileSync(fichier(lang), out)

  // Contrôle : tout texte lu (visible, alt, aria-label, title, meta) ou chaîne JS affichée resté IDENTIQUE au français.
  const segments = (h) => new Set(h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/(?:alt|aria-label|title|content)="([^"]*)"/g, '\n$1\n').replace(/<[^>]+>/g, '\n')
    .split('\n').map((x) => x.trim().replace(/\s+/g, ' ')).filter((x) => /[a-zà-ÿ]{3}/i.test(x)))
  const chaines = (h) => new Set((h.match(/<script>[\s\S]*?<\/script>/g) || []).join('\n').match(/'[^'\n]*[a-zà-ÿ]{3} [^'\n]*'/gi) || [])
  const F = segments(fr), FJ = chaines(fr)
  const NOMS_PROPRES = /^(David Lesage|Yishama|Handpan Constellation Studio|Blog|Showroom|Neotone Sampler|Studio|Français|English|Español|Deutsch|Magyar|E-mail|Nostalgie|https?:.*)$/
  const reste = [...segments(out)].filter((x) => F.has(x) && !NOMS_PROPRES.test(x))
  const js = [...chaines(out)].filter((x) => FJ.has(x) && /[éèàçù]|\b(tu|ton|ta|tes|les|des|une)\b/i.test(x) && !/^'(?:échec|écran)/.test(x))
  console.log(`${lang} : ${out.length} caractères ; textes restés en français : ${reste.length} ; chaînes JS restées en français : ${js.length}`)
  reste.forEach((x) => console.log('   ', x.slice(0, 120)))
  js.forEach((x) => console.log('   js', x.slice(0, 120)))
}

// ---------------------------------------------------------------- 3. tableau langue × capture
console.log('\nCaptures (✓ = capture dans la langue, · = repli français) :')
console.log('capture'.padEnd(30) + LANGUES.join('  '))
for (const c of CAPTURES) console.log(c.padEnd(30) + LANGUES.map((l) => (existsSync(`${IMG}${l}/${c}.webp`) ? '✓ ' : '· ')).join('  '))
