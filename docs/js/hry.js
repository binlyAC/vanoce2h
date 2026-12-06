'use strict';
/* =========================================================
   HRY A KVÍZY
   Každá hra dostane (body, ctx, konec):
     body  – místo v okně, kam se hra vykreslí
     ctx   – hlídá časovače, aby se po zavření okna vše zastavilo
     konec(body) – zavolá se jednou na konci, body 0–100
   ========================================================= */

const rand = (a, b) => Math.random() * (b - a) + a;
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

function esc(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function shakeEl(e) {
  e.classList.remove('shake');
  void e.offsetWidth;
  e.classList.add('shake');
  setTimeout(() => e.classList.remove('shake'), 550);
}

/* ----- obrázky od grafiků (s náhradou za emoji) ----- */
const OBR_PAMET = new Map();   // zaklad -> Promise(cesta | null)
const OBR_HOTOVE = new Map();  // zaklad -> cesta (už načtený obrázek)
function zkusObrazek(zaklad) {
  if (!OBR_PAMET.has(zaklad)) {
    const p = zkusObrazekNacti(zaklad);
    p.then((src) => { if (src) OBR_HOTOVE.set(zaklad, src); });
    OBR_PAMET.set(zaklad, p);
  }
  return OBR_PAMET.get(zaklad);
}
function zkusObrazekNacti(zaklad) {
  // zkusí "zaklad.webp" a pak "zaklad.png", vrátí cestu, která existuje, nebo null
  const cesty = /\.(png|webp|jpg)$/.test(zaklad) ? [zaklad] : [zaklad + '.webp', zaklad + '.png'];
  return new Promise((ok) => {
    let i = 0;
    const dalsi = () => {
      if (i >= cesty.length) return ok(null);
      const src = cesty[i++];
      const im = new Image();
      im.onload = () => ok(src);
      im.onerror = dalsi;
      im.src = src;
    };
    dalsi();
  });
}

// vrátí HTML: emoji, které se samo nahradí obrázkem, pokud je grafika zapnutá a existuje
/* ----- pixelové obrázky od grafika (dárky, cukrová hůl, ponožka, zámek) ----- */
const PIX = {
  darek1: 'assets/padani/darek1.png', darek2: 'assets/padani/darek2.png', darek3: 'assets/padani/darek3.png',
  cukrovi_hul: 'assets/padani/cukrovi_hul.png', ponozka: 'assets/padani/ponozka.png', zamek: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAALCAYAAACtWacbAAAAXklEQVR4XmNkQALaUkL/Ydyrz94xIsuBAUjBycsP4BhZA4oCmARMA4zPhGEkFsCIYSwWwAISO70uAqeBpkErIIpgACQAA8gaiXITiiKYbnTrwdZdPn4ExU3ofKJ8BwBuWC6L7+1wlgAAAABJRU5ErkJggg=='
};
function pix(nazev, cls) {
  return `<img class="pix ${cls || ''}" src="${PIX[nazev]}" alt="" draggable="false">`;
}
const PIX_DNY = ['darek1', 'cukrovi_hul', 'darek2', 'ponozka', 'darek3'];
const pixDne = (den) => PIX_DNY[den % PIX_DNY.length];

function sprite(zaklad, emoji, zapnuto) {
  if (zapnuto && OBR_HOTOVE.has(zaklad)) return `<span class="sprite"><img src="${OBR_HOTOVE.get(zaklad)}" alt="" draggable="false"></span>`;
  return `<span class="sprite" ${zapnuto ? `data-src="${zaklad}"` : ''}>${emoji}</span>`;
}
function oziv(container) {
  container.querySelectorAll('.sprite[data-src]').forEach(async (s) => {
    const src = await zkusObrazek(s.dataset.src);
    if (src) s.innerHTML = `<img src="${src}" alt="" draggable="false">`;
  });
}

// spustí fn, až se načte grafika (nejdéle po 4 s), a jen pokud je hra pořád otevřená
function poNacteni(slib, ctx, fn) {
  Promise.race([slib, new Promise((ok) => setTimeout(ok, 4000))]).then(() => { if (ctx.alive) fn(); });
}

/* ----- ovládání časovačů ----- */
function makeCtx() {
  const timeouts = new Set();
  const intervals = new Set();
  const cleanups = [];
  let rafId = null;
  const ctx = {
    alive: true,
    timeout(fn, ms) {
      const id = setTimeout(() => { timeouts.delete(id); if (ctx.alive) fn(); }, ms);
      timeouts.add(id);
      return id;
    },
    interval(fn, ms) {
      const id = setInterval(() => { if (ctx.alive) fn(); }, ms);
      intervals.add(id);
      return id;
    },
    stopInterval(id) { clearInterval(id); intervals.delete(id); },
    loop(fn) {
      let last = performance.now();
      const step = (t) => {
        if (!ctx.alive) return;
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        fn(dt, t);
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    },
    onDispose(fn) { cleanups.push(fn); },
    dispose() {
      ctx.alive = false;
      timeouts.forEach(clearTimeout);
      intervals.forEach(clearInterval);
      if (rafId) cancelAnimationFrame(rafId);
      cleanups.forEach((f) => f());
    }
  };
  return ctx;
}

function countdown(box, ctx, done, cls = 'cd') {
  const steps = ['3', '2', '1', 'Start!'];
  let i = 0;
  const show = () => {
    box.innerHTML = `<span class="${cls}">${steps[i]}</span>`;
    i++;
    if (i < steps.length) ctx.timeout(show, 700);
    else ctx.timeout(() => { box.innerHTML = ''; done(); }, 500);
  };
  show();
}

function floatText(stage, target, text, good) {
  const r = target.getBoundingClientRect();
  const s = stage.getBoundingClientRect();
  const f = el('span', `float ${good ? 'good' : 'bad'}`, text);
  f.style.left = (r.left - s.left + r.width / 2) + 'px';
  f.style.top = (r.top - s.top + r.height * 0.1) + 'px';
  stage.appendChild(f);
  setTimeout(() => f.remove(), 850);
}


/* =========================================================
   KVÍZ
   ========================================================= */
function hraKviz(body, ctx, konec, den) {
  const info = DNY[den];
  const ukazka = !info.otazky || !info.otazky.length;
  let zdroj = ukazka ? UKAZKOVE_OTAZKY : info.otazky;
  if (ukazka) {
    // pro každý den jiný (ale stálý) výběr ukázkových otázek
    const start = (den * 3) % zdroj.length;
    zdroj = [...zdroj.slice(start), ...zdroj.slice(0, start)];
  }
  // víc než 5 otázek = každý hráč dostane náhodnou pětici (hůř se opisuje)
  // otázky s „vzdy: true“ dostane každý hráč, zbytek se doplní náhodně
  let otazky = zdroj.slice(0, 5);
  if (!ukazka && zdroj.length > 5) {
    const vzdy = zdroj.filter((o) => !Array.isArray(o) && o.vzdy);
    const ostatni = shuffle(zdroj.filter((o) => !vzdy.includes(o)));
    otazky = shuffle([...vzdy, ...ostatni.slice(0, Math.max(0, 5 - vzdy.length))]);
  }
  const zaOtazku = 100 / otazky.length;
  let i = 0, body_ = 0, locked = false;

  function render() {
    const o = otazky[i];
    let text, odpovedi;
    if (Array.isArray(o)) {
      // ['Otázka', 'správná', 'špatná', …] – odpovědi se zamíchají
      const [t, spravna, ...spatne] = o;
      text = t;
      odpovedi = shuffle([{ t: spravna, ok: true }, ...spatne.map((x) => ({ t: x, ok: false }))]);
    } else {
      // { otazka, moznosti: [...], spravna: index } – pořadí zůstane (např. „všechny výše uvedené“)
      text = o.otazka;
      odpovedi = o.moznosti.map((x, k) => ({ t: x, ok: k === o.spravna }));
      if (o.zamichat) odpovedi = shuffle(odpovedi);
    }
    body.innerHTML = `
      ${ukazka ? '<p class="ukazka-badge">Ukázkové otázky – budou nahrazeny</p>' : ''}
      <div class="progress"><div style="width:${(i / otazky.length) * 100}%"></div></div>
      <p class="q-count">Otázka ${i + 1} z ${otazky.length}</p>
      <h3 class="q-text">${esc(text)}</h3>
      <div class="answers"></div>`;
    const wrap = body.querySelector('.answers');
    odpovedi.forEach((a, k) => {
      const b = el('button', 'answer', `<span class="answer-key">${'ABCDEF'[k]}</span><span>${esc(a.t)}</span>`);
      b.style.animationDelay = (k * 70) + 'ms';
      b.onclick = () => {
        if (locked) return;
        locked = true;
        if (a.ok) { body_ += zaOtazku; b.classList.add('right'); }
        else {
          b.classList.add('wrong');
          wrap.children[odpovedi.findIndex((x) => x.ok)].classList.add('right');
        }
        ctx.timeout(() => {
          locked = false;
          i++;
          if (i < otazky.length) render(); else konec(body_);
        }, 1100);
      };
      wrap.appendChild(b);
    });
  }
  render();
}


/* =========================================================
   DEN 1 – PEXESO
   ========================================================= */
function hraPexeso(body, ctx, konec) {
  const g = NASTAVENI.GRAFIKA.den01_pexeso;
  // s grafikou od grafika je 6 dvojic (karta_01 … karta_06), jinak 8 dvojic s emoji
  const ikony = g ? ['🎄', '⛄', '🎁', '🔔', '⭐', '🍪'] : ['🎄', '⛄', '🎁', '🔔', '🦌', '🍪', '⭐', '🧦'];
  const balicek = shuffle([...ikony.keys(), ...ikony.keys()]);
  const cesta = (idx) => 'assets/den01/karta_' + String(idx + 1).padStart(2, '0') + '.png';
  let prvni = null, lock = false, tahy = 0, nalezeno = 0;

  body.innerHTML = `
    <div class="hud"><span>Tahy: <b class="mv">0</b></span><span>Dvojice: <b class="fd">0</b>/${ikony.length}</span></div>
    <div class="memory${g ? ' memory-img' : ''}"></div>`;
  const grid = body.querySelector('.memory');
  const mvEl = body.querySelector('.mv');
  const fdEl = body.querySelector('.fd');

  function postav() {
    balicek.forEach((idx, i) => {
      const karta = el('button', 'mcard', `
        <div class="mcard-inner">
          <div class="mface mback">${sprite('assets/den01/rub.png', '❄', g)}</div>
          <div class="mface mfront">${sprite(cesta(idx), ikony[idx], g)}</div>
        </div>`);
      karta.dataset.par = idx;
      karta.style.animationDelay = (i * 30) + 'ms';
      karta.onclick = () => {
        if (lock || karta.classList.contains('flipped')) return;
        karta.classList.add('flipped');
        if (!prvni) { prvni = karta; return; }
        const a = prvni;
        prvni = null;
        tahy++;
        mvEl.textContent = tahy;
        if (a.dataset.par === karta.dataset.par) {
          ctx.timeout(() => { a.classList.add('matched'); karta.classList.add('matched'); }, 250);
          nalezeno++;
          fdEl.textContent = nalezeno;
          if (nalezeno === ikony.length) ctx.timeout(() => konec(clamp(100 - (tahy - ikony.length) * 5, 20, 100)), 900);
        } else {
          lock = true;
          ctx.timeout(() => { a.classList.remove('flipped'); karta.classList.remove('flipped'); lock = false; }, 800);
        }
      };
      grid.appendChild(karta);
    });
    oziv(grid);
  }
  if (g) poNacteni(Promise.all([zkusObrazek('assets/den01/rub.png'), ...ikony.map((_, i) => zkusObrazek(cesta(i)))]), ctx, postav);
  else postav();
}


/* =========================================================
   DEN 3 – CHYTEJ DÁRKY
   ========================================================= */
function hraDarky(body, ctx, konec) {
  body.innerHTML = `
    <div class="hud"><span>Čas <b class="t">25</b> s</span><span>${pix('darek1')} <b class="s">0</b></span></div>
    <div class="stage${NASTAVENI.GRAFIKA.den03_darky ? ' d3-stage' : ''}"><canvas class="catch"></canvas><div class="stage-msg"></div></div>
    <p class="hint">Táhni prstem nebo myší. Na počítači můžeš použít i šipky.</p>`;
  const stage = body.querySelector('.stage');
  const msg = body.querySelector('.stage-msg');
  const tEl = body.querySelector('.t');
  const sEl = body.querySelector('.s');
  const cv = body.querySelector('canvas');
  const g = cv.getContext('2d');

  const W = stage.clientWidth;
  const H = Math.round(Math.min(420, W * 1.1));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr;
  cv.height = H * dpr;
  cv.style.height = H + 'px';
  g.setTransform(dpr, 0, 0, dpr, 0, 0);

  const TYPY = [
    { e: '🎁', img: 'darek', p: 1, w: 6 },
    { e: '🍬', img: 'bonbon', p: 1, w: 4 },
    { e: '🍪', img: 'pernicek', p: 1, w: 3 },
    { e: '⭐', img: 'hvezda', p: 3, w: 1 },
    { e: '🪨', img: 'uhli', p: -2, w: 3 }
  ];
  const obrazky = {};
  // dárky a bonbony z pixelové grafiky (padající dárky) – než přijde vlastní grafika ke dni 3
  const varianty = { darek: ['darek1', 'darek2', 'darek3'], bonbon: ['cukrovi_hul'] };
  Object.values(varianty).flat().forEach((n) => { const im = new Image(); im.src = PIX[n]; obrazky[n] = im; });
  let nacteno = Promise.resolve();
  if (NASTAVENI.GRAFIKA.den03_darky) {
    nacteno = Promise.all(['sane', ...TYPY.map((t) => t.img)].map(async (n) => {
      const src = await zkusObrazek('assets/den03/' + n + '.png');
      if (!src) return;
      const im = new Image();
      im.src = src;
      try { await im.decode(); } catch (e) { /* nevadí */ }
      obrazky[n] = im;
    }));
  }
  const pick = () => {
    let r = Math.random() * TYPY.reduce((s, t) => s + t.w, 0);
    for (const t of TYPY) { if ((r -= t.w) < 0) return t; }
    return TYPY[0];
  };

  const player = { x: W / 2, w: NASTAVENI.GRAFIKA.den03_darky ? 84 : 70, y: H - 40 };
  let target = W / 2;
  const items = [];
  const floats = [];
  const flakes = Array.from({ length: 30 }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(0.8, 2), v: rand(15, 40) }));
  let score = 0, time = 25, running = false, spawnT = 0;
  const keys = {};

  const setX = (clientX) => {
    const r = cv.getBoundingClientRect();
    target = clamp(clientX - r.left, player.w / 2, W - player.w / 2);
  };
  cv.addEventListener('pointerdown', (e) => { setX(e.clientX); try { cv.setPointerCapture(e.pointerId); } catch (err) { /* nic */ } });
  cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) setX(e.clientX); });
  const kd = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys[e.key] = true; e.preventDefault(); } };
  const ku = (e) => { keys[e.key] = false; };
  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);
  ctx.onDispose(() => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });

  function kresli(nazev, emoji, x, y, size) {
    const im = obrazky[nazev];
    if (im && im.complete && im.naturalWidth && (/^(darek\d|cukrovi_hul)$/.test(nazev) || NASTAVENI.GRAFIKA.den03_darky)) {
      // pixel art: ostré pixely, výška podle velikosti
      g.imageSmoothingEnabled = false;
      let h = size * 1.25, w = h * im.naturalWidth / im.naturalHeight;
      if (w > size * 1.7) { w = size * 1.7; h = w * im.naturalHeight / im.naturalWidth; }
      g.drawImage(im, Math.round(x - w / 2), Math.round(y - h / 2), Math.round(w), Math.round(h));
      g.imageSmoothingEnabled = true;
      return;
    }
    if (im && im.complete && im.naturalWidth) {
      const s = size * 1.3;
      g.drawImage(im, x - s / 2, y - s / 2, s, s * im.naturalHeight / im.naturalWidth);
    } else {
      g.font = size + 'px serif';
      g.fillText(emoji, x, y);
    }
  }

  function update(dt) {
    if (keys.ArrowLeft) target = clamp(target - 420 * dt, player.w / 2, W - player.w / 2);
    if (keys.ArrowRight) target = clamp(target + 420 * dt, player.w / 2, W - player.w / 2);
    player.x += (target - player.x) * Math.min(1, dt * 14);
    if (running) {
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = rand(0.38, 0.7) * (time > 10 ? 1 : 0.8);
        const t = pick(), v = varianty[t.img];
        items.push({ t, n: v && !obrazky[t.img] ? v[randInt(0, v.length - 1)] : t.img, x: rand(22, W - 22), y: -20, vy: rand(150, 220) + (25 - time) * 6, rot: rand(-0.3, 0.3), vr: rand(-1.5, 1.5) });
      }
    }
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.y += it.vy * dt;
      it.rot += it.vr * dt;
      const chycen = it.y > player.y - 24 && it.y < player.y + 12 && Math.abs(it.x - player.x) < player.w / 2 + 6;
      if (chycen && running) {
        score = Math.max(0, score + it.t.p);
        sEl.textContent = score;
        floats.push({ x: it.x, y: it.y - 10, txt: (it.t.p > 0 ? '+' : '−') + Math.abs(it.t.p), col: it.t.p > 0 ? '#ffd166' : '#ff6b6b', life: 0.8 });
        if (it.t.p < 0) shakeEl(stage);
        items.splice(i, 1);
      } else if (it.y > H + 30) {
        items.splice(i, 1);
      }
    }
    for (let i = floats.length - 1; i >= 0; i--) {
      floats[i].y -= 50 * dt;
      floats[i].life -= dt;
      if (floats[i].life <= 0) floats.splice(i, 1);
    }
    for (const f of flakes) { f.y += f.v * dt; if (f.y > H) { f.y = -5; f.x = rand(0, W); } }
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.7)';
    for (const f of flakes) { g.beginPath(); g.arc(f.x, f.y, f.r, 0, Math.PI * 2); g.fill(); }
    if (!NASTAVENI.GRAFIKA.den03_darky) {
      g.fillStyle = 'rgba(255,255,255,.92)';
      g.beginPath();
      g.moveTo(0, H - 14);
      g.quadraticCurveTo(W / 2, H - 32, W, H - 14);
      g.lineTo(W, H);
      g.lineTo(0, H);
      g.fill();
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const it of items) { g.save(); g.translate(it.x, it.y); g.rotate(it.rot); kresli(it.n, it.t.e, 0, 0, 32); g.restore(); }
    kresli('sane', '🛷', player.x, player.y, 52);
    g.font = '900 22px Nunito, sans-serif';
    for (const f of floats) { g.globalAlpha = Math.max(0, f.life / 0.8); g.fillStyle = f.col; g.fillText(f.txt, f.x, f.y); }
    g.globalAlpha = 1;
  }

  ctx.loop((dt) => { update(dt); draw(); });
  poNacteni(nacteno, ctx, () => countdown(msg, ctx, () => {
    running = true;
    const tid = ctx.interval(() => {
      time--;
      tEl.textContent = time;
      if (time <= 0) {
        ctx.stopInterval(tid);
        running = false;
        msg.innerHTML = '<span class="cd">Konec!</span>';
        // ~45 herních bodů (skoro všechno chycené) = 100 bodů v kalendáři
        ctx.timeout(() => konec(Math.round(score * 2.2)), 1000);
      }
    }, 1000);
  }));
}


/* =========================================================
   DEN 8 – SNĚHOVÁ STŘELNICE (pixelová hra)
   ========================================================= */
const DAREK_ROZMERY = [[76,84],[68,84],[64,84],[75,84],[80,84],[74,84],[67,84],[71,84],[77,84],[74,84],[76,84],[80,84],[77,84],[72,84],[70,84],[75,84],[84,83],[73,84],[66,84],[81,84],[75,84],[71,84],[76,84],[74,84],[73,84],[70,84],[71,84],[69,84]];
const DARKY_8 = DAREK_ROZMERY.map(([w, h], i) => ({ w, h, src: `assets/den08/darek_${String(i + 1).padStart(2, '0')}.png`, colors: null }));
const KOULOVACKA_MAX = 800; // tolik bodů ve hře (80 zásahů) = plných 100 bodů v kalendáři

function hraKoulovacka(body, ctx, konec, den) {
  const TEZKA = !!(DNY[den] && DNY[den].tezsi);
  const SNOW = '<svg class="sb-ico" viewBox="0 0 9 9"><path d="M4 0h1v9H4zM0 4h9v1H0zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM5 5h1v1H5zM6 6h1v1H6zM7 7h1v1H7zM7 1h1v1H7zM6 2h1v1H6zM5 3h1v1H5zM3 5h1v1H3zM2 6h1v1H2zM1 7h1v1H1z"/></svg>';
  body.innerHTML = `
    <div class="sb">
      <div class="sb-cabinet">
        <div class="sb-hud">
          <div class="sb-cell"><span>SKÓRE</span><strong class="sb-score">0000</strong></div>
          <div class="sb-cell sb-time-cell"><span>ČAS</span><strong class="sb-time">30</strong></div>
          <div class="sb-cell"><span>ZÁSAHY</span><strong class="sb-hits">000</strong></div>
        </div>
        <div class="sb-game">
          <canvas class="sb-bg"></canvas>
          <canvas class="sb-fx"></canvas>
          <div class="sb-msg"></div>
        </div>
      </div>
      <p class="hint">${TEZKA ? 'Dárky rychle mizí a jsou menší! Zásah +10, prázdná rána −5.' : 'Ťukej na dárky. Zásah +10, prázdná rána −5.'}</p>
    </div>`;
  const $ = (c) => body.querySelector(c);
  const cabinet = $('.sb-cabinet'), game = $('.sb-game'), msg = $('.sb-msg'), timeCell = $('.sb-time-cell');
  const bg = $('.sb-bg'), fx = $('.sb-fx'), bctx = bg.getContext('2d'), fctx = fx.getContext('2d');
  const S = 2;
  let W = 0, H = 0, scene = null, flakes = [], parts = [], gifts = [];
  let score = 0, hits = 0, time = 30, playing = false;

  const cur = "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' shape-rendering='crispEdges'><path fill='#000' d='M13 0h6v13h-6zM13 19h6v13h-6zM0 13h13v6H0zM19 13h13v6H19z'/><path fill='#fff' d='M15 2h2v10h-2zM15 20h2v10h-2zM2 15h10v2H2zM20 15h10v2H20z'/><path fill='#ff4d4d' d='M14 14h4v4h-4z'/></svg>";
  game.style.cursor = `url("data:image/svg+xml,${encodeURIComponent(cur)}") 16 16,crosshair`;

  // barvy dárků pro jiskry (na lokálním disku prohlížeč nedovolí číst pixely, pak se použijí výchozí)
  DARKY_8.forEach((d) => {
    if (d.colors) return;
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = im.width; c.height = im.height;
        const x = c.getContext('2d');
        x.drawImage(im, 0, 0);
        const px = x.getImageData(0, 0, c.width, c.height).data, cnt = {};
        for (let i = 0; i < px.length; i += 4) {
          const r = px[i], gg = px[i + 1], b = px[i + 2];
          if (px[i + 3] < 220 || Math.max(r, gg, b) < 120 || Math.max(r, gg, b) - Math.min(r, gg, b) < 60) continue;
          const k = (r >> 5) + ',' + (gg >> 5) + ',' + (b >> 5);
          (cnt[k] = cnt[k] || { n: 0, c: `rgb(${r},${gg},${b})` }).n++;
        }
        d.colors = Object.values(cnt).sort((a, b) => b.n - a.n).slice(0, 4).map((o) => o.c);
      } catch (e) { /* nic */ }
    };
    im.src = d.src;
  });

  function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function tree(c, x, by, h, r) {
    const tiers = 4, th = Math.ceil(h / tiers);
    c.fillStyle = '#4a2f17'; c.fillRect(x - 1, by - 4, 3, 4);
    for (let t = 0; t < tiers; t++) {
      const top = by - 4 - h + t * (th - 2), mh = 2 + t * 2 + Math.floor(h / 12);
      for (let i = 0; i < th; i++) {
        const half = Math.max(1, Math.round(mh * (i + 1) / th)), y = top + i;
        c.fillStyle = i === th - 1 ? '#073625' : '#0b4f35'; c.fillRect(x - half, y, half * 2 + 1, 1);
        if (i < th - 1) { c.fillStyle = '#14754a'; c.fillRect(x - half, y, Math.max(1, Math.floor(half * .6)), 1); }
        if (i === 0) { const s = Math.min(half, 2); c.fillStyle = '#f4fbff'; c.fillRect(x - s, y, s * 2 + 1, 1); }
      }
      for (let k = 0; k < 2; k++) {
        c.fillStyle = ['#e34a3b', '#ffd23f', '#3a8cff', '#ff7bd0'][Math.floor(r() * 4)];
        c.fillRect(x + Math.round((r() * 2 - 1) * (mh - 2)), top + Math.floor(th * (.45 + r() * .4)), 1, 1);
      }
    }
    c.fillStyle = '#ffd23f'; const y0 = by - 4 - h - 1; c.fillRect(x, y0 - 1, 1, 3); c.fillRect(x - 1, y0, 3, 1);
  }

  function buildScene() {
    scene = document.createElement('canvas'); scene.width = W; scene.height = H;
    const c = scene.getContext('2d'), r = rng(7), gy = Math.floor(H * .76);
    const sky = ['#050912', '#07101f', '#0a1a30', '#0e2640', '#133350', '#1a4262'], n = sky.length, bh = gy / n;
    sky.forEach((col, i) => {
      c.fillStyle = col; c.fillRect(0, Math.floor(i * bh), W, Math.ceil(bh) + 1);
      if (i) { for (let x = 0; x < W; x += 2) c.fillRect(x + (Math.floor(i * bh) % 2), Math.floor(i * bh) - 1, 1, 1); }
    });
    for (let i = 0; i < 46; i++) { c.fillStyle = r() < .3 ? '#ffe9a6' : '#dff5ff'; c.fillRect(Math.floor(r() * W), Math.floor(r() * gy * .55), 1, 1); }
    const mx = Math.floor(W * .82), my = Math.floor(H * .17), mr = 10;
    for (let dy = -mr - 4; dy <= mr + 4; dy++) for (let dx = -mr - 4; dx <= mr + 4; dx++) {
      const d = dx * dx + dy * dy;
      if (d <= mr * mr) { c.fillStyle = '#fff3b0'; c.fillRect(mx + dx, my + dy, 1, 1); }
      else if (d <= (mr + 4) * (mr + 4) && (dx + dy) % 2 === 0) { c.fillStyle = '#1f4468'; c.fillRect(mx + dx, my + dy, 1, 1); }
    }
    c.fillStyle = '#e2d58a'; [[-4, -3, 3], [3, 2, 3], [-2, 5, 2], [4, -5, 2]].forEach(([a, b, s]) => c.fillRect(mx + a, my + b, s, s));
    const ridge = (base, amp, f1, f2, ph, col, cap, capT, step) => {
      for (let x = 0; x < W; x++) {
        let h = base + amp * (Math.sin(x * f1 + ph) + .6 * Math.sin(x * f2 + ph * 1.7)); h = Math.round(h / step) * step;
        c.fillStyle = col; c.fillRect(x, gy - h, 1, h + 4);
        if (h > capT) { c.fillStyle = cap; c.fillRect(x, gy - h, 1, Math.min(6, Math.floor((h - capT) / 2) + 1)); }
      }
    };
    ridge(H * .2, H * .09, .017, .05, 1, '#1a3556', '#9fc4dc', H * .22, 3);
    ridge(H * .1, H * .055, .03, .08, 4, '#0f2340', '#c5e0ee', H * .13, 2);
    for (let x = 0; x < W; x++) {
      const b = Math.max(0, Math.round(2 * Math.sin(x * .05) + Math.sin(x * .13)));
      c.fillStyle = '#fff'; c.fillRect(x, gy - b, 1, 2 + b);
      c.fillStyle = '#e4f1f6'; c.fillRect(x, gy + 2, 1, Math.floor((H - gy) * .35));
      c.fillStyle = '#c9e0ea'; c.fillRect(x, gy + 2 + Math.floor((H - gy) * .35), 1, H);
    }
    c.fillStyle = '#a9cadb'; for (let i = 0; i < 70; i++) c.fillRect(Math.floor(r() * W), gy + 4 + Math.floor(r() * (H - gy - 4)), 2, 1);
    [[.05, .30], [.13, .2], [.9, .32], [.96, .2], [.2, .12], [.83, .14]].forEach(([px, ph]) => tree(c, Math.floor(W * px), gy + 4 + Math.floor(r() * 6), Math.floor(H * ph), r));
  }

  function resize() {
    W = Math.ceil(game.clientWidth / S); H = Math.ceil(game.clientHeight / S);
    bg.width = fx.width = W; bg.height = fx.height = H;
    bctx.imageSmoothingEnabled = fctx.imageSmoothingEnabled = false;
    buildScene();
    flakes = Array.from({ length: Math.round(W * H / 550) }, () => {
      const big = Math.random() < .35;
      return { x: Math.random() * W, y: Math.random() * H, s: big ? 2 : 1, v: (big ? 32 : 16) + Math.random() * 14, p: Math.random() * 6 };
    });
  }
  window.addEventListener('resize', resize);
  ctx.onDispose(() => window.removeEventListener('resize', resize));

  function burst(x, y, cols, n, spd, gr, sz, life) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = spd * (.35 + Math.random() * .65);
      parts.push({ x: x / S, y: y / S, vx: Math.cos(a) * v, vy: Math.sin(a) * v - spd * .35, g: gr, life: life * (.6 + Math.random() * .4), max: life, s: 1 + Math.floor(Math.random() * sz), c: cols[Math.floor(Math.random() * cols.length)] });
    }
  }

  ctx.loop((dt) => {
    bctx.drawImage(scene, 0, 0);
    for (const f of flakes) {
      f.y += f.v * dt; f.p += dt * 1.5; if (f.y > H) { f.y = -2; f.x = Math.random() * W; }
      bctx.fillStyle = f.s === 2 ? '#fff' : '#cfe8f5'; bctx.fillRect(Math.floor(f.x + Math.sin(f.p) * 2), Math.floor(f.y), f.s, f.s);
    }
    fctx.clearRect(0, 0, W, H);
    parts = parts.filter((p) => (p.life -= dt) > 0);
    for (const p of parts) {
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      fctx.globalAlpha = Math.min(1, p.life / p.max * 2); fctx.fillStyle = p.c;
      fctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.s, p.s);
    }
    fctx.globalAlpha = 1;
  });

  function updateStats() {
    $('.sb-score').textContent = String(score).padStart(4, '0');
    $('.sb-time').textContent = String(time).padStart(2, '0');
    $('.sb-hits').textContent = String(hits).padStart(3, '0');
    timeCell.classList.toggle('sb-warn', playing && time <= 5);
  }
  function randomPosition() {
    const w = game.clientWidth, h = game.clientHeight;
    return { x: 45 + Math.random() * (w - 90), y: 55 + Math.random() * (h - 150) };
  }
  function spawnGift() {
    if (!playing || gifts.length >= (TEZKA ? 5 : 9)) return;
    const d = DARKY_8[Math.floor(Math.random() * DARKY_8.length)];
    const g = document.createElement('img');
    g.className = 'sb-gift'; g.src = d.src; g.draggable = false; g._d = d;
    const m = (game.clientWidth <= 420 ? .8 : .95) * (TEZKA ? .72 : 1);
    g.style.width = d.w * m + 'px'; g.style.height = d.h * m + 'px';
    const p = randomPosition(); g.style.left = p.x + 'px'; g.style.top = p.y + 'px';
    game.appendChild(g); gifts.push(g);
    if (TEZKA) {
      // v těžké verzi dárek po chvíli zmizí a objeví se jinde
      ctx.timeout(() => {
        if (!g.isConnected || !playing) return;
        g.remove(); gifts = gifts.filter((x) => x !== g);
        spawnGift();
      }, rand(1100, 1800));
    }
  }
  function pop(x, y, good) {
    const e = el('div', 'sb-pop ' + (good ? 'sb-good' : 'sb-bad'), good ? '+10' : '-5');
    e.style.left = x + 'px'; e.style.top = (y - 14) + 'px';
    game.appendChild(e); setTimeout(() => e.remove(), 950);
  }
  function shake() { cabinet.classList.remove('sb-shake'); void cabinet.offsetWidth; cabinet.classList.add('sb-shake'); }

  function shoot(x, y, gift) {
    const ball = el('div', 'sb-snowball');
    const sx = game.clientWidth / 2, sy = game.clientHeight - 30;
    ball.style.left = sx + 'px'; ball.style.top = sy + 'px'; game.appendChild(ball);
    const dur = 260, t0 = performance.now();
    (function step(now) {
      if (!ctx.alive) return;
      const p = Math.min((now - t0) / dur, 1), cx = sx + (x - sx) * p, cy = sy + (y - sy) * p;
      ball.style.left = cx + 'px'; ball.style.top = cy + 'px';
      if (p < 1) {
        parts.push({ x: cx / S, y: cy / S, vx: (Math.random() - .5) * 10, vy: (Math.random() - .5) * 10, g: 20, life: .3, max: .3, s: 1, c: '#dff5ff' });
        requestAnimationFrame(step); return;
      }
      ball.remove();
      if (!playing) return;
      if (gift && gift.isConnected) {
        const cols = (gift._d.colors || ['#e34a3b', '#3a8cff', '#3ac26a']).concat(['#ffd23f', '#ffd23f', '#ffffff']);
        burst(x, y, cols, 26, 110, 200, 3, .8);
        gift.remove(); gifts = gifts.filter((g) => g !== gift);
        score += 10; hits++; pop(x, y, true); shake(); updateStats(); spawnGift();
      } else {
        burst(x, y, ['#fff', '#fff', '#cfe8f5', '#9fd0ea'], 12, 60, 110, 2, .5);
        score = Math.max(0, score - 5); pop(x, y, false); updateStats();
      }
    })(t0);
  }

  game.addEventListener('pointerdown', (e) => {
    if (!playing) return;
    const r = game.getBoundingClientRect();
    shoot(e.clientX - r.left, e.clientY - r.top, e.target.closest('.sb-gift'));
  });

  function finishGame() {
    playing = false;
    gifts.forEach((g) => g.remove()); gifts = [];
    updateStats();
    msg.classList.remove('sb-hidden');
    msg.innerHTML = `<h4>${SNOW}Konec hry!${SNOW}</h4><p>Výsledek: <b>${score}</b> · Zásahy: <b>${hits}</b></p>`;
    ctx.timeout(() => konec(Math.round(score / (KOULOVACKA_MAX * (TEZKA ? 0.75 : 1)) * 100)), 1600);
  }

  resize();
  updateStats();
  countdown(msg, ctx, () => {
    msg.classList.add('sb-hidden');
    playing = true;
    for (let i = 0; i < (TEZKA ? 3 : 5); i++) spawnGift();
    const tid = ctx.interval(() => {
      if (!playing) return;
      time--; updateStats();
      if (time <= 0) { ctx.stopInterval(tid); finishGame(); }
    }, 1000);
    ctx.interval(() => { if (gifts.length < (TEZKA ? 4 : 7)) spawnGift(); }, TEZKA ? 800 : 1100);
  }, 'sb-cd');
}


/* =========================================================
   DEN 12 – CHYŤ SKŘÍTKA
   ========================================================= */
function hraSkritci(body, ctx, konec, den) {
  const gr = NASTAVENI.GRAFIKA.den12_skritci;
  const TEZKA = !!(DNY[den] && DNY[den].tezsi);
  body.innerHTML = `
    <div class="hud"><span>Čas <b class="t">25</b> s</span><span>🧝 <b class="s">0</b></span></div>
    <div class="stage holes-stage${gr ? ' d12-stage' : ''}"><div class="holes"></div><div class="stage-msg"></div></div>
    <p class="hint">Skřítek +1 · Hvězda +3 · Sněhulák −2${TEZKA ? ' · Tentokrát jsou rychlejší!' : ''}</p>`;
  const stage = body.querySelector('.stage');
  const msg = body.querySelector('.stage-msg');
  const tEl = body.querySelector('.t');
  const sEl = body.querySelector('.s');
  const holesEl = body.querySelector('.holes');
  const TYPY = {
    skritek: { src: 'assets/den12/skritek.png', e: '🧝', p: 1 },
    hvezda: { src: 'assets/den12/hvezda.png', e: '⭐', p: 3 },
    snehulak: { src: 'assets/den12/snehulak.png', e: '⛄', p: -2 }
  };
  const nacteno = gr ? Promise.all(Object.values(TYPY).map((t) => zkusObrazek(t.src)).concat(zkusObrazek('assets/den12/dira.png'))) : Promise.resolve();
  let score = 0, time = 25, running = false, token = 0;

  const holes = Array.from({ length: 9 }, (_, i) => {
    const h = el('div', gr ? 'hole hole-img' : 'hole');
    const m = el('button', 'mole');
    m.setAttribute('aria-label', 'Díra ve sněhu');
    m.onclick = () => hit(i);
    h.appendChild(m);
    holesEl.appendChild(h);
    return { h, m, up: false, type: null, token: 0 };
  });

  function hit(i) {
    const o = holes[i];
    if (!running || !o.up) return;
    o.up = false;
    o.h.classList.remove('up');
    o.h.classList.add('hit');
    ctx.timeout(() => o.h.classList.remove('hit'), 300);
    score = Math.max(0, score + o.type.p);
    sEl.textContent = score;
    floatText(stage, o.h, (o.type.p > 0 ? '+' : '−') + Math.abs(o.type.p), o.type.p > 0);
    if (o.type.p < 0) shakeEl(stage);
  }

  function popOne() {
    if (!running) return;
    const free = holes.filter((o) => !o.up);
    if (!free.length) return;
    const o = free[randInt(0, free.length - 1)];
    const r = Math.random();
    o.type = r < 0.1 ? TYPY.hvezda : r < (TEZKA ? 0.42 : 0.32) ? TYPY.snehulak : TYPY.skritek;
    o.m.innerHTML = sprite(o.type.src, o.type.e, gr);
    oziv(o.m);
    o.up = true;
    o.token = ++token;
    o.h.classList.add('up');
    const myToken = o.token;
    const stay = TEZKA ? Math.max(400, 780 - (25 - time) * 16) : Math.max(550, 1100 - (25 - time) * 22);
    ctx.timeout(() => {
      if (o.up && o.token === myToken) { o.up = false; o.h.classList.remove('up'); }
    }, stay);
  }

  function scheduler() {
    if (!running) return;
    popOne();
    if (Math.random() < (TEZKA ? 0.5 : 0.35)) ctx.timeout(popOne, 150);
    ctx.timeout(scheduler, TEZKA ? Math.max(330, 620 - (25 - time) * 12) : Math.max(420, 800 - (25 - time) * 14));
  }

  poNacteni(nacteno, ctx, () => countdown(msg, ctx, () => {
    running = true;
    scheduler();
    const tid = ctx.interval(() => {
      time--;
      tEl.textContent = time;
      if (time <= 0) {
        ctx.stopInterval(tid);
        running = false;
        holes.forEach((o) => { o.up = false; o.h.classList.remove('up'); });
        msg.innerHTML = '<span class="cd">Konec!</span>';
        // dokonalý hráč nasbírá kolem 50 bodů → 100 bodů v kalendáři jen za téměř bezchybnou hru
        ctx.timeout(() => konec(Math.round(score * 2.1)), 1000);
      }
    }, 1000);
  }));
}


/* =========================================================
   DEN 10 – NAJDI ROZDÍLY
   ========================================================= */
// Rozdíly v souřadnicích obrázku 1254 × 1254 px (x0, y0, x1, y1)
const ROZDILY = [
  [0, 130, 335, 745],      // barvy ozdob na stromečku
  [370, 215, 740, 390],    // punčochy na poličce
  [915, 60, 1115, 285],    // mašle na věnci
  [1135, 320, 1254, 540],  // šála sněhuláka
  [955, 845, 1105, 985],   // hrnek
  [825, 1020, 1105, 1190], // kočka
  [0, 1030, 200, 1254]     // dárek vlevo dole
];
function hraRozdily(body, ctx, konec) {
  const N = 1254, VSECH = ROZDILY.length;
  body.innerHTML = `
    <div class="hud"><span>Čas <b class="t">90</b> s</span><span>Nalezeno <b class="s">0</b> / ${VSECH}</span></div>
    <div class="rz-wrap">
      <div class="rz-pic"><img src="assets/rozdily_a.webp" alt="Obrázek 1" draggable="false"></div>
      <div class="rz-pic"><img src="assets/rozdily_b.webp" alt="Obrázek 2" draggable="false"></div>
      <div class="stage-msg"></div>
    </div>
    <p class="hint">Ťukni na rozdíl v kterémkoli obrázku. Špatné ťuknutí ubere 3 sekundy.</p>`;
  const wrap = body.querySelector('.rz-wrap');
  const msg = body.querySelector('.stage-msg');
  const tEl = body.querySelector('.t');
  const sEl = body.querySelector('.s');
  const pics = [...body.querySelectorAll('.rz-pic')];
  const nalezene = new Set();
  let time = 90, running = false, tid = null;

  function oznac(idx) {
    const [x0, y0, x1, y1] = ROZDILY[idx];
    pics.forEach((p) => {
      const m = el('div', 'rz-mark');
      m.style.left = (x0 / N * 100) + '%';
      m.style.top = (y0 / N * 100) + '%';
      m.style.width = ((x1 - x0) / N * 100) + '%';
      m.style.height = ((y1 - y0) / N * 100) + '%';
      p.appendChild(m);
    });
  }
  function vedle(p, fx, fy) {
    const x = el('span', 'rz-miss', '✗');
    x.style.left = (fx * 100) + '%';
    x.style.top = (fy * 100) + '%';
    p.appendChild(x);
    ctx.timeout(() => x.remove(), 700);
  }
  function hotovo() {
    running = false;
    if (tid) ctx.stopInterval(tid);
    msg.innerHTML = `<span class="cd">${nalezene.size === VSECH ? 'Všechny!' : 'Konec!'}</span>`;
    // 70 bodů za nalezené rozdíly, zbytek za rychlost (jen když najdeš všechny)
    const zaCas = nalezene.size === VSECH ? Math.round(30 * Math.max(0, time) / 90) : 0;
    ctx.timeout(() => konec(Math.round(nalezene.size / VSECH * 70) + zaCas), 1100);
  }
  pics.forEach((p) => {
    p.addEventListener('pointerdown', (e) => {
      if (!running) return;
      const r = p.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      const px = fx * N, py = fy * N, pad = 18;
      const idx = ROZDILY.findIndex(([x0, y0, x1, y1], k) =>
        !nalezene.has(k) && px >= x0 - pad && px <= x1 + pad && py >= y0 - pad && py <= y1 + pad);
      if (idx >= 0) {
        nalezene.add(idx);
        oznac(idx);
        sEl.textContent = nalezene.size;
        if (nalezene.size === VSECH) hotovo();
      } else if (!ROZDILY.some(([x0, y0, x1, y1]) => px >= x0 && px <= x1 && py >= y0 && py <= y1)) {
        // ťuknutí mimo všechny rozdíly (už nalezené se nepočítají jako chyba)
        vedle(p, fx, fy);
        time = Math.max(0, time - 3);
        tEl.textContent = time;
        shakeEl(p);
        if (time <= 0) hotovo();
      }
    });
  });

  // počkat, až se načtou oba obrázky, pak odpočet
  msg.innerHTML = '<span class="cd" style="font-size:1.2rem">Načítám obrázky…</span>';
  const imgs = [...body.querySelectorAll('img')];
  Promise.all(imgs.map((im) => im.complete && im.naturalWidth ? Promise.resolve(true)
    : new Promise((ok) => { im.onload = () => ok(true); im.onerror = () => ok(false); })))
    .then((v) => {
      if (!ctx.alive) return;
      if (v.includes(false)) { msg.innerHTML = '<span class="cd" style="font-size:1.1rem">Obrázky se nepodařilo načíst.</span>'; return; }
      countdown(msg, ctx, () => {
        running = true;
        tid = ctx.interval(() => {
          time--;
          tEl.textContent = Math.max(0, time);
          if (time <= 0 && running) hotovo();
        }, 1000);
      });
    });
}


/* =========================================================
   DEN 15 – VÁNOČNÍ PUZZLE (prohazování dílků)
   ========================================================= */
function hraPuzzle(body, ctx, konec) {
  const N = 4, VSECH = N * N, LIMIT = 120;
  const OBR = 'assets/puzzle15.webp';
  body.innerHTML = `
    <div class="hud"><span>Čas <b class="t">${LIMIT}</b> s</span><span>Tahy <b class="s">0</b></span></div>
    <div class="pz-wrap">
      <div class="pz-grid"></div>
      <div class="stage-msg"></div>
    </div>
    <div class="pz-nahled"><img src="${OBR}" alt="Náhled obrázku"><span>Takhle má obrázek vypadat</span></div>
    <p class="hint">Ťukni na dva dílky a prohodí se. Poskládej celý obrázek.</p>`;
  const grid = body.querySelector('.pz-grid');
  const msg = body.querySelector('.stage-msg');
  const tEl = body.querySelector('.t');
  const sEl = body.querySelector('.s');

  // poradi[pozice] = číslo dílku, který na pozici právě leží
  let poradi;
  do { poradi = shuffle([...Array(VSECH).keys()]); }
  while (poradi.filter((d, i) => d === i).length > 2);
  let vybrany = -1, tahy = 0, cas = 0, running = false, tid = null;

  const bunky = poradi.map(() => el('button', 'pz-tile'));
  bunky.forEach((b, pos) => {
    b.type = 'button';
    b.style.backgroundImage = `url("${OBR}")`;
    b.addEventListener('click', () => klik(pos));
    grid.appendChild(b);
  });
  function vykresli() {
    bunky.forEach((b, pos) => {
      const d = poradi[pos];
      b.style.backgroundPosition = `${(d % N) / (N - 1) * 100}% ${Math.floor(d / N) / (N - 1) * 100}%`;
      b.classList.toggle('ok', d === pos);
      b.classList.toggle('vybrany', pos === vybrany);
    });
  }
  const spravne = () => poradi.filter((d, i) => d === i).length;
  function klik(pos) {
    if (!running) return;
    if (vybrany < 0) { vybrany = pos; vykresli(); return; }
    if (vybrany === pos) { vybrany = -1; vykresli(); return; }
    [poradi[vybrany], poradi[pos]] = [poradi[pos], poradi[vybrany]];
    vybrany = -1;
    tahy++;
    sEl.textContent = tahy;
    vykresli();
    if (spravne() === VSECH) hotovo(true);
  }
  function hotovo(slozeno) {
    running = false;
    if (tid) ctx.stopInterval(tid);
    grid.classList.add(slozeno ? 'hotovo' : 'konec');
    msg.innerHTML = `<span class="cd">${slozeno ? 'Hotovo!' : 'Čas vypršel!'}</span>`;
    // složeno: 100 bodů do 25 s, pak ubývá, ale nejmíň 40; nesloženo: podle správných dílků (max 35)
    const body_ = slozeno ? clamp(Math.round(100 - Math.max(0, cas - 25)), 40, 100)
                          : Math.round(spravne() / VSECH * 35);
    ctx.timeout(() => konec(body_), 1400);
  }
  vykresli();

  msg.innerHTML = '<span class="cd" style="font-size:1.2rem">Načítám obrázek…</span>';
  const im = new Image();
  im.onload = () => {
    if (!ctx.alive) return;
    countdown(msg, ctx, () => {
      running = true;
      tid = ctx.interval(() => {
        cas++;
        tEl.textContent = Math.max(0, LIMIT - cas);
        if (cas >= LIMIT && running) hotovo(false);
      }, 1000);
    });
  };
  im.onerror = () => { msg.innerHTML = '<span class="cd" style="font-size:1.1rem">Obrázek se nepodařilo načíst.</span>'; };
  im.src = OBR;
}


/* =========================================================
   ADVENTNÍ NEDĚLE – PŘÍBĚH JEŽÍŠEK VS. SANTA + KVÍZ
   (česká odpověď = plné body, americká = polovina)
   ========================================================= */
function hraPribeh(body, ctx, konec, den) {
  const p = DNY[den].pribeh;
  const KDO = { v: '', j: 'Ježíšek', s: 'Santa', d: 'Duch Vánoc' };
  const svetla = (n, sviti) => p.svetla
    ? `<div class="pb-svetla">${Array.from({ length: n }, (_, k) => `<span class="${k < sviti ? 'on' : ''}"></span>`).join('')}</div>` : '';
  let i = 0, soucet = 0, sviti = 0, locked = false;

  /* Scéna po bublinách: klepnutí dopíše text, další klepnutí ukáže další bublinu */
  function scena(repliky, nadpis, tlacitko, hotovo, hlava = '') {
    body.innerHTML = `
      ${hlava}
      <div class="pb-scena">
        ${nadpis ? `<p class="pb-dil">${esc(nadpis)}</p>` : ''}
        <div class="pb-log"></div>
        <p class="pb-tap">Ťukni pro pokračování ▸</p>
      </div>`;
    body.scrollTop = 0;
    const stage = body.querySelector('.pb-scena');
    const log = body.querySelector('.pb-log');
    const tap = body.querySelector('.pb-tap');
    let r = 0, pise = null, cil = null, text = '';

    function dopis() {
      ctx.stopInterval(pise); pise = null;
      cil.textContent = text;
      tap.style.visibility = '';
    }
    function dalsi() {
      if (pise) { dopis(); return; }
      if (r >= repliky.length) return;
      log.querySelectorAll('.pb-bub').forEach((b) => b.classList.add('stara'));
      const [kdo, t] = repliky[r++];
      const bub = el('div', `pb-bub pb-${kdo}`,
        `${KDO[kdo] ? `<span class="pb-kdo">${KDO[kdo]}</span>` : ''}<p></p>`);
      log.appendChild(bub);
      cil = bub.querySelector('p'); text = t;
      let n = 0;
      tap.style.visibility = 'hidden';
      pise = ctx.interval(() => {
        n = Math.min(text.length, n + 1);
        cil.textContent = text.slice(0, n);
        if (n >= text.length) {
          dopis();
          if (r >= repliky.length) konecSceny();
        }
      }, 24);
      bub.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function konecSceny() {
      tap.remove();
      stage.onclick = null;
      const btn = el('button', 'btn btn-gold btn-block pb-dal', esc(tlacitko));
      btn.type = 'button';
      btn.onclick = hotovo;
      stage.after(btn);
      btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    stage.onclick = () => {
      if (pise) { dopis(); if (r >= repliky.length) konecSceny(); return; }
      dalsi();
    };
    dalsi();
  }

  function otazka() {
    const [text, ...moznosti] = p.otazky[i];
    const odpovedi = shuffle(moznosti.map(([t, b]) => ({ t, b })));
    body.innerHTML = `
      ${svetla(p.otazky.length, sviti)}
      <div class="progress"><div style="width:${(i / p.otazky.length) * 100}%"></div></div>
      <p class="q-count">Otázka ${i + 1} z ${p.otazky.length}</p>
      <h3 class="q-text">${esc(text)}</h3>
      <div class="answers"></div>
      <p class="pb-pozn"></p>`;
    body.scrollTop = 0;
    const wrap = body.querySelector('.answers');
    const pozn = body.querySelector('.pb-pozn');
    odpovedi.forEach((a, k) => {
      const b = el('button', 'answer', `<span class="answer-key">${'ABCDEF'[k]}</span><span>${esc(a.t)}</span>`);
      b.style.animationDelay = (k * 70) + 'ms';
      b.onclick = () => {
        if (locked) return;
        locked = true;
        soucet += a.b;
        const spravna = wrap.children[odpovedi.findIndex((x) => x.b === 1)];
        if (a.b === 1) {
          b.classList.add('right');
          sviti++;
          const sv = body.querySelectorAll('.pb-svetla span')[sviti - 1];
          if (sv) sv.classList.add('on');
        } else if (a.b > 0) {
          b.classList.add('half');
          spravna.classList.add('right');
          pozn.textContent = 'Tohle je americký zvyk, takže je za něj jen polovina bodů.';
        } else {
          b.classList.add('wrong');
          spravna.classList.add('right');
        }
        ctx.timeout(() => {
          locked = false;
          i++;
          if (i < p.otazky.length) otazka(); else zaver();
        }, a.b > 0 && a.b < 1 ? 2300 : 1200);
      };
      wrap.appendChild(b);
    });
  }
  function zaver() {
    const vysledek = soucet / p.otazky.length * 100;
    if (!p.zaver) { konec(vysledek); return; }
    scena(p.zaver, '', 'Dokončit', () => konec(vysledek), svetla(p.otazky.length, sviti));
  }
  scena(p.scena, '', 'Pomoct Ježíškovi', () => { i = 0; otazka(); });
}


/* =========================================================
   PŘIPRAVUJEME – místo pro hry, které ještě nejsou hotové
   ========================================================= */
/* =========================================================
   DEN 5 A 22 – JÍZDA NA SANÍCH
   rezim 'let'  (den 5):  sáně letí nocí, táhni nahoru/dolů, sbírej nadílku, vyhni se uhlí
   rezim 'skok' (den 22): sáně jedou po sněhu, ťukni = skok přes sněhuláky, sbírej hvězdy a dárky
   ========================================================= */
function hraSane(body, ctx, konec, rezim) {
  const LET = rezim === 'let';
  const CAS = LET ? 30 : 35;
  body.innerHTML = `
    <div class="hud"><span>Čas <b class="t">${CAS}</b> s</span>${LET ? '' : '<span>Životy <b class="z">❤❤❤</b></span>'}<span>${pix('darek2')} <b class="s">0</b></span></div>
    <div class="stage ${LET ? 'd3-stage d5-stage' : 'd12-stage'}"><canvas class="sane-cv"></canvas><div class="stage-msg"></div></div>
    <p class="hint">${LET ? 'Táhni prstem nahoru a dolů (na počítači šipkami). Sbírej nadílku, za uhlí je −2.' : 'Ťukni (na počítači mezerník) a sáně skočí. Přeskakuj sněhuláky, sbírej dárky a hvězdy.'}</p>`;
  const stage = body.querySelector('.stage');
  const msg = body.querySelector('.stage-msg');
  const tEl = body.querySelector('.t');
  const sEl = body.querySelector('.s');
  const zEl = body.querySelector('.z');
  const cv = body.querySelector('canvas');
  const g = cv.getContext('2d');
  const W = stage.clientWidth;
  const H = Math.round(Math.min(400, W * 0.95));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px'; cv.style.width = '100%';
  cv.style.touchAction = 'none';
  g.setTransform(dpr, 0, 0, dpr, 0, 0);

  // obrázky: vlastní grafika ze dne 3 a 12 + pixelové dárky
  const CESTY = {
    sane: 'assets/den03/sane.png', darek: 'assets/den03/darek.png', bonbon: 'assets/den03/bonbon.png',
    pernicek: 'assets/den03/pernicek.png', hvezda3: 'assets/den03/hvezda.png', uhli: 'assets/den03/uhli.png',
    snehulak: 'assets/den12/snehulak.png', hvezda12: 'assets/den12/hvezda.png'
  };
  const obr = {};
  ['darek1', 'darek2', 'darek3', 'cukrovi_hul'].forEach((n) => { const im = new Image(); im.src = PIX[n]; obr[n] = im; });
  const nacteno = Promise.all(Object.entries(CESTY).map(async ([n, c]) => {
    const src = await zkusObrazek(c);
    if (!src) return;
    const im = new Image(); im.src = src;
    try { await im.decode(); } catch (e) { /* nevadí */ }
    obr[n] = im;
  }));
  function kresli(n, emoji, x, y, h) {
    const im = obr[n];
    if (im && im.complete && im.naturalWidth) {
      let w = h * im.naturalWidth / im.naturalHeight;
      g.imageSmoothingEnabled = false;
      g.drawImage(im, Math.round(x - w / 2), Math.round(y - h / 2), Math.round(w), Math.round(h));
      g.imageSmoothingEnabled = true;
      return w;
    }
    g.font = Math.round(h * 0.9) + 'px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(emoji, x, y);
    return h;
  }

  const ZEM = H - 34;                 // úroveň sněhu (skok)
  const hrac = { x: W * 0.22, y: LET ? H / 2 : ZEM - 16, vy: 0, cil: H / 2, naZemi: true, nezr: 0 };
  const veci = [], floats = [];
  const vlocky = Array.from({ length: 36 }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(0.8, 2.2), v: rand(0.4, 1) }));
  const hrbolky = Array.from({ length: 14 }, (_, i) => ({ x: i * (W / 12), r: rand(10, 26) }));
  let score = 0, cas = CAS, bezi = false, spawnT = 0.6, rychlost = LET ? 170 : 210, zivoty = 3, konecHry = false;
  const klavesy = {};

  const DOBRE_LET = [
    { n: 'darek', e: '🎁', p: 1, w: 5, var: ['darek', 'darek1', 'darek2', 'darek3'] },
    { n: 'bonbon', e: '🍬', p: 1, w: 3, var: ['bonbon', 'cukrovi_hul'] },
    { n: 'pernicek', e: '🍪', p: 1, w: 3 },
    { n: 'hvezda3', e: '⭐', p: 3, w: 1 },
    { n: 'uhli', e: '🪨', p: -2, w: 4 }
  ];
  const vyber = (seznam) => {
    let r = Math.random() * seznam.reduce((s, t) => s + t.w, 0);
    for (const t of seznam) { if ((r -= t.w) < 0) return t; }
    return seznam[0];
  };

  function spawn() {
    if (LET) {
      const t = vyber(DOBRE_LET);
      const n = t.var ? t.var[randInt(0, t.var.length - 1)] : t.n;
      veci.push({ t, n, x: W + 30, y: rand(34, H - 34), h: t.p < 0 ? 30 : 34, bob: rand(0, 6) });
    } else {
      const r = Math.random();
      if (r < 0.62) {
        veci.push({ t: { p: 'X', e: '⛄' }, n: 'snehulak', x: W + 30, y: ZEM - 22, h: 50, prekazka: true });
        if (Math.random() < 0.55) veci.push({ t: { p: 3, e: '⭐' }, n: 'hvezda12', x: W + 30, y: ZEM - 118, h: 30 });
      } else {
        const k = ['darek1', 'darek2', 'darek3'][randInt(0, 2)];
        veci.push({ t: { p: 1, e: '🎁' }, n: k, x: W + 30, y: ZEM - (Math.random() < 0.5 ? 18 : 70), h: 30 });
        if (Math.random() < 0.5) veci.push({ t: { p: 1, e: '🎁' }, n: k, x: W + 70, y: ZEM - 18, h: 30 });
      }
    }
  }

  // ovládání
  const nastavY = (clientY) => {
    const r = cv.getBoundingClientRect();
    hrac.cil = clamp((clientY - r.top) * (H / r.height), 26, H - 26);
  };
  const skok = () => { if (bezi && hrac.naZemi) { hrac.vy = -560; hrac.naZemi = false; } };
  cv.addEventListener('pointerdown', (e) => {
    if (LET) { nastavY(e.clientY); try { cv.setPointerCapture(e.pointerId); } catch (err) { /* nic */ } } else skok();
  });
  cv.addEventListener('pointermove', (e) => { if (LET && (e.pointerType === 'mouse' || e.buttons)) nastavY(e.clientY); });
  const kd = (e) => {
    if (['ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
    klavesy[e.key] = true;
    if (!LET && (e.key === ' ' || e.key === 'ArrowUp')) skok();
  };
  const ku = (e) => { klavesy[e.key] = false; };
  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);
  ctx.onDispose(() => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });

  function plovak(x, y, text, dobre) { floats.push({ x, y, text, c: dobre ? '#ffd23f' : '#ff6b6b', life: 0.8 }); }

  function update(dt) {
    for (const f of vlocky) { f.x -= rychlost * f.v * 0.25 * dt; f.y += 18 * f.v * dt; if (f.x < -4) f.x = W + 4; if (f.y > H) f.y = -4; }
    for (let i = floats.length - 1; i >= 0; i--) { floats[i].y -= 40 * dt; if ((floats[i].life -= dt) <= 0) floats.splice(i, 1); }
    if (!bezi) return;
    rychlost += (LET ? 3 : 4) * dt;
    if (LET) {
      if (klavesy.ArrowUp) hrac.cil = Math.max(26, hrac.cil - 300 * dt);
      if (klavesy.ArrowDown) hrac.cil = Math.min(H - 26, hrac.cil + 300 * dt);
      hrac.y += (hrac.cil - hrac.y) * Math.min(1, dt * 9);
    } else {
      hrac.vy += 1500 * dt; hrac.y += hrac.vy * dt;
      if (hrac.y >= ZEM - 16) { hrac.y = ZEM - 16; hrac.vy = 0; hrac.naZemi = true; }
      for (const b of hrbolky) { b.x -= rychlost * dt; if (b.x < -40) b.x += W + 80; }
    }
    hrac.nezr = Math.max(0, hrac.nezr - dt);
    spawnT -= dt;
    if (spawnT <= 0) { spawn(); spawnT = LET ? rand(0.42, 0.7) : rand(1.0, 1.6) * 210 / rychlost * 1.15; }
    for (let i = veci.length - 1; i >= 0; i--) {
      const v = veci[i];
      v.x -= rychlost * dt;
      if (LET) v.y += Math.sin(performance.now() / 300 + v.bob) * 12 * dt;
      if (v.x < -50) { veci.splice(i, 1); continue; }
      const dx = Math.abs(v.x - hrac.x), dy = Math.abs(v.y - hrac.y);
      if (v.prekazka) {
        if (dx < 26 && dy < 26 && hrac.nezr <= 0) {
          zivoty--; hrac.nezr = 1.2;
          zEl.textContent = '❤'.repeat(Math.max(0, zivoty)) || '–';
          plovak(hrac.x, hrac.y - 30, 'Au!', false);
          shakeEl(stage);
          if (zivoty <= 0) { konecHry = true; dokonci(); return; }
        }
      } else if (dx < 34 && dy < 28) {
        veci.splice(i, 1);
        score = Math.max(0, score + v.t.p);
        sEl.textContent = score;
        plovak(v.x, v.y, (v.t.p > 0 ? '+' : '') + v.t.p, v.t.p > 0);
        if (v.t.p < 0) shakeEl(stage);
      }
    }
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.75)';
    for (const f of vlocky) { g.beginPath(); g.arc(f.x, f.y, f.r, 0, Math.PI * 2); g.fill(); }
    if (!LET) {
      g.fillStyle = '#f4f9ff';
      g.fillRect(0, ZEM, W, H - ZEM);
      g.fillStyle = '#dbe9f6';
      for (const b of hrbolky) { g.beginPath(); g.ellipse(b.x, ZEM + 2, b.r, 5, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#b9d2ea'; g.fillRect(0, ZEM, W, 2);
    }
    for (const v of veci) kresli(v.n, v.t.e, v.x, v.y, v.h);
    if (!(hrac.nezr > 0 && Math.floor(hrac.nezr * 10) % 2)) {
      g.save();
      g.translate(hrac.x, hrac.y);
      g.rotate(LET ? clamp((hrac.cil - hrac.y) / 300, -0.25, 0.25) : (hrac.naZemi ? 0.06 : clamp(hrac.vy / 1800, -0.3, 0.3)));
      kresli('sane', '🛷', 0, 0, 40);
      g.restore();
    }
    g.font = '900 20px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const f of floats) { g.globalAlpha = Math.max(0, f.life / 0.8); g.fillStyle = f.c; g.fillText(f.text, f.x, f.y); }
    g.globalAlpha = 1;
  }

  function dokonci() {
    if (!bezi) return;
    bezi = false;
    msg.innerHTML = `<span class="cd">${konecHry ? 'Bum!' : 'Konec!'}</span>`;
    const body100 = LET ? score * 2.4 : score * 2.5;
    ctx.timeout(() => konec(clamp(Math.round(body100), 0, 100)), 1100);
  }

  ctx.loop((dt) => { update(dt); draw(); });
  poNacteni(nacteno, ctx, () => countdown(msg, ctx, () => {
    bezi = true;
    const tid = ctx.interval(() => {
      if (!bezi) { ctx.stopInterval(tid); return; }
      cas--; tEl.textContent = cas;
      if (cas <= 0) { ctx.stopInterval(tid); dokonci(); }
    }, 1000);
  }));
}
function hraMikulas(body, ctx, konec) { hraSane(body, ctx, konec, 'let'); }
function hraSankovani(body, ctx, konec) { hraSane(body, ctx, konec, 'skok'); }


/* =========================================================
   DEN 17 – PEČEME CUKROVÍ (zapamatuj si pořadí surovin)
   ========================================================= */
function hraCukrovi(body, ctx, konec) {
  const SUROVINY = [
    { id: 'mouka', nazev: 'Mouka' }, { id: 'maslo', nazev: 'Máslo' }, { id: 'cukr', nazev: 'Cukr' },
    { id: 'vejce', nazev: 'Vejce' }, { id: 'orechy', nazev: 'Ořechy' }, { id: 'skorice', nazev: 'Skořice' }
  ];
  const START = 3, CIL = 10;
  body.innerHTML = `
    <div class="hud"><span>Řada <b class="s">${START}</b></span><span>Životy <b class="z">❤❤</b></span></div>
    <div class="stage ck-stage">
      <div class="ck-pole"></div>
      <div class="ck-info"></div>
      <div class="stage-msg"></div>
    </div>
    <p class="hint">Suroviny se rozsvítí v určitém pořadí. Zapamatuj si ho a pak na ně ťukej ve stejném pořadí.</p>`;
  const pole = body.querySelector('.ck-pole');
  const info = body.querySelector('.ck-info');
  const msg = body.querySelector('.stage-msg');
  const sEl = body.querySelector('.s');
  const zEl = body.querySelector('.z');
  const dlazdice = SUROVINY.map((s, i) => {
    const b = el('button', 'ck-sur', `<img class="ck-stin" src="assets/den17/${s.id}_stin.webp" alt="" draggable="false"><img class="ck-barva" src="assets/den17/${s.id}.webp" alt="" draggable="false">`);
    b.type = 'button';
    b.setAttribute('aria-label', s.nazev);
    b.onclick = () => tuk(i);
    pole.appendChild(b);
    return b;
  });

  let rada = [], krok = 0, hraje = false, zivoty = 2, nejlepsi = 0;
  const body100 = () => Math.round(clamp((nejlepsi - (START - 1)) / (CIL - START + 1), 0, 1) * 100);

  function rozsvit(i, ms) {
    const b = dlazdice[i];
    b.classList.add('on');
    ctx.timeout(() => b.classList.remove('on'), ms);
  }
  function prehraj() {
    hraje = false;
    krok = 0;
    sEl.textContent = rada.length;
    info.textContent = 'Dívej se…';
    pole.classList.add('ceka');
    const zap = Math.max(380, 650 - rada.length * 30), mezera = 220;
    rada.forEach((idx, k) => ctx.timeout(() => rozsvit(idx, zap), 500 + k * (zap + mezera)));
    ctx.timeout(() => {
      hraje = true;
      pole.classList.remove('ceka');
      info.textContent = 'Tvoje řada!';
    }, 500 + rada.length * (zap + mezera));
  }
  function konecHry() {
    hraje = false;
    pole.classList.add('ceka');
    msg.innerHTML = `<span class="cd">${nejlepsi >= CIL ? 'Mistr cukrář!' : 'Konec!'}</span>`;
    ctx.timeout(() => konec(body100()), 1300);
  }
  function tuk(i) {
    if (!hraje) return;
    rozsvit(i, 260);
    if (i === rada[krok]) {
      krok++;
      if (krok === rada.length) {
        hraje = false;
        nejlepsi = rada.length;
        info.textContent = 'Správně!';
        floatText(pole, dlazdice[i], '✓', true);
        if (rada.length >= CIL) { ctx.timeout(konecHry, 600); return; }
        rada.push(randInt(0, SUROVINY.length - 1));
        ctx.timeout(prehraj, 900);
      }
    } else {
      hraje = false;
      zivoty--;
      zEl.textContent = '❤'.repeat(zivoty) || '–';
      dlazdice[i].classList.add('spatne');
      ctx.timeout(() => dlazdice[i].classList.remove('spatne'), 500);
      shakeEl(pole);
      if (zivoty <= 0) { ctx.timeout(konecHry, 600); return; }
      info.textContent = 'Vedle! Ještě jednou…';
      ctx.timeout(prehraj, 1300);
    }
  }
  rada = Array.from({ length: START }, () => randInt(0, SUROVINY.length - 1));
  pole.classList.add('ceka');
  const nacteno = Promise.all(SUROVINY.flatMap((x) => [zkusObrazek(`assets/den17/${x.id}.webp`), zkusObrazek(`assets/den17/${x.id}_stin.webp`)]));
  poNacteni(nacteno, ctx, () => countdown(msg, ctx, prehraj));
}

function hraPripravujeme(body, ctx, konec, den) {
  const info = DNY[den];
  body.innerHTML = `
    <div class="pripravujeme">
      <div class="pripravujeme-ikona">${info.nevymysleno ? '💡' : '🚧'}</div>
      <p><b>${esc(info.nazev)}</b>: ${info.nevymysleno ? 'tady zatím nic není, chystá se překvapení.' : 'hra se teprve připravuje.'}</p>
      ${NASTAVENI.TESTOVACI_REZIM ? '<button class="btn btn-gold btn-block" id="testBody">Vyzkoušet: připsat náhodné body</button>' : '<p class="muted">Zkus to prosím později.</p>'}
    </div>`;
  const b = body.querySelector('#testBody');
  if (b) b.onclick = () => konec(randInt(20, 100));
}


window.HRY = {
  kviz: hraKviz,
  pexeso: hraPexeso,
  darky: hraDarky,
  koulovacka: hraKoulovacka,
  skritci: hraSkritci,
  rozdily: hraRozdily,
  puzzle: hraPuzzle,
  pribeh: hraPribeh,
  cukrovi: hraCukrovi,
  mikulas: hraMikulas,
  sankovani: hraSankovani,
  pripravujeme: hraPripravujeme
};
