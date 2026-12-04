/* Contact : coordonnées en grand et carte dessinée (le château émet une onde) → formulaire simulé (objet prérempli
   par ?sujet=) avec la photo des prés. Page courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-ouverture-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const alt = (n) => (img[n] && img[n].alt) || '';
  const k = (x) => `contact.${x}`;
  return html`
<section class="co-ouverture conteneur" id="debut">
  <div class="co-texte">
    <h1 data-anime="lignes">${c.t(k('ouverture.titre'))}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t(k('ouverture.texte'))}</p>
    <p class="co-actions" data-anime><a class="bouton" href="#ecrire" data-action-principale>${c.t(k('ouverture.action'))}</a><a class="co-tel" href="tel:${c.site.contact.telephoneLien}" data-info-cle aria-label="${c.s(k('ouverture.tel'))} ${c.site.contact.telephone}">${c.site.contact.telephone}</a></p>
    <dl class="co-coord" data-anime="cascade">
      <div><dt>${c.t(k('ouverture.email'))}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
      <div><dt>${c.t(k('ouverture.adresse'))}</dt><dd>${c.site.contact.adresse}</dd></div>
    </dl>
  </div>
  <figure class="co-carte" data-iris-centre>
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g class="co-relief">${[60, 110, 160, 210, 260, 310, 360].map((y, i) => html`<path d="M -10 ${y} C 90 ${y - 30 + (i % 2) * 14}, 190 ${y + 26}, 290 ${y - 12} S 380 ${y + 10}, 410 ${y - 6}"/>`)}</g>
      <g class="co-ondes" data-boucle-css><circle cx="200" cy="200" r="18" data-effet="onde-carte"/><circle cx="200" cy="200" r="18"/><circle cx="200" cy="200" r="18"/></g>
      <circle class="co-point" cx="200" cy="200" r="9"/>
    </svg>
    <figcaption><strong>${c.site.nom}</strong><span>${c.t(k('acces.village'))}</span></figcaption>
    <p class="co-acces">${c.t(k('acces.texte'))}</p>
  </figure>
</section>

<section class="co-form" id="ecrire">
  <div class="conteneur co-form-grille">
    ${c.media({ nom: 'contact-ouverture', alt: alt('contact-ouverture'), classe: 'co-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <form data-formulaire class="formulaire" action="#" novalidate>
      <h2 data-anime="lignes">${c.t(k('form.titre'))}</h2>
      <div class="champ"><label for="c-nom">${c.t(k('form.nom'))}</label><input id="c-nom" name="nom" autocomplete="name" required></div>
      <div class="champs-ligne">
        <div class="champ"><label for="c-email">${c.t(k('form.email'))}</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="c-tel">${c.t(k('form.tel'))}</label><input id="c-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="c-objet">${c.t(k('form.objet'))}</label>
        <select id="c-objet" name="sujet">
          <option value="retraite">${c.t(k('form.oRetraite'))}</option><option value="stage">${c.t(k('form.oStage'))}</option><option value="chambre">${c.t(k('form.oChambre'))}</option><option value="chateau">${c.t(k('form.oChateau'))}</option><option value="autre" selected>${c.t(k('form.oAutre'))}</option>
        </select></div>
      <div class="champ"><label for="c-message">${c.t(k('form.message'))}</label><textarea id="c-message" name="message" rows="5" required></textarea></div>
      <p class="formulaire-donnees">${c.t('commun.donnees')}</p>
      <p><button class="bouton" type="submit">${c.t(k('form.envoyer'))}</button></p>
      <p data-message-envoi aria-live="polite"></p>
    </form>
  </div>
</section>
`;
};
