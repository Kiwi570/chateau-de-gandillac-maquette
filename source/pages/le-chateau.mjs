/* Le château : grand titre puis bandeau panoramique → deux tours → la maison pièce par pièce (photo collante qui
   change) → le parc au fil des saisons → l'aile Est (plan qui se dessine, plans de l'architecte) → appel court. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'le-chateau', fichier: 'le-chateau', imagePartage: 'chateau-ouverture-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const alt = (n) => (img[n] && img[n].alt) || '';
  const p = (k) => `chateau.pieces.${k}`;
  const pieces = [
    { k: 'entree', nom: 'maison-escalier' },
    { k: 'salle', nom: 'chateau-salle-manger' },
    { k: 'cuisine', nom: 'chateau-cuisine' },
    { k: 'salon1', nom: 'maison-salon1' },
    { k: 'salon2', nom: 'chateau-trumeau' },
    { k: 'tours', nom: 'chateau-tour-ouest' },
    { k: 'chambres', nom: 'chambre-4' },
  ];
  const saisons = [
    { nom: 'parc-fleurs', t: 'printemps' },
    { nom: 'parc-piscine', t: 'ete' },
    { nom: 'parc-automne', t: 'automne' },
    { nom: 'parc-couchant', t: 'soir' },
  ];
  return html`
<section class="ct-ouverture" id="debut">
  <div class="conteneur ct-tete">
    <p class="surtitre" data-anime>${c.t('chateau.ouverture.surtitre')}</p>
    <h1 class="ct-titre" data-anime="lignes">${c.t('chateau.ouverture.titre1')} <em>${c.t('chateau.ouverture.titre2')}</em></h1>
    <div class="ct-intro" data-anime>
      <p>${c.t('chateau.ouverture.texte')}</p>
      <p class="ct-actions"><a class="bouton" href="#pieces" data-action-principale>${c.t('chateau.ouverture.action')}</a> <span class="ct-info" data-info-cle>${c.t('chateau.ouverture.info')}</span></p>
    </div>
  </div>
  <div class="ct-bandeau" data-effet="bandeau">
    ${c.media({ nom: 'chateau-ouverture', alt: alt('chateau-ouverture'), cadrage: '50% 55%', priorite: true, classe: 'ct-bandeau-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="tours conteneur" id="histoire">
  <div class="tours-texte">
    <h2 data-anime="lignes">${c.t('chateau.tours.titre')}</h2>
    <p data-anime>${c.t('chateau.tours.texte')}</p>
  </div>
  <figure class="tours-dessin" aria-hidden="true">
    <svg viewBox="0 0 420 300" class="tours-svg">
      <line class="tours-sol" x1="0" y1="282" x2="420" y2="282"/>
      <g class="tour tour--1"><rect x="40" y="96" width="92" height="186"/><path d="M 30 98 L 86 14 L 142 98 Z"/><rect class="fen" x="76" y="140" width="16" height="26"/><rect class="fen" x="76" y="200" width="16" height="26"/></g>
      <g class="logis"><rect x="132" y="150" width="170" height="132"/><path d="M 126 152 L 160 112 L 280 112 L 308 152 Z"/><rect class="fen" x="160" y="184" width="16" height="26"/><rect class="fen" x="206" y="184" width="16" height="26"/><rect class="fen" x="252" y="184" width="16" height="26"/></g>
      <g class="tour tour--2"><rect x="302" y="178" width="82" height="104"/><rect class="fen" x="334" y="214" width="16" height="24"/></g>
      <g class="tour-manque" data-effet="tours"><rect x="302" y="88" width="82" height="90"/><path d="M 294 90 L 343 20 L 392 90 Z"/></g>
    </svg>
    <figcaption class="tours-legendes">
      <p class="tl-1"><strong>${c.t('chateau.tours.t1')}</strong><span>${c.t('chateau.tours.t1l')}</span></p>
      <p class="tl-2"><strong>${c.t('chateau.tours.t2')}</strong><span>${c.t('chateau.tours.t2l')}</span></p>
    </figcaption>
  </figure>
</section>

<section class="pieces" id="pieces">
  <div class="conteneur pieces-tete">
    <h2 data-anime="lignes">${c.t('chateau.pieces.titre')}</h2>
    <p data-anime>${c.t('chateau.pieces.texte')}</p>
  </div>
  <div class="conteneur pieces-grille">
    <ol class="pieces-liste">
      ${pieces.map((pc, i) => html`<li class="piece" data-piece="${i}" data-nom="${c.s(p(pc.k))}">
        ${c.media({ nom: pc.nom, alt: alt(pc.nom), classe: 'piece-media', sizes: '(max-width: 900px) 100vw, 1px', ratio: '4 / 3' })}
        <h3>${c.t(p(pc.k))}</h3>
        <p>${c.t(p(pc.k + 'T'))}</p>
      </li>`)}
    </ol>
    <div class="pieces-vue" aria-hidden="true">
      <div class="pieces-cadre" data-effet="pieces">
        <p class="pieces-legende"><strong><span data-piece-num>01</span> / ${String(pieces.length).padStart(2, '0')}</strong><span data-piece-nom>${c.t(p(pieces[0].k))}</span></p>
        ${pieces.map((pc, i) => html`<img src="/assets/images/${pc.nom}-1024.webp" alt="" width="1024" height="768" loading="lazy" decoding="async" class="${i === 0 ? 'est-active' : ''}" data-vue="${i}" style="object-position:${(img[pc.nom] && img[pc.nom].cadrage) || '50% 50%'}">`)}
      </div>
    </div>
  </div>
</section>

<section class="saisons" id="parc">
  <div class="conteneur saisons-tete">
    <h2 data-anime="lignes">${c.t('chateau.parc.titre')}</h2>
    <div data-anime>
      <p>${c.t('chateau.parc.texte')}</p>
      <p class="saisons-activites">${c.t('chateau.parc.activites')}</p>
    </div>
  </div>
  <div class="conteneur saisons-grille">
    ${saisons.map((s) => c.media({ nom: s.nom, alt: alt(s.nom), classe: 'saison', sizes: '(max-width: 760px) 100vw, 25vw', legende: c.t(`chateau.parc.${s.t}`), attrs: 'data-fx="parallaxe" data-fx-force="10"' }))}
  </div>
</section>

<section class="aile" id="aile-est">
  ${c.media({ nom: 'aile-est', alt: alt('aile-est'), cadrage: '50% 50%', classe: 'aile-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur aile-grille">
    <div class="aile-texte">
      <p class="surtitre">${c.t('chateau.aile.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('chateau.aile.titre')}</h2>
      <p data-anime>${c.t('chateau.aile.texte')}</p>
      <p data-anime>${c.t('chateau.aile.etage')}</p>
      <p class="aile-attente" data-anime>${c.t('chateau.aile.attente')}</p>
    </div>
    <figure class="aile-plan">
      <figcaption class="surtitre">${c.t('chateau.aile.rdc')}</figcaption>
      <div class="plan-dessin">
        <svg viewBox="0 0 400 220" aria-hidden="true">
          <g data-effet="plan-aile-est" class="plan-murs">
            <rect x="6" y="6" width="388" height="208" pathLength="1"/>
            <path d="M 236 6 V 214" pathLength="1"/><path d="M 236 112 H 394" pathLength="1"/><path d="M 318 112 V 214" pathLength="1"/><path d="M 318 6 V 112" pathLength="1"/>
          </g>
        </svg>
        <p class="pz pz-salle"><strong>${c.t('chateau.aile.salle')}</strong><span>${c.t('chateau.aile.salleM')}</span></p>
        <p class="pz pz-cuisine">${c.t('chateau.aile.cuisine')}</p>
        <p class="pz pz-repos">${c.t('chateau.aile.repos')}</p>
        <p class="pz pz-entree">${c.t('chateau.aile.entree')}</p>
        <p class="pz pz-sanitaires">${c.t('chateau.aile.sanitaires')}</p>
      </div>
      <div class="aile-plans">
        <p>${c.t('chateau.aile.plans')}</p>
        <ul role="list">
          <li><a href="/assets/images/plan-rdc-800.webp" target="_blank" rel="noopener">${c.media({ nom: 'plan-rdc', alt: alt('plan-rdc'), classe: 'aile-vignette', sizes: '160px', ratio: '4 / 3' })}<span>${c.t('chateau.aile.planRdc')}<span class="visuellement-cache"> (${c.t('chateau.aile.ouvrir')}, ${c.t('commun.nouvelOnglet')})</span></span></a></li>
          <li><a href="/assets/images/plan-facade-800.webp" target="_blank" rel="noopener">${c.media({ nom: 'plan-facade', alt: alt('plan-facade'), classe: 'aile-vignette', sizes: '160px', ratio: '4 / 3' })}<span>${c.t('chateau.aile.planFacade')}<span class="visuellement-cache"> (${c.t('chateau.aile.ouvrir')}, ${c.t('commun.nouvelOnglet')})</span></span></a></li>
        </ul>
      </div>
    </figure>
  </div>
</section>

<section class="bande-fin conteneur" id="fin">
  ${c.media({ nom: 'parc-vue', alt: alt('parc-vue'), classe: 'bande-fin-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '16 / 10', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${c.t('chateau.fin.titre')}</h2>
    <p data-anime>${c.t('chateau.fin.texte')}</p>
    <p class="bande-fin-actions">${c.lien('sejourner', { classe: 'bouton', texte: c.t('chateau.fin.sejourner') })} ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('chateau.fin.ecrire') })}</p>
  </div>
</section>
`;
};
