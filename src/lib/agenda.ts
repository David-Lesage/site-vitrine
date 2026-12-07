// ============================================================
// Agenda des showcases — source unique pour toutes les pages.
//
// Les dates vivent dans `src/data/site.ts` (agendaEvents), recopiées à la main
// depuis l'agenda Google « Le Nid ». Ce module les met en forme UNE fois, pour
// que la page d'accueil et la page showroom ne puissent pas diverger.
//
// ⚠️ Le site est statique : le filtrage « dates à venir » se fait au BUILD.
// Une page servie depuis un cache pourrait donc afficher une date dépassée —
// d'où le filet côté client (`data-event-iso`, voir les <script> des pages).
// ============================================================
import { agendaEvents, SHOWCASE_DURATION_MIN, type ShowcaseFormat } from '@/data/site'
import { numberLocale } from '@/i18n/utils'
import type { Lang } from '@/i18n/config'

export interface ShowcaseDate {
  /** Date ISO (AAAA-MM-JJ) — sert au filet client `data-event-iso`. */
  iso: string
  /** « dimanche 23 août 2026 » */
  long: string
  /** « 23 » — pour la pastille de date */
  day: string
  /** « août » — pour la pastille de date */
  month: string
  /** « dim. 23 août » — format compact (accueil) */
  short: string
  start: string
  end: string
  /**
   * 🏷️ Libellé FACULTATIF qui distingue CETTE date des autres (« Spécial
   * débutants », « avec une invitée »…). Vide sur les cinq dates actuelles :
   * seul David possède cette information, on n'en invente aucune.
   * Mode d'emploi complet dans `agendaEvents` (src/data/site.ts).
   */
  note?: string
  /** Format de la date (07/12/2026) — voir `agendaEvents`. */
  format?: ShowcaseFormat
}

/**
 * Heure de fin OFFICIELLE = début + SHOWCASE_DURATION_MIN (2h, décision David
 * 13/11/2026). « 16:00 » → « 18:00 ». Le `end` brut de l'agenda Google est ignoré.
 */
export function officialEnd(start: string): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(start.trim())
  if (!m) return start
  const total = (Number(m[1]) * 60 + Number(m[2]) + SHOWCASE_DURATION_MIN) % (24 * 60)
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

/**
 * Showcases À VENIR réservables par le formulaire (démos gratuites), du plus
 * proche au plus lointain. Les ateliers découverte (payants, HelloAsso) en
 * sont EXCLUS depuis le 07/12/2026 — voir `upcomingAgenda()`.
 */
export function upcomingShowcases(lang: Lang): ShowcaseDate[] {
  return upcomingAgenda(lang).filter((e) => e.format !== 'atelier-decouverte')
}

/** Ateliers découverte à venir (07/12/2026). */
export function upcomingAteliers(lang: Lang): ShowcaseDate[] {
  return upcomingAgenda(lang).filter((e) => e.format === 'atelier-decouverte')
}

/** TOUTES les dates à venir, démos et ateliers mêlés (page /showroom). */
export function upcomingAgenda(lang: Lang): ShowcaseDate[] {
  const locale = numberLocale(lang)
  const todayIso = new Date().toISOString().slice(0, 10)
  const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, opts).format(d)

  return agendaEvents
    .filter((e) => e.date >= todayIso)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const d = new Date(e.date + 'T12:00:00')
      return {
        iso: e.date,
        long: fmt(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
        day: fmt(d, { day: 'numeric' }),
        month: fmt(d, { month: 'short' }).replace('.', ''),
        short: fmt(d, { weekday: 'short', day: 'numeric', month: 'long' }).replace('.', ''),
        start: e.start,
        end: officialEnd(e.start),
        note: e.note,
        format: e.format,
      }
    })
}
