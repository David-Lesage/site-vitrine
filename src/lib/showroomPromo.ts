// ============================================================
// PROMO SHOWROOM PILOTÉE PAR LA CONSOLE ADMIN DE L'APP — source unique (18/12/2026)
//
// Demande de David : « passer par la console admin de l'app Handpan
// Constellation Studio pour définir le pourcentage de réduction qui se met à
// jour sur le site […] notamment l'outil de calcul, et que je puisse préciser
// la raison de la promo, par exemple "Promo Noël" ».
//
// Où vit la valeur : table Supabase `public.app_public_config`, ligne
// `key = 'showroom_promo'` (lisible en anonyme, même table que l'interrupteur
// `app_public_access`, voir `src/lib/appAccess.ts`). Contrat :
//   { active: bool, percent: 0–30, label: ≤80 car., perk: ≤200 car. ou "",
//     starts_at: ISO|null, ends_at: ISO|null }
// La promo s'applique si active ET (starts_at nul OU maintenant ≥ starts_at)
// ET maintenant < ends_at (borne EXCLUSIVE). ends_at nul ⇒ pas de promo
// (on ne laisse jamais une remise sans date de fin).
//
// Le site est statique : la lecture se fait CÔTÉ CLIENT au chargement
// (`src/components/ShowroomPromoSync.astro`). Le HTML du build reste celui du
// tarif normal (−7 %) — c'est aussi ce que lit Google. Au moindre doute
// (réseau, délai > 4 s, valeur invalide, hors période) : tarif normal.
// JAMAIS une remise affichée par erreur.
//
// Balisage dans les pages :
//   [data-showroom-pct]   → conteneur dont les « 7 % / 7% » (rabais showroom)
//                           suivent la promo. Rien d'autre n'y est touché.
//   #offre-speciale[data-showroom-promo] → bandeau, caché par défaut.
//   Calculateur → écoute l'évènement `showroom:promo` (voir Calculator.astro).
// ============================================================
import { APP_CONFIG_KEY } from '@/lib/appAccess'

/** Rabais showroom normal, en %. Le HTML statique est rendu avec ce taux. */
export const SHOWROOM_BASE_PERCENT = 7
/** Plafond accepté (contrat de la console admin). */
export const SHOWROOM_PROMO_MAX_PERCENT = 30

export const SHOWROOM_PROMO_ENDPOINT =
  'https://zqcuhnjjrgmybftppkcl.supabase.co/rest/v1/app_public_config?select=value&key=eq.showroom_promo'
export const SHOWROOM_PROMO_KEY = APP_CONFIG_KEY

/** Délai maximal de lecture : au-delà, tarif normal. */
export const SHOWROOM_PROMO_TIMEOUT_MS = 4000
/** Cache de session (une lecture par visite, pas une par page). */
export const SHOWROOM_PROMO_CACHE_KEY = 'showroom-promo-v1'
export const SHOWROOM_PROMO_CACHE_TTL_MS = 5 * 60 * 1000

/** Nom de l'évènement émis sur `document` quand le taux est connu. */
export const SHOWROOM_PROMO_EVENT = 'showroom:promo'

export interface ShowroomPromo {
  percent: number
  label: string
  perk: string
  startsAt: number | null
  endsAt: number
}

/** Détail de l'évènement `showroom:promo`. */
export interface ShowroomPromoState {
  /** Taux showroom à appliquer maintenant (7 hors promo). */
  percent: number
  /** Promo en cours (null = tarif normal). */
  promo: ShowroomPromo | null
}

const parseDate = (v: unknown): number | null | undefined => {
  if (v === null || v === undefined || v === '') return null
  if (typeof v !== 'string') return undefined
  const t = Date.parse(v)
  return Number.isFinite(t) ? t : undefined
}

/**
 * Valide la valeur brute de la base. Rend `null` au moindre doute (type,
 * bornes, dates illisibles, fin avant début, inactive) : tarif normal.
 * Ne regarde PAS l'heure : voir `isActive`.
 */
export function parseShowroomPromo(raw: unknown): ShowroomPromo | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const r = raw as Record<string, unknown>
  if (r.active !== true) return null
  // `percent` peut arriver en nombre (10) ou en texte numérique ("10.00").
  const p = typeof r.percent === 'number' ? r.percent : typeof r.percent === 'string' && r.percent.trim() !== '' ? Number(r.percent) : NaN
  if (!Number.isFinite(p) || p <= 0 || p > SHOWROOM_PROMO_MAX_PERCENT) return null
  const percent = Math.round(p * 100) / 100
  const label = typeof r.label === 'string' ? r.label.trim() : ''
  const perk = typeof r.perk === 'string' ? r.perk.trim() : ''
  if (label.length > 80 || perk.length > 200) return null
  const startsAt = parseDate(r.starts_at)
  const endsAt = parseDate(r.ends_at)
  if (startsAt === undefined || endsAt === undefined || endsAt === null) return null
  if (startsAt !== null && startsAt >= endsAt) return null
  return { percent, label, perk, startsAt, endsAt }
}

/** La promo s'applique-t-elle à l'instant `now` (ms) ? `ends_at` exclusif. */
export function isActive(promo: ShowroomPromo | null, now: number = Date.now()): promo is ShowroomPromo {
  if (!promo) return false
  if (promo.startsAt !== null && now < promo.startsAt) return false
  return now < promo.endsAt
}

/** Taux showroom à appliquer à l'instant `now`. */
export function currentShowroomPercent(promo: ShowroomPromo | null, now: number = Date.now()): number {
  return isActive(promo, now) ? promo.percent : SHOWROOM_BASE_PERCENT
}

/** Langue utile (fr/en/es/de) à partir de l'attribut lang du <html>. */
export function promoLang(htmlLang: string | null | undefined): 'fr' | 'en' | 'es' | 'de' {
  const l = (htmlLang || 'fr').slice(0, 2).toLowerCase()
  return l === 'en' || l === 'es' || l === 'de' ? l : l === 'fr' ? 'fr' : 'en'
}

/** « 10 », « 12,5 » (fr/es/de) ou « 12.5 » (en). Jamais de zéro inutile. */
export function formatPercentNumber(n: number, lang: string): string {
  const s = String(Math.round(n * 100) / 100)
  return lang === 'en' ? s : s.replace('.', ',')
}

/**
 * Le « 7 » d'un rabais showroom dans une chaîne : 7 suivi (ou non) d'une
 * espace (normale, insécable, fine insécable) puis de %. Pas précédé d'un
 * chiffre, d'un point ou d'une virgule (17 %, 0,7 % ne sont pas touchés).
 */
export const SHOWROOM_PCT_RE = /(^|[^0-9.,])7(?=[   ]?%)/g

/** Remplace le taux showroom de base par `percent` dans une chaîne (JS, attributs). */
export function swapShowroomPercent(text: string, percent: number, lang: string): string {
  if (percent === SHOWROOM_BASE_PERCENT || !text) return text
  return text.replace(SHOWROOM_PCT_RE, (_m, pre: string) => pre + formatPercentNumber(percent, lang))
}

/**
 * Date de fin LISIBLE : `ends_at` est exclusif, on affiche donc la veille
 * (dernier jour inclus), à l'heure de Paris. « 1er janvier 2027 » en français.
 */
export function formatPromoLastDay(endsAt: number, lang: string): string {
  const d = new Date(endsAt - 1)
  const locale = lang === 'en' ? 'en-GB' : lang === 'es' ? 'es-ES' : lang === 'de' ? 'de-DE' : 'fr-FR'
  const parts = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).formatToParts(d)
  if (lang === 'fr') {
    return parts.map((p) => (p.type === 'day' && p.value === '1' ? '1er' : p.value)).join('')
  }
  return parts.map((p) => p.value).join('')
}

/**
 * Lit la promo (cache de session, sinon PostgREST avec délai maximal).
 * Ne lève jamais : rend `null` (= tarif normal) au moindre problème.
 * `fetchImpl` / `storage` injectables pour les tests.
 */
export async function loadShowroomPromo(
  fetchImpl: typeof fetch = fetch,
  storage: Pick<Storage, 'getItem' | 'setItem'> | null = typeof sessionStorage !== 'undefined' ? sessionStorage : null,
  now: number = Date.now(),
): Promise<ShowroomPromo | null> {
  try {
    const cached = storage?.getItem(SHOWROOM_PROMO_CACHE_KEY)
    if (cached) {
      const c = JSON.parse(cached) as { t?: number; v?: unknown }
      if (typeof c.t === 'number' && now - c.t >= 0 && now - c.t < SHOWROOM_PROMO_CACHE_TTL_MS) return parseShowroomPromo(c.v)
    }
  } catch {
    /* cache illisible : on relit la base */
  }
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = setTimeout(() => ctrl?.abort(), SHOWROOM_PROMO_TIMEOUT_MS)
  try {
    const res = await Promise.race([
      fetchImpl(SHOWROOM_PROMO_ENDPOINT, {
        headers: { apikey: SHOWROOM_PROMO_KEY, Authorization: 'Bearer ' + SHOWROOM_PROMO_KEY, Accept: 'application/json' },
        signal: ctrl?.signal,
      }),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), SHOWROOM_PROMO_TIMEOUT_MS)),
    ])
    if (!res.ok) return null
    const rows = await res.json()
    const value = Array.isArray(rows) && rows.length ? (rows[0] as { value?: unknown }).value ?? null : null
    try {
      storage?.setItem(SHOWROOM_PROMO_CACHE_KEY, JSON.stringify({ t: now, v: value }))
    } catch {
      /* stockage plein / interdit : sans importance */
    }
    return parseShowroomPromo(value)
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
