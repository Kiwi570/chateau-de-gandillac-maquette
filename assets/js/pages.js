/* Petites animations des pages intérieures. Chacune cherche ses éléments dans sa section et porte data-effet. */
import { quand } from './socle/index.js?v=3';
const gsap = () => window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 901px)').matches;

/* Le château : le bandeau panoramique glisse et se resserre au défilement. */
function bandeau() {
  const b = $('.ct-bandeau');
  if (!b || !gsap() || !ST()) return;
  const media = $('.ct-bandeau-media img', b);
  gsap().fromTo(media, { scale: 1.12, xPercent: -2 }, { scale: 1, xPercent: 2, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
}

/* Le château : les étages perdus de la seconde tour apparaissent en pointillés, puis s'effacent. */
function tours() {
  const manque = $('.tour-manque');
  if (!manque || !gsap() || !ST()) return;
  gsap().fromTo(manque, { opacity: 0.9, y: 0 }, { opacity: 0.18, y: -10, ease: 'none', scrollTrigger: { trigger: '.tours-dessin', start: 'top 75%', end: 'bottom 45%', scrub: 0.6 } });
}

/* Le château : la photo collante change avec la pièce lue (ordinateur) ; positions gardées, jamais mesurées en défilant. */
function pieces() {
  const cadre = $('.pieces-cadre');
  if (!cadre || !gsap() || !ST()) return;
  const vues = $$('img', cadre);
  let active = 0;
  const num = $('[data-piece-num]', cadre), nom = $('[data-piece-nom]', cadre);
  const items = $$('.piece');
  const liste = $('.pieces-liste');
  const montrer = (i) => {
    if (!vues[i]) return;
    liste && liste.classList.add('a-une-active');
    items.forEach((li, k) => li.classList.toggle('est-lue', k === i));
    if (i === active && vues[i].classList.contains('est-active')) return;
    vues[active].classList.remove('est-active');
    vues[i].classList.add('est-active');
    active = i;
    if (num) num.textContent = String(i + 1).padStart(2, '0');
    if (nom && items[i]) nom.textContent = items[i].dataset.nom || '';
  };
  $$('.piece').forEach((li, i) => {
    ST().create({ trigger: li, start: 'top 60%', end: 'bottom 60%', onEnter: () => montrer(i), onEnterBack: () => montrer(i) });
  });
}

/* Le château : les murs du plan de l'aile Est se tracent. */
function planAile() {
  const murs = $$('.plan-murs > *');
  if (!murs.length || !gsap() || !ST()) return;
  gsap().fromTo(murs, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.15, scrollTrigger: { trigger: '.plan-dessin', start: 'top 80%', once: true } });
}

/* Retraites : le cercle qui respire (4 s d'inspiration, 6 s d'expiration), avec un bouton pour l'arrêter. */
function respiration() {
  const cercle = $('.souffle-cercle');
  if (!cercle || !gsap()) return;
  const tl = gsap().timeline({ repeat: -1, paused: true });
  tl.fromTo(cercle, { scale: 0.62 }, { scale: 1, duration: 4, ease: 'sine.inOut' })
    .call(() => cercle.classList.add('expire'))
    .to(cercle, { scale: 0.62, duration: 6, ease: 'sine.inOut' })
    .call(() => cercle.classList.remove('expire'));
  let arrete = false;
  new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !arrete) tl.play(); else tl.pause(); })).observe(cercle);
  const b = $('[data-souffle-pause]');
  if (b) b.addEventListener('click', () => {
    arrete = !arrete;
    if (arrete) tl.pause(); else tl.play();
    b.setAttribute('aria-pressed', String(arrete));
    b.textContent = arrete ? b.dataset.reprendre : b.dataset.arreter;
  });
}

/* Retraites : le trait d'Osaka à Gandillac se tire au défilement. */
function osaka() {
  const t = $('.voyage-trait');
  if (!t || !gsap() || !ST()) return;
  gsap().fromTo(t, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.voyage', start: 'top 85%', end: 'top 45%', scrub: 0.6 } });
}

/* Organiser un stage : la salle de 45 m² grandit jusqu'à la future salle de 89 m², puis revient (boucle lente). */
function salle() {
  const auj = $('.salle-auj');
  if (!auj || !gsap()) return;
  const tl = gsap().timeline({ repeat: -1, repeatDelay: 1.2, yoyo: true, paused: true, delay: 0.6 });
  tl.fromTo(auj, { scaleX: 1 }, { scaleX: 89 / 45, duration: 2.4, ease: 'power2.inOut' });
  new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? tl.play() : tl.pause()))).observe(auj);
}

/* Organiser un stage : une marque glisse sous la formule survolée ou choisie ; le choix préremplit la demande. */
function formules() {
  const grille = $('[data-formules]');
  if (!grille || !gsap() || !ST()) return;
  const marque = $('.formules-marque', grille);
  const cartes = $$('.formule', grille);
  const aller = (i) => { gsap().to(marque, { xPercent: i * 100, duration: 0.5, ease: 'power3.out' }); cartes.forEach((c, k) => c.classList.toggle('est-choisie', k === i)); };
  cartes.forEach((c, i) => { c.addEventListener('pointerenter', () => aller(i)); c.addEventListener('focusin', () => aller(i)); });
  gsap().fromTo(marque, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: grille, start: 'top 75%', once: true } });
  aller(0);
}

/* Organiser un stage : le plan du domaine s'allume sur ce que chaque formule loue. */
function formulesPlans() {
  if (!ST()) return;
  $$('[data-formule-plan]').forEach((f) => {
    ST().create({ trigger: f, start: 'top 80%', once: true, onEnter: () => f.classList.add('est-allume') });
  });
}

/* Formulaire en quatre étapes : une étape à la fois avec JavaScript, toutes visibles sans. */
function etapes() {
  const form = $('[data-etapes]');
  if (!form) return;
  const blocs = $$('[data-etape]', form);
  const prec = $('[data-etape-prec]', form), suiv = $('[data-etape-suiv]', form), envoyer = $('[data-etape-envoyer]', form);
  const barre = $('.etapes-progres span', form);
  const reperes = $$('[data-etape-repere]');
  let i = 0;
  const params = new URLSearchParams(location.search);
  const f = params.get('formule');
  if (f) { const r = form.querySelector(`input[name="formule"][value="${CSS.escape(f)}"]`); if (r) r.checked = true; }
  const montrer = (n, focus) => {
    i = Math.max(0, Math.min(blocs.length - 1, n));
    blocs.forEach((b, k) => { b.hidden = k !== i; });
    prec.hidden = i === 0; suiv.hidden = i === blocs.length - 1; envoyer.hidden = i !== blocs.length - 1;
    if (barre) barre.style.transform = `scaleX(${(i + 1) / blocs.length})`;
    reperes.forEach((r, k) => r.classList.toggle('est-faite', k <= i));
    if (focus) { const champ = blocs[i].querySelector('input, select, textarea'); if (champ) champ.focus({ preventScroll: true }); }
    document.dispatchEvent(new CustomEvent('socle:hauteur'));
  };
  prec.addEventListener('click', () => montrer(i - 1, true));
  suiv.addEventListener('click', () => montrer(i + 1, true));
  form.classList.add('par-etapes');
  montrer(0, false);
  /* La barre part de zéro et prend sa première marche quand le formulaire arrive à l'écran. */
  if (barre && ST() && document.documentElement.dataset.arrivee !== 'retour') {
    barre.style.transform = 'scaleX(0)';
    ST().create({ trigger: form, start: 'top 85%', once: true, onEnter: () => { barre.style.transform = `scaleX(${(i + 1) / blocs.length})`; } });
  }
}

/* Retraites : dans la carte de Johanna, l'ensō se trace au pinceau quand on la lit.
   Déclencheur : la grille, jamais la carte (elle glisse pendant la cascade, sa position mesurée serait fausse). */
function agendaEnso() {
  const e = $('.agenda-enso');
  if (!e) return;
  const trace = $('.enso-trace', e);
  if (!gsap() || !ST() || document.documentElement.dataset.arrivee === 'retour' || matchMedia('(prefers-reduced-motion: reduce)').matches) { trace.style.setProperty('--p', 1); return; }
  gsap().fromTo(trace, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: e.closest('.agenda-grille') || e, start: 'top 75%', end: 'bottom 45%', scrub: 0.8 } });
}

/* Séjourner : les barres des surfaces grandissent ; l'échéancier se trace. */
function barres() {
  const fig = $('.surfaces');
  if (!fig || !gsap() || !ST()) return;
  gsap().fromTo($$('.surface-barre span', fig), { scaleX: 0 }, { scaleX: (i, el) => parseFloat(el.style.getPropertyValue('--l')) || 1, duration: 1.1, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: fig, start: 'top 80%', once: true } });
}
function echeancier() {
  const e = $('[data-echeancier]');
  if (!e || !gsap() || !ST()) return;
  gsap().fromTo($('.echeancier-ligne span', e), { scaleX: 0 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: e, start: 'top 85%', end: 'top 45%', scrub: 0.6, onUpdate: (s) => e.style.setProperty('--avance', s.progress.toFixed(2)), onRefresh: (s) => e.style.setProperty('--avance', s.progress.toFixed(2)) },
  });
}

/* 404 : le chemin se trace puis se perd. */
function chemin() {
  const p = $('.introuvable-chemin path');
  if (!p || !gsap()) return;
  gsap().set(p, { strokeDashoffset: 1 });
  quand('pret', () => gsap().to(p, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.out', delay: 0.2 }));
}

export function effetsPages() {
  [bandeau, tours, pieces, planAile, respiration, osaka, salle, formules, formulesPlans, etapes, agendaEnso, barres, echeancier, chemin].forEach((f) => {
    try { f(); } catch (err) { console.error('[pages]', f.name, err); }
  });
}
