import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import icon from 'astro-icon'
import tailwindcss from '@tailwindcss/vite'
import { rehypeTrailingSlash } from './src/lib/trailing-slash.mjs'
import { readdirSync, readFileSync } from 'node:fs'

// Domaine de production (à ajuster lors du déploiement réel)
const SITE = process.env.SITE_URL || 'https://www.lesagedavid.fr'

/* 🗺 DATES DES ARTICLES POUR LE SITEMAP (01/11/2026) : updatedDate, sinon pubDate,
   lues dans le frontmatter. Les autres pages n'ont pas de date fiable : aucune. */
const articleDates = new Map()
for (const f of readdirSync('./src/content/blog')) {
  if (!f.endsWith('.md')) continue
  const fm = readFileSync(`./src/content/blog/${f}`, 'utf8').split('---')[1] ?? ''
  const read = (k) => fm.match(new RegExp(`^${k}:\\s*"?([0-9]{4}-[0-9]{2}-[0-9]{2})`, 'm'))?.[1]
  const lang = fm.match(/^lang:\s*"?(\w+)/m)?.[1]
  const slug = fm.match(/^permalink:\s*"?([^"\n]+)/m)?.[1]?.trim()
  const date = read('updatedDate') ?? read('pubDate')
  if (slug && date && /^draft:\s*true/m.test(fm) === false) {
    articleDates.set(`/${lang === 'fr' ? '' : `${lang}/`}blog/${slug}/`, date)
  }
}

/* 💬 COMMENTAIRES HTML DES ARTICLES — retirés du HTML produit (27/08/2026)
   Un article peut contenir des <!-- notes de chantier --> : elles servent à
   RÉSERVER la place exacte d'une image encore manquante, dans le `.md`, là où
   elle ira. C'est le bon endroit pour elles… mais ce sont des notes internes,
   pas du contenu public : sans ça elles partaient telles quelles dans le HTML
   servi aux lecteurs (chemins de fichiers, commandes shell comprises).
   Plugin local, ZÉRO dépendance npm. Il ne retire QUE des commentaires :
   les deux formes possibles selon l'endroit du pipeline (nœud `comment` après
   rehype-raw, ou nœud `raw` qui n'est QUE `<!-- … -->`). Aucun autre nœud n'est
   touché — vérifié sur les 60 articles au build du 27/08/2026. */
function rehypeStripHtmlComments() {
  const isComment = (n) =>
    n.type === 'comment' ||
    (n.type === 'raw' && typeof n.value === 'string' && /^\s*<!--[\s\S]*-->\s*$/.test(n.value))
  const walk = (node) => {
    if (!node || !Array.isArray(node.children)) return
    node.children = node.children.filter((c) => !isComment(c))
    node.children.forEach(walk)
  }
  return (tree) => walk(tree)
}

export default defineConfig({
  site: SITE,
  output: 'static',
  // Une seule forme d'adresse : « / » final (20/10/2026, audit SEO P1-1).
  // Les fichiers (llms.txt, sitemap, images) ne sont pas concernés.
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'fr',
    // Langues actives (routées). DE/ES/IT/PT s'ajoutent ici dès que leur dictionnaire est prêt.
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false, // FR à la racine, /en pour l'anglais
    },
  },
  integrations: [
    icon(),
    sitemap({
      // Pages de vente statiques (public/) : l'archive /archive-vente/ n'y figure pas, volontairement.
      customPages: ['https://www.lesagedavid.fr/handpan-app/', 'https://www.lesagedavid.fr/handpan-app/neotone/', 'https://www.lesagedavid.fr/en/handpan-app/neotone/', 'https://www.lesagedavid.fr/es/handpan-app/neotone/', 'https://www.lesagedavid.fr/de/handpan-app/neotone/', 'https://www.lesagedavid.fr/hu/handpan-app/neotone/', 'https://www.lesagedavid.fr/zh/handpan-app/neotone/', 'https://www.lesagedavid.fr/en/handpan-app/', 'https://www.lesagedavid.fr/es/handpan-app/'],
      // Page personnelle (lien avec jeton) : jamais dans le sitemap.
      filter: (page) => !page.includes('/showcase/ma-venue') && !page.includes('/neotone-suivi') && !page.includes('/commande-muling'),
      // Pas d'option `i18n` ici (01/11/2026) : elle déduisait des alternates fr-FR/en-US
      // par le chemin, sans /es/ ni /zh/ ni slugs traduits, en contradiction avec les
      // hreflang du HTML (src/components/SEO.astro), qui restent la seule source.
      serialize(item) {
        const date = articleDates.get(new URL(item.url).pathname)
        return date ? { ...item, lastmod: date } : item
      },
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeStripHtmlComments, rehypeTrailingSlash],
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
