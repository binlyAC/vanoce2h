'use strict';
/* =========================================================
   APLIKACE – kalendář, účty, okna, stupně vítězů
   (pomocné funkce shuffle, el, esc… jsou v hry.js)
   ========================================================= */

const $ = (id) => document.getElementById(id);

let uzivatel = null;    // přihlášený hráč
let vysledky = {};      // { den: { body } }
let current = null;     // otevřené okénko { den, ctx }
let busy = false;

/* ===== DATUM ===== */
function dnesPraha() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
  const g = (t) => +p.find((x) => x.type === t).value;
  return { y: g('year'), m: g('month'), d: g('day') };
}
function datumText(t) { return `${t.y}-${String(t.m).padStart(2, '0')}-${String(t.d).padStart(2, '0')}`; }
// teď v Praze jako text „2026-12-25T12:00“ (dá se porovnávat s NASTAVENI.VYSLEDKY_OD)
function casPrahaText() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t) => p.find((x) => x.type === t).value;
  return `${g('year')}-${g('month')}-${g('day')}T${g('hour')}:${g('minute')}`;
}

function jeOdemceno(den) {
  if (NASTAVENI.TESTOVACI_REZIM) return true;
  const t = dnesPraha();
  return t.y > NASTAVENI.ROK || (t.y === NASTAVENI.ROK && t.m === 12 && t.d >= den);
}

const jeNahledVysledku = () => location.hash === '#vysledky';
function jeCasVysledku() {
  if (jeNahledVysledku()) return true;
  return casPrahaText() >= NASTAVENI.VYSLEDKY_OD;
}
// soutěž skončila (po 24. 12.), ale výsledky se ještě nevyhlásily
function jePoSoutezi() {
  return datumText(dnesPraha()) > `${NASTAVENI.ROK}-12-24`;
}

/* ===== KALENDÁŘ ===== */
const ROZLOZENI = [7, 24, 3, 15, 10, 1, 19, 6, 13, 22, 4, 17, 9, 12, 21, 2, 16, 11, 20, 5, 23, 14, 8, 18];
const VELIKOSTI = { 24: 'big', 6: 'wide', 13: 'wide', 20: 'wide', 1: 'tall', 15: 'tall' };
const BARVY = ['c1', 'c2', 'c3', 'c4', 'c5'];
const DEKORACE = ['❄', '✦', '❅', '★'];
const dd = (den) => String(den).padStart(2, '0');
// barva čísla v bílém kolečku na dvířkách od grafika (bez barvy = bílé číslo)
const BARVY_CISEL = { 1: '#3158a7', 2: '#7f3158', 3: '#7f1d31', 4: '#a73131', 5: '#a73131', 6: '#3158a7', 8: '#a73131', 9: '#a73131', 10: '#a73131', 11: '#a73131', 12: '#3158a7', 13: '#1d7f58', 14: '#a73131', 17: '#1d7f58', 18: '#6c3144', 19: '#1d7f58', 20: '#a73131', 21: '#7f3158', 22: '#3158a7', 23: '#1d7f58' };

// co u okénka ještě chybí (jen pro náhled)
function stavDne(den) {
  if (!NASTAVENI.OZNACIT_CO_CHYBI) return null;
  const i = DNY[den];
  if (i.nevymysleno) return { znak: '💡', text: 'Zatím nevymyšleno', cls: 'st-idea' };
  if (i.typ === 'pripravujeme') return { znak: '🚧', text: 'Hra se připravuje', cls: 'st-build' };
  if (i.typ === 'kviz' && !(i.otazky && i.otazky.length)) return { znak: '❓', text: 'Čeká na otázky', cls: 'st-quiz' };
  return null;
}

function postavKalendar() {
  const cal = $('calendar');
  cal.innerHTML = '';
  ROZLOZENI.forEach((den, i) => {
    const info = DNY[den];
    const cell = el('button', `cell ${BARVY[(den * 7) % BARVY.length]} ${VELIKOSTI[den] || ''}`);
    cell.dataset.day = den;
    cell.style.setProperty('--i', i);
    cell.setAttribute('aria-label', `Okénko ${den}`);
    cell.innerHTML = `
      <div class="inside"><span class="inside-icon">${pix(pixDne(den))}</span><span class="inside-label"></span></div>
      <div class="door">
        <span class="deco">${DEKORACE[den % DEKORACE.length]}</span>
        <span class="num">${den}</span>
        ${den === 24 ? `<span class="bow">${pix('darek2')}</span>` : '<span class="knob"></span>'}
        <span class="lock">${pix('zamek')}</span>
        ${stavDne(den) ? `<span class="status-sticker ${stavDne(den).cls}" title="${stavDne(den).text}">${stavDne(den).znak}</span>` : ''}
      </div>`;
    cell.addEventListener('click', () => klikNaOkenko(den, cell));
    cal.appendChild(cell);
  });
  obnovOkenka();
  if (NASTAVENI.GRAFIKA.policka) nactiGrafikuPolicek();
}

// hotová dvířka a vnitřky od grafika (když chybí, zůstane náhradní vzhled)
function nactiGrafikuPolicek() {
  document.querySelectorAll('.cell').forEach(async (cell) => {
    const den = dd(cell.dataset.day);
    const dvirka = await zkusObrazek(`assets/policka/den${den}_dvirka`);
    if (dvirka) {
      const d = cell.querySelector('.door');
      d.style.backgroundImage = `url("${dvirka}")`;
      d.classList.add('has-img');
      if (BARVY_CISEL[+den]) d.style.setProperty('--numc', BARVY_CISEL[+den]);
      else d.classList.add('num-svetle');
    }
    const vnitrek = await zkusObrazek(`assets/policka/den${den}_vnitrek`);
    if (vnitrek) {
      const v = cell.querySelector('.inside');
      v.style.backgroundImage = `url("${vnitrek}")`;
      v.classList.add('has-img');
    }
  });
}

function obnovOkenka() {
  document.querySelectorAll('.cell').forEach((cell) => {
    const den = +cell.dataset.day;
    const rec = vysledky[den];
    cell.classList.toggle('done', !!rec);
    cell.classList.toggle('locked', !jeOdemceno(den));
    cell.querySelector('.inside-label').textContent = rec ? `${rec.body} b.` : '';
  });
}

function klikNaOkenko(den, cell) {
  if (!uzivatel) { ukazPrihlaseni(); return; }
  if (busy) return;
  if (!jeOdemceno(den)) {
    shakeEl(cell);
    toast(`Okénko ${den} se otevře ${den}. prosince`);
    return;
  }
  busy = true;
  cell.classList.add('open');
  setTimeout(() => { busy = false; otevriOkenko(den); }, 650);
}

/* ===== OKNO S HROU ===== */
function otevriOkenko(den) {
  const info = DNY[den];
  current = { den, ctx: null };
  $('gameDay').textContent = den;
  $('gameType').textContent = `${den}. prosince · ${info.typ === 'kviz' ? 'kvíz' : 'hra'}`;
  $('gameTitle').textContent = info.nazev;
  ukazUvod();
  showOverlay('gameOverlay');
}

// popisy těžších verzí her (den má v obsah.js tezsi: true)
const POPISY_TEZSI = {
  koulovacka: 'Těžší verze střelnice: dárky jsou menší a po chvíli zmizí. Zásah +10, prázdná rána −5. Máš 30 sekund.',
  skritci: 'Skřítci jsou zpátky a jsou rychlejší! Ťukej na ně, než zalezou, a sněhuláky nech být. Máš 25 sekund.'
};
const POPISY = {
  kviz: 'Odpověz na 5 otázek. Za každou správnou odpověď získáš 20 bodů.',
  pexeso: 'Najdi všechny dvojice karet. Čím méně tahů, tím víc bodů.',
  darky: 'Pohybuj saněmi a chytej padající dárky. Pozor na uhlí! Máš 25 sekund.',
  koulovacka: 'Ťukej na dárky a trefuj je sněhovými koulemi. Zásah +10, prázdná rána −5. Máš 30 sekund.',
  mikulas: 'Pomoz Mikulášovi rozvézt nadílku. Veď sáně nočním nebem, sbírej dárky a sladkosti a vyhýbej se uhlí. Máš 30 sekund.',
  sankovani: 'Jedeš na saních po zasněžené pláni. Ťuknutím skáčeš přes sněhuláky a sbíráš dárky a hvězdy. Máš 3 životy a 35 sekund.',
  skritci: 'Ťukej na skřítky, kteří vykukují ze sněhu. Sněhuláky nech být! Máš 25 sekund.',
  rozdily: 'Najdi 7 rozdílů mezi dvěma obrázky. Máš 90 sekund. Body dostaneš za každý nalezený rozdíl, a když najdeš všechny, ještě navíc za rychlost.',
  puzzle: 'Obrázek je rozstříhaný na 16 dílků. Ťukáním na dva dílky je prohazuj a poskládej obrázek. Čím rychleji, tím víc bodů. Máš 2 minuty.',
  cukrovi: 'Suroviny na cukroví se rozsvítí jedna po druhé. Zapamatuj si pořadí a zopakuj ho ťukáním. Každé kolo přibude jedna surovina. Máš dva životy a plný počet bodů dostaneš za 10 surovin v řadě.',
  pribeh: 'Vánoční příběh na pokračování: Ježíšek se Santou hledají ztracený seznam dárků. Projdi si další díl a pomoz Ježíškovi s otázkami. Česká odpověď je za plné body, americká za polovinu.'
};

function poznamkaNahledu(info) {
  if (!NASTAVENI.OZNACIT_CO_CHYBI) return '';
  if (info.nevymysleno) return '<p class="intro-note st-idea">💡 Na tohle okénko zatím nic není vymyšlené. Bude tu větší hra nebo příběh.</p>';
  if (info.typ === 'pripravujeme') return '<p class="intro-note st-build">🚧 Tahle hra se teprve programuje a čeká na grafiku.</p>';
  if (info.typ === 'kviz' && !(info.otazky && info.otazky.length)) return '<p class="intro-note st-quiz">❓ Otázky pro tenhle den se ještě píšou. Zatím tu jsou ukázkové.</p>';
  if (info.cekaGrafika) return '<p class="intro-note st-art">🎨 Hra funguje, jen obrázky v ní jsou zatím náhradní. Čeká se na grafiku.</p>';
  return '';
}

function ukazUvod() {
  const { den } = current;
  const info = DNY[den];
  const klic = info.typ === 'hra' ? info.hra : info.typ;
  const popis = info.typ === 'pripravujeme'
    ? (info.nevymysleno ? 'Překvapení se teprve chystá.' : info.popis || '')
    : (info.tezsi && POPISY_TEZSI[klic]) || POPISY[klic];
  const rec = vysledky[den];
  const neulozeno = !rec ? neulozeneBody(den) : null;
  if (neulozeno !== null && !NASTAVENI.HRAT_ZNOVU) {
    // hra je dohraná, jen se výsledek ještě neuložil → nabídnout uložení, ne nové hraní
    current.faze = 'vysledek';
    $('gameBody').innerHTML = `
      <div class="intro">
        <div class="intro-icon">${pix(pixDne(den))}</div>
        <p class="intro-desc">Tohle okénko už máš dohrané za <b>${bodu(neulozeno)}</b>, jen se výsledek ještě neuložil.</p>
        <p class="result-total" id="resultTotal"><button class="btn btn-gold btn-block" id="ulozZnovuBtn">Uložit výsledek</button></p>
      </div>`;
    $('ulozZnovuBtn').onclick = () => ulozAZobraz(den, neulozeno);
    return;
  }
  const muzeHrat = !rec || NASTAVENI.HRAT_ZNOVU;
  current.faze = 'uvod';
  $('gameBody').innerHTML = `
    <div class="intro">
      <div class="intro-icon">${pix(pixDne(den))}</div>
      <p class="intro-desc">${popis}</p>
      ${poznamkaNahledu(info)}
      ${rec ? `<p class="intro-best">Tvůj výsledek: <b>${bodu(rec.body)}</b></p>` : ''}
      <button class="btn btn-gold btn-block ${muzeHrat ? 'pulse' : ''}" id="playBtn" ${muzeHrat ? '' : 'disabled'}>
        ${rec ? (NASTAVENI.HRAT_ZNOVU ? 'Hrát znovu ↻' : 'Už odehráno ✓') : 'Hrát ▶'}
      </button>
      ${!rec && !NASTAVENI.HRAT_ZNOVU ? '<p class="one-try">Máš jen jeden pokus. Když hru v půlce zavřeš, uloží se s 0 body.</p>' : ''}
    </div>`;
  if (muzeHrat) $('playBtn').onclick = spustHru;
}

function spustHru() {
  zrusHru();
  const ctx = makeCtx();
  current.ctx = ctx;
  current.faze = 'hra';
  if (!NASTAVENI.HRAT_ZNOVU) oznacRozehrano(current.den, true);
  const body = $('gameBody');
  body.innerHTML = '';
  const info = DNY[current.den];
  const fn = info.typ === 'hra' ? HRY[info.hra] : HRY[info.typ];
  let hotovo = false;
  fn(body, ctx, (b) => {
    if (hotovo || !ctx.alive) return;
    hotovo = true;
    dokonciHru(Math.round(clamp(b, 0, 100)));
  }, current.den);
}

function zrusHru() {
  if (current && current.ctx) { current.ctx.dispose(); current.ctx = null; }
}

async function dokonciHru(body) {
  const { den } = current;
  current.faze = 'vysledek';
  const zprava = body >= 90 ? 'Fantastické!' : body >= 60 ? 'Skvělá práce!' : body >= 30 ? 'Dobrý výkon!' : 'Nevadí, příště to vyjde!';
  const obrazek = body >= 90 ? 'darek2' : body >= 60 ? 'darek1' : body >= 30 ? 'cukrovi_hul' : 'ponozka';
  // výsledek si hned zapamatujeme v telefonu – kdyby se uložení nepovedlo, zkusí se znovu se stejnými body
  oznacRozehrano(den, true, body);
  $('gameBody').innerHTML = `
    <div class="result">
      <div class="result-pix">${pix(obrazek)}</div>
      <p class="result-msg">${zprava}</p>
      <div class="result-points"><span id="resultNum">0</span><small>${slovoBody(body)}</small></div>
      <p class="result-total" id="resultTotal">Ukládám…</p>
      <div class="result-actions">
        ${NASTAVENI.HRAT_ZNOVU ? '<button class="btn btn-ghost" id="againBtn">Hrát znovu ↻</button>' : ''}
        <button class="btn btn-gold" id="backBtn">Zpět do kalendáře</button>
      </div>
    </div>`;
  $('backBtn').onclick = zavriOkenko;
  const again = $('againBtn');
  if (again) again.onclick = spustHru;
  try {
    countUp($('resultNum'), 0, body, 900);
    if (body > 0) confetti();
  } catch (e) { $('resultNum').textContent = body; }
  await ulozAZobraz(den, body);
}

// uloží výsledek a ukáže celkové skóre; při chybě nabídne další pokus
const ukladani = {};
async function ulozAZobraz(den, body) {
  // píšeme jen do okna stejného dne (mezitím mohl hráč otevřít jiné okénko)
  const vypis = () => (current && current.den === den ? $('resultTotal') : null);
  if (vypis()) vypis().textContent = 'Ukládám…';
  try {
    if (!ukladani[den]) ukladani[den] = DB.ulozVysledek(den, body).finally(() => { delete ukladani[den]; });
    const ulozeno = await ukladani[den];
    oznacRozehrano(den, false);
    vysledky[den] = { body: ulozeno.body };
    obnovOkenka();
    aktualizujSkore();
    if (vypis()) vypis().innerHTML = `Uloženo ✓ · Celkem máš <b>${celkem()}</b> ${slovoBody(celkem())}`;
    return true;
  } catch (e) {
    if (vysledky[den]) {
      if (vypis()) vypis().innerHTML = `Uloženo ✓ · Celkem máš <b>${celkem()}</b> ${slovoBody(celkem())}`;
      return true;
    }
    if (vypis()) {
      vypis().innerHTML = `<span class="form-error">Výsledek se zatím nepodařilo uložit. Zkontroluj internet a zkus to znovu.</span>
        <button class="btn btn-gold btn-block" id="ulozZnovuBtn" style="margin-top:10px">Uložit výsledek</button>`;
      $('ulozZnovuBtn').onclick = () => ulozAZobraz(den, body);
    }
    return false;
  }
}

// rozehraná hra se pamatuje i po zavření stránky – nejde ji tak zkusit znovu
// záznam je {den, body}: body = null znamená hru přerušenou v půlce (uloží se 0),
// číslo znamená dohranou hru, jejíž výsledek se ještě nepodařilo uložit
const klicRozehrano = () => 'vanoce2h_rozehrano_' + (uzivatel ? uzivatel.id : '');
function nactiRozehrano() {
  try {
    const s = JSON.parse(localStorage.getItem(klicRozehrano())) || [];
    return s.map((x) => (typeof x === 'object' && x) ? x : { den: Number(x), body: null });
  } catch (e) { return []; }
}
function oznacRozehrano(den, ano, body) {
  const seznam = nactiRozehrano().filter((x) => x.den !== den);
  if (ano) seznam.push({ den, body: body === undefined ? null : body });
  try { localStorage.setItem(klicRozehrano(), JSON.stringify(seznam)); } catch (e) { /* nic */ }
}
const neulozeneBody = (den) => { const z = nactiRozehrano().find((x) => x.den === den); return z && z.body !== null ? z.body : null; };
async function dokonciRozehrane() {
  for (const { den, body } of nactiRozehrano()) {
    if (vysledky[den]) { oznacRozehrano(den, false); continue; }
    try {
      const u = await DB.ulozVysledek(den, body === null ? 0 : body);
      vysledky[den] = { body: u.body };
      oznacRozehrano(den, false);
    } catch (e) {
      // dohraná hra zůstane v seznamu a zkusí se uložit příště; přerušená se zahodí
      if (body === null) oznacRozehrano(den, false);
    }
  }
}

function pozadejZavreni() {
  if (current && current.faze === 'hra' && !NASTAVENI.HRAT_ZNOVU) {
    $('leaveConfirm').classList.add('show');
    return;
  }
  zavriOkenko();
}

async function vzdatHru() {
  $('leaveConfirm').classList.remove('show');
  if (!current) return;
  const { den } = current;
  zrusHru();
  current.faze = 'vysledek';
  try {
    const u = await DB.ulozVysledek(den, 0);
    vysledky[den] = { body: u.body };
  } catch (e) { /* nic */ }
  oznacRozehrano(den, false);
  obnovOkenka();
  aktualizujSkore();
  zavriOkenko();
}

function zavriOkenko() {
  $('leaveConfirm').classList.remove('show');
  zrusHru();
  hideOverlay('gameOverlay');
  if (current) {
    const cell = document.querySelector(`.cell[data-day="${current.den}"]`);
    if (cell) cell.classList.remove('open');
  }
  current = null;
}

/* ===== ÚČTY ===== */
let rezimFormulare = 'registrace';

function ukazPrihlaseni(rezim) {
  if (rezim) rezimFormulare = rezim;
  const reg = rezimFormulare === 'registrace';
  $('authTitle').textContent = reg ? 'Vítej v adventu!' : 'Vítej zpátky!';
  $('authSub').textContent = reg ? 'Zaregistruj se a hraj o ceny.' : 'Přihlas se a pokračuj ve hře.';
  document.querySelectorAll('.jen-registrace').forEach((x) => x.classList.toggle('hidden', !reg));
  $('regJmeno').required = reg;
  $('regPrijmeni').required = reg;
  $('regSouhlas').required = reg;
  $('regHeslo').autocomplete = reg ? 'new-password' : 'current-password';
  $('authSubmit').textContent = reg ? 'Zaregistrovat a hrát' : 'Přihlásit se';
  $('authSwitch').innerHTML = reg ? 'Už máš účet? <b>Přihlas se</b>' : 'Ještě nemáš účet? <b>Zaregistruj se</b>';
  $('authError').textContent = '';
  showOverlay('authOverlay');
}

function initUcty() {
  $('authSwitch').onclick = () => ukazPrihlaseni(rezimFormulare === 'registrace' ? 'prihlaseni' : 'registrace');
  $('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const reg = rezimFormulare === 'registrace';
    const data = {
      jmeno: $('regJmeno').value.trim(),
      prijmeni: $('regPrijmeni').value.trim(),
      email: $('regEmail').value.trim(),
      heslo: $('regHeslo').value
    };
    const chyba = $('authError');
    chyba.textContent = '';
    if (reg && (!data.jmeno || !data.prijmeni)) { chyba.textContent = 'Vyplň jméno i příjmení.'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) { chyba.textContent = 'Zkontroluj e-mail.'; return; }
    if (data.heslo.length < 6) { chyba.textContent = 'Heslo musí mít aspoň 6 znaků.'; return; }
    if (reg && !$('regSouhlas').checked) { chyba.textContent = 'Potvrď prosím souhlas se zpracováním údajů.'; return; }

    const btn = $('authSubmit');
    btn.disabled = true;
    try {
      uzivatel = reg ? await DB.registrace(data) : await DB.prihlaseni(data);
      vysledky = await DB.mojeVysledky();
      await dokonciRozehrane();
      hideOverlay('authOverlay');
      $('authForm').reset();
      prihlasenUI();
      confetti();
      toast(`Vítej, ${uzivatel.jmeno}!`);
    } catch (err) {
      if (err.kod === 'potvrd_email') ukazPrihlaseni('prihlaseni');
      $('authError').textContent = err.message || 'Něco se pokazilo.';
    } finally {
      btn.disabled = false;
    }
  });
}

function prihlasenUI() {
  const ma = !!uzivatel;
  $('userBox').classList.toggle('hidden', !ma);
  $('greeting').textContent = ma
    ? `Ahoj, ${uzivatel.jmeno}! Každý den jedno okénko s kvízem nebo hrou.`
    : 'Každý den jedno okénko s kvízem nebo hrou. Nejlepší hráči vyhrají ceny.';
  obnovOkenka();
  aktualizujSkore(true);
}

/* ===== MENU ===== */
function initMenu() {
  const reset = $('resetBtn');
  let pripraveno = false;
  $('menuBtn').onclick = () => {
    $('menuName').textContent = uzivatel ? `${uzivatel.jmeno} ${uzivatel.prijmeni}` : '';
    $('menuEmail').textContent = uzivatel ? uzivatel.email : '';
    $('statScore').textContent = celkem();
    $('statScore').nextElementSibling.textContent = slovoBody(celkem()) + ' celkem';
    $('statDays').textContent = `${Object.keys(vysledky).length}/24`;
    pripraveno = false;
    reset.classList.remove('confirm');
    reset.textContent = 'Smazat testovací data';
    showOverlay('menuOverlay');
  };
  $('logoutBtn').onclick = async () => {
    await DB.odhlaseni();
    uzivatel = null;
    vysledky = {};
    hideOverlay('menuOverlay');
    prihlasenUI();
    ukazPrihlaseni('prihlaseni');
  };
  $('podiumPreviewBtn').onclick = () => {
    hideOverlay('menuOverlay');
    try { history.replaceState(null, '', '#vysledky'); } catch (e) { /* nic */ }
    ukazStupne(true);
  };
  reset.onclick = async () => {
    if (!pripraveno) {
      pripraveno = true;
      reset.classList.add('confirm');
      reset.textContent = 'Opravdu smazat? Klikni znovu';
      return;
    }
    await DB.smazatVse();
    location.reload();
  };
  const jenTest = !NASTAVENI.TESTOVACI_REZIM;
  $('testTools').classList.toggle('hidden', jenTest);
  if (DB.typ !== 'lokalni') reset.classList.add('hidden');
  if (NASTAVENI.TESTER) {
    $('logoutBtn').classList.add('hidden');
    const konec = $('testerKonecBtn');
    konec.classList.remove('hidden');
    konec.onclick = () => {
      try { localStorage.removeItem('v2h_tester'); } catch (e) { /* nic */ }
      location.replace(location.pathname);
    };
  }
}

/* ===== PŘED SPUŠTĚNÍM: ZÁMEK S KÓDEM PRO TESTERY ===== */
function ukazZamek(rezim) {
  if (rezim === 'admin') {
    $('zamekForm').querySelector('h2').textContent = 'Admin vstup';
    $('zamekForm').querySelector('.muted').textContent = 'Testovací účet: vše odemčené a body se nikam nepočítají.';
    $('zamekForm').querySelector('.field').firstChild.textContent = 'Kód';
  } else if (rezim === 'konec') {
    $('zamekForm').querySelector('h2').textContent = 'Advent skončil!';
    $('zamekForm').querySelector('.muted').textContent = 'Děkujeme, že jsi hrál(a) s námi. Výsledky vyhlásíme 25. 12. ve 12:00, tak se sem vrať.';
    $('zamekForm').querySelector('.field').classList.add('hidden');
    $('zamekForm').querySelector('button').classList.add('hidden');
  }
  showOverlay('zamekOverlay');
  const form = $('zamekForm');
  form.onsubmit = (e) => {
    e.preventDefault();
    const kod = $('zamekKod').value.trim().toLowerCase();
    if (kod && kod === String(NASTAVENI.KOD_TESTERU).toLowerCase()) {
      try { localStorage.setItem('v2h_tester', '1'); } catch (err) { /* nic */ }
      location.reload();
    } else {
      $('zamekChyba').textContent = 'Tenhle kód neplatí.';
      shakeEl(form);
    }
  };
}

async function prihlasTestera() {
  // tester nemusí nic vyplňovat – v prohlížeči se mu založí účet „Tester“
  const udaje = { jmeno: 'Admin', prijmeni: '', email: 'tester@vanoce2h.fun', heslo: 'tester' };
  try { return await DB.registrace(udaje); } catch (e) { return DB.prihlaseni(udaje); }
}

/* ===== STUPNĚ VÍTĚZŮ ===== */
function jmenoNaStupnich(h) {
  if (!h) return '—';
  const p = NASTAVENI.CELA_PRIJMENI ? h.prijmeni : (h.prijmeni ? h.prijmeni[0] + '.' : '');
  return `${h.jmeno} ${p}`.trim();
}

async function ukazStupne(nahled) {
  document.body.classList.add('rezim-vysledky');
  window.scrollTo(0, 0);
  $('podium').classList.remove('hidden');
  let hraci = [];
  try {
    hraci = await DB.zebricek(3);
  } catch (e) {
    $('podiumNote').textContent = 'Výsledky se nepodařilo načíst. Zkus stránku obnovit.';
  }
  const poradi = [1, 0, 2]; // 2. vlevo, 1. uprostřed, 3. vpravo
  const medaile = [pix('darek2'), pix('darek1'), pix('darek3')];
  $('podiumStage').innerHTML = poradi.map((i) => {
    const h = hraci[i];
    return `
      <div class="podium-col p${i + 1}" style="--d:${(2 - i) * 0.35}s">
        <div class="podium-who">
          <span class="podium-medal">${medaile[i]}</span>
          <span class="podium-name">${esc(jmenoNaStupnich(h))}</span>
          <span class="podium-points">${h ? bodu(h.body) : ''}</span>
        </div>
        <div class="podium-block"><span>${i + 1}</span></div>
      </div>`;
  }).join('');
  setTimeout(confetti, 1300);
  const zpet = $('podiumBack');
  zpet.classList.toggle('hidden', !(nahled || jeNahledVysledku()));
  zpet.onclick = () => {
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* nic */ }
    if (!document.getElementById('calendar').children.length) { location.reload(); return; }
    document.body.classList.remove('rezim-vysledky');
    $('podium').classList.add('hidden');
  };
}

/* ===== POZADÍ OD GRAFIKA ===== */
async function nactiPozadi() {
  if (NASTAVENI.GRAFIKA.pozadi) {
    const [mobil, pc] = await Promise.all([zkusObrazek('assets/pozadi/pozadi_mobil'), zkusObrazek('assets/pozadi/pozadi_pc')]);
    if (mobil || pc) {
      // celá adresa – jinak by se cesta v CSS proměnné brala relativně ke složce css/
      const abs = (u) => new URL(u, location.href).href;
      document.documentElement.style.setProperty('--bg-mobil', `url("${abs(mobil || pc)}")`);
      if (pc) document.documentElement.style.setProperty('--bg-pc', `url("${abs(pc)}")`);
      document.body.classList.add('ma-pozadi');
      document.body.classList.toggle('ma-pozadi-pc', !!pc);
    }
  }
  if (NASTAVENI.GRAFIKA.postavicky) {
    const [strom, postava] = await Promise.all([zkusObrazek('assets/pozadi/stromecek.png'), zkusObrazek('assets/pozadi/postavicka.png')]);
    if (strom) $('decoTree').innerHTML = `<img src="${strom}" alt="">`;
    if (postava) $('decoChar').innerHTML = `<img src="${postava}" alt="">`;
  }
}

/* ===== OKNA, TOAST, SKÓRE ===== */
function showOverlay(id) {
  $(id).classList.add('show');
  document.body.classList.add('modal-open');
}
function hideOverlay(id) {
  $(id).classList.remove('show');
  if (!document.querySelector('.overlay.show')) document.body.classList.remove('modal-open');
}

let toastTimer = null;
function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function countUp(node, from, to, ms) {
  const start = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - start) / ms);
    node.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const celkem = () => Object.values(vysledky).reduce((s, v) => s + (v.body || 0), 0);
// správný tvar: 1 bod, 2–4 body, 0 a 5+ bodů
const slovoBody = (n) => (n === 1 ? 'bod' : n >= 2 && n <= 4 ? 'body' : 'bodů');
const bodu = (n) => `${n} ${slovoBody(n)}`;
let zobrazeneSkore = 0;
function aktualizujSkore(hned) {
  const total = celkem();
  const node = $('scoreValue');
  if (hned) node.textContent = total;
  else if (total !== zobrazeneSkore) {
    countUp(node, zobrazeneSkore, total, 900);
    shakeEl($('scorePill'));
  }
  zobrazeneSkore = total;
  const jednotka = $('scorePill').querySelector('small');
  if (jednotka) jednotka.textContent = slovoBody(total);
}

function initOkna() {
  $('closeGame').onclick = pozadejZavreni;
  $('leaveStay').onclick = () => $('leaveConfirm').classList.remove('show');
  $('leaveGo').onclick = vzdatHru;
  document.querySelectorAll('[data-close]').forEach((b) => { b.onclick = () => hideOverlay(b.dataset.close); });
  $('gameOverlay').addEventListener('click', (e) => { if (e.target.id === 'gameOverlay') pozadejZavreni(); });
  $('menuOverlay').addEventListener('click', (e) => { if (e.target.id === 'menuOverlay') hideOverlay('menuOverlay'); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if ($('gameOverlay').classList.contains('show')) pozadejZavreni();
    else if ($('menuOverlay').classList.contains('show')) hideOverlay('menuOverlay');
  });
}

/* ===== SNĚŽENÍ ===== */
function initSnih() {
  const c = $('snow');
  const x = c.getContext('2d');
  const malo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, vlocky = [];
  const nova = (kdekoli) => {
    const r = rand(0.8, 3.4);
    return { x: rand(0, w), y: kdekoli ? rand(0, h) : rand(-20, -5), r, vy: r * rand(14, 24), sway: rand(0.4, 1.4), ph: rand(0, Math.PI * 2), a: rand(0.35, 0.95) };
  };
  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = window.innerWidth; h = window.innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(220, Math.round((w * h) / (malo ? 40000 : 8000)));
    vlocky = Array.from({ length: n }, () => nova(true));
  }
  let last = performance.now();
  function tick(t) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    const vitr = Math.sin(t / 5000) * 14;
    x.clearRect(0, 0, w, h);
    for (const f of vlocky) {
      f.ph += dt * f.sway;
      f.y += f.vy * dt;
      f.x += (Math.sin(f.ph) * f.r * 10 + vitr) * dt;
      if (f.y > h + 10) Object.assign(f, nova(false));
      if (f.x > w + 10) f.x = -10;
      if (f.x < -10) f.x = w + 10;
      x.beginPath();
      x.fillStyle = `rgba(255,255,255,${f.a})`;
      x.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      x.fill();
    }
    requestAnimationFrame(tick);
  }
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  resize();
  requestAnimationFrame(tick);
}

/* ===== PADAJÍCÍ DÁRKY (pixelové obrázky od grafika) ===== */
async function initPadani() {
  if (!NASTAVENI.GRAFIKA.padani) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const nazvy = ['cukrovi_hul', 'darek1', 'darek2', 'darek3', 'ponozka'];
  const cesty = (await Promise.all(nazvy.map((n) => zkusObrazek('assets/padani/' + n + '.png')))).filter(Boolean);
  if (!cesty.length) return;
  const obrazky = await Promise.all(cesty.map((src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.src = src; })));

  const c = document.createElement('canvas');
  c.id = 'padani';
  document.body.insertBefore(c, $('snow'));
  const x = c.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  const MAX = 4;            // nejvíc kousků najednou
  const kusy = [];
  let dalsi = 1.2;          // za kolik sekund spadne další

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = window.innerWidth; h = window.innerHeight;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.imageSmoothingEnabled = false;
  }
  function novy() {
    const im = obrazky[randInt(0, obrazky.length - 1)];
    const meritko = w < 600 ? 1 : 1.5;  // malé, ať nezakrývají pozadí
    return { im, s: meritko, x: rand(20, w - 40), y: -im.height * meritko - 5, vy: rand(26, 44), ph: rand(0, 6.28), sway: rand(0.6, 1.2), a: rand(0.55, 0.75) };
  }
  let last = performance.now();
  function tick(t) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    dalsi -= dt;
    if (dalsi <= 0 && kusy.length < MAX) { kusy.push(novy()); dalsi = rand(2, 4); }
    x.clearRect(0, 0, w, h);
    for (let i = kusy.length - 1; i >= 0; i--) {
      const k = kusy[i];
      k.ph += dt * k.sway;
      k.y += k.vy * dt;
      const px = Math.round(k.x + Math.sin(k.ph) * 14);
      x.globalAlpha = k.a;
      x.drawImage(k.im, px, Math.round(k.y), Math.round(k.im.width * k.s), Math.round(k.im.height * k.s));
      if (k.y > h + 10) kusy.splice(i, 1);
    }
    x.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  resize();
  requestAnimationFrame(tick);
}

/* ===== SVĚTÝLKA ===== */
function initSvetylka() {
  const ul = $('lights');
  const barvy = ['#ff4d5e', '#ffd166', '#3ee08f', '#5ab8ff', '#ff8ad8'];
  const build = () => {
    ul.innerHTML = '';
    const n = Math.ceil(window.innerWidth / 44) + 1;
    for (let i = 0; i < n; i++) {
      const li = el('li');
      const b = el('span', 'bulb');
      b.style.setProperty('--c', barvy[i % barvy.length]);
      b.style.setProperty('--d', ((i % 3) * 0.5 + rand(0, 0.4)).toFixed(2) + 's');
      li.appendChild(b);
      ul.appendChild(li);
    }
  };
  build();
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
}

/* ===== KONFETY ===== */
const fxState = { x: null, parts: [], running: false };
function confetti() {
  const c = $('fxCanvas');
  if (!fxState.x) fxState.x = c.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = window.innerWidth * dpr;
  c.height = window.innerHeight * dpr;
  fxState.x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const barvy = ['#f6c86a', '#e04a55', '#2fa36b', '#ffffff', '#7fb6ff'];
  const cx = window.innerWidth / 2, cy = window.innerHeight * 0.42;
  for (let i = 0; i < 130; i++) {
    const a = rand(0, Math.PI * 2), v = rand(200, 640);
    fxState.parts.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 260, w: rand(5, 10), h: rand(8, 14), rot: rand(0, 6), vr: rand(-8, 8), color: barvy[i % barvy.length], life: rand(1.4, 2.3) });
  }
  if (fxState.running) return;
  fxState.running = true;
  let last = performance.now();
  const step = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    const x = fxState.x;
    x.clearRect(0, 0, window.innerWidth, window.innerHeight);
    fxState.parts = fxState.parts.filter((p) => (p.life -= dt) > 0);
    for (const p of fxState.parts) {
      p.vy += 900 * dt; p.vx *= 1 - 1.2 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      x.save();
      x.globalAlpha = Math.min(1, p.life);
      x.translate(p.x, p.y);
      x.rotate(p.rot);
      x.fillStyle = p.color;
      x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 1.3)) + 1);
      x.restore();
    }
    if (fxState.parts.length) requestAnimationFrame(step);
    else { fxState.running = false; x.clearRect(0, 0, window.innerWidth, window.innerHeight); }
  };
  requestAnimationFrame(step);
}

/* ===== START ===== */
(async function start() {
  initSnih();
  initSvetylka();
  nactiPozadi();
  initPadani();

  try {
    uzivatel = await DB.start();
  } catch (e) {
    toast(e.message || 'Nepodařilo se připojit k databázi.');
  }

  if (jeCasVysledku()) { ukazStupne(); return; }

  // web ještě není spuštěný a návštěvník nemá kód testera → jen zamčený kalendář a pole na kód
  // vanoce2h.fun/#admin → pole na kód pro admin / testovací vstup
  // (#admin dopsané k už otevřené stránce ji jinak znovu nenačte)
  window.addEventListener('hashchange', () => { if (location.hash === '#admin' && !NASTAVENI.TESTER) location.reload(); });
  if (!NASTAVENI.TESTER && (NASTAVENI.PRED_SPUSTENIM || location.hash === '#admin')) {
    postavKalendar();
    ukazZamek(NASTAVENI.PRED_SPUSTENIM ? null : 'admin');
    return;
  }
  // po 24. 12. se už nehraje, jen se čeká na vyhlášení
  if (!NASTAVENI.TESTER && jePoSoutezi()) {
    postavKalendar();
    ukazZamek('konec');
    return;
  }
  if (NASTAVENI.TESTER && !uzivatel) {
    try { uzivatel = await prihlasTestera(); } catch (e) { /* nic */ }
  }

  $('testBadge').classList.toggle('hidden', !NASTAVENI.TESTOVACI_REZIM);
  if (NASTAVENI.TESTER) $('testBadge').textContent = 'ADMIN · vše odemčené · body se nikam nepočítají';
  $('legenda').classList.toggle('hidden', !NASTAVENI.OZNACIT_CO_CHYBI);
  initUcty();
  initMenu();
  initOkna();
  if (uzivatel) {
    try { vysledky = await DB.mojeVysledky(); } catch (e) { vysledky = {}; }
    await dokonciRozehrane();
  }
  postavKalendar();
  prihlasenUI();
  if (!uzivatel) setTimeout(() => ukazPrihlaseni('registrace'), 500);
})();
