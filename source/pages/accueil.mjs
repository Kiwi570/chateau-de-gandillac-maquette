/* Accueil du château de Gandillac (direction « Le silence se fait »).
   Plan : ouverture au couchant → quatre façons de venir → moment « Le silence se fait » → la maison → les chambres
   → le parc → vos hôtes → venir à Gandillac → appel final de nuit. Chaque section est un enfant direct de main. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

export default (c) => {
  const v = (k) => `accueil.venir.${k}`;
  const cartes = [
    { k: 'retraite', img: 'offre-retraite', alt: c.s('accueil.venir.retraite.titre'), page: 'retraites', ancre: '' },
    { k: 'stage', img: 'offre-stage', alt: c.s('accueil.venir.stage.titre'), page: 'organiser-un-stage', ancre: '' },
    { k: 'chambres', img: 'offre-chambres', alt: c.s('accueil.venir.chambres.titre'), page: 'sejourner', ancre: 'chambres' },
    { k: 'chateau', img: 'offre-chateau', alt: c.s('accueil.venir.chateau.titre'), page: 'sejourner', ancre: 'privatiser' },
  ];
  const img = c.donnees.images;
  const alt = (nom) => (img[nom] && img[nom].alt) || '';
  const frise = [1, 2, 3, 4];
  const maison = [
    { nom: 'maison-salon2', t: 'salon2', classe: 'mo-a' },
    { nom: 'maison-escalier', t: 'escalier', classe: 'mo-b' },
    { nom: 'maison-tour', t: 'tour', classe: 'mo-c' },
    { nom: 'maison-cuisine', t: 'cuisine', classe: 'mo-d' },
    { nom: 'maison-salon1', t: 'salon1', classe: 'mo-e' },
    { nom: 'maison-feu', t: 'feu', classe: 'mo-f' },
  ];
  const parc = ['parc-fleurs', 'parc-piscine', 'parc-allee', 'parc-automne', 'parc-foin', 'parc-couchant'];
  const maxM2 = Math.max(...c.donnees.chambres.map((ch) => ch.m2));
  const evt = c.donnees.agenda[0];

  return html`
<section class="hero ecran" id="debut">
  ${c.media({ nom: 'accueil-ouverture', alt: alt('accueil-ouverture'), cadrage: '50% 62%', cadrageMobile: '50% 50%', priorite: true, classe: 'hero-media', sizes: '100vw', attrs: 'data-boucle-css' })}
  <canvas class="hero-aigrettes" data-effet="aigrettes" aria-hidden="true"></canvas>
  <div class="hero-contenu conteneur">
    <p class="hero-lieu" data-anime="gsap">${c.t('accueil.hero.lieu')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('accueil.hero.titre2')}</em></span></span></h1>
    <p class="hero-texte masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      <a class="bouton" href="#venir" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
      <p class="hero-info" data-info-cle><span>${c.t('accueil.hero.info')}</span><span>${c.t('accueil.hero.info2')}</span></p>
    </div>
  </div>
  <div class="hero-sceau" data-iris-centre="disque" aria-hidden="true">
    <img src="/assets/images/enso-clair-240.webp" alt="" width="240" height="241">
  </div>
</section>

<section class="venir" id="venir">
  <div class="conteneur venir-tete">
    <h2 data-anime="lignes">${c.t('accueil.venir.titre')}</h2>
    <p data-anime>${c.t('accueil.venir.texte')}</p>
  </div>
  <div class="venir-defile" role="region" tabindex="0" aria-label="${c.s('accueil.venir.titre')}">
  <ul class="conteneur venir-cartes" data-anime="cascade" data-galerie role="list">
    ${cartes.map((k) => html`<li class="venir-carte">
      ${c.media({ nom: k.img, alt: alt(k.img), classe: 'venir-media', sizes: '(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw', ratio: '4 / 3' })}
      <div class="venir-corps">
        <p class="venir-chiffre"><span class="venir-nombre" data-compteur="${c.s(v(k.k + '.chiffre'))}" data-effet="chiffres-facons">${c.t(v(k.k + '.chiffre'))}</span> <span class="venir-unite">${c.t(v(k.k + '.unite'))}</span></p>
        <p class="venir-legende">${c.t(v(k.k + '.legende'))}</p>
        <h3>${c.t(v(k.k + '.titre'))}</h3>
        <p>${c.t(v(k.k + '.texte'))}</p>
        ${c.lien(k.page, { ancre: k.ancre, classe: 'lien-fleche', texte: c.t(v(k.k + '.lien')) })}
      </div>
    </li>`)}
  </ul>
  </div>
</section>

<section class="silence" id="silence" data-moment data-scene>
  <div class="silence-cadre" data-collant>
    <figure class="silence-scene" aria-hidden="true">
      ${c.media({ nom: 'silence', alt: '', cadrage: '50% 40%', cadrageMobile: '50% 50%', classe: 'silence-media', sizes: '100vw' })}
      <picture class="silence-flou"><source media="(max-width: 760px)" srcset="/assets/images/silence-flou-mobile-640.webp"><img src="/assets/images/silence-flou-1280.webp" alt="" width="1280" height="720" loading="lazy" decoding="async"></picture>
      <canvas class="silence-canvas" data-effet="silence"></canvas>
    </figure>
    <div class="silence-contenu">
      <div class="silence-tete">
        <p class="surtitre">${c.t('accueil.silence.surtitre')}</p>
        <h2 class="silence-titre">${c.t('accueil.silence.titre')}</h2>
        <p class="silence-etat" aria-live="polite"><span class="etat-agite">${c.t('accueil.silence.agite')}</span><span class="etat-calme">${c.t('accueil.silence.calme')}</span></p>
      </div>
      <div class="silence-enso" aria-hidden="true">
        <img class="enso-fond" src="/assets/images/enso-clair-240.webp" alt="" width="240" height="241">
        <img class="enso-trace" src="/assets/images/enso-clair-240.webp" alt="" width="240" height="241">
        <p class="enso-compte"><span class="enso-secondes">0</span><small>s ${c.t('accueil.silence.compteur')}</small></p>
      </div>
      <div class="silence-carte">
        <h3>${c.t('accueil.silence.carteTitre')}</h3>
        <p>${c.t('accueil.silence.carteTexte')}</p>
        <dl class="silence-faits">
          ${[1, 2, 3, 4].map((i) => html`<div><dt>${c.t(`accueil.silence.f${i}`)}</dt><dd>${c.t(`accueil.silence.f${i}l`)}</dd></div>`)}
        </dl>
        <p class="silence-actions">${c.lien('retraites', { classe: 'bouton', texte: c.t('accueil.silence.lien') })} ${c.lien('contact', { params: 'sujet=retraite', classe: 'bouton bouton--contour', texte: c.t('accueil.silence.ecrire') })}</p>
      </div>
    </div>
  </div>
</section>

<section class="maison" id="maison">
  <div class="conteneur maison-tete">
    <h2 data-anime="lignes">${c.t('accueil.maison.titre')}</h2>
    <p data-anime>${c.t('accueil.maison.texte')}</p>
  </div>
  <ol class="conteneur frise" data-frise>
    <li class="frise-ligne" aria-hidden="true"><span class="frise-trait" data-effet="frise-siecles"></span></li>
    ${frise.map((i) => html`<li class="frise-point" style="--i:${i}"><span class="frise-date">${c.t(`accueil.maison.frise${i}`)}</span><span class="frise-texte">${c.t(`accueil.maison.frise${i}t`)}</span></li>`)}
  </ol>
  <div class="conteneur mosaique">
    ${maison.map((m) => c.media({ nom: m.nom, alt: alt(m.nom), classe: `mo ${m.classe}`, sizes: '(max-width: 760px) 100vw, 40vw', legende: c.t(`accueil.maison.${m.t}`), attrs: 'data-fx="parallaxe" data-fx-force="8"' }))}
  </div>
  <p class="conteneur maison-lien">${c.lien('le-chateau', { classe: 'bouton bouton--contour', texte: c.t('accueil.maison.lien') })}</p>
</section>

<section class="chambres" id="chambres">
  <div class="conteneur chambres-tete">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.chambres.titre')}</h2>
      <p data-anime>${c.t('accueil.chambres.texte')}</p>
    </div>
    <p class="chambres-prix" data-anime>${c.t('accueil.chambres.prix')}</p>
  </div>
  <div class="chambres-defile" role="region" tabindex="0" aria-label="${c.s('accueil.chambres.titre')}">
  <ul class="chambres-rangee" role="list" data-galerie data-effet="chambres-defilent">
    ${c.donnees.chambres.map((ch, i) => {
      const cote = Math.round(64 * Math.sqrt(ch.m2 / maxM2));
      return html`<li class="chambre" style="--i:${i}">
      ${c.media({ nom: ch.photo, alt: ch.alt, classe: 'chambre-media', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}
      <div class="chambre-corps">
        <svg class="chambre-surface" viewBox="0 0 70 70" width="70" height="70" aria-hidden="true"><rect x="${(70 - cote) / 2}" y="${(70 - cote) / 2}" width="${cote}" height="${cote}" pathLength="1" data-effet="surfaces"/></svg>
        <div>
          <h3>${c.t('accueil.chambres.chambre')} ${ch.numero}</h3>
          <p class="chambre-chiffres"><span>${ch.m2} m²</span><span>${ch.personnes} ${c.t('accueil.chambres.personnes')}</span></p>
          <p class="chambre-lits">${ch.lits}</p>
        </div>
      </div>
    </li>`;
    })}
  </ul>
  </div>
  <div class="conteneur chambres-pied">
    <p class="chambres-echelle">${c.t('accueil.chambres.echelle')}</p>
    ${c.lien('sejourner', { ancre: 'chambres', classe: 'bouton', texte: c.t('accueil.chambres.lien') })}
  </div>
</section>

<section class="parc" id="parc">
  <div class="conteneur parc-grille">
    <div class="parc-texte">
      <h2 data-anime="lignes">${c.t('accueil.parc.titre')}</h2>
      <p data-anime>${c.t('accueil.parc.texte')}</p>
      <p class="parc-piscine" data-anime>${c.t('accueil.parc.piscine')}</p>
    </div>
    <div class="parc-instrument">
      <svg class="parc-arc" viewBox="0 0 200 200" aria-hidden="true">
        <circle class="arc-fond" cx="100" cy="100" r="86" pathLength="360"/>
        <path class="arc-vue" d="M 39.2 160.8 A 86 86 0 1 1 160.8 160.8" pathLength="1" data-effet="arc-270"/>
      </svg>
      <dl class="parc-chiffres">
        <div class="pc-1"><dt><span data-compteur="14">14</span></dt><dd>${c.t('accueil.parc.c1l')}</dd></div>
        <div class="pc-2"><dt><span data-compteur="8">8</span></dt><dd>${c.t('accueil.parc.c2l')}</dd></div>
        <div class="pc-3"><dt><span data-compteur="270">270</span>°</dt><dd>${c.t('accueil.parc.c3l')}</dd></div>
      </dl>
    </div>
  </div>
  <div class="parc-bande" data-parc-bande role="region" tabindex="0" aria-label="${c.s('accueil.parc.titre')}">
    <div class="parc-piste" data-galerie data-effet="parc-bande">
      ${parc.map((n) => c.media({ nom: n, alt: alt(n), classe: 'parc-media', sizes: '(max-width: 760px) 70vw, 30vw' }))}
    </div>
  </div>
</section>

<section class="hotes" id="hotes">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.hotes.titre')}</h2>
    <div class="hotes-grille">
      ${['johanna', 'vincent'].map((h, i) => html`<article class="hote hote--${h}">
        ${c.media({ nom: h, alt: alt(h), classe: 'hote-media', sizes: '(max-width: 760px) 60vw, 22vw', ratio: '3 / 4', attrs: `data-effet="hotes" data-hote="${i}"` })}
        <div>
          <h3>${c.t(`accueil.hotes.${h}`)}</h3>
          <p class="hote-role">${c.t(`accueil.hotes.${h}Role`)}</p>
          <p>${c.t(`accueil.hotes.${h}Texte`)}</p>
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="acces" id="acces">
  <div class="conteneur acces-grille">
    <div class="acces-agenda" data-anime>
      <h2>${c.t('accueil.venir2.titre')}</h2>
      <p class="surtitre">${c.t('accueil.venir2.agendaTitre')}</p>
      <article class="evenement" data-debut="${evt.debut}" data-fin="${evt.fin}">
        <p class="evenement-dates">${evt.dates}</p>
        <h3>${evt.titre}</h3>
        <p>${c.t('accueil.venir2.evenementType')}</p>
        <p class="evenement-compte" data-compte-a-rebours data-jours="${c.s('commun.compte.jours')}" data-demain="${c.s('commun.compte.demain')}" data-encours="${c.s('commun.compte.encours')}" data-termine="${c.s('commun.compte.termine')}" hidden></p>
        <p><a class="lien-fleche" href="${evt.lien}" target="_blank" rel="noopener">${c.t('accueil.venir2.details')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
      </article>
    </div>
    <div class="acces-carte">
      <h3 class="surtitre">${c.t('accueil.venir2.accesTitre')}</h3>
      <div class="trajets-carte">
        <svg class="trajets" data-boucle-css viewBox="0 0 400 260" aria-hidden="true">
          <g class="relief"><path d="M -10 210 C 60 180, 120 200, 180 176 S 300 150, 410 168"/><path d="M -10 236 C 70 214, 140 232, 210 208 S 320 190, 410 200"/><path d="M -10 120 C 50 100, 110 118, 170 96 S 290 70, 410 88"/><path d="M -10 70 C 60 52, 130 70, 200 48 S 320 26, 410 40"/></g>
          <path class="trajet" d="M 200 130 C 150 90, 110 80, 62 54" pathLength="1" data-effet="trajets"/>
          <path class="trajet" d="M 200 130 C 260 170, 300 200, 346 214" pathLength="1" data-effet="trajets"/>
          <circle class="trajet-onde" cx="200" cy="130" r="10"/>
          <circle class="trajet-chateau" cx="200" cy="130" r="7"/>
          <circle class="trajet-bout" cx="62" cy="54" r="5"/>
          <circle class="trajet-bout" cx="346" cy="214" r="5"/>
        </svg>
        <p class="tl tl-chateau"><strong>${c.t('accueil.venir2.carteChateau')}</strong></p>
        <p class="tl tl-gare"><strong>${c.t('accueil.venir2.gareT')}</strong><span>${c.t('accueil.venir2.gare')}</span></p>
        <p class="tl tl-aero"><strong>${c.t('accueil.venir2.aeroportT')}</strong><span>${c.t('accueil.venir2.aeroport')}</span></p>
      </div>
      <p>${c.t('accueil.venir2.transferts')} ${c.site.contact.adresse}.</p>
      ${c.lien('contact', { classe: 'lien-fleche', texte: c.t('accueil.venir2.itineraire') })}
    </div>
  </div>
</section>

<section class="fin" id="fin">
  ${c.media({ nom: 'nuit', alt: alt('nuit'), cadrage: '50% 55%', classe: 'fin-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="fin-etoiles" aria-hidden="true" data-effet="etoiles" data-boucle-css>${Array.from({ length: 22 }, (_, i) => html`<i style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 26}%;--d:${(i % 7) * 0.6}s"></i>`)}</div>
  <div class="conteneur fin-contenu">
    <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('sejourner', { ancre: 'reserver', classe: 'bouton bouton--clair', texte: c.t('accueil.fin.reserver') })}
      ${c.lien('organiser-un-stage', { ancre: 'demande', classe: 'bouton bouton--contour', texte: c.t('accueil.fin.groupe') })}
      ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('accueil.fin.ecrire') })}
    </p>
  </div>
</section>
`;
};
