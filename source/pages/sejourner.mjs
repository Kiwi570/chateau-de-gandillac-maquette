/* Séjourner (page de catégorie, réservation) : prix d'appel géant sur la photo de chambre → les cinq chambres
   (surfaces comparées en barres) → services → privatiser le château (échéancier) → réserver (lien Amenitiz) ou
   demander les disponibilités du château entier (formulaire simulé, prérempli par ?formule=). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'sejourner', fichier: 'sejourner', imagePartage: 'sejourner-ouverture-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const alt = (n) => (img[n] && img[n].alt) || '';
  const s = (k) => `sejour.${k}`;
  const chambres = c.donnees.chambres;
  const max = Math.max(...chambres.map((ch) => ch.m2));
  return html`
<section class="sj-ouverture" id="debut">
  <div class="conteneur sj-grille">
    <div class="sj-texte">
      <p class="surtitre" data-anime>${c.t(s('ouverture.surtitre'))}</p>
      <h1 data-anime="lignes">${c.t(s('ouverture.titre'))}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t(s('ouverture.texte'))}</p>
      <p class="sj-actions" data-anime><a class="bouton" href="#reserver" data-action-principale>${c.t(s('ouverture.action'))}</a> <span class="sj-info" data-info-cle>${c.t(s('ouverture.info'))}</span></p>
    </div>
    <div class="sj-visuel">
      ${c.media({ nom: 'sejourner-ouverture', alt: alt('sejourner-ouverture'), cadrage: '50% 55%', priorite: true, classe: 'sj-media', sizes: '(max-width: 900px) 100vw, 46vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
      <p class="sj-prix" aria-hidden="true"><span>${c.t(s('ouverture.prixAvant'))}</span><strong>${c.t(s('ouverture.prix'))}</strong><span>${c.t(s('ouverture.prixApres'))}</span></p>
    </div>
  </div>
</section>

<section class="sj-chambres conteneur" id="chambres">
  <div class="sj-chambres-tete">
    <h2 data-anime="lignes">${c.t(s('chambres.titre'))}</h2>
    <p data-anime>${c.t(s('chambres.texte'))}</p>
  </div>
  <ul class="sj-liste" role="list" data-anime="cascade">
    ${chambres.map((ch) => html`<li class="sj-chambre" id="chambre-${ch.numero}">
      ${c.media({ nom: ch.photo, alt: ch.alt, classe: 'sj-chambre-media', sizes: '(max-width: 760px) 100vw, 33vw', ratio: '4 / 3' })}
      <div class="sj-chambre-corps">
        <h3>${c.t(s('chambres.chambre'))} ${ch.numero}</h3>
        <p class="sj-chambre-chiffres"><span>${ch.m2} m²</span><span>${ch.personnes} ${c.t(s('chambres.pers'))}</span></p>
        <p>${ch.lits}</p>
        <a class="lien-fleche" href="${c.site.reservation}" target="_blank" rel="noopener">${c.t(s('chambres.reserver'))}<span class="visuellement-cache"> ${ch.numero} ${c.t('commun.nouvelOnglet')}</span></a>
      </div>
    </li>`)}
  </ul>
  <figure class="surfaces">
    <figcaption class="surtitre">${c.t(s('chambres.surfaces'))}</figcaption>
    <ul role="list">
      ${chambres.map((ch) => html`<li><span class="surface-nom">${c.t(s('chambres.chambre'))} ${ch.numero}</span><span class="surface-barre"><span style="--l:${(ch.m2 / max).toFixed(3)}" data-effet="barres"></span></span><span class="surface-m2">${ch.m2} m²</span></li>`)}
    </ul>
  </figure>
</section>

<section class="services" id="services">
  <div class="conteneur services-grille">
    ${c.media({ nom: 'petit-dejeuner', alt: alt('petit-dejeuner'), classe: 'services-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t(s('services.titre'))}</h2>
      <dl class="services-liste" data-anime="cascade">
        ${[1, 2, 3].map((i) => html`<div><dt>${c.t(s(`services.s${i}`))}</dt><dd>${c.t(s(`services.s${i}t`))}</dd></div>`)}
      </dl>
      <p class="surtitre">${c.t(s('services.sup'))}</p>
      <ul class="services-sup" role="list" data-anime="cascade">${[1, 2, 3].map((i) => html`<li>${c.t(s(`services.sup${i}`))}</li>`)}</ul>
      <p class="services-ouvert" data-anime>${c.t(s('services.ouvert'))}</p>
    </div>
  </div>
</section>

<section class="privatiser" id="privatiser">
  ${c.media({ nom: 'privatiser', alt: alt('privatiser'), cadrage: '50% 50%', classe: 'privatiser-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur privatiser-contenu">
    <p class="surtitre">${c.t(s('privatiser.surtitre'))}</p>
    <h2 data-anime="lignes">${c.t(s('privatiser.titre'))}</h2>
    <p class="privatiser-texte" data-anime>${c.t(s('privatiser.texte'))}</p>
    <dl class="privatiser-faits" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<div><dt>${c.t(s(`privatiser.f${i}`))}</dt><dd>${c.t(s(`privatiser.f${i}l`))}</dd></div>`)}
    </dl>
    <ol class="echeancier" data-echeancier>
      <li class="echeancier-ligne" aria-hidden="true"><span data-effet="echeancier"></span></li>
      ${[1, 2, 3].map((i) => html`<li class="echeance" style="--i:${i}"><span class="echeance-quand">${c.t(s(`privatiser.e${i}`))}</span><strong>${c.t(s(`privatiser.e${i}t`))}</strong></li>`)}
    </ol>
    <p class="privatiser-caution" data-anime>${c.t(s('privatiser.caution'))}</p>
    <p><a class="bouton bouton--clair" href="#reserver">${c.t(s('reserver.envoyer'))}</a></p>
  </div>
</section>

<section class="reserver conteneur" id="reserver">
  <h2 data-anime="lignes">${c.t(s('reserver.titre'))}</h2>
  <div class="reserver-grille">
    <article class="reserver-carte">
      ${c.media({ nom: 'offre-chambres', alt: alt('offre-chambres'), cadrage: '36% 57%', classe: 'reserver-media', sizes: '(max-width: 900px) 92vw, 36vw', ratio: '16 / 10', attrs: 'data-fx="zoom" data-fx-force="6"' })}
      <h3>${c.t(s('reserver.chambre'))}</h3>
      <p>${c.t(s('reserver.chambreT'))}</p>
      <p class="reserver-prix">${c.t(s('chambres.prix'))}</p>
      <p><a class="bouton" href="${c.site.reservation}" target="_blank" rel="noopener">${c.t(s('reserver.chambreLien'))}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
    </article>
    <form data-formulaire class="formulaire reserver-carte" action="#" novalidate>
      <h3>${c.t(s('reserver.chateau'))}</h3>
      <p>${c.t(s('reserver.chateauT'))}</p>
      <input type="hidden" name="formule" value="chateau">
      <div class="champs-ligne">
        <div class="champ"><label for="r-arrivee">${c.t(s('reserver.arrivee'))}</label><input id="r-arrivee" name="arrivee" type="date"></div>
        <div class="champ"><label for="r-depart">${c.t(s('reserver.depart'))}</label><input id="r-depart" name="depart" type="date"></div>
      </div>
      <div class="champ"><label for="r-nb">${c.t(s('reserver.personnes'))}</label><input id="r-nb" name="personnes" type="number" min="1" max="15" inputmode="numeric"></div>
      <div class="champ"><label for="r-nom">${c.t(s('reserver.nom'))}</label><input id="r-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="r-email">${c.t(s('reserver.email'))}</label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="r-message">${c.t(s('reserver.message'))}</label><textarea id="r-message" name="message" rows="3"></textarea></div>
      <p class="formulaire-donnees">${c.t('commun.donnees')}</p>
      <p><button class="bouton" type="submit">${c.t(s('reserver.envoyer'))}</button></p>
      <p data-message-envoi aria-live="polite"></p>
    </form>
  </div>
</section>
`;
};
