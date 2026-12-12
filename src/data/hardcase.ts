// ============================================================
// HARDCASE TECHNOLOGIES — partenariat d'affiliation (12/12/2026)
// Source : Shopify Collabs (collabs.shopify.com), relevé le 12/12/2026 par
// lecture de chaque fiche produit. Marque : housses et étuis de handpan.
// 🤝 Conditions (capture Collabs du 12/12/2026) :
//    · mon audience : −8 % sur une sélection de produits (`commission > 0`),
//      avec le code DAVIDLESAGE ou via mon lien ;
//    · moi : 5 % de commission sur ces mêmes produits, 0 % sur le reste.
// 🔗 Chaque produit a son lien individuel `collabs.shop/…` (lien d'affiliation
//    officiel Shopify Collabs) : c'est CELUI-LÀ qu'on met derrière « Acheter ».
//    `store` = fiche publique chez Hardcase, gardée pour référence.
// ⚠️ Le lien boutique générique https://hardcasetechnologies.com/DAVIDLESAGE
//    redirige aujourd'hui vers une page « Page not found »
//    (/promotions?dt_id=3837855) : signalé à Hardcase le 12/12/2026. Tant que
//    ce n'est pas corrigé, la page propose le code ET les liens produits, qui
//    eux fonctionnent. Ne pas en faire le bouton principal avant d'avoir
//    vérifié qu'il ouvre une vraie page.
// 🖼️ Photos : catalogue public de Hardcase, réduites à 800 px dans
//    public/images/hardcase/<slug>.webp.
// ============================================================

export const HARDCASE_CODE = 'DAVIDLESAGE'
export const HARDCASE_DISCOUNT_PCT = 8
export const HARDCASE_STORE_URL = 'https://hardcasetechnologies.com/' + HARDCASE_CODE

export interface HardcaseProduct {
  slug: string // nom du fichier image, sans extension
  name: string
  commission: number // % de commission pour David (0 ou 5)
  url: string // lien d'affiliation individuel (Shopify Collabs)
  store: string // fiche publique chez Hardcase
}

const all: HardcaseProduct[] = [
  { slug: "smarty-bag-rav-vast-anima", name: "SMARTY BAG (RAV VAST & ANIMA)", commission: 5, url: "https://collabs.shop/qhhp6q", store: "https://hardcasetechnologies.com/products/smarty-bag-rav-vast-anima-wc-1351" },
  { slug: "smarty-airtek-m", name: "SMARTY AIRTEK", commission: 5, url: "https://collabs.shop/4xuexj", store: "https://hardcasetechnologies.com/products/smarty-airtek-m-wc-1353" },
  { slug: "airtek-2-0-medium", name: "AIRTEK 2.0", commission: 5, url: "https://collabs.shop/neqr4k", store: "https://hardcasetechnologies.com/products/airtek-2-0-medium-wc-1356" },
  { slug: "moisture-eater-rust-protector", name: "MOISTURE EATER", commission: 0, url: "https://collabs.shop/7qhmxo", store: "https://hardcasetechnologies.com/products/moisture-eater-rust-protector-wc-1510" },
  { slug: "pocket-bag-2-0", name: "POCKET BAG 2.0", commission: 0, url: "https://collabs.shop/scjrsq", store: "https://hardcasetechnologies.com/products/pocket-bag-2-0-wc-1532" },
  { slug: "rain-cover-x-evatek-simply", name: "RAIN COVER", commission: 0, url: "https://collabs.shop/0mjim1", store: "https://hardcasetechnologies.com/products/rain-cover-x-evatek-simply-wc-1542" },
  { slug: "evatek-3d-handpan-sticker", name: "CUSTOMIZED 3D RESIN STICKER", commission: 0, url: "https://collabs.shop/2kfyej", store: "https://hardcasetechnologies.com/products/evatek-3d-handpan-sticker-wc-1544" },
  { slug: "rain-cover-for-smarty-s-m-l", name: "RAIN COVER FOR SMARTY", commission: 0, url: "https://collabs.shop/jjsoci", store: "https://hardcasetechnologies.com/products/rain-cover-for-smarty-s-m-l-wc-2169" },
  { slug: "tsa-luggage-strap-safe", name: "TSA LUGGAGE STRAP SAFE", commission: 0, url: "https://collabs.shop/gzl13x", store: "https://hardcasetechnologies.com/products/tsa-luggage-strap-safe-wc-2190" },
  { slug: "tsa-padlock", name: "TSA PADLOCK", commission: 0, url: "https://collabs.shop/1krrjm", store: "https://hardcasetechnologies.com/products/tsa-padlock-wc-2193" },
  { slug: "foam-kit-1-pair-2-pz", name: "FOAM KIT FOR EVATEK", commission: 0, url: "https://collabs.shop/lwxvrp", store: "https://hardcasetechnologies.com/products/foam-kit-1-pair-2-pz-wc-2196" },
  { slug: "shoulder-repair-kit-evatek-m-l-flyroll-capsule", name: "SHOULDER REPAIR KIT", commission: 0, url: "https://collabs.shop/u7eccx", store: "https://hardcasetechnologies.com/products/shoulder-repair-kit-evatek-m-l-flyroll-capsule-wc-2201" },
  { slug: "smarty-bag-rav-moon", name: "SMARTY BAG (RAV MOON)", commission: 5, url: "https://collabs.shop/gzijhw", store: "https://hardcasetechnologies.com/products/smarty-bag-rav-moon-wc-3103" },
  { slug: "simply-re-pet-small-x-handpan-rav-drum", name: "SIMPLY RE-PET", commission: 5, url: "https://collabs.shop/w8lthn", store: "https://hardcasetechnologies.com/products/simply-re-pet-small-x-handpan-rav-drum-wc-3109" },
  { slug: "airpad-air-back-support", name: "AIRPAD", commission: 0, url: "https://collabs.shop/3mwsaw", store: "https://hardcasetechnologies.com/products/airpad-air-back-support-wc-3559" },
  { slug: "t-shirt-hct-astronauta", name: "T-SHIRT ASTRONAUT HCT", commission: 0, url: "https://collabs.shop/tiosyd", store: "https://hardcasetechnologies.com/products/t-shirt-hct-astronauta-wc-7057" },
  { slug: "screws-bolts-set-4-pz", name: "SCREWS & BOLTS SPARE SET", commission: 0, url: "https://collabs.shop/sewoos", store: "https://hardcasetechnologies.com/products/screws-bolts-set-4-pz-wc-7756" },
  { slug: "eva-guprotection", name: "EVA - GU PROTECTION", commission: 0, url: "https://collabs.shop/do5842", store: "https://hardcasetechnologies.com/products/eva-guprotection-wc-7791" },
  { slug: "rolltek", name: "ROLLTEK", commission: 5, url: "https://collabs.shop/uufvfc", store: "https://hardcasetechnologies.com/products/rolltek-wc-8030" },
  { slug: "evatek", name: "EVATEK 2.0", commission: 5, url: "https://collabs.shop/u04oel", store: "https://hardcasetechnologies.com/products/evatek" },
  { slug: "evatek-cargo", name: "CARGO", commission: 5, url: "https://collabs.shop/pme45r", store: "https://hardcasetechnologies.com/products/evatek-cargo" },
  { slug: "evarim-kit-system-protection", name: "EVARIM SYSTEM PROTECTION", commission: 0, url: "https://collabs.shop/x47vgp", store: "https://hardcasetechnologies.com/products/evarim-kit-system-protection" },
  { slug: "customized-3d-embroidered-logo", name: "CUSTOMIZED 3D EMBROIDERED LOGO", commission: 0, url: "https://collabs.shop/t5novn", store: "https://hardcasetechnologies.com/products/customized-3d-embroidered-logo" },
  { slug: "simply-color-basic", name: "SIMPLY COLOR", commission: 5, url: "https://collabs.shop/drbpob", store: "https://hardcasetechnologies.com/products/simply-color-basic-wc-8745" },
  { slug: "phoenix-handpan-oil", name: "PHOENIX HANDPAN OIL", commission: 0, url: "https://collabs.shop/emdzxn", store: "https://hardcasetechnologies.com/products/phoenix-handpan-oil-wc-1463" },
  { slug: "customized-3d-rubber-logo", name: "CUSTOMIZED 3D RUBBER LOGO", commission: 0, url: "https://collabs.shop/yniaqo", store: "https://hardcasetechnologies.com/products/customized-3d-rubber-logo" },
  { slug: "airtek-pillow", name: "AIRTEK PILLOW SPARE", commission: 0, url: "https://collabs.shop/kcodhw", store: "https://hardcasetechnologies.com/products/airtek-pillow" },
  { slug: "spare-handle", name: "SPARE HANDLE", commission: 0, url: "https://collabs.shop/vtq1rv", store: "https://hardcasetechnologies.com/products/spare-handle" },
  { slug: "foam-kit-for-cargo", name: "FOAM KIT FOR CARGO", commission: 0, url: "https://collabs.shop/xa3cvo", store: "https://hardcasetechnologies.com/products/foam-kit-for-cargo" },
]

// Produits avec −8 % pour l'audience (= ceux à 5 % de commission).
export const hardcaseDiscounted = all.filter((p) => p.commission > 0)
export const hardcaseOthers = all.filter((p) => p.commission === 0)
export const hardcaseImage = (p: HardcaseProduct) => `/images/hardcase/${p.slug}.webp`
export const hardcaseHeroImages = ['evatek', 'smarty-airtek-m', 'rolltek', 'simply-color-basic', 'evatek-cargo'].map((s) => `/images/hardcase/${s}.webp`)
