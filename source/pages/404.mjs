/* Page 404 : un chemin fauché dans la prairie, qui se trace puis se perd. Une seule version (langue par défaut). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  ${c.media({ nom: 'page-404', alt: c.donnees.images['page-404'].alt, cadrage: '50% 60%', priorite: true, classe: 'introuvable-media', sizes: '100vw' })}
  <div class="conteneur introuvable-contenu">
    <svg class="introuvable-chemin" viewBox="0 0 300 120" aria-hidden="true" data-iris-centre><path d="M 10 100 C 70 96, 80 40, 140 52 S 210 98, 240 60 S 262 30, 272 34" pathLength="1" data-effet="chemin"/><circle cx="286" cy="28" r="3"/><circle cx="296" cy="20" r="2"/></svg>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} <span class="introuvable-info" data-info-cle>${c.site.contact.telephone}</span></p>
  </div>
</section>
`;
