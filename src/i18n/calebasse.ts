// ════════════════════════════════════════════════════════════════════════════
// Groupe de pratique calebasse — page /cours, section #ateliers (07/12/2026)
// ════════════════════════════════════════════════════════════════════════════
// Mots de David (07/12/2026) : « je propose un groupe de pratique de calebasse
// avec un engagement sur 6 cours reconductible avec 1 cours d'essais possible
// payant pour se décider. pour rejoindre les cours il faut me contacter pour
// valider la possibilité par téléphone » ; paiement sur HelloAsso, 330 € pour
// 6 cours de 2H. `offerText` et `joinText` gardent ses mots.
// ⚠️ Prix du cours d'essai : NON indiqué sur HelloAsso au 07/12/2026 → on ne
//    l'écrit pas (« payant », sans montant) tant que David ne l'a pas donné.
// FR + EN ici ; ES et DE retombent sur l'anglais (session Traduction).
// ════════════════════════════════════════════════════════════════════════════
import type { Lang } from './config'

type Textes = {
  eyebrow: string
  title: string
  intro: string
  offerTitle: string
  offerText: string
  points: string[]
  priceLabel: string
  joinTitle: string
  joinText: string
  callCta: string
  payCta: string
  payNote: string
  datesTitle: string
  datesNote: string
  timeRange: string
  resonancesCta: string
}

const fr: Textes = {
  eyebrow: 'Groupe de pratique · Le Nid, Paris 20ᵉ',
  title: 'Le groupe de pratique rythme à la calebasse',
  intro: 'Des cours de rythme Now Groove en présentiel, à la calebasse, en petit groupe, dans une ambiance conviviale et joyeuse.',
  offerTitle: 'Un engagement sur 6 cours, reconductible',
  offerText: 'Je propose un groupe de pratique de calebasse avec un engagement sur 6 cours, reconductible, avec 1 cours d’essai possible, payant, pour se décider.',
  points: ['6 cours de 2h au Nid', 'Engagement reconductible', '1 cours d’essai possible (payant) pour te décider'],
  priceLabel: '330 € les 6 cours de 2h',
  joinTitle: 'Pour rejoindre le groupe',
  joinText: 'Pour rejoindre les cours, il faut me contacter pour valider la possibilité par téléphone. Ensuite, tu règles ton engagement sur HelloAsso.',
  callCta: 'M’appeler',
  payCta: 'Payer sur HelloAsso',
  payNote: 'Le paiement se fait après notre appel, sur ce même lien pour les 6 cours comme pour le cours d’essai.',
  datesTitle: 'Les prochains cours',
  datesNote: 'Au Nid, 29 rue des Orteaux, Paris 20ᵉ.',
  timeRange: 'de {start} à {end}',
  resonancesCta: 'Le groupe sur le site de Résonances Productions',
}

const en: Textes = {
  eyebrow: 'Practice group · Le Nid, Paris 20th',
  title: 'The calabash rhythm practice group',
  intro: 'In-person Now Groove rhythm lessons on the calabash, in a small group, in a friendly and joyful atmosphere.',
  offerTitle: 'A commitment of 6 lessons, renewable',
  offerText: 'I run a calabash practice group with a commitment of 6 lessons, renewable, with 1 paid trial lesson possible to help you decide.',
  points: ['6 two-hour lessons at Le Nid', 'Renewable commitment', '1 trial lesson possible (paid) to help you decide'],
  priceLabel: '€330 for 6 two-hour lessons',
  joinTitle: 'To join the group',
  joinText: 'To join the lessons, you need to contact me by phone so we can confirm it’s possible. Then you pay for your commitment on HelloAsso.',
  callCta: 'Call me',
  payCta: 'Pay on HelloAsso',
  payNote: 'Payment comes after our call, on this same link for the 6 lessons and for the trial lesson.',
  datesTitle: 'Next lessons',
  datesNote: 'At Le Nid, 29 rue des Orteaux, Paris 20th.',
  timeRange: '{start} to {end}',
  resonancesCta: 'The group on the Résonances Productions website',
}

export function getCalebasse(lang: Lang): Textes {
  return lang === 'fr' ? fr : en
}
