/* Moment de l'accueil : « Le silence se fait ».
   La grande photo s'agite avec le mouvement du visiteur (vitesse du défilement, au doigt comme à la molette,
   et passage de la souris) ; dès qu'il s'arrête, elle se pose, nette, et l'ensō du logo se referme en trois secondes
   de calme : « Le silence s'est fait. » Le compteur dit combien de secondes de calme le visiteur vient de s'offrir.
   WebGL : bruit de déplacement et traînée verticale (8 lectures de texture), densité de pixels réduite (l'image
   agitée est floue de toute façon), rendu seulement à l'écran et seulement quand l'image bouge ; au repos, c'est la
   photo d'origine, nette, qui est affichée. Sans WebGL : la même photo floutée en fondu selon l'agitation. */
import { boucle } from './socle/index.js?v=1';

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision mediump float;
varying vec2 v;
uniform sampler2D tex;
uniform vec2 res, img, pos;
uniform float ag, temps;
vec2 couvrir(vec2 uv){
  float rc = res.x / res.y, ri = img.x / img.y;
  vec2 s = rc > ri ? vec2(1., ri / rc) : vec2(rc / ri, 1.);
  return clamp(uv * s + (1. - s) * pos, 0.001, 0.999);
}
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), f.x), f.y); }
void main(){
  vec2 uv = vec2(v.x, 1. - v.y);
  float a = ag;
  vec2 q = uv * vec2(res.x / res.y, 1.) * 2.6;
  vec2 d = vec2(bruit(q + temps * .8) - .5, bruit(q + 7.3 - temps * .6) - .5);
  uv += d * .075 * a;
  uv.x += sin(uv.y * 26. + temps * 3.2) * .005 * a;
  vec3 c = vec3(0.);
  for (int i = 0; i < 5; i++) {
    float k = (float(i) - 2.) / 2.;
    c += texture2D(tex, couvrir(uv + vec2(k * .006 * a, k * .045 * a))).rgb;
  }
  c /= 5.;
  float r = texture2D(tex, couvrir(uv + vec2(.009 * a, 0.))).r;
  c.r = mix(c.r, r, .55);
  gl_FragColor = vec4(c * (1. - .1 * a), 1.);
}`;

function programme(gl) {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return p;
}

function webgl(canvas, img) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  let prog;
  try { prog = programme(gl); } catch (err) { console.error('[silence]', err); return null; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const lieu = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(lieu);
  gl.vertexAttribPointer(lieu, 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(prog, n);
  const U = { res: u('res'), img: u('img'), pos: u('pos'), ag: u('ag'), temps: u('temps') };
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
  const s = { pret: false, iw: 1, ih: 1, pos: [0.5, 0.5], w: 1, h: 1 };
  let source = '';
  const charger = async () => {
    if (!img.complete || !img.naturalWidth || img.currentSrc === source) return;
    source = img.currentSrc;
    let bitmap = img;
    try {
      const largeur = Math.min(img.naturalWidth, 1280);
      if (window.createImageBitmap && largeur < img.naturalWidth) bitmap = await createImageBitmap(img, { resizeWidth: largeur, resizeHeight: Math.round(largeur * img.naturalHeight / img.naturalWidth), resizeQuality: 'medium' });
    } catch { bitmap = img; }
    try {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      s.iw = img.naturalWidth; s.ih = img.naturalHeight; s.pret = true;
    } catch (err) { console.error('[silence] texture', err); }
    if (bitmap !== img && bitmap.close) bitmap.close();
  };
  return {
    s, charger,
    taille(w, h, dpr) {
      s.w = w; s.h = h;
      canvas.width = Math.max(1, Math.round(w * dpr)); canvas.height = Math.max(1, Math.round(h * dpr));
      const parts = getComputedStyle(img).objectPosition.split(/\s+/);
      const f = (x) => (x && x.endsWith('%') ? parseFloat(x) / 100 : 0.5);
      s.pos = [f(parts[0]), f(parts[1])];
    },
    dessiner(ag, t) {
      if (!s.pret) return false;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.res, canvas.width, canvas.height);
      gl.uniform2f(U.img, s.iw, s.ih);
      gl.uniform2f(U.pos, s.pos[0], s.pos[1]);
      gl.uniform1f(U.ag, ag);
      gl.uniform1f(U.temps, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    },
  };
}

export function silence() {
  const sec = document.querySelector('.silence[data-moment]');
  if (!sec) return;
  const img = sec.querySelector('.silence-media img');
  const canvas = sec.querySelector('.silence-canvas');
  const flou = sec.querySelector('.silence-flou');
  const trace = sec.querySelector('.enso-trace');
  const secondes = sec.querySelector('.enso-secondes');
  if (!img || !canvas || !trace) return;

  const tactile = window.matchMedia('(pointer: coarse)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 1) * (tactile ? 0.5 : 0.55);
  const sansWebgl = document.documentElement.classList.contains('sans-webgl') || new URLSearchParams(location.search).has('sans-webgl');
  const rendu = sansWebgl ? null : webgl(canvas, img);
  if (rendu) {
    img.addEventListener('load', () => rendu.charger());
    rendu.charger();
    new ResizeObserver(() => rendu.taille(canvas.offsetWidth, canvas.offsetHeight, dpr)).observe(canvas);
    canvas.addEventListener('webglcontextlost', () => { canvas.remove(); });
  } else {
    canvas.hidden = true;
    flou.dataset.effet = 'silence';
  }

  /* Visible aux deux tiers : le calme ne se compte que quand la scène occupe vraiment l'écran. */
  const etatS = { ag: 0, calme: 0, y: window.scrollY, souris: 0, t: 0, vu: false, entier: 0, affiche: -1, plein: false, canvasOn: false };
  new IntersectionObserver((es) => es.forEach((e) => { etatS.vu = e.isIntersecting && e.intersectionRect.height > window.innerHeight * 0.55; }), { threshold: [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1] }).observe(sec.querySelector('.silence-cadre'));
  sec.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const d = Math.hypot(e.movementX || 0, e.movementY || 0);
    etatS.souris = Math.min(0.9, etatS.souris + d / 260);
  }, { passive: true });

  boucle(sec, (_dt, t) => {
    const dt = etatS.t ? Math.min(0.1, t - etatS.t) : 0;
    etatS.t = t;
    if (!dt) { etatS.y = window.scrollY; return; }
    const y = window.scrollY;
    const v = Math.abs(y - etatS.y) / dt;
    etatS.y = y;
    etatS.souris *= Math.exp(-dt * 5);
    const cible = Math.min(1, v / 850 + etatS.souris);
    /* Attaque rapide, retour lent : l'image met une bonne seconde à se poser. */
    etatS.ag += (cible - etatS.ag) * Math.min(1, dt * (cible > etatS.ag ? 9 : 1.5));
    if (etatS.ag < 0.003) etatS.ag = 0;

    if (etatS.vu && etatS.ag < 0.05) etatS.calme += dt;
    else etatS.calme = Math.max(0, etatS.calme - dt * 6);
    const p = Math.min(1, etatS.calme / 3);
    trace.style.setProperty('--p', p.toFixed(3));
    const n = Math.floor(etatS.calme);
    if (n !== etatS.affiche) { etatS.affiche = n; secondes.textContent = String(Math.min(n, 99)); }
    const plein = p >= 1;
    if (plein !== etatS.plein) { etatS.plein = plein; sec.classList.toggle('est-calme', plein); }

    if (rendu) {
      const on = etatS.ag > 0.004;
      if (on) rendu.dessiner(etatS.ag, t);
      const op = on ? Math.min(1, etatS.ag * 4) : 0;
      if (on || etatS.canvasOn) { canvas.style.opacity = op.toFixed(3); etatS.canvasOn = on; }
    } else if (flou) {
      flou.style.opacity = Math.min(1, etatS.ag * 1.6).toFixed(3);
    }
  });
}
