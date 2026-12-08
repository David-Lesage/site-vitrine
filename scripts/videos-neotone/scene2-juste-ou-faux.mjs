// Scène 2 « Juste ou faux, l'app le sait » — M'entraîner › Les enchaînements qui marchent › 2 Répéter.
// L'app attend la zone 1 (« À toi : rejoue », « j'écoute ton Neotone (USB) ») ; frappe juste → validée ;
// frappe fausse → « Il fallait : F#3 » et l'app attend ; puis l'accord se termine → « Bien joué ! ».
import path from 'node:path';
import { lancer, ouvrirApp, aller, attendre, sceneSimple, SITE, LANG_APP } from './lib.mjs';

const TXT = { // libellés de l'app à cliquer, par langue (à compléter pour refaire une langue)
  fr: { carte: 'M’entraîner', choix: 'Les enchaînements qui marchent', repeter: 'Répéter' },
};
const T = TXT[LANG_APP] || TXT.fr;
const { browser, page } = await lancer({ largeur: 1600, hauteur: 1000, echelle: 1 });
await ouvrirApp(page, '/');
await aller(page, 'entrainer', 3000);
await page.getByText(T.carte, { exact: true }).last().click();
await attendre(2000);
await page.getByText(T.choix, { exact: true }).last().click();
await attendre(3000);
await page.locator('button:visible', { hasText: T.repeter }).first().click();
await attendre(7000); // la démo de l'app se termine, « À toi : rejoue »
// Accord I (ré majeur) : D2 F#3 A3 D4 A3 F#3 D2 ; une frappe fausse (G3) après la 1re.
const PHRASE = [[1.2, 38], [2.3, 55], [3.5, 54], [4.2, 57], [4.9, 62], [5.6, 57], [6.3, 54], [7.0, 38]];
await sceneSimple({
  page, nom: 'juste-ou-faux', dossier: path.join(SITE, 'audits/2026-12-08-videos-midi-neotone/brut', LANG_APP, 'scene2'),
  region: { x: 24, y: 118, w: 1136, h: 710 }, phrase: PHRASE, dureeS: 10, fonduS: 0.7, posterS: 2.6,
});
await browser.close();
