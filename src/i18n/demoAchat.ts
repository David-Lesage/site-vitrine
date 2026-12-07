// ════════════════════════════════════════════════════════════════════════════
// Showroom : DEUX FORMATS EN ALTERNANCE + conditions d'achat (07/12/2026)
// ════════════════════════════════════════════════════════════════════════════
// Pourquoi : le 05/12/2026, 11 personnes sans budget ni projet d'achat, une
// journée perdue (préparation + rangement). David veut n'accueillir
// gratuitement que des gens qui ont un vrai projet d'achat, et proposer aux
// curieux un atelier découverte payant (prix libre dès 20 €), un mois sur deux.
//
// 🚨 LES PHRASES ENTRE GUILLEMETS SONT CELLES DE DAVID (07/12/2026), orthographe
//    corrigée seulement : `demoText`, `atelierText`, `coursText`. Ne pas les
//    réécrire. Les deux voies d'achat Neotone : la voie « venir tester et
//    repartir avec » est MISE EN AVANT, la voie « en ligne, livré chez toi »
//    reste pleinement valable — ne jamais l'amoindrir (pas de « seulement »,
//    pas de ton dissuasif). Ne jamais parler de la commission de David.
//
// Hors de dict.ts, comme antiDemarchage.ts : FR et EN écrits ici ; ES et DE
// retombent sur l'anglais en attendant le passage de la session Traduction.
// ════════════════════════════════════════════════════════════════════════════
import type { Lang } from './config'

type Textes = {
  // ── Section « Deux formats » ──
  formatsEyebrow: string
  formatsTitle: string
  formatsIntro: string
  demoTag: string
  demoName: string
  demoFor: string
  demoAudience: string
  demoPriceRefs: string
  demoText: string
  demoPrice: string
  demoHow: string
  demoCta: string
  atelierTag: string
  atelierName: string
  atelierFor: string
  atelierText: string
  atelierBuy: string
  atelierPrice: string
  atelierHow: string
  atelierCta: string
  atelierWaitTitle: string
  atelierWaitIntro: string
  coursText: string
  coursCta: string
  materielTitle: string
  materiel: string[]
  friseTitle: string
  friseNote: string
  friseDemo: string
  friseAtelier: string
  // ── Étiquettes de date dans l'agenda ──
  formatBadge: { 'demo-achat': string; 'atelier-decouverte': string }
  // ── Section « Acheter après avoir testé » ──
  achatEyebrow: string
  achatTitle: string
  achatIntro: string
  neoSurPlaceTag: string
  neoSurPlaceTitle: string
  neoSurPlacePoints: string[]
  neoSurPlaceStock: string
  neoSurPlacePay: string
  neoEnLigneTitle: string
  neoEnLigneText: string
  neoEnLigneCta: string
  essaiTitle: string
  essaiText: string
  essaiCta: string
  essaiPayCta: string
  yishamaTitle: string
  yishamaText: string
  couponLabel: string
  couponCopy: string
  couponCopied: string
  yishamaCta: string
  // ── Formulaire d'inscription (BookingForm, motif showcase-booking) ──
  formRappelTitle: string
  formRappelNeotone: string
  formRappelEssai: string
  formRappelYishama: string
  formRappelAtelier: string
  formCheck: string
  formCheckMessage: string
  // ── Page /yishama ──
  yParisEyebrow: string
  yParisTitle: string
  yParisLead: string
  yParisSteps: { t: string; d: string }[]
  yParisImgAlt1: string
  yParisImgAlt2: string
  yParisImgCaption: string
  yParisCtaShowroom: string
  yParisCtaShop: string
}

const fr: Textes = {
  formatsEyebrow: 'Deux formats, en alternance',
  formatsTitle: 'Un mois la démo achat, le mois suivant l’atelier découverte',
  formatsIntro: 'Je présente des instruments haut de gamme, à des personnes conscientes de la valeur d’un tel instrument. Les deux formats se passent au Nid, avec les mêmes instruments, et l’on peut acheter à l’un comme à l’autre : ce qui les distingue, c’est le public auquel ils s’adressent.',

  demoTag: 'Gratuit · pour qui a déjà son projet d’achat',
  demoName: 'La démo achat',
  demoFor: 'Pour toi si tu sais déjà ce que tu veux',
  demoAudience: 'Pour celles et ceux qui savent déjà ce qu’ils veulent acheter, qui connaissent le prix et qui ont prévu le budget.',
  demoPriceRefs: 'Repères de prix : Neotone¹ à partir de {one} € HT, Neotone¹ Mutant à partir de {mutant} € HT.',
  demoText: 'Si tu envisages l’achat d’un Neotone ou d’un Yishama, d’un micro Muling ou HISONG, d’un pied de handpan Atlas (All ou Pro), d’un gonilele (harpe africaine), tu es au bon endroit. Je te fais la démo, tu testes en vrai, et tu prends ta décision d’achat. Tu bénéficies d’un tarif préférentiel.',
  demoPrice: 'Gratuit',
  demoHow: 'Inscription par le formulaire : tu y confirmes ton projet d’achat.',
  demoCta: 'Voir les dates et réserver',

  atelierTag: 'Prix libre à partir de 20 €',
  atelierName: 'L’atelier découverte',
  atelierFor: 'Pour toi si tu es curieux·se, pas encore décidé·e',
  atelierText: 'Si ton intention est simplement de découvrir ces instruments, je propose un atelier découverte un mois sur deux. Je t’accompagne dans la découverte de ces instruments pendant 2h. Prix libre à partir de 20 €.',
  atelierBuy: 'Et si l’envie se confirme, tu peux aussi acheter à l’atelier, aux mêmes conditions qu’à la démo.',
  atelierPrice: 'Prix libre dès 20 €',
  atelierHow: 'Inscription et paiement en ligne sur HelloAsso, pour la date de ton choix.',
  atelierCta: 'S’inscrire à l’atelier découverte ↗',
  atelierWaitTitle: 'Être prévenu·e du prochain atelier découverte',
  atelierWaitIntro: 'Atelier découverte de 2h au Nid, un mois sur deux, prix libre à partir de 20 €. Laisse tes coordonnées : je te préviens dès que la prochaine date est ouverte.',

  coursText: 'Si tu souhaites un vrai cours de découverte ou de pratique, prends un cours particulier avec moi (60 €/h ou 75 € 1h30).',
  coursCta: 'Voir les cours',

  materielTitle: 'Le matériel à disposition',
  materiel: [
    '2 Neotone au casque',
    '2 handpans Yishama acoustiques (un D Kurd 18 notes et un E majeur 18 notes)',
    'Plusieurs gonileles',
    '1 micro HISONG (voix / handpan / tout instrument)',
    '1 micro de contact Muling pour handpan',
    '2 pieds de handpan Atlas (All et Pro)',
  ],

  friseTitle: 'Le rythme : un mois sur deux',
  friseNote: 'Touche une date pour t’inscrire : la démo achat ouvre le formulaire, l’atelier découverte la billetterie HelloAsso.',
  friseDemo: 'Démo achat · gratuit',
  friseAtelier: 'Atelier découverte · dès 20 €',

  formatBadge: {
    'demo-achat': 'Démo achat · gratuit, projets d’achat',
    'atelier-decouverte': 'Atelier découverte · prix libre dès 20 €',
  },

  achatEyebrow: 'Acheter après avoir testé',
  achatTitle: 'Tu as essayé, tu te décides : comment ça se passe',
  achatIntro: 'À la démo achat comme à l’atelier découverte, les conditions sont les mêmes. Les voici, écrites noir sur blanc avant que tu viennes.',

  neoSurPlaceTag: 'Recommandé',
  neoSurPlaceTitle: 'Neotone : viens le tester, et repars avec',
  neoSurPlacePoints: [
    'Tu te fais une vraie idée de l’instrument, entre tes mains',
    'Tu repars avec, sans délai d’attente',
    '7 % de remise sur le prix d’achat',
  ],
  neoSurPlaceStock: 'Selon le stock disponible : il est affiché en temps réel sur la page Neotone.',
  neoSurPlacePay: 'Important : pour repartir avec l’instrument, tu dois avoir payé en ligne à Neotone AU PRÉALABLE, et ce paiement ne peut se faire que sur un jour ouvré. Anticipe-le avant la date de ta venue.',

  neoEnLigneTitle: 'Ou en ligne, livré chez toi',
  neoEnLigneText: 'L’achat en ligne reste toujours possible : 5 % de réduction, et le Neotone est livré chez toi.',
  neoEnLigneCta: 'Calculer mon prix et obtenir mon code',

  essaiTitle: 'Un essai privé, quand tu veux',
  essaiText: 'Un essai privé est toujours possible : 50 €/h. Si tu achètes, ces 50 € sont déduits de ton achat — tu ne les dépenses que si tu ne prends pas l’instrument.',
  essaiCta: 'ou proposer un créneau',
  essaiPayCta: 'Réserver et payer mon essai privé',

  yishamaTitle: 'Yishama : essaie ici, commande ensuite',
  yishamaText: 'Je n’ai pas de stock Yishama : tu viens essayer mes Yishama chez moi, puis tu commandes le tien chez Yishama. Avec mon coupon, tu as 5 % de réduction.',
  couponLabel: 'Coupon Yishama −5 %',
  couponCopy: 'Copier le code',
  couponCopied: 'Code copié',
  yishamaCta: 'Mon histoire avec Yishama',

  formRappelTitle: 'Avant de t’inscrire à la démo achat',
  formRappelNeotone: 'Neotone : tu peux repartir avec l’instrument (selon le stock affiché en temps réel sur la page Neotone), avec 7 % de remise — à condition d’avoir payé en ligne à Neotone au préalable, un jour ouvré. L’achat en ligne livré chez toi reste possible, avec 5 % de réduction.',
  formRappelEssai: 'Essai privé : 50 €/h, déduits de ton achat si tu prends l’instrument.',
  formRappelYishama: 'Yishama : pas de stock ici. Tu essaies, puis tu commandes avec le coupon −5 % « LesageParis5 ».',
  formRappelAtelier: 'Tu es curieux·se mais pas encore décidé·e ? L’atelier découverte (prix libre dès 20 €) est fait pour toi — et l’on peut aussi y acheter.',
  formCheck: 'J’ai un projet d’achat et j’ai pris connaissance des prix et des conditions.',
  formCheckMessage: '✔ Projet d’achat confirmé (case cochée : prix et conditions lus).',

  yParisEyebrow: 'Yishama à Paris · Le Nid',
  yParisTitle: 'Essaie un Yishama à Paris, puis commande le tien',
  yParisLead: 'Le Nid, mon showroom du 20ᵉ, est le premier partenaire de Yishama en France. Je n’ai pas de stock Yishama : tu viens jouer mes deux Yishama — le D Kurd 18 et le E majeur 18, accordés en 432 Hz —, seuls ou en duo, et tu commandes ensuite le tien chez Yishama.',
  yParisSteps: [
    { t: 'Tu viens les jouer', d: 'À une démo achat au Nid (gratuite, si tu sais déjà ce que tu veux), à un atelier découverte (prix libre dès 20 €, si tu es encore curieux·se), ou en essai privé (50 €/h, déduits si tu achètes).' },
    { t: 'Tu choisis ta gamme', d: 'Tu entends ce qu’un Yishama fait dans une pièce, sans amplification puis sonorisé, et on parle de ce que tu cherches.' },
    { t: 'Tu commandes chez Yishama', d: 'Sur yishama.com, avec mon coupon : 5 % de réduction.' },
  ],
  yParisImgAlt1: 'David Lesage debout derrière ses deux handpans Yishama au Nid, sous le titre « You can now find Yishama in Paris » et le sceau « Official Partner ».',
  yParisImgAlt2: 'Le salon du Nid avec deux handpans Yishama posés au sol et une calebasse, sous le titre « You can now find Yishama Handpans in Paris ».',
  yParisImgCaption: 'Les visuels de l’annonce de Yishama (novembre 2026) : Le Nid devient leur premier partenaire en France.',
  yParisCtaShowroom: 'Voir les dates au showroom',
  yParisCtaShop: 'Commander sur yishama.com',
}

const en: Textes = {
  formatsEyebrow: 'Two formats, taking turns',
  formatsTitle: 'One month the buyer’s demo, the next month the discovery workshop',
  formatsIntro: 'I present high-end instruments to people who are aware of what such an instrument is worth. Both formats take place at Le Nid, with the same instruments, and you can buy at either: what sets them apart is who they are for.',

  demoTag: 'Free · for people who already have a buying plan',
  demoName: 'The buyer’s demo',
  demoFor: 'For you if you already know what you want',
  demoAudience: 'For those who already know what they want to buy, know the price and have set aside the budget.',
  demoPriceRefs: 'Price guide: Neotone¹ from €{one} excl. VAT, Neotone¹ Mutant from €{mutant} excl. VAT.',
  demoText: 'If you are thinking of buying a Neotone or a Yishama, a Muling or HISONG microphone, an Atlas handpan stand (All or Pro), or a gonilele (African harp), you are in the right place. I give you the demo, you try them for real, and you make your buying decision. You get a preferential price.',
  demoPrice: 'Free',
  demoHow: 'Sign up with the form: you confirm your buying project there.',
  demoCta: 'See the dates and book',

  atelierTag: 'Pay what you want, from €20',
  atelierName: 'The discovery workshop',
  atelierFor: 'For you if you are curious, not yet decided',
  atelierText: 'If you simply want to discover these instruments, I run a discovery workshop every other month. I guide you through discovering these instruments for 2 hours. Pay what you want, from €20.',
  atelierBuy: 'And if the wish grows, you can also buy at the workshop, on the same terms as at the demo.',
  atelierPrice: 'Pay what you want, from €20',
  atelierHow: 'Sign up and pay online on HelloAsso, for the date of your choice.',
  atelierCta: 'Sign up for the discovery workshop ↗',
  atelierWaitTitle: 'Tell me about the next discovery workshop',
  atelierWaitIntro: '2-hour discovery workshop at Le Nid, every other month, pay what you want from €20. Leave your details: I’ll let you know as soon as the next date opens.',

  coursText: 'If you want a real discovery or practice lesson, book a private lesson with me (€60/h or €75 for 1h30).',
  coursCta: 'See the lessons',

  materielTitle: 'The instruments available',
  materiel: [
    '2 Neotones with headphones',
    '2 Yishama acoustic handpans (a D Kurd 18 notes and an E major 18 notes)',
    'Several gonileles',
    '1 HISONG microphone (voice / handpan / any instrument)',
    '1 Muling contact microphone for handpan',
    '2 Atlas handpan stands (All and Pro)',
  ],

  friseTitle: 'The rhythm: every other month',
  friseNote: 'Tap a date to sign up: the buyer’s demo opens the form, the discovery workshop opens the HelloAsso ticket page.',
  friseDemo: 'Buyer’s demo · free',
  friseAtelier: 'Discovery workshop · from €20',

  formatBadge: {
    'demo-achat': 'Buyer’s demo · free, for buying projects',
    'atelier-decouverte': 'Discovery workshop · pay what you want from €20',
  },

  achatEyebrow: 'Buying after trying',
  achatTitle: 'You’ve tried it, you’ve decided: how it works',
  achatIntro: 'At the buyer’s demo and at the discovery workshop alike, the conditions are the same. Here they are, in black and white before you come.',

  neoSurPlaceTag: 'Recommended',
  neoSurPlaceTitle: 'Neotone: come and try it, and leave with it',
  neoSurPlacePoints: [
    'You get a real feel for the instrument, in your own hands',
    'You leave with it, no waiting time',
    '7% off the purchase price',
  ],
  neoSurPlaceStock: 'Depending on available stock: it is shown in real time on the Neotone page.',
  neoSurPlacePay: 'Important: to leave with the instrument, you must have paid Neotone online BEFOREHAND, and this payment can only be made on a working day. Plan it before the day you come.',

  neoEnLigneTitle: 'Or online, delivered to your door',
  neoEnLigneText: 'Buying online is always possible: 5% off, and the Neotone is delivered to your home.',
  neoEnLigneCta: 'Work out my price and get my code',

  essaiTitle: 'A private trial, whenever you like',
  essaiText: 'A private trial is always possible: €50/h. If you buy, these €50 are deducted from your purchase — you only spend them if you don’t take the instrument.',
  essaiCta: 'or suggest a time slot',
  essaiPayCta: 'Book and pay for my private trial',

  yishamaTitle: 'Yishama: try here, order afterwards',
  yishamaText: 'I don’t keep Yishama stock: you come and try my Yishamas at my place, then you order yours from Yishama. With my coupon, you get 5% off.',
  couponLabel: 'Yishama coupon −5%',
  couponCopy: 'Copy the code',
  couponCopied: 'Code copied',
  yishamaCta: 'My story with Yishama',

  formRappelTitle: 'Before you sign up for the buyer’s demo',
  formRappelNeotone: 'Neotone: you can leave with the instrument (depending on the stock shown in real time on the Neotone page), with 7% off — provided you have paid Neotone online beforehand, on a working day. Buying online with home delivery is still possible, with 5% off.',
  formRappelEssai: 'Private trial: €50/h, deducted from your purchase if you take the instrument.',
  formRappelYishama: 'Yishama: no stock here. You try, then you order with the −5% coupon “LesageParis5”.',
  formRappelAtelier: 'Curious but not yet decided? The discovery workshop (pay what you want from €20) is for you — and you can buy there too.',
  formCheck: 'I have a buying project and I have read the prices and conditions.',
  formCheckMessage: '✔ Buying project confirmed (box ticked: prices and conditions read).',

  yParisEyebrow: 'Yishama in Paris · Le Nid',
  yParisTitle: 'Try a Yishama in Paris, then order your own',
  yParisLead: 'Le Nid, my showroom in the 20th arrondissement, is Yishama’s first partner in France. I don’t keep Yishama stock: you come and play my two Yishamas — the D Kurd 18 and the E major 18, tuned to 432 Hz —, alone or as a duo, and then you order your own from Yishama.',
  yParisSteps: [
    { t: 'You come and play them', d: 'At a buyer’s demo at Le Nid (free, if you already know what you want), at a discovery workshop (pay what you want from €20, if you are still curious), or in a private trial (€50/h, deducted if you buy).' },
    { t: 'You choose your scale', d: 'You hear what a Yishama does in a room, unamplified then miked, and we talk about what you are looking for.' },
    { t: 'You order from Yishama', d: 'On yishama.com, with my coupon: 5% off.' },
  ],
  yParisImgAlt1: 'David Lesage standing behind his two Yishama handpans at Le Nid, under the title “You can now find Yishama in Paris” and the “Official Partner” seal.',
  yParisImgAlt2: 'The living room at Le Nid with two Yishama handpans on the floor and a calabash, under the title “You can now find Yishama Handpans in Paris”.',
  yParisImgCaption: 'The visuals of Yishama’s announcement (November 2026): Le Nid becomes their first partner in France.',
  yParisCtaShowroom: 'See the showroom dates',
  yParisCtaShop: 'Order on yishama.com',
}

/** Billetterie HelloAsso de l'atelier découverte (publiée le 07/12/2026). */
export const ATELIER_DECOUVERTE_URL = 'https://www.helloasso.com/associations/resonances-productions/evenements/atelier-decouverte-des-instruments-au-nid'

/** Paiement de l'essai privé (David, 07/12/2026) — HelloAsso « Démonstration privée » : 50 € (1h), 70 € (1h30). */
export const DEMO_PRIVEE_URL = 'https://www.helloasso.com/associations/resonances-productions/boutiques/demonstration-prive-avec-david-lesage'

/** Code promo Yishama de David (07/12/2026 : 5 %). Source unique. */
export const YISHAMA_COUPON = 'LesageParis5'

export const demoAchat: Record<Lang, Textes> = { fr, en, es: en, de: en } as Record<Lang, Textes>

export function getDemoAchat(lang: Lang): Textes {
  return demoAchat[lang] ?? en
}
