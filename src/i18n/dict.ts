import type { Lang } from './config'

// ============================================================
// Dictionnaire de contenu FR / EN.
// Même forme exacte pour les deux langues (typée via `typeof fr`).
// Les données neutres (prix, TVA, chemins d'images, icônes) restent
// dans src/data/*. Ici : tout ce qui est texte.
// ============================================================

const fr = {
  common: {
    nav: {
      home: 'Accueil',
      neotone: 'Le Neotone',
      yishama: 'Yishama',
      shop: 'Boutique',
      lessons: 'Cours',
      studio: 'Handpan Constellation Studio',
      blog: 'Blog',
      showroom: 'Showroom',
      about: 'À propos',
      contact: 'Contact',
    },
    brandSub: 'Musique visible',
    tagline: 'Rendre la musique visible et accessible — par les couleurs, la géométrie et les émotions.',
    headerCta: "Venir l'essayer à Paris",
    footer: {
      resources: 'Ressources',
      navigation: 'Navigation',
      contact: 'Contact',
      learnHandpan: 'Apprendre le handpan',
      electricVsAcoustic: 'Électronique vs acoustique',
      chooseHandpan: 'Quel handpan choisir',
      newsletter: 'Newsletter',
      faq: 'FAQ',
      legal: 'Mentions légales',
      terms: 'Conditions générales',
      // Politique de confidentialité (09/09/2026) — exigée par Google pour l'écran
      // de consentement OAuth de l'application : l'URL doit être publique ET
      // atteignable depuis le pied de page de toutes les pages, dans chaque langue.
      privacy: 'Politique de confidentialité',
      // Espace presse (11/11/2026) — vit sur l'app (play.handpanstudio.app/presse/).
      press: 'Espace presse',
      rights: 'Ambassadeur indépendant Neotone · Tous les prix sont indicatifs et peuvent évoluer sans préavis.',
    },
    skip: 'Aller au contenu',
    // ── CONDITIONS GÉNÉRALES — case obligatoire de TOUS les formulaires ───────
    // (17/08/2026) Un seul texte, un seul lien, partout : réservation, contact,
    // liste d'attente, commande Muling. Rendu par src/components/TermsCheckbox.astro.
    // `check` contient `{link}` : le composant y insère le lien vers
    // /conditions-generales (localisé). Ne pas retirer le marqueur.
    terms: {
      check: 'J’accepte les {link}',
      link: 'conditions générales',
      hint: 'Elles disent comment j’utilise tes coordonnées, ce à quoi tu t’engages en réservant, et comment te désinscrire quand tu veux.',
      required: 'Pour continuer, tu dois accepter les conditions générales.',
    },
    // ── ÊTRE INFORMÉ DES NOUVEAUTÉS — case FACULTATIVE de tous les formulaires ─
    // (17/08/2026) SÉPARÉE de `terms` juste au-dessus, et elle doit le rester :
    // accepter les conditions générales n'est PAS un accord pour recevoir de la
    // prospection. Facultative, jamais pré-cochée, jamais bloquante.
    // Rendue par src/components/NewsCheckbox.astro.
    news: {
      check: 'Je veux être informé·e des prochaines dates et des nouveautés',
      optional: 'facultatif',
      hint: 'Nouvelles dates de rencontre, ouverture de l’application, nouveaux instruments. J’écris peu, et tu te désinscris en un clic. Si tu ne coches pas, je ne t’écris que pour ta demande.',
    },
    credentials: ['Prix du Conservatoire', 'The Voice · Saison 11', 'Ambassadeur Neotone · Yishama · Maison du Ngoni', 'Showroom Paris 20ᵉ'],
    beta: {
      badge: 'Accès limité',
      title: 'L’application n’est pas encore ouverte au grand public',
      text: 'Handpan Constellation Studio est actuellement utilisé par un petit groupe de bêta-testeurs, le temps de peaufiner l’expérience. Ils y ont accès gratuitement, en échange de leurs retours.',
      wish: 'Tu souhaites devenir bêta-testeur ? Coche la case dans le formulaire et dis-moi en quelques mots pourquoi l’application t’intéresse et comment tu comptes l’utiliser — je lis et je réponds personnellement.',
      more: 'Accès à l’application',
      // Libellés des boutons pendant la bêta fermée (les prix restent affichés,
      // mais on ne promet pas un accès immédiat).
      ctaWaitlist: 'Rejoindre la liste d’attente',
      priceClosedNote:
        'Ces tarifs sont donnés à titre indicatif : ce seront ceux de l’ouverture publique. L’application entière — formule gratuite comprise — n’est pas encore ouverte : aucune formule n’est accessible aujourd’hui. Elle est utilisée par un petit groupe de bêta-testeurs, qui y ont accès gratuitement en échange de leurs retours. La liste d’attente est la seule porte d’entrée pour l’instant, quelle que soit la formule qui t’intéressera à l’ouverture. Envie de faire partie des bêta-testeurs ? Dis-moi ci-dessous pourquoi l’application t’intéresse — je lis et je réponds personnellement.',
      formTitle: 'Être prévenu·e de l’ouverture',
      formFirst: 'Prénom',
      formLast: 'Nom',
      formEmail: 'Email',
      formHandpan: 'Tu as déjà un handpan ?',
      formHandpanYes: 'Oui',
      formHandpanNo: 'Non',
      formHandpanPlanning: 'Je compte en acheter un',
      formHandpanType: 'Quel type ?',
      formHandpanTypeAcoustic: 'Acoustique',
      formHandpanTypeElectronic: 'Électronique',
      formHandpanTypeBoth: 'Les deux',
      formUsage: 'Pour quoi vas-tu utiliser Handpan Constellation Studio ?',
      formUsageHint: 'Coche tout ce qui te correspond. Ce que tu déclares détermine ton accès — si plusieurs cases s’appliquent, c’est la plus engageante qui compte.',
      formUsagePersonal: 'Pour moi — apprendre, jouer, composer',
      formUsagePersonalDeal: 'Gratuit. Tes créations restent à toi ; les exports portent un filigrane.',
      formUsageTeacher: 'Pour enseigner — je m’en sers comme outil dans des cours que je fais payer',
      formUsageTeacherDeal: 'Licence Enseignant : espace élèves, exercices, partitions, exports sans filigrane. En construction — les premiers profs la conçoivent avec moi.',
      formUsageMaker: 'Pour fabriquer — je conçois et j’accorde des handpans',
      formUsageMakerDeal: 'Tu es un créateur. Dis-moi ce que tu sais produire et tu entres dans le catalogue des fabricants de l’app : les gens te choisissent au moment où ils conçoivent le handpan de leurs rêves, selon ta localisation et tes capacités. Je t’apporte des clients, je prends un pourcentage, et tu leur fais un prix de mise en relation. Je ne travaille qu’avec des fabricants alignés, qui font un travail de qualité.',
      formUsageOther: 'Autre / je ne sais pas encore',
      formUsageBoth: 'Les deux',
      formStudentCount: 'Combien d’élèves suis-tu en ce moment ?',
      formStudentCountNone: 'Aucun pour l’instant',
      formStudentCount1: '1 à 5',
      formStudentCount6: '6 à 20',
      formStudentCount20: 'Plus de 20',
      formMakerLegend: 'Ta fiche fabricant',
      formMakerHint: 'C’est ce qui te fera apparaître dans le catalogue, avec les bonnes personnes en face.',
      formMakerCountry: 'Où fabriques-tu ?',
      formMakerCountryPlaceholder: 'Pays, ville',
      formMakerNotes: 'Jusqu’à combien de notes par instrument ?',
      formMakerNotes9: '9 ou moins',
      formMakerNotes10: '10 à 13',
      formMakerNotes14: '14 à 17',
      formMakerNotes18: '18 et plus',
      formMakerNotesVaries: 'Ça dépend des gammes',
      formMakerMetals: 'Quels métaux travailles-tu ?',
      formMakerMetalNitrided: 'Acier nitruré',
      formMakerMetalStainless: 'Inox',
      formMakerMetalEmber: 'Ember steel',
      formMakerMetalOther: 'Autre',
      formMakerPricing: 'Tes gammes de prédilection, tes tarifs, tes délais',
      formMakerPricingPlaceholder: 'Ex. : D Kurd 9 notes, 1 400 € — délai 3 mois.',
      formPledgeTitle: 'On est clairs ?',
      formPledgeText: 'Je construis cet outil seul. Ce que tu déclares ici détermine ton accès — ce n’est pas un contrôle, c’est un accord. Si ton usage change (tu te mets à enseigner avec, par exemple), dis-le moi : on ajuste, simplement.',
      formPledgeCheck: 'Je m’engage sur l’honnêteté de ce que j’ai déclaré.',
      formRolesRequired: 'Coche au moins une case : c’est le cœur de la demande.',
      /* ─────────────────────────────────────────────────────────────────────
         LA PORTE — « cet email a-t-il déjà été invité ? »
         Mêmes mots que l'écran d'entrée de l'application (auth/portal-i18n.ts,
         clés `beta.invitedTitle` · `invitedText` · `invitedBtn` · `notMe`) :
         une personne pré-autorisée doit lire EXACTEMENT la même phrase des deux
         côtés. Ne pas réécrire ici sans réécrire là-bas.
         ───────────────────────────────────────────────────────────────────── */
      invitedTitle: 'Tu fais partie des invité·e·s ✨',
      invitedText:
        'Cette adresse a été invitée à rejoindre la bêta. Il ne te reste plus qu’à choisir un mot de passe pour entrer.',
      invitedBtn: 'Créer mon mot de passe et entrer',
      invitedNotMe: 'Ce n’est pas moi — rejoindre la liste d’attente',
      formShowcase: 'Je souhaite être informé·e des prochaines rencontres gratuites à Paris',
      formBeta: 'Je souhaite devenir bêta-testeur — accès anticipé et gratuit à l’application, en échange de mes retours réguliers.',
      formMotivation: 'Pourquoi l’application t’intéresse ? (facultatif)',
      formMotivationBeta: 'Pourquoi souhaites-tu devenir bêta-testeur ?',
      formMotivationHint: 'Dis-moi en quelques mots pourquoi elle t’intéresse et comment tu comptes l’utiliser : ta réponse vaut candidature pour rejoindre les bêta-testeurs. Je lis tout, personnellement.',
      formMotivationPlaceholder: 'Ce que je cherche, comment je joue, ce que j’aimerais faire avec…',
      formSubmit: 'Je souhaite avoir accès à l’app dès sa sortie publique',
      formSending: 'Enregistrement…',
      formError: 'Impossible d’enregistrer ton inscription. Réessaie, ou écris-moi directement.',
      formPrivacy: 'Ton email ne sert qu’à te prévenir de l’ouverture. Pas de spam, désinscription à tout moment.',
    },
    emotions: ['Équilibre', 'Élan', 'Aventure', 'Détente', 'Tension', 'Nostalgie', 'Mystère'],
  },
  home: {
    title: 'Apprendre le handpan autrement — David Lesage',
    description: 'Handpan acoustique Yishama, handpan électronique Neotone et méthode par les couleurs : apprends le handpan autrement avec Handpan Constellation Studio.',
    heroEyebrow: 'Musicien · Pédagogue · Inventeur',
    heroTitleA: 'Je rends la musique',
    heroTitleHighlight: 'visible',
    heroTitleB: 'et accessible à tous',
    heroLead: 'Par les couleurs, la géométrie et les émotions. De l’enfant curieux au musicien confirmé — je t’accompagne personnellement.',
    ctaShowroom: "Venir l'essayer à Paris",
    ctaMethod: 'Découvrir mon application pédagogique',
    universHeading: 'Le matériel, les cours et l’application',
    universEyebrow: 'Une seule vision, plusieurs chemins',
    universIntro: 'Tout part d’une même idée : rendre la musique compréhensible, mémorisable et jouable par tous.',
    univers: [
      { sub: 'Acoustique & électronique', title: 'Les instruments & micros', text: 'Un handpan acoustique Yishama, un handpan électronique Neotone, des micros — deux univers que j’accompagne à égalité.', cta: 'Voir les deux univers' },
      { sub: 'Visio & présentiel', title: 'Les cours', text: 'Apprends le handpan autrement : par les couleurs, les formes et les émotions. Partout dans le monde, ou à Paris.', cta: 'Voir les cours' },
      // ⚖️ 22/08/2026 : la carte ne disait pas sur QUEL instrument l'app marche.
      // Un prof de handpan acoustique a cru qu'elle était réservée au Neotone.
      { sub: 'Acoustique & Neotone', title: 'Handpan Constellation Studio', text: 'L’app qui rend la musique visible sur ton handpan acoustique comme sur le Neotone — couleurs, géométrie et émotions.', cta: 'Découvrir l’app' },
    ],

    // ============================================================
    // « Le monde du ET » — acoustique ET électronique, à poids égal.
    // Principe éditorial voulu par David : pas de compétition, de la
    // COMPLÉTION. Deux univers qui coexistent. Rien ici n'est inventé :
    // Yishama = ambassadeur et affilié (rien de signé) · Neotone =
    // handpan électronique fabriqué par Soundventure, David bêta-testeur
    // depuis 2021 · « 🎯 Compléter » et l'affichage des deux pans côte à
    // côte sont des
    // fonctions réellement livrées dans l'app.
    // ⚖️ Les deux cartes doivent rester STRICTEMENT symétriques :
    // même image (même séance photo), même nombre de puces, même CTA.
    // ============================================================
    duoEyebrow: 'Le monde du ET',
    duoTitleA: 'Acoustique',
    duoTitleAnd: 'et',
    duoTitleB: 'électronique',
    duoIntro: 'Pas de compétition : de la complétion. Deux univers qui coexistent — je joue les deux, et aucun ne remplace l’autre.',
    duo: [
      {
        sub: 'Handpan acoustique · Yishama',
        title: 'Le métal qui respire',
        text: 'Deux instruments de 18 notes accordés en 432 Hz, dessinés avec Yonathan pour que je puisse chanter en m’accompagnant. Le son sort du métal — rien entre lui et toi.',
        points: ['Le timbre et les harmoniques du métal martelé', 'Ni câble ni batterie : il joue partout, tout de suite', 'Je suis ambassadeur et affilié Yishama'],
        cta: 'Mon histoire avec Yishama',
        alt: 'David Lesage tenant l’un de ses handpans acoustiques Yishama',
      },
      {
        sub: 'Handpan électronique · Neotone',
        title: 'Le clavier des gammes',
        text: 'Le handpan électronique fabriqué par Soundventure, dont je suis bêta-testeur depuis 2021. Toutes les gammes dans un seul instrument, au casque comme sur scène.',
        points: ['Toutes les gammes dans un seul instrument', 'Volume réglable, jeu au casque, enregistreur intégré', 'Je suis ambassadeur officiel Neotone'],
        cta: 'Découvrir le Neotone',
        alt: 'David Lesage avec deux handpans électroniques Neotone',
      },
    ],
    duoBridgeEyebrow: 'Le trait d’union',
    duoBridgeTitle: 'Mon application parle les deux langues',
    duoBridgeText: 'Handpan Constellation Studio a un mode acoustique et un mode électronique. Quand ta gamme acoustique ne suffit plus, la fonction « 🎯 Compléter » te dit exactement quelles notes te manquent — et ce qu’apporterait un second handpan acoustique, ou un Neotone. Tes deux handpans s’affichent ensuite côte à côte, chaque accord se résolvant sur le pan qui le porte. Complétion, pas compétition.',
    duoBridgeCta: 'Découvrir Handpan Constellation Studio',

    whyEyebrow: 'Pourquoi moi',
    whyTitle: 'L’outil que j’aurais rêvé qu’on m’enseigne, enfant',
    whyP1: 'J’ai commencé la batterie à 4 ans. Dès le premier cours, on m’a imposé le solfège — un langage déconnecté de mon envie de jouer. J’ai tout arrêté pour apprendre à l’oreille, en autodidacte.',
    whyP2: 'Au Conservatoire, j’en suis ressorti avec un prix de batterie mention très bien… mais découragé par une pédagogie de l’harmonie qui ne me parlait pas. Alors j’ai créé l’outil qui m’a manqué : une approche visuelle de la musique.',
    whyCta: 'Lire mon histoire',
    showroomBadge: '★ Première mondiale',
    showroomTitle: 'Le seul endroit au monde, en dehors de chez les fabricants à Budapest, pour tester et repartir avec ton Neotone',
    showroomText: 'À Paris 20ᵉ, viens essayer les instruments, rencontrer la communauté, et repars le jour même avec ton handpan — sans aucun délai de fabrication, au meilleur prix du marché (−7 %).',
    showroomArgs: ['7 % de remise — le meilleur prix (contre 5 % en ligne)', 'Aucun délai de fabrication ni d’attente', 'Stock ultra limité — quelques instruments disponibles'],
    showroomCta1: 'Réserver ma venue au showroom',
    showroomCta2: 'Voir la prochaine rencontre',
    showroomDatesTitle: 'Prochaines rencontres gratuites',
    showroomDatesNote: 'Entrée libre · réservation conseillée',
    showroomDatesEmpty: 'Prochaines dates en préparation — écris-moi pour être prévenu·e en premier.',
    showroomDatesAll: 'Voir tout l’agenda',
    communityEyebrow: 'La communauté',
    communityTitle: 'Rejoins le mouvement de la musique visible',
    communityIntro: 'Sois prévenu·e des prochaines rencontres à Paris et de la sortie de Handpan Constellation Studio. Pas de spam — juste l’essentiel.',
    communityPlaceholder: 'ton@email.fr',
    communityButton: 'Préviens-moi des prochaines rencontres',
    // 🚨 CORRIGÉ le 18/08/2026 — la phrase précédente (« Ton logiciel de mail
    // s'ouvre avec un message déjà rédigé ») était FAUSSE depuis le 16/08 : le
    // bouton ouvre le formulaire `BookingForm` → `site-lead` → `site_leads`
    // (le `mailto:` n'est plus qu'un repli si JavaScript ne s'exécute pas).
    // Décrire ce qui se passe RÉELLEMENT, et ce que la personne reçoit.
    communityNote: 'Un court formulaire s’ouvre : tu laisses ton nom et ton email, et tu reçois aussitôt les prochaines dates par email.',
    proofEyebrow: 'Le son d’abord',
    proofTitle: 'Voir et entendre les instruments vivre',
    proofIntro: 'Je joue, je démontre, je transmets — l’acoustique et l’électronique en vidéo. Mes deux playlists complètes juste en dessous.',
    proofVideos: ['Performance musicale au Neotone', 'Shape of My Heart — sur mes deux Yishama', 'Créer sa gamme — tutoriel'],
    proofCta: 'Voir toute la playlist Neotone',
    proofCtaYishama: 'Voir toute la playlist Yishama',
  },
  neotone: {
    title: 'Neotone : handpan électronique, prix et essai à Paris | David Lesage',
    description: 'Le Neotone, handpan électronique accompagné par David Lesage : −5 % en ligne, −7 % au showroom, garantie 6 ans, calculateur de prix par pays.',
    heroEyebrow: 'Le matériel · Handpan numérique',
    heroTitle: 'Le Neotone, le meilleur handpan électronique au monde',
    heroLead:
      'En passant par moi, ambassadeur officiel Neotone, tu obtiens <strong class="text-cream">−5 % en ligne</strong> (ou <strong class="text-cream">−7 % au showroom</strong>), la <strong class="text-cream">garantie 6 ans</strong> et un accompagnement personnel — de l’essai jusqu’au déballage.',
    ctaCalc: 'Calculer mon prix',
    ctaShowroom: 'Réserver ma venue au showroom',
    modelsEyebrow: 'Les deux modèles',
    modelsTitle: 'Choisis l’instrument qui te ressemble',
    modelsIntro: 'Toutes les gammes. Un seul instrument.',
    fromPrice: 'À partir de',
    woodsEyebrow: 'Les bois premium',
    woodsTitle: 'Cinq essences, cinq caractères',
    woodsIntro: 'Le frêne et le chêne sont inclus dans le prix de base. Trois autres essences nobles sont disponibles en option — chacune avec sa teinte et son caractère.',
    woodCardCta: 'Voir le détail',
    woodModalEyebrow: 'Essence de bois',
    woodModalViewTop: 'Vue du dessus',
    woodModalViewBottom: 'Vue du dessous',
    techEyebrow: 'Sous la coque',
    techTitle: 'Une technologie de précision, assemblée à la main',
    techText:
      'Chaque Neotone¹ est conçu et assemblé artisanalement à Budapest. Sous le bois noble, des capteurs millimétriques détectent simultanément frappe, pression et position pour reproduire fidèlement la dynamique d’un handpan acoustique. Une électronique audio professionnelle — DAC 24 bits / 384 kHz, latence 5 ms, rapport signal/bruit 112 dB — en fait un instrument numérique sans compromis.',
    specsTitle: 'Spécifications techniques officielles',
    stageEyebrow: 'Scène & Studio',
    stageTitle: 'Le handpan numérique de référence',
    stageIntro: 'Un seul handpan, une infinité de possibilités : le Neotone lève les contraintes de l’acoustique et ouvre un terrain de jeu inédit.',
    stage: [
      { t: 'Fini les galères de sonorisation', d: 'Plus de Larsen ni de difficulté à s’entendre. Un seul câble jack, une balance réglée en quelques secondes — et tu peux boucler ton jeu et brancher tes pédales.' },
      { t: 'Un studio dans l’instrument', d: 'Enregistreur intégré : maintiens le ding pour lancer une captation. Le son est pris à la source, en qualité studio, même en environnement bruyant.' },
      { t: 'Ta bulle, au casque', d: 'Branche un casque et joue sans déranger personne — la nuit, en appartement, en tournée. Une pureté sonore exceptionnelle.' },
    ],
    compEyebrow: 'Acoustique vs Neotone',
    compTitle: 'Le handpan acoustique a ses limites —<br><span class="text-copper">le Neotone les lève</span>',
    compIntro: 'Ce que l’électronique change, concrètement.',
    compLegendAco: 'Handpan acoustique',
    compLegendNeo: 'Neotone électronique',
    calcEyebrow: 'Calculateur de prix',
    calcTitle: 'Combien va vraiment me coûter mon Neotone ?',
    calcIntro: 'Choisis ton mode d’achat, ton modèle, ton bois et ton pays — le calculateur applique la bonne remise et la TVA 2026.',
    offreBadge: "Offert",
    offreTitre: "Un an d’application offert pour tout Neotone acheté en passant par moi",
    offreTexte: "La formule Studio de Handpan Constellation, soit 89 € offerts, en ligne comme au showroom. L’année commence à ta première connexion, une fois ton achat enregistré.",
    offreListe: ["<b>Le mode Logique.</b> Tu changes de tonalité, tes accords restent sous les mêmes doigts.", "<b>Neotone Connexion.</b> Tu prépares tes gammes dans l’app, elles partent sur ton Neotone.", "<b>Les duos.</b> Deux instruments ensemble jouent des accords qu’aucun des deux ne joue seul."],
    offreCta: "Découvrir l’application",
    bandeauBadge: "Nouveau",
    bandeauTexte: "Ton Neotone peut tout jouer. Maintenant, tu le vois. Découvre l’app",
    // 🎁 Bandeau promo (18/12/2026) : GABARITS remplis côté client avec la promo
    // saisie dans la console admin de l'app (voir src/lib/showroomPromo.ts).
    // {label} = raison (« Promo Noël »), {date} = dernier jour inclus,
    // {percent} = taux de la promo, {base} = taux normal (7), {perk} = avantage.
    promoDefaultLabel: "Offre spéciale",
    promoBadge: "{label} · jusqu’au {date}",
    promoTitre: "−{percent} % sur ton Neotone au showroom de Paris",
    promoTexte: "Au lieu de −{base} %, pour tout Neotone acheté au showroom parisien jusqu’au {date} inclus.",
    promoPerk: "En plus : {perk}",
    promoCta: "Venir au showroom",
    promoCtaApp: "Découvrir l’application",
    calcDisclaimer:
      'Les prix publics affichés incluent déjà l’envoi mondial. Taux de TVA standards 2026. Hors UE : aucune TVA UE appliquée, mais des frais de douane locaux peuvent s’ajouter à la livraison, à ta charge.',
    // ── Stock physique (Google Sheet de David, via src/lib/stockSource.js) ──
    // Affiché SEULEMENT si la source renvoie au moins une pièce Neotone. Source
    // vide ou injoignable → aucun de ces textes n'apparaît (voir src/lib/stock.ts).
    stockTitle: 'Ce qui est disponible en ce moment',
    stockAvailTitle: 'Disponible tout de suite',
    stockSoonTitle: 'Bientôt disponible',
    stockArrivalPrefix: 'prévu le',
    // Période d'arrivée écrite dans le Sheet (colonne L, ex. « 9-13 novembre »).
    stockArrivalPeriod: 'arrivée prévue au showroom : {period}',
    stockNote:
      'Ces instruments sont chez moi, à Paris : tu peux venir les essayer avant de te décider. Le stock bouge, et la commande se fait ensuite avec Neotone.',
    stockNoteLink: 'Voir le showroom',
    // ── Cartes « Deux modèles » : stock par modèle (Google Sheet de David) ──
    // Source vide ou injoignable → aucun de ces textes, aucune carte grisée.
    // `{woods}` = liste des bois, `{date}` = date en toutes lettres.
    stockModelBadge: 'En stock',
    stockModelIn: 'En stock : {woods}',
    stockModelInLink: 'à essayer au showroom (−7 %)',
    stockModelOut: 'Pas en stock actuellement',
    stockModelOutLink: 'disponible à l’achat en ligne (−5 %, livraison)',
    stockModelSoon: 'Bientôt en stock : {woods}',
    stockModelSoonDate: 'arrivée prévue le {date}',
    stockModelSoonPeriod: 'arrivée prévue : {period}',
    // ── Pastilles d'état du stock (David, 25/10/2026 : « très clair même sans
    // cliquer ») — calculateur, bloc « Ce qui est disponible », cartes modèles.
    // `{period}` : « 9-13 nov. » (avec jour) ou « novembre » (mois seul).
    stockPillIn: 'En stock à Paris',
    stockPillSoon: 'Arrive bientôt',
    stockPillSoonDate: 'Arrive le {period}',
    stockPillSoonMonth: 'Arrive en {period}',
    stockPillOrder: 'Sur commande',
    // Mode « achat en ligne » : tout se commande, l'état du showroom n'est
    // montré que s'il est utile (le couple choisi est aussi au showroom).
    stockOnlineAlsoIn: 'Celui-ci est aussi au showroom, à Paris : tu peux venir l’essayer et repartir avec (−7 %).',
    stockOnlineSwitch: 'Passer à l’achat au showroom',
    whyEyebrow: "Deux modèles",
    whyTitle: "Pourquoi choisir un 10 notes ou un 19 notes ?",
    whyP: ["Le <strong>Neotone¹ (10 notes)</strong> est très bien pour <strong>découvrir</strong> le handpan, <strong>méditer</strong> et <strong>improviser</strong> dans une gamme.", "Le <strong>Neotone¹ Mutant (19 notes)</strong> est fait pour devenir ton <strong>instrument principal</strong>, ou pour <strong>accompagner la voix</strong> sur des morceaux connus.", "Il permet de jouer tous les <abbr title=\"Au moins trois notes jouées ensemble, par exemple do, mi, sol.\">accords</abbr> (<abbr title=\"La place d’un accord dans une tonalité, numérotée de I à VII.\">degrés</abbr>) des <abbr title=\"La gamme de référence d’un morceau, par exemple do majeur ou la mineur.\">tonalités</abbr> majeures et mineures sur une même gamme : I Équilibre, II Élan, III Aventure, IV Détente, V Tension, VI Nostalgie, VII Mystère."],
    whyLinkIntro: "Pour aller plus loin :",
    whyLinkCapo: "Le capo du handpan : la même forme dans toutes les tonalités",
    whyCap10: "Neotone¹ — 10 notes",
    whyCap19: "Neotone¹ Mutant — 19 notes",
    whySchema: "Schéma simplifié, vu de dessus : chaque pastille est une note.",
    whyAlt10: "Schéma d’un handpan vu de dessus avec 10 notes : le ding au centre et 9 notes autour.",
    whyAlt19: "Schéma d’un handpan vu de dessus avec 19 notes : le ding au centre, 9 grandes notes en couronne et 9 petites notes juste à l’intérieur.",
    procEyebrow: 'Procédure d’achat',
    procTitle: 'De ta première question à la réception',
    procIntro: 'Un parcours simple et transparent, accompagné de bout en bout. Deux façons de repartir avec ton Neotone :',
    procHighlight: 'En venant au showroom à Paris, tu repars avec ton instrument le jour même — sans aucun délai de fabrication.',
    procOnlineTitle: 'En ligne — livraison mondiale',
    procShowroomTitle: 'En présentiel — Paris 20ᵉ',
    // 🎬 Visite du showroom en vidéo (identifiant YouTube dans NeotonePage.astro).
    // ⚠️ Ne rien ajouter ici sur ce que la vidéo montre : personne n'a validé un
    // descriptif plan par plan. On s'en tient au fait établi — une visite de mon
    // showroom parisien, le Neotone au centre.
    procShowroomVideoEyebrow: 'La visite en vidéo',
    procShowroomVideoTitle: 'À quoi ressemble l’endroit où tu viens l’essayer',
    procShowroomVideoText:
      'Avant de faire le déplacement, tu peux déjà voir où tu mets les pieds : je t’emmène faire le tour de mon showroom, à Paris, avec le Neotone au centre.',
    procShowroomVideoAudio:
      'Elle existe aussi en anglais : si tu préfères, choisis la piste anglaise dans les paramètres (⚙) du lecteur, ligne « Piste audio ».',
    inclEyebrow: 'Tout inclus dans le prix',
    inclTitle: 'Ce que tu reçois',
    extrasEyebrow: 'À prévoir en plus',
    extrasTitle: 'Ce qu’il faudra acheter en plus',
    extrasIntro: 'Le Neotone est complet, mais pour l’entendre et l’exploiter à fond, prévois ce petit matériel selon ton usage.',
    extrasSpeakerCta: 'Lire : bien se placer dans le son',
    extrasHeadphonesCta: 'Lire : quel casque choisir',
    bridgeEyebrow: 'Ton Neotone + la méthode visuelle',
    bridgeTitle: 'Apprends par les couleurs et les formes',
    bridgeText: 'Avec Handpan Constellation Studio, tu apprends par les couleurs et les formes — sur ton Neotone comme sur un handpan acoustique.',
    bridgeCta: 'Découvrir la méthode',
    trustEyebrow: 'Gage de confiance',
    trustTitle: 'Je connais personnellement ceux qui fabriquent ton Neotone',
    trustP1: 'Je me suis rendu plusieurs fois dans les ateliers, en Hongrie. Je connais personnellement Csaba et Norbert — les deux amis à l’origine du Neotone — ainsi que toute l’équipe : Gergely, Dániel et les artisans de MAG Instruments, et Yonathan de Yishama.',
    trustP2: 'Je suis beta-testeur officiel de la marque depuis 2021. Depuis le tout premier Neotone¹, j’ai remonté et fait corriger des milliers de bugs et proposé d’innombrables améliorations. En passant par moi, tu n’as pas un simple revendeur : tu as quelqu’un qui vit l’instrument de l’intérieur et le fait évoluer.',
    trustYishamaLink: 'Mon histoire avec Yonathan et mes deux handpans Yishama',
    trustCaption1: 'Session de test et de debug avec l’équipe, à l’atelier.',
    trustCaption2: 'Avec l’équipe Neotone lors d’une de mes visites en Hongrie.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Toutes les réponses avant de te lancer',
    faqOutro: 'As-tu d’autres questions ? Écris-moi à',
  },
  // ============================================================
  // Page /yishama — mes deux handpans acoustiques et l'histoire
  // avec Yonathan. ⚠️ Tout ce qui est écrit ici est SOURCÉ (récit
  // de David, lettre d'intention du 22/11/2022, échanges WhatsApp,
  // ancien site Wix, site yishama.com). Ne rien ajouter qui ne le
  // soit pas : chiffres d'argent, termes contractuels et vie privée
  // sont volontairement absents.
  // ============================================================
  yishama: {
    title: 'Mes handpans Yishama — deux instruments pour une voix | David Lesage',
    description:
      'L’histoire de ma rencontre avec Yonathan et Yishama : deux handpans acoustiques de 18 notes accordés en 432 Hz, conçus sur mesure pour accompagner ma voix — et ce qu’ils ont fini par produire.',
    heroEyebrow: 'Mes instruments acoustiques',
    heroTitle: 'Yishama : deux handpans nés d’une rencontre',
    heroLead:
      'Deux instruments de 18 notes, accordés en <strong class="text-cream">432 Hz</strong>, dessinés avec <strong class="text-cream">Yonathan</strong> pour une seule raison : que je puisse chanter en m’accompagnant. Voici leur histoire — et ce qu’ils m’ont appris.',
    heroCtaVideo: 'Écouter Shape of My Heart',
    heroCtaStory: 'Lire l’histoire',
    heroImgAlt: 'David Lesage tenant l’un de ses deux handpans Yishama, notes du dessous visibles',

    metEyebrow: 'Naxos, Grèce · 2022',
    metTitle: 'Un homme croisé par hasard, le lendemain d’un concert',
    metP1:
      'J’avais donné un concert handpan et voix la veille au soir. Le lendemain, je croise un homme au bar extérieur du festival. Je ne sais pas qui il est. On m’explique que c’est l’un des meilleurs fabricants de handpan au monde.',
    metP2:
      'Je lui raconte mon rêve, celui que je porte depuis des années : « un piano de handpan ». Pouvoir chanter, jouer des reprises, accompagner ma voix — sans tourner en rond dans un seul mode.',
    metP3:
      'Il m’a longuement écouté, calmement. Il n’a pas essayé de me vendre ses instruments. Il m’a même dit qu’avec mon jeu très percussif, il n’était pas sûr que les siens me conviennent.',
    metP4:
      'Ce jour-là, sur cette petite île, j’ai découvert le monde international du handpan : des instruments avec des notes au-dessus et en dessous, des graves profonds, une qualité que je ne soupçonnais même pas.',
    metQuote:
      'Quand j’ai rencontré Yonathan, le CEO de Yishama, et Andréa sa femme, j’ai senti tout de suite la finesse et la profondeur de l’être que j’avais en face de moi.',
    metQuoteSource: 'Ce que j’écrivais à l’époque, sur mon ancien site',
    metPhotoAlt: 'David Lesage avec Yonathan et Andréa de Yishama',
    metPhotoCaption: 'Avec Yonathan et Andréa — le début d’une longue histoire.',

    roomEyebrow: 'Festival HUG, Hongrie',
    roomTitle: 'Il est monté dans ma chambre avec un crayon',
    roomP1:
      'Quelques mois plus tard, au festival HUG en Hongrie, Yonathan est monté dans ma chambre avec Andréa. Il a commencé à me poser des questions. Et à dessiner.',
    roomP2:
      'Je n’y comprenais pas grand-chose : je n’ai aucune compétence d’ingénierie. Je savais seulement ce que je voulais <em>entendre</em>. Lui traduisait ça en creux, en épaisseurs, en octaves. Une seule chose technique m’importait : un maximum de notes bombées en dessous, comme des dings — elles sonnent bien plus facilement que les notes en creux.',
    roomP3:
      'Pour tout le reste, je lui ai remis ma totale confiance. C’est là qu’il a décidé de faire de moi un ambassadeur de sa marque. Mais avant ça, il s’était intéressé à moi — vraiment, sincèrement. Puis il m’a accueilli chez lui à Budapest avant que je reprenne l’avion.',
    roomAside:
      'Il m’avait déjà envoyé, quelques mois plus tôt, le lien de leur <em>Virtual Pantam</em> : « construis l’instrument dont tu rêves dans l’app, puis envoie-moi le lien de ce que tu as dessiné ». On s’est échangé ces liens dans les deux sens pendant des semaines.',

    whyEyebrow: 'La raison d’être',
    whyTitle: 'Pourquoi deux handpans — et pourquoi ceux-là',
    whyIntro: 'Ce ne sont pas deux instruments côte à côte. C’est un seul système en deux morceaux, pensé pour une voix.',
    whyP1:
      'Le handpan est un instrument magnifique et têtu. Une gamme, c’est un choix — donc une renonciation. Neuf ou dix notes, et il manquera toujours <strong>celle</strong> qui rendrait jouable l’accord dont tu rêves.',
    whyP2:
      'Pour un chanteur, c’est pire. Accompagner une voix demande des <strong>basses fondamentales</strong> : sans elles, on joue des renversements, et la voix n’a plus de sol sous les pieds. Je voulais poser mon chant sur la note la plus grave de chaque accord, puis monter l’arpège — D3-F♯3-A3 posé sur un D2, B♭2-D3-F3-B♭3.',
    whyP3:
      'Ma demande tenait en une phrase : deux instruments qui, ensemble, me donnent tous les dièses et tous les bémols. Pour chanter dans n’importe quelle tonalité, avec la fondamentale de chaque accord dans le grave.',
    whyQuote:
      'Mon rêve est de pouvoir chanter et m’accompagner facilement au handpan dans toutes les tonalités, avec l’ambitus le plus grand possible, sans être limité par le manque de notes.',
    whyQuoteSource: 'Lettre d’intention — 22 novembre 2022',
    why432Title: 'Et pourquoi 432 Hz',
    why432Text:
      'Je suis passionné par l’impact de la vibration sur l’eau et sur le corps — la cymatique. C’est pour ça que j’ai demandé à Yonathan un accordage basé sur le la 432 Hz. Il m’a répondu que c’était possible, mais qu’il devait en être certain <em>avant</em> de commencer à accorder : sur un handpan, ce choix-là ne se refait pas.',

    // ═══════════════════════════════════════════════════════════════════
    // 📦 LA RÉCEPTION — MAI 2023 (section ajoutée le 27/08/2026)
    // ═══════════════════════════════════════════════════════════════════
    // Huit photos de David, fournies par lui pour cette page.
    //
    // POURQUOI CETTE SECTION EXISTE, ET POURQUOI ICI (entre « La raison
    // d'être » et « Les deux instruments ») :
    //  · la page affirmait déjà l'arrivée, sans jamais la montrer —
    //    `insTitle` (« reçus en mai 2023 ») et `insIntro` (« Ils sont
    //    arrivés en caisses de bois sécurisées, coques de transport
    //    comprises — presque le jour de mon anniversaire ») étaient les
    //    deux seules traces du moment, et c'étaient des affirmations sans
    //    pièce. Les photos les transforment en document ;
    //  · la section 4 est VERROUILLÉE (le crédit Yishama doit rester collé
    //    au titre et se lire AVANT les cartes de gammes) et c'est déjà la
    //    plus chargée de la page ; y ajouter huit photos en aurait fait un
    //    mur, et aurait cassé l'enchaînement voulu « 6 + 6 → 24 » de la
    //    légende de la capture d'app vers la section « Ensemble » ;
    //  · chronologiquement, l'arrivée se place APRÈS la commande (§ 3) et
    //    AVANT l'anatomie note à note (§ 4). C'est le seul endroit où elle
    //    ne coupe rien.
    // ⚠️ `insIntro` n'a pas été retouché : la nuance « presque le jour de
    //    mon anniversaire » y était déjà, et cette section la précise sans
    //    la contredire (livraison la veille, anniversaire le lendemain).
    //
    // 🎚️ HIÉRARCHIE EN TROIS TEMPS (le format des fichiers l'impose autant
    // que le récit — deux photos sont en 1:2,1, deux sont carrées, deux
    // sont des documents en portrait et deux sont panoramiques) :
    //  ① L'OUVERTURE (1 à 4) — les deux très hautes ensemble sur une même
    //     rangée (rapports identiques = zéro trou), puis les deux carrées ;
    //  ② LES PAPIERS (5 à 7) — ce ne sont pas des photos d'ambiance, ce
    //     sont des DOCUMENTS. Le certificat ne se lit qu'agrandi : il vit
    //     en vignette et se déplie dans la lightbox ;
    //  ③ LE LENDEMAIN (8) — panoramique, pleine largeur, seule de sa
    //     rangée : c'est le point d'arrivée de la séquence.
    //
    // 🖋️ LA SIGNATURE MANUSCRITE DU CERTIFICAT EST LA PREUVE DOCUMENTAIRE
    // DE LA GRAPHIE « Yhonatan Ale-Yahav » (voir la longue note sur
    // `insCredit` plus bas). Ce n'est donc plus une convention interne :
    // c'est ce que le fabricant écrit de sa main. La coexistence avec le
    // « Yonathan » familier du récit reste voulue.
    //
    // 🚫 AUCUN RECADRAGE, AUCUNE RETOUCHE. La photo 1 est floue, sombre et
    // bruitée : c'est un document, pas une image de catalogue. On ne
    // l'excuse pas et on ne la répare pas — la légende l'assume, c'est
    // tout. Et le numéro d'identification 483 du certificat reste visible :
    // David l'a envoyé sciemment pour cette page.
    //
    // ⚠️ RIEN N'EST INVENTÉ SUR CE QU'IL A RESSENTI. Les seuls faits
    // ajoutés (mai 2023, la livraison, l'anniversaire le lendemain) sont
    // de lui. Les photos fournissent le reste.
    recEyebrow: 'Mai 2023',
    recTitle: 'Le jour où ils sont arrivés',
    recIntro:
      'Je n’ai aucune image soignée de ce moment-là. J’ai celles que j’ai prises avec mon téléphone, dans l’ordre où c’est arrivé : le camion, la caisse, la housse, l’instrument — puis la lettre, et le lendemain.',

    recCaption1:
      'Mai 2023, à la nuit tombante. Le camion est encore devant la maison et les deux caisses sont déjà là. La photo est floue et sombre : je la garde telle quelle, c’est la tête que j’avais.',
    recCaption2:
      'Sous le carton et le calage en polystyrène, une caisse en contreplaqué fermée à la vis. Sur le couvercle, une enveloppe scellée à la cire rouge. Par l’interstice, on devine déjà le liseré rouge de la housse.',
    recCaption3:
      'La housse rigide posée sur le parquet : camouflage noir mat, spirale matelassée, liseré rouge sur la tranche, et le badge Yishama au centre.',
    recCaption4:
      'La fermeture ouverte, et le métal. Le ding au centre avec ses anneaux, les notes tout autour. Le dessin que Yonathan avait commencé dans ma chambre était devenu un objet.',

    recPapersLead: 'Dans la caisse, il y avait aussi les papiers.',
    recCaption5:
      'La même enveloppe que sur la photo de la caisse, cette fois ouverte — le cachet de cire à côté du certificat.',
    recCaption6:
      'Le certificat du E 18, signé à la main par Yhonatan Ale-Yahav : la gamme, l’acier, les dix-huit notes, les dimensions, le poids, le numéro d’identification. Yishama l’appelle « E Major 18 » ; sur cette page, E 18 est mon libellé de travail.',
    recCaption7: 'Le dos du certificat : le logo Yishama, sur le même papier texturé.',

    recNextDayLead: 'Et le lendemain, c’était mon anniversaire.',
    recCaption8:
      'Les deux pans installés sur leurs pieds, la tablette au-dessus, le cadre du piano droit ouvert derrière. Vingt-quatre heures après le camion.',

    recZoomHint:
      'Clique sur une photo pour l’ouvrir en grand, puis navigue entre les huit avec ‹ ›. Le certificat ne se lit qu’agrandi.',

    // 🔤 `alt` — accessibilité ET référencement. On décrit ce qu'on voit
    // réellement, y compris le mot YISHAMA sur le carton et sur le badge de
    // la housse, et le texte du certificat tel qu'il est imprimé (en
    // anglais : un `alt` décrit, il ne traduit pas).
    recAlt1:
      'Photo floue prise au crépuscule : David Lesage en très gros plan, bouche grande ouverte et yeux écarquillés. Derrière lui, deux grands cartons de livraison empilés ; celui du bas porte le logo et le mot YISHAMA en grandes lettres, avec ses étiquettes de transport. Au fond, derrière la porte vitrée, le camion de livraison blanc est encore garé devant la maison.',
    recAlt2:
      'Vue plongeante sur le carton ouvert : le calage en polystyrène blanc et, à l’intérieur, une caisse en contreplaqué clair fermée par des vis apparentes aux coins. Sur le couvercle, glissée dans une pochette plastique de protection, une enveloppe kraft fermée par un cachet de cire rouge. Par l’interstice sous le couvercle, on aperçoit la housse noire et son liseré rouge.',
    recAlt3:
      'La housse rigide du handpan vue de dessus, posée sur un parquet clair : tissu camouflage noir mat, large spirale matelassée en relief, badge rectangulaire portant le mot YISHAMA au centre, liseré rouge sur la tranche et fermeture éclair sur le pourtour.',
    recAlt4:
      'La housse ouverte : à l’intérieur, le handpan dont le métal renvoie une lumière chaude, dorée et bronze. Au centre, le ding et ses anneaux concentriques ; tout autour, les zones de notes, en creux et en dômes.',
    recAlt5:
      'Sur un plan de travail en bois : l’enveloppe kraft, maintenant ouverte, avec son cachet de cire rouge frappé d’un monogramme, posée à côté du certificat d’authenticité imprimé sur papier texturé.',
    recAlt6:
      'Le certificat d’authenticité Yishama en pleine page. On y lit : Certificate of Authenticity, Owner David Lesage, Year 2023, Scale E Major 18, Steel Type Stainless Steel, Notes (A B C♯ D♯) E / (F♯) G♯ B C♯ D♯ E F♯ G♯ A B C♯ D♯ E, Dimensions 53 × 53 × 28 cm, Weight 4,4 kg, la mention « designed and produced at YISHAMA Workshop, Isfiya / Israël », la signature manuscrite de Yhonatan Ale-Yahav et le numéro d’identification 483.',
    recAlt7:
      'Le dos du certificat : le logo Yishama — une volute dorée — au-dessus du mot YISHAMA en capitales, sur papier texturé, avec l’adresse WWW.YISHAMA.COM en bas de page.',
    recAlt8:
      'David Lesage souriant, tête penchée, en pleine lumière du jour. Devant lui, ses deux handpans Yishama en métal gris anthracite posés sur leurs pieds ; derrière, une tablette fixée sur un bras articulé, le cadre d’un piano droit ouvert laissant voir cordes et mécanique, un tableau représentant une Fleur de Vie orangée, des pads électroniques et un pédalier.',

    insEyebrow: 'Les deux instruments',
    insTitle: 'Dix-huit notes chacun, reçus en mai 2023',
    insIntro:
      'Ils sont arrivés en caisses de bois sécurisées, coques de transport comprises — presque le jour de mon anniversaire.',
    insDing: 'Ding',
    insTop: 'Dessus',
    insBottom: 'Dessous',
    insNotes: 'notes',
    insTuning: 'Accordés en 432 Hz',
    // 🖋️ CRÉDIT DE PATERNITÉ (27/08/2026, demande de David) — le crédit doit se
    // lire PARTOUT où les gammes apparaissent, en toutes lettres, jamais en
    // petit. ⚠️ Ne PAS le coller sur les créations Now Groove
    // (`shop.creationsBadge`, kit de calebasse) : elles sont finies à la main
    // par Kamou (Djoliba Percussion) — autre facteur.
    //
    // ⚠️ CORRIGÉ LE 27/08/2026 (même jour, après relecture de David) — LA
    // VÉRITÉ EST EN DEUX TEMPS, NE JAMAIS LA RABATTRE SUR UN SEUL NOM :
    //  · la première version disait « conçue par David en collaboration avec
    //    Yishama » → trop David ;
    //  · la deuxième (commit b3de5b1) disait « c'est LUI qui les a pensées et
    //    conçues pour moi » → trop Yonathan, ça effaçait la part de David.
    // Ses mots : « moi j'ai posé le CAHIER DES CHARGES […] donc si, j'ai bien
    // conçu en partie mais PAS RÉALISÉ ; je ne savais pas comment cela allait
    // être possible, c'est l'intelligence de Yonathan qui a permis cela. »
    // Donc : David pose la commande et la contrainte, Yhonatan trouve la
    // solution. Le cahier des charges lui-même (tous les accords, toutes les
    // tonalités, la fondamentale en note basse, un ding) fait PARTIE du crédit :
    // ne pas le raccourcir jusqu'à le perdre.
    //
    // 🧭 ET LE CRÉDIT SE LIT EN TROIS TEMPS, DANS CET ORDRE (complément de
    // David, 27/08/2026) — le premier temps est celui qui donne son sens aux
    // deux autres, ne jamais le couper :
    //  ① POURQUOI  — « mon cahier des charges est celui d'un chanteur qui
    //    souhaite s'accompagner au handpan comme un guitariste ou un pianiste
    //    le ferait. TOUT EST PARTI DE LÀ. »
    //  ② CE QUE ÇA IMPOSE — tous les accords, toutes les tonalités, la
    //    fondamentale de chaque accord en note basse, et un ding.
    //  ③ QUI L'A RENDU POSSIBLE — Yhonatan.
    //
    // 🔁 ÉCHO VOULU AVEC LA FIN DE PAGE, SANS DOUBLON — `yishama.endText` ferme
    // la page sur le même rêve trois ans plus tard (« hisser le handpan au rang
    // de la guitare ou du piano pour accompagner une voix »). Le crédit l'ouvre
    // du côté du GESTE DU MUSICIEN (« comme un guitariste ou un pianiste le
    // ferait »), `endText` le referme du côté du RANG DE L'INSTRUMENT. C'est ce
    // décalage qui fait la boucle. ⚠️ Ne pas réécrire `endText`, ne pas le
    // déplacer, et ne pas aligner les deux formulations : identiques, elles se
    // marcheraient dessus et l'effet tomberait.
    //
    // Découpé en deux clés pour ne pas faire un pavé sur mobile :
    //  · `insCredit`      = la ligne de crédit — c'est la partie la plus
    //    visible, et c'est là que le NOM de Yhonatan doit rester ;
    //  · `insCreditBrief` = les trois temps, dans les mots de David.
    // Les deux restent VISIBLES (pas de « lire la suite »).
    //
    // ⚠️ ORTHOGRAPHE — LES DEUX GRAPHIES SONT VOULUES, NE PAS UNIFORMISER :
    //  · « Yonathan » = la forme familière, celle que David emploie dans tout
    //    son récit (et dans toute cette page). On la garde telle quelle.
    //  · « Yhonatan Ale-Yahav » = le nom officiel complet du fondateur/CEO de
    //    Yishama. C'est cette forme-là, et elle seule, qui porte le crédit.
    insCredit:
      'Made by Yishama — conçues par <strong>Yhonatan Ale-Yahav</strong>. Ces deux gammes ne sont dans aucun catalogue : elles ont été faites sur mesure.',
    insCreditBrief:
      'Le cahier des charges est de moi, et c’est celui d’un chanteur : pouvoir m’accompagner au handpan comme un guitariste ou un pianiste le ferait. Donc pouvoir jouer tous les accords, dans toutes les tonalités, avec la fondamentale de chaque accord en note basse — et un ding. Je ne savais pas comment ça pouvait être possible. C’est l’intelligence de Yonathan qui l’a permis.',
    insFootnote:
      'Ce sont des pièces uniques : leurs noms sont mes libellés de travail, pas des modèles du catalogue Yishama. Chaque instrument, seul, donne les sept degrés de sa gamme avec la fondamentale disponible dans le grave.',

    // 📸 LA CAPTURE DE L'APPLICATION (ajoutée le 27/08/2026) — les deux gammes
    // ci-dessus, vues dans Handpan Constellation Studio, onglet Logique, mode
    // deux pans côte à côte. C'est la seule page du site où ces deux gammes sont
    // nommées et
    // détaillées note à note : l'image y montre exactement les mêmes notes,
    // dessinées sur les deux coques.
    //  · `insAppAlt`     = accessibilité ET référencement — « E 18 » et
    //    « D Kurd 18 » n'apparaissent presque nulle part ailleurs sur le site.
    //  · `insAppCaption` = la légende visible, à la première personne.
    //
    // 🚨 DETTE ASSUMÉE — CAPTURE À REMPLACER (notée le 27/08/2026)
    // Sur cette capture, le nom des deux gammes est écrit CINQ fois, toujours
    // « David Lesage Signature » : la mention « Made by Yishama » n'était pas
    // encore affichée dans l'application au moment de la capture (la session
    // Handpan Studio est en train de l'ajouter côté app).
    // 👉 Dès que l'app affiche le crédit Yishama : refaire la capture et
    //    remplacer `public/images/app-hybride-deux-gammes.webp`.
    // 👉 D'ici là, ni la légende ni l'`alt` ne doivent laisser entendre que le
    //    crédit est visible à l'écran — il ne l'est pas encore.
    insAppAlt:
      'Capture de Handpan Constellation Studio, onglet Logique : mes deux handpans Yishama dessinés côte à côte, toutes leurs notes affichées en pastilles de couleur — à gauche le E 18 (ding E3), à droite le D Kurd 18 (ding D3), notes du dessous comprises. Le bandeau du haut annonce 6 accords avec le E 18, 6 avec le D Kurd 18 et 24 avec les deux réunis. En dessous, les sept degrés de l’union : I Équilibre E, II Élan F♯m, III Aventure G♯m, IV Détente A, V Tension B, VI Nostalgie C♯m, VII Mystère D♯°.',
    insAppCaption:
      'Mes deux gammes réunies dans mon application : six accords avec l’une, six avec l’autre — et vingt-quatre quand elles jouent ensemble. C’est ce chiffre-là qui dit que Yonathan ne m’a pas fabriqué deux instruments, mais un système.',
    // ⚠️ Ligne d'aide SÉPARÉE de la légende, et non fondue dedans : la légende
    // est la voix de David, pas un mode d'emploi. Elle est nécessaire — c'est
    // une capture d'interface de 2000 px : même en pleine largeur d'écran, les
    // noms de notes sur les deux coques ne se lisent pas sans agrandir, et sur
    // un téléphone l'image ne fait que ~340 px de large.
    insAppZoomHint: 'Écran dense : ouvre la capture, puis clique dessus à nouveau pour la taille réelle — c’est là que les noms de notes se lisent.',
    // Libellés de la lightbox : la capture s'ouvre en plein écran.
    // ⚠️ `prev` / `next` ajoutés le 27/08/2026 : la page a désormais un groupe
    // de HUIT photos (`yishama-reception`), donc des flèches ‹ › réellement
    // visibles. Sans ces deux clés, leur `aria-label` retombait sur le défaut
    // français du composant — y compris sur la page anglaise.
    lightbox: { close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante', zoom: 'Agrandir la photo' },

    pairEyebrow: 'Ensemble',
    pairTitle: 'Un handpan chromatique, en deux pièces',
    pairIntro:
      'Séparément, chacun couvre sa gamme. Réunis, leurs 36 notes couvrent les douze demi-tons — sans exception.',
    pairP1:
      'Les 24 accords majeurs et mineurs deviennent jouables, et <strong>chacun dispose de sa fondamentale dans le grave</strong>. C’est-à-dire exactement ce que j’avais demandé : ne plus jamais être obligé de jouer un renversement faute de basse.',
    pairP2:
      'Yonathan a construit, sans qu’on le nomme jamais comme ça, un handpan chromatique en deux pièces. Il les a d’ailleurs pensés comme un système : il a retiré une note du premier parce que je l’avais déjà sur le second — pour libérer la place d’une autre.',
    pairHonest:
      'Une nuance honnête : ceci décrit la <em>disponibilité des notes</em>, pas encore la fluidité du geste. Passer d’un pan à l’autre en cours d’accord reste une gymnastique. C’est précisément ce problème-là qui a fini par produire mon application.',
    bandeauBadge: 'Nouveau',
    bandeauTexte: 'Ton Yishama joue plus que tu ne crois. Maintenant, tu le vois. Découvre l’app gratuite',
    pairAppCta: 'Voir ce que l’app montre sur ton handpan',
    pairFactLabels: { notes: 'notes au total', keys: 'tonalités', chords: 'accords majeurs & mineurs', tuning: 'diapason' },
    pairPhotoAlt: 'David Lesage jouant ses deux handpans Yishama côte à côte',
    pairPhotoCaption: 'Les deux instruments côte à côte — image de la reprise de Shape of My Heart.',

    metalEyebrow: 'Le métal',
    metalTitle: 'Trois aciers, trois voix',
    metalIntro:
      'Chez Yishama, le métal n’est pas un détail de finition : c’est le premier choix, celui qui décide du timbre, du sustain et de l’entretien. Trois familles sont proposées — clique pour le détail.',
    metalCardCta: 'Voir le détail',
    metalPhotoCredit: '© Yishama',
    metalPhotoAlts: {
      nitrure:
        'Handpan Yishama A Minor 17 vu de dessus sur fond noir : surface bleu-gris mouchetée de reflets bronze, le ding au centre et une quinzaine de zones de notes tout autour.',
      inox: 'Handpan Yishama G2 Hijaz 18 vu de dessus sur fond noir : surface satinée brun bronze, le ding au centre et une douzaine de zones de notes visibles.',
      ember:
        'Handpan Yishama F2 Astronaut vu de dessus sur fond noir : surface dorée brillante, le ding au centre et une douzaine de zones de notes visibles.',
    },
    metalOption:
      'Sur le site de Yishama, l’acier se choisit à la commande, comme une option de l’instrument. Sur les modèles ci-dessus, le sélecteur propose l’inox ou l’Ember Steel ; le nitruré n’y figure pas.',
    metalModalEyebrow: 'Acier de fabrication',
    metalModalClose: 'Fermer',
    metalLabelSound: 'Le son',
    metalLabelCare: 'L’entretien',
    metalLabelBest: 'Idéal pour',
    metalSource:
      'Source : article « Nitrided handpan vs stainless handpan » publié par Yishama, et leur catalogue en ligne (consulté le 9 septembre 2026). Le prix d’un Yishama varie selon la gamme, le nombre de notes, les notes du dessous et le type de matériau.',
    metalNote:
      'Depuis 2021, chaque Yishama porte une gravure laser à l’intérieur : numéro de série, nom de la gamme, et type de matériau avec son épaisseur.',

    makerEyebrow: 'Le fabricant',
    makerTitle: 'Qui est Yishama',
    makerIntro:
      'Une maison israélienne, présente aussi en Hongrie, qui fait partie des meilleurs fabricants de handpan au monde.',
    makerP1:
      '« Yishama » vient de l’hébreu (יִשָּׁמַע) et signifie <em>être entendu</em>. Leur intention, telle qu’ils la formulent : créer une sculpture sonore qui offre à chacun une expérience unique d’exploration de soi, par le son, le rythme et l’harmonie. Leur devise tient en une ligne : « At Yishama, we strive for quality and passion. »',
    makerP2:
      'Yonathan et son équipe fabriquent des instruments avec des basses très profondes et des aigus étincelants. Quand j’ai entendu Kabeção, Nadishana, David Kuckhermann, Alexandre Lora ou Flavio Salvaje jouer sur ces instruments, j’ai compris que c’était avec ceux-là que je voulais œuvrer.',
    makerFactsTitle: 'Ce qu’ils disent eux-mêmes',
    makerFacts: [
      { t: 'Chaque instrument est signé', d: 'Depuis 2021, une gravure laser à l’intérieur donne le numéro de série, le nom de la gamme et le matériau avec son épaisseur.' },
      { t: 'Le format', d: 'Environ 55 cm de diamètre au bord extérieur, 28 cm de hauteur du fond au sommet du ding, et 4,4 kg sur la plupart des modèles.' },
      { t: 'Le premier réaccordage est offert', d: 'Avec une technique de jeu correcte, un Yishama reste juste pendant des années. Le premier réaccordage est gratuit — seuls les frais de port restent à ta charge.' },
      { t: 'Chaque pièce est unique', d: 'Pas de délai annoncé à l’avance : la fabrication est artisanale et sur mesure. Ils gardent parfois quelques instruments disponibles immédiatement.' },
    ],
    makerCta: 'Découvrir les handpans Yishama',
    makerDisclosure:
      'Transparence : je suis ambassadeur et affilié Yishama. Si tu passes par mon lien, je touche une commission — ça ne change rien à ton prix. Je ne représente que des fabricants dont j’aime vraiment le travail.',

    videosEyebrow: 'En musique',
    videosTitle: 'Ce que j’ai enregistré avec eux',
    videosIntro:
      'Une reprise de Sting, une prière, une chanson populaire hongroise, du rap français. Tout est joué sur les deux Yishama, en 432 Hz.',
    videosFeaturedLabel: 'La vidéo qui a touché Yonathan',
    videosFeaturedTitle: 'Shape of My Heart — Sting',
    videosFeaturedText:
      'Quand je la lui ai envoyée, il m’a répondu : « wow wow wow very very beautiful! […] your voice is incredible, touch my heart very much! I would love to share this with our Yishama audience. »',
    videosPlaylistCta: 'Voir toute la playlist Yishama',
    videosWatch: 'Regarder',

    // ⚠️ Passage sensible (11/08/2026). L'ancienne formulation — « on m'a donné
    // les instruments, pas la méthode » — pouvait se lire comme un reproche aux
    // fabricants alors qu'elle décrit un vécu. Réécrite pour attribuer la cause
    // à la NATURE de l'instrument (jeune, en évolution, modal, aussi varié qu'il
    // y a de gammes), pas à l'oubli de quiconque. Le vécu n'est pas retiré ; il
    // devient le déclencheur logique de l'app. Argumentaire fourni par David
    // lui-même — ne rien extrapoler au-delà.
    bridgeEyebrow: 'Ce que ces deux pans ont produit',
    bridgeTitle: 'La méthode, personne ne pouvait me la donner — elle n’existait pas',
    bridgeP1:
      'J’étais heureux et complètement perdu. Deux instruments magnifiques, très complexes, arrivés sans mode d’emploi. C’est comme si on m’avait confié deux vaisseaux spatiaux — sauf que le manuel de pilotage n’était écrit nulle part, pour personne.',
    bridgeP1b:
      'Le handpan est un instrument du <strong>XXIᵉ siècle</strong>, encore en pleine évolution : il n’a derrière lui ni les siècles de pédagogie du piano, ni ceux de la guitare. Et il ne peut même pas avoir <em>une</em> méthode — il y a autant de handpans que de gammes, de dispositions de notes et de nombres de notes. Ce qui est vrai sur un instrument ne l’est déjà plus sur celui d’à côté. Ce n’est l’oubli de personne : c’est la jeunesse d’un instrument vivant.',
    bridgeP1c:
      'S’y ajoute ce qui fait sa magie : le handpan est le plus souvent un instrument <strong>modal</strong>. C’est une force, et une porte d’entrée merveilleuse — surtout quand on n’a jamais fait de musique, on obtient un résultat beau presque tout de suite, sans théorie. Mais on tourne aussi en rond très vite. Et dès qu’on est musicien professionnel, qu’on attend du chromatique, ou qu’on veut chanter de vraies chansons par-dessus — mon cas — ça devient très complexe, très vite. Moi, je venais de la batterie, un instrument purement rythmique : je n’avais aucune base d’harmonie sur laquelle m’appuyer.',
    bridgeP2:
      'En août 2023, j’ai commencé un document pour voir, enfin, comment composer mes accords sur mes deux pans. Des cartes colorées, une note par couleur. <strong>Ce document est devenu Handpan Constellation Studio.</strong>',
    // 📄 LA PAGE 4 DU DOCUMENT D'AOÛT 2023 (ajoutée le 27/08/2026)
    // Source : `archives/2023-08-methode-manuscrite/pages/slide-04.png`, page 4
    // des 21 diapositives de « David Lesage Scale Methode », créé le 04/08/2023
    // et resté INACHEVÉ (la diapo 12 est noire et vide).
    //
    // 🚨 NE PAS CORRIGER L'ORTHOGRAPHE DU TITRE CITÉ DANS `bridgeDocAlt`.
    // Le bandeau de la page dit, de la main de David en 2023 : « Complete
    // handpan Maping of placment of notes on the handpans by type of note ».
    // « Maping », « placment » et « handpan » au singulier sont les fautes
    // D'ORIGINE : c'est un document d'archive, son orthographe fait partie de
    // la pièce. La mention « (orthographe d'origine) » est là pour qu'on ne
    // les prenne pas pour une coquille du site — elle ne les autorise pas à
    // être « nettoyées ».
    //
    // 🎨 LA CORRESPONDANCE AVEC LES CHROMAKEYS — CE QUI EST VÉRIFIÉ, ET CE QUI
    // NE L'EST PAS. Vérifié le 27/08/2026, image ouverte, table de l'app lue :
    //   · LA RÈGLE est identique. En 2023 comme aujourd'hui, la couleur suit le
    //     NOM de la note, pas l'octave et pas la gamme (E3, E4 et E5 sont
    //     jaunes sur les deux coques ; C3, C4, C5 rouges). C'est exactement ce
    //     que fait `CHROMAKEYS` dans l'app (`melody/melody-model.ts`), indexée
    //     sur la classe de note : « couleur = note absolue ».
    //   · MÊME RÈGLE POUR LES ALTÉRATIONS : le dièse prend une version plus
    //     claire de la couleur de sa voisine (C# rouge délavé, D# orange pâle,
    //     F# vert pâle) — l'app fait pareil (C
    //     #DC2626 / C# #EF4444, D #EA580C / D# #F97316, F #16A34A / F# #22C55E).
    //   · 5 TEINTES SUR 7 SONT LES MÊMES : do rouge, ré orange, mi jaune, fa
    //     vert, si magenta.
    //   · ⚠️ 2 ONT BOUGÉ DEPUIS : sol était CYAN en 2023, il est BLEU dans
    //     l'app (#2563EB) ; la était BLEU en 2023, il est VIOLET (#7C3AED).
    // 👉 D'où la formulation de `bridgeDocCaption` : elle affirme la RÈGLE
    // (« une couleur par note, quelle que soit l'octave »), qui est exacte au
    // mot près, et n'affirme PAS que chaque teinte de 2023 est celle
    // d'aujourd'hui — parce que deux ne le sont pas. Ne pas « améliorer » cette
    // phrase en « les mêmes couleurs qu'aujourd'hui » : ce serait faux.
    //
    // 🗣️ La dernière phrase de la légende est la FORMULATION DE DAVID sur la
    // raison de l'abandon (« trop complexe pour moi à appréhender », « mon
    // niveau de théorie musicale était trop faible pour pouvoir tout bien
    // comprendre et modéliser »). Ne pas la reformuler en quelque chose de plus
    // flatteur ou de plus héroïque : cette honnêteté-là est sa marque.
    bridgeDocAlt:
      'Page d’un document fait à la main en août 2023, intitulée « Complete handpan Maping of placment of notes on the handpans by type of note » / « Cartographie complète du placement des notes sur les handpan par type de notes » (orthographe d’origine). À gauche, la coque du E 18 sur fond ocre, son ding E3 au centre et toutes ses notes autour en pastilles colorées ; à droite, la coque du D Kurd 18 sur fond crème, son ding D3 au centre, ses notes disposées de la même façon, celles du dessous comprises. En bas, une grille chromatique de quatre octaves, de C2 à B5 : les cases des notes réellement possédées sont coloriées, les autres restent pâles. Chaque nom de note a sa couleur, la même à toutes les octaves : do en rouge, ré en orange, mi en jaune, fa en vert, sol en cyan, la en bleu, si en magenta. À droite, un petit tableau « Reminder / Rappel » donne l’équivalence C = Do, D = Ré, E = Mi…',
    bridgeDocCaption:
      'Août 2023, la page 4 sur les 21 de ce document : mes deux pans dessinés à la main avec toutes leurs notes, et en dessous les quatre octaves où je coloriais celles que je possédais vraiment. Une couleur par note, quelle que soit l’octave — c’est déjà la règle des ChromaKeys de l’application, trois ans avant elle. Je ne l’ai jamais fini : je me suis arrêté en chemin car c’était trop complexe pour moi à appréhender, mon niveau de théorie musicale était trop faible pour pouvoir tout bien comprendre et modéliser.',
    // ⚠️ Ligne d'aide séparée de la légende, comme pour la capture de l'app en
    // section 4 : la légende est la voix de David, on n'y colle pas un mode
    // d'emploi. Elle est indispensable ici — c'est l'image la plus DENSE du
    // site (48 cases de grille + une trentaine de pastilles) et elle ne fait
    // que ~343 px de large sur un téléphone.
    bridgeDocZoomHint:
      'Image dense : ouvre-la, puis clique dessus à nouveau pour la taille réelle — c’est là que les noms de notes et la grille se lisent.',

    bridgeP3:
      'Le plus troublant, c’est que la question de départ venait de lui. Dès août 2022, Yonathan m’écrivait à propos de l’instrument « chromatique, chanteur-compositeur » : « essaie de jouer des morceaux dans l’app sur cette gamme, pour qu’on comprenne quelles notes te manquent — et qu’on trouve un moyen de les ajouter. » Trois ans plus tard, l’application répond à cette question, pour tout le monde.',
    bridgeAppTitle: 'Ce que l’app fait aujourd’hui pour un handpan acoustique',
    bridgeAppIntro: 'Tout ce qui suit est gratuit, et ne demande aucun instrument électronique.',
    bridgeApp: [
      { t: 'Ta gamme, en couleurs', d: 'Tu choisis ton instrument : l’app dessine ta coque avec tes notes réelles, chacune habillée de sa couleur. L’écran devient le miroir de ton pan.' },
      { t: 'Le diapason 440 / 432 Hz', d: 'Un réglage accorde l’app sur ton handpan — pour que ce que tu entends à l’écran sonne juste avec ce que tu as dans les mains.' },
      { t: '🎯 Compléter ta gamme', d: 'L’app compare tes notes réelles avec ce que demandent les accords, et te dit exactement lesquelles te manquent — puis quel second handpan les apporterait, et combien de morceaux ça débloquerait.' },
      { t: 'Tes 2 handpans côte à côte', d: 'Dès qu’un second pan est là, les deux coques s’affichent côte à côte et chaque accord se trace sur le pan qui le porte, avec l’ordre de jeu et les mains. Exactement mon problème de gymnastique — résolu à l’écran.' },
    ],
    // 🖋️ Le badge de l'app porte MON nom — la phrase doit dire qui les a
    // conçues. Voir la note « CRÉDIT DE PATERNITÉ » plus haut (clé insCredit).
    // Version courte du même partage en deux temps : le cahier des charges est
    // de David, la réalisation est de Yhonatan. Elle peut rester courte, mais
    // elle ne doit pas contredire la version longue.
    bridgeSignature:
      'Mes deux gammes sur mesure sont dans l’application, badgées « ✨ Signature David Lesage ». Le badge porte mon nom : le cahier des charges est de moi, mais les gammes sont <strong>Made by Yishama — conçues par Yhonatan Ale-Yahav</strong>. Tu peux les charger, les écouter et voir ce qu’elles permettent, même sans les avoir sous les mains.',
    bridgeHonest:
      'À dire honnêtement : l’app ne t’écoute pas. Elle ne devine pas ta gamme au micro — tu la choisis, ou tu construis ta coque note par note. À partir de là, elle raisonne sur tes notes réelles.',
    bridgeCta: 'Découvrir Handpan Constellation Studio',
    bridgeCtaBlog: 'Lire : utiliser l’app sur ton handpan acoustique',

    endEyebrow: 'Et maintenant',
    endTitle: 'Faire du handpan un vrai instrument d’accompagnement',
    endText:
      'Mon rêve n’a pas changé : hisser le handpan au rang de la guitare ou du piano pour accompagner une voix. Ces deux instruments m’ont montré que c’était possible — et m’ont obligé à inventer la méthode qui manquait. C’est le chemin que je continue, sans opposer l’acoustique et l’électronique.',
    endCtaShowroom: 'Venir les entendre au showroom',
    endCtaYishama: 'Découvrir Yishama',
  },
  shop: {
    title: 'Boutique handpan — Neotone, micros & accessoires',
    description:
      'Une sélection d’instruments et d’accessoires d’exception, testés et choisis par David Lesage : handpans numériques Neotone et micros Hisong.',
    eyebrow: 'Boutique',
    title2: 'Ambassadeur d’instruments et de micros d’exception',
    intro: 'La qualité et le raffinement comptent énormément pour moi.',
    ambassadorText: 'Je collabore avec des fabricants d’instruments et de micros d’exception, dont je suis fier de mettre en valeur et de représenter la qualité. À travers moi, tu peux bénéficier de coupons de réduction, ainsi que de démonstrations et d’essais lors de mes rencontres à Paris 20e.',
    keyNotice: 'Paiement en ligne désactivé : renseigne PUBLIC_SNIPCART_KEY dans .env pour activer le panier.',
    from: 'dès ',
    soon: 'Bientôt',
    soonLong: 'Bientôt disponible',
    addCart: 'Ajouter au panier',
    orderEmail: 'Commander par email',
    creationsBadge: 'Signature David Lesage',
    calcOrder: 'Calculer mon prix & commander',
    linkTags: { helloasso: 'Sur HelloAsso', streaming: 'En streaming', hisong: '−5 % Hisong', yishama: 'Ambassadeur Yishama', nowgroove: 'Now Groove', ondemand: 'Sur demande', maisongoni: 'La Maison du Ngoni', tambour: 'Code David-Tambour', spotify: 'Sur Spotify', limited: 'Édition limitée', app: 'Application', muling: '−5 % via moi', onesec: 'J’utilise vraiment', oko: '−10 % avec mon code', structured: 'J’utilise vraiment', atlas: 'Partenaire Atlas', hardcase: '−8 % avec mon code', atlasCode: '−10 % avec mon code', coeurdeson: '−10 % avec mon code', forbrain: '−10 % avec mon code' },
    linkCtas: { buy: 'Voir l’offre →', listen: 'Écouter →', discover: 'Découvrir →', order: 'Commander →', interested: 'Ce micro m’intéresse →' },
    copyCode: 'Copier le code',
    codeCopied: 'Copié !',
    photoBy: 'Photo :',
    priceNotes: {
      hisong:
        '<strong>Les prix, simplement</strong> (livraison en France, TTC : aucune TVA ne s’ajoute au paiement) :<br>— micro <strong>AirStudio S1</strong> (Standard Pack) : <strong>270,95 €</strong><br>— avec le <strong>RX Plus</strong> (Universal Pack, +90 €) : <strong>360,95 €</strong><br><br><strong>Avec mon code DAVID-LESAGE-SAVE-5 (−5 %)</strong>, le S1 + RX Plus revient à <strong>342,91 €</strong>, <strong>livraison offerte</strong>.<br><br><strong>Mon code :</strong> en passant par mon lien, il devrait s’appliquer tout seul. Si tu ne le vois pas au moment du paiement, saisis-le à la main — le bouton juste en dessous le copie.',
    },
    watchDemo: 'Voir ma démo vidéo',
    adviceTitle: 'Besoin d’un conseil avant d’acheter ?',
    adviceText: 'Je réponds personnellement. Dis-moi ton projet, je t’aide à choisir le bon instrument.',
    adviceCta: 'Me faire conseiller',
    categories: {
      handpans: { label: 'Handpan', blurb: 'Deux univers qui se complètent.' },
      app: { label: 'Application', blurb: 'Handpan Constellation Studio — l’app pédagogique qui rend la musique visible.' },
      creations: { label: 'Mes créations · Now Groove', blurb: 'Créées par moi : ma méthode de rythme Now Groove, la calebasse signature et sa housse faite main.' },
      instruments: { label: 'Instruments d’exception', blurb: 'Je collabore avec des fabricants d’exception dont je représente fièrement la qualité. À travers moi, profite de coupons de réduction et de démonstrations lors de mes rencontres.' },
      micros: { label: 'Micros', blurb: 'Captation pour handpan acoustique, voix et gong.' },
      // Accessoires (20/08/2026) — nouvelle catégorie créée pour les pieds Atlas.
      // Elle n'existait pas : les pieds n'avaient leur place ni dans « Micros »
      // ni dans « Mes outils du quotidien » (qui parle d'apps, pas de musique).
      accessoires: { label: 'Accessoires', blurb: 'Ce qui tient l’instrument et ce qui le transporte. Testé au showroom avant d’être mis ici.' },
      musique: { label: 'Musique', blurb: 'Mes albums et mes reprises, à écouter en streaming sur toutes les plateformes.' },
      formations: { label: 'Cours & stages', blurb: 'Apprends avec moi en cours particuliers et en stages, en présentiel ou à distance.' },
      outils: { label: 'Mes outils du quotidien', blurb: 'Au-delà de la musique : les outils que j’utilise vraiment pour rester concentré, présent et créatif.' },
    },
    // Sous-catégories (un seul niveau) — voir data/shop.ts → categorySubs.
    subcategories: {
      acoustique: { label: 'Acoustique', blurb: 'Le métal, la main, le souffle de la pièce.', more: 'Tout savoir sur les handpans Yishama →' },
      electronique: { label: 'Électronique', blurb: 'Toutes les gammes, le casque, la scène.', more: 'Tout savoir sur le Neotone →' },
    },
    subNavLabel: 'Deux univers :',
    // Asymétrie réelle assumée : je ne vends pas les deux de la même façon.
    handpanNote: 'La seule différence réelle : le <strong>Neotone</strong> (fabriqué par Soundventure) se commande via mon calculateur, avec code de remise nominatif et garantie 6 ans. Pour <strong>Yishama</strong>, je suis ambassadeur et affilié — la commande se fait sur leur site, mon lien te suit. Deux façons d’acheter, une seule exigence de qualité.',
    handpanBridge: 'Le trait d’union entre les deux : Handpan Constellation Studio →',
    products: {
      'handpan-studio': { name: 'Handpan Constellation Studio · l’application', description: 'Mon application pédagogique, sur handpan acoustique comme sur Neotone : couleurs, géométrie et émotions rendent la musique visible. Gratuit pour toujours, Essentiel à 3,49 € TTC/mois et Studio à 9,99 € TTC/mois, avec 1 mois d’essai gratuit.' },
      'neotone-one': { name: 'Neotone¹', description: 'Handpan numérique 10 notes, toutes les gammes, qualité studio. Achat accompagné : code de remise nominatif + garantie 6 ans.' },
      'neotone-mutant': { name: 'Neotone¹ Mutant', description: 'Handpan numérique 19 notes avec écran LCD, l’expression maximale. Achat accompagné : code de remise + garantie 6 ans.' },
      'yishama': { name: 'Handpan Yishama d’exception', description: 'L’un des meilleurs fabricants de handpan au monde (Israël / Hongrie). Facture artisanale, instruments jusqu’à 19 notes aux basses profondes et aigus brillants. Je le représente avec fierté en tant qu’ambassadeur.' },
      'gonilele': { name: 'Harpe Gonilélé · La Maison du Ngoni', description: 'Harpe-luth de voyage créée par Joris Feuillâtre. Je suis ambassadeur de La Maison du Ngoni. 10 cordes (440 €) ou 12 cordes avec micro intégré (520 €). Photos, vidéos, déballage et commande sur la fiche dédiée.' },
      'calebasse': { name: 'Kit de Calebasse David Lesage Signature', description: 'Kit complet : calebasse de 45 à 50 cm (rare en Europe), finie à la main par Kamou (Djoliba Percussion) et gravée au laser du logo Now Groove, avec son tapis et ses shakers. Une batterie organique au son naturel.' },
      'housse': { name: 'Housse de calebasse Now Groove by David Lesage', description: 'Housse-sac à dos haut de gamme pensée et designée par David Lesage : fonction tapis intégrée, sangles détachables, poche de rangement (œufs, accessoires & méthode), intérieur velours. ✋ Rare et unique : fabriquée à la main, en petite série.' },
      'coeur-de-son': { name: 'Tambour en toile · Cœur de Son', description: 'Le tambour de Florel Viardot, manufacture Cœur de Son à Thaon-les-Vosges : une <strong>toile imperméable</strong>, sans matière animale, tendue sur un fût en bois et <strong>accordée à l’air</strong>. Une chambre à air, gonflée à la pompe, règle la tension, des graves profonds jusqu’aux médiums ; l’humidité ne la détend pas, on peut jouer dehors. Chaque tambour est une pièce unique qui porte son propre nom, et le motif peut être peint à la main par Sandrine, sur devis. Environ 3 semaines de fabrication. Cinq tailles, de 40 cm (260 €) à 65 cm (380 €) ; il existe aussi sur pied (65 cm, 520 €).<br><br>J’en joue un moi-même, « Géode de feu », et tu peux l’essayer au showroom (démonstration seulement : la commande se fait chez Florel). Si tu préfères le cuir, le tambour en peau de L’Âme du Tambour est juste à côté : deux matières, deux sons. <strong>−10 % avec mon code</strong>, à saisir au paiement.' },
      'tambour': { name: 'Tambour chamanique · L’Âme du Tambour', description: 'Tambour-cadre artisanal de Julien (L’Âme du Tambour) — un fabricant aligné, passionné et intègre. Profite de −5 % avec le code David-Tambour.' },
      'micro-hisong': { name: 'Micro Hisong AirStudio S1', description: 'Le premier studio mobile tout-en-un : micro double mode, retours sans fil, interface audio, récepteur sans fil pour téléphone (RX Mini), support magnétique et étui. Idéal pour la voix, le handpan acoustique et le gonilélé — un véritable studio portatif.<br><br><strong>Prix (TTC, livraison en France) :</strong> le S1 seul <strong>270,95 €</strong> ; avec le <strong>RX Plus</strong> (+90 €) <strong>360,95 €</strong>, soit <strong>342,91 €</strong> avec mon code −5 % et la livraison offerte.<br><br><strong>Mon conseil :</strong> si tu veux utiliser le micro pour <strong>jouer en live</strong>, il te faut le <strong>RX Plus</strong> (Universal Pack) : c’est lui qui sort le son vers la sono, la table de mixage ou une caméra.<br><br>Démonstrations et achat en direct à mes rencontres à Paris.' },
      'micro-muling': { name: 'Micro Muling MP1 + préampli HMP-2', description: 'Le MP1 est un micro contact-condensateur conçu pour le handpan acoustique. Fourni avec le préampli HMP-2, qui accueille jusqu’à deux micros MP1 — pour une captation stéréo, claire et précise, sans Larsen. Idéal pour la scène et l’enregistrement.' },
      'atlas': { name: 'Pieds de handpan Atlas — Pro & All', description: 'Les trépieds magnétiques du fabricant italien Atlas. Le handpan se pose sur un disque flottant à huit aimants protégés, sans vis ni sangle. Deux modèles : l’<strong>Atlas Pro</strong> en aluminium, télescopique, 1,8 kg, sac de transport inclus (250 €) ; l’<strong>Atlas All</strong> en bois, dont la tête se coince entre les jambes pour jouer assis, avant de recevoir pieds et rallonges pour jouer debout (270 €). Je suis partenaire de la marque — les deux sont au showroom, à essayer sur place.' },
      'hardcase': { name: 'Hardcase Technologies — housses et étuis de handpan', description: 'Les housses, étuis rigides et accessoires de la marque Hardcase Technologies, pour transporter et protéger son handpan. Je suis partenaire : <strong>−8 %</strong> avec mon code <strong>DAVIDLESAGE</strong> sur une sélection de produits, et la page rassemble chaque produit avec son lien.' },
      'phoenix-opus1': { name: 'L’Alliance du Phoenix — Opus I', description: 'Mon album original, premier opus — un voyage entre handpan, voix et textures organiques. À écouter sur Spotify et toutes les plateformes.' },
      'phoenix-opus2': { name: 'L’Alliance du Phoenix — Opus II', description: 'Le second opus — la suite du voyage musical. À écouter sur Spotify et toutes les plateformes.' },
      'cover': { name: 'Reprises — David Lesage', description: 'Mes reprises revisitées au handpan et à la voix (Shape of My Heart, Imagine, Ave Maria…). À écouter sur Spotify.' },
      'now-groove': { name: 'Now Groove — méthode de rythme', description: 'Ma formation pour apprendre le rythme autrement, par des émoticônes visuelles. Accessible à tous, du débutant au musicien confirmé.' },
      'cours-prives': { name: 'Cours privés & stages', description: 'Cours particuliers et stages avec moi — handpan, rythme et voix. En présentiel à Paris ou à distance.' },
      'streaming': { name: 'Ma musique en streaming', description: 'Retrouve mes compositions et reprises sur Spotify, Apple Music, Deezer et toutes les plateformes.' },
      'onesec': { name: 'one sec — reprendre le contrôle de son temps d’écran', description: 'L’app qui m’aide vraiment à ne pas me perdre dans le scroll. Avant d’ouvrir une appli happante (réseaux sociaux…), one sec impose une courte pause — le temps d’une respiration — et l’envie compulsive retombe. C’est simple, et pour moi c’est l’une des rares choses qui a réellement fonctionné. Approche validée par la science (études avec l’Institut Max Planck). Gratuite pour l’essentiel ; profite de −30 % sur Premium via mon lien.' },
      'oko': { name: 'Gourde filtrante ÖKO', description: 'La gourde que j’emmène partout, tout le temps, en tant que musicien en déplacement — l’eau est la chose la plus importante qui soit. Filtration instantanée sans attente ni électricité, testée en laboratoire indépendant accrédité COFRAC sur plus de 200 contaminants. Je suis heureux de représenter un produit idéal pour tous les voyageurs. Profite de −10 % avec mon code.' },
      'forbrain': { name: 'Casque Forbrain · entraîner sa voix', description: 'Un casque à <strong>conduction osseuse</strong> avec micro, pour entendre sa voix en direct — chant, voix + handpan. Tu parles ou tu chantes, et ta voix te revient aussitôt par les os, devant les oreilles, passée dans un <strong>filtre dynamique</strong> qui renforce les aigus et adoucit les graves. On s’entend autrement, plus nettement. Je l’ai testé : l’expérience est bluffante. Ce n’est pas un micro de scène, c’est un outil d’entraînement, quelques minutes par jour en lisant à voix haute ou en chantant, pour travailler la voix, la diction, la justesse et l’attention. Autonome, sans écran ni application. Je n’en attends rien de médical : je le recommande pour le travail de la voix. Via mon lien, <strong>−10 %</strong> s’appliquent tout seuls ; sinon, saisis mon code dans le panier.' },
      'structured': { name: 'Structured — planning quotidien', description: 'L’app que j’utilise pour organiser mes journées de musicien-entrepreneur, entre concerts, ateliers et développement de projets. Une timeline visuelle claire au lieu d’une liste de tâches qui s’accumule. Pas encore de programme d’affiliation avec eux, je le partage simplement parce que je m’en sers vraiment.' },
    },
  },
  booking: {
    defaultTitle: 'Réserver ta venue',
    defaultIntro: 'Laisse-moi tes coordonnées, je te réponds personnellement pour caler les détails.',
    first: 'Prénom',
    last: 'Nom',
    email: 'Email',
    phone: 'Téléphone (facultatif)',
    people: 'Combien serez-vous ?',
    message: 'Ton message (facultatif)',
    messagePlaceholder: 'Ce qui t’intéresse, tes disponibilités, ton niveau…',
    submit: 'Envoyer ma demande',
    sending: 'Envoi…',
    error: 'Impossible d’envoyer ta demande. Réessaie, ou écris-moi directement à contact@lesagedavid.fr.',
    privacy: 'Tes coordonnées me servent uniquement à te répondre et à te tenir informé·e. Pas de spam.',
    successTitle: 'C’est envoyé ✨',
    successText: 'Tu vas recevoir un email de confirmation. Je te réponds personnellement, très vite.',
    successClose: 'Fermer',
    close: 'Fermer',
    visitTitle: 'Réserver mon créneau au showroom (payant)',
    visitIntro: 'Paris 20ᵉ, sur rendez-vous. C’est un créneau individuel payant — un seul tarif, quel que soit ce pour quoi tu viens. Dis-moi tes disponibilités, je te propose un créneau.',
    privateTitle: 'Réserver un rendez-vous individuel',
    privateIntro: 'Un moment en tête-à-tête, au showroom de Paris 20ᵉ ou en visio : découvrir un instrument, prendre en main celui que tu viens d’acheter, ou avancer sur ta pratique — quel que soit ton niveau.',
    // ── Motifs branchés sur CE MÊME formulaire depuis d'autres pages (16/08/2026).
    // Ils remplacent d'anciens liens `mailto:` (rustine du 19/07/2026) qui
    // ouvraient le logiciel de mail du visiteur : la demande n'existait alors que
    // dans la boîte de David et ne laissait AUCUNE trace en base. Des prospects
    // réels ont été perdus comme ça — voir REPRENDRE-SITE-VITRINE.md.
    newsTitle: 'Être prévenu·e des prochaines rencontres',
    newsIntro: 'Laisse-moi ton email : je te préviens dès que les dates des prochaines rencontres gratuites à Paris sont fixées. Pas de spam — tu te désinscris quand tu veux.',
    contactTitle: 'M’écrire',
    contactIntro: 'Dis-moi ce qui t’amène — je lis et je réponds personnellement à chaque message.',
    goniTitle: 'Commander une harpe Gonilélé',
    goniIntro: 'Dis-moi la version qui t’intéresse et tes options : je te réponds personnellement avec le récapitulatif et les modalités.',
    goniPrefill: 'Version (10 cordes / 12 cordes + micro) :\nHousse (+40 €) / Accordeur (+10 €) :\nRetrait à Paris ou envoi (+25 €) :',
    collabPrefill: 'Mon projet en quelques lignes :',
    // Rendez-vous individuel (« RDV VIP ») — bloc affiché AVANT le formulaire :
    // ce qu'on peut y faire, le tarif, et le cadre en cas d'annulation. Le tarif
    // n'est PAS écrit ici : il est calculé depuis site.ts (voir `priceGrid`).
    vipTitle: 'Un rendez-vous rien que pour toi',
    vipScope: 'Tu choisis ce qu’on en fait : découvrir et essayer n’importe quel instrument de la boutique (Neotone, handpans acoustiques, Gonilélé, calebasse…), tester un micro pour handpan (Hisong, set Muling), ou simplement être accompagné·e en tête-à-tête — que tu débutes complètement, que tu cherches encore ce qui te correspond, ou que tu veuilles creuser un point précis. Que tu prennes 1h ou 1h30, dis-moi juste ce qui t’amène : je prépare tout pour toi.',
    vipPriceLabel: 'Tarif',
    // `{lessonGrid}` = tarif d'un COURS, calculé depuis site.ts (priceGrid('lesson')).
    // 🔁 13/11/2026 (David) : ne JAMAIS mélanger démo privée (50/70) et cours de
    //    musique (dès 60/75). L'ancienne note « Prise en main ou démo. Pour un
    //    cours : … » posait deux prix sous un seul « Tarif » → confusion.
    vipPriceNote: 'Ce tarif = démo privée et essai d’instruments. Les cours de musique ont leur propre tarif : {lessonGrid} (forfait 4 cours sur 2 mois possible).',
    vipDemoLabel: 'Démo privée · essai d’instruments',
    vipLessonLabel: 'Cours de musique',
    vipLessonNote: 'Forfait 4 cours sur 2 mois possible.',
    vipPolicyShort: 'Annulation à moins de 24 h : le règlement reste acquis — ce créneau t’était réservé — mais le rendez-vous est reportable dans les 3 mois.',
    sessionType: 'Quel rendez-vous souhaites-tu ?',
    sessionTypeChoose: 'Choisis…',
    // ⚠️ DEUX MOTIFS SEULEMENT (18/08/2026, mots de David : « 1 - Prendre un
    // cours avec David. 2 - Démo privée et tester un instrument »). La clé
    // `onboarding` est CONSERVÉE (elle reste dans `sessionTypes` de site.ts, et
    // d'anciennes lignes en base portent `onboarding-60/-90`) mais elle n'est
    // PLUS proposée dans le menu : la prise en main est rattachée aux cours,
    // c'est un accompagnement. Voir `sessionTypeHint` juste en dessous.
    sessionTypeNames: { onboarding: 'Prise en main de mon instrument', demo: 'Démo privée et tester un instrument', lesson: 'Prendre un cours avec David' },
    // Demande de code de remise Neotone. Ces informations sont exactement celles
    // que Neotone réclame à David pour enregistrer la vente et sa commission.
    discountTitle: 'Obtenir mon code de remise Neotone',
    // ⚠️ DEUX TAUX, TOUJOURS LES DEUX (21/08/2026). La modale s'ouvre depuis le
    // calculateur, qui peut être en mode « en ligne » (−5 %) OU « showroom »
    // (−7 %) : annoncer un seul taux rendait le message faux une fois sur deux.
    // Citer les deux reste exact quel que soit le mode choisi. Les taux sont
    // ceux du calculateur (`Calculator.astro`, source de vérité) : ne pas les
    // modifier ici sans les modifier là-bas.
    discountIntro: 'Un code nominatif que je demande pour toi auprès de Neotone : −5 % en ligne, −7 % si tu viens l’essayer au showroom. Réponse personnelle sous 24 à 48 h.',
    discountModel: 'Quel modèle t’intéresse ?',
    // Récapitulatif du choix DÉJÀ fait dans le calculateur : la question du
    // modèle ne se repose plus (demande de David, 22/09/2026).
    calcRecapLabel: 'Ton choix',
    calcRecapEdit: 'Modifier',
    discountModelChoose: 'Choisis…',
    discountModelNames: {
      one: 'Neotone¹ — 10 notes',
      mutant: 'Neotone¹ Mutant — 19 notes',
      undecided: 'Je ne sais pas encore — aide-moi à choisir',
    },
    discountCountry: 'Pays de livraison',
    discountCountryPlaceholder: 'France, Belgique, Suisse…',
    // 21/10/2026 : neutre — vaut pour l'achat au showroom comme pour le code en ligne.
    discountNote: 'Ces informations me servent uniquement à préparer ta demande auprès de Neotone.',
    // ── FACTURATION (21-22/09/2026, demande de David) ────────────────────────
    // Ses mots : « dans tous les cas il faut récupérer les informations de
    // facturation ; si la personne a une société qui récupère la TVA, il faut
    // qu'elle mette toutes ces infos dans le formulaire. »
    // Regroupées dans un SOUS-OBJET `billing` : le composant garde un repli sur
    // le français (`{...fr.booking.billing}`). Traduites en ES le 04/11/2026
    // (chantier 44).
    billing: {
      title: 'Facturation',
      intro: 'Neotone établit la facture : ces informations lui sont indispensables, et elles ne servent qu’à ça.',
      kindLabel: 'Tu achètes…',
      kindPrivate: 'En tant que particulier',
      kindCompany: 'Au nom d’une société',
      name: 'Nom de facturation',
      namePlaceholder: 'Le nom qui doit apparaître sur la facture',
      address: 'Adresse',
      addressPlaceholder: 'Numéro et nom de rue',
      postalCode: 'Code postal',
      city: 'Ville',
      country: 'Pays de facturation',
      countryChoose: 'Choisis…',
      company: 'Raison sociale',
      companyPlaceholder: 'Le nom juridique de la société',
      vat: 'N° de TVA intracommunautaire',
      vatPlaceholder: 'FR12345678901',
      siret: 'SIRET',
      siretPlaceholder: '123 456 789 00010',
      // L'aide d'une ligne demandée par David : à quoi servent ces deux champs.
      vatSiretHint: 'Facultatifs — un n° de TVA valide permet à Neotone de te facturer hors taxes (tu récupères la TVA dans ton pays) ; le SIRET identifie l’entreprise sur la facture française.',
      // ── LIVRAISON ───────────────────────────────────────────────────────────
      shippingTitle: 'Livraison',
      shippingSame: 'Livrer à l’adresse de facturation',
      shippingName: 'Nom du destinataire',
      shippingAddress: 'Adresse de livraison',
      shippingPostalCode: 'Code postal',
      shippingCity: 'Ville',
      shippingCountry: 'Pays de livraison',
      // Retours affichés après l'envoi.
      orderRef: 'Référence de ta demande : {ref}',
      unavailable: 'Aucun exemplaire n’est disponible pour ce choix en ce moment. Ta demande est bien enregistrée : je te réponds personnellement avec les délais réels.',
    },
    // Pour une demande de code : Neotone a besoin du téléphone → pas de « facultatif ».
    phonePlain: 'Téléphone',
    // SHOWCASE UNIQUEMENT (24/08/2026, demande de David) : le téléphone devient
    // OBLIGATOIRE pour une place à un showcase — et seulement là. La raison est
    // dite juste sous le champ : on ne réclame jamais un numéro sans expliquer
    // pourquoi. Le showcase est une date fixe, à une heure fixe, dans un lieu
    // physique : un imprévu de dernière minute se prévient par téléphone, pas
    // par email.
    phoneWhyShowcase: 'Obligatoire pour une rencontre : c’est une date fixe, et si un imprévu de dernière minute survient d’un côté ou de l’autre, je dois pouvoir te joindre tout de suite.',
    socialLabel: 'Ton compte réseaux sociaux',
    socialHint: 'Instagram de préférence — sinon Facebook, YouTube ou ton site perso.',
    socialPlaceholder: '@toncompte ou un lien',
    // Ce qui se passe APRÈS l'envoi : annoncé avant, et rappelé dans l'email.
    discountNextTitle: 'Ce qui se passe ensuite',
    discountNext1: 'Je lis ton message personnellement — je réponds à tout le monde.',
    discountNext2: 'Dans les 24 h qui suivent ma lecture, <strong>Neotone te contacte directement</strong> et te transmet ton code de réduction.',
    discountNext3: 'C’est ensuite Neotone qui prend la suite des opérations : commande, paiement, livraison. Je reste disponible si tu as besoin de moi.',
    // ── DEUX PARCOURS NEOTONE (21/10/2026, demande de David) ──────────────────
    // Ses mots : « Acheter au showroom quand c'est 7 % et Achat en ligne pour le
    // code de réduction ». Le mode vient du calculateur (`data-calc-mode`) :
    //  · showroom = VENTE DIRECTE : facture + lien de paiement préparés par
    //    Neotone, en semaine (specs/ACHAT-NEOTONE-PROCEDURE-2026-10-09.md, textes
    //    repris du chantier du 10/10) ;
    //  · en ligne = demande de code de réduction nominatif (textes déjà publiés
    //    ci-dessus, `discountNext*`). AUCUN délai : la spec n'en donne pas.
    // ⚠️ `showroomTitle` / `onlineTitle` = mêmes textes que NEOTONE_MODE_LABELS
    // de l'Edge Function `site-lead` (objet du mail à David, mail client).
    // Sous-objet + repli FR dans le composant, comme `billing`.
    purchase: {
      showroomTitle: 'Acheter un Neotone au showroom (−7 %)',
      showroomIntro: 'Tu repars avec ton instrument, au showroom (Paris 20ᵉ). Je vérifie ta demande et je la transmets à Neotone, qui t’envoie la facture et un lien de paiement par carte, du lundi au vendredi.',
      showroomButton: 'Acheter au showroom (−7 %)',
      showroomHowTitle: 'Comment se passe l’achat au showroom',
      showroomHow: [
        'Tu remplis ce formulaire.',
        'Je vérifie ta demande et je la transmets à Neotone (Soundventure, à Budapest). Tu es en copie.',
        'Neotone t’envoie la facture et un lien de paiement par carte, du lundi au vendredi de 9 h à 17 h (heure de Paris, la même qu’à Budapest), sous 24 h (jours ouvrés).',
        'Tu paies, l’instrument est à toi : tu repars avec, au showroom (Paris 20ᵉ).',
        // 21/10/2026, demande de David : preuve de paiement si l'on paie avant de venir.
        'Si tu paies avant de venir, envoie-moi la preuve de paiement ou de virement à <a href="mailto:contact@lesagedavid.fr">contact@lesagedavid.fr</a> : je te remets ton Neotone sur présentation de ce justificatif.',
      ],
      showroomWeekend: '<strong>Tu viens au showroom un week-end ?</strong> Remplis ce formulaire avant le vendredi : le lien de paiement sera prêt, tu pourras payer sur place et repartir avec.',
      onlineTitle: 'Achat en ligne : demande de code de réduction (−5 %)',
      onlineIntro: 'Un code de réduction nominatif que je demande pour toi auprès de Neotone : −5 % sur ta commande en ligne, livrée chez toi.',
      onlineButton: 'Achat en ligne : obtenir mon code (−5 %)',
      onlineHowTitle: 'Comment tu reçois ton code de réduction',
      onlineHow: [
        'Je lis ta demande personnellement — je réponds à tout le monde.',
        'Je demande pour toi un code de réduction nominatif auprès de Neotone : <strong>Neotone te contacte directement</strong> et te le transmet.',
        'C’est ensuite Neotone qui prend la suite des opérations : commande, paiement, livraison. Je reste disponible si tu as besoin de moi.',
      ],
      // ── Récapitulatif chiffré du bloc « Ton choix » (21/10/2026) ──────────
      // Montants = ceux du calculateur (data-calc-price), jamais recalculés.
      // Les autres libellés (prix public HT, remise, TVA, total…) sont ceux du
      // calculateur lui-même (`data.calc`) : mêmes mots, mêmes chiffres.
      // `{country}` / `{rate}` remplacés par le composant.
      priceVatNotCharged: 'TVA {country} {rate} non facturée',
      priceHtNote: 'Hors taxes : la TVA ({rate}) n’est pas facturée (autoliquidation), sous réserve de validité du n° de TVA.',
      priceHtNeedVat: 'Indique ton n° de TVA intracommunautaire dans la facturation ci-dessous.',
      priceOnlineNote: 'Le paiement se fait sur la boutique Neotone, avec ton code de réduction.',
    },
    // Questions « pour créer du lien » — aucune n'est obligatoire.
    discoveryLabel: 'Comment m’as-tu découvert comme ambassadeur Neotone ?',
    discoveryChoose: 'Choisis…',
    discoveryNames: {
      youtube: 'YouTube',
      instagram: 'Instagram',
      facebook: 'Facebook',
      showcase: 'Une rencontre ou un événement',
      'word-of-mouth': 'Bouche-à-oreille',
      search: 'Une recherche sur internet',
      'neotone-site': 'Le site de Neotone',
      other: 'Autrement',
    },
    curiousTitle: 'Deux questions, juste par curiosité',
    curiousHint: 'Aucune obligation de répondre — c’est pour faire connaissance.',
    playingSinceLabel: 'Le handpan et toi, ça dure depuis combien de temps ?',
    playingSinceChoose: 'Choisis…',
    playingSinceNames: {
      none: 'Je n’en joue pas encore',
      'under-1': 'Moins d’un an',
      '1-3': 'Entre 1 et 3 ans',
      'over-3': 'Plus de 3 ans',
    },
    dreamLabel: 'Ce que tu rêves de jouer',
    dreamPlaceholder: 'Un morceau, une ambiance, un projet…',
    freeMessageLabel: 'Ton message',
    freeMessageHint: 'Prends la place que tu veux — je lis tout.',
    // Suffixe de l'option 1h30 du menu des DURÉES (plus du menu des motifs).
    sessionTypeRecommended: '★ conseillé au démarrage',
    sessionTypeHint: 'Tu viens de recevoir ton instrument — Neotone, handpan acoustique, micro — et tu te sens un peu perdu·e ? C’est un cours : choisis « Prendre un cours avec David », on démarre ensemble, on règle tout et on prend les commandes en main — sans t’engager dans la durée.',
    // ── DURÉE (18/08/2026, mots de David) : « Puis la durée (1h ou 1h30). Pour
    // une prise en main la durée conseillée c'est 1h30 », « je te donne toutes
    // les clés pour être autonome ». Les durées et les tarifs ne sont PAS écrits
    // ici : ils viennent de `sessionTypes` (src/data/site.ts).
    durationLabel: 'Combien de temps veux-tu qu’on prenne ?',
    durationHint: 'Pour une prise en main, la durée conseillée c’est 1h30 : je te donne toutes les clés pour être autonome.',
    slotsTitle: 'Tes disponibilités',
    slotsHint: 'Propose-moi jusqu’à 3 créneaux qui t’arrangent — je te confirme celui que je retiens.',
    slotLabel: 'Créneau {n}',
    slotDate: 'Date',
    slotTime: 'Heure',
    slotsRequired: 'Indique-moi au moins un créneau (date et heure) qui te conviendrait.',
    termsTitle: 'Comment ça se passe',
    terms1: 'Tu me proposes tes créneaux. Je te réponds personnellement pour confirmer celui que je retiens.',
    terms2: 'Je t’envoie le lien de paiement dans ma réponse : c’est le règlement qui réserve ton créneau et nous engage tous les deux.',
    terms3: 'Un empêchement ? Jusqu’à 24 h avant, on décale ton rendez-vous sans aucun souci — tu m’écris, et c’est tout.',
    terms4: 'À moins de 24 h, le règlement reste acquis : j’avais bloqué ce créneau rien que pour toi, et je ne peux plus le proposer à quelqu’un d’autre. Mais tu ne perds pas ton rendez-vous pour autant — on le reporte à une autre date, dans les 3 mois. On a tous des imprévus, ça fait partie de la vie : c’est simplement la valeur de l’engagement qu’on prend l’un envers l’autre.',
    // Démonstration privée : au showroom uniquement (on vient toucher les instruments).
    instrumentsLabel: 'Quels instruments veux-tu découvrir ?',
    instrumentsHint: 'Coche ce qui t’intéresse — je les prépare pour ta venue.',
    instrumentNames: {
      neotone: 'Neotone (handpan électronique)',
      calebasse: 'Calebasse',
      gonilele: 'Gonilélé (harpe africaine)',
      'mic-hisong': 'Micro Hisong',
      'mic-muling': 'Micro Muling',
    },
    // Cours seulement : la visio n'a pas de sens pour une démonstration.
    formatLabel: 'En présentiel ou en visio ?',
    formatInPerson: 'En présentiel — showroom Paris 20ᵉ',
    formatRemote: 'En visio',
    showcaseTitle: 'Réserver ma place à la démo achat',
    showcaseIntro: 'Démo gratuite au showroom de Paris 20ᵉ, réservée aux personnes qui ont un projet d’achat. Les places sont limitées.',
    // ── SHOWCASE : « pour quel(s) instrument(s) viens-tu ? » (17/08/2026) ─────
    // Posée UNIQUEMENT sur une réservation de showcase. Facultative : elle sert
    // à préparer la séance et à cibler les emails ensuite, pas à filtrer.
    // Ajouter une option : voir `showcaseInterests` dans src/data/site.ts.
    // 🚧 Pas d'entrée « Autre » ni de champ libre (David, 17/08/2026) : le champ
    // « Ton message » du formulaire couvre déjà ce besoin.
    showcaseInterestsLabel: 'Pour quel(s) instrument(s) viens-tu ?',
    showcaseInterestsHint: 'Coche tout ce qui t’intéresse — je les prépare pour la séance. Un détail à préciser ? Dis-le-moi dans ton message plus bas.',
    showcaseInterestNames: {
      all: 'Tous',
      handpan: 'Handpan',
      mic: 'Micro (Muling et/ou Hisong)',
      calebasse: 'Calebasse',
      gonilele: 'Gonilélé (harpe africaine)',
      meet: 'Te rencontrer',
    },
  },
  muling: {
    title: 'Micro Muling pour handpan acoustique | David Lesage',
    description: 'Le micro Muling pour handpan acoustique, testé par David Lesage : captation claire et précise, sans Larsen. Vidéo de test complet et photos.',
    back: '← Retour à la boutique',
    eyebrow: 'Micro pour handpan acoustique',
    heroTitle: 'Le micro Muling',
    heroLead:
      'Un micro conçu spécifiquement pour le handpan acoustique : une captation claire, précise et fidèle, sans Larsen — sur scène comme en enregistrement. Je l’ai testé en profondeur, voici mon retour complet.',
    ctaInterested: 'Ce micro m’intéresse',
    ctaVideo: 'Voir mon test complet',
    videoTitle: 'Mon test complet en vidéo',
    videoIntro: 'Je te présente le micro en détail : installation, son obtenu, comparaisons et cas d’usage.',
    photosTitle: 'Le micro en images',
    photosIntro: 'Mes photos personnelles du micro et de son installation sur l’instrument.',
    whyTitle: 'Pourquoi je le recommande',
    whyText:
      'Sonoriser un handpan acoustique est un vrai défi : les micros généralistes captent mal les harmoniques, et le Larsen guette dès qu’on monte le volume. Le Muling est pensé pour cet instrument précis — il capte le son à la source, garde la richesse des harmoniques et te laisse pousser le niveau sans accrochage. C’est ce qui m’a convaincu de le représenter.',
    whyPoints: [
      { t: 'Conçu pour le handpan', d: 'Un micro de contact pensé pour la caisse et les harmoniques du handpan, pas un micro généraliste détourné.' },
      { t: 'Sans Larsen', d: 'La captation se fait au contact de l’instrument : tu montes le volume sur scène sans redouter l’accrochage.' },
      { t: 'Scène et studio', d: 'Assez fidèle pour l’enregistrement, assez robuste et pratique pour le live.' },
    ],
    priceTitle: 'Prix et commande',
    priceLabel: 'Prix fabricant',
    priceNote:
      'Aucun frais de port n’est ajouté au prix. Pour d’éventuels frais de douane : à confirmer.',
    priceDiscountLabel: 'En passant par moi',
    priceDiscountNote: 'Code {code} — {pct} % de réduction sur le prix fabricant, réservé aux commandes passées via ce formulaire.',
    orderTitle: 'Commander mon micro',
    orderText:
      'Le fabricant n’a pas encore de paiement en ligne pour la France : je te mets en relation directement. Remplis le formulaire, tu obtiens aussitôt les coordonnées pour régler Muling, qui prend ensuite le relais jusqu’à la réception de ton micro.',
    ctaContact: 'Commander mon micro',
    // Formulaire de commande (source `muling-order` du BookingForm)
    mulingOrderTitle: 'Commander le micro Muling',
    mulingOrderIntro: 'Code {code} appliqué — {pct} % de réduction sur le prix fabricant. Voici les coordonnées de paiement ; Muling prend ensuite le relais directement avec toi pour la suite.',
    mulingOrderPriceLine: 'Prix fabricant {base} € − {pct} % = {final} €',
    mulingQuantity: 'Combien de micros ?',
    mulingDeliveryNote: 'Infos spéciales pour le livreur',
    mulingDeliveryNoteHint: 'Code d’accès immeuble, étage, consignes de dépôt… (facultatif)',
    mulingDeliveryNotePlaceholder: 'Ex. : code portail 1234B, 3e étage sans ascenseur…',
    mulingCountry: 'Pays de livraison',
    mulingAddress: 'Adresse',
    mulingCity: 'Ville',
    mulingPostalCode: 'Code postal',
    mulingConsent: 'J’accepte que mes informations soient transmises à Muling Musical Instruments Co., Ltd. (Chine) et à Résonances Productions pour le traitement de ma commande.',
    mulingConsentRequired: 'La transmission de tes coordonnées à Muling est nécessaire pour traiter la commande — coche la case pour continuer.',
    // Écran de confirmation : coordonnées bancaires affichées UNE FOIS, ici seulement.
    mulingBankTitle: 'Pour régler ta commande',
    mulingBankIntro: 'Vire le montant exact à Muling, avec ta référence en libellé. Le paiement se fait en euros, par virement SEPA uniquement.',
    mulingBankBeneficiary: 'Bénéficiaire',
    mulingBankIban: 'IBAN',
    mulingBankBic: 'BIC',
    mulingBankBank: 'Banque',
    mulingBankRef: 'Libellé du virement',
    mulingBankAmountLabel: 'Montant à virer',
    mulingBankAdvantagePrefix: 'Ton avantage : ',
    mulingCopyLine: 'Copier',
    mulingCopiedLine: 'Copié !',
    mulingDownloadPdf: '⬇️ Télécharger ces informations en PDF',
    mulingBankSepaOnly: '⚠️ Ce compte n’accepte que les virements SEPA en euros — pas de virement SWIFT / international.',
    mulingBankNotified: 'Ta commande sera validée et transmise à Muling ({email}) dès que ta preuve de virement sera déposée — c’est eux qui assurent ensuite l’envoi et le suivi.',
    mulingBankNext: 'Une fois le virement fait, garde une preuve de paiement (capture d’écran ou PDF) et dépose-la ici. Muling va te recontacter pour confirmer sa réception et te transmettre les informations concernant le suivi d’envoi.',
    // Dépôt de preuve + étape finale
    mulingProofLabel: 'Dépose ta preuve de virement',
    mulingProofHint: 'Capture d’écran ou PDF de ton virement (3 Mo maximum).',
    mulingProofButton: 'J’ai effectué le virement',
    mulingProofSending: 'Envoi…',
    mulingProofError: 'Le dépôt a échoué — réessaie, ou écris-moi directement à contact@lesagedavid.fr.',
    mulingProofMissing: 'Dépose une preuve de virement (image ou PDF) avant de continuer.',
    mulingProofInvalidType: 'Format non accepté — dépose une image (JPG, PNG) ou un PDF.',
    mulingProofTooLarge: 'Le fichier dépasse 3 Mo — réduis-le et réessaie.',
    // RETOUR PAR LIEN (17/08/2026) — l'écran de confirmation n'existait qu'une
    // fois, juste après l'envoi du formulaire : qui fermait l'onglet n'avait
    // plus AUCUN moyen de signaler son virement. Ces textes servent quand la
    // page est ouverte avec ?commande=<id> (lien envoyé dans l'email).
    // ⚠️ Rien de personnel ne s'affiche ici : ni nom, ni adresse, ni téléphone,
    // ni montant — seulement la référence, qui se déduit de l'identifiant déjà
    // présent dans l'URL. C'est l'email saisi ci-dessous que le serveur vérifie.
    mulingResumeIntro: 'Tu reviens signaler le virement de ta commande {ref}. Confirme l’adresse email utilisée lors de la commande, puis dépose ta preuve de virement.',
    mulingResumeEmailLabel: 'Email utilisé lors de la commande',
    mulingResumeEmailHint: 'C’est lui qui identifie ta commande — aucune information personnelle n’est affichée sur cette page tant qu’il n’a pas été vérifié.',
    mulingResumeEmailMissing: 'Indique l’adresse email utilisée lors de la commande.',
    mulingResumeAmountNote: 'Le montant exact de ta commande figure dans ton email de confirmation ({unit} € par micro).',
    mulingResumeMismatch: 'Cette adresse email ne correspond pas à cette commande. Utilise exactement celle indiquée lors de la commande, ou écris-moi à contact@lesagedavid.fr.',
    mulingThankYouTitle: 'Merci, c’est noté ✨',
    mulingThankYouText: 'Ta preuve de virement est bien reçue et transmise à Muling avec toutes les infos de ta commande. Tu vas recevoir un email de confirmation à cette adresse, à garder comme preuve — Muling va te recontacter directement pour l’expédition et le suivi.',
    mulingOrderSending: 'Envoi…',
    mulingOrderSubmit: 'Envoyer ma commande',
    mulingOrderError: 'L’envoi a échoué — réessaie, ou écris-moi directement à contact@lesagedavid.fr.',
    specsTitle: 'La capsule MP-1 en détail',
    specsIntro: 'Les caractéristiques techniques de la capsule de contact MP-1, telles que constatées en test réel.',
    specs: [
      { t: 'Micro à condensateur de surface', d: 'Ce n’est pas un micro d’ambiance : la capsule capte les vibrations au contact direct de la coque. C’est ce qui donne un son fidèle même dans un lieu bruyant.' },
      { t: 'Fixation aimantée', d: 'La capsule se pose et se retire par aimant : installation immédiate, tenue parfaitement sûre sur l’instrument.' },
      { t: 'Minuscule', d: 'La taille d’un bout de doigt — elle se fait totalement oublier, visuellement comme au jeu.' },
      { t: 'Boîtier ABS et pièces métalliques', d: 'Un corps en ABS renforcé de pièces métalliques : léger sur l’instrument, tout en restant robuste au transport.' },
      { t: 'Impédance de sortie : 600 Ω', d: 'Une impédance standard, parfaitement adaptée au préampli HMP-2 et aux entrées ligne classiques.' },
      { t: 'Isolation très élevée', d: 'La captation se fait par contact : les bruits extérieurs et les autres instruments ne passent quasiment pas — précieux en jam et sur scène.' },
    ],
    specsCaution: '⚠️ À savoir avant d’acheter : les capsules sont conçues exclusivement pour fonctionner avec le préampli Muling. Elles ne sont pas compatibles avec du matériel d’une autre marque — c’est un système complet, pas une capsule à intégrer à un montage existant.',
    specsSource: 'Caractéristiques techniques communiquées par le fabricant, recoupées avec ma propre utilisation.',
    boxTitle: 'Ce que contient le set',
    boxIntro: 'Le set HMP-2 est complet : deux capsules et le préampli, prêts à jouer sur un ou deux handpans.',
    boxItems: [
      '2 capsules de contact aimantées (micros actifs)',
      '1 préampli HMP-2 deux canaux',
      '2 câbles jack 6,35 mm plaqués or',
      '1 étui rigide de transport',
      '2 pochettes de rangement en tissu',
      '1 tournevis pour ouvrir le préampli (accès à la pile)',
      '4 pastilles adhésives de fixation',
      'Des attaches de câble (wire clips)',
      'Le manuel du constructeur',
    ],
    boxNote: 'Un set suffit pour deux handpans : une capsule par instrument, les deux mixées dans le préampli. Sur un seul handpan, tu peux poser les deux capsules pour une captation plus équilibrée.',
    preampTitle: 'Le préampli HMP-2 en détail',
    preampIntro: 'Le cœur du système : un préampli deux canaux conçu spécifiquement pour le handpan, avec correction de timbre intégrée.',
    preampFeatures: [
      { t: 'Deux canaux indépendants', d: 'CH1 et CH2 ont chacun leur volume : tu équilibres précisément tes deux capsules (ou tes deux handpans) avant la sortie.' },
      { t: 'Réglage SHAPE', d: 'Le grand bouton sculpte le son : sur 0 tu gardes le timbre d’origine ; en tournant dans le sens horaire tu accentues les graves et les aigus en réduisant les médiums — parfait pour ressortir dans un mix chargé.' },
      { t: 'Sortie mixée jack 6,35 mm', d: 'Un seul câble part vers ton enceinte, ta table de mixage ou ton interface audio.' },
      { t: 'Commutateur CH2', d: 'Le canal 2 accepte une capsule active (interrupteur sur ON) ou un capteur passif type H1 (sur OFF). Le canal 1 est réservé aux capsules actives.' },
      { t: 'Témoin lumineux', d: 'Une LED confirme d’un coup d’œil que le préampli est sous tension.' },
      { t: 'Châssis métal', d: 'Un boîtier compact et robuste, au format d’une pédale d’effet — il encaisse la scène et la route.' },
      { t: 'Environ 20 h d’autonomie', d: 'Avec une simple pile 9 V, tu tiens une vingtaine d’heures de jeu : de quoi enchaîner plusieurs concerts sans y penser.' },
      { t: 'Impédances : 1 MΩ en entrée, 600 Ω en sortie', d: 'Une entrée à haute impédance qui préserve toute la richesse du signal des capsules, et une sortie standard qui se branche partout — enceinte, table de mixage ou interface audio.' },
    ],
    preampWarnTitle: 'Deux précautions importantes',
    preampWarns: [
      'Ne branche jamais un capteur passif sur le canal 1 : ce canal délivre en permanence l’alimentation et cela endommagerait le matériel.',
      'Sur le canal 2, coupe l’alimentation (interrupteur sur OFF) si tu y branches un capteur passif H1.',
    ],
    preampDiagramTitle: 'Toutes les commandes expliquées',
    preampDiagramAlt: 'Schéma annoté du préampli HMP-2 : entrées, volumes, réglage SHAPE, alimentation et sortie',
    // § 3.3 du brief : avertissements CONSTRUCTEUR. Ce ne sont pas des conseils
    // de confort — une inversion de polarité détruit l'appareil. D'où le
    // traitement visuel distinct dans MulingPage.astro.
    dangerTitle: 'À lire avant le premier branchement',
    dangers: [
      'Ne branche <strong>jamais</strong> un capteur passif sur l’entrée CH1.',
      'Pour utiliser un capteur passif type H1, le canal CH2 doit impérativement être sur <strong>OFF</strong>.',
      'L’alimentation secteur doit être à <strong>polarité centrale négative</strong>. Une inversion de polarité détruit l’appareil de façon irréversible.',
    ],
    // Section « Le fabricant » (§ 5.1). Les revendications du fabricant sont
    // ATTRIBUÉES explicitement — ne jamais les reformuler en affirmation directe.
    makerEyebrow: 'Le fabricant',
    makerTitle: 'Muling Musical Instruments',
    makerIntro:
      '<strong>Muling Musical Instruments Co., Ltd.</strong> (惠州市沐铃乐器有限公司) est un fabricant chinois de micros pour instruments acoustiques, installé à Huizhou, dans la province du Guangdong. L’entreprise a été fondée en 2016 par <strong>Mò Cè</strong> (莫测), qui en signe la conception des produits.',
    makerBlocks: [
      {
        t: 'Mò Cè (莫测), le concepteur',
        d: 'Guitariste depuis les années 1980, professeur de guitare dans les années 1990, Mò Cè bascule en 1999 vers la conception de micros. Il travaille d’abord comme designer pour un fabricant coréen, puis pour LSM, avant de fonder sa propre marque. Le fabricant revendique trois premières à son actif : le premier micro à écran intégré, le premier micro combinant piézo et microphone, et la série OPUS, produite selon lui à plus de 80 000 ensembles par an entre 2001 et 2010.',
      },
      {
        t: 'Le logo',
        d: 'Le logo Muling est construit sur trois symboles de la pensée chinoise classique : le <strong>yin-yang</strong>, le <strong>ciel rond et la terre carrée</strong> (天圆地方), et les <strong>cinq éléments</strong> (五行). Une manière de dire que l’instrument, le capteur et le musicien forment un même ensemble.',
      },
      {
        t: 'La gamme',
        d: 'Muling développe trois familles de produits pour instruments à cordes, auxquelles s’ajoutent une gamme dédiée au handpan — dont le set HMP-2 présenté sur cette page — et des micros signature réalisés sur mesure.',
      },
    ],
    // ⚠️ Volontairement PAS de lien vers le site marchand du fabricant (David,
    // 08/08/2026) : éviter que le client commande en direct plutôt que via lui.
    makerLinksTitle: 'Suivre Muling',
    makerZhNote: 'site en chinois',
    powerTitle: 'L’alimentation : pile ou secteur',
    powerIntro: 'Le préampli fonctionne de deux façons, à toi de choisir selon le contexte.',
    powerBattery: {
      t: 'Sur pile 9 V — l’autonomie totale',
      d: 'Une pile 9 V (type 6F22) se loge à l’intérieur du boîtier. Il suffit d’ouvrir le fond avec le tournevis fourni. C’est la solution nomade par excellence : aucun câble d’alimentation, tu joues n’importe où. J’utilise personnellement une pile rechargeable, plus économique et plus écologique. Pense à la retirer si tu n’utilises pas le préampli pendant longtemps.',
    },
    powerMains: {
      t: 'Sur secteur — pour les longues sessions',
      d: 'Le préampli accepte aussi un adaptateur secteur en 9 V 300 mA, sur prise DC 5,5 × 2,1 mm à polarité centrale négative. Idéal en studio, en répétition ou pour un long concert où tu ne veux pas dépendre d’une pile.',
    },
    powerWarning: '⚠️ Important : l’adaptateur secteur n’est pas fourni avec le set. Il faut l’acheter séparément — vérifie bien les caractéristiques (9 V, 300 mA minimum, polarité centrale négative) pour ne pas endommager le préampli.',
    manualTitle: 'Le manuel du constructeur',
    manualIntro: 'Les deux pages du manuel fourni, avec les positions de pose recommandées des capsules et les caractéristiques techniques.',
    relatedTitle: 'Et si tu joues sur un handpan électronique ?',
    relatedText:
      'Le Neotone n’a pas besoin de micro : il se branche directement en jack. Si tu hésites entre acoustique et électronique, mon comparatif t’aidera à choisir.',
    relatedCta: 'Découvrir le Neotone',
  },
  gonilele: {
    title: 'Harpe Gonilélé — La Maison du Ngoni | David Lesage',
    description:
      'La harpe Gonilélé (NGoni lélé), harpe-luth de voyage de La Maison du Ngoni, présentée par David Lesage, ambassadeur. Photos, vidéos, déballage, tarifs et commande.',
    back: '← Retour à la boutique',
    eyebrow: 'Ambassadeur · La Maison du Ngoni',
    heroTitle: 'La Harpe Gonilélé',
    heroLead:
      'Une harpe-luth de voyage à l’âme envoûtante, façonnée à la main par Joris Feuillâtre. Je suis fier d’en être l’ambassadeur — découvre l’instrument, écoute-le, et repars avec le tien.',
    ctaOrder: 'Commander mon Gonilélé',
    ctaVideos: 'Voir les vidéos',
    ctaLesson: 'Prendre un cours',
    whatTitle: 'Qu’est-ce que le Gonilélé ?',
    whatText:
      'Le Gonilélé (ou NGoni lélé) est une harpe-luth ouest-africaine revisitée en version voyage par Joris Feuillâtre, de La Maison du Ngoni. Caisse en calebasse, manche en bois noble, cordes accordées en gamme pentatonique : il incarne l’alliance du masculin et du féminin, connectée au divin. Un instrument intuitif, méditatif et profond, accessible aux débutants comme aux musiciens confirmés.',
    ambassadorTitle: 'Ambassadeur de La Maison du Ngoni',
    ambassadorText:
      'Je collabore avec Joris Feuillâtre depuis 2023. Le Gonilélé m’a accompagné dans les moments forts de ma vie : c’est tout naturellement que je représente aujourd’hui La Maison du Ngoni et que je transmets cet instrument autour de moi.',
    photosTitle: 'L’instrument en images',
    unboxingTitle: 'Découverte & déballage',
    unboxingText: 'Je te fais découvrir le Gonilélé en détail, du déballage à la prise en main.',
    videosTitle: 'Le Gonilélé joué & présenté',
    videosIntro: 'Une sélection de vidéos où je joue et présente l’instrument — clique pour ouvrir sur YouTube.',
    videoTitles: {
      extrait: 'Extrait — le Gonilélé présenté',
      uneAme: '« Une âme » — apprendre le Gonilélé',
      rappelle: '« Rappelle-moi la beauté » — au Gonilélé',
      kothbiro: '« Kothbiro » — au Gonilélé (432 Hz)',
      sonoriser: 'Sonoriser ton Gonilélé facilement',
      amplifier: 'Amplifier ton Gonilélé',
    },
    tuningTitle: 'Une grille d’accordage fournie',
    tuningText:
      'Chaque instrument est accompagné d’une grille d’accordage (gamme pentatonique, diapason 432 Hz) qui t’aide à accorder tes 10 ou 12 cordes facilement. Le fichier complet est transmis uniquement aux personnes qui achètent l’instrument.',
    pricesTitle: 'Tarifs',
    priceRows: {
      cordes10: '10 cordes — sans micro',
      cordes12: '12 cordes — micro intégré',
      housse: 'Housse (obligatoire si envoi)',
      accordeur: 'Accordeur',
      envoi: 'Envoi (France)',
    },
    priceOption: 'option',
    orderTitle: 'Commander & retrait',
    orderText:
      'Pour commander, écris-moi ou appelle-moi. Retrait sur place à Paris 20ᵉ, ou envoi en France (25 €, housse obligatoire pour l’envoi).',
    contactPhone: 'Téléphone',
    contactEmail: 'Email',
    contactPickup: 'Retrait',
    contactShipping: 'Envoi possible — France · 25 €',
    paymentTitle: 'Paiement',
    paymentText:
      'Le paiement se fait sur le compte de l’association Résonances Productions.',
    paymentIban: 'IBAN',
    paymentBic: 'BIC',
    coursesTitle: 'Envie d’apprendre avec moi ?',
    coursesText:
      'Je donne des cours particuliers de Gonilélé (et plus) en visio ou en présentiel à Paris, à prix libre à partir d’un minimum : dès {lesson60} €/h ou dès {lesson90} €/1h30 (forfait 4 cours sur 2 mois : dès {packLesson60} €/h ou {packLesson90} €/1h30).',
    coursesCta: 'Réserver un cours',
  },
  // ============================================================
  // PIEDS ATLAS (20/08/2026) — page /pieds-atlas
  //
  // 🚨 CHAQUE CHIFFRE DE CE BLOC EST RELEVÉ SUR LES FICHES OFFICIELLES ATLAS
  //    (voir l'en-tête de src/data/atlas.ts pour les trois URL et la liste de
  //    ce qu'Atlas NE dit PAS). Rien n'a été déduit ni arrondi. Si un chiffre
  //    change ici, il doit changer dans `atlasSpecs` — et inversement.
  //
  // ⚠️ DAVID N'A PAS ENCORE REÇU LES PIEDS (ils arrivent en démonstration).
  //    Donc : AUCUN avis d'usage, aucun « je les ai testés », aucun ressenti
  //    sonore. On présente ce que le produit FAIT, et on annonce que le test
  //    arrive. Ne pas « réchauffer » ces textes avec une expérience qui n'a
  //    pas eu lieu — ça se verrait.
  //
  // ⚠️ AUCUNE PROMESSE ACOUSTIQUE. Atlas n'annonce nulle part que le pied
  //    améliore le son, et un avis client de leur propre page dit le
  //    contraire. Ne pas écrire « le son s'ouvre », « ça résonne mieux »…
  // ============================================================
  atlas: {
    title: 'Pieds de handpan Atlas — Atlas Pro & Atlas All | David Lesage',
    description:
      'Les trépieds magnétiques Atlas pour handpan, fabriqués en Italie : Atlas Pro en aluminium (250 €) et Atlas All en bois (270 €), −10 % avec le code DAVID-ATLAS. Caractéristiques, photos et essai à Paris avec David Lesage, partenaire de la marque.',
    back: '← Retour à la boutique',
    eyebrow: 'Partenaire · Atlas Handpan',
    // Légendes du diptyque du hero : elles disent ce que MONTRE l'image
    // (deux hauteurs), pas seulement ce qu'est le produit.
    heroProCaption: 'Aluminium — le même pied, déployé et replié',
    heroAllCaption: 'Bois — sans puis avec ses rallonges',
    heightCm: '{n} cm',
    heroTitle: 'Les pieds Atlas',
    heroLead:
      'Atlas fabrique en Italie des trépieds pour handpan. L’instrument n’est ni vissé ni sanglé : il se pose sur un disque flottant tenu par des aimants. Je suis partenaire de la marque, et les deux modèles sont au showroom — l’Atlas Pro et l’Atlas All.',
    ctaModels: 'Voir les deux modèles',
    // 🎯 L'ACTION PRINCIPALE DE TOUTE LA PAGE (20/08/2026, cap de David).
    //    Avant : les boutons principaux envoyaient sur les fiches d'Atlas.
    //    Maintenant : l'essai au showroom est le bouton plein, l'achat en ligne
    //    est le lien discret. Ne pas ré-inverser sans une demande de David.
    ctaTry: 'Venir les essayer au showroom',
    ctaTryModel: 'L’essayer au showroom',
    heroTryNote:
      'Les deux modèles sont au showroom, à Paris 20ᵉ, avec les handpans. Tu poses un instrument dessus, tu règles la hauteur, tu joues — et tu sais.',

    whyTitle: 'Ce qu’Atlas fait différemment',
    whyText:
      'Ce qui distingue Atlas, c’est la fixation. L’instrument n’est ni vissé ni sanglé : il se pose sur un disque flottant tenu par huit aimants anti-rayures. Au showroom, mes handpans sont déjà sur trépieds — c’est ce qui permet de les faire passer de main en main sans les reposer à chaque fois.',
    whyPoints: [
      {
        // ✅ CORRIGÉ le 20/08/2026 : la FAQ d'Atlas annonce TROIS positions pour
        // la gamme en bois (« on your lap, seated, or standing »). L'Atlas Pro,
        // lui, n'est annoncé que pour deux — l'asymétrie est volontaire et sourcée.
        t: 'Sur les genoux, assis, debout',
        d: 'Atlas annonce trois positions de jeu pour sa gamme en bois : l’instrument sur les genoux, assis sur une chaise, ou debout. L’Atlas Pro, lui, est annoncé pour deux — assis et debout.',
      },
      {
        // ✅ CORRIGÉ le 20/08/2026 : la FAQ répond « The magnets scratch? » par
        // « No, the 8 magnets are safely covered and placed under the spots where
        // the handpan touches the Atlas body. » L'info existe, elle répond à une
        // vraie objection d'acheteur — donc elle est écrite.
        t: 'Une fixation magnétique',
        d: 'Le handpan repose sur un disque flottant à huit aimants. Atlas précise qu’ils sont protégés et placés sous les points où l’instrument touche le support : rien ne vient pincer, serrer ni frotter le métal.',
      },
      {
        t: 'Fabriqué en Italie',
        d: 'Atlas est une petite maison italienne, basée à Conegliano en Vénétie. Les deux pieds y sont conçus et fabriqués.',
      },
    ],

    // ── LES TROIS QUESTIONS QU'ON SE POSE AVANT DE COMMANDER (20/08/2026) ────
    // Ajoutées après lecture de la page d'un autre ambassadeur d'Atlas : elles
    // répondent à des objections réelles d'acheteur qui manquaient ici.
    // 🚨 CHAQUE PHRASE EST SOURCÉE et ATTRIBUÉE (FAQ officielle d'Atlas,
    //    /pages/discover-all-features, relevée le 20/08/2026) — voir le bloc
    //    « CE QU'ATLAS CONFIRME » de src/data/atlas.ts. L'attribution reste :
    //    ce sont des CHIFFRES ET GARANTIES du fabricant (compatibilité, retour
    //    sous 14 jours), pas des choses que David pourrait constater en jouant.
    //    Depuis le 01/09/2026 il a essayé les pieds, mais il n'a pas dit un mot
    //    de son ressenti : garder « Atlas annonce / Atlas indique ».
    solutionFacts: [
      {
        t: 'Compatible avec ton handpan',
        d: 'Atlas annonce un support conçu pour tous les handpans et testé avec de nombreux fabricants, et des aimants compatibles acier nitruré, inox et Ember Steel.',
      },
      {
        t: 'Ça ne bascule pas, et ça se rattrape',
        d: 'Atlas indique une goupille de sécurité anti-basculement, un collier de centrage en caoutchouc amovible, et des pieds réglables par vissage — de quoi rattraper un sol qui n’est pas plat.',
      },
      {
        t: 'Quatorze jours pour changer d’avis',
        d: 'Atlas annonce le retour gratuit sous quatorze jours, l’étiquette de renvoi étant fournie dans le carton. Et si tu peux passer au showroom, tu auras tranché avant même de commander.',
      },
    ],

    // ── 🎤 LE RÉCIT DE DAVID — « je joue debout » (20/08/2026) ───────────────
    //
    // ✅ CETTE SECTION EST LA SEULE DE LA PAGE OÙ DAVID PARLE EN SON NOM PLEIN.
    //    C'est de l'expérience RÉELLEMENT VÉCUE : des années de scène debout,
    //    quatre pieds différents essayés. Il n'a donc PAS à s'excuser ni à se
    //    justifier ici — registre : conviction assumée. Ne pas réintroduire de
    //    formules défensives (« je préfère ne pas me prononcer », « un avis que
    //    je n'ai pas encore »…) : elles affaiblissent une parole qui fait
    //    autorité, et David l'a explicitement demandé.
    //
    // ✅ RÈGLE LEVÉE LE 01/09/2026 — DAVID A REÇU ET ESSAYÉ LES PIEDS.
    //    Jusqu'ici, une règle ferme interdisait de laisser entendre qu'il avait
    //    déjà utilisé les pieds Atlas : il ne les avait pas reçus, et toute la
    //    page a été rédigée sous cette contrainte (d'où sa prudence, qui reste
    //    lisible partout). Les faits ont changé : colis ATLAS SRLS livré le
    //    26/08/2026 à 10h37, et David a filmé une vidéo de démonstration
    //    (`atlasDemoVideoId`) où on le voit jouer sur un pied Atlas.
    //    Ses mots (01/09/2026) : « J'ai essayé les pieds Atlas oui, et j'ai
    //    fait une vidéo de démo aujourd'hui. »
    //
    // 🚨 CE QUE LA LEVÉE N'AUTORISE PAS, ET C'EST L'ESSENTIEL : il a dit qu'il
    //    les a ESSAYÉS et FILMÉS — il n'a PAS encore raconté ce qu'il en pense.
    //    Donc toujours interdit tant qu'il n'a pas écrit ses propres mots :
    //    « ils sont stables », « le montage prend deux minutes », « le bois
    //    vieillit bien », tout détail sensoriel (poids ressenti, bruit du
    //    réglage, tenue sous les mains, comparaison de stabilité vécue) et tout
    //    verdict entre les deux modèles. Retirer une fausse limite n'autorise
    //    pas à ajouter une promesse. Les emplacements où son témoignage aura sa
    //    place sont marqués « TÉMOIGNAGE DE DAVID — EN ATTENTE DE SES MOTS »
    //    dans AtlasPage.astro.
    //
    // 🚨 LES CONCURRENTS SONT NOMMÉS : tout est au TÉMOIGNAGE PERSONNEL
    //    (« mon S Pan », « le mien »), jamais en jugement général sur le
    //    produit. Sur une page où David touche une commission pour un produit
    //    concurrent, un jugement général serait qualifiable de DÉNIGREMENT
    //    (concurrence déloyale). Ce n'est pas du confort de style : c'est ce
    //    qui le protège. Ne jamais transformer « la pièce de mon S Pan a
    //    cassé » en « le S Pan est fragile ». Aucune comparaison de prix.
    //    Jacomina Kistemaker : David n'en dit aucun mal — ne rien lui inventer.
    storyEyebrow: 'Mon expérience',
    storyTitle: 'Pourquoi je joue debout',
    storyIntro:
      'Depuis que je joue du handpan, j’ai toujours joué debout. D’abord parce que je suis chanteur, et que c’est pour moi la meilleure position pour chanter librement. Ensuite parce que je suis multi-instrumentiste : j’ai une pédale de kick électronique au pied et plusieurs instruments autour de moi. Et parce que c’est, de loin, la posture la plus équilibrante pour le corps. Un pied de handpan n’est donc pas un accessoire dans mon métier : c’est ce qui rend ma façon de jouer possible.',
    storyVoiceTitle: 'Deux handpans, un kick, un N’Goni, une calebasse — et je chante',
    storyVoiceText:
      'C’est le dispositif que j’emmène sur scène, et c’est celui de mon audition à l’aveugle de The Voice. Tout est debout, tout est à portée de main, et rien ne tient si les instruments ne sont pas à la bonne hauteur. C’est très concret : quelques centimètres de trop et je ne chante plus juste, quelques centimètres de moins et je ne peux plus atteindre mes basses.',
    storyVoiceCta: 'Voir mon parcours',
    storyStandsTitle: 'Les pieds que j’ai usés avant Atlas',
    storyStandsIntro:
      'J’en ai essayé plusieurs, et j’ai fini par les user pour de bon. Je parle ici de MES exemplaires et de MON usage — la scène, les déplacements, plusieurs dizaines de dates par an :',
    storyStands: [
      {
        t: 'Jacomina Kistemaker',
        d: 'J’ai deux de ses modèles. C’est une fabricante que je respecte, et ses pieds m’ont accompagné longtemps.',
      },
      {
        t: 'Meinl',
        d: 'Le mien est solide, vraiment. Mais il est trop lourd pour que je le transporte : quand je pars jouer, c’est un critère qui décide de tout.',
      },
      {
        t: 'S Pan',
        d: 'C’est mon choix jusqu’à aujourd’hui, et il a de vraies qualités : léger, facile à transporter. Sur le mien, ce sont les systèmes de glissement et les pièces imprimées en 3D qui ont fini par lâcher — l’une d’elles a cassé avec le temps. Je me suis aussi demandé si le principe de la ventouse n’absorbait pas une partie de la vibration : c’est une question que je me pose, pas une mesure que j’ai faite.',
      },
    ],
    // ── LES TROIS ÉTAPES DU RÉCIT (20/08/2026) ──────────────────────────────
    // La page est un tunnel : mon expérience → le problème → la solution →
    // viens l'essayer. Ces trois surtitres sont ce qui rend la marche visible.
    problemEyebrow: 'Le problème',
    solutionEyebrow: 'La solution',
    tryEyebrow: 'La suite',
    storyConclusionTitle: 'Pourquoi Atlas, maintenant',
    storyConclusion:
      'Au vu de tout ce que j’ai essayé, c’est le premier concept qui répond à chacun des problèmes que j’ai rencontrés : une fixation magnétique au lieu d’une ventouse, un Atlas Pro entièrement en aluminium — jambes télescopiques comprises — et 1,8 kg qui partent dans leur sac. Je suis convaincu. Les deux pieds sont arrivés le 26 août 2026, et je les ai essayés.',
    storyBridge:
      'Et il y a une ironie que j’aime bien : le même pied ouvre la posture inverse de la mienne. Sa tête permet de jouer assis, sans poser l’instrument sur les jambes — une posture que je n’ai jamais pratiquée.',
    storyBridgeCta: 'La tête du pied',
    // 🖼️ LÉGENDES VISIBLES des photos de la section #debout (pas des `alt`).
    //    Elles disent ce que la photo PROUVE, pas ce qu'elle montre.
    // 🚨 storyFestivalCaption : la marque des pieds n'y est PAS nommée, et ne
    //    doit jamais l'être — voir le commentaire de `alt.stageFestival`.
    // 🖼️ PHOTO DU SHOWROOM DANS #debout (20/08/2026, photo choisie par David :
    //    « cette photo avec les 2 Yishama sur pied est aussi intéressante »).
    //    ♻️ Fichier RÉUTILISÉ TEL QUEL : /images/prod-muling-10.jpg (1200×675),
    //       il sert déjà sur /micro-muling. Ni copie, ni ré-encodage.
    //    POURQUOI #debout ET PAS #probleme : #probleme nomme les fabricants des
    //    pieds que David a usés ; y poser une photo des pieds qu'il utilise
    //    AUJOURD'HUI, c'est le dénigrement que toute la page évite (même
    //    raisonnement que pour la photo de #essayer). Et pas #solution non plus :
    //    les pieds visibles ici ne sont PAS des Atlas, la section « Pourquoi
    //    Atlas » les ferait lire comme tels.
    //    CE QU'ELLE DÉMONTRE ICI : la photo de scène juste au-dessus prouve le
    //    jeu debout EN CONCERT ; celle-ci prouve que ce n'est pas une posture de
    //    scène — dans sa propre pièce aussi, les instruments vivent montés sur
    //    pieds, à hauteur de jeu.
    // 🚨 AUCUNE MARQUE DE PIED N'EST NOMMÉE, et rien ne laisse entendre que des
    //    Atlas sont sur la photo (ils ne sont pas arrivés).
    storyShowroomCaption:
      'Au showroom, c’est pareil : mes deux handpans acoustiques Yishama restent montés sur leurs pieds, à hauteur de jeu, prêts à être joués. Un pied de handpan n’est pas un accessoire qu’on sort pour les concerts — c’est ce sur quoi l’instrument vit.',
    storyPlateauCaption:
      'Mon plateau installé, avant un concert dans une salle en Suisse. Un pied de handpan ne vit jamais seul : il tient au milieu de tout le reste, et c’est lui qui fixe la hauteur de tout.',
    // 🔗 MAILLAGE : le jeton {yishama} devient un lien vers /yishama (ou
    //    /en/yishama) — il est remplacé par `mesh()` dans AtlasPage.astro, la
    //    légende est donc rendue en `set:html`. Ne PAS écrire d'URL ici.
    //    David, 20/08/2026 : « fais en sorte que le mot Yishama renvoie vers la
    //    page de mon site dédiée, pour faire un maillage ». Les handpans SONT
    //    des Yishama : les nommer est un fait, pas un ajout commercial.
    storyFestivalCaption:
      'Everness Festival, Hongrie : debout derrière mes deux handpans acoustiques {yishama} — sur les pieds que j’utilisais alors.',
    storyStandsPhotoCaption:
      'Mon dispositif de scène vu de près : trois instruments, trois pieds différents, et autant de hauteurs à régler avant de jouer.',

    partnerTitle: 'Pourquoi j’en parle maintenant',
    partnerText:
      'Le partenariat avec Atlas vient d’être validé : je suis désormais affilié à la marque, et ils m’ont envoyé deux pieds de démonstration pour mes rencontres. Tant que rien n’était signé, je préférais ne rien annoncer ici — c’est fait, donc j’en parle.',
    // 🗑️ 21/10/2026 — la note « Mon lien de suivi n'est pas encore en place… »
    //    (`affiliateNote`) a été SUPPRIMÉE à la demande de David : c'était faux,
    //    le suivi passe par le code DAVID-ATLAS, qui fonctionne.

    // ── 🗑️ RETIRÉES DE LA PAGE LE 20/08/2026 — DÉCISION EXPLICITE DE DAVID ──
    //    Ces deux clés ne sont PLUS AFFICHÉES : la carte « Ce que je vérifierai
    //    devant vous » a été supprimée d'AtlasPage.astro. Ses mots :
    //      « personne ne va vraiment aller sur mon site d'ici que j'aie reçu
    //        les pieds, donc supprime cette phrase, ça n'a aucun sens. Je
    //        prends cette responsabilité. J'anticipe, j'ai confiance, je suis
    //        engagé. […] je n'ai pas besoin d'avoir toutes les garanties pour
    //        me lancer. »
    //    Les clés sont CONSERVÉES (aucune clé i18n n'est supprimée sans accord)
    //    et le texte reste ici, prêt à être remis en une ligne si David change
    //    d'avis. Ne pas les réutiliser ailleurs sans le lui demander.
    // 🕰️ HISTOIRE : ces clés ont été écrites quand David n'avait pas encore les
    //    pieds (« Je les reçois dans quelques jours »). Elles sont donc PÉRIMÉES
    //    depuis le 26/08/2026 (livraison) et la levée de la règle le 01/09/2026.
    //    Elles restent ici, non affichées, comme trace : si David veut un jour
    //    une carte de ce genre, il faudra la RÉÉCRIRE, pas la rallumer.
    // 🚨 CE QUI RESTE INTERDIT malgré la levée : écrire son ressenti à sa place
    //    (stabilité, montage, tenue, comparaison des deux modèles). Il a dit
    //    qu'il les avait essayés et filmés, rien de plus.
    testTitle: 'Ce que je vérifierai devant vous',
    testText:
      'Je les reçois dans quelques jours. Ce que j’avance sur cette page, je l’avance en connaissance de cause : j’ai usé quatre pieds différents sur scène, et je sais exactement ce que je cherche. Ce que je n’ai pas encore, c’est le terrain — alors dès que les deux pieds sont au showroom, je filme ma propre démonstration, je la mets ici, et je vous dis ce que ça donne.',
    // 🎬 LA VIDÉO EXISTE DEPUIS LE 01/09/2026 (`atlasDemoVideoId`). Elle est
    //    affichée EN DÉBUT DE PAGE, juste après le hero — plus aucun cadre
    //    « À venir » nulle part.
    // `videoSectionTitle` = le sur-titre de la bande ; `videoTitle` = le titre
    //    affiché au-dessus du lecteur ET l'intitulé lu par les lecteurs d'écran.
    // 🚨 CE N'EST PAS LE TITRE YOUTUBE RECOPIÉ. Le titre officiel de la vidéo
    //    (« Pourquoi jouer du #handpan Debout ? Je prend mon pied avec #Atlas &
    //    @yishama_official ») est plein de hashtags et de mentions : illisible
    //    dans une page. Ce qui est écrit ici en garde le SUJET exact — la
    //    question « pourquoi debout », et le fait qu'Atlas y est nommé par
    //    David lui-même — sans rien ajouter sur ce que la vidéo montrerait.
    // 🚨 `videoNote` NE DÉCRIT PAS le contenu de la vidéo et ne promet plus
    //    rien : il dit seulement d'où elle vient (la chaîne de David). Ne pas y
    //    remettre une promesse datée, ni un jugement d'usage sur les pieds.
    videoSectionTitle: 'La démonstration en vidéo',
    videoTitle: 'Pourquoi jouer du handpan debout — ma vidéo, avec Atlas',
    // ⚠️ Clé CONSERVÉE mais PLUS AFFICHÉE (le cadre « À venir » a disparu le
    //    01/09/2026). Ne pas la supprimer : elle resert si une autre vidéo est
    //    un jour annoncée avant d'exister.
    videoSoon: 'À venir',
    videoNote: 'Ma propre vidéo, publiée sur ma chaîne YouTube.',
    // 🅓 SA PAROLE — source : transcription de la vidéo YouTube, relevée le
    //    06/09/2026 (audits/2026-09-06-atlas-transcription-youtube.md).
    //    VERBATIM choisi par David lui-même. On ne reformule pas, on ne coupe
    //    qu'avec […]. Le `lead` est du texte de page, jamais de la citation.
    videoDavidQuote:
      'J’ai investi dans tous les pieds ou presque tous les pieds de handpan et je vais t’expliquer pourquoi aujourd’hui je prends mon pied avec Atlas.',
    videoDavidSource: 'David Lesage, dans sa vidéo YouTube',

    modelsTitle: 'Deux modèles',
    modelsIntro:
      'Les deux font le même travail — tenir le handpan sur un disque magnétique flottant. Ils ne le font pas avec les mêmes matériaux, ni sur la même plage de hauteur. Voici ce qu’annonce le fabricant, sans rien ajouter.',
    // 🅓 SA PAROLE SUR LE MODÈLE PRO — source : transcription de la vidéo
    //    YouTube, 06/09/2026. C'est une DESCRIPTION du Pro choisie par David,
    //    pas une préférence : le chapeau (`modelsDavidLead`) le dit, et les
    //    deux colonnes restent de poids égal (le bloc est au-dessus d'elles).
    modelsDavidLead: 'À propos du modèle Pro, dans sa vidéo :',
    modelsDavidQuote:
      'Alors, je sais pas ce qu’il a de beaucoup plus pro, si ce n’est qu’il est hyper design en aluminium, qu’il se monte trois fois plus vite. Donc oui, c’est beaucoup plus pro et beaucoup plus léger, avec des matériaux de qualité qui tiennent dans le temps. Ultra rapide, beaucoup plus fin, facile à transporter, à ranger. Le concept est exactement le même que le premier.',
    modelsDavidSource: 'David Lesage, dans sa vidéo YouTube',
    // 🅓 Et ce qu'il AJOUTE, à l'écrit, le 06/09/2026 (pas dans la vidéo) : sa
    //    préférence assumée + le seul défaut du Pro. Mots de David, orthographe
    //    seule corrigée. Ne pas reformuler.
    modelsDavidTodayLead: 'Et aujourd’hui, à l’écrit :',
    modelsDavidTodayQuote:
      'Le Pro a un défaut : la tête en bois n’est pas proposée, ni en option ni avec, et c’est son seul défaut, mais il faut le noter. Mais je préfère quand même le Pro. Du coup on ne peut pas utiliser la tête seule pour jouer assis, alors que la version bois oui, mais plus longue à monter, plus volumineuse à transporter et moins réglable.',
    modelsDavidTodaySource: 'David Lesage, 6 septembre 2026',
    // Libellés des lignes de caractéristiques. Les valeurs de PRIX, HAUTEUR et
    // POIDS sont construites par la page depuis `atlasPrices` / `atlasSpecs`
    // (src/data/atlas.ts) : impossible que le FR et l'EN affichent deux nombres
    // différents. Les autres valeurs (matériaux, fixation, positions) sont des
    // phrases traduites ci-dessous — si l'une contient un nombre (« 8 aimants »,
    // « 41 cm »), il doit rester identique à celui d'`atlasSpecs`.
    specs: {
      price: 'Prix annoncé',
      height: 'Hauteur',
      weight: 'Poids',
      material: 'Matériaux',
      mount: 'Fixation',
      positions: 'Positions de jeu',
      bag: 'Transport',
      body: 'Tête Atlas Body',
      bodyOption: 'Tête Atlas Body',
    },
    heightValue: 'de {min} cm à {max} cm',
    weightValue: '{w} kg',
    // {date} est remplacé par la page depuis `ATLAS_PRICES_READ_AT`.
    priceNote: 'Prix publics TTC relevés sur le site d’Atlas le {date}. Le prix qui fait foi reste celui affiché chez Atlas au moment de ta commande — frais de port en plus.',
    priceRegular: 'prix habituel',
    // ── 🎟️ LE CODE, RENDU VISIBLE (20/10/2026, demande de David) ──────────
    // {pct} et {code} sont remplacés par la page depuis src/data/atlas.ts
    // (`ATLAS_DISCOUNT_PCT`, `ATLAS_DISCOUNT_CODE`). {pro} / {all} = « Atlas
    // Pro 250 € » etc., construits depuis `atlasPrices`.
    // ✅ 21/10/2026 : prix avec le code vérifiés par David dans le panier Atlas
    //    (« économie de 25 € sur le pied Pro, −27 € sur le pied All »). {now},
    //    {was}, {save} sont CALCULÉS par la page (`atlasWithCode`), jamais écrits.
    publicPrice: 'prix public',
    codeBadge: '{now} avec mon code',
    heroCodeTitle: 'Mon code chez Atlas : −{pct} %',
    heroCodePrices: 'Avec le code : {pro} · {all}',
    // 🛒 Le bouton « Acheter » (David, 21/10/2026) : un clic COPIE le code puis
    //    OUVRE Atlas dans un nouvel onglet. `buyHint` est affiché sous le bouton
    //    et remplacé par `buyCopied` après le clic (annoncé aux lecteurs d'écran).
    buyCta: 'Acheter chez Atlas avec −{pct} % →',
    buyHint: 'Le bouton copie le code, puis ouvre le site d’Atlas dans un nouvel onglet.',
    buyCopied: 'Code {code} copié ✓ — colle-le au moment du paiement chez Atlas.',
    savingLine: '{name} : {was} → {now} avec le code ({save})',
    heroCodeText: 'Valable sur tous les produits Atlas, Atlas Body compris. Saisis-le au moment du paiement, sur le site d’Atlas.',
    codeReminder: 'Au moment du paiement sur le site d’Atlas, saisis mon code {code} : −{pct} %.',
    bodyCodeReminder: 'Mon code {code} marche aussi sur l’Atlas Body : −{pct} % au paiement sur le site d’Atlas.',
    pro: {
      name: 'Atlas Pro',
      tagline: 'Aluminium, télescopique, sac fourni',
      text:
        'Le modèle en aluminium. Ses trois pieds télescopiques se règlent en continu et indépendamment les uns des autres, un système d’ouverture rapide permet de le monter et de le replier en quelques secondes, et la structure se referme sur elle-même pour le transport. Atlas annonce 1,8 kg, et le sac Atlas Bag est fourni avec.',
      material: 'Aluminium léger, pieds télescopiques',
      mount: 'Disque flottant, 8 aimants anti-rayures',
      positions: 'Assis ou debout, réglage en continu',
      bag: 'Sac de transport Atlas Bag inclus',
      body: 'Partie bois non comprise',
    },
    all: {
      name: 'Atlas All',
      tagline: 'Bois, modulable par rallonges',
      text:
        'Le modèle en bois. Son corps principal est imprimé en 3D et repose sur une base en bois munie d’une pointe anti-basculement. Les pieds font 41 cm et chacun se termine par une vis qui règle l’angle jusqu’à 10 cm. En vissant une rallonge de 41 cm sur chacun des trois pieds, on passe de la position assise à la position debout.',
      material: 'Corps imprimé en 3D ; base, rallonges et pieds en bois',
      mount: 'Disque flottant, 8 aimants anti-rayures',
      positions: 'Sur les genoux, assis (sans rallonges) ou debout (avec rallonges)',
      body: 'Incluse — c’est la pièce de base de la gamme',
      // 🚧 Pas de ligne « Poids » ni « Transport » pour l'Atlas All : Atlas ne
      //    donne NI son poids, NI l'essence du bois, NI l'existence d'un sac
      //    pour ce modèle (le sac n'est explicitement inclus qu'avec le Pro).
      //    Ne pas remplir ces lignes tant qu'Atlas ne l'a pas confirmé.
    },


    // ── 🪑 LA TÊTE DU PIED — « on achète plus qu'un pied » (20/08/2026) ──────
    // Ajouté à la demande de David : l'argument manquait complètement.
    //
    // 🚨 TOUT CE BLOC RESTE ATTRIBUÉ À ATLAS. David a reçu les pieds le
    //    26/08/2026 et les a essayés (règle levée le 01/09/2026), mais il n'a
    //    RIEN dit de ce qu'il entend. Les tournures « Atlas écrit / Atlas
    //    annonce / c'est ce que la conception vise » ne sont pas de la prudence
    //    décorative : elles séparent une information rapportée d'un ressenti
    //    qu'on écrirait à sa place. Elles ne tombent que le jour où David
    //    écrit lui-même ce qu'il a entendu.
    //
    // 🚨 L'INCLUSION EST LE POINT LE PLUS DANGEREUX DE LA PAGE.
    //    Le Body est INCLUS dans l'Atlas All (pièce de base de la gamme bois),
    //    et Atlas n'annonce RIEN DE TEL pour l'Atlas Pro (ligne aluminium
    //    distincte, deux positions seulement). Écrire « inclus » pour le Pro
    //    ferait passer David pour un menteur auprès d'un partenaire tout neuf.
    //    Source complète : `ATLAS_BODY_STATUS` dans src/data/atlas.ts.
    headEyebrow: 'La tête du pied',
    headTitle: 'Un pied — mais pas seulement un pied',
    headIntro:
      'La partie haute du support, celle qu’Atlas appelle l’Atlas Body, n’est pas qu’une pièce à visser sur des jambes. Serrée entre les cuisses, elle tient le handpan au-dessus de toi pendant que tu joues assis sur une chaise ou un canapé — sans pieds, sans trépied, et sans poser l’instrument sur tes jambes.',
    headPoints: [
      {
        t: 'L’instrument ne repose plus sur toi',
        d: 'C’est la tête qui porte le handpan, pas tes cuisses. Atlas annonce trois positions de jeu pour sa gamme en bois : sur les genoux, assis, debout.',
      },
      {
        t: 'Les notes du dessous restent accessibles',
        d: 'L’instrument est décollé de ton corps. Atlas met en avant qu’on n’est plus gêné pour atteindre les notes — ce qui compte surtout si ton handpan a des notes en dessous.',
      },
      {
        t: 'Une tête ajourée',
        d: 'La couronne est creuse et ouverte. Atlas explique que cette forme creuse laisse le son circuler sans obstacle.',
      },
    ],
    headAcousticTitle: 'Ce qu’Atlas dit du son',
    headAcousticText:
      'Atlas écrit que son support « est né de la quête d’un meilleur son », qu’il « n’absorbe pas les vibrations et augmente la résonance », et que « sa forme creuse permet au son de circuler sans obstacles ». Sur la tête seule, ils ajoutent qu’elle améliore le contrôle de l’instrument « sans entraver les vibrations ».',
    // La séparation des voix RESTE (c'est Atlas qui parle du son, pas David),
    // mais sans formule d'excuse : il annonce simplement qu'il tranchera.
    // ⏳ « Les pieds arrivent dans quelques jours » retiré le 20/08/2026 : même
    //    raison que la carte supprimée plus haut — une échéance datée devient
    //    fausse toute seule. La SÉPARATION DES VOIX, elle, ne bouge pas : c'est
    //    Atlas qui parle du son, pas David, et il annonce qu'il tranchera.
    headAcousticNote:
      'Ce sont leurs mots, pas les miens : sur le son, je ne reprends l’affirmation de personne sans l’avoir entendue. Ce que j’en dis, moi, c’est dans ma vidéo — le voici.',
    // 🅓 SA PAROLE SUR LE SON — source : transcription de la vidéo YouTube,
    //    06/09/2026. DEUX phrases juxtaposées dans cet ordre, sans mot ajouté
    //    entre elles : la 1re parle de son ANCIEN pied à ventouses, la 2e de la
    //    tête Atlas. Le chapeau (`headAcousticDavidLead`) situe, hors citation.
    //    ⛔ Il ne livre AUCUN jugement d'écoute comparé sur Atlas : ne jamais
    //       en ajouter un (« la résonance est plus longue »…).
    headAcousticDavidLead: 'Sur son ancien pied à ventouses, puis sur la tête Atlas :',
    headAcousticDavidQuote1:
      'Ce système de suction, il a un défaut, c’est qu’il absorbe les vibrations du handpan et ça c’est pas top parce que ça veut dire qu’on va perdre le son du pan, en tout cas une partie du son.',
    headAcousticDavidQuote2:
      'Le fait qu’elle ait des trous, bah c’est hyper important parce que ça veut dire que du coup le son du handpan va pouvoir s’échapper.',
    headAcousticDavidSource: 'David Lesage, dans sa vidéo YouTube',
    headIncludedTitle: 'Incluse, ou à acheter en plus ?',
    headIncluded: [
      {
        t: 'Atlas All — incluse',
        d: 'La gamme en bois est modulaire : la tête est la pièce de base, on y visse les pieds pour obtenir l’Atlas Short, puis les rallonges pour l’Atlas All. En prenant l’Atlas All, tu as bien les trois positions.',
      },
      {
        t: 'Atlas Pro — la partie bois n’est pas comprise',
        d: 'Marco Agri, le créateur d’Atlas, me l’a confirmé directement : « atlas pro doesn’t come with the wood part ». Le Pro se règle de la position assise à la position debout, mais il n’embarque pas la tête en bois, celle qui sert au jeu sur les genoux. Autant le savoir avant de commander qu’à l’ouverture du carton.',
      },
      {
        t: 'Atlas Body — la tête seule',
        d: 'Atlas la référence aussi séparément (165 €). C’est ce qu’on regarde quand on ne veut que le jeu sur les genoux, ou quand on veut faire évoluer une gamme bois : le kit pieds + rallonges (105 €) la transforme en Atlas Short, puis en Atlas All.',
      },
    ],
    // ── 🚧 SECTION SUSCEPTIBLE D'ÉVOLUER — VÉRIFIER AVANT PUBLICATION ───────
    //    David a signalé à Marco Agri qu'un possesseur d'Atlas Pro qui achète
    //    un Atlas Body se retrouverait avec des pièces en double. Marco y
    //    réfléchit et pourrait faire évoluer l'offre (partie bois seule, ou
    //    pack Pro + bois).
    //    ⛔️ CETTE DISCUSSION EST PRIVÉE ET EN COURS : ne JAMAIS écrire sur la
    //       page la moindre critique du découpage de la gamme (« mal découpée »,
    //       « il manque un pack », la remarque sur les doublons). Le partenariat
    //       a deux jours, et la page décrirait une stratégie au lieu de décrire
    //       un produit. Elle serait aussi périmée dès la réponse de Marco.
    //    ⛔️ NE PAS PRÉSENTER l'achat d'un Atlas Body comme LE complément d'un
    //       Pro : ce serait recommander de payer des doublons. Ce qui est dit,
    //       c'est ce qui est vrai et utile : les pièces sont compatibles, donc
    //       qui possède DÉJÀ un All/Short réutilise sa partie bois sur un Pro.
    //    ✅ RÉDIGÉ POUR SURVIVRE À UN CHANGEMENT D'OFFRE : « aujourd'hui »,
    //       « à ce jour ». Si Atlas sort un pack, le texte devient incomplet,
    //       jamais faux. À revérifier sur atlashandpan.com + réponse de Marco.
    //
    // ── ✅ SOURCE DE PREMIÈRE MAIN — Marco Agri, créateur d'Atlas (20/08/2026)
    //    Message direct à David. C'est CE QU'IL A ÉCRIT, mot pour mot :
    //      « you would need also the wood part, you can have it with atlas
    //        body, or with your previous all or short. all parts are fully
    //        compatible with the others. but atlas pro doesn't come with the
    //        wood part. »
    //    ⚠️ NE RIEN EXTRAPOLER AU-DELÀ DE CES TROIS PHRASES. Marco ne dit rien
    //       du montage, du temps de bascule, ni de la stabilité de la
    //       combinaison Pro + Body. Ne pas l'inventer.
    headCompatTitle: 'Toutes les pièces sont compatibles entre elles',
    headCompatText:
      'C’est l’autre chose que Marco Agri m’a confirmée : « all parts are fully compatible with the others ». La conséquence la plus utile : si tu possèdes déjà un Atlas All ou un Atlas Short, tu as déjà la partie bois — elle se remonte telle quelle sur un Atlas Pro, rien n’est perdu. Et si tu pars de zéro en voulant les trois positions d’emblée, c’est l’Atlas All qui les donne aujourd’hui.',
    headCompatSource: 'Marco Agri, créateur d’Atlas — message du 20 août 2026',

    buyTitle: 'Où les commander',
    buyText:
      'La commande se fait sur le site d’Atlas. Ils annoncent environ 12 € de frais de port pour l’Europe, et le retour est gratuit sous 14 jours, avec l’étiquette de renvoi fournie dans le carton.',
    buyNote:
      'Le délai de livraison et la durée de garantie ne sont pas précisés sur leur site : demande-les-leur avant de commander, ou écris-moi et je pose la question pour toi.',

    showroomTitle: 'Les essayer avant d’acheter',
    showroomText:
      'Les deux pieds sont au showroom, à Paris 20ᵉ, avec les handpans. Tu pourras poser un instrument dessus, régler la hauteur, jouer debout, et voir lequel des deux te correspond — sans rien acheter.',
    // Les trois raisons de venir, en une ligne chacune. Elles doivent rester
    // des FAITS vérifiables sur place, jamais des promesses commerciales.
    showroomPoints: [
      'Les deux modèles côte à côte, pas deux photos',
      'Un handpan posé dessus : tu règles la hauteur toi-même, assis puis debout',
      'Sans rien acheter — tu repars avec ton avis, pas avec un carton',
    ],
    showroomAgendaCta: 'Voir les prochaines dates',

    // ── 📷 LÉGENDE DE LA PHOTO DU SHOWROOM (ajoutée le 20/08/2026) ───────────
    // 🔗 {neotone} devient un lien vers /neotone (remplacé par `mesh()` dans
    //    AtlasPage.astro). « Yishama » reste en TEXTE SIMPLE ici : il est déjà
    //    lié plus haut, dans `storyFestivalCaption`. Un lien par destination.
    // 🚨 CETTE LÉGENDE NE DIT TOUJOURS PAS que les pieds Atlas sont sur la
    //    photo : le CLICHÉ, lui, date d'avant leur arrivée. Depuis le
    //    01/09/2026 elle dit qu'ils ont pris leur place (livrés le 26/08/2026)
    //    — c'est un fait, pas une description de l'image. Ne pas aller plus
    //    loin : ne pas décrire des Atlas qu'on ne voit pas. Aucune marque de
    //    pied n'y est nommée.
    showroomPhotoCaption:
      'Le showroom installé avant une rencontre : mes deux handpans acoustiques Yishama et mes deux handpans électroniques {neotone}, chacun sur son pied — quatre instruments, quatre pieds différents. Les deux Atlas y ont depuis pris leur place, et c’est là que tu pourras les essayer.',

    // ── 🎟️ LE CODE DE RÉDUCTION — ACTIF DEPUIS LE 11/09/2026 ────────────────
    // ✅ Atlas a confirmé par mail (11/09/2026) : DAVID-ATLAS, −10 % sur tous
    //    les produits, Atlas Body compris. Le pourcentage est donc annoncé
    //    ({pct}, depuis `ATLAS_DISCOUNT_PCT`). La commission de David est dite,
    //    jamais chiffrée. Le bloc reste piloté par `ATLAS_PROMO_ACTIVE`.
    // 🏷️ Le code lui-même (`DAVID-ATLAS`, src/data/atlas.ts) a été choisi le
    //    20/08/2026 pour la même raison : il n'annonce aucun chiffre. Ne pas
    //    écrire ici de montant que le code laisserait « deviner ».
    promoTitle: 'Mon code chez Atlas',
    promoText:
      'Voici mon code : −{pct} % sur tous les produits Atlas, Atlas Body compris. Il se saisit au moment du paiement sur le site d’Atlas — que tu commandes en ligne ou après être venu les essayer au showroom.',
    promoDisclosure:
      'Ce code, c’est mon lien d’ambassadeur chez Atlas : ça ne t’ajoute rien à payer, et ça ne change rien à ce que je t’ai écrit plus haut.',

    alt: {
      // 📷 Photo du showroom (Le Nid, Paris 20ᵉ) — le MÊME fichier que celui de
      //    /showroom (`showroomPhotos.instruments`, 1800×1012). Réutilisé tel
      //    quel : ni copie ni ré-encodage.
      // 🚨 AUCUNE MARQUE DE PIED N'EST NOMMÉE ICI (même règle que
      //    `stageFestival`) : on décrit la matière et la forme, pas le
      //    fabricant. Les INSTRUMENTS, eux, sont nommés — ce sont ceux de
      //    David, et c'est ce que la photo prouve.
      // 🚨 Ne PAS y faire figurer les pieds Atlas : ils ne sont pas dessus.
      // 📷 /images/prod-muling-10.jpg — RÉUTILISÉE de /micro-muling, section
      //    #debout. Même règle : les INSTRUMENTS sont nommés, les PIEDS jamais.
      showroomYishama:
        'David Lesage au showroom du Nid, à Paris : derrière lui, deux handpans acoustiques Yishama en acier, chacun monté sur son trépied noir sur un tapis tressé, dans une grande pièce blanche aux arches éclairées et au parquet clair.',
      showroomInstruments:
        'Le showroom de David Lesage installé avant une rencontre : deux handpans électroniques Neotone à couronne lumineuse montés sur trépieds noirs près d’un kit de percussions électroniques, et deux handpans acoustiques Yishama en acier, l’un sur un trépied en bois, l’autre sur un pied métallique ; une demi-sphère de calebasse posée sur un tapis rouge au premier plan, parquet ancien, guirlandes lumineuses et rosace au mur.',
      // 📷 Photos de scène de David — HangAout 2021, dossier COM de David.
      //    Aucun public reconnaissable dessus (vérifié) : il est seul en scène.
      stageStanding:
        'David Lesage debout sur scène sous les projecteurs, derrière ses deux handpans montés sur pieds, entouré de ses stands, de ses pédales et d’une calebasse posée sur le tapis rouge.',
      stageStands:
        'Gros plan sur le dispositif de scène de David Lesage : trois handpans posés sur des pieds en bois et en métal à hauteur de mains, un pupitre et un ordinateur portable, câbles et pédales au sol.',
      // 📷 Photo de festival — David seul en scène, plein air, ses DEUX handpans
      //    acoustiques sur SES pieds d'alors. ⚠️ Ne JAMAIS nommer la marque de
      //    ces pieds dans la légende ni dans l'alt : montrer du doigt le produit
      //    d'un concurrent sur une page rémunérée à la commission, c'est du
      //    dénigrement. On dit « les pieds que j'utilisais alors », point.
      //    ⚠️ Source en 900×600 seulement : ne jamais l'afficher en grand.
      // ℹ️ LIEU DONNÉ PAR DAVID : Everness Festival, Hongrie. C'est TOUT ce
      //    qu'il a donné — ni année, ni nom de scène, ni taille du public.
      //    Ne rien ajouter autour : lui demander plutôt que de déduire.
      stageFestival:
        'David Lesage seul sur la scène du Everness Festival, en Hongrie : debout pieds nus derrière ses deux handpans acoustiques montés sur des trépieds noirs, sous des faisceaux de lumière verte et rouge, devant une grande toile tissée multicolore ; une demi-sphère de calebasse est posée au sol devant lui.',
      // 📷 Photo prise par David lui-même, avant un concert dans une salle en
      //    Suisse : son plateau installé et vide. Montre qu'un pied de handpan
      //    n'existe pas seul, il fait partie d'une installation.
      stagePlateau:
        'Le plateau de David Lesage installé et encore vide avant un concert, vu depuis sa place : un handpan posé sur un trépied noir au centre de tapis persans, une calebasse, un djembé, une pédale de kick au sol, une console de commande, deux ordinateurs portables ouverts et une enceinte de retour, face à une grande salle parquetée aux colonnes blanches.',
      allHeightLow:
        'Le trépied Atlas All en bois clair sans ses rallonges, sur fond blanc : les trois jambes courtes vissées sous la tête noire, en position basse.',
      allHeightHigh:
        'Le même trépied Atlas All en bois clair équipé de ses rallonges, sur fond blanc : les jambes sont deux fois plus longues, en position haute.',
      proTwoHeights:
        'Deux trépieds Atlas Pro côte à côte sur fond gris : celui de gauche est déployé en position haute et porte un handpan en acier, celui de droite est réglé en position basse, pieds resserrés.',
      bodySeated:
        'Une personne assise sur un canapé joue d’un handpan tenu par l’Atlas Body coincé entre ses cuisses : l’instrument est décollé de ses jambes.',
      bodySide:
        'Vue de côté du même jeu assis : le handpan repose sur la tête Atlas Body, qui le maintient au-dessus des jambes de la personne.',
      bodyAlone:
        'L’Atlas Body seul sur fond gris : la couronne noire ajourée, ses aimants ronds en couronne et sa tige de centrage en bois, posée sur sa base en bois tourné.',
      proOpen:
        'Le trépied Atlas Pro déplié sur fond blanc : couronne noire ajourée en aluminium traversée d’une tige de centrage en bois clair, et trois pieds écartés.',
      proHigh:
        'Le trépied Atlas Pro réglé en position haute, ses trois pieds télescopiques entièrement sortis.',
      proDisc:
        'Gros plan sur la tête de l’Atlas Pro : la couronne noire porte huit aimants métalliques ronds groupés par deux, et la tige de centrage en bois clair passe au milieu.',
      proLock:
        'Gros plan sur le système de blocage d’un pied télescopique de l’Atlas Pro : la bague métallique de serrage rapide.',
      proClosed:
        'L’Atlas Pro replié : les trois pieds rassemblés le long du corps, prêt à être rangé.',
      proBag:
        'L’Atlas Pro replié posé à côté de son sac de transport Atlas Bag, en toile noire marquée du logo Atlas.',
      proParts:
        'L’Atlas Pro séparé en deux parties : la tête magnétique d’un côté, le bloc des trois pieds télescopiques de l’autre.',
      allPlaying:
        'Un musicien joue debout sur un handpan posé sur le trépied Atlas All, dans un salon : les trois pieds en bois clair sont déployés en position haute.',
      allHigh:
        'Le trépied Atlas All monté avec ses rallonges, en position debout : longs pieds en bois clair et tête noire.',
      allLow:
        'Le trépied Atlas All sans ses rallonges, en position basse, celle qui sert à jouer assis.',
      allBody:
        'Le corps principal de l’Atlas All : la couronne noire ajourée et sa tige en bois, posées sur la base en bois tourné.',
      allDisc:
        'Le disque flottant de l’Atlas All vu de dessus : une couronne noire portant huit aimants ronds groupés par deux, et la tige de centrage en bois clair au milieu.',
      allScrew:
        'Deux mains vissent une rallonge en bois de l’Atlas All sur un pied, l’insert fileté métallique est visible.',
      allWood:
        'Les pièces en bois de l’Atlas All posées à plat : les pieds et les rallonges avec leurs embouts noirs.',
    },
    // 🚧 CLÉ CONSERVÉE, PLUS AFFICHÉE (20/08/2026). La photo « deux hauteurs »
    //    est passée DANS le carrousel de l'Atlas Pro (demande de David :
    //    « intègre cette photo dans le carrousel, optimise l'espace »), et un
    //    carrousel n'a pas de légende par diapositive. Ce que la photo démontre
    //    est déjà écrit deux fois ailleurs : dans `heroProCaption` (« le même
    //    pied, déployé et replié ») et dans la ligne « Hauteur » du tableau.
    //    Ne pas supprimer la clé : elle resservira telle quelle si David veut
    //    revoir une légende visible.
    heightFigureCaption:
      'Le même pied, photographié deux fois : à gauche déployé au maximum, avec un handpan dessus ; à droite replié au minimum. Toute la plage 51 → 109 cm sur une seule image.',
    photosPro: 'L’Atlas Pro en images',
    photosAll: 'L’Atlas All en images',
    carousel: { prev: 'Photo précédente', next: 'Photo suivante', photo: 'Photo', photosOf: 'Photos' },
    // Libellés de la lightbox plein écran (toutes les photos de la page s'y ouvrent).
    lightbox: { close: 'Fermer', zoom: 'Agrandir la photo' },
  },
  lessons: {
    title: 'Cours de handpan à Paris & en ligne | David Lesage',
    description: 'Now Music Academy : apprends le handpan, le rythme à la calebasse et la harpe gonilélé par les couleurs, les formes et les émotions.',
    heroEyebrow: 'Now Music Academy',
    heroTitle: 'Apprendre par une approche holistique de la musique',
    heroLead: 'Handpan, rythme à la calebasse et harpe gonilélé — par les couleurs, les formes et les émotions. En visio partout dans le monde, ou en présentiel à Paris.',
    ctaBook: 'Réserver un cours',
    ctaWorkshop: 'Voir les ateliers',
    universesEyebrow: 'Trois univers',
    universesTitle: 'Ce que tu peux apprendre avec moi',
    universes: [
      { t: 'Handpan', d: 'La méthode visuelle : couleurs, constellations et émotions rendent l’harmonie claire et mémorisable — sur handpan acoustique comme sur Neotone.', cta: 'Découvrir l’app' },
      { t: 'Rythme & Calebasse', d: 'Ma méthode Now Groove : apprends le rythme par des émoticônes visuelles, à la calebasse. Ludique, accessible à tous et profond.', cta: 'La méthode Now Groove' },
      { t: 'Harpe Gonilélé', d: 'Découvre la harpe-luth de voyage : accordage, jeu intuitif et méditatif. Transmise par moi, ambassadeur de La Maison du Ngoni.', cta: 'Découvrir le Gonilélé' },
    ],
    workshopsEyebrow: 'Ateliers de groupe',
    workshopsTitle: 'Calendrier des ateliers de rythme · calebasse',
    workshopsIntro: 'Des ateliers de rythme Now Groove en présentiel, à la calebasse, dans une ambiance conviviale et joyeuse.',
    workshopsEmpty: 'Prochaines dates en préparation — écris-moi pour être prévenu·e en priorité.',
    workshopsCta: 'Voir toutes les dates',
    workshopsContact: 'Questions & inscriptions :',
    promiseEyebrow: 'Ma promesse pédagogique',
    promiseTitle: 'La méthode visuelle, en cours',
    promiseIntro: 'J’utilise Handpan Constellation Studio en cours : couleurs, constellations d’accords et émotions rendent l’harmonie claire et mémorisable — quel que soit ton niveau, de l’enfant curieux au musicien confirmé.',
    pillars: [
      { t: 'Comprendre', d: 'Vois la structure de la musique au lieu de la subir : chaque accord devient une forme et une couleur.' },
      { t: 'Mémoriser', d: 'Tu retiens par la forme et l’émotion, pas par cœur. Les repères restent stables d’une gamme à l’autre.' },
      { t: 'Jouer & s’accompagner', d: 'Le handpan devient un vrai instrument d’accompagnement — chante sur les morceaux que tu aimes.' },
    ],
    // 📷 27/08/2026 — LA PHOTO QUI PROUVE `promiseIntro`. Jusqu'ici, « j'utilise
    //    Handpan Constellation Studio en cours » était une phrase sans image :
    //    la section n'avait que trois cartes de texte. La photo montre un COURS
    //    RÉEL — la main d'un ÉLÈVE (pas celle de David), l'app ouverte devant
    //    lui en mode Logique. C'est la première preuve du site qu'un autre que
    //    David se sert de l'application (point n°1 de la liste « photos qui
    //    manquent » du 22/08) ET le point n°4 (« un cours en situation »).
    //    ⚠️ Aucun visage sur la photo : une main et un avant-bras. Ne pas la
    //    recadrer — l'écran y affiche le nom actuel « Handpan Constellation
    //    Studio », c'est ce qui l'empêche de vieillir.
    //    `methodPhotoAlt` = accessibilité + référencement (décrire ce qu'on voit) ;
    //    `methodPhotoCaption` = la légende visible, à la première personne.
    methodPhotoAlt: 'En cours : la main d’un élève joue sur un Neotone en bois, et juste à côté l’ordinateur affiche Handpan Constellation Studio en mode Logique — le cercle des degrés en couleurs, la bulle d’explication d’un degré ouverte à l’écran.',
    methodPhotoCaption: 'En cours, je laisse le mode Logique ouvert devant l’élève : un degré à la fois, expliqué à l’écran pendant qu’il joue.',
    // Libellés de la lightbox : la photo du cours s'ouvre en plein écran.
    lightbox: { close: 'Fermer', zoom: 'Agrandir la photo' },
    formulasEyebrow: 'Formules & tarifs',
    formulasTitle: 'Choisis ton format',
    formulas: [
      { title: 'Cours particulier · 1h', price: 'dès {lesson60} €', text: 'Visio ou présentiel à Paris. Handpan, rythme à la calebasse ou gonilélé : on travaille ce qui te fait vibrer.' },
      { title: 'Cours particulier · 1h30', price: 'dès {lesson90} €', text: 'Le format idéal pour aller plus loin : harmonie, rythme, accompagnement, conseils de scène et de studio.' },
      { title: 'Atelier de groupe', price: 'Sur demande', text: 'Sessions collectives en petit comité (rythme calebasse, handpan…), dans une ambiance conviviale. Format et lieu sur demande.' },
    ],
    footnote: 'Prix libre à partir du montant indiqué. Prise de rendez-vous par email. Le présentiel à Paris est un pont naturel vers le showroom et les rencontres.',
    // Forfait 4 cours (09/10/2026) — chiffres de `lessonPackage` (src/data/site.ts).
    // 💶 20/10/2026 : prix libre à partir d'un minimum. Les montants sont des
    // JETONS (`{lesson60}`, `{pack60}`, `{packLesson60}`…) remplis au build par
    // `fillCoursePrices()` (src/lib/sessions.ts) avec les tarifs HelloAsso.
    packageTitle: 'Forfait 4 cours sur 2 mois',
    packageText: '4 cours de 1h : dès {pack60} € (soit {packLesson60} € le cours) · 4 cours de 1h30 : dès {pack90} € ({packLesson90} € le cours). Prix libre à partir de ces montants ; les 4 cours sont à utiliser sur 2 mois.',
    packageCta: 'Régler sur HelloAsso',
    faqEyebrow: 'FAQ',
    faqTitle: 'Les questions fréquentes sur les cours',
    faq: [
      { q: 'Peut-on apprendre le handpan sans solfège ?', a: 'Oui, c’est tout le principe de la méthode. L’approche visuelle — les couleurs des notes et les formes des accords — remplace le solfège pour te faire progresser vite.' },
      { q: 'Combien coûte un cours de handpan ?', a: 'Les cours sont à prix libre, à partir d’un minimum : dès {lesson60} € pour 1h, dès {lesson90} € pour 1h30, en visio ou en présentiel à Paris. Avec le forfait 4 cours (à utiliser sur 2 mois), c’est dès {pack60} € (1h) ou dès {pack90} € (1h30), soit à partir de {packLesson60} € ou {packLesson90} € le cours. Les ateliers de groupe se font sur demande.' },
      { q: 'Les cours en ligne, ça marche pour le handpan ?', a: 'Oui, les cours se donnent en visio partout dans le monde, avec la même méthode visuelle qu’en présentiel. Il te suffit de ton instrument et d’une connexion.' },
    ],
  },
  studio: {
    // 🚨 22/08/2026 — POSITIONNEMENT CORRIGÉ SUR RETOUR TERRAIN.
    // Un ambassadeur Neotone contacté par David a répondu qu'il n'était pas
    // intéressé « parce qu'il donne des cours sur handpan ACOUSTIQUE » : il
    // n'avait pas vu que l'app marchait sur son instrument. Le mot
    // « acoustique » n'apparaissait qu'à la DERNIÈRE ligne du chapô, puis plus
    // rien avant 6 638 px (mesuré à 375 px). L'acoustique est désormais dans le
    // titre SEO, la description, les pastilles du hero et la 2ᵉ section.
    // ⚖️ ÉQUILIBRE, PAS RENVERSEMENT : le Neotone reste le fer de lance de
    //    l'écosystème et garde sa place dans le titre, le hero et la page.
    title: 'Handpan Constellation Studio — handpan acoustique & Neotone',
    description:
      'Sur n’importe quel handpan acoustique — et sur le Neotone. Apprends par les couleurs (ChromaKeys), les Constellations d’accords et les émotions, sans solfège.',
    heroEyebrow: 'L’application — un projet original de David Lesage',
    heroTitleA: 'Handpan Constellation Studio',
    heroTitleB: 'La musique devient visible',
    // ⚠️ 27/08/2026 — « d’abord » retiré ici AUSSI. Le mot créait la même hiérarchie que
    //    dans le titre de la 2ᵉ section, rejetée par David (« le monde du ET, pas le monde du
    //    OU »). L’acoustique reste NOMMÉE EN PREMIER dans la phrase — c’est l’acquis du 22/08 —
    //    mais « autant que » met les deux instruments au même niveau.
    heroLead: 'Sur n’importe quel handpan : ton handpan acoustique autant que le Neotone électronique. Une approche visuelle de la musique — par les couleurs, les émotions et la géométrie — pour comprendre, mémoriser et jouer.',
    // Pastilles affichées juste sous le titre, avant le chapô : la réponse
    // « sur quel instrument ça marche ? » se lit sans lire une phrase.
    heroBadges: ['Tout handpan acoustique', 'Handpan électronique Neotone'],
    ctaWait: 'Rejoindre la liste d’attente',
    ctaOpen: 'Ouvrir l’application',
    problemEyebrow: 'Le constat',
    problemTitle: 'Le handpan n’a pas de notation visuelle',
    problem1Title: 'Aucune notation ne montre l’instrument',
    problem1Text: 'C’est un instrument magnifique — mais comment l’écrire ? On apprend d’oreille, par imitation, et passé les premières mélodies on rejoue les mêmes schémas : l’instrument devient une zone de confort dont on ne sort plus.',
    problem2Title: 'Sur un handpan électronique, les repères s’effacent',
    problem2Text: 'Le Neotone change de gamme à l’infini — une force, mais un piège : les notes sous tes doigts ne sont jamais les mêmes deux fois. Aucun point fixe — le cerveau sature, comme s’il fallait réapprendre l’instrument à chaque gamme.',
    chromaEyebrow: 'Couleurs & géométrie',
    chromaTitle: 'Et si on rendait l’invisible visible ?',
    chromaIntro:
      'Plutôt que les noms de notes — qui changent en permanence — l’application montre la <strong>structure</strong> de la musique. Les sept degrés reçoivent chacun une couleur et une émotion. Les ChromaKeys donnent la sienne à chaque note. Et chaque accord dessine une forme géométrique lumineuse.',
    chromaPunch: 'Ce qui était invisible devient visible.',
    constelEyebrow: 'Le langage des Constellations',
    constelTitle: 'La nouvelle tablature visuelle du handpan',
    constelIntro: 'Au-delà des couleurs ChromaKeys, l’application relie les notes d’un accord : elle dessine une figure lumineuse — une <strong>constellation d’accord</strong>. Trois façons de la tracer.',
    constellations: [
      { t: 'Polygone', d: 'La forme fermée d’un accord : toutes ses notes reliées. Tu reconnais l’accord d’un coup d’œil, à sa forme.' },
      { t: 'Ouvert', d: 'Un tracé ouvert qui suit le chemin des notes — idéal pour visualiser un déplacement de main.' },
      { t: 'Mains', d: 'Le tracé pensé pour le geste : quelle main, quelle note. Tu lis directement ton jeu.' },
    ],
    degEyebrow: 'Degrés & émotions',
    degTitle: 'Chaque degré devient une émotion',
    degIntro: 'Jouer un enchaînement, c’est raconter une histoire : quitter la maison, partir à l’aventure, traverser une tension, puis revenir. On ne mémorise plus des règles abstraites — on ressent, et on voit.',
    modesEyebrow: 'L’app, en quatre modes',
    modesTitle: 'Le compagnon idéal de ton instrument',
    modesIntro: 'Toute la méthode tient dans une seule application web.',
    modes: [
      { t: 'Logique', d: 'Le cœur de l’app. Joue les 7 accords de n’importe quelle gamme, construis tes enchaînements, suis les accords des morceaux que tu aimes.' },
      { t: 'Atlas Sonore', d: 'Explore les gammes du monde entier — Japon, Orient, Afrique, musiques celtiques… Écoute-les, apprends-les, voyage.' },
      { t: 'Créer', d: 'Compose tes propres gammes sur mesure, note par note et couleur par couleur, puis garde-les dans ta bibliothèque.' },
      { t: 'MIDI Connect', d: 'Le pont entre ton Neotone et l’app : ton jeu réel s’affiche en temps réel sur le handpan virtuel, et l’app te guide dans tes accords et tes gammes.' },
    ],
    versionAcoEyebrow: 'Sur quel handpan ça marche ?',
    // ⚠️ HISTORIQUE DE CE TITRE — deux corrections successives, ne pas en faire une troisième
    //    à l'aveugle.
    //    1. « Pas de Neotone ? Ton handpan acoustique suffit » : formulé en creux, il posait
    //       l'acoustique comme le cas par défaut de celui qui n'a pas « le vrai produit ».
    //       C'est ce qui a fait s'auto-exclure un ambassadeur prof de handpan acoustique.
    //    2. « Fait d'abord pour ton handpan acoustique » (22/08) : corrigeait le premier
    //       problème mais créait une hiérarchie inverse. David : « C'est trop rude. Ça met dès
    //       le départ une dynamique d'opposition, alors que tout mon message repose sur le monde
    //       du ET et pas le monde du OU. Ma posture c'est celle de l'unification et de la
    //       cohabitation. »
    //    3. ✅ ACTUEL (27/08) : les deux mondes à ÉGALITÉ STRICTE, et on nomme ce que l'app
    //       révèle dans chacun. Ni « d'abord acoustique », ni « d'abord Neotone ».
    //       ⚠️ Le mot « acoustique » doit rester dans ce titre : c'est lui qui, placé en 2ᵉ
    //       section, a réglé le problème de l'ambassadeur (6 708 px → ~1 050 px à 375 px).
    versionAcoTitle: 'Pensée pour ton handpan acoustique <span class="text-copper">et</span> pour le Neotone',
    versionAcoText: 'L’application n’est exclusive ni à l’un ni à l’autre : elle est pensée et conçue pour les deux. Mais elle n’y permet pas les mêmes choses — et c’est justement ce qui rend les deux intéressants. Sur un handpan acoustique, le cadre est déjà là : l’app le rend visible. Sur le Neotone, tout devient possible : l’app pose le cadre. Une seule application, deux façons de révéler.',
    // 🗣️ EXERGUE — MOTS DE DAVID, VERBATIM. Règle du projet : « Les mots de David sont
    //    verbatim : ils ne se paraphrasent pas, ils se citent. » Source :
    //    editorial/MATIERE-PHILOSOPHIE-23-08-2026.md (projet app, lecture seule).
    //    Les DEUX phrases forment la citation : la première nomme la différence, la seconde
    //    la résout sans prendre parti. Ne jamais en réécrire une seule.
    duoQuote1: 'L’électronique offre tout et ne révèle rien ; l’acoustique impose un cadre — et un cadre, ça s’explore.',
    duoQuote2: 'Un cadre qu’on comprend rend plus libre qu’un espace infini où l’on se perd.',
    duoQuoteSource: 'David Lesage',
    duoAcoTitle: 'Sur un handpan acoustique',
    duoAcoText: 'Ton instrument a ses notes, sa gamme, ses contours : le cadre est déjà là. L’app le rend visible, et ce qui ressemblait à une contrainte devient un terrain à explorer. Le mode acoustique est gratuit : le Neotone n’est pas nécessaire pour commencer.',
    versionAcoBullets: [
      'Ta gamme s’affiche en couleurs sur la photo de ton handpan.',
      'Apprends de nouveaux accords et progressions, guidé pas à pas.',
      'Explore un atlas de gammes par émotion — et imagine la tienne, sur mesure.',
    ],
    versionAcoCaption: 'Le mode acoustique : l’approche visuelle de Handpan Constellation Studio, sur ton propre handpan.',
    // 📷 LES DEUX PHOTOS — L'IMAGE DU « ET ». Même cadrage, mêmes dimensions
    //    (1100×1955), même traitement : aucune ne domine. Ce sont deux photos RÉELLES,
    //    pas des illustrations. `versionAcoPhotoCaption` et `versionNeoPhotoCaption` servent
    //    d'`alt` (descriptifs) ; `duoPhotoAco` / `duoPhotoNeo` sont les légendes visibles,
    //    volontairement courtes et symétriques.
    versionAcoPhotoCaption: 'Au showroom : mon handpan acoustique Yishama sur son trépied, l’application au-dessus, ses accords en constellations.',
    versionNeoPhotoCaption: 'Mon Neotone en bois, la tablette fixée sur un bras juste au-dessus, la partition d’un morceau et ses accords en constellations.',
    duoPhotoAco: 'Mon handpan acoustique Yishama, et l’app.',
    duoPhotoNeo: 'Mon Neotone, et l’app.',
    versionAcoCta: 'Ouvrir l’application',
    versionAcoYishamaLink: 'D’où vient cette approche : mes deux handpans Yishama',
    versionNeoTitle: 'Sur le Neotone',
    versionNeoText: 'Toutes les gammes dans un seul instrument : tout devient possible. C’est précisément là qu’un cadre devient nécessaire — sinon on se perd dans l’infini. L’app pose le cadre que l’instrument, lui, ne pose plus.',
    versionNeoBullets: [
      'Relie ton Neotone à l’app en MIDI : ton jeu s’affiche en temps réel sur le handpan virtuel.',
      'Change de gamme autant que tu veux : les couleurs des 7 degrés, elles, ne bougent jamais.',
      'L’app te guide dans tes accords et tes gammes — sur celle que tu viens de charger.',
    ],
    versionNeoCta: 'Découvrir le Neotone',
    // Libellés de la lightbox : les deux photos du duo s'ouvrent en plein écran.
    lightbox: { close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante', zoom: 'Agrandir la photo' },
    // 🎬 Emplacement vidéo « À venir » — même dispositif que /pieds-atlas.
    //    = l'intitulé au-dessus. Rien à changer ici pour publier la vidéo.
    seriesTitle: 'Découvre l\'app en vidéo',
    seriesIntro: 'Une série de courtes vidéos, une fonction à la fois. Voici la première.',
    seriesEyebrow: 'La série vidéo',
    storyEyebrow: 'L’histoire — par David Lesage',
    storyTitle: 'L’outil que j’aurais rêvé qu’on m’enseigne, enfant',
    storyP1: 'En découvrant le handpan, j’ai retrouvé le mur de mon enfance : aucune méthode, et la difficulté d’organiser visuellement les chemins de notes. Puis, avec le Neotone, une nouvelle difficulté : les notes changent de place à chaque gamme.',
    storyP2: 'Alors j’ai créé l’outil que j’aurais rêvé qu’on me donne : une approche visuelle de l’harmonie, par les couleurs, les formes et les émotions — pour comprendre, mémoriser, et enfin chanter en m’accompagnant au handpan.',
    storyP3: 'C’est la suite logique de <strong>Now Groove</strong>, ma méthode de rythme (2021) qui rend le rythme accessible par des émoticônes visuelles. Handpan Constellation Studio fait pareil pour l’harmonie : un outil pensé par un musicien, pour hisser le handpan au rang d’instrument d’accompagnement — comme la guitare ou le piano.',
    waitTitle: 'L’application est disponible',
    waitText: 'Crée ton compte gratuit (nom, prénom, email) pour commencer, directement dans ton navigateur. En continuant, tu acceptes les CGU et la politique de confidentialité. Le choix de la formule et le paiement sécurisé se font dans l’application.',
    waitButton: 'Ouvrir l’application',
    contribEyebrow: 'Une communauté vivante',
    contribTitle: 'Tu ne télécharges pas une app — tu rejoins un projet vivant',
    contribIntro:
      'Handpan Constellation Studio évolue en permanence, nourri par celles et ceux qui l’utilisent. Ton retour, envoyé en un clic depuis l’application, est lu et oriente directement la suite.',
    contribCards: [
      { t: 'En évolution permanente', d: 'De nouvelles fonctionnalités, gammes et modes arrivent régulièrement, et sont inclus. L’app que tu utilises aujourd’hui sera encore plus riche demain.' },
      { t: 'Ton feedback façonne l’app', d: 'Directement depuis l’application, tu envoies tes idées et tes retours en un clic. Chaque message est lu et oriente les prochaines évolutions.' },
      { t: 'Une communauté, pas un catalogue', d: 'Tu rejoins un mouvement : rendre la musique visible et accessible. Ensemble, on construit l’outil que nous aurions tous rêvé d’avoir, enfant.' },
    ],
    priceEyebrow: 'Tarifs',
    priceTitle: 'Gratuit, Essentiel, Studio',
    priceIntro:
      'Commence gratuitement, pour toujours et sans carte. Passe à Essentiel ou à Studio quand tu veux aller plus loin : le premier mois est offert sur les formules au mois.',
    priceCta: 'Je passe à l’Essentiel',
    priceStudioCta: 'Je passe à Studio',
    pricePerYear: '/ an',
    priceOrYear: 'Ou à l’année : {price} ({saving}), en une fois, sans mois d’essai',
    priceFreeForever: 'pour toujours, sans carte',
    priceStudioPromise: 'Un studio autour de tes instruments : ta justesse, le casque, deux handpans, la scène, le MIDI et le Neotone.',
    priceEssentialPromise: 'Ce que tu joues vraiment : transposer, jouer hors ligne, boucler un passage, exporter tes partitions.',
    priceFreeCta: 'Commencer gratuitement',
    pricePerMonth: '/ mois',
    priceTtc: 'TTC',
    priceTrial: '1 mois d’essai gratuit',
    priceComing: 'À venir',
    priceFree: {
      name: 'Gratuit',
      price: '',
      blurb: 'Un compte gratuit pour découvrir l’approche visuelle de l’application.',
    },
    priceTiers: {
      essential: { name: 'Essentiel', blurb: 'Carte bancaire enregistrée à l’inscription ; l’abonnement démarre automatiquement après le mois d’essai, se renouvelle chaque mois, tout mois commencé est dû ; arrêt possible à tout moment pour le mois suivant.' },
      studio: { name: 'Studio', blurb: '' },
      prof: { name: 'Prof', blurb: '' },
    },
    priceNote: 'Prix toutes taxes comprises. L’abonnement se souscrit et se gère dans l’application.',
    videosEyebrow: 'L’app en mouvement',
    videosTitle: 'Vois Handpan Constellation Studio en action',
    videosIntro: 'Douze démonstrations vidéo de l’application — clique sur une vignette pour la lire en plein écran.',
    videos: [
      { t: 'Choisir la tonalité', d: 'Pose une note d’ancrage (ici C) et les 7 degrés colorés apparaissent.' },
      { t: 'Écouter la gamme', d: 'L’app égrène la gamme note après note sur le handpan.' },
      { t: 'L’œil du degré', d: 'Clique sur l’œil d’un degré (ici le I) pour isoler son accord.' },
      { t: 'Notes bonus', d: 'Au-delà des 7 degrés, les notes supplémentaires s’affichent avec une étoile.' },
      { t: 'Styles de tracé', d: 'Une même Constellation, trois façons de la lire : Polygone, Ouvert ou Mains.' },
      { t: 'Transposer', d: 'Déplace la note d’ancrage (C → F) : la forme de l’accord reste à la même place.' },
      { t: 'Couleur ↔ chakra', d: 'Chaque degré porte la couleur de son chakra.' },
      { t: 'Doigtés', d: 'L’app propose un doigté suggéré main gauche / main droite.' },
      { t: 'Jouer les accords', d: 'Lance la lecture : chaque degré s’illumine à son tour et son accord s’épanouit.' },
      { t: 'Apprentissage interactif', d: 'Le handpan devient une surface guidée : touche une note colorée.' },
      { t: 'Atlas Sonore', d: 'Feuillette une bibliothèque de gammes du monde.' },
      { t: 'Création', d: 'Compose ta propre gamme sur la roue chromatique.' },
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Les questions qu’on me pose sur Handpan Constellation Studio',
    faq: [
      { q: 'Faut-il un Neotone pour utiliser Handpan Constellation Studio ?', a: 'Non. Handpan Constellation Studio marche sur n’importe quel handpan acoustique, en mode acoustique gratuit, comme sur le handpan électronique Neotone. L’instrument électronique n’est pas nécessaire pour commencer.' },
      { q: 'Handpan Constellation Studio marche-t-il sur un handpan acoustique ?', a: 'Oui, le mode acoustique est gratuit. Tu visualises ta gamme en couleurs et tu apprends tes accords directement sur ton propre instrument acoustique.' },
      { q: 'Qu’est-ce que les ChromaKeys ?', a: 'C’est le système de couleurs de la méthode : chaque note reçoit une couleur fixe. Tu vois ainsi la structure de la musique d’un seul coup d’œil, sans solfège.' },
      { q: 'Qu’est-ce qu’une Constellation d’accords ?', a: 'C’est la tablature visuelle de la méthode : chaque accord dessine une forme géométrique qui relie ses notes. Tu reconnais et mémorises tes accords par leur forme.' },
      { q: 'Handpan Constellation Studio est-il gratuit ?', a: 'Handpan Constellation Studio regroupe beaucoup de fonctionnalités, et c’est ton usage qui décide de ce qui est gratuit ou non. Apprendre le handpan en autonomie, sur ton propre instrument acoustique, est gratuit : visualiser ta gamme en couleurs, reconnaître tes accords, jouer, créer et exporter tes partitions. Devient payant ce qui va au-delà de ta pratique personnelle : le mode électronique Neotone/MIDI, la création avancée, la sauvegarde cloud. Et si tu t’en sers comme outil de travail dans des cours que tu fais payer, c’est une Licence Enseignant — avec l’espace élèves, les exercices et les partitions sans filigrane qui vont avec. Les tarifs à jour sont juste en dessous.' },
    ],
  },
  // ══════════════════════════════════════════════════════════════════════════
  // 🚧 « RENCONTRE » (FR) / « GATHERING » (EN) — MOT PROVISOIRE, À RETRAVAILLER
  // ══════════════════════════════════════════════════════════════════════════
  // 31/08/2026 — David : « le mot SHOWCASE doit disparaître (les Français ne
  // savent pas ce que c'est) », puis, sur son remplaçant : « pour l'instant
  // mets LA RENCONTRE mais À RETRAVAILLER ».
  //
  // ⚠️ « rencontre » / « gathering » a donc été posé FAUTE DE MIEUX. Ce n'est
  //    PAS un mot arrêté. « gathering » a été retenu côté EN parce que c'est
  //    celui que la communauté handpan emploie réellement (GRIASDI Handpan
  //    Gathering) ; ce n'est pas pour autant une validation du mot français.
  //
  // 🚨 LA VRAIE QUESTION EST EN AMONT, ET SEUL DAVID LA TRANCHERA : ce qu'il
  //    propose ne se limite pas à une démo commerciale — « c'est une EXPÉRIENCE
  //    GLOBALE ». Le bon mot sortira de ce que l'expérience apporte aux gens,
  //    pas d'une traduction de « showcase ». Tant que ce n'est pas tranché :
  //    NE PAS bâtir de storytelling, de nom d'événement, de slogan ni de
  //    campagne sur « rencontre » — le mot peut encore changer entièrement.
  //
  // 🔒 CE QUI NE DOIT SURTOUT PAS SUIVRE LE MOT (identifiants techniques) :
  //    `showcase-booking` / `showcase-waitlist` (VALEURS ÉCRITES EN BASE dans
  //    `site_leads`, reconnues par l'Edge Function `site-lead` — les renommer
  //    casse les inscriptions ET orpheline les lignes existantes), les clés
  //    `showcase*` de ce fichier, les fonctions Edge `showcase-email` /
  //    `_shared/showcase-email.ts`, les noms de fichiers et les slugs d'URL.
  //    Seul le TEXTE LU PAR UN HUMAIN a changé.
  // ══════════════════════════════════════════════════════════════════════════
  showroom: {
    title: 'Essayer un handpan à Paris : acoustique et électronique | David Lesage',
    description: 'Où essayer un handpan à Paris, acoustique et électronique le même jour : le Neotone, mes handpans Yishama et la harpe Gonilélé, à Paris 20ᵉ.',
    heroEyebrow: 'Showroom David Lesage · Le Nid, Paris 20ᵉ',
    // 🔎 06/09/2026 — LE <h1> DIT ENFIN CE QU'ON VIENT Y FAIRE.
    // Il disait « Showroom David Lesage » : un nom de marque que personne ne
    // tape. Relevé de complétions Google du 01/09/2026
    // (audits/CIBLE-SHOWROOM-2026-08-31.md, §4) : « ou essayer un handpan »
    // existe, « handpan paris » se décline abondamment, « showroom handpan »
    // n'a QUE des complétions allemandes. Le nom de marque descend dans
    // l'eyebrow (il n'est pas perdu), le titre prend les mots réels.
    // 🚫 Pas de bourrage : « handpan » et « Paris » n'apparaissent qu'une fois
    //    dans ce titre, et la page dit littéralement ce qu'elle fait.
    heroTitle: 'Essayer un handpan à Paris — acoustique et électronique, le même jour',
    // 🚨 OUVERTURE DU DISCOURS (18/08/2026, demande explicite de David).
    // Un visiteur joueur de N'Goni a réservé un showcase : il venait pour le
    // GONILÉLÉ, et la page ne parlait que du Neotone et des Yishama — il
    // pouvait croire qu'il s'était trompé d'événement. Le Neotone reste le
    // FER DE LANCE (« un showcase Neotone, il n'y en a pas d'autre, c'est
    // très attractif ») : on ÉLARGIT, on ne remplace pas par une liste plate.
    heroLead: 'Un mois sur deux, une démo achat gratuite pour qui sait déjà ce qu’il veut acheter ; l’autre mois, un atelier découverte à prix libre (dès 20 €) pour les curieux pas encore décidés. Une quinzaine de personnes, et tout ce que je joue sorti pour toi : le Neotone en tête d’affiche, mes handpans acoustiques Yishama, la harpe africaine Gonilélé, la calebasse et les micros pour handpan. Tu les entends, tu les joues, le même jour.',

    // ══════════════════════════════════════════════════════════════════════
    // 🅓 LA PROMESSE — LES QUATRE RENCONTRES (06/09/2026)
    // ══════════════════════════════════════════════════════════════════════
    // Diagnostic : les SEPT sections de la page répondaient toutes à une
    // question de LOGISTIQUE (c'est quoi · c'est où · j'arrive comment · je
    // m'inscris · ça se passe comment · qu'est-ce qu'il y a · je repars avec).
    // AUCUNE ne demandait « qu'est-ce que ça va me faire, à moi ? ». La page
    // servait parfaitement quelqu'un qui avait DÉJÀ décidé de venir ; elle ne
    // donnait jamais de raison de décider. Résultat constaté : une seule
    // inscription pour la prochaine date.
    //
    // 🚨 MATÉRIAU : les mots de David du 06/09/2026, sa réponse à
    //    « quel est le bénéfice pour la personne de venir ? » :
    //    « Les gens vont pouvoir vivre une expérience rare et précieuse
    //    (tester un Neotone gratuitement ainsi que d'autres instruments rares
    //    et accessoires (micro etc) — c'est unique dans un seul et même
    //    endroit). Rencontrer d'autres passionnés, découvrir l'application que
    //    j'ai créée, créer du lien, vivre une expérience forte, poser des
    //    questions et avoir des réponses en direct, vivre leur propre
    //    expérience de l'instrument […] ce qui est précieux c'est l'expérience
    //    de la rencontre : avec moi, avec les instruments, avec les autres,
    //    avec eux-mêmes. »
    //
    // ⛔ NE PAS LISSER CETTE DERNIÈRE PHRASE. Les quatre rencontres sont la
    //    STRUCTURE de ce bloc (un item par rencontre, dans SON ordre), pas une
    //    formule décorative. « avec eux-mêmes » est le plus fort des quatre
    //    parce qu'il ne parle plus du tout de commerce : il reste en dernier,
    //    et il ne se réécrit pas en argument de vente.
    //    Seule adaptation faite : la 3ᵉ personne (« eux-mêmes ») passe à la 2ᵉ
    //    (« toi-même ») parce que toute la page tutoie. Le mot ne change pas.
    // ⛔ Aucun témoignage, aucun avis, aucun chiffre de fréquentation inventé :
    //    la seule quantité citée (« une quinzaine ») vient de `lieuIntro`,
    //    écrit par David.
    promiseEyebrow: 'Ce que tu viens vivre',
    promiseTitle: 'Une expérience rare, dans un seul et même endroit',
    promiseLead: 'Tester un Neotone gratuitement, et avec lui d’autres instruments rares et leurs accessoires : c’est unique dans un seul et même endroit. Mais ce qui est précieux, c’est l’expérience de la rencontre — avec moi, avec les instruments, avec les autres, avec toi-même.',
    promise: [
      {
        t: 'Avec moi',
        d: 'Tu poses tes questions et tu as les réponses en direct, de vive voix. Pas une fiche produit : quelqu’un en face de toi, qui joue ces instruments tous les jours et qui répond à tout le monde, du curieux débutant au musicien confirmé.',
      },
      {
        t: 'Avec les instruments',
        d: 'Tu vis ta propre expérience de l’instrument : c’est toi qui joues. Le Neotone, mes handpans acoustiques, la harpe Gonilélé, la calebasse, les micros — des instruments rares que tu n’as nulle part ailleurs réunis au même endroit, et que tu prends en main sans rien avoir à acheter.',
      },
      {
        t: 'Avec les autres',
        d: 'Tu rencontres d’autres passionnés. On est une quinzaine, pas plus : c’est ce qui fait qu’on se parle vraiment, et que du lien se crée — les discussions continuent longtemps après la fin.',
      },
      {
        t: 'Avec toi-même',
        d: 'Le plus difficile à raconter, et le seul que personne ne peut vivre à ta place : ce que ça te fait, à toi, de poser les mains sur ces instruments et de t’entendre en jouer.',
      },
    ],
    promiseNote: 'Tu découvriras aussi Handpan Constellation Studio, l’application que j’ai créée pour rendre la musique visible. Et si tu as un projet d’achat, la démo est gratuite — il faut juste réserver ta place.',

    // 🤝 VENIR À PLUSIEURS (06/09/2026, demande de David : « qu’elle
    //    communique même à des amis pour venir vivre cette expérience
    //    ensemble »). Rien sur la page ne le suggérait.
    //    Sobriété demandée : PAS de bandeau de partage, PAS d'icônes de
    //    réseaux sociaux. Un encart discret sous les dates + un bouton qui
    //    utilise le partage natif du téléphone, avec copie du lien en repli.
    // 🔒 Une inscription PAR PERSONNE : le formulaire et ce qu'il envoie ne
    //    changent pas (règle des trois écritures) — on ne rajoute pas un champ
    //    « nombre d'accompagnants » qui ne serait écrit nulle part.
    shareTitle: 'On vit mieux ça à plusieurs',
    shareText: 'Tu peux venir accompagné·e — c’est même souvent mieux : on repart avec quelqu’un avec qui en reparler. Envoie-lui simplement cette page, et que chacun réserve sa place de son côté (une inscription par personne, pour que je sache combien nous serons).',
    shareCta: 'Envoyer cette page à quelqu’un',
    shareCopied: 'Lien copié — il n’y a plus qu’à le coller',

    // ⚠️ Hero du showroom (16/08/2026) : ce CTA est l'OPTION, pas l'entrée.
    // Il est affiché SOUS la date du prochain showcase gratuit, en bouton
    // secondaire. Le libellé dit « individuel privé » pour qu'on comprenne
    // immédiatement que ce n'est pas le showcase public gratuit.
    ctaBook: 'Réserver un créneau individuel privé (payant)',
    // « sur simple inscription » minimisait la réservation : elle est obligatoire.
    // 🔁 06/09/2026 — LA JAUGE EST RETOURNÉE. « nombre de places limitées »
    //    se lisait comme une réserve ; chez les collectifs qui remplissent le
    //    même public (Instatic dance, ecstatic dance parisienne), « 20 places
    //    max » est écrit comme une QUALITÉ — c'est intime, c'est POUR ÇA qu'on
    //    vient. Le chiffre employé ici est celui de David lui-même
    //    (`lieuIntro` : « on est une quinzaine, pas plus »).
    ctaBookNote: 'Démo privée (payante) : {grid}. Les rencontres publiques, elles, sont gratuites — une quinzaine de personnes, pas plus, pour que chacun ait le temps de jouer · réservation nécessaire.',
    // ⓘ Plus affichée depuis le 17/08/2026 : quand il n'y a plus de date, le hero
    // montre le bloc « prochaines dates en préparation » (agendaEmpty*) au lieu de
    // ce simple bouton. Clé conservée si David veut le remettre.
    ctaNext: 'Voir la prochaine rencontre',
    exclBadge: '★ Première mondiale',
    exclTitle: 'Repars avec ton Neotone¹, le jour même',
    // 🇭🇺 RÉSERVE DE BUDAPEST — 06/09/2026, décision de David, ses mots :
    //    « on peut préciser effectivement en dehors des ateliers à Budapest.
    //    C'est complémentaire. Je suis le premier lieu après l'usine /
    //    l'atelier de fabrication à Budapest. »
    //    ⛔ La revendication n'est PAS supprimée ni affaiblie au-delà de cette
    //    réserve : elle reste une exclusivité mondiale, simplement exacte.
    exclText: 'Je l’assume : à ma connaissance, après l’atelier de fabrication à Budapest, Le Nid est le premier lieu au monde où ces instruments s’essaient ET s’achètent en direct, sur place. Concrètement, ça veut dire que tu peux acheter ton Neotone¹ ici même et l’emporter immédiatement — sans aucun délai de fabrication. Mes handpans Yishama, eux, ne sont pas à vendre : ce sont mes instruments personnels, ils sont là pour être entendus et joués.',
    exclArgs: ['7 % de remise — le meilleur prix du marché (contre 5 % en ligne)', 'Aucun délai de fabrication ni d’attente', 'Stock ultra limité — quelques instruments disponibles'],
    // 🇫🇷 REVENDICATION EN ATTENTE — ÉCRITE, PLACÉE, PAS PUBLIÉE.
    // Ne s'affiche QUE si `FRANCE_EXCLUSIVITY_ACTIVE` vaut `true`
    // (src/data/showroom.ts) — aujourd'hui `false`. Le mode d'emploi, la raison
    // de l'extinction et l'avertissement « la page revendique DÉJÀ le premier
    // lieu AU MONDE » sont écrits en entier au-dessus de cet interrupteur.
    // 🚫 Ne pas l'allumer sans confirmation explicite de David : « le seul en
    //    France » est invérifiable depuis ce dépôt, et faux il serait trompeur.
    franceClaim: 'Le seul lieu en France où ces instruments s’essaient et s’achètent en direct.',

    // ── 🧲 UNE SEULE SECTION POUR LES INSTRUMENTS (21/08/2026) ──────────────
    // Mots de David : « il y en a un peu partout dans tous les sens, il y a
    // besoin de rassembler les choses entre elles ».
    // AVANT : trois blocs de titre de MÊME POIDS VISUEL s'enchaînaient — le
    // déroulé, « Handpan acoustique et électronique », « Le reste de ce que je
    // joue est là aussi » — plus un quatrième pour les pieds Atlas. Quatre
    // eyebrow + titre + intro à la suite, tous sur le même sujet : le lecteur
    // ne voyait plus une progression, il voyait un empilement.
    // MAINTENANT : UN seul titre de section (ci-dessous), et les trois anciens
    // titres deviennent ses trois chapitres (`duoTitle`, `alsoTitle`,
    // `atlasTitle`, en <h3>). Le DÉROULÉ, lui, reste une section à part : il
    // raconte ce qui se PASSE, pas ce qu'il y a — c'est la distinction que la
    // page perdait.
    // 🔤 Aucun fait nouveau : « Tout est essayable sur place » est déjà écrit
    //    par David dans `agendaIntro`.
    // ➕ 21/08/2026 (soir) — LA SECTION A GAGNÉ UN 4ᵉ CHAPITRE (la galerie
    //    « En images », `galleryTitle` plus bas). Le titre ci-dessous a été
    //    RÉEXAMINÉ à cette occasion et DÉLIBÉRÉMENT CONSERVÉ : les sept photos
    //    ajoutées montrent les instruments, les micros, la sono et la tablette
    //    — tout ce qui se joue et s'essaie sur place. Elles n'élargissent donc
    //    pas le sujet de la section, elles le montrent. Changer ce titre
    //    reviendrait à retoucher une formule validée sans rien y gagner.
    onsiteEyebrow: 'Sur place',
    onsiteTitle: 'Tout ce que tu peux essayer sur place : handpans acoustiques, Neotone, micros',

    // ── « Le monde du ET » version showroom : ici, ce n'est pas un choix
    // d'achat mais une EXPÉRIENCE — les deux univers se jouent sur place.
    // ⚖️ Parité stricte dans les deux sens : mettre Yishama en avant, mais
    // JAMAIS plus que Neotone (consigne explicite de David, 11/08).
    // Faits sourcés : les 2 Yishama sont les instruments personnels de David
    // et sont sonorisés par les micros Hisong/Muling (voir `program`) ; les
    // 2 Neotone sont essayables, l'un sur enceinte, l'autre au casque.
    // Seul le Neotone est en stock : c'est dit franchement dans `duoNote`.
    // ⚠️ Le bloc « duo » traite du HANDPAN uniquement (acoustique / électronique).
    // Depuis le 18/08/2026 il est suivi du bloc `also*` (Gonilélé, calebasse,
    // micros) : le titre le dit maintenant, sinon on laisserait croire que le
    // showroom se résume à ces deux univers.
    // ✂️ « Sur place · les deux univers du handpan » → « Les deux univers du
    //    handpan » (21/08/2026) : « Sur place » est devenu l'eyebrow de la
    //    section PARENTE (`onsiteEyebrow`). Le répéter dans chacun de ses trois
    //    chapitres, c'était l'écrire trois fois dans le même écran.
    duoEyebrow: 'Les deux univers du handpan',
    // 🚨 « le même APRÈS-MIDI » → « le même JOUR » le 21/08/2026, comme dans
    //    `heroLead` : un showcase peut se tenir le matin, l'après-midi ou le
    //    soir. Substitution minimale — la promesse (tout essayer en une fois)
    //    est intacte, seule l'heure implicite disparaît.
    duoTitle: 'Handpan acoustique et électronique, le même jour',
    duoIntro: 'Le showroom n’est pas là pour te faire choisir un camp. Les deux univers y vivent côte à côte : tu les entends, tu les joues, tu sens la différence dans tes mains. Pas de compétition — de la complétion.',
    duo: [
      {
        sub: 'Acoustique · Yishama',
        title: 'Mes deux handpans Yishama',
        text: 'Mes instruments personnels sont là. Tu les joues, tu les compares, et tu entends ce que le métal martelé fait dans une pièce — sans amplification, puis sonorisés.',
        points: ['Deux instruments de 18 notes, accordés en 432 Hz', 'Sonorisés par les micros Hisong et Muling'],
        cta: 'Mon histoire avec Yishama',
      },
      {
        sub: 'Électronique · Neotone',
        title: 'Les deux Neotone',
        text: 'L’un sur enceinte, l’autre au casque. Tu passes d’une gamme à l’autre, tu essaies les effets et l’enregistreur — le temps qu’il te faut.',
        points: ['Toutes les gammes dans un seul instrument', 'Un sur enceinte, un au casque, effets compris'],
        cta: 'Découvrir le Neotone',
      },
    ],
    duoNote: 'Pour être clair : seul le Neotone est en stock ici — c’est le seul que tu peux emporter le jour même. Les Yishama sont mes instruments personnels : ils sont là pour être entendus et joués, et si tu veux le tien, je t’oriente vers l’atelier (je suis ambassadeur et affilié).',

    // ── ET PAS SEULEMENT LE HANDPAN (18/08/2026) ───────────────────────────
    // Faits STRICTEMENT sourcés ailleurs sur le site :
    //  • Gonilélé → `gonilele.whatText` (harpe-luth ouest-africaine, version
    //    voyage de Joris Feuillâtre / La Maison du Ngoni, caisse en calebasse,
    //    manche en bois noble, gamme pentatonique) ;
    //  • calebasse → `shop.products.calebasse` + `about` (percussion depuis 2012,
    //    méthode de rythme Now Groove) ;
    //  • micros → `shop.products['micro-hisong']` et `['micro-muling']`.
    // 🚧 INCONNU, DONC NON ÉCRIT : combien de Gonilélé / de calebasses sont
    // disponibles à l'essai sur place. Ne pas inventer un nombre (les Yishama
    // et les Neotone, eux, sont chiffrés parce que c'est écrit ailleurs).
    // ✂️ « Sur place · et pas seulement le handpan » → sans « Sur place · »,
    //    même raison que `duoEyebrow` ci-dessus.
    alsoEyebrow: 'Et pas seulement le handpan',
    alsoTitle: 'Le reste de ce que je joue est là aussi',
    alsoIntro: 'Le Neotone est la tête d’affiche de la rencontre — mais tu n’es pas obligé·e de venir pour lui. Ces instruments-là sont sortis eux aussi, et tu peux les prendre en main au même titre que les handpans.',
    also: [
      {
        title: 'La harpe Gonilélé',
        text: 'La harpe-luth ouest-africaine de La Maison du Ngoni, en version voyage : caisse en calebasse, manche en bois noble, cordes accordées en gamme pentatonique. Intuitive et méditative — on l’aborde sans rien connaître.',
        cta: 'Découvrir le Gonilélé',
      },
      {
        title: 'La calebasse',
        text: 'Je joue de la calebasse comme instrument de percussion depuis 2012. C’est aussi le cœur de ma méthode de rythme Now Groove : une batterie organique au son naturel, avec son tapis et ses shakers.',
        cta: 'Voir le kit calebasse',
      },
      {
        title: 'Les micros pour handpan',
        text: 'Le Hisong AirStudio S1 et le set Muling (MP1 + préampli HMP-2). On les branche sur mes handpans acoustiques et tu entends en direct, d’une oreille à l’autre, ce que chacun change.',
        cta: 'Voir les micros',
      },
    ],
    alsoNote: 'Tu viens pour l’un d’eux en particulier ? Coche-le au moment de réserver ta place : je le prépare pour la séance.',

    // ── 🥁 « L'ÂME DU TAMBOUR » — LE PARTENAIRE QUI MANQUAIT (30/08/2026).
    // David : « J'ai oublié un partenaire : l'Âme du tambour. Il figure dans ma
    // boutique mais il n'est pas cité sur la page du showroom. »
    // ⓘ Il n'était pas TOTALEMENT absent : `programBonus` le nomme déjà, tout en
    //   bas, dans « et parfois ça va plus loin ». Ce qui manquait, c'est sa
    //   place parmi les MARQUES PARTENAIRES de la section des instruments.
    // 📐 POURQUOI UN ENCADRÉ À PART, ET PAS UNE 4ᵉ CARTE DANS `also` :
    //   exactement la raison qui a sorti les pieds Atlas de ce bloc. `alsoNote`
    //   promet « coche-le au moment de réserver » — or `showcaseInterests` et
    //   `demoInstruments` (src/data/site.ts) n'ont PAS de case `tambour`, et en
    //   ajouter une demande les trois écritures (formulaire → api/subscribe.js
    //   → site-lead + colonne). Une 4ᵉ carte aurait donc promis une case qui
    //   n'existe pas. L'encadré est APRÈS `alsoNote` : la promesse reste vraie
    //   pour les trois instruments qu'elle vise.
    // 🚫 NE RIEN INVENTER : tout ce qui est écrit ici vient de la fiche boutique
    //   (`shop.products.tambour`) et de `programBonus`. « l'Âme du Tambour » est
    //   un NOM PROPRE, le fabricant s'appelle Julien, le code est David-Tambour.
    //   Ni atelier, ni ville, ni ancienneté : ce n'est écrit nulle part.
    // ⚖️ Le tambour n'est PAS annoncé comme systématique — `programBonus` dit
    //   l'inverse (« ce n'est pas systématique »). Les deux textes disent donc
    //   la même chose, et la page ne se contredit pas.
    tambourEyebrow: 'Partenaire · L’Âme du Tambour',
    tambourTitle: 'Le tambour chamanique',
    tambourText: 'Les tambours-cadres artisanaux de Julien — « l’Âme du Tambour », un fabricant aligné, passionné et intègre. Le tambour n’est pas de toutes les séances : il sort selon les personnes présentes et ce qui les intéresse. Dis-moi qu’il t’attire au moment de réserver, j’en tiens compte.',
    tambourCta: 'Voir le tambour dans la boutique',

    // ── 🎠 CARROUSEL « LE RESTE DE CE QUE JE JOUE » (20/08/2026, demande de
    //    David : « il faudrait créer un carrousel où on voit des images de
    //    calebasse / micro Hisong / micro Muling / Gonilélé »).
    //    Les fichiers sont RÉUTILISÉS TELS QUELS depuis les pages dédiées
    //    (/gonilele, /micro-muling, la boutique) : aucun nouveau fichier,
    //    aucun ré-encodage. La liste vit dans `showroomAlsoGallery`
    //    (src/data/showroom.ts) ; chaque `id` doit avoir sa clé ICI et dans en.ts.
    //    ⓘ La 1ʳᵉ diapositive est la photo du Gonilélé au showroom, qui était
    //      avant une figure isolée au-dessus des cartes : elle n'est pas perdue,
    //      elle a juste rejoint le carrousel (son alt reste `photoAlt.gonilele`
    //      et sa légende `photoCaption.gonilele` reste dans les deux dicos).
    alsoAlt: {
      gonileleProduit:
        'La harpe Gonilélé posée contre le tronc d’un arbre : caisse ronde en calebasse tendue de peau, long manche en bois clair sculpté et dix cordes tendues vers les mécaniques.',
      calebasse:
        'Le kit calebasse Now Groove : une demi-sphère de calebasse posée à l’envers sur un large tapis de peau, avec deux shakers bleus en forme d’œuf.',
      hisong:
        'Un handpan acoustique posé sur un tapis, à côté du micro Hisong AirStudio S1 sur son socle, de ses écouteurs et de la tablette qui affiche l’application de réglage du micro.',
      muling:
        'Le dessous d’un handpan acoustique équipé du set Muling : deux capsules de contact rouges collées sur la caisse, reliées par leurs câbles au préampli HMP-2 posé au sol.',
    },


    // ── 🦵 LES PIEDS ATLAS (20/08/2026) ────────────────────────────────────
    // Partenariat d'affiliation validé avec Atlas (fabricant italien) : ils
    // envoient DEUX pieds de démonstration, ils seront donc RÉELLEMENT sur
    // place — c'est ce qui leur donne leur place dans « et pas seulement le
    // handpan ». Avant la signature, la marque était volontairement absente
    // du site.
    // ⚠️ PLACÉ APRÈS `alsoNote` VOLONTAIREMENT : cette note promet « coche-le
    //    au moment de réserver », ce qui n'est vrai que pour les 3 instruments
    //    au-dessus. Les pieds ne sont PAS une case du formulaire (aucune
    //    colonne ne les attend en base — règle des trois écritures). Ne pas
    //    déplacer ce bloc au-dessus de la note sans ajouter la case partout.
    // 🚨 Chiffres relevés sur les fiches officielles Atlas (voir src/data/atlas.ts).
    // 🅓 RÈGLE LEVÉE LE 01/09/2026 — David a reçu les pieds Atlas le 26/08/2026 et les a
    //    essayés (sa vidéo de démo : s1lFN3PDEnA, en tête de /pieds-atlas). Le futur est
    //    devenu du présent ci-dessous. Reste interdit : lui prêter un RESSENTI qu'il n'a pas
    //    encore formulé (« ils sont stables », « le montage est rapide »…). Il a dit qu'il les
    //    a essayés, pas ce qu'il en pense — voir les 3 emplacements en attente dans AtlasPage.
    atlasEyebrow: 'Nouveau · Partenaire Atlas',
    atlasTitle: 'Et de quoi poser ton handpan',
    atlasIntro: 'Atlas fabrique en Italie des trépieds pour handpan : l’instrument se pose sur un disque flottant tenu par huit aimants anti-rayures, sans vis ni sangle à serrer sur le métal. Je suis devenu partenaire de la marque, qui m’a envoyé ses deux modèles en démonstration. Ils sont là, avec les handpans — tu pourras poser un instrument dessus et régler la hauteur toi-même.',
    atlasModels: [
      {
        name: 'Atlas Pro',
        text: 'En aluminium, 1,8 kg. Ses pieds télescopiques se règlent en continu de 51 à 109 cm, il se replie en quelques secondes et voyage dans son sac, fourni avec.',
      },
      {
        name: 'Atlas All',
        text: 'En bois, de 50 à 96 cm. Sa tête se coince entre les jambes pour jouer assis sans poser l’instrument sur les cuisses ; on y visse ensuite les pieds et les rallonges pour jouer debout.',
      },
    ],
    atlasCta: 'Tout savoir sur les pieds Atlas',

    // ── 📷 PHOTOS DU LIEU (19/08/2026) — la page décrivait le showroom sans
    // jamais le MONTRER : on ne savait pas à quoi ressemble l'endroit ni ce
    // qui s'y passe. Les textes alternatifs décrivent ce qu'on VOIT (accessibilité
    // + référencement) : ne pas les remplacer par « photo du showroom ».
    // 🚨 Les visages du public sont floutés à la source par David. Toute nouvelle
    // photo doit l'être aussi.
    lieuEyebrow: 'Le lieu · Le Nid',
    // 🚨 CORRIGÉ le 21/08/2026 (David) — la version précédente disait « un SOIR
    //    de showcase ». C'était FAUX : les showcases peuvent avoir lieu le matin
    //    ou l'après-midi, et les dates réelles de l'agenda le prouvent déjà.
    //    Reformulation validée par David, SANS horaire. Ne réintroduire aucun
    //    moment de la journée dans les textes de cette page : l'heure exacte est
    //    portée par l'agenda (`agendaEventTime`), et par lui seul.
    lieuTitle: 'À quoi ça ressemble, une rencontre au Nid (Paris 20ᵉ)',
    lieuIntro: 'Un appartement-atelier du 20ᵉ, du parquet, des guirlandes, et tout le monde assis en cercle autour des instruments. On est une quinzaine, pas plus.',
    photoAlt: {
      // 🚧 PHOTO DE REPLI — 21/08/2026. Le fichier est une VIGNETTE VIDÉO : le
      //    titre « David Lesage Showroom » est incrusté en dur dans l'image et
      //    ne peut pas en être retiré. Il est donc décrit dans le texte
      //    alternatif — une personne qui écoute la page doit savoir qu'un texte
      //    est écrit dessus. Quand David fournira une vraie photo (voir
      //    `showroomPhotos.accueil`, src/data/showroom.ts), supprimer la
      //    dernière phrase entre parenthèses.
      accueil:
        'David Lesage, bras ouverts, accueille debout au milieu de la grande pièce du showroom : parquet ancien, murs blancs sous charpente, rosace au mur, un handpan sur son trépied derrière lui, des coussins et un canapé bas au fond. (Le titre « David Lesage Showroom » est incrusté sur l’image.)',
      vueEnsemble:
        'Vue d’ensemble d’une rencontre au Nid : David Lesage assis au centre du cercle, handpans sur pieds derrière lui, le public assis à même le parquet, murs tendus de guirlandes lumineuses et rosace suspendue.',
      instruments:
        'Les instruments installés au showroom avant l’arrivée du public : deux handpans acoustiques Yishama sur trépieds, deux handpans électroniques Neotone avec leur écran, une calebasse posée sur un tapis rouge, le tout sur parquet ancien.',
      presentation:
        'David Lesage, micro en main, présente les instruments du showroom : les Neotone et les handpans Yishama alignés derrière lui, sous la rosace du mur.',
      gonilele:
        'David Lesage tient le Gonilélé, la harpe africaine à calebasse, et montre le micro Hisong AirStudio S1 qui sert à la sonoriser.',
      // 📷 AJOUTÉE le 20/08/2026 — la MÊME pièce que `vueEnsemble`, mais VIDE et
      //    en plein jour. Les deux photos sont volontairement côte à côte : la
      //    première prouve que l'événement existe, celle-ci répond à la question
      //    que personne ne pose à voix haute (« je débarque où, exactement ? »).
      grandePiece:
        'La grande pièce du showroom en journée, avant l’arrivée du public : parquet ancien, canapé bas et coussins posés à même le sol, un handpan acoustique sur son trépied au fond, une guitare accrochée au mur, des plantes et des tapis de sol roulés dans un panier.',
    },
    // 🚨 DEUX LÉGENDES NE SONT PLUS AFFICHÉES (21/08/2026) — clés CONSERVÉES :
    //    `grandePiece` et `presentation`. Leurs PHOTOS, elles, restent bien à
    //    l'écran : ce sont les diapositives 3 et 4 du carrousel d'ouverture.
    //    POURQUOI : ces deux photos étaient montrées DEUX FOIS sur la même page
    //    — une fois dans le carrousel du haut, une fois en figure isolée
    //    quelques centaines de pixels plus bas. Idem pour `vueEnsemble`, qui
    //    elle est conservée en figure (c'est la seule preuve « l'événement
    //    existe, il y a du monde » de toute la page).
    //    👉 POUR LES REMETTRE : les <figure> supprimées sont documentées à leur
    //       emplacement d'origine dans ShowroomPage.astro.
    photoCaption: {
      vueEnsemble: 'Une rencontre au Nid — public assis en cercle, instruments au centre.',
      grandePiece: 'La même pièce en journée, avant que tout soit installé.',
      // 🗓️ 30/08/2026 (David) : « il faut la compléter avec tous les autres
      //    instruments et micros ». Cette légende ne décrit PAS la photo (c'est
      //    `photoAlt.instruments` qui le fait, et lui n'a pas bougé) : depuis le
      //    21/08 elle vaut pour la SECTION entière — d'où l'inventaire complet.
      //    ⚠️ Tout ce qui est cité ici est bien installé sur place (duo handpan,
      //    Gonilélé, calebasse, micros, tambour) : ne rien y ajouter qui ne soit
      //    pas réellement au showroom.
      instruments: 'Ce qui t’attend en arrivant : les Neotone, mes handpans Yishama, le Gonilélé, la calebasse, les micros et le tambour chamanique — prêts à être joués.',
      // 🚨 CORRIGÉ le 20/08/2026 (David) — la version précédente disait
      //    « avant que tu prennes les baguettes ». Un handpan se joue AUX
      //    MAINS, et aucune baguette ne circule pendant les showcases :
      //    la phrase était fausse. Ne pas réintroduire de baguette/mailloche
      //    dans les textes du showroom.
      presentation: 'Le temps de présentation, avant que tu poses les mains sur les instruments.',
      gonilele: 'Le Gonilélé, la harpe africaine à calebasse — et le micro qui la sonorise.',
    },
    // ── 🖼️ LE CARROUSEL « EN IMAGES » — 21/08/2026 (soir).
    // David : « "Le showroom, en photos" fait un peu doublon avec le carrousel
    // du début, non ? »
    // ⚖️ Vérification faite : les deux carrousels n'ont AUCUNE photo en commun.
    //    Celui d'ouverture montre LE LIEU ET LES GENS ; celui-ci montre LES
    //    INSTRUMENTS ET LE MATÉRIEL (micros Hisong, Yishama micré, sono Bose,
    //    tablette, coin salon, démo). Le doublon était donc dans le TITRE, qui
    //    annonçait « des photos du showroom » quatre écrans après en avoir déjà
    //    montré. Le titre dit maintenant ce qu'on VOIT vraiment.
    // 📍 La galerie n'est plus une section : c'est le 4ᵉ chapitre de « Tout ce
    //    que tu peux essayer sur place » (`onsiteTitle`). D'où un titre qui se
    //    lit comme la SUITE de cette section (« de plus près »), et non comme
    //    l'annonce d'une nouvelle page.
    // 🔤 `galleryEyebrow` (« En images ») est conservé tel quel : il sert de
    //    repère de chapitre, et c'est le mot qui a donné l'ancre `#en-images`.
    galleryEyebrow: 'En images',
    galleryTitle: 'Les instruments et le matériel, de plus près',
    galleryIntro: 'Fais glisser du doigt, ou clique sur une photo pour l’agrandir.',
    galleryAltFallback: 'Photo du showroom David Lesage — Le Nid, Paris 20ᵉ.',
    galleryAlt: {
      demoNeotone1:
        'David Lesage debout en démonstration : il tient un handpan électronique Neotone face au public assis, devant le mur de guirlandes lumineuses.',
      demoNeotone2:
        'Vue plus large de la démonstration du Neotone : David Lesage debout au centre de la pièce, les spectateurs assis en cercle sur le parquet.',
      gonileleMicro:
        'Le Gonilélé posé à plat, cordes vers le haut, à côté de la boîte du micro Hisong AirStudio S1 et de sa capsule sur socle.',
      yishamaMicros:
        'Un handpan Yishama vu de dessus, deux capsules de micro posées sur le dôme et quatre boîtes de micros Hisong AirStudio S1 disposées autour.',
      tabletteAccords:
        'Tablette montée au-dessus d’un handpan : l’application Handpan Constellation Studio affiche les sept accords de la gamme D Kurd 18 en constellations colorées.',
      handpanTablette:
        'Un handpan Yishama sur son trépied, la tablette fixée sur un bras juste au-dessus : les constellations d’accords s’affichent dans l’axe de l’instrument.',
      // 📷 AJOUTÉES le 20/08/2026 (dossier `~/Desktop/photos-showroom`).
      //    Fichiers créés : showroom-salon-instruments.webp, showroom-sono-bose.webp.
      salonInstruments:
        'Le coin salon du showroom : un handpan acoustique posé au sol près de la table basse, un handpan électronique Neotone en bois avec son casque sur les coussins, un grand canapé orange, un bouquet de fleurs et le mur de guirlandes lumineuses au fond.',
      // ⚠️ Le modèle exact du Neotone n'est PAS nommé ici : sur la photo, ni
      //    l'écran ni le nombre de notes ne sont vérifiables — on ne tranche pas
      //    entre Neotone¹ et Mutant dans un texte alternatif.
      sonoBose:
        'Un handpan électronique Neotone en bois posé sur son trépied, à côté de la sonorisation du showroom : une colonne Bose L1 Model II et sa console de mixage T8S posée sur les caissons.',
    },

    // ⓘ `eventsEyebrow` et `eventsTitle` NE SONT PLUS AFFICHÉS depuis le
    //    21/08/2026 — clés CONSERVÉES, rien n'est supprimé.
    //    POURQUOI : la section du bas s'appelait « Ce qu'on y vit · Tester,
    //    rencontrer, repartir avec » alors qu'elle ne contient QUE l'option
    //    payante en individuel. Deux titres se disputaient donc le même sujet
    //    (« Au programme d'une session » racontait déjà ce qu'on y vit), et
    //    celui-ci ne décrivait pas son propre contenu. La section porte
    //    maintenant les mots de David : `agendaMoreTitle` en titre,
    //    `agendaMoreText` en intro, sous l'eyebrow `individualEyebrow`.
    eventsEyebrow: 'Ce qu’on y vit',
    eventsTitle: 'Tester, rencontrer, repartir avec',
    // Eyebrow de la section du bas — dit ce qu'elle est vraiment : le créneau
    // PAYANT, en tête-à-tête, sur rendez-vous. Le seul de toute la page.
    individualEyebrow: 'En individuel · sur rendez-vous',
    eventsHighlight: 'Le plus demandé au démarrage',
    // 🚨 LA 1ʳᵉ ENTRÉE N'EST PLUS AFFICHÉE (21/08/2026) — clé CONSERVÉE.
    //    La page rend désormais `events.slice(1)`, c'est-à-dire les TROIS
    //    formats payants seulement.
    //    POURQUOI : cette carte décrivait le showcase public gratuit… au milieu
    //    de trois cartes payantes, tout en bas d'une page qui ne parle QUE de ce
    //    showcase depuis son premier écran. C'était la 6ᵉ énumération des
    //    instruments de la page (après `heroLead`, `agendaIntro`, le déroulé,
    //    le duo et « le reste de ce que je joue »), et la seule pastille
    //    « Gratuit » perdue dans une rangée de tarifs — exactement la confusion
    //    gratuit/payant que David fait retirer depuis le 16/08.
    //    👉 POUR LA REMETTRE : rendre `sh.events` au lieu de `sh.events.slice(1)`
    //       dans ShowroomPage.astro, et remettre `sh.events[0].price` en tête de
    //       `eventPrices` + `eventHighlight` à 1. Rien d'autre.
    events: [
      { t: 'Rencontre Neotone & découverte des instruments', d: 'Le rendez-vous public et gratuit du Nid : David Lesage présente les Neotone — puis tout est essayable sur place, handpans acoustiques Yishama, harpe africaine Gonilélé, calebasse et micros pour handpan.', price: 'Public · Gratuit' },
      { t: 'Prise en main de ton instrument', d: 'Tu viens de recevoir ton Neotone, ton handpan ou ton micro ? On règle tout ensemble et on prend les commandes en main, pas à pas. En présentiel ou en visio.', price: '' },
      { t: 'Découverte des instruments', d: 'Une session privée au showroom pour essayer en profondeur tout ce qui t’intéresse : handpans acoustiques Yishama, Neotone, calebasse, Gonilélé, micros Hisong et Muling.', price: '' },
      { t: 'Cours ou accompagnement individuel', d: 'Avec David Lesage, quel que soit ton niveau : créer tes gammes, jouer morceaux et techniques, ou simplement y voir clair sur ce que tu cherches. En présentiel ou en visio.', price: '' },
    ],
    programEyebrow: 'Le déroulé',
    programTitle: 'Au programme d’une session',
    programIntro: 'Chaque session dure 2h : un temps d’écoute, de démonstration et d’échange — puis le moment où c’est toi qui joues.',
    // 🚫 TEXTES DE DAVID — NE PAS REFORMULER les étapes existantes. Le 18/08/2026
    // il a demandé de COMPLÉTER le déroulé avec le Gonilélé et la calebasse :
    // l'étape 4 est un AJOUT, et la dernière étape reçoit une phrase de plus.
    // Les mots d'origine sont intacts. Ce déroulé doit rester identique à celui
    // de l'email de confirmation (`supabase/functions/_shared/showcase-email.ts`).
    program: [
      { t: 'Le Neotone en live', d: 'Je joue devant vous : le son brut, puis avec effets (octaver, réverbe, looper) et au chant — l’interface projetée à l’écran.' },
      { t: 'Handpan Constellation Studio, l’app qui rend la musique visible', d: 'Démonstration en direct : les couleurs, les constellations d’accords, et comment on apprend en voyant la musique plutôt qu’en déchiffrant des partitions.' },
      { t: 'Le son acoustique & les micros', d: 'Mes deux handpans acoustiques Yishama, sonorisés par les micros Hisong et Muling — pour comparer et entendre la différence.' },
      { t: 'Le Gonilélé et la calebasse', d: 'La harpe africaine Gonilélé et la calebasse sont sorties elles aussi : je les joue, j’explique comment on les aborde — et si tu es venu·e pour elles, tu es exactement au bon endroit.' },
      { t: 'Vos questions', d: 'Un temps d’échange ouvert : je réponds à tout le monde, du curieux débutant au musicien confirmé.' },
      { t: 'À votre tour de jouer', d: 'Essayez les deux Neotone — l’un sur enceinte, l’autre au casque — et mes deux handpans acoustiques Yishama. Prenez le temps de ressentir chaque instrument. Le Gonilélé et la calebasse sont là aussi : prenez-les en main.' },
    ],
    // ── DÉMO EN SITUATION (18/08/2026, mots de David) — ⚠️ « SELON LE PUBLIC
    // INTÉRESSÉ » : ce n'est PAS systématique, et ça ne doit jamais être promis
    // comme acquis. Quelqu'un qui viendrait exprès pour le tambour et repartirait
    // sans l'avoir vu serait plus déçu que s'il n'en avait jamais entendu parler.
    // 🚫 NE RIEN INVENTER : « l'Âme du tambour » est un NOM PROPRE donné tel quel
    // par David (aucune origine, matière ni fabricant connus — ne pas en écrire) ;
    // « sono Bose professionnelle en condition concert » et « pédale d'octaver »
    // sont ses termes, aucun modèle précis n'est connu ; aucun nombre
    // d'instruments disponibles n'est avancé.
    // Ce texte doit rester IDENTIQUE à celui de l'email de confirmation
    // (`supabase/functions/_shared/showcase-email.ts`, clés `bonusTitle`/`bonus`).
    programBonusTitle: 'Et parfois, ça va plus loin',
    programBonus: 'Selon le public intéressé, la séance peut s’ouvrir davantage : une démo du Gonilélé en situation — avec les effets et la pédale d’octaver, sur sono Bose professionnelle en condition concert —, la calebasse, et même le tambour chamanique « l’Âme du tambour ». Ce n’est pas systématique : ça dépend des personnes présentes ce jour-là et de ce qui les intéresse. Dis-moi ce qui t’attire, j’en tiens compte.',
    programNote: 'Enfants bienvenus, sous la responsabilité de leurs parents. L’aspect démonstration, conférence et questions-réponses peut être un peu long pour les plus jeunes : prévoyez si besoin une activité calme, ou le relais d’un autre adulte.',
    // 🚨 PLUS AUCUNE ADRESSE EMAIL AFFICHÉE ICI (18/08/2026, demande de David :
    // « je ne veux plus que les gens voient mon email, je veux qu'ils
    // remplissent le formulaire pour que tout soit tracé »). Une demande écrite
    // en direct dans une boîte mail ne laisse AUCUNE trace en base — c'est
    // exactement ce qui a fait perdre des prospects (voir REPRENDRE-SITE-VITRINE.md).
    // Ne pas réintroduire de `mailto:` ni d'adresse en clair sur cette page.
    booking: 'Prise de rendez-vous uniquement par le formulaire : tu le remplis, ta demande m’arrive et je te réponds personnellement.',
    // ⚠️ `bookVisitCta` n'est PLUS affiché (18/08/2026) : la page portait DEUX
    // boutons côte à côte (« Réserver mon créneau au showroom (payant) » et
    // « Réserver un rendez-vous individuel ») qui ouvraient le même formulaire.
    // Clé conservée, pas supprimée — à retrancher seulement sur décision de David.
    bookVisitCta: 'Réserver mon créneau au showroom (payant)',
    bookPrivateCta: 'Réserver un rendez-vous individuel',
    agendaEyebrow: 'Agenda',
    // 🔎 06/09/2026 — le titre porte ce que les gens tapent (« essayer un
    //    handpan », « handpan Paris ») au lieu du seul mot d'agenda.
    agendaTitle: 'Essayer un handpan à Paris : les prochaines dates',
    // 🚨 RÉSERVATION OBLIGATOIRE (tranché par David le 17/08/2026) : « la
    // réservation est obligatoire, je veux savoir qui vient et récupérer les
    // infos des gens ». La page disait encore « Entrée libre — réservation
    // conseillée », ce qui laissait croire qu'on pouvait passer sans prévenir.
    // ⚠️ Le showcase reste GRATUIT : c'est la RÉSERVATION qui devient
    // nécessaire, jamais l'entrée qui devient payante. Ne pas réintroduire
    // « entrée libre », « réservation conseillée » ni « sans inscription ».
    agendaIntro: 'Présentation des Neotone par David Lesage — et découverte de tout ce qui se joue au Nid : handpans acoustiques Yishama, harpe africaine Gonilélé, calebasse, micros pour handpan. Tout est essayable sur place. Démo gratuite, réservée aux personnes qui envisagent un achat — une quinzaine de personnes, pas plus, pour que chacun ait le temps de jouer · réservation nécessaire.',
    agendaEmpty: 'Prochaines dates en préparation',
    agendaEmptyText: 'Les prochaines dates sont en cours de calage. Laisse-moi ton email : tu seras prévenu·e en premier, avant l’annonce publique.',
    agendaEmptyCta: 'Me prévenir de la prochaine date',
    agendaNextLabel: 'Prochaine date',
    agendaCount: '{n} date à venir',
    agendaCountPlural: '{n} dates à venir',
    // Mots de David (16/08/2026), affichés sous la date dans le hero.
    agendaSeats: 'Démo gratuite sur réservation, réservée aux projets d’achat · une quinzaine de personnes, pas plus',
    agendaCta: 'Être prévenu·e des prochaines rencontres',
    // 🚨 AFFICHÉ UNE SEULE FOIS DEPUIS LE 21/08/2026, AU-DESSUS DE LA LISTE.
    //    AVANT : ce titre était le <h3> de CHACUNE des cinq lignes de l'agenda.
    //    Cinq lignes, cinq fois le même titre, cinq fois le même tag, cinq fois
    //    la même adresse — et la seule chose qui changeait vraiment, la DATE,
    //    était en petit texte en dessous. David : « il y en a un peu partout
    //    dans tous les sens ». MAINTENANT : le titre de chaque ligne EST sa
    //    date (« samedi 23 août 2026 »), et ce libellé commun ne s'écrit
    //    qu'une fois, avec l'adresse, juste au-dessus de la liste.
    //    🚫 Ne pas le remettre dans la boucle : c'est ce qui rendait les cinq
    //       lignes indiscernables.
    agendaEventTitle: 'Rencontre Neotone — et tous les instruments à essayer',
    // ⓘ `agendaEventTag` n'est PLUS affiché sur chaque ligne — clé conservée.
    //    La gratuité est déjà dite trois fois autour de la liste :
    //    `agendaTitle` (« showcases publics GRATUITS »), `agendaIntro`
    //    (« Gratuit — nombre de places limitées ») et `agendaSeats`.
    agendaEventTag: 'Public · Gratuit',
    agendaEventTime: 'de {start} à {end}',
    // ── « À savoir avant de venir » (16/08/2026).
    // Ces trois règles ne vivaient que dans l'email de confirmation : quelqu'un
    // qui hésite encore, lui, ne les voyait NULLE PART. Elles sont maintenant
    // sur la page, avant même de réserver. Mots de David : l'horaire est ferme
    // (« "viens quand tu veux" c'est pour dire "à la DATE que tu veux" »), la
    // durée officielle est de 2h (13/11/2026 : la mention « plutôt 3h » a été
    // retirée à la demande de David), et l'invitation à
    // apporter quelque chose reste FACULTATIVE — un esprit de partage, pas une
    // condition d'entrée.
    agendaRulesTitle: 'À savoir avant de venir',
    agendaRuleTimeTitle: 'La date, tu la choisis — l’heure de début, non',
    agendaRuleTime: 'La session commence à l’heure, par une présentation. Arriver en retard, c’est rater des infos et obliger tout le groupe à repartir en arrière. Si tu arrives en avance, tu peux attendre en bas dans la cour — aucun souci.',
    // 🚨 « ta soirée » → « ton temps » le 21/08/2026 : même correction que
    //    `lieuTitle`, un showcase n'est pas forcément le soir.
    agendaRuleDurationTitle: 'Une rencontre de 2h',
    agendaRuleDuration: 'Le programme dure 2h : écoute, démonstration, échanges, puis le moment où c’est toi qui joues.',
    agendaRuleShareTitle: 'Apporte quelque chose à partager, si le cœur t’en dit',
    agendaRuleShare: 'Un jus de fruit, un gâteau, quelque chose à faire passer. Totalement facultatif, jamais une condition pour venir — c’est simplement dans un esprit de partage, pour que le moment soit convivial.',
    agendaBookCta: 'Réserver ma place',
    agendaMoreTitle: 'Tu ne peux pas venir — ou tu préfères un moment rien que pour toi ?',
    agendaMoreText: 'Réserve un rendez-vous individuel avec moi, à un autre moment qui te convient.',
    accessEyebrow: 'Comment venir',
    accessTitle: 'Venir au showroom, Paris 20ᵉ',
    accessMaps: 'Voir sur Google Maps →',
    access: [
      { icon: '🚌', t: 'Bus', d: 'Lignes 26 et 64 — arrêt Orteaux, à 3 min à pied (≈ 250 m). Ligne 76 — arrêt Bagnolet-Orteaux.' },
      { icon: '🚇', t: 'Métro', d: 'Ligne 9 — Maraîchers (5-7 min) ou Buzenval (10 min). Ligne 2 — Alexandre Dumas (10 min).' },
      { icon: '🚊', t: 'Tramway', d: 'Ligne T3b — station Marie de Miribel (12 min à pied).' },
    ],
  },
  // ============================================================
  // Page /a-propos — biographie de David Lesage.
  // ⚠️ PERSONNE RÉELLE. Chaque fait écrit ici est SOURCÉ :
  // parcours Conservatoire / Bac TMD / Marciac (ancien site Wix,
  // page « parcours »), The Voice saison 11 (auditions à l'aveugle
  // diffusées le 12/02/2022, TF1 — source tierce), Naxos / HONA
  // festival juin 2022 et HUG Hongrie juillet 2022 (récits d'entretien
  // Marketing/Recit-Mag + Recit-Yishama), les 2 Yishama reçus en
  // mai 2023 et le document d'août 2023 devenu l'app (mêmes récits),
  // Now Groove 2021, album L'Alliance du Phoenix (HelloAsso),
  // Le Nid 29 rue des Orteaux (site.ts).
  // 🚫 NE JAMAIS AJOUTER ICI : santé, psychothérapie, diagnostics,
  // famille, finances personnelles, vie privée, profils de personnalité.
  // 🚫 Ne pas dater le début du bêta-test Neotone tant que David n'a
  // pas tranché (l'ancien Wix dit 2021, /neotone dit 2023).
  //
  // ⚠️ RÈGLE ABSOLUE (rappel de David, 14/08/2026) : n'écrire ICI que
  // des faits sourcés ou des formulations qu'il a lui-même fournies.
  // INTERDIT : improviser une opinion, une préférence, un conseil ou une
  // interprétation émotionnelle à la 1re personne en son nom. En cas de
  // trou, écrire du factuel neutre — ou laisser le trou et le lui dire.
  //
  // Corrections apportées par David le 14/08/2026 :
  // - ngoni 2018 = le N'Goni de son thérapeute Fred Hervaud (détail qu'il
  //   rend public lui-même) ; la collaboration avec Joris = 2023.
  // - rencontre avec Yonathan : au BAR EXTÉRIEUR du festival (pas au port).
  // - scolarité : collège de Marciac D'ABORD, PUIS le lycée (bac TMD =
  //   Technique de Musique et de Danse, équivalent sport-études musique).
  // - solfège : 7h30/semaine sur 4 niveaux ; il ne sait toujours pas lire.
  // - Aora Mana : cadreur / réalisateur / monteur VR 360° / pilote de drone
  //   — il n'en est PAS co-fondateur.
  // - origine du « pont technique » : formateur Google + sonorisation et
  //   parc informatique du Salon Santé Nature (à Flourens ; le salon a
  //   changé plusieurs fois de lieu — correction de David du 14/08/2026,
  //   ce n'était PAS Toulouse).
  //
  // Corrections complémentaires de David (14/08/2026, 2e passe) :
  // - CALEBASSE = 2012 (il en joue comme percussion depuis 2012) ;
  //   NGONI = 2018 (celui de Fred Hervaud). Les deux sont vrais et
  //   distincts : ne JAMAIS les confondre (la phrase du site Résonances
  //   est ambiguë parce que le ngoni est fabriqué avec une calebasse).
  // - Bac TMD = 2012 (tranche le conflit 2010 / 2012).
  // - Le Nid : ouverture le 13 mars 2026.
  // - Marie-Christine Reculard = sa professeure de chant. PERSONNE RÉELLE :
  //   la description de sa méthode est citée VERBATIM de son site officiel
  //   https://www.mariechristinereculard.com/ — ne rien inventer, ne rien
  //   interpréter. Le lien entre sa méthode et le mode « Chanter & Jouer »
  //   est le propos de David lui-même.
  // ⚠️ « Chanter & Jouer » N'EST PAS accessible publiquement (capacité de
  //   laboratoire dans l'app) : ne jamais l'annoncer comme disponible.
  // ============================================================
  about: {
    title: 'À propos — David Lesage, musicien, pédagogue et inventeur',
    description: 'David Lesage, batteur de formation devenu joueur de handpan et chanteur : le Conservatoire, The Voice, Naxos et la scène internationale du handpan.',
    heroEyebrow: 'À propos',
    heroTitle: 'Batteur de formation, joueur de handpan, chanteur — et constructeur d’outils',
    heroLead:
      'Je suis David Lesage : batteur de formation devenu joueur de handpan, chanteur, pédagogue — et constructeur d’outils. Voici mon parcours, dans l’ordre, avec ses dates.',
    heroImgAlt: 'David Lesage, musicien',
    heroCtaStory: 'Lire l’histoire',
    heroCtaToday: 'Ce que je fais aujourd’hui',

    storyEyebrow: 'Mon histoire',
    storyTitle: 'De la batterie au handpan, par un long détour',
    storyIntro:
      'Les étapes, les rencontres et les dates qui mènent aux instruments que je joue et aux outils que je construis.',

    chapters: [
      {
        eyebrow: 'Les débuts',
        title: 'La batterie à 4 ans, puis le solfège',
        paras: [
          'J’ai commencé la musique à 4 ans, à la batterie. Dès mon premier cours, on m’a imposé la lecture de partitions. J’ai tout arrêté, et j’ai appris en autodidacte, à l’oreille.',
          'J’y suis revenu par les études, dans cet ordre : d’abord quatre ans au collège de jazz de Marciac — la section jazz adossée au festival, parrainée par Wynton Marsalis —, où je découvre l’improvisation vocale ; ensuite le lycée, avec un bac <strong>TMD — Technique de Musique et de Danse</strong>, obtenu en 2012 au lycée Saint-Sernin à Toulouse. C’est l’équivalent d’un sport-études, mais musique/études — on parle aussi d’horaires aménagés. Puis quatre ans au Conservatoire de Toulouse, dont je sors en 2013 avec un prix de batterie mention très bien.',
          'Pour « rattraper mon retard », j’ai eu 7h30 de cours de solfège par semaine, dans 4 niveaux différents. Je ne sais toujours pas lire la musique… tellement la pédagogie était déconnectée de la sensation et du sens, avec une approche uniquement tournée vers la musique classique.',
        ],
      },
      {
        eyebrow: 'Les détours',
        title: 'Vidéo, formation, réalité virtuelle',
        paras: [
          'J’ai monté des groupes, appris la captation et le montage vidéo, rejoint en 2017 l’équipe de Thierry Vanoffe comme formateur et créateur des vidéos de la chaîne Numéricoach, puis travaillé à partir de 2020 sur Aora Mana — l’une des premières plateformes de voyages initiatiques en réalité virtuelle — comme cadreur, réalisateur, monteur en réalité virtuelle 360° et pilote de drone.',
          'Je passe les auditions à l’aveugle de The Voice sur TF1, saison 11, avec un chant africain : <em>Koth Biro</em> — enregistrées le 21 décembre 2021, diffusées le 12 février 2022. À la suite de l’émission, je suis invité pour un concert solo en Côte d’Ivoire.',
          'En travaillant en tant que formateur Google, je réalise à quel point je suis doué pour trouver des solutions techniques et technologiques aux problèmes des gens. Mais déjà bien avant ça, je m’occupais de la sonorisation des conférences du Salon Santé Nature, à Flourens — le salon a changé plusieurs fois d’endroit —, et de leur parc informatique. J’ai toujours aidé les gens à trouver des astuces et solutions à leurs problèmes informatiques.',
        ],
      },
      {
        eyebrow: 'Transmettre',
        title: 'La calebasse, Now Groove et le ngoni',
        paras: [
          'Je joue de la calebasse, comme instrument de percussion, depuis 2012.',
          'À la calebasse, il me manquait la caisse claire et le charley. J’ai résolu le manque avec des œufs en plastique — un bricolage qui est devenu une façon de jouer, puis une façon d’enseigner.',
          'C’est devenu Now Groove (2021) : une méthode de rythme par appels-réponses et émoticônes visuelles, qui tient debout avec cinquante personnes dans la même salle.',
          'En 2018, alors que je suis dévasté par une rupture amoureuse, mon thérapeute Fred Hervaud me remet entre les mains son propre N’Goni : c’est ma rencontre avec l’instrument. En 2023 commence ma collaboration avec Joris Feuillâtre, autour de la harpe gonilélé, que je transmets aujourd’hui comme ambassadeur de La Maison du Ngoni. Mes cours et mes ateliers tournent sous Now Music Academy, portée par l’association Résonances Productions.',
        ],
      },
      {
        eyebrow: 'Le chant',
        title: 'Marie-Christine Reculard et le chant holistique',
        paras: [
          'Marie-Christine Reculard est ma professeure de chant. Elle a créé <em>Le Chant Holistique</em>, qu’elle décrit sur son site comme « une méthode unique de chant thérapeutique et énergétique par la voix, les couleurs, les voyelles sacrées, les mantras, le yoga et les techniques de respirations ». Son site : <a href="https://www.mariechristinereculard.com/" target="_blank" rel="noopener" class="underline">mariechristinereculard.com</a>.',
          'Sa méthode m’a inspiré, notamment pour un mode « Chanter & Jouer » — chanter en s’accompagnant au handpan — sur lequel je travaille pour Handpan Constellation Studio. Il est encore au stade de laboratoire : il n’est pas accessible dans l’application aujourd’hui.',
        ],
      },
      {
        eyebrow: 'Naxos, Grèce · juin 2022',
        title: 'Le concert qui m’a fait entrer dans le monde du handpan',
        paras: [
          'Je joue au HONA Festival, à Agia Anna. Quand j’arrive, je ne suis personne : la scène est minuscule, la sono est mauvaise, il n’y a pas de retour. Mais je propose quelque chose qu’on n’avait pas vu — je chante, je joue trois handpans en même temps, et je fais les percussions aux pieds et aux mains.',
          'Le lendemain, je croise un homme au bar extérieur du festival. Je ne sais pas qui c’est ; on m’explique que c’est l’un des meilleurs fabricants de handpan au monde. C’est Yonathan, de Yishama. Il m’écoute longuement, calmement, et n’essaie pas de me vendre ses instruments.',
          'Ce même été, on met entre mes mains le tout premier Neotone en version bêta. Un mois plus tard je joue au festival HUG en Hongrie, je passe par l’atelier, et je repars avec un Neotone bêta et un engagement clair : remonter les bugs et aider à faire évoluer l’instrument. Je le fais depuis — des milliers de retours plus tard, je connais personnellement Csaba, Norbert et l’équipe de Soundventure à Budapest.',
        ],
      },
      {
        eyebrow: 'Mai 2023 → août 2023',
        title: 'Deux instruments magnifiques, et aucun mode d’emploi',
        paras: [
          'En mai 2023, je reçois les deux handpans que Yonathan a dessinés pour moi : dix-huit notes chacun, accordés en 432 Hz, pensés pour une seule chose — que je puisse chanter en m’accompagnant, dans n’importe quelle tonalité.',
          'Il n’existait pas de méthode. Le handpan est un instrument du XXIᵉ siècle, encore en pleine évolution, souvent modal, et il y a presque autant de dispositions de notes que d’instruments.',
          'En août 2023, j’ouvre un document — juste pour arriver à voir quels accords je peux faire sur mes propres instruments. Quelques mois plus tard, Yonathan me suggère d’en faire un petit livret d’accords, pour moi. J’ai fait le livret. Il est devenu une application.',
        ],
      },
    ],

    quoteNaxos: 'À ce moment-là, je ne réalise pas que je rentre dans un cercle ultra-privé du monde du handpan international.',
    quoteNaxosSource: 'Ce que je raconte de ce concert',
    quoteShips: 'C’est comme si j’avais deux vaisseaux spatiaux, mais que je ne savais pas les piloter.',
    quoteShipsSource: 'Mes deux Yishama, les premiers mois',

    linkYishama: 'Mon histoire avec Yonathan et mes deux Yishama',
    linkApp: 'Découvrir Handpan Constellation Studio',

    todayEyebrow: 'Aujourd’hui · Paris 20ᵉ',
    todayTitle: 'Musicien, prof, et constructeur d’outils',
    todayIntro:
      'Je suis intermittent du spectacle, installé à Paris. Le Nid, au 29 rue des Orteaux dans le 20ᵉ, est le lieu que je porte avec Iris Chasles, ouvert le 13 mars 2026 : un lieu à taille humaine, dans l’est parisien, où l’on reçoit en petit comité. Cinq propositions s’y croisent — concerts, workshop de rythme à la calebasse, cours individuels, atelier de yoga et accompagnement psycho-corporel —, auxquelles s’ajoutent les présentations d’instruments, gratuites et sur inscription. On peut y toucher, essayer, écouter, et repartir avec son Neotone le jour même. Mes deux Yishama y sont aussi, pas à vendre, juste pour être joués. Le programme complet est publié par l’association Résonances Productions.',
    today: [
      { t: 'Je joue', d: 'Handpan, voix, calebasse et ngoni sur scène : 112 dates recensées de 2009 à 2026, dans 7 pays — dont 21 à Jazz in Marciac, deux éditions du Sziget à Budapest, l’Everness Festival en Hongrie et une première partie d’Amadou &amp; Mariam. Deux opus enregistrés sous le titre L’Alliance du Phoenix, et des rencontres gratuites au Nid presque chaque mois.' },
      { t: 'J’enseigne', d: 'Now Music Academy : handpan, rythme à la calebasse et harpe gonilélé, en visio partout dans le monde ou en présentiel à Paris. Je réponds personnellement.' },
      { t: 'Je construis', d: 'Handpan Constellation Studio rend l’harmonie visible par les couleurs, les formes et les émotions. Guso Facile fait la même chose pour l’administratif des intermittents.' },
      { t: 'Je fais le pont', d: 'Bêta-testeur Neotone (Soundventure, Budapest), ambassadeur et affilié Yishama, ambassadeur La Maison du Ngoni.' },
    ],

    milestonesEyebrow: 'Repères',
    milestonesTitle: 'Quelques jalons datés',
    milestones: [
      { y: '2012', t: 'Bac TMD — Technique de Musique et de Danse, lycée Saint-Sernin, Toulouse.' },
      { y: '2012', t: 'Je commence la calebasse, comme instrument de percussion.' },
      { y: '2013', t: 'Prix de batterie, mention très bien — Conservatoire de Toulouse.' },
      { y: '2018', t: 'Je découvre le ngoni — celui de mon thérapeute, Fred Hervaud.' },
      { y: '2021', t: 'Now Groove — ma méthode de rythme visuelle à la calebasse.' },
      { y: 'Févr. 2022', t: 'The Voice saison 11 (TF1) : audition à l’aveugle enregistrée le 21/12/2021, diffusée le 12/02/2022. Puis un concert solo en Côte d’Ivoire.' },
      { y: 'Juin 2022', t: 'HONA Festival, Naxos. Rencontre avec Yonathan (Yishama), premier Neotone bêta en main.' },
      { y: 'Juil. 2022', t: 'Festival HUG, Hongrie. Je repars de l’atelier avec un Neotone bêta.' },
      { y: '2023', t: 'Début de ma collaboration avec Joris Feuillâtre (harpe gonilélé).' },
      { y: 'Mai 2023', t: 'Je reçois mes deux handpans Yishama : 18 notes chacun, 432 Hz.' },
      { y: 'Août 2023', t: 'Le document qui deviendra Handpan Constellation Studio.' },
      { y: '13 mars 2026', t: 'Ouverture du Nid, 29 rue des Orteaux, Paris 20ᵉ.' },
      { y: 'Aujourd’hui', t: 'Le Nid, Paris 20ᵉ — cours, essais et rencontres.' },
    ],

    visionEyebrow: 'Ma vision pédagogique',
    visionTitle: 'Le handpan, un instrument d’accompagnement à part entière',
    visionIntro:
      'Avec cette approche, le handpan prend enfin sa place aux côtés de la guitare et du piano. Grâce aux « 4 Magiques » (I-IV-V-vi en majeur, i-VI-III-VII en mineur), n’importe qui peut accompagner les morceaux qu’il aime en quelques minutes, tout en abordant la théorie comme un jeu.',
    pillars: [
      { t: 'Visible', d: 'La couleur, la géométrie et l’émotion remplacent le jargon. On voit la musique avant de la nommer.' },
      { t: 'Accessible', d: 'Tutoiement, simplicité, chaleur. De l’enfant curieux au musicien confirmé — je réponds personnellement.' },
      { t: 'Vérifiable', d: 'Conservatoire de Toulouse, scène, bêta-test Neotone au long cours : des repères datés, que chacun peut vérifier.' },
    ],

    proofsEyebrow: 'Mes repères',
    proofsTitle: 'Crédibilité & parcours',
    proofsIntro: 'Des repères datés et vérifiables.',
    proofs: [
      'Prix de batterie mention très bien · Conservatoire de Toulouse (2013)',
      'Collège de jazz de Marciac · quatre ans',
      'Ambitus vocal de cinq octaves',
      'The Voice saison 11 · audition à l’aveugle (TF1, 12/02/2022)',
      '112 dates de scène recensées · 2009–2026, 7 pays',
      'Intermittent du spectacle',
      'Bêta-testeur Neotone (Soundventure, Budapest)',
      'Ambassadeur et affilié Yishama',
      'Ambassadeur La Maison du Ngoni',
      'Le Nid · 29 rue des Orteaux, Paris 20ᵉ',
      'Résonances Productions · association loi 1901',
      'L’Alliance du Phoenix · Opus I & II',
    ],

    collabEyebrow: 'Collaborations',
    collabTitle: 'Tu as un projet ? Parlons-en.',
    collabIntro: 'Pédagogie musicale, handpan, mes outils — ou tout autre projet, même hors Neotone. Marques, organisateurs, médias, collaborateurs : la porte est ouverte.',
    collabCta1: 'Travaillons ensemble',
    collabCta2: 'Me contacter',
  },
  contact: {
    title: 'Contact — David Lesage, musicien & pédagogue',
    description:
      'Je réponds personnellement à chaque message — un musicien, pas un service client. Pour ton achat, tes cours, l’app ou une collaboration : écris-moi.',
    eyebrow: 'Contact',
    title2: 'Une question ? Parlons-en.',
    intro: 'Je réponds personnellement à chaque message — je ne suis pas un service client, mais un musicien qui joue le Neotone au quotidien. Pour choisir ton modèle, ton bois, ou organiser ta venue : écris-moi. Les Neotone ne se louent pas et ne se prêtent pas : pour en essayer un, viens au showroom.',
    coords: { email: 'Email — réponse rapide', phone: 'Téléphone', showroom: 'Showroom · sur rendez-vous' },
    form: { name: 'Nom & prénom', email: 'Email', phone: 'Téléphone', phoneHelp: 'Pour que je puisse te rappeler rapidement.', phoneError: 'Indique un numéro de téléphone valide (8 à 15 chiffres, indicatif international accepté : +33, +1…).', subject: 'Sujet', message: 'Message', submit: 'M’écrire', note: 'Sinon, écris-moi directement à' },
    subjects: ['Achat d’un Neotone', 'Cours', 'Handpan Constellation Studio', 'Collaboration', 'Presse', 'Autre'],
  },
  legal: {
    title: 'Mentions légales — David Lesage',
    description:
      'Mentions légales et conditions du site David Lesage : éditeur, hébergement, propriété intellectuelle, prix et TVA. Showroom 29 rue des Orteaux, Paris 20ᵉ.',
    h1: 'Mentions légales du site David Lesage',
    blocks: [
      { h: 'Éditeur', p: 'David Lesage — musicien, pédagogue et inventeur. Showroom : 29 rue des Orteaux, 75020 Paris. Email : contact@lesagedavid.fr · Téléphone : +33 6 10 73 31 52.' },
      { h: 'Hébergement', p: 'Site statique généré avec Astro, hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis — vercel.com. Nom de domaine géré par OVH SAS, 2 rue Kellermann, 59100 Roubaix, France.' },
      { h: 'Propriété intellectuelle', p: 'Les contenus, textes, photographies et vidéos de ce site sont la propriété de leurs auteurs respectifs. Les photographies et spécifications produit Neotone proviennent de la documentation officielle Soundventure Ltd. David Lesage est ambassadeur indépendant Neotone.' },
      { h: 'Prix & TVA', p: 'Tous les prix affichés sont indicatifs et peuvent évoluer sans préavis. Les taux de TVA appliqués par le calculateur sont les taux standards en vigueur en 2026 ; les frais de douane hors UE restent à la charge de l’acheteur.' },
    ],
  },
  // ── CONDITIONS GÉNÉRALES (page /conditions-generales) ─────────────────────
  // 🚨 PAGE JURIDIQUE PUBLIÉE AU NOM D'UNE PERSONNE RÉELLE. Même règle que la
  // page /a-propos : rien d'inventé, chaque affirmation est vérifiable dans le
  // dépôt ou dans les faits. Sources de chaque affirmation, vérifiées le
  // 17/08/2026 :
  //  · Identité de l'éditeur → recopiée MOT POUR MOT du bloc `legal` ci-dessus
  //    (aucun SIRET ni forme juridique n'y figure : ne PAS en inventer un).
  //  · Données collectées → BookingForm.astro, ContactPage.astro,
  //    BetaNotice.astro, MulingOrderForm.astro + l'objet `profile` de
  //    supabase/functions/site-lead/index.ts.
  //  · Supabase hébergé en Irlande → projet zqcuhnjjrgmybftppkcl, région
  //    `eu-west-1` (API Supabase).
  //  · Fonctions serveur aux États-Unis → en-tête `x-vercel-id: lhr1::iad1::…`
  //    sur https://www.lesagedavid.fr/api/subscribe (iad1 = Washington).
  //  · Messagerie chez Google → MX de lesagedavid.fr = aspmx.l.google.com,
  //    SPF `include:_spf.google.com`.
  //  · Aucun cookie / aucune mesure d'audience → aucun `set-cookie` en prod,
  //    aucune occurrence de @vercel/analytics, gtag, fbq, matomo… dans le dépôt.
  //    localStorage sert UNIQUEMENT à mémoriser la langue (Layout.astro).
  //  · Google Fonts + i.ytimg.com chargés à l'affichage → Layout.astro,
  //    YouTube.astro (vérifiés présents dans le HTML de production).
  //  · Muling (Chine) destinataire → MULING_EMAIL = '85846599@qq.com' (QQ /
  //    Tencent, Chine) dans muling-order/index.ts ; les champs listés dans la
  //    page sont EXACTEMENT ceux de `mulingHtml()` (nom, email, téléphone,
  //    quantité, pays, adresse, consigne de livraison, montant, référence — le
  //    message libre n'y est PAS, il ne part qu'en `admin_note`).
  //  · Paiement Muling en Allemagne → `BANK` du même fichier : IBAN DE17…,
  //    BIC SXPYDEHH, « Banking Circle S.A. — succursale allemande », bénéficiaire
  //    = le fabricant lui-même. Argent et données ne suivent PAS le même chemin.
  //  · Rôle de démonstrateur + affiliation perçue par Résonances Productions →
  //    mots de David du 17/08/2026 (voir le commentaire de la section). Le
  //    « association loi 1901 » vient du bloc `showroom` de ce fichier, déjà
  //    publié. Ne rien affirmer de plus sur le lien juridique : rien d'autre
  //    n'est sourcé.
  //  · Stripe = lecture des tarifs seulement → api/prices.js, src/lib/prices.ts.
  //  · Lien de désinscription → Edge Function `unsubscribe-updates` ACTIVE.
  //  · Snipcart est dans le code mais DÉSACTIVÉ en production (aucune clé
  //    PUBLIC_SNIPCART_KEY) → volontairement non cité, aucun paiement sur le site.
  // ⚠️ `version` DOIT rester égal à TERMS_VERSION dans site-lead/index.ts ET
  //    dans muling-order/index.ts (les TROIS) : c'est ce couple qui permet de
  //    savoir quel texte chaque personne a accepté. Changer le texte → changer
  //    les trois, jamais un seul.
  //    (17/08/2026 : la version n'a PAS été incrémentée en ajoutant la case
  //    facultative « nouveautés » — ce texte-ci n'a jamais été mis en ligne, donc
  //    personne n'a accepté la version antérieure. À la prochaine modification
  //    après déploiement, incrémenter.)
  terms: {
    title: 'Conditions générales — David Lesage',
    description:
      'Conditions générales du site David Lesage : ce que je collecte dans les formulaires, pourquoi, avec quels outils, combien de temps je le garde, et comment exercer tes droits.',
    h1: 'Conditions générales',
    versionLabel: 'Version',
    version: '2026-08-19',
    updatedLabel: 'Dernière mise à jour',
    updated: '19 août 2026',
    lead: 'Cette page dit en clair ce qui se passe quand tu remplis un formulaire sur ce site : ce que je collecte, pourquoi, avec quels outils, combien de temps je le garde, et comment tu reprends la main quand tu veux. Pas de jargon. Si quelque chose n’est pas clair, écris-moi — c’est moi qui lis.',
    // Mention voulue par David (17/08/2026) : le dispositif se construit, le texte suivra.
    // Ne pas la retirer sans son accord — elle est là pour ne pas faire passer un cadre
    // en cours d’installation pour un cadre définitif.
    inProgress:
      'Ce document accompagne la mise en place d’un écosystème encore en construction — le site, l’application, le showroom et les partenariats avec les fabricants s’installent progressivement. Il évoluera donc au fil de cette mise en place. La version en vigueur est celle indiquée ci-dessus, et c’est celle que tu acceptes en cochant la case d’un formulaire.',
    sections: [
      {
        h: 'Qui est responsable',
        p: 'David Lesage — musicien, pédagogue et inventeur. Showroom : 29 rue des Orteaux, 75020 Paris. Email : contact@lesagedavid.fr · Téléphone : +33 6 10 73 31 52. Il n’y a pas de service marketing derrière ce site : c’est moi qui décide de ce qui est collecté, moi qui le lis, et moi qui te réponds.',
        items: [] as string[],
      },
      {
        // ⚠️ MOTS DE DAVID (17/08/2026), à ne pas « améliorer » : « c'est
        // résonances productions qui reçoit les fonds, David est un
        // démonstrateur, je ne suis pas directement rémunéré. Résonances reçoit
        // cet argent, c'est du partenariat d'affiliation. »
        // « association loi 1901 » est repris du bloc `showroom` de ce même
        // fichier (déjà publié sur le site) — aucun autre lien juridique entre
        // David et l'association n'est affirmé ici, parce qu'aucun n'est sourcé.
        //
        // (17/08/2026) IDENTIFICATION DE L'ASSOCIATION ajoutée. Source unique :
        // https://www.resonancesproductions.org/association (page publique de
        // l'association), transmise par David. Rien d'autre n'a été déduit :
        // pas de n° de TVA, pas de nom de dirigeant, pas d'autre date.
        // 🚨 L'ÉDITEUR DU SITE RESTE DAVID LESAGE, personne physique (voir la
        // section « Qui est responsable » ci-dessus et la page Mentions
        // légales). La question « éditer le site au nom de l'association ? »
        // est en attente d'arbitrage — ajouter une identification n'est PAS
        // transférer une responsabilité. Ne pas modifier ce point sans David.
        h: 'Mon rôle, et qui perçoit l’argent',
        p: 'Autant le dire d’emblée, ça évite les malentendus : je présente sur ce site des instruments fabriqués par des partenaires — Neotone, Yishama, les micros, les harpes Gonilélé. J’interviens comme démonstrateur, et je ne suis pas rémunéré directement par ces ventes.',
        items: [
          'Ces partenariats sont des partenariats d’affiliation : ils donnent lieu à une rémunération, et c’est l’association Résonances Productions (association loi 1901 à but non lucratif) qui la perçoit, pas moi à titre personnel.',
          'Pour que tu saches précisément de qui il s’agit, voici son identification : Résonances Productions, association loi 1901 à but non lucratif, déclarée à la sous-préfecture de Pamiers et publiée au Journal officiel des associations le 28 octobre 2017 — n° RNA W092002501, SIRET 919 514 075 00010, code APE 9001Z (arts du spectacle vivant). Siège social : 2 impasse des Bleuets, 09600 Aigues-Vives. Adresse de correspondance : 29 rue des Orteaux, 75020 Paris. Courriel : contact@resonancesproductions.org.',
          'Cette identification dit qui perçoit ces sommes, et rien de plus : l’éditeur de ce site est David Lesage, personne physique — c’est lui le responsable de cette page et de tes données, comme indiqué juste au-dessus et sur les mentions légales.',
          'Ça ne change rien à ce que je te dis d’un instrument : je te réponds en musicien qui joue ces instruments au quotidien, et je préfère te dire qu’un instrument ne te convient pas plutôt que de te le vendre.',
          'Aucun paiement n’est encaissé sur ce site, ni par moi. Les achats se font ailleurs : sur la boutique HelloAsso de Résonances Productions, dans l’application pour son abonnement, ou directement auprès du fabricant pour un micro Muling.',
          'Abonnement à l’application (formule Essentiel, 3,49 € TTC par mois) : il commence par un mois d’essai gratuit, pour lequel une carte bancaire est enregistrée à l’inscription. Sans arrêt de ta part avant la fin de l’essai, l’abonnement démarre automatiquement puis se renouvelle chaque mois par tacite reconduction. Tout mois commencé est dû et n’est pas remboursé ; tu peux arrêter à tout moment, l’arrêt prend effet pour le mois suivant.',
        ],
      },
      {
        h: 'Ce que tu me donnes, formulaire par formulaire',
        p: 'Rien n’est collecté à ton insu : tout vient de ce que tu écris toi-même. Les champs facultatifs restent vides si tu n’y touches pas.',
        items: [
          'Réservation (venue au showroom, place à une rencontre, rendez-vous individuel, demande de code de remise Neotone) : prénom, nom, email, téléphone si tu le donnes, nombre de personnes, date visée, jusqu’à trois créneaux que tu proposes, type et format de séance (sur place ou en visio), instruments que tu veux découvrir, modèle Neotone envisagé, pays, compte de réseau social, comment tu m’as connu, depuis quand tu joues, ce que tu aimerais réussir, et ton message.',
          'Contact : nom et prénom, email, sujet, message.',
          'Liste d’attente de l’application : prénom, nom, email, si tu as déjà un handpan et lequel, la ou les casquettes que tu déclares (pour toi, pour enseigner, pour fabriquer), ton objectif, ton nombre d’élèves et — si tu fabriques des handpans — ton pays, le nombre de notes que tu produis, les métaux que tu travailles et ta façon de fixer tes prix. Plus ta motivation, si tu candidates comme bêta-testeur.',
          'Commande du micro Muling : prénom, nom, email, téléphone, quantité, adresse de livraison complète, consignes pour le livreur, message, puis la preuve de virement que tu déposes (image ou PDF).',
          'Dans tous les cas s’ajoutent automatiquement : la langue du site, la page d’où part ta demande, la date et l’heure auxquelles tu as accepté ces conditions avec leur numéro de version, et — si tu as coché la seconde case, celle qui est facultative — la date à laquelle tu as accepté de recevoir mes nouveautés.',
        ],
      },
      {
        h: 'Ce que j’en fais',
        // ⚠️ Le compte annoncé ici doit suivre le nombre d'items ci-dessous.
        p: 'Trois choses, pas une de plus.',
        items: [
          'Te répondre. C’est la raison d’être de chaque formulaire : je lis et je réponds personnellement.',
          'Organiser ce que tu as demandé : confirmer un créneau, préparer les instruments pour ta venue, faire suivre une commande. Une demande de rendez-vous individuel crée aussi une proposition de cours dans mon agenda, à l’intérieur de l’application.',
          'Te tenir au courant de mes nouveautés — mais seulement si tu as coché la seconde case du formulaire, celle qui est facultative et qui n’est jamais cochée d’avance : une nouvelle date de rencontre, l’ouverture de l’application, un nouvel instrument. Si tu ne la coches pas, je ne t’écris que pour ta demande, et rien d’autre. Si tu la coches, j’écris peu, et je cible : selon la porte par laquelle tu es entré et selon ce que tu as déclaré t’intéresser, tu ne reçois pas la même chose que quelqu’un d’autre. Tu peux dire stop quand tu veux, sans avoir à te justifier.',
        ],
      },
      {
        // ── PHOTOS ET VIDÉOS SUR PLACE (19/08/2026) ────────────────────────────
        // 🚨 DÉCISION DE DAVID, ses mots : « ajoute aux conditions générales SANS
        // RAJOUTER DE BOUTONS SUPPLÉMENTAIRES ; les gens sont censés lire, s'ils
        // ne le font pas c'est leur responsabilité, mais je n'ai pas envie
        // d'alourdir le formulaire. » Les trois boutons radio « droit à l'image »
        // ont donc été RETIRÉS du formulaire — ne rien écrire ici qui laisse
        // croire qu'un consentement est recueilli à l'inscription.
        // 🚨 SON INTENTION, ses mots, c'est le cœur du message et il ne doit pas
        // être noyé dans du juridique : « ce qui m'importe ce n'est pas le visage
        // spécifiquement de la personne, mais de MONTRER L'AMBIANCE GÉNÉRALE DU
        // LIEU ET DE CE QUI S'Y PARTAGE, POUR DONNER ENVIE À D'AUTRES DE VENIR. »
        // ⚠️ Le floutage par défaut n'est pas une promesse commerciale : c'est ce
        // que David fait RÉELLEMENT aujourd'hui faute de savoir qui accepte.
        // Ne rien ajouter ici qui ne soit pas vrai dans les faits.
        h: 'Photos et vidéos prises sur place',
        p: 'Je photographie et je filme ce qui se passe ici : les rencontres, les rendez-vous au showroom, les instruments qui passent de main en main. J’en publie une partie sur ce site et sur mes réseaux. Ce qui m’importe, ce n’est pas ton visage en particulier : c’est de montrer l’ambiance générale du lieu et de ce qui s’y partage, pour donner envie à d’autres de venir.',
        items: [
          'Par défaut, je floute les visages. C’est ce que je fais aujourd’hui : tant que quelqu’un ne m’a pas dit qu’il était d’accord, je ne le publie pas de façon reconnaissable.',
          'Tu peux me dire non, et tu n’as rien à justifier : un mot sur place suffit, ou un email à contact@lesagedavid.fr. Avant comme après la publication — si une photo ou une vidéo est déjà en ligne, je la retire ou je te floute.',
          'Tu peux aussi me dire oui, si tu veux bien apparaître à visage découvert : dis-le-moi sur place ou par email. C’est ce qui me permet de publier de vraies images de groupe plutôt que des visages effacés.',
          'Dans les deux cas, tu peux changer d’avis quand tu veux, dans un sens comme dans l’autre.',
        ],
      },
      {
        h: 'Sur quelle base',
        p: 'Sur ton consentement — et il y a deux cases, parce qu’il y a deux choses différentes. Tu peux retirer l’un comme l’autre à tout moment : ça n’annule pas ce qui a déjà été fait, mais ça arrête tout pour la suite.',
        items: [
          'La case « J’accepte les conditions générales » est obligatoire : sans elle je ne peux pas traiter ta demande. La date de ton acceptation est enregistrée avec le numéro de version de cette page — c’est ce qui permet de savoir plus tard quel texte exactement tu avais sous les yeux.',
          'La case « Je veux être informé·e des prochaines dates et des nouveautés » est facultative, et elle n’est jamais cochée d’avance. Elle ne conditionne rien : ton formulaire part exactement pareil si tu la laisses vide. Accepter les conditions générales ne vaut pas accord pour recevoir mes nouveautés — c’est pour ça que ce sont deux cases et non une.',
          // Droit à l'image (19/08/2026) : décision de David — AUCUN bouton
          // supplémentaire dans le formulaire. Il ne faut donc surtout pas
          // écrire ici qu'un consentement est recueilli à l'inscription : il ne
          // l'est pas. On renvoie à la section dédiée, qui dit la vraie règle
          // (floutage par défaut + opposition sur simple demande).
          'Les photos et les vidéos prises sur place ne passent par aucune case de ce formulaire : la règle est le floutage par défaut, et il te suffit de me le dire pour t’y opposer. C’est la section « Photos et vidéos prises sur place » qui la décrit.',
          'Pour une commande de micro, tes coordonnées de livraison sont en plus tout simplement nécessaires pour que le colis parte.',
        ],
      },
      {
        h: 'Les outils qui voient passer tes données',
        p: 'Je ne vends ni ne loue aucune donnée, à personne, jamais. Voici la liste complète des services qui interviennent réellement.',
        items: [
          'Supabase — la base de données où tes réponses sont enregistrées, et l’espace de stockage des preuves de virement. Le projet est hébergé en Irlande, dans l’Union européenne.',
          'Vercel — l’hébergeur du site. Les petites fonctions serveur qui relaient les formulaires s’exécutent aux États-Unis.',
          'La messagerie contact@lesagedavid.fr — c’est là qu’arrivent les notifications et que je te réponds. Elle est hébergée chez Google.',
          'Google Fonts et les vignettes YouTube — le site charge ses polices d’écriture et les miniatures des vidéos depuis les serveurs de Google. Aucune de tes réponses ne leur est transmise, mais l’adresse IP de ton navigateur, oui.',
          'YouTube — une vidéo ne se charge que si tu cliques dessus, et elle passe par youtube-nocookie.com. Tant que tu ne cliques pas, rien ne part.',
          'Muling Musical Instruments Co., Ltd. (Chine) — uniquement si tu commandes un micro : c’est le fabricant qui expédie, ta commande lui est donc envoyée par email, à une adresse chinoise. Ce message contient ton nom, ton email, ton téléphone, la quantité commandée, ton pays, ton adresse complète, tes consignes de livraison, le montant et la référence de commande. Une case dédiée te le demande explicitement avant l’envoi. Le fait que le virement, lui, parte sur un compte allemand n’y change rien : ces informations partent bien en Chine.',
          'OVH — le nom de domaine lesagedavid.fr.',
          'HelloAsso — certains produits, cours et stages s’achètent sur la boutique HelloAsso de Résonances Productions. En cliquant, tu quittes ce site : c’est alors la politique de HelloAsso qui s’applique, et rien de ce que tu saisis là-bas ne passe par ici.',
          'Stripe — le site y lit les tarifs affichés de l’application, et rien d’autre : aucune donnée personnelle ne lui est envoyée depuis ce site. L’abonnement et son paiement se font dans l’application, sur son propre site.',
        ],
      },
      {
        h: 'Ce qui sort de l’Union européenne',
        p: 'Autant le dire franchement : une partie du chemin passe hors d’Europe. La base de données, elle, reste en Irlande.',
        items: [
          'Les fonctions serveur qui relaient les formulaires s’exécutent aux États-Unis, chez Vercel.',
          'Ma messagerie est hébergée chez Google, société américaine — donc les emails que nous échangeons aussi.',
          'Les polices d’écriture et les vignettes vidéo sont chargées depuis des serveurs de Google.',
          // ⚠️ Vérifié dans supabase/functions/muling-order/index.ts : MULING_EMAIL
          // = 85846599@qq.com (QQ / Tencent, Chine) et `mulingHtml()` liste
          // exactement ces champs. Le compte bancaire est allemand (BANK.iban =
          // DE17…), mais l'argent et les données ne suivent PAS le même chemin :
          // ne jamais laisser entendre que rien ne sort d'Europe.
          'Pour une commande de micro uniquement, ta commande part en Chine, par email, chez le fabricant : nom, email, téléphone, quantité, pays, adresse complète, consignes de livraison, montant et référence. C’est indispensable pour qu’il puisse t’expédier le colis. Attention à ne pas confondre avec le paiement, qui lui reste en Europe : ce sont deux chemins différents.',
        ],
      },
      {
        h: 'Combien de temps je garde tout ça',
        // ⚠️ Ne PAS réintroduire « ou tu cliques dans un de mes emails ». Depuis le 31/10/2026, des
        // e-mails peuvent suivre les clics (0299, 0303), mais un clic ne remet pas le compteur à
        // zéro : la règle reste 3 ans après le dernier ÉCHANGE, décision de David.
        p: 'Trois ans après notre dernier échange. Et le compteur repart de zéro à chaque nouvel échange : tu m’écris, tu me réponds, tu réserves, tu commandes, et les trois ans recommencent. Si plus rien ne se passe pendant trois ans, tes informations sont effacées. Tu peux évidemment demander leur effacement bien avant — voir plus bas.',
        items: [] as string[],
      },
      {
        h: 'Cookies et mesure d’audience',
        p: 'Ce site ne dépose aucun cookie. Il n’utilise aucun outil de mesure d’audience, aucun pixel publicitaire, aucun traceur — c’est pour ça qu’il n’y a pas de bandeau à accepter en arrivant. La seule chose que ton navigateur retient localement, c’est la langue que tu as choisie : elle ne quitte jamais ton appareil. Les e-mails, eux, sont une autre chose : leur ouverture et les clics sur leurs liens sont mesurés, par une image invisible et par des liens suivis. Cela fait partie des conditions d’utilisation de l’application, et c’est expliqué dans sa politique.',
        items: [] as string[],
      },
      {
        h: 'Tes droits, et comment les exercer',
        p: 'Un seul geste suffit : écris à contact@lesagedavid.fr. Pas de formulaire à remplir, pas de justificatif à fournir tant que je n’ai pas de doute sérieux sur ton identité. Je te réponds personnellement, dans un délai d’un mois au maximum.',
        items: [
          'Accès — savoir exactement ce que j’ai sur toi ; je peux t’en envoyer la copie.',
          'Rectification — corriger une information fausse ou dépassée.',
          'Effacement — tout supprimer.',
          'Opposition — refuser un usage, en particulier les emails de nouveautés.',
          'Portabilité — récupérer ce que tu m’as donné dans un fichier réutilisable ailleurs.',
          'Limitation — demander que tes informations soient mises de côté le temps qu’on règle un désaccord.',
          'Retrait du consentement — à tout moment, sans avoir à te justifier.',
        ],
      },
      {
        h: 'Ne plus recevoir mes emails',
        p: 'Chaque email de nouveautés contient un lien de désinscription : un clic, c’est réglé. Sinon, une ligne à contact@lesagedavid.fr suffit — « stop » fait très bien l’affaire, et tu n’as rien à justifier. Ça n’annule ni un rendez-vous ni une commande en cours : les messages nécessaires au suivi de ta demande, eux, continuent de partir.',
        items: [] as string[],
      },
      {
        h: 'Si tu n’es pas d’accord avec moi',
        p: 'Tu peux introduire une réclamation auprès de la CNIL, l’autorité française de protection des données : CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 — www.cnil.fr. Mais écris-moi d’abord si tu veux : c’est plus rapide, et je préfère régler les choses directement.',
        items: [] as string[],
      },
      {
        h: 'Sécurité',
        p: 'Le site est servi en HTTPS de bout en bout. La base de données n’est accessible qu’avec des identifiants dédiés, et ses règles d’accès font que seul mon compte administrateur peut lire les demandes. Les preuves de virement déposées lors d’une commande vont dans un espace de stockage privé, jamais public. Aucune donnée bancaire ne se saisit sur ce site : aucun paiement n’y est encaissé.',
        items: [] as string[],
      },
      {
        h: 'Rendez-vous, rencontres et commandes',
        p: 'Aucun paiement ne se fait sur ce site. Un rendez-vous individuel se règle par le lien que je t’envoie dans ma réponse : c’est le règlement qui réserve ton créneau et nous engage tous les deux. Jusqu’à 24 h avant, on le décale sans aucun souci ; à moins de 24 h, le règlement reste acquis mais tu ne perds pas ton rendez-vous — on le reporte dans les 3 mois. Les rencontres sont gratuites, sur réservation, avec un nombre de places limité. Une commande de micro Muling se règle par virement bancaire, sur un compte situé en Allemagne, directement auprès du fabricant : c’est toi qui fais la démarche, à ton initiative, et ni ce site ni moi n’encaissons ce paiement. Le fabricant assure ensuite l’expédition et le suivi.',
        items: [] as string[],
      },
      {
        h: 'Les contenus du site',
        p: 'Textes, photographies et vidéos appartiennent à leurs auteurs respectifs. Le détail — éditeur, hébergement, propriété intellectuelle, prix et TVA — est sur la page Mentions légales.',
        items: [] as string[],
      },
      {
        h: 'Si ces conditions changent',
        p: 'Cette page porte un numéro de version et une date. Quand le texte change, la version change avec lui, et la nouvelle s’applique aux formulaires envoyés ensuite. Ce que tu as accepté, toi, reste enregistré avec son propre numéro : on saura toujours quel texte tu avais sous les yeux ce jour-là.',
        items: [] as string[],
      },
    ],
    contactTitle: 'Une question sur cette page ?',
    contactText: 'Écris-moi à contact@lesagedavid.fr. Je réponds personnellement, et je préfère largement une question posée trop tôt à un doute gardé pour soi.',
    contactCta: 'M’écrire',
    legalLink: 'Voir les mentions légales',
  },
  // ── POLITIQUE DE CONFIDENTIALITÉ (page /politique-de-confidentialite) ─────
  // 🚨 PAGE JURIDIQUE PUBLIÉE AU NOM D'UNE PERSONNE RÉELLE. Rien d'inventé.
  //
  // POURQUOI CETTE PAGE EXISTE (09/09/2026) : Google refuse de valider l'écran de
  // consentement OAuth de l'application tant qu'aucune URL publique de politique
  // de confidentialité n'est déclarée et atteignable. C'est un blocage dur sur la
  // synchronisation Google Agenda du mode enseignant.
  //
  // SOURCES, vérifiées le 09/09/2026 — chaque affirmation vient d'un fichier réel :
  //  · Identité du responsable → recopiée MOT POUR MOT du bloc `legal` de ce
  //    fichier (mentions légales). Aucun SIRET ni forme juridique n'y figure pour
  //    David Lesage personne physique : NE PAS EN INVENTER (voir le commentaire
  //    « à compléter » dans PrivacyPage.astro).
  //  · Texte de base = la politique de confidentialité DÉJÀ EN LIGNE DANS L'APP,
  //    dépôt « NEOTONE STUDIO », `auth/legal-text.ts`, constante `PRIVACY_FR`
  //    (§ 1 responsable, § 2 données, § 3 finalités, § 3 bis mesure d'usage,
  //    § 4 hébergement Supabase + Stripe, § 5 conservation, § 6 droits RGPD,
  //    § 7 pas de revente). Adapté au format d'une page web, pas réécrit.
  //  · Rendez-vous / cours → migration `0037_teacher_agenda_lessons.sql` :
  //    colonnes student_name, student_email, student_phone, starts_at,
  //    duration_min, location, note, google_meet_url ; policy `lessons_select` =
  //    `teacher_id = auth.uid() or student_id = auth.uid() or public.is_admin()`
  //    → prof + élève concernés (+ l'administrateur, qui est David : c'est dit).
  //  · Google Agenda → `supabase/functions/google-calendar/index.ts` : constante
  //    SCOPES = 'https://www.googleapis.com/auth/calendar.events' + openid + email ;
  //    `body.attendees = [{ email: lesson.student_email, ... }]` (invitation de
  //    l'élève dans l'agenda DU PROFESSEUR) ; `action === 'disconnect'` supprime
  //    la ligne de `teacher_google_credentials` (délier à tout moment).
  //    ⚠️ Le scope est cité LITTÉRALEMENT : Google compare la chaîne.
  //  · Prestataires : Supabase (base + stockage), Vercel (hébergement du site),
  //    Stripe (paiement de l'abonnement dans l'app), Google (messagerie
  //    contact@lesagedavid.fr, polices, vignettes YouTube, et Agenda si le
  //    professeur le relie). Tous déjà sourcés dans le bloc `terms` ci-dessus.
  //    Ne rien ajouter à cette liste sans preuve dans un dépôt.
  //  · Aucun cookie / aucune mesure d'audience SUR LE SITE → aucun set-cookie en
  //    prod, aucun gtag/fbq/matomo/@vercel/analytics dans le dépôt. La mesure
  //    d'usage décrite ici est celle de l'APPLICATION, pas celle du site : les
  //    deux ne doivent jamais être confondues.
  privacy: {
    title: 'Politique de confidentialité — David Lesage',
    description:
      'Politique de confidentialité du site David Lesage et de l’application Handpan Constellation Studio : données collectées, carte des joueurs, connexion avec Google, prise de rendez-vous, Google Agenda, durées de conservation et droits RGPD.',
    h1: 'Politique de confidentialité',
    updatedLabel: 'Dernière mise à jour',
    updated: '3 novembre 2026',
    lead: 'Cette page dit en clair ce que je fais de tes données : ce que je collecte, pourquoi, avec quels outils, combien de temps je le garde, et comment tu reprends la main quand tu veux. Elle couvre ce site et l’application Handpan Constellation Studio, y compris la carte des joueurs. Pas de jargon : si quelque chose n’est pas clair, écris-moi — c’est moi qui lis.',
    sections: [
      {
        h: 'Qui est responsable de tes données',
        p: 'David Lesage — musicien, pédagogue et inventeur, éditeur de ce site et de l’application Handpan Constellation Studio. Showroom : 29 rue des Orteaux, 75020 Paris. Email : contact@lesagedavid.fr · Téléphone : +33 6 10 73 31 52. Il n’y a pas de service marketing derrière tout ça : c’est moi qui décide de ce qui est collecté, moi qui le lis, et moi qui te réponds.',
        items: [] as string[],
      },
      {
        h: 'Ce que couvre cette page',
        p: 'Deux endroits, deux usages différents, et il vaut mieux les distinguer.',
        items: [
          'Le site lesagedavid.fr : ce que tu écris dans les formulaires (réservation, contact, liste d’attente, commande d’un micro). Le détail formulaire par formulaire est sur la page Conditions générales, et il reste vrai.',
          // Ajout 11/09/2026 : le formulaire de contact demande désormais un téléphone (obligatoire).
          'Le formulaire de contact demande aussi ton numéro de téléphone : il sert uniquement à te recontacter. Il est conservé aussi longtemps que ton email et repose sur la même base légale (ton consentement).',
          'L’application Handpan Constellation Studio : ton compte, ton abonnement, ta place sur la carte des joueurs, et — si tu enseignes ou si tu es élève — l’agenda des cours.',
        ],
      },
      {
        h: 'Ce que je collecte dans l’application, et pourquoi',
        p: 'À la création de ton compte : ton adresse email, ton nom et ton prénom, ainsi qu’un numéro de téléphone si tu choisis de le renseigner — ce dernier est facultatif. Si tu passes par Google pour créer ton compte, c’est Google qui transmet ces informations, avec ta photo de profil (voir plus bas).',
        items: [
          'Créer et sécuriser ton compte, et te donner accès à l’application.',
          'Gérer ton abonnement.',
          'Te contacter au sujet de ton compte.',
          'Placer ton étoile sur la carte des joueurs (voir plus bas).',
          // Corrigé le 03/11/2026 : « anonymisées » était faux, l'app l'a corrigé dès la v6
          // (PRIVACY_FR § 3 et § 7 : seules des synthèses globales, sans compte identifiable).
          'Seules des synthèses globales — des totaux, dans lesquels aucun compte n’est identifiable — peuvent servir à des analyses de marché, pour mieux comprendre les besoins des joueuses et joueurs de handpan et améliorer l’application.',
        ],
      },
      {
        // ── AJOUT 03/11/2026 — aligné sur PRIVACY_FR § 2 « Connexion avec Google »
        // (auth/legal-text.ts, révision 2026-11-03, journal n° 998). Code vérifié :
        // auth/photo-google.ts (avatar_url / picture, copie UNE fois dans le bucket privé
        // `avatars` seulement si aucune photo n'est posée) et auth/gate.ts (rangerNomGoogle,
        // rangerPhotoGoogle à l'ouverture).
        h: 'Si tu te connectes avec Google : ton nom, ton prénom et ta photo',
        p: 'Si tu crées ton compte ou si tu te connectes avec Google, Google transmet à l’application ton adresse email, ton nom, ton prénom et l’adresse de ta photo de profil Google. L’email devient celui de ton compte ; le nom et le prénom le remplissent.',
        items: [
          'À la première ouverture de l’application, si tu n’as pas encore de photo de profil, ta photo Google est téléchargée une seule fois, recadrée et enregistrée comme photo de profil dans l’espace de stockage privé de l’application. Elle n’est pas publiée : elle n’apparaît sur la carte des joueurs que si tu publies une fiche détaillée avec la case « Montrer ma photo sur ma fiche » cochée (elle l’est par défaut, et tu peux la décocher).',
          'Une photo que tu as choisie n’est jamais remplacée. Tu peux changer ou supprimer la tienne à tout moment depuis « Mon profil », et une photo supprimée n’est pas réimportée.',
          'Dans l’espace prof, tant qu’un élève connecté avec Google n’a pas de photo dans l’application, sa fiche peut afficher sa photo Google, chargée depuis les serveurs de Google.',
        ],
      },
      {
        // ── AJOUT 03/11/2026 — aligné sur CGU § 6 bis et PRIVACY_FR § 2 « La carte des
        // joueurs » / « Votre fiche détaillée ». Code : community/completer-fiche.ts
        // (case photo COCHÉE par défaut pour une fiche nouvelle depuis le n° 1003), migration 0317_photo_sur_la_fiche.sql
        // (false par défaut). Base de l'étoile par défaut = exécution des CGU (c'est ce
        // que dit l'app), base de la fiche et de la photo = consentement.
        h: 'La carte des joueurs (la constellation)',
        p: 'L’application montre une carte de la constellation des joueurs. Elle n’est visible que des personnes connectées à un compte. Il y a deux niveaux : ton étoile par défaut, et ta fiche détaillée, que tu publies seulement si tu le veux.',
        items: [
          'Ton étoile par défaut. Comme le prévoient les conditions d’utilisation de l’application (§ 6 bis), les autres personnes connectées voient ton prénom, l’initiale de ton nom (ou ton nom en entier si tu le choisis dans « Mon profil public », et tu peux revenir à l’initiale à tout moment) et ton pays ; l’étoile est posée au centre du pays. Elle ne montre jamais ton adresse, ta ville ni ton email. Le pays vient de ton profil ou de la question posée à l’accueil ; sans pays connu, tu n’es pas placé sur la carte. Ton compte compte aussi pour un dans le compteur anonyme « Musiciens » de ton pays (un pays de moins de 3 personnes n’y est pas nommé).',
          'Ta fiche détaillée, si tu la publies. Elle est facultative et ne montre que ce que tu y écris ou coches toi-même : tes rôles (joueur, enseignant, fabricant, cumulables), un email de contact seulement si tu coches la case prévue — il n’est jamais recopié de ton compte sans ton clic —, et ton lieu à la précision que tu choisis : le pays, la ville, une zone que tu décris (son point est arrondi à environ 11 km), ou une adresse précise et son point exact, après un avertissement.',
          'Une adresse publiée est visible de toutes les personnes connectées, qui peuvent la noter ou la recopier : évite ton domicile, préfère une zone ou l’adresse d’un lieu de cours.',
          'Ta photo de profil. Lorsque tu crées ta fiche détaillée, la case « Montrer ma photo sur ma fiche » est cochée par défaut : si tu as une photo de profil, elle apparaît alors sur ta fiche et sur ton point de la carte des joueurs, visibles des personnes connectées. Tu peux la décocher avant de publier, ou à tout moment ensuite ; ta photo est alors retirée immédiatement et remplacée par ton étoile. Si ta fiche existait déjà, ton choix précédent est conservé. L’afficher fait connaître aux personnes connectées l’identifiant technique de ton compte, qui ne donne accès à aucune de tes données.',
          'Tu reprends la main quand tu veux, depuis ta fiche : chacun de ces choix se retire à tout moment. Le retrait de l’email et de la position est immédiat. Décocher la case de la photo, éteindre ta fiche ou supprimer ta photo referme l’accès à ta photo ; un lien déjà ouvert expire au plus tard au bout d’une heure.',
          'Je peux retirer une étoile (modération), notamment sur demande écrite à contact@lesagedavid.fr.',
        ],
      },
      {
        // ── AJOUT 03/11/2026 — PRIVACY_FR § 2 « La carte et la recherche d'adresse ».
        // Code vérifié : community/geocodage.ts → https://data.geopf.fr/geocodage/search
        // (q, limit) pour la France, https://photon.komoot.io/api/ (q, limit, lang si
        // fr/en/de) ailleurs, fetch credentials:'omit'. navigator.geolocation n'est
        // appelé nulle part (community/carte-gl.ts, player-profile.ts).
        h: 'La carte et la recherche d’adresse : qui voit passer quoi',
        p: 'Deux services extérieurs interviennent quand tu utilises la carte, et ce qu’ils reçoivent est limité.',
        items: [
          'Le fond de carte : quand une carte s’ouvre, ton navigateur le demande à OpenFreeMap (Hyperknot Software Kft., Hongrie), qui passe par le réseau de diffusion Cloudflare. Il reçoit ton adresse IP et la zone affichée, sans compte ni cookie ; ton adresse écrite et ton point ne lui sont pas envoyés. Selon sa politique de confidentialité, ses journaux d’accès ne contiennent pas d’adresse IP, ses journaux d’erreur peuvent contenir l’adresse IP et l’adresse demandée, et ces journaux sont effacés au bout de 7 jours (30 jours au plus en cas d’incident de sécurité).',
          'La recherche d’adresse : quand tu cliques sur « Trouver sur la carte », et seulement alors, le texte de l’adresse saisie est envoyé à la Géoplateforme de l’IGN (Institut national de l’information géographique et forestière, France) pour une adresse en France, ou à Photon, service de komoot (Allemagne), ailleurs — avec, pour Photon, la langue de l’écran, et ton adresse IP, comme pour toute requête. Tu choisis parmi les propositions, et le repère reste déplaçable.',
          'Ni ton nom, ni ton email, ni la position de ton appareil ne leur sont transmis : la géolocalisation du navigateur n’est jamais appelée. Un point n’existe que si tu le poses toi-même.',
        ],
      },
      {
        // ── SECTION DEMANDÉE PAR DAVID (09/09/2026) ──────────────────────────
        // Ses mots : « en ce qui concerne la prise de RDV, ces infos ne
        // concernent que le professeur et l'élève ». Formulé proprement,
        // sans rien ajouter : la liste des champs vient de la migration 0037,
        // le cercle de lecture vient de la policy `lessons_select` — qui
        // inclut aussi l'administrateur, donc c'est écrit.
        h: 'La prise de rendez-vous : ça ne regarde que le professeur et l’élève',
        p: 'Quand un cours est réservé dans l’application, les informations de la séance ne concernent que deux personnes : le professeur et l’élève de ce cours. Personne d’autre n’y a accès — ni les autres professeurs, ni les autres élèves, ni qui que ce soit d’extérieur.',
        items: [
          'Les informations d’une séance sont : le nom et l’email de l’élève, son téléphone s’il l’a donné, la date et l’heure, la durée, le lieu ou le lien de visioconférence, le type de séance et les notes attachées au cours.',
          'Techniquement, l’accès est verrouillé au niveau de la base de données elle-même : une séance n’est lisible que par le professeur qui l’a créée et par l’élève concerné. S’y ajoute l’administrateur de l’application, c’est-à-dire moi, David Lesage — je le dis plutôt que de le taire.',
          'Ces informations servent à organiser le cours, et à rien d’autre. Elles ne sont ni revendues, ni transmises, ni partagées à des fins commerciales.',
        ],
      },
      {
        // ⚠️ Le scope Google est cité LITTÉRALEMENT, tel qu'il est dans
        // supabase/functions/google-calendar/index.ts (SCOPES). Google compare
        // la chaîne à l'écran de consentement : ne jamais l'abréger ni le
        // reformater.
        h: 'Si le professeur relie son Google Agenda',
        p: 'Relier son agenda est un choix du professeur, et un choix seulement : l’application fonctionne très bien sans. Tant qu’il ne l’a pas fait, aucune donnée ne circule vers Google.',
        items: [
          'Quand il le fait, l’événement est créé dans SON agenda à lui, et l’élève y est invité — c’est-à-dire qu’il reçoit l’invitation et voit l’événement de son côté. Rien n’est écrit dans l’agenda de l’élève sans son propre accord.',
          'L’autorisation demandée à Google est exactement celle-ci : https://www.googleapis.com/auth/calendar.events — elle permet de créer, mettre à jour et supprimer les événements des cours, et rien d’autre. L’application ne lit pas le reste de l’agenda, ne le parcourt pas, et n’accède à aucun autre service Google.',
          'Aucune donnée d’agenda n’est utilisée à d’autres fins. Elle n’est ni transmise, ni vendue, ni partagée avec un tiers, quel qu’il soit.',
          'Le professeur peut délier son agenda à tout moment, depuis l’application. La liaison est alors supprimée et l’application cesse immédiatement d’écrire dans Google Agenda ; les cours restent dans l’application, mais ils ne s’y synchronisent plus. Les événements déjà créés, eux, appartiennent à son agenda Google : ils y restent, et c’est à lui de les y supprimer s’il le souhaite.',
        ],
      },
      {
        // Repris de PRIVACY_FR § 3 bis (auth/legal-text.ts) — RÉSUMÉ fidèle et
        // volontairement plus court : le texte complet, qui fait foi, est celui
        // affiché dans l'application avant l'entrée. Ne rien promettre ici que
        // ce texte ne promette pas (en particulier : la mesure est FINE).
        h: 'La mesure d’usage dans l’application',
        p: 'L’application est développée par une seule personne — moi. Pour qu’elle fonctionne bien, pour mesurer la charge sur les serveurs, garantir sa stabilité et savoir où mettre mon énergie, je mesure la façon dont elle est utilisée : le temps passé dans chaque partie de l’application, les actions d’interface, horodatées, dans leur ordre, les connexions et le domaine d’accès. Si un outil est très utilisé, c’est sur lui que je me concentre pour l’améliorer. Ces mesures sont accessibles aux administrateurs de l’application.',
        items: [
          'Ce qui n’est jamais collecté : ton contenu musical (ni tes gammes, ni tes morceaux, ni ce que tu joues), le texte que tu saisis, tes frappes clavier, tes mouvements de souris. Aucun traceur publicitaire, aucun outil d’analyse tiers : rien ne part vers Google, Meta ou une régie.',
          'Deux usages précis : l’e-mail de fin d’essai est personnalisé à partir de ton usage ; et quand tu signales un problème, ton retour et le fil de tes actions peuvent être analysés par Claude, l’assistant d’Anthropic, pour préparer le diagnostic.',
          'Ces mesures sont conservées 24 mois, puis effacées automatiquement. Elles sont aussi supprimées avec ton compte.',
          'Tu peux refuser cette mesure à tout moment depuis l’application, sans avoir à te justifier : le refus est immédiat et efface les mesures déjà enregistrées te concernant. Seul reste le journal d’erreurs, sans lien avec ton compte.',
          'Le journal d’erreurs : quand l’application plante, l’erreur est enregistrée pour être corrigée (message nettoyé, écran, version, navigateur), y compris pour les visiteurs sans compte. Une empreinte à sens unique du compte, une donnée pseudonyme, permet de compter les comptes touchés ; elle n’est pas créée si tu as refusé la mesure.',
          'Le suivi des e-mails : l’ouverture et les clics sont mesurés pour ton adresse, par une image invisible et par des liens suivis, dans les campagnes et certains e-mails automatiques, y compris sans compte. Cela fait partie des conditions d’utilisation de l’application. Tu peux te désabonner des e-mails qui ne sont pas indispensables ; il n’existe pas de réglage séparé pour désactiver cette mesure.',
          'Le texte complet, qui fait foi, est celui affiché dans l’application, accessible à tout moment depuis « Mon compte » → « Confidentialité & CGU ».',
        ],
      },
      {
        h: 'Sur quelle base légale',
        p: 'Selon ce dont il s’agit, et il vaut mieux le dire précisément.',
        items: [
          'Ton consentement, pour les formulaires du site et pour recevoir mes nouveautés : deux cases distinctes, dont une seule est obligatoire, et tu peux retirer l’un comme l’autre à tout moment.',
          'Les conditions d’utilisation de l’application, dont fait partie la mesure de l’ouverture et des clics des e-mails.',
          'L’exécution du service, pour ton compte, ton abonnement et l’organisation des cours : sans ces informations, l’application ne peut simplement pas faire ce que tu lui demandes.',
          'L’exécution des conditions d’utilisation que tu as acceptées, pour ton étoile par défaut sur la carte des joueurs (prénom, initiale du nom, pays).',
          'Ton consentement, pour ta fiche détaillée sur la carte et pour l’affichage de ta photo : rien n’y apparaît sans ton clic, et tu le retires à tout moment depuis ta fiche.',
          'Mon intérêt légitime à faire fonctionner et à améliorer l’application, pour la mesure d’usage, qui fait partie des conditions d’utilisation — assorti d’un droit d’opposition entier, exerçable en un geste dans l’application.',
        ],
      },
      {
        h: 'Combien de temps je garde tout ça',
        p: 'Aussi longtemps que c’est utile, pas plus.',
        items: [
          'Les données de ton compte et l’agenda des cours : tant que ton compte est actif. Tu peux demander sa suppression à tout moment.',
          'Ta place sur la carte des joueurs, ta fiche et ta photo de profil : tant que ton compte existe. Chaque élément de ta fiche se retire à tout moment ; le retrait de l’email et de la position est immédiat, et l’accès à ta photo se referme au plus tard une heure après.',
          'Les mesures d’usage : 24 mois, supprimées avec ton compte, et effacées immédiatement si tu t’opposes à la mesure.',
          'Le journal d’erreurs : 90 jours après la dernière apparition pour une erreur traitée, 180 jours sinon ; l’empreinte du compte, 12 mois au plus après la dernière occurrence.',
          'Le suivi des e-mails (clics, ouvertures, envois, erreurs d’envoi) : 24 mois, et effacé à la suppression de ton compte.',
          'Ce que tu m’écris depuis les formulaires du site : trois ans après notre dernier échange, et le compteur repart de zéro à chaque nouvel échange.',
        ],
      },
      {
        h: 'Les prestataires qui voient passer tes données',
        p: 'Je ne vends ni ne loue aucune donnée, à personne, jamais. Voici la liste des services qui interviennent réellement.',
        items: [
          'Supabase — la base de données où sont enregistrés les comptes, l’agenda des cours et les réponses aux formulaires, ainsi que l’espace de stockage des fichiers déposés. Le projet est hébergé en Irlande, dans l’Union européenne.',
          'Vercel — l’hébergeur de ce site. Les petites fonctions serveur qui relaient les formulaires s’exécutent aux États-Unis.',
          'Stripe — le paiement de l’abonnement à l’application. Le site, lui, y lit seulement les tarifs affichés : aucune donnée personnelle ne lui est envoyée depuis ce site.',
          'Google — la messagerie contact@lesagedavid.fr est hébergée chez Google, et c’est là que je te réponds. Le site charge aussi ses polices d’écriture et les vignettes des vidéos depuis les serveurs de Google : aucune de tes réponses ne leur est transmise, mais l’adresse IP de ton navigateur, oui. Et Google Agenda intervient uniquement si un professeur a choisi de le relier, comme décrit plus haut. Si tu choisis la connexion avec Google, Google transmet à l’application ton email, ton nom, ton prénom et l’adresse de ta photo de profil. Les enregistrements audio des cours et les mémos peuvent être conservés dans un espace de stockage privé chez Google (Google Drive), non public.',
          'Anthropic — son assistant Claude peut analyser un retour que tu m’envoies depuis l’application, avec le fil de tes actions, pour préparer le diagnostic. Société américaine.',
          'DeepL (société allemande) et, en relais, Google Translate — ils traduisent, à la demande d’un administrateur, le texte d’un retour que tu m’envoies, et le texte des e-mails que je t’écris dans ta langue, y compris un passage qui t’est personnel.',
          'OpenFreeMap (Hyperknot Software Kft., Hongrie), via le réseau Cloudflare — le fond de la carte des joueurs. La Géoplateforme de l’IGN (France) et Photon, service de komoot (Allemagne) — la recherche d’adresse, seulement sur ton clic. Ce qu’ils reçoivent est détaillé plus haut.',
          'Supabase Inc., Vercel Inc., Google LLC, Anthropic PBC et Cloudflare Inc. sont des sociétés américaines : certaines données peuvent donc être traitées hors de l’Union européenne. Ces transferts sont encadrés par les garanties prévues par le RGPD, mises en place par ces prestataires.',
        ],
      },
      {
        h: 'Cookies et mesure d’audience sur ce site',
        p: 'Ce site-ci ne dépose aucun cookie. Il n’utilise aucun outil de mesure d’audience, aucun pixel publicitaire, aucun traceur — c’est pour ça qu’il n’y a pas de bandeau à accepter en arrivant. La seule chose que ton navigateur retient localement, c’est la langue que tu as choisie : elle ne quitte jamais ton appareil. À ne pas confondre avec la mesure d’usage de l’application, décrite plus haut, qui est une autre chose et qui, elle, se refuse en un clic. Les e-mails, eux, sont une autre chose : leur ouverture et les clics sur leurs liens sont mesurés, par une image invisible et par des liens suivis. Cela fait partie des conditions d’utilisation de l’application, et c’est expliqué dans sa politique.',
        items: [] as string[],
      },
      {
        h: 'Tes droits, et comment les exercer',
        p: 'Un seul geste suffit : écris à contact@lesagedavid.fr. Pas de formulaire à remplir, pas de justificatif à fournir tant que je n’ai pas de doute sérieux sur ton identité. Je te réponds personnellement, dans un délai d’un mois au maximum.',
        items: [
          'Accès — savoir exactement ce que j’ai sur toi ; je peux t’en envoyer la copie.',
          'Rectification — corriger une information fausse ou dépassée.',
          'Effacement — tout supprimer, y compris ton compte.',
          'Opposition — refuser un usage, en particulier la mesure d’usage et les emails de nouveautés.',
          'Portabilité — récupérer ce que tu m’as donné dans un fichier réutilisable ailleurs.',
          'Limitation — demander que tes informations soient mises de côté le temps qu’on règle un désaccord.',
          'Retrait du consentement — à tout moment, sans avoir à te justifier.',
          'Et si tu n’es pas d’accord avec moi : tu peux introduire une réclamation auprès de la CNIL, l’autorité française de protection des données — CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, www.cnil.fr. Mais écris-moi d’abord si tu veux : c’est plus rapide.',
        ],
      },
      {
        h: 'Sécurité',
        p: 'Le site et l’application sont servis en HTTPS de bout en bout. La base de données n’est accessible qu’avec des identifiants dédiés, et ses règles d’accès sont posées au niveau de la base elle-même — c’est ce qui garantit qu’une séance de cours n’est lisible que par le professeur et l’élève concernés. Le jeton qui autorise l’accès à Google Agenda est conservé dans une table strictement inaccessible depuis un navigateur, et il n’est jamais renvoyé au client. Ta photo de profil est rangée dans un espace de stockage privé : elle ne devient lisible par les personnes connectées que si tu as coché « Montrer ma photo sur ma fiche ». Aucune donnée bancaire n’est saisie ni conservée sur ce site : les paiements passent par Stripe.',
        items: [] as string[],
      },
      {
        h: 'Si cette page change',
        p: 'Elle porte une date de dernière mise à jour, en haut. Quand le texte change, cette date change avec lui. Pour l’application, un numéro de version accompagne le document affiché avant l’entrée : c’est lui qui permet de savoir quel texte exactement tu avais sous les yeux le jour où tu l’as accepté.',
        items: [] as string[],
      },
    ],
    contactTitle: 'Une question sur cette page ?',
    contactText: 'Écris-moi à contact@lesagedavid.fr. Je réponds personnellement, et je préfère largement une question posée trop tôt à un doute gardé pour soi.',
    contactCta: 'M’écrire',
    legalLink: 'Voir les mentions légales',
    termsLink: 'Voir les conditions générales',
  },
  // Données produit traduisibles (prose). Les valeurs numériques restent dans src/data.
  data: {
    woodSupplements: {
      frene: 'Inclus dans le prix de base',
      chene: 'Inclus dans le prix de base',
      acajou: 'Supplément +90 € HT',
      cerisier: 'Supplément +90 € HT',
      noyer: 'Supplément +190 € HT',
    },
    // Nom anglais de l'essence (affiché en sous-titre) + description longue (modal plein écran)
    woodEnNames: { frene: 'Ash', chene: 'Oak', acajou: 'Mahogany', cerisier: 'Cherry', noyer: 'Walnut' },
    woodDescriptions: {
      frene:
        'Bois clair aux veines longitudinales marquées et au grain fin. Le frêne est le bois standard du Neotone¹ — légèreté, résonance équilibrée, esthétique épurée. Choisi par les musiciens qui veulent un instrument neutre et polyvalent, qui ne tire pas trop le regard pendant le jeu.',
      chene:
        'Bois robuste aux veines plus serrées que le frêne, dans des tons miel doré. Caractère noble, plus chaud visuellement que le frêne. Inclus dans le prix de base — l’alternative naturelle pour ceux qui veulent un rendu visuel plus chaud sans surcoût.',
      acajou:
        'Bois rouge ocre profond, lourd et chaud. L’acajou apporte de la profondeur visuelle et une élégance vintage — il évoque immédiatement les instruments classiques de qualité. Très belle patine au fil des années.',
      cerisier:
        'Bois rosé tirant vers l’orangé, aux veines fines et homogènes. Le cerisier vieillit en gagnant en intensité, fonçant légèrement avec l’âge. Un caractère doux et distinctif, entre le clair du chêne et le profond de l’acajou.',
      noyer:
        'Bois sombre aux nuances chocolat profond, parfois marbré de veines plus claires. Le noyer est le plus contrasté des cinq, parfait pour un look haut de gamme assumé. Souvent demandé pour des productions visuelles ou des configurations scéniques où l’instrument est en lumière.',
    },
    // ── Métaux Yishama (page /yishama). Contenu tiré de l'article
    // « Nitrided handpan vs stainless handpan » publié par Yishama
    // et de leur catalogue. Rien d'inventé : ce que Yishama ne dit
    // pas, on ne le dit pas non plus (cf. `ember`).
    metalNames: { nitrure: 'Acier nitruré', inox: 'Inox', ember: 'Ember Steel' },
    metalEnNames: { nitrure: 'Nitrided steel', inox: 'Stainless steel', ember: 'Ember steel' },
    metalTags: { nitrure: 'Clair et puissant', inox: 'Chaud, sustain long', ember: 'Au catalogue Yishama' },
    metalDescriptions: {
      nitrure:
        'On part d’un acier laminé à froid à faible teneur en carbone — le plus souvent du DC04 — envoyé dans une installation spécialisée pour la nitruration. Le procédé durcit l’acier et crée une couche protectrice à sa surface. C’est l’acier historique du handpan.',
      inox:
        'L’acier inoxydable ne rouille pas. C’est sa première qualité, mais pas la plus intéressante : il donne surtout un timbre très différent, plus rond, avec une queue de son beaucoup plus longue que le nitruré.',
      ember:
        'Un acier inoxydable développé spécifiquement pour le handpan, que Yishama propose dans son catalogue à côté du nitruré et de l’inox classique. Yishama ne le compare pas aux deux autres dans son article : plutôt que de résumer ce qu’ils n’écrivent pas, le mieux est de l’entendre — demande-leur un extrait sonore, ou viens écouter au showroom.',
    },
    metalSound: {
      nitrure:
        'Un son plus céramique, presque terre cuite. Les fréquences hautes sont amplifiées avec beaucoup de volume — Yishama écrit qu’on l’entend à des kilomètres.',
      inox:
        'Un timbre très chaud et doux, avec une abondance de sustain, plus longue que sur le nitruré. Les fréquences amplifiées se situent plutôt dans le bas du spectre.',
      ember: 'Non détaillé par Yishama dans leur comparatif des matériaux.',
    },
    metalCare: {
      nitrure:
        'Demande plus de soin que l’inox : nettoyage et huilage réguliers. À éviter à la plage, malgré la couche de nitruration.',
      inox:
        'Résistant à la rouille : nettoyage et huilage plus espacés, mais toujours recommandés. En revanche très sensible à la chaleur — en plein soleil, il peut se désaccorder temporairement.',
      ember: 'Un inox : mêmes précautions générales que l’inox classique.',
    },
    metalBest: {
      nitrure: 'Le plein air, la rue, tout ce qui doit porter loin sans sonorisation.',
      inox: 'L’intérieur, le concert, le studio — plutôt que le jeu de rue.',
      ember: 'À écouter avant de trancher.',
    },
    // Titres FR des vidéos Yishama (même ordre que `videos` dans data/yishama.ts)
    yishamaVideos: [
      'La toute première rencontre avec l’instrument',
      'Ce que j’aime sur mon Yishama — la logique de la gamme',
      'Fallin’ — reprise d’Alicia Keys',
      'Copier-Coller — reprise de Bigflo & Oli',
      'Ave Maria, version jazz',
      'Rózsa — chanson traditionnelle hongroise',
    ],
    modelTaglines: { one: "L'essentiel, sans écran", mutant: "L'expression maximale, avec écran LCD" },
    modelNotes: { one: '10 notes · sans écran', mutant: '19 notes · écran LCD' },
    modelFeatures: {
      one: [
        '9 notes principales + ding + dome (10 zones de jeu)',
        'Jusqu’à 9 gammes chargées hors-ligne (touches dédiées) · illimité une fois connecté',
        'Création de gammes personnalisées illimitées via interface web',
        'Ding multifonction : changer de gamme · enregistreur intégré',
        'Contrôle MIDI complet (in / out)',
        '1 entrée pédale (volume ou expression)',
        'Sortie audio mono (1 jack) ou stéréo (2 jacks)',
        'Batterie Li-Ion 7800 mAh — 8 h d’autonomie',
        '1 300 échantillons par gamme · 48 kHz / 32 bit',
      ],
      mutant: [
        '9 emplacements de notes avec zones d’extension = 19 notes par gamme',
        'Jusqu’à 18 gammes chargées hors-ligne (touches dédiées) · illimité une fois connecté',
        'Création de gammes personnalisées illimitées via interface web',
        'Écran LCD rétroéclairé intégré',
        'Ding multifonction : changer de gamme · enregistreur intégré',
        'Contrôle MIDI complet (in / out)',
        '1 entrée pédale (volume ou expression)',
        'Sortie audio mono (1 jack) ou stéréo (2 jacks)',
        'Batterie Li-Ion 7800 mAh — 8 h d’autonomie',
        '1 300 échantillons par gamme · 48 kHz / 32 bit',
      ],
    },
    specs: [
      { title: 'Qualité audio studio', items: ['48 kHz / 32 bit · DAC 24 bits / 384 kHz', 'Rapport signal/bruit : 112 dB', 'Latence audio : 5 ms', '1 300 échantillons studio par gamme', 'Notes : 7 nuances × 10–15 vélocités'] },
      { title: '7 gammes officielles incluses (+ illimitées via l’app)', items: ['Gammes officielles issues de handpans MAG Instruments & Yishama', 'Ex. : B-Amara · C-Aegean · C# Pygmy · D-Kurd · F#2 Pygmy · G-Romanian Hijaz…', 'Crée tes propres gammes, sans aucune limite', 'Gammes partagées gratuitement par la communauté'] },
      { title: 'Batterie 8 heures', items: ['Batterie Li-Ion 7,4 V · 7 800 mAh intégrée', '8 heures d’autonomie en jeu continu', 'Charge complète : 4 heures', 'Adaptateur secteur 12 V fourni'] },
      { title: 'MIDI in/out complet', items: ['Contrôleur MIDI (out) + module sonore MIDI (in)', '6 zones du corps + 18 pads + Ding + Dome', 'Notes MIDI assignables par zone', 'Compatible standards MIDI'] },
      { title: 'Connectique pro', items: ['Sorties ligne (R/L) asymétriques', 'Sortie casque · MIDI in/out', '1 entrée pédale (volume ou expression)', 'Mono (1 jack) ou stéréo (2 jacks)', 'WiFi · réglages, création de gammes'] },
      { title: 'Format, poids & capteurs', items: ['47 cm de diamètre · 16 cm de hauteur', '3,5 kg (selon essence du bois)', 'Précision du capteur : 0,5 cm', 'Sensibilité : 20 à 5 000 g', 'Détecte frappe, pression et position'] },
    ],
    comparatif: [
      { aco: 'Pour jouer 10 gammes, il faut 10 handpans : transport difficile, stockage encombrant, budget qui grimpe.', neo: 'Un seul Neotone ouvre une infinité de gammes — un seul instrument à transporter, ranger et payer. Et tu crées même tes gammes sur mesure.' },
      { aco: 'Deux joueurs, deux gammes différentes : difficile de jouer ensemble ou de partager une gamme.', neo: 'Tout le monde charge la même gamme pour jouer ensemble — l’apprentissage et le partage deviennent simples, et tu t’ouvres au monde pour jouer avec d’autres instruments.' },
      { aco: 'En jam avec des percussions, un saxophone ou une basse, le handpan acoustique est vite couvert.', neo: 'Le volume se règle : tu restes toujours audible au milieu des autres instruments, sur scène comme en jam.' },
      { aco: 'Accompagner un chanteur est difficile : une gamme acoustique fixe s’adapte mal aux différentes voix.', neo: 'Tu accompagnes la voix dans toutes les tessitures et joues des chansons connues comme au piano ou à la guitare — le handpan sort enfin de son univers de niche.' },
      { aco: 'Fragile et sensible : impossible de jouer en plein soleil, et l’accordage bouge avec le temps et les chocs.', neo: 'Toujours parfaitement accordé, insensible à la chaleur. Choisis 440 Hz ou 432 Hz et transpose une gamme pour jouer dans la bonne tonalité avec les autres instruments.' },
      { aco: 'Très peu de notes. La physique du métal limite tout : taille, dissonances, place disponible.', neo: "L'électronique libère le placement des notes : bien plus de notes et de gammes possibles sur un seul instrument." },
      { aco: 'La technique de frappe acoustique est exigeante : ça peut être décourageant au début pour certaines personnes, qui abandonnent faute de plaisir immédiat.', neo: 'Des capteurs à sensibilité réglable : un son juste dès la première frappe, le plaisir de jouer tout de suite.' },
      { aco: 'Faire sortir les harmoniques demande une précision rare en acoustique.', neo: 'Sur le Neotone, les harmoniques sortent facilement — et les effets acoustiques restent là.' },
      { aco: 'Sur le Mutant acoustique, les zones des notes mutantes sont petites et précises.', neo: 'La taille des zones de frappe est réglable (jusqu’à 30 % de la note) : agrandis pour débuter, réduis pour la précision.' },
    ],
    faq: [
      { q: 'Quelle garantie accompagne le Neotone ?', a: 'Chaque Neotone est livré avec une garantie de 6 ans, une housse semi-rigide et un chargeur.' },
      { q: 'Quelle entreprise fabrique le Neotone ?', a: "Le Neotone est fabriqué par Soundventure Ltd, à Budapest (Hongrie). L'instrument est né du rêve de deux amis, Csaba et Norbert ; la société a été fondée en 2021, avec le soutien de MAG Instruments et Yishama Ltd. Je me suis rendu plusieurs fois dans leurs ateliers en Hongrie : je connais personnellement Csaba et Norbert ainsi que toute l'équipe (Gergely, Dániel et les artisans de MAG Instruments, et Yonathan de Yishama). Je suis aussi beta-testeur officiel de la marque depuis 2021 — depuis le premier Neotone¹, j'ai remonté et fait corriger des milliers de bugs et proposé de nombreuses améliorations." },
      { q: "À qui s'adresse le Neotone ?", a: "À tout le monde : jouer du handpan numérique ne demande aucun prérequis. Il devient vite indispensable pour les musiciens de scène (boucler, brancher des pédales), pour l'enregistrement studio, pour les joueurs nocturnes (jeu au casque) et pour les digital nomades. Et pour les joueurs déjà conquis, il ouvre le champ infini de la création de gammes." },
      { q: 'Procure-t-il les mêmes sensations qu’un handpan acoustique ?', a: "L'expérience diffère du jeu acoustique : le son ne sort pas directement de l'instrument mais d'un casque ou d'une enceinte. Avantages : immersion totale au casque, volume réglable, plus aucun Larsen sur scène. Les systèmes Bose L1 sont idéaux ; le Bose S1 Pro est une excellente option portative." },
      { q: 'Le Mutant est-il identique à un vrai handpan « mutant » ?', a: "Non. Les notes supplémentaires se jouent via une zone distincte à l'intérieur de chaque tonefield, ce qui demande un jeu doux et précis. Tu peux agrandir cette zone jusqu’à 30 % de la note pour plus de confort." },
      { q: 'Je débute — recommandes-tu le Neotone ?', a: "Les deux modèles conviennent parfaitement aux débutants. Jouer du Neotone est même plus facile que de jouer d'un handpan acoustique : la sensibilité des capteurs est réglable, tu obtiens un son juste dès la première frappe. Le Mutant demande un jeu un peu plus précis pour ses notes supplémentaires, mais permet d'aller beaucoup plus loin dans l'harmonie." },
      { q: 'Faut-il du matériel supplémentaire pour produire du son ?', a: "Le Neotone est un instrument numérique autonome avec son propre moteur sonore : il n'a pas besoin d'ordinateur pour fonctionner. Il n'a pas de haut-parleurs intégrés, il est donc nécessaire de le brancher à une enceinte (exemple : enceinte autonome Bose S1 Pro+) ou de jouer au casque pour entendre le son." },
      { q: 'Peut-on appliquer des effets au son du Neotone ?', a: 'Comme avec une guitare électrique, tu peux y connecter tout le matériel externe : pédales d’effet (Boss OC-3), loop stations (Roland RC-505 MKII), reverbs (Strymon Nightsky, Hologram Microcosm).' },
      { q: 'Peut-on louer un Neotone, ou en emprunter un ?', a: 'Non. Les Neotone ne se louent pas, et je ne prête ni instrument ni prototype. Pour l’essayer avant de l’acheter, viens au showroom à Paris : tu joues les modèles en stock aussi longtemps que tu veux.' },
      { q: 'Le Neotone est-il portable et autonome sur batterie ?', a: 'Oui. Environ 8 heures d’autonomie en jeu continu. Il est livré avec un chargeur, utilisable que l’instrument soit en cours de jeu ou non.' },
    ],
    procedure: [
      { title: 'Contacte-moi pour recevoir ton code de remise', text: 'Envoie un email avec ton nom et prénom, ton pays de livraison, ton email et ton numéro de téléphone.' },
      { title: 'Reçois ton code de remise unique', text: 'Tu reçois un code de réduction nominatif de la part de Neotone (−5 % en ligne, −7 % au showroom).' },
      { title: 'Passe commande chez Neotone', text: 'Neotone te recontacte sous deux jours avec une offre personnalisée.' },
      { title: "Verse l'acompte de 1 000 € HT", text: "À réception de la confirmation, tu règles un acompte de 1 000 € HT. Cela déclenche la fabrication artisanale de ton instrument." },
      { title: 'Patience pendant la fabrication', text: 'Le délai varie entre 2 et 5 mois selon la file d’attente. Tu reçois un délai estimatif personnalisé.' },
      { title: 'Règle le solde et reçois ton Neotone', text: 'Dès que ton instrument est prêt, tu es notifié par email. Tu règles le solde puis l’instrument t’est expédié avec sa facture, partout dans le monde.' },
    ],
    procedureShowroom: [
      { title: 'Prends rendez-vous avec moi', text: 'Deux options : viens à l’une de mes dates de rencontre publiques (une par mois), ou réserve un rendez-vous individuel rien que pour toi — 1h · 50 € ou 1h30 · 70 €.' },
      { title: 'Essaie les deux modèles en vrai', text: 'Sur place, tu prends le temps de tester le Neotone¹ et le Mutant, de comparer les bois, et de me poser toutes tes questions.' },
      { title: 'Repars avec ton instrument le jour même', text: 'Tu profites de la remise showroom (−7 %) et tu repars directement avec ton Neotone — sans délai de fabrication.' },
    ],
    included: [
      { title: 'Sac de transport', text: 'Sac noir spécial avec bandoulière et sangles sac à dos · 520 × 220 mm.' },
      { title: 'Livraison mondiale', text: 'Frais d’envoi compris dans le prix, partout dans le monde.' },
      { title: 'Garantie 6 ans', text: 'Réparation + transport inclus.' },
      { title: 'Chargeur secteur fourni', text: 'Chargeur 12 V standard livré (prise selon le pays de livraison).' },
      { title: '1 an de licence Studio', text: 'Pour l’app Handpan Constellation Studio : 89 € offerts.' },
    ],
    extras: [
      { title: 'Un casque ou des oreillettes', text: 'Pour jouer en silence, la nuit ou en appartement. Idéalement un casque avec prise jack 6,35 mm (ou un adaptateur).' },
      { title: 'Un câble jack coudé', text: 'Un câble jack mono (1 sortie) ou stéréo (2 sorties) pour relier le Neotone à ton enceinte. Important : prends un connecteur coudé côté instrument — c’est ce qui permet de poser le handpan au sol sans abîmer la connectique.' },
      { title: 'Une enceinte', text: 'Indispensable pour diffuser le son. Mon conseil : la Bose S1 Pro+ (≈ 599 €), autonome (8 h de batterie), redoutable en jam ou pour des petits concerts — avec plus de basses que l’ancienne S1 Pro, un émetteur sans fil en option, et le caisson Sub 1 si tu veux de vraies basses profondes et chaleureuses.' },
      { title: 'Un câble MIDI → USB', text: 'Un câble MIDI vers USB (ou USB-A vers USB-C) si tu veux piloter un logiciel de musique (DAW : Logic Pro, Ableton Live…).' },
    ],
    calc: {
      modeQuestion: 'Comment veux-tu recevoir ton Neotone ?',
      modeOnline: '📦 Je me fais livrer',
      modeOnlineSub: 'Livraison mondiale incluse · remise 5 %',
      modeShowroom: '🏠 Je viens au showroom ★',
      modeShowroomSub: 'Paris 20ᵉ · remise 7 % · sans délai',
      // Libellés COURTS (sans emoji) réutilisés dans le récapitulatif du
      // formulaire de demande de code : « Retrait au showroom (−7 %) ».
      // 21/10/2026 : intitulés des deux parcours (voir `booking.purchase`).
      modeOnlineShort: 'Achat en ligne, code de réduction (−5 %)',
      modeShowroomShort: 'Achat au showroom (−7 %)',
      // ── Disponibilité au showroom (Google Sheet, voir src/lib/stock.ts) ───
      // 25/10/2026 (David) : le stock ne bloque plus le calcul, il INFORME en
      // trois états pour le couple modèle + bois choisi, dans les deux modes.
      // Source inconnue → aucun de ces textes. `{period}` = période d'arrivée
      // écrite dans le Sheet (colonne L), traduite (« 9-13 novembre »).
      stockStateIn: 'Disponible au showroom',
      stockStateInSub: 'Tu peux venir l’essayer à Paris 20ᵉ et repartir avec.',
      stockStateTransit: 'Arrive au showroom : {period}',
      stockStateTransitSoon: 'Arrive bientôt au showroom',
      stockStateTransitSub: 'Le prix ci-dessous reste valable. Fais la demande : je te tiens au courant de son arrivée et des délais.',
      stockStateOut: 'Pas en stock au showroom : sur commande',
      stockStateOutSub: 'Le prix ci-dessous reste valable. Fais la demande : je demande à Neotone le délai de fabrication et de livraison pour ce modèle et ce bois, et je reviens vers toi.',
      stockTagIn: 'Au showroom',
      stockTagTransit: 'Arrive bientôt',
      stockTagOut: 'Sur commande',
      stockRequestButton: 'Faire la demande',
      stockRequestTitle: 'Demande pour un Neotone pas encore au showroom',
      stockRequestIntro: 'Laisse-moi tes coordonnées : je demande à Neotone le délai de fabrication et de livraison jusqu’à Paris pour ce modèle et ce bois, et je reviens vers toi avec la réponse.',
      step1: '1 · Choisis ton modèle',
      step2: '2 · Choisis ton bois',
      step3: '3 · Ton pays de livraison',
      b2b: 'J’ai un numéro de TVA intracommunautaire (B2B) — la TVA est récupérable (autoliquidation), tu paies le prix HT.',
      recap: 'Récapitulatif',
      basePrice: 'Prix public HT (envoi compris)',
      subtotal: 'Sous-total HT',
      savings: 'Tu économises',
      // Cas B2B intracommunautaire : le total affiché n'est PAS une réduction pure —
      // il additionne la remise (gain réel) et la TVA non facturée (trésorerie, pas un
      // gain : l'assujetti la récupérerait de toute façon). Le libellé et la note
      // ci-dessous existent pour ne pas faire passer l'un pour l'autre.
      savingsB2B: 'Tu ne débourses pas',
      savingsB2BNote:
        'Soit {discountRate} de remise + {vatRate} de TVA du prix de base — l’écart avec le prix catalogue TTC ({catalog}). Seule la remise de {discount} est un gain réel : la TVA, tu ne l’avances pas (autoliquidation), et tu la récupérerais de toute façon.',
      getCode: 'Obtenir mon code de remise',
      discountLabel: 'Remise ambassadeur',
      vat: 'TVA',
      finalTTC: 'Prix final TTC à payer',
      finalIncluded: 'Livraison mondiale incluse · Garantie 6 ans',
      finalShowroom: 'Retrait au showroom · Paris 20ᵉ · aucun délai, aucun frais d’envoi',
      finalB2B: 'Prix HT à payer (autoliquidation)',
      finalB2BNote: 'TVA récupérable · n° de TVA intracommunautaire requis',
      finalExtUE: 'Prix HT à payer · hors UE',
      finalExtUENote: 'Sans TVA UE · frais de douane locaux à ta charge',
      b2bNote: 'Autoliquidation de la TVA : tu déclares et récupères la TVA dans ton pays. Numéro de TVA intracommunautaire valide requis.',
      vatStd: 'TVA',
      noVat: 'sans TVA UE',
    },
  },
}

export type Dict = typeof fr

// EN et ES importés séparément pour garder ce fichier lisible.
// `en.ts` et `es.ts` sont écrits et relus à la main (chantier 44, 04/11/2026) :
// un texte français nouveau ou modifié se traduit dans chacun, valeur par valeur.
import { en } from './en'
import { es } from './es'
import { de } from './de'

const dicts: Record<Lang, Dict> = { fr, en, es, de }

export function getDict(lang: Lang): Dict {
  return dicts[lang] ?? fr
}

export { fr }
