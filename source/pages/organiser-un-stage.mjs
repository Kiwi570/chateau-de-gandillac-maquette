/* Organiser un stage : chiffres en très grand (45 m² aujourd'hui, 89 m² demain, la salle qui grandit) puis bandeau →
   ce qu'on y organise (images Grok) → deux formules → les lieux → venir avec un groupe → demande en quatre étapes. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'organiser-un-stage', fichier: 'organiser-un-stage', imagePartage: 'stage-ouverture-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const alt = (n) => (img[n] && img[n].alt) || '';
  const s = (k) => `stage.${k}`;
  const d = (k) => `stage.demande.${k}`;
  const projets = [
    { k: 'yoga', nom: 'grok/stage-yoga' },
    { k: 'cercle', nom: 'grok/cercle' },
    { k: 'seminaire', nom: 'grok/seminaire' },
  ];
  const lieux = [
    { k: 'l1', nom: 'retraites-salle' },
    { k: 'l2', nom: 'offre-stage' },
    { k: 'l3', nom: 'stage-terrasse' },
    { k: 'l4', nom: 'parc-allee' },
  ];
  return html`
<section class="st-ouverture" id="debut">
  <div class="conteneur st-grille">
    <div class="st-texte">
      <p class="surtitre" data-anime>${c.t(s('ouverture.surtitre'))}</p>
      <h1 data-anime="lignes">${c.t(s('ouverture.titre'))}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t(s('ouverture.texte'))}</p>
      <p class="st-actions" data-anime><a class="bouton" href="#demande" data-action-principale>${c.t(s('ouverture.action'))}</a> <span class="st-info" data-info-cle>${c.t(s('ouverture.info'))}</span></p>
    </div>
    <figure class="salle" data-iris-centre aria-label="45 m² ${c.s(s('ouverture.aujourdhui'))}, 89 m² ${c.s(s('ouverture.demain'))}">
      <div class="salle-plan" aria-hidden="true">
        <div class="salle-demain"></div>
        <div class="salle-auj" data-effet="salle-qui-grandit"></div>
      </div>
      <figcaption class="salle-chiffres">
        <p class="salle-c salle-c--auj"><strong>45 m²</strong><span>${c.t(s('ouverture.aujourdhui'))}</span></p>
        <p class="salle-c salle-c--demain"><strong>89 m²</strong><span>${c.t(s('ouverture.demain'))}</span></p>
      </figcaption>
    </figure>
  </div>
  ${c.media({ nom: 'stage-ouverture', alt: alt('stage-ouverture'), cadrage: '50% 55%', priorite: true, classe: 'st-bandeau', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
</section>

<section class="projets conteneur" id="projets">
  <h2 data-anime="lignes">${c.t(s('pourqui.titre'))}</h2>
  <ul class="projets-liste" role="list" data-anime="cascade">
    ${projets.map((p) => html`<li class="projet">
      ${c.media({ nom: p.nom, alt: alt(p.nom), classe: 'projet-media', sizes: '(max-width: 760px) 100vw, 33vw', ratio: '16 / 10' })}
      <h3>${c.t(s(`pourqui.${p.k}`))}</h3>
      <p>${c.t(s(`pourqui.${p.k}T`))}</p>
    </li>`)}
  </ul>
</section>

<section class="formules" id="formules">
  <div class="conteneur">
    <div class="formules-tete">
      <h2 data-anime="lignes">${c.t(s('formules.titre'))}</h2>
      <p data-anime>${c.t(s('formules.texte'))}</p>
    </div>
    <div class="formules-grille" data-formules>
      <span class="formules-marque" aria-hidden="true" data-effet="formules"></span>
      ${[1, 2].map((i) => html`<article class="formule" data-formule="${i === 1 ? 'espaces' : 'chateau'}">
        <p class="formule-num">${i}</p>
        <h3>${c.t(s(`formules.f${i}`))}</h3>
        <p>${c.t(s(`formules.f${i}t`))}</p>
        <ul role="list">${['a', 'b', 'c'].map((x) => html`<li>${c.t(s(`formules.f${i}${x}`))}</li>`)}</ul>
        ${c.lien('organiser-un-stage', { ancre: 'demande', params: `formule=${i === 1 ? 'espaces' : 'chateau'}`, classe: 'bouton bouton--contour', texte: c.t(s('formules.choisir')) })}
      </article>`)}
    </div>
  </div>
</section>

<section class="lieux conteneur" id="lieux">
  <div class="lieux-tete">
    <h2 data-anime="lignes">${c.t(s('lieux.titre'))}</h2>
    <p data-anime>${c.t(s('lieux.texte'))}</p>
  </div>
  <div class="lieux-grille">
    ${lieux.map((l, i) => html`<article class="lieu lieu--${i + 1}">
      ${c.media({ nom: l.nom, alt: alt(l.nom), classe: 'lieu-media', sizes: '(max-width: 760px) 100vw, 25vw', ratio: '4 / 3', attrs: 'data-fx="zoom" data-fx-force="14"' })}
      <h3>${c.t(s(`lieux.${l.k}`))}</h3>
      <p>${c.t(s(`lieux.${l.k}t`))}</p>
    </article>`)}
  </div>
</section>

<section class="groupe" id="acces">
  <div class="conteneur groupe-grille">
    <h2 data-anime="lignes">${c.t(s('acces.titre'))}</h2>
    <dl class="groupe-temps" data-anime="cascade">
      <div><dt>${c.t(s('acces.gareT'))}</dt><dd>${c.t(s('acces.gare'))}</dd></div>
      <div><dt>${c.t(s('acces.aeroportT'))}</dt><dd>${c.t(s('acces.aeroport'))}</dd></div>
    </dl>
    <p class="groupe-transferts" data-anime>${c.t(s('acces.transferts'))}</p>
  </div>
</section>

<section class="demande" id="demande">
  <div class="conteneur demande-grille">
    <div class="demande-tete">
      <h2 data-anime="lignes">${c.t(d('titre'))}</h2>
      <p data-anime>${c.t(d('texte'))}</p>
      <ol class="demande-etapes" aria-hidden="true">${[1, 2, 3, 4].map((i) => html`<li data-etape-repere="${i}"><span>${i}</span>${c.t(d(`e${i}`))}</li>`)}</ol>
    </div>
    <form data-formulaire data-etapes class="formulaire demande-form" action="#" novalidate>
      <div class="etapes-progres" aria-hidden="true"><span data-effet="etapes"></span></div>
      <fieldset data-etape="1">
        <legend>${c.t(d('etape'))} 1 · ${c.t(d('e1'))}</legend>
        <div class="champ"><label for="d-type">${c.t(d('type'))}</label>
          <select id="d-type" name="sujet">
            <option value="yoga">${c.t(d('tYoga'))}</option><option value="cercle">${c.t(d('tCercle'))}</option><option value="seminaire">${c.t(d('tSeminaire'))}</option><option value="autre">${c.t(d('tAutre'))}</option>
          </select></div>
      </fieldset>
      <fieldset data-etape="2">
        <legend>${c.t(d('etape'))} 2 · ${c.t(d('e2'))}</legend>
        <div class="champ choix">
          <label><input type="radio" name="formule" value="espaces" checked> ${c.t(d('fEspaces'))}</label>
          <label><input type="radio" name="formule" value="chateau"> ${c.t(d('fChateau'))}</label>
        </div>
      </fieldset>
      <fieldset data-etape="3">
        <legend>${c.t(d('etape'))} 3 · ${c.t(d('e3'))}</legend>
        <div class="champs-ligne">
          <div class="champ"><label for="d-arrivee">${c.t(d('arrivee'))}</label><input id="d-arrivee" name="arrivee" type="date"></div>
          <div class="champ"><label for="d-depart">${c.t(d('depart'))}</label><input id="d-depart" name="depart" type="date"></div>
        </div>
        <div class="champ"><label for="d-nb">${c.t(d('participants'))}</label><input id="d-nb" name="participants" type="number" min="1" max="200" inputmode="numeric"></div>
      </fieldset>
      <fieldset data-etape="4">
        <legend>${c.t(d('etape'))} 4 · ${c.t(d('e4'))}</legend>
        <div class="champ"><label for="d-nom">${c.t(d('nom'))}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="d-email">${c.t(d('email'))}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="d-tel">${c.t(d('tel'))}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="d-message">${c.t(d('message'))}</label><textarea id="d-message" name="message" rows="4"></textarea></div>
        <p class="formulaire-donnees">${c.t('commun.donnees')}</p>
      </fieldset>
      <p class="etapes-boutons">
        <button type="button" class="bouton bouton--contour" data-etape-prec hidden>${c.t(d('precedent'))}</button>
        <button type="button" class="bouton" data-etape-suiv hidden>${c.t(d('suivant'))}</button>
        <button type="submit" class="bouton" data-etape-envoyer>${c.t(d('envoyer'))}</button>
      </p>
      <p data-message-envoi aria-live="polite"></p>
    </form>
  </div>
</section>
`;
};
