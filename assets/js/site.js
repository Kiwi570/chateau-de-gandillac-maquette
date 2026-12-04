/* Effets propres au château de Gandillac. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet. */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=3';
import { silence } from './silence.js?v=3';
import { effetsPages } from './pages.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ordinateur = () => window.matchMedia('(min-width: 761px)').matches;

/* ——— Rangée qui défile toute seule vers la droite pendant que la page descend (chambres, façons de venir sur téléphone,
   bande du parc). La zone ne défile plus au doigt ni au clavier : elle quitte la tabulation (convention du socle). ——— */
function defileAuto(cadre, piste, { start = 'top 72%', end } = {}) {
  if (!cadre || !piste || !gsap || !ST()) return;
  if (piste.scrollWidth <= cadre.clientWidth + 4) return; /* rien à faire défiler (grille sur ordinateur) */
  cadre.classList.add('est-auto');
  ['tabindex', 'role', 'aria-label'].forEach((a) => cadre.removeAttribute(a));
  gsap.fromTo(piste, { x: 0 }, {
    x: () => -Math.max(0, piste.scrollWidth - cadre.clientWidth), ease: 'none',
    scrollTrigger: { trigger: cadre, start, end: end || (ordinateur() ? 'bottom 10%' : 'bottom 30%'), scrub: 0.6, invalidateOnRefresh: true },
  });
}

/* ——— Aigrettes : graines de pissenlit qui flottent dans la lumière du couchant (boucle du premier écran) ——— */
function aigrettes() {
  const canvas = $('.hero-aigrettes');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = 1;
  let w = 0, h = 0;
  const n = window.matchMedia('(max-width: 760px)').matches ? 16 : 30;
  const graines = Array.from({ length: n }, (_, i) => ({
    x: ((i * 97) % 100) / 100, y: ((i * 61) % 100) / 100,
    r: 3.2 + (i % 4) * 1.6, v: 0.010 + (i % 5) * 0.004, ph: i * 1.7, a: 0.35 + (i % 3) * 0.22,
  }));
  new ResizeObserver(() => {
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = Math.max(1, Math.round(w * dpr)); canvas.height = Math.max(1, Math.round(h * dpr));
  }).observe(canvas);
  boucle(canvas, (dt, t) => {
    if (!w) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    graines.forEach((g) => {
      g.x += g.v * dt * 0.9; g.y -= g.v * dt * 0.55;
      if (g.x > 1.05) g.x = -0.05; if (g.y < -0.05) g.y = 1.05;
      const x = (g.x + Math.sin(t * 0.6 + g.ph) * 0.012) * w;
      const y = (g.y + Math.cos(t * 0.5 + g.ph) * 0.01) * h;
      ctx.globalAlpha = g.a;
      ctx.strokeStyle = '#FFF6E0'; ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const an = (k / 8) * Math.PI * 2 + t * 0.2 + g.ph;
        ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * g.r * 2.2, y + Math.sin(an) * g.r * 2.2);
      }
      ctx.stroke();
      ctx.fillStyle = '#FFF6E0';
      ctx.beginPath(); ctx.arc(x, y, g.r * 0.42, 0, Math.PI * 2); ctx.fill();
    });
    canvas.style.setProperty('--t', (t % 10).toFixed(2));
  }, { lourde: true });
}

/* ——— Frise des siècles : le trait se tire au défilement, les points s'allument ——— */
function frise() {
  const f = $('[data-frise]');
  if (!f || !gsap || !ST()) return;
  gsap.fromTo($('.frise-trait', f), { scaleX: 0 }, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: f, start: 'top 85%', end: 'top 45%', scrub: 0.6, onUpdate: (s) => f.classList.toggle('est-trace', s.progress > 0.98), onRefresh: (s) => f.classList.toggle('est-trace', s.progress > 0.98) },
  });
}

/* ——— Chambres : la rangée défile toute seule vers la droite pendant que la page descend,
   et le carré de chaque chambre se dessine à l'échelle de sa surface ——— */
function surfaces() {
  const rangee = $('.chambres-rangee');
  if (!rangee || !gsap || !ST()) return;
  const rects = $$('.chambre-surface rect', rangee);
  gsap.fromTo(rects, { strokeDashoffset: 1, fillOpacity: 0 }, {
    strokeDashoffset: 0, fillOpacity: 1, duration: 1.1, ease: 'power2.inOut', stagger: 0.15,
    scrollTrigger: { trigger: rangee, start: 'top 80%', once: true },
  });
  defileAuto($('.chambres-defile'), rangee);
}

/* ——— Parc : l'arc de 270° se trace, la bande de photos glisse ——— */
function parc() {
  const arc = $('.arc-vue');
  if (!arc || !gsap || !ST()) return;
  gsap.fromTo(arc, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.parc-instrument', start: 'top 85%', end: 'center 50%', scrub: 0.6 } });
  defileAuto($('[data-parc-bande]'), $('.parc-piste'), { start: 'top bottom', end: ordinateur() ? 'bottom top' : 'bottom 25%' });
}

/* ——— Hôtes : les deux portraits se croisent au défilement ——— */
function hotes() {
  if (!gsap || !ST()) return;
  $$('[data-hote]').forEach((el) => {
    const sens = el.dataset.hote === '0' ? -1 : 1;
    gsap.fromTo(el, { yPercent: 8 * sens }, { yPercent: -8 * sens, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

/* ——— Accès : les trajets se tracent depuis le château ——— */
function trajets() {
  if (!gsap || !ST()) return;
  $$('.trajets').forEach((svg) => gsap.fromTo($$('.trajet', svg), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.25, scrollTrigger: { trigger: svg, start: 'top 80%', once: true } }));
}

/* ——— Compte à rebours : jours avant le début d'un événement, à l'heure de Paris ——— */
function comptes() {
  const auj = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' }));
  const jour = Date.UTC(auj.getFullYear(), auj.getMonth(), auj.getDate());
  $$('[data-debut]').forEach((ev) => {
    const sortie = $('[data-compte-a-rebours]', ev);
    if (!sortie) return;
    const [a, m, j] = ev.dataset.debut.split('-').map(Number);
    const [af, mf, jf] = (ev.dataset.fin || ev.dataset.debut).split('-').map(Number);
    const debut = Date.UTC(a, m - 1, j), fin = Date.UTC(af, mf - 1, jf);
    const n = Math.round((debut - jour) / 864e5);
    const L = sortie.dataset;
    sortie.textContent = jour > fin ? L.termine : n > 1 ? L.jours.replace('{n}', n) : n === 1 ? L.demain : L.encours;
    sortie.hidden = false;
    if (jour > fin) ev.classList.add('est-passe');
  });
}

demarrer({
  preparer() {
    aigrettes();
    silence();
    frise();
    surfaces();
    parc();
    hotes();
    defileAuto($('.venir-defile'), $('.venir-cartes'));
    trajets();
    comptes();
    effetsPages();
  },
  /* Intro : l'ensō se trace au pinceau, le nom monte, l'ensō glisse jusqu'à l'objet d'ouverture de la page
     et le panneau s'ouvre en cercle depuis lui ; sur l'accueil, le titre monte ensuite ligne par ligne. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const enso = $('.ouverture-enso img');
    if (enso) tl.fromTo(enso, { '--p': 0 }, { '--p': 1, duration: 0.8, ease: 'power2.inOut' }, 0.05);
    tl.fromTo('.ouverture-nom', { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5 }, 0.3)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.5)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.95);
    versObjet(tl, { a: 1.0 });
    if ($('.hero-ligne')) {
      tl.fromTo('.hero-titre', { opacity: 1 }, { opacity: 1, duration: 0.01 }, 1.45)
        .fromTo('.hero-ligne', { yPercent: 140 }, { yPercent: 0, duration: 0.85, stagger: 0.12 }, 1.5)
        .fromTo('.hero-lieu, .hero-texte, .hero-actions', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.65)
        .call(() => $('.hero-titre').classList.add('lignes-libres'));
    }
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    if ($('.hero-ligne')) {
      gsap.set('.hero-ligne', { yPercent: 0 });
      gsap.set('.hero-titre, .hero-lieu, .hero-texte, .hero-actions', { opacity: 1, y: 0 });
      $('.hero-titre').classList.add('lignes-libres');
    }
  },
  arrivee() {
    if (!gsap || !$('.hero-ligne')) return;
    gsap.fromTo('.hero-titre', { opacity: 1 }, { opacity: 1, duration: 0.01 });
    gsap.fromTo('.hero-ligne', { yPercent: 140 }, { yPercent: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', delay: 0.15, onComplete: () => $('.hero-titre').classList.add('lignes-libres') });
    gsap.fromTo('.hero-lieu, .hero-texte, .hero-actions', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3 });
  },
});

