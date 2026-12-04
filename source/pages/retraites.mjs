/* Retraites : ouverture scindée (photo de la salle, titre et prochaine date) → une retraite à Gandillac (cercle de
   respiration) → le silence, ensemble (fond Grok) → l'espace → Johanna (Osaka → Gandillac) → agenda → questions
   pratiques → être prévenu (formulaire simulé). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'retraites', fichier: 'retraites', imagePartage: 'retraites-ouverture-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const alt = (n) => (img[n] && img[n].alt) || '';
  const r = (k) => `retraites.${k}`;
  const evt = c.donnees.agenda[0];
  const compte = html`data-jours="${c.s('commun.compte.jours')}" data-demain="${c.s('commun.compte.demain')}" data-encours="${c.s('commun.compte.encours')}" data-termine="${c.s('commun.compte.termine')}"`;
  return html`
<section class="rt-ouverture" id="debut">
  ${c.media({ nom: 'retraites-ouverture', alt: alt('retraites-ouverture'), cadrage: '50% 60%', priorite: true, classe: 'rt-media', sizes: '(max-width: 900px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  <div class="rt-texte">
    <p class="surtitre" data-anime>${c.t(r('ouverture.surtitre'))}</p>
    <h1 data-anime="lignes">${c.t(r('ouverture.titre'))}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t(r('ouverture.texte'))}</p>
    <p class="rt-actions" data-anime><a class="bouton" href="#prevenu" data-action-principale>${c.t(r('ouverture.action'))}</a></p>
    <p class="rt-info" data-info-cle data-anime>${c.t(r('ouverture.info'))}</p>
  </div>
</section>

<section class="principe conteneur" id="principe">
  <div class="principe-texte">
    <h2 data-anime="lignes">${c.t(r('principe.titre'))}</h2>
    <ol class="principe-liste" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li><h3>${c.t(r(`principe.p${i}`))}</h3><p>${c.t(r(`principe.p${i}t`))}</p></li>`)}
    </ol>
  </div>
  <div class="souffle" id="souffle">
    <div class="souffle-cercle" data-effet="respiration" data-visuel aria-hidden="true"><span class="souffle-mot souffle-mot--in">${c.t(r('principe.inspire'))}</span><span class="souffle-mot souffle-mot--out">${c.t(r('principe.expire'))}</span></div>
    <p class="souffle-legende">${c.t(r('principe.respire'))}</p>
    <button type="button" class="bouton bouton--contour souffle-pause" data-souffle-pause aria-pressed="false" data-arreter="${c.s(r('principe.pause'))}" data-reprendre="${c.s(r('principe.reprendre'))}">${c.t(r('principe.pause'))}</button>
  </div>
</section>

<section class="ensemble" id="ensemble">
  ${c.media({ nom: 'grok/retraite-assise', alt: alt('grok/retraite-assise'), cadrage: '50% 60%', classe: 'ensemble-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur ensemble-texte">
    <h2 data-anime="lignes">${c.t(r('ensemble.titre'))}</h2>
    <p data-anime>${c.t(r('ensemble.texte'))}</p>
  </div>
</section>

<section class="espace conteneur" id="espace">
  <div class="espace-tete">
    <h2 data-anime="lignes">${c.t(r('espace.titre'))}</h2>
    <p data-anime>${c.t(r('espace.texte'))}</p>
    <dl class="espace-faits" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<div><dt>${c.t(r(`espace.f${i}`))}</dt><dd>${c.t(r(`espace.f${i}l`))}</dd></div>`)}
    </dl>
  </div>
  <div class="espace-photos">
    ${c.media({ nom: 'retraites-salle', alt: alt('retraites-salle'), classe: 'ep-1', sizes: '(max-width: 760px) 100vw, 30vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'grok/marche-prairie', alt: alt('grok/marche-prairie'), classe: 'ep-2', sizes: '(max-width: 760px) 100vw, 22vw', ratio: '4 / 5', legende: c.t(r('espace.marche')), attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
    ${c.media({ nom: 'grok/tisane', alt: alt('grok/tisane'), classe: 'ep-3', sizes: '(max-width: 760px) 100vw, 22vw', ratio: '4 / 3', legende: c.t(r('espace.tisane')), attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="johanna" id="johanna">
  <div class="conteneur johanna-grille">
    ${c.media({ nom: 'johanna', alt: alt('johanna'), classe: 'johanna-media', sizes: '(max-width: 760px) 70vw, 28vw', ratio: '3 / 4', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre">${c.t(r('johanna.role'))}</p>
      <h2 data-anime="lignes">${c.t(r('johanna.titre'))}</h2>
      <p data-anime>${c.t(r('johanna.texte'))}</p>
      <figure class="voyage" aria-hidden="true">
        <svg viewBox="0 0 360 90"><path class="voyage-trait" d="M 16 62 C 110 4, 250 4, 344 62" pathLength="1" data-effet="osaka"/><circle cx="16" cy="62" r="5"/><circle cx="344" cy="62" r="5"/></svg>
        <figcaption><span>${c.t(r('johanna.osaka'))}</span><em>${c.t(r('johanna.quinze'))}</em><span>${c.t(r('johanna.perigord'))}</span></figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="agenda conteneur" id="agenda">
  <h2 data-anime="lignes">${c.t(r('agenda.titre'))}</h2>
  <div class="agenda-grille" data-anime="cascade">
    <article class="agenda-carte agenda-carte--johanna">
      <p class="surtitre">${c.t(r('agenda.johanna'))}</p>
      <p>${c.t(r('agenda.johannaT'))}</p>
      <p><a class="lien-fleche" href="#prevenu">${c.t(r('ouverture.action'))}</a></p>
      <div class="agenda-enso" data-effet="agenda-enso" aria-hidden="true"><img class="enso-fond" src="/assets/images/enso-clair-240.webp" alt="" width="240" height="241"><img class="enso-trace" src="/assets/images/enso-clair-240.webp" alt="" width="240" height="241"></div>
    </article>
    <article class="agenda-carte evenement" data-debut="${evt.debut}" data-fin="${evt.fin}">
      <p class="surtitre">${c.t(r('agenda.aussi'))}</p>
      <p class="evenement-dates">${evt.dates}</p>
      <h3>${evt.titre}</h3>
      <p>${c.t('retraites.agenda.avec', { type: evt.type, qui: evt.intervenant })}</p>
      <p class="evenement-compte" data-compte-a-rebours ${compte} hidden></p>
      <p><a class="lien-fleche" href="${evt.lien}" target="_blank" rel="noopener">${c.t('accueil.venir2.details')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
    </article>
  </div>
</section>

<section class="questions conteneur" id="questions">
  <h2 data-anime="lignes">${c.t(r('questions.titre'))}</h2>
  <div class="questions-liste" data-anime="cascade">
    ${[1, 2, 3, 4, 5].map((i) => html`<details class="question"><summary>${c.t(r(`questions.q${i}`))}</summary><p>${c.t(r(`questions.r${i}`))}</p></details>`)}
  </div>
</section>

<section class="prevenu" id="prevenu">
  ${c.media({ nom: 'maison-feu', alt: alt('maison-feu'), cadrage: '38% 55%', classe: 'prevenu-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
  <div class="conteneur prevenu-grille">
    <div>
      <h2 data-anime="lignes">${c.t(r('prevenu.titre'))}</h2>
      <p data-anime>${c.t(r('prevenu.texte'))}</p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champ"><label for="p-nom">${c.t(r('prevenu.nom'))}</label><input id="p-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="p-email">${c.t(r('prevenu.email'))}</label><input id="p-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="p-message">${c.t(r('prevenu.message'))}</label><textarea id="p-message" name="message" rows="3"></textarea></div>
      <p class="formulaire-donnees">${c.t('commun.donnees')}</p>
      <p><button class="bouton" type="submit">${c.t(r('prevenu.envoyer'))}</button></p>
      <p data-message-envoi aria-live="polite"></p>
    </form>
  </div>
</section>
`;
};
