// ============================================================
// Données centrales NEUTRES du site David Lesage.
// Libellés de navigation / footer / crédibilité → src/i18n/dict.ts.
// David Lesage est la MARQUE-MÈRE ; Neotone, Handpan Constellation Studio, les
// Cours et les micros sont ses univers.
// ============================================================

/**
 * ⚠️ INTERRUPTEUR À BASCULER APRÈS UN DÉPLOIEMENT — puis à supprimer.
 *
 * Deux nouvelles raisons de contact ont été ajoutées le 16/08/2026 pour arrêter
 * de perdre des prospects : `contact` (formulaire /contact + CTA « Collaboration »
 * de /a-propos) et `gonilele-order` (commande d'une harpe Gonilélé). Elles
 * remplacent des liens `mailto:` qui n'enregistraient RIEN.
 *
 * L'Edge Function `site-lead` doit les connaître pour envoyer le bon email
 * (« ta demande est bien reçue » + notification à David). Tant qu'elle n'est pas
 * redéployée, elle les traiterait comme une inscription à la liste d'attente et
 * répondrait « tu es sur la liste » à quelqu'un qui pose une question de presse —
 * et David ne serait pas prévenu. On ne prend pas ce risque : tant que
 * l'interrupteur est à `false`, ces trois boutons gardent leur `mailto:` d'avant,
 * exactement comme aujourd'hui.
 *
 * 👉 QUOI FAIRE : déployer `supabase/functions/site-lead` (le code est déjà à
 * jour sur le disque, les deux sources y sont déclarées), puis passer cette
 * constante à `true` et redéployer le site. Les inscriptions aux showcases
 * (page d'accueil) et les réservations de cours, elles, sont DÉJÀ enregistrées :
 * leurs sources sont connues de la version en ligne, elles ne dépendent pas d'ici.
 */
export const SITE_LEAD_KNOWS_CONTACT_SOURCES = true

export const site = {
  name: 'David Lesage',
  tagline: 'Rendre la musique visible et accessible — par les couleurs, la géométrie et les émotions.',
  positioning:
    'David Lesage — le musicien-inventeur qui rend la musique visible et accessible à tous, par les couleurs, la géométrie et les émotions.',
  url: 'https://www.lesagedavid.fr',
  // Lien direct vers l'application Handpan Constellation Studio. La connexion, le choix de
  // l'abonnement et le paiement (Stripe) se font directement dans l'app.
  appUrl: 'https://play.handpanstudio.app',
  // ⚙️ INTERRUPTEUR — accès public à l'application. C'est désormais le REPLI.
  // La source de vérité est la table Supabase `public.app_public_config`
  // (clé `app_public_access`), pilotée par le back-office de l'app : le site la
  // lit côté client au chargement (voir `src/lib/appAccess.ts` +
  // `src/components/AppAccessSync.astro`) — un seul interrupteur pour les deux.
  // Cette valeur sert quand la lecture échoue (réseau / CORS) et donne le HTML lu par les
  // moteurs. `true` depuis le 01/11/2026 : l'app est ouverte (app_public_access = true,
  // 31/10/2026). Si l'app refermait, repasser à `false` et republier : l'encadré
  // de liste d'attente de /en et /es/handpan-app n'est rendu qu'à `false`.
  // false = bêta fermée : les boutons qui menaient à l'app renvoient vers
  // l'encadré d'explication + liste d'attente (#acces, en bas de page).
  appPublicAccess: true,
  email: 'contact@lesagedavid.fr',
  phone: '+33 6 10 73 31 52',
  phoneHref: '+33610733152',
  address: '29 rue des Orteaux, 75020 Paris',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=29+rue+des+Orteaux+75020+Paris',
  social: {
    instagram: 'https://www.instagram.com/neotone.digitalhandpan/',
    facebook: 'https://www.facebook.com/people/Neotone-Digital-Handpan/',
    linktree: 'https://linktr.ee/David.Lesage.Artiste',
    // ⚠️ Vérifié le 13/08/2026 : @DavidLesageMusique renvoyait un 404
    // (lien mort dans le footer, les réseaux ET le JSON-LD `sameAs`).
    // La vraie chaîne est @DavidLesageArtiste (HTTP 200).
    youtube: 'https://www.youtube.com/@DavidLesageArtiste',
  },
}

// Clé de libellé (→ dict.common.nav) + chemin neutre (sera localisé via localizePath)
export const nav = [
  { key: 'home', href: '/' },
  { key: 'neotone', href: '/neotone' },
  // Mes deux handpans acoustiques Yishama + l'histoire avec Yonathan.
  { key: 'yishama', href: '/yishama' },
  { key: 'shop', href: '/boutique' },
  { key: 'lessons', href: '/cours' },
  { key: 'studio', href: '/handpan-app' },
  { key: 'blog', href: '/blog' },
  { key: 'showroom', href: '/showroom' },
  { key: 'about', href: '/a-propos' },
  { key: 'contact', href: '/contact' },
] as const

export const footerNav = [
  { key: 'learnHandpan', href: '/apprendre-le-handpan' },
  { key: 'electricVsAcoustic', href: '/handpan-electronique-vs-acoustique' },
  { key: 'chooseHandpan', href: '/quel-handpan-choisir' },
  { key: 'newsletter', href: '/#communaute' },
  { key: 'faq', href: '/neotone#faq' },
  { key: 'legal', href: '/mentions-legales' },
  // Conditions générales (17/08/2026) — c'est le texte que la case obligatoire
  // des 4 formulaires fait accepter : il doit être atteignable depuis TOUTES
  // les pages, pas seulement depuis un formulaire. Le slug n'est pas traduit :
  // la version EN vit sur /en/conditions-generales (convention du site).
  { key: 'terms', href: '/conditions-generales' },
  // Politique de confidentialité (09/09/2026) — AJOUTÉE POUR UNE RAISON PRÉCISE :
  // Google refuse de valider l'écran de consentement OAuth de l'application
  // (scope calendar.events, synchronisation Google Agenda du mode enseignant)
  // tant qu'il n'existe pas une URL de politique de confidentialité PUBLIQUE et
  // ATTEIGNABLE. Google vérifie qu'on y accède depuis le site : elle doit donc
  // rester à un clic depuis le pied de page, dans toutes les langues.
  // Même convention de slug que `terms` : la version EN vit sur
  // /en/politique-de-confidentialite, la version ES sur
  // /es/politique-de-confidentialite (les routes ne sont pas traduites).
  { key: 'privacy', href: '/politique-de-confidentialite' },
] as const

// Prochains showcases publics gratuits (dates neutres, ISO).
// Le libellé / lieu traduit vient de dict.showroom.agenda*.
//
// ⚠️ SOURCE DE VÉRITÉ = l'agenda Google « Le Nid » (partagé avec Iris).
// Seuls les événements intitulés « Showcase » y sont repris ici : les workshops,
// concerts, résidences et rendez-vous mensuels ne vont PAS sur le site.
// La copie est MANUELLE : une date ajoutée ou déplacée dans l'agenda n'apparaît
// qu'après édition de ce fichier + redéploiement. Dernière synchro : 01/08/2026.
// Les dates passées disparaissent toutes seules (filtre dans ShowroomPage.astro).
//
// ── 🏷️ CHAMP `note` — FACULTATIF, VIDE AUJOURD'HUI (21/08/2026) ─────────────
//
// LE PROBLÈME CONSTATÉ : les cinq lignes de l'agenda portaient EXACTEMENT le
// même titre (« Showcase Neotone — et tous les instruments à essayer »), le même
// tag « Public · Gratuit » et la même adresse. Cinq fois de suite. Rien ne
// distinguait une ligne d'une autre : le visiteur ne lisait qu'une répétition,
// et la seule information réellement différente — LA DATE — était en petit,
// sous le titre. La page a été corrigée : la DATE est maintenant le titre de
// chaque ligne, et le titre commun + l'adresse ne sont écrits qu'UNE fois,
// au-dessus de la liste.
//
// 🚧 CE QUI MANQUE, ET QUE SEUL DAVID PEUT ÉCRIRE : de quoi distinguer les
//    dates PAR LEUR CONTENU (une invitée, un instrument mis en avant ce jour-là,
//    une séance « spécial débutants »…). Aucune de ces informations n'existe
//    dans ce dépôt ni dans l'agenda Google recopié ici — on ne l'invente pas.
//
// ✅ QUAND DAVID VOUDRA DIFFÉRENCIER UNE DATE : ajouter `note: '…'` sur la
//    ligne concernée, et c'est tout. Le libellé s'affiche sous la date, en
//    pastille dorée, UNIQUEMENT sur les dates qui en portent un — les autres
//    ne changent pas d'aspect.
//      { date: '2026-10-18', start: '16:00', end: '19:00', note: 'Spécial débutants' },
//    ⚠️ Le texte est écrit TEL QUEL, dans les deux langues (ce champ n'est pas
//       traduit) : n'y mettre qu'un mot ou deux, compréhensibles des deux côtés,
//       ou prévoir `noteEn:` le jour où une date mérite deux formulations.
// ⏱ DURÉE OFFICIELLE D'UNE RENCONTRE (13/11/2026, mots de David : « officiellement
//    ça dure 2H »). L'heure de FIN affichée partout (agenda, carte « Prochaine
//    rencontre », formulaire, email) = début + cette durée, calculée par
//    `upcomingShowcases()` (src/lib/agenda.ts). Le champ `end` ci-dessous est la
//    recopie de l'agenda Google (corrigé à 2h à la source le 13/11) : il n'est
//    plus affiché, la constante sert de filet pour les dates futures.
//    Même constante côté email : `SHOWCASE_DURATION_MIN` (_shared/showcase-email.ts).
export const SHOWCASE_DURATION_MIN = 120

// 🔁 DEUX FORMATS EN ALTERNANCE (07/12/2026, décision de David) : chaque date
//    porte son `format` — 'demo-achat' (gratuit, réservé aux personnes qui ont
//    un projet d'achat) ou 'atelier-decouverte' (prix libre dès 20 €, 2h).
//    L'étiquette s'affiche sur la ligne de l'agenda (textes : src/i18n/demoAchat.ts).
//    Sans `format`, la ligne s'affiche comme avant (aucune étiquette).
//    ✅ Répartition VALIDÉE par David le 07/12/2026 (dates 2027 ci-dessous,
//    recopiées de l'agenda Google public du Nid, 15h–17h).
//    · 'demo-achat' → réservable par le formulaire (BookingForm, showcase-booking) ;
//    · 'atelier-decouverte' → inscription + paiement sur la billetterie HelloAsso
//      (`ATELIER_DECOUVERTE_URL`, src/i18n/demoAchat.ts). Ces dates sont
//      EXCLUES de `upcomingShowcases()` (accueil, formulaire, e-mails de liste
//      d'attente, retrait Neotone) : elles ne sont ni gratuites ni réservables ici.
//    ⚠️ `app_public_config.showcase_agenda` (base, côté app) n'est pas mis à jour
//    par ce fichier : les e-mails de report n'y verront pas ces dates.
export type ShowcaseFormat = 'demo-achat' | 'atelier-decouverte'

export const agendaEvents: readonly {
  date: string
  start: string
  end: string
  note?: string
  format?: ShowcaseFormat
}[] = [
  { date: '2026-08-23', start: '16:00', end: '19:00' },
  { date: '2026-09-19', start: '16:00', end: '19:00' },
  { date: '2026-10-18', start: '16:00', end: '19:00' },
  { date: '2026-11-14', start: '16:00', end: '18:00' },
  { date: '2026-12-05', start: '15:00', end: '17:00' },
  { date: '2027-01-30', start: '15:00', end: '17:00', format: 'demo-achat' },
  { date: '2027-02-27', start: '15:00', end: '17:00', format: 'atelier-decouverte' },
  { date: '2027-03-14', start: '15:00', end: '17:00', format: 'demo-achat' },
  { date: '2027-04-24', start: '15:00', end: '17:00', format: 'atelier-decouverte' },
  { date: '2027-05-22', start: '15:00', end: '17:00', format: 'demo-achat' },
  { date: '2027-06-27', start: '15:00', end: '17:00', format: 'atelier-decouverte' },
]

// 🥁 GROUPE DE PRATIQUE CALEBASSE (07/12/2026) — affiché sur /cours (#ateliers).
// Dates recopiées à la main depuis l'agenda Google public « Le Nid »
// (événements « Atelier calebasse », lus le 07/12/2026). Le site n'a AUCUN
// mécanisme de lecture de cet agenda : comme `agendaEvents`, mettre à jour ici.
// Horaires : 15h–17h heure de Paris. Le filtrage « à venir » se fait au build.
// Prix et lien : boutique HelloAsso « Cours privé avec David Lesage », tarif
// « Groupe Rythme Calebasse engagé 6 mois » = 330 € (catalogue lu le 07/12/2026).
export const calebasseGroup = {
  price: 330,
  url: 'https://www.helloasso.com/associations/resonances-productions/boutiques/cours-prive-et-stages-avec-david-lesage',
  resonancesUrl: 'https://www.resonancesproductions.org/rythme-calebasse',
  dates: [
    { date: '2026-12-12', start: '15:00', end: '17:00' },
    { date: '2027-01-23', start: '15:00', end: '17:00' },
    { date: '2027-02-06', start: '15:00', end: '17:00' },
    { date: '2027-03-20', start: '15:00', end: '17:00' },
    { date: '2027-04-03', start: '15:00', end: '17:00' },
  ],
} as const

// Rendez-vous individuels au showroom — SOURCE DE VÉRITÉ DES TARIFS.
// Alimente à la fois les cartes « Testez, rencontrez, repartez avec » et le
// formulaire de réservation : changer un prix ICI le change partout.
// (Rien à voir avec les prix de l'app, qui viennent de Stripe.)
// `kind` → libellé traduit (dict.booking.sessionTypeNames) · `price` en euros TTC.
// `remote` : la visio n'a de sens que pour un COURS. Une démonstration privée
// suppose de toucher les instruments — elle est forcément au showroom.
// `recommended` : mis en avant dans le formulaire. La prise en main répond au
// moment où l'on décroche — juste après l'achat, face à une interface inconnue.
//
// 💶 DEUX GRILLES depuis le 09/10/2026 (décision de David) :
//   · prise en main (`onboarding`) et démonstration privée (`demo`) :
//     1h = 50 €, 1h30 = 70 € — c'est le « rendez-vous individuel » du showroom ;
//   · COURS (`lesson`) : PRIX LIBRE À PARTIR D'UN MINIMUM (David, 20/10/2026,
//     « le tarif de cours est un prix libre à partir d'un minimum ») : dès 60 €
//     (1h), dès 75 € (1h30), forfait 4 cours dès 200 € (1h) ou dès 280 € (1h30)
//     — voir `lessonPackage` ci-dessous. `freePrice: true` = `price` est un
//     MINIMUM, affiché « dès 60 € » / « from €60 » / « desde 60 € ».
//   · prise en main et démonstration : prix FIXES.
// 🔄 HelloAsso fait foi : au build, src/lib/helloassoCatalogue.ts relit les
//    tarifs des cours et de la démo sur HelloAsso et les substitue à ceux-ci.
//    Les montants ci-dessous ne servent que de REPLI (HelloAsso injoignable).
// Les grilles se lisent par motif via `priceGrid(kind)` (src/lib/sessions.ts).
// La copie (dict/en/es : `lessons.formulas`, `lessons.faq`, `lessons.package*`,
// `gonilele.coursesText`) n'écrit plus les montants des cours : elle porte des
// jetons `{lesson60}` `{lesson90}` `{pack60}` `{pack90}` `{packLesson60}`
// `{packLesson90}` remplis par `fillCoursePrices()` (src/lib/sessions.ts).
// Les emails (Edge Function `site-lead` + `_shared/showcase-email.ts`) ont leur
// propre copie des montants.
export const sessionTypes = [
  { id: 'onboarding-60', kind: 'onboarding', minutes: 60, price: 50, remote: true, recommended: true },
  // `recommended` uniquement sur la 1ʳᵉ : c'est la porte d'entrée, et répéter
  // l'étoile sur les deux lignes la rendrait invisible.
  { id: 'onboarding-90', kind: 'onboarding', minutes: 90, price: 70, remote: true, recommended: false },
  { id: 'demo-60', kind: 'demo', minutes: 60, price: 50, remote: false, recommended: false },
  { id: 'demo-90', kind: 'demo', minutes: 90, price: 70, remote: false, recommended: false },
  { id: 'lesson-60', kind: 'lesson', minutes: 60, price: 60, remote: true, recommended: false, freePrice: true },
  { id: 'lesson-90', kind: 'lesson', minutes: 90, price: 75, remote: true, recommended: false, freePrice: true },
] as const

// Forfait 4 cours (09/10/2026) : dès 200 € (1h) ou dès 280 € (1h30), soit à
// partir de 50 € ou 70 € le cours. Les 4 cours sont à utiliser SUR 2 MOIS
// (« Forfait 4 cours de 1H sur 2 mois » sur HelloAsso, en prix libre « à partir
// de » — le site l'annonce comme tel depuis le 20/10/2026). Payé sur HelloAsso
// (même boutique que les cours à l'unité). Affiché sur /cours (bloc sous les
// cartes de formules). `packagePrice` = minimum du forfait (repli si HelloAsso
// ne répond pas) ; `pricePerLesson` = ce minimum divisé par 4.
export const lessonPackage = {
  lessons: 4,
  validityMonths: 2,
  freePrice: true,
  packagePrice: { 60: 200, 90: 280 },
  pricePerLesson: { 60: 50, 90: 70 },
  url: 'https://www.helloasso.com/associations/resonances-productions/boutiques/cours-prive-et-stages-avec-david-lesage',
} as const

export type SessionTypeId = (typeof sessionTypes)[number]['id']

// Instruments qu'on peut venir découvrir en démonstration privée. Savoir lesquels
// à l'avance permet à David de les préparer avant la venue.
export const demoInstruments = ['neotone', 'calebasse', 'gonilele', 'mic-hisong', 'mic-muling'] as const

// ── SHOWCASE : « pour quel(s) instrument(s) viens-tu ? » (17/08/2026) ─────────
// Question posée UNIQUEMENT sur la réservation d'un showcase public
// (`source === 'showcase-booking'`). Choix MULTIPLES, tous facultatifs.
//
// ⚠️ Volontairement DISTINCT de `demoInstruments` ci-dessus (colonne
// `site_leads.instruments`) : côté serveur, `instruments` est ignorée dès que
// `sessionType` est vide — ce qui est TOUJOURS le cas pour un showcase. Les deux
// listes ne se mélangent donc jamais : showcase → `showcase_instruments`,
// démonstration privée → `instruments`.
//
// AJOUTER UNE OPTION = 3 gestes, rien de plus :
//   1. l'id ici ;
//   2. son libellé dans `booking.showcaseInterestNames` (dict.ts ET en.ts — le
//      build échoue si l'un des deux manque) ;
//   3. le même id dans `ALLOWED_SHOWCASE_INTERESTS` de
//      supabase/functions/site-lead/index.ts (allowlist serveur).
// Le relais api/subscribe.js et la colonne en base n'ont rien à changer.
//
// 🚧 « Pieds Atlas » (`atlas`) : PAS ajouté pour l'instant — partenariat en
// cours, non signé. L'afficher publierait un partenariat qui n'existe pas
// encore. À insérer ici le jour où David le confirme.
export const showcaseInterests = ['all', 'handpan', 'mic', 'calebasse', 'gonilele', 'meet'] as const

// Playlist YouTube « Neotone » (toutes les vidéos liées à l'instrument).
export const neotonePlaylist = 'https://www.youtube.com/playlist?list=PLns6mQWNwwnS43kRc2dps9asOshpfQ2Ka'

// Vidéos mises en avant sur l'accueil (ids YouTube). Titres → dict.home.proofVideos (même ordre).
// 1) performance au Neotone (électronique) · 2) Shape of My Heart sur les deux
// Yishama (acoustique — même id que `featuredVideo` de data/yishama.ts) ·
// 3) tuto créer une gamme. ⚖️ Équilibre acoustique/électronique voulu ici :
// ne pas remettre trois vidéos Neotone.
export const homeVideos = ['KNQc6jCs0VE', 'Zp_zaqsRBCg', 'zWqXGlHb2wI'] as const

// Démos vidéo de l'app Handpan Constellation Studio (src + poster). Ordre = dict.studio.videos
export const studioVideos: { src: string; poster: string }[] = [
  { src: '/images/sa-1-tonalite.mp4', poster: '/images/sa-1-tonalite-poster.webp' },
  { src: '/images/sa-ecouter.mp4', poster: '/images/sa-ecouter-poster.webp' },
  { src: '/images/sa-oeil1.mp4', poster: '/images/sa-oeil1-poster.webp' },
  { src: '/images/sa-bonus.mp4', poster: '/images/sa-bonus-poster.webp' },
  { src: '/images/sa-styles.mp4', poster: '/images/sa-styles-poster.webp' },
  { src: '/images/sa-transposer.mp4', poster: '/images/sa-transposer-poster.webp' },
  { src: '/images/sa-couleur.mp4', poster: '/images/sa-couleur-poster.webp' },
  { src: '/images/sa-doigte.mp4', poster: '/images/sa-doigte-poster.webp' },
  { src: '/images/sa-play.mp4', poster: '/images/sa-play-poster.webp' },
  { src: '/images/sa-learn.mp4', poster: '/images/sa-learn-poster.webp' },
  { src: '/images/sa-atlas.mp4', poster: '/images/sa-atlas-poster.webp' },
  { src: '/images/sa-creation.mp4', poster: '/images/sa-creation-poster.webp' },
]

// ── 🎬 LA SÉRIE VIDÉO DE L'APP — SOURCE UNIQUE (11/09/2026) ─────────────────
// Série de vidéos YouTube qui présentent, une par une, les fonctions de
// Handpan Constellation Studio. Lue par /handpan-app (section #serie, grand
// lecteur si une seule vidéo, grille automatique dès la deuxième) et par le
// bloc app de l'accueil (qui montre toujours la PREMIÈRE). Les articles du
// blog reprennent le même id à la main (Markdown).
// 👉 Ajouter les suivantes ici, une ligne par vidéo, dans l'ordre de la
//    série : la page se met à jour seule. `title` = titre EXACT sur YouTube.
export const appSeries: { id: string; title: string }[] = [
  { id: 'QV4Xe7zp4nM', title: 'Un nouveau langage visuel pour apprendre le handpan grâce aux couleurs, la géométrie et les émotions' },
]

// Les 7 degrés ChromaKeys — couleurs neutres (émotions via dict.common.emotions)
export const chromaKeys = [
  { degree: 'I', color: 'var(--color-chroma-1)' },
  { degree: 'II', color: 'var(--color-chroma-2)' },
  { degree: 'III', color: 'var(--color-chroma-3)' },
  { degree: 'IV', color: 'var(--color-chroma-4)' },
  { degree: 'V', color: 'var(--color-chroma-5)' },
  { degree: 'VI', color: 'var(--color-chroma-6)' },
  { degree: 'VII', color: 'var(--color-chroma-7)' },
]
