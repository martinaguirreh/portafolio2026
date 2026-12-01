const projects = [
  ['nookOn', 'Estrategia creativa', "Proyecto publicitario desarrollado en equipo para un cliente real, Nook Heladería, con el desafío de aumentar sus ventas online y generar nuevas ocasiones de consumo.\n\nA partir de una investigación sobre los hábitos de consumo durante la jornada laboral, desarrollamos una estrategia que propone posicionar el helado como una alternativa al tradicional café de media tarde en oficinas y coworkings.\n\nLa propuesta integra una nueva línea de productos, una campaña digital inspirada en el humor de The Office, contenido audiovisual, piezas gráficas y acciones de marketing de guerrilla, orientadas a impulsar la compra directa en la página web de la marca."],
  ['Banco de Días — DKMS', 'Campaña creativa', "Proyecto publicitario desarrollado en equipo para un cliente real, DKMS, con el desafío de transformar la intención de donar células madre sanguíneas en un compromiso activo y sostenido en el tiempo.\n\nA partir del insight de que las personas quieren ayudar, pero muchas veces su rutina se interpone, desarrollamos Banco de Días: el primer banco donde no se deposita dinero, sino disponibilidad para salvar vidas.\n\nLa propuesta reinterpreta los códigos del mundo bancario mediante una estrategia que integra experiencias físicas y digitales, activaciones y herramientas de acompañamiento, buscando mantener vivo el compromiso del donante hasta que alguien lo necesite."],
  ['Malboa', 'Contenido de marca', "Malboa es una marca de ropa chilena con la que he colaborado tanto frente como detrás de la cámara, participando como modelo y en la realización de fotografías para su contenido visual.\n\nEsta experiencia me ha permitido explorar el mundo de la moda desde una perspectiva creativa, trabajando la composición fotográfica, la estética y la expresión visual de la marca.\n\nMi participación combina el interés por la moda, la fotografía y la publicidad, llevándolos a una experiencia profesional con una marca real."],
  ['Lujo Cotidiano', 'Fotografía gastronómica', "Lujo Cotidiano es un proyecto creativo que busca transformar la comida casera en una experiencia de alta cocina. A través de la fotografía gastronómica, la dirección de arte y el humor, reinterpreta platos y situaciones del día a día bajo una estética sofisticada, inspirada en los restaurantes de prestigio y las estrellas Michelin.\n\nEl proyecto se desarrolla en Instagram, construyendo una identidad visual que juega con el contraste entre lo cotidiano y lo exclusivo, demostrando que el lujo también puede encontrarse en las cosas más simples."],
  ['Starbucks', 'Investigación estratégica', "Proyecto publicitario desarrollado en equipo que aborda la soledad silenciosa de la generación millennial en Chile, identificando una oportunidad estratégica para Starbucks en un contexto donde la hiperconexión digital contrasta con la falta de vínculos humanos significativos.\n\nBajo el concepto creativo «Conexiones que importan», desarrollamos una campaña que busca recuperar el propósito de Starbucks como tercer lugar, transformando sus cafeterías en espacios de encuentro, conversación y comunidad.\n\nLa propuesta integra activaciones en tiendas, intervenciones de packaging, experiencias sociales, marketing de influencers y nuevas funcionalidades digitales, convirtiendo un simple café en una oportunidad para conectar con otros."]
];
const app = document.querySelector('#app');
const wrap = n => (n + 5) % 5;
// miniatura vertical 4:5 (home / lista). Starbucks usa un recorte hasta tener su versión vertical.
const image = i => (i === 3 ? 'lujo-logo.jpg' : (i === 4 ? 'starbucks-home.jpg' : (i < 4 ? `project-${i + 1}.jpg` : 'home-5.jpg')));
const gallery = i => {
  if (i === 0) return ['nook-campana-1.jpg'];
  if (i === 1) return [];
  if (i === 2) return ['malboa-clean-1.jpg', 'malboa-clean-2.webp', 'malboa-new-6.jpg', 'malboa-new-7.jpg', 'malboa-new-8.jpg', 'malboa-new-9.jpg'];
  if (i === 3) return ['lujo-plato-1.jpg', 'lujo-plato-2.jpg', 'lujo-plato-3.jpg'];
  if (i === 4) return ['starbucks-1.jpg','starbucks-2.jpg','starbucks-3.jpg','starbucks-4.jpg'];
  return [i < 4 ? image(i) : 'project-5.jpg', ...[2, 3, 4].map(k => `project-${i + 1}-${k}.jpg`)];
};
const num = i => String(i + 1).padStart(2, '0');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeOut = t => 1 - Math.pow(1 - t, 3);

let active = 0;
let stopHome = null;

/* ------------------------------------------------------------------
   HOME — imágenes verticales flotando sobre fondo blanco, con
   cuadrados azul / negro / gris detrás. El cursor es un círculo azul
   que crece y muestra el nombre del proyecto al pasar encima.
------------------------------------------------------------------ */
function home() {
  document.body.classList.add('is-home');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // posiciones (fracción del escenario) y escala de cada proyecto
  const POS_D = [[.17, .36, 1], [.37, .68, .86], [.56, .31, 1.1], [.75, .66, .92], [.85, .3, .8]];
  const POS_M = [[.28, .13, 1], [.72, .3, .95], [.28, .5, 1], [.72, .67, .95], [.3, .85, .85]];
  const COLORS = ['#243cff', '#101114', '#c9cbd1', '#243cff', '#101114', '#d9dbe0'];

  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const tiles = projects.map((p, i) => ({ i, sp: .5 + rnd() * .35, ph: rnd() * 6.28, ax: 8 + rnd() * 10, ay: 10 + rnd() * 12, ho: 0, dim: 1, x: 0, y: 0 }));
  // cuadrados sueltos (con profundidad) + cuadrados pegados a las esquinas de cada imagen
  const squares = [];
  for (let k = 0; k < 26; k++) squares.push({ fx: rnd(), fy: rnd(), s: 9 + rnd() * 26, c: COLORS[k % COLORS.length], d: .15 + rnd() * .6, sp: .3 + rnd() * .5, ph: rnd() * 6.28, a: 6 + rnd() * 12, anchor: -1 });
  tiles.forEach((t, i) => {
    for (let k = 0; k < 2; k++) {
      const corner = (i + k * 2) % 4;
      squares.push({ anchor: i, ox: corner % 2 ? .5 : -.5, oy: corner < 2 ? -.5 : .5, s: 16 + rnd() * 14, c: COLORS[(i + k * 3) % COLORS.length], d: 1, sp: .5, ph: rnd() * 6.28, a: 3, fx: 0, fy: 0 });
    }
  });

  app.innerHTML = `
    <section class="home">
      <div class="stage" aria-label="Proyectos">
        ${squares.map(s => `<i class="sq" style="width:${s.s}px;height:${s.s}px;background:${s.c}"></i>`).join('')}
        ${projects.map((p, i) => `<a class="tile" href="#project-${i + 1}" data-i="${i}" aria-label="${p[0]} — ver proyecto"><img src="${image(i)}" alt="" draggable="false" decoding="async"><span>${num(i)} — ${p[0]}</span></a>`).join('')}
      </div>
      <div class="caption" aria-live="polite"><b></b><span></span></div>
      <div class="cursor"><i class="dot"></i><em></em></div>
    </section>`;

  const section = app.querySelector('.home');
  const stage = section.querySelector('.stage');
  const sqEls = [...stage.querySelectorAll('.sq')];
  const tEls = [...stage.querySelectorAll('.tile')];
  const capMain = section.querySelector('.caption b');
  const capSub = section.querySelector('.caption span');
  const cursor = section.querySelector('.cursor');
  const cursorName = cursor.querySelector('em');

  let W = 0, H = 0, tw = 0, th = 0, pos = POS_D;
  let tmx = 0, tmy = 0, pmx = 0, pmy = 0;
  let curX = -100, curY = -100, curTX = -100, curTY = -100;
  let hoverIdx = -1, leaving = false, raf = 0, timer = 0;
  const t0 = performance.now();
  let last = t0;

  function measure() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    const mobile = W < 650;
    pos = mobile ? POS_M : POS_D;
    tw = mobile ? W * 0.3 : clamp(W * 0.15, 130, 230);
    th = tw * 1.25;
  }

  function setCaption() {
    capMain.style.animation = 'none'; capSub.style.animation = 'none';
    void capMain.offsetWidth;
    capMain.style.animation = ''; capSub.style.animation = '';
    if (hoverIdx >= 0) {
      capMain.textContent = `${num(hoverIdx)} — ${projects[hoverIdx][0]}`;
      capSub.textContent = projects[hoverIdx][1];
    } else {
      capMain.textContent = 'SELECTED WORKS';
      capSub.textContent = 'Pasa el cursor sobre un proyecto';
    }
    document.querySelector('#status').textContent = hoverIdx >= 0 ? `${num(hoverIdx)} / 05 — ${projects[hoverIdx][0]}` : 'SELECTED WORKS';
  }

  function setHover(i) {
    if (i === hoverIdx) return;
    hoverIdx = i;
    cursor.classList.toggle('hover', i >= 0);
    if (i >= 0) cursorName.textContent = projects[i][0];
    setCaption();
  }

  function openProject(i) {
    if (leaving) return;
    leaving = true;
    section.classList.add('leaving');
    timer = setTimeout(() => { location.hash = `project-${i + 1}`; }, reduce ? 0 : 380);
  }

  tEls.forEach((el, i) => {
    el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') setHover(i); });
    el.addEventListener('pointerleave', () => setHover(-1));
    el.addEventListener('focus', () => setHover(i));
    el.addEventListener('blur', () => setHover(-1));
    el.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); openProject(i); });
  });

  const onMove = e => {
    const r = stage.getBoundingClientRect();
    tmx = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
    tmy = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
    curTX = e.clientX; curTY = e.clientY;
  };
  stage.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') cursor.classList.add('on'); });
  stage.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  window.addEventListener('pointermove', onMove);
  window.addEventListener('resize', measure);

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const t = reduce ? 0 : now / 1000;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
    pmx += (tmx - pmx) * (1 - Math.exp(-dt * 3));
    pmy += (tmy - pmy) * (1 - Math.exp(-dt * 3));

    tiles.forEach((d, i) => {
      const el = tEls[i];
      const p = reduce ? 1 : easeOut(clamp((now - t0 - i * 110 - 100) / 1100, 0, 1));
      const sc0 = pos[i][2];
      const X = W * pos[i][0] + Math.sin(t * d.sp + d.ph) * d.ax - pmx * 56;
      const Y = H * pos[i][1] + Math.cos(t * d.sp * 0.8 + d.ph) * d.ay - pmy * 40 + (1 - p) * 40;
      d.x = X; d.y = Y;
      d.ho += ((hoverIdx === i ? 1 : 0) - d.ho) * k;
      d.dim += ((hoverIdx >= 0 && hoverIdx !== i ? 0.45 : 1) - d.dim) * k;
      const s = sc0 * (0.92 + 0.08 * p) * (1 + 0.06 * d.ho);
      el.style.width = tw + 'px'; el.style.height = th + 'px';
      el.style.transform = `translate3d(${(X - tw / 2).toFixed(2)}px,${(Y - th / 2).toFixed(2)}px,0) scale(${s.toFixed(4)})`;
      el.style.opacity = (p * d.dim).toFixed(3);
      el.style.zIndex = hoverIdx === i ? 20 : 10;
    });

    squares.forEach((q, j) => {
      const el = sqEls[j];
      let X, Y, vis = 1;
      if (q.anchor >= 0) {
        const d = tiles[q.anchor], sc = pos[q.anchor][2] * (1 + 0.06 * d.ho);
        X = d.x + q.ox * tw * sc + Math.sin(t * q.sp + q.ph) * q.a;
        Y = d.y + q.oy * th * sc + Math.cos(t * q.sp + q.ph) * q.a;
        vis = d.dim;
      } else {
        X = W * q.fx + Math.sin(t * q.sp + q.ph) * q.a - pmx * 56 * q.d;
        Y = H * q.fy + Math.cos(t * q.sp * 0.9 + q.ph) * q.a - pmy * 40 * q.d;
        vis = hoverIdx >= 0 ? 0.6 : 1;
      }
      const p = reduce ? 1 : easeOut(clamp((now - t0 - 200 - j * 25) / 900, 0, 1));
      el.style.transform = `translate3d(${(X - q.s / 2).toFixed(2)}px,${(Y - q.s / 2).toFixed(2)}px,0) scale(${p.toFixed(3)})`;
      el.style.opacity = (p * vis).toFixed(3);
    });

    const ck = reduce ? 1 : 1 - Math.exp(-dt * 16);
    curX += (curTX - curX) * ck; curY += (curTY - curY) * ck;
    cursor.style.transform = `translate3d(${curX.toFixed(1)}px,${curY.toFixed(1)}px,0)`;
  }

  measure();
  setCaption();
  raf = requestAnimationFrame(frame);

  stopHome = () => {
    cancelAnimationFrame(raf); clearTimeout(timer);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', measure);
    document.body.classList.remove('is-home');
    stopHome = null;
  };
}

/* ------------------------------------------------------------------
   Rutas (sin cambios respecto a V4)
------------------------------------------------------------------ */
function route() {
  if (stopHome) stopHome();
  const hash = location.hash.slice(1) || 'home';
  document.querySelectorAll('header a').forEach(a => a.classList.toggle('active', a.hash === '#' + hash));
  document.querySelector('#status').textContent = 'SELECTED WORKS';
  if (hash === 'home') {
    home();
  } else if (hash === 'about') {
    app.innerHTML = aboutMarkup();
  } else if (hash === 'projects') {
    app.innerHTML = `<section class="page index"><div class="kicker">SELECTED WORKS / 2026</div><h1>Projects.</h1>${projects.map((p, i) => `<a href="#project-${i + 1}"><small>${num(i)}</small>${p[0]}<img src="${image(i)}" alt=""></a>`).join('')}</section>`;
  } else {
    const i = Number(hash.split('-')[1]) - 1;
    if (!projects[i]) { location.hash = 'home'; return; }
    const p = projects[i];
    active = i;
    const items = gallery(i);
    const galleryMarkup = items.length
      ? `<div class="gallery${items.length === 1 ? ' single' : ''}">${items.map((src, k) => `<figure class="g"><img src="${src}" alt="${p[0]} — ${k + 1}" loading="${k ? 'lazy' : 'eager'}"></figure>`).join('')}</div>`
      : '';
    app.innerHTML = `<section class="page detail${i === 0 ? ' nook-detail' : i === 2 ? ' malboa-detail' : i === 3 ? ' lujo-detail' : i === 4 ? ' starbucks-detail' : ''}"><div class="kicker">PROJECT ${num(i)} / ${p[1]}</div><h1>${p[0]}</h1><div class="detail-copy">${p[2].split("\n\n").map(paragraph => `<p>${paragraph}</p>`).join('')}</div>${galleryMarkup}<div class="links"><a href="#projects">← TODOS LOS PROYECTOS</a><a href="#project-${wrap(i + 1) + 1}">SIGUIENTE →</a></div></section>`;
  }
  window.scrollTo(0, 0);
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.g').forEach(g => io.observe(g));
}
window.addEventListener('hashchange', route);
route();
