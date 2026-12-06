'use strict';
/* =========================================================
   DATABÁZE – účty a body
   ---------------------------------------------------------
   Když je v nastaveni.js vyplněné SUPABASE_URL a SUPABASE_KLIC,
   všechno se ukládá do Supabase. Jinak se jede v testovacím
   režimu a data zůstanou jen v tomhle prohlížeči.

   Všechny funkce vrací Promise (používají se s await):
     DB.start()                → přihlášený uživatel nebo null
     DB.registrace({jmeno, prijmeni, email, heslo})
     DB.prihlaseni({email, heslo})
     DB.odhlaseni()
     DB.mojeVysledky()         → { 1: {body: 80}, 2: {body: 60}, … }
     DB.ulozVysledek(den, body)
     DB.zebricek(pocet)        → [{jmeno, prijmeni, body}, …]
   ========================================================= */

class ChybaDB extends Error {
  constructor(kod, zprava) { super(zprava); this.kod = kod; }
}

/* ---------------------------------------------------------
   1) TESTOVACÍ ÚLOŽIŠTĚ – jen v prohlížeči
   --------------------------------------------------------- */
function lokalniDB() {
  const KLIC = 'vanoce2h_test_v2';
  const nacti = () => {
    try { return JSON.parse(localStorage.getItem(KLIC)) || { ucty: [], prihlasen: null, vysledky: {} }; }
    catch (e) { return { ucty: [], prihlasen: null, vysledky: {} }; }
  };
  const uloz = (d) => { try { localStorage.setItem(KLIC, JSON.stringify(d)); } catch (e) { /* nic */ } };
  // jednoduchý otisk hesla – jen pro test, skutečné heslo hlídá Supabase
  const otisk = (t) => { let h = 5381; for (const ch of t) h = ((h << 5) + h + ch.charCodeAt(0)) | 0; return String(h); };
  const verejny = (u) => u ? { id: u.id, jmeno: u.jmeno, prijmeni: u.prijmeni, email: u.email } : null;

  const UKAZKOVI = [
    { jmeno: 'Petra', prijmeni: 'Svobodová', body: 1840, cas: 1 },
    { jmeno: 'Tomáš', prijmeni: 'Dvořák', body: 1725, cas: 2 },
    { jmeno: 'Lucie', prijmeni: 'Malá', body: 1650, cas: 3 },
    { jmeno: 'Martin', prijmeni: 'Krejčí', body: 1410, cas: 4 }
  ];

  return {
    typ: 'lokalni',
    async start() {
      const d = nacti();
      return verejny(d.ucty.find((u) => u.id === d.prihlasen));
    },
    async registrace({ jmeno, prijmeni, email, heslo }) {
      const d = nacti();
      email = email.toLowerCase();
      if (d.ucty.some((u) => u.email === email)) throw new ChybaDB('email_existuje', 'Tenhle e-mail už je zaregistrovaný. Zkus se přihlásit.');
      const u = { id: 'u' + Date.now().toString(36), jmeno, prijmeni, email, heslo: otisk(heslo) };
      d.ucty.push(u);
      d.prihlasen = u.id;
      uloz(d);
      return verejny(u);
    },
    async prihlaseni({ email, heslo }) {
      const d = nacti();
      const u = d.ucty.find((x) => x.email === email.toLowerCase());
      if (!u || u.heslo !== otisk(heslo)) throw new ChybaDB('spatne_udaje', 'Špatný e-mail nebo heslo.');
      d.prihlasen = u.id;
      uloz(d);
      return verejny(u);
    },
    async odhlaseni() {
      const d = nacti();
      d.prihlasen = null;
      uloz(d);
    },
    async mojeVysledky() {
      const d = nacti();
      return (d.prihlasen && d.vysledky[d.prihlasen]) || {};
    },
    async ulozVysledek(den, body) {
      const d = nacti();
      if (!d.prihlasen) throw new ChybaDB('neprihlasen', 'Nejsi přihlášený.');
      const moje = d.vysledky[d.prihlasen] || (d.vysledky[d.prihlasen] = {});
      const pred = moje[den];
      if (pred && !NASTAVENI.HRAT_ZNOVU) throw new ChybaDB('uz_odehrano', 'Tohle okénko už máš odehrané.');
      moje[den] = { body: pred ? Math.max(pred.body, body) : body, cas: Date.now() };
      uloz(d);
      return moje[den];
    },
    async zebricek(pocet = 3) {
      const d = nacti();
      const hraci = d.ucty.map((u) => {
        const v = Object.values(d.vysledky[u.id] || {});
        return { jmeno: u.jmeno, prijmeni: u.prijmeni, body: v.reduce((s, x) => s + x.body, 0), cas: Math.max(0, ...v.map((x) => x.cas)) };
      }).filter((h) => h.body > 0);
      if (NASTAVENI.UKAZKOVI_HRACI) hraci.push(...UKAZKOVI);
      hraci.sort((a, b) => b.body - a.body || a.cas - b.cas);
      return hraci.slice(0, pocet);
    },
    async smazatVse() {
      try {
        Object.keys(localStorage).filter((k) => k.startsWith('vanoce2h_')).forEach((k) => localStorage.removeItem(k));
      } catch (e) { /* nic */ }
    }
  };
}

/* ---------------------------------------------------------
   2) SUPABASE – ostrá databáze
   --------------------------------------------------------- */
function supabaseDB() {
  let sb = null;
  let uzivatel = null;

  function nactiKnihovnu() {
    if (window.supabase) return Promise.resolve();
    return new Promise((ok, chyba) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      s.onload = ok;
      s.onerror = () => chyba(new ChybaDB('offline', 'Nepodařilo se připojit k databázi. Zkontroluj internet.'));
      document.head.appendChild(s);
    });
  }

  async function profil(user) {
    const { data, error } = await sb.from('profily').select('jmeno, prijmeni').eq('id', user.id).single();
    if (error) throw new ChybaDB('profil', 'Nepodařilo se načíst profil.');
    return { id: user.id, email: user.email, jmeno: data.jmeno, prijmeni: data.prijmeni };
  }

  // požadavek, který do daného času neodpoví, bereme jako chybu (jinak by web čekal donekonečna)
  function sLimitem(slib, ms) {
    return Promise.race([slib, new Promise((_, chyba) => setTimeout(() => chyba(new ChybaDB('timeout', 'Spojení s databází je pomalé.')), ms))]);
  }

  function prelozChybu(error) {
    const m = (error && error.message || '').toLowerCase();
    if ((error && error.status === 429) || m.includes('rate limit')) return new ChybaDB('limit', 'Teď se přihlašuje hodně lidí najednou. Počkej prosím minutu a zkus to znovu.');
    if (m.includes('already registered')) return new ChybaDB('email_existuje', 'Tenhle e-mail už je zaregistrovaný. Zkus se přihlásit.');
    if (m.includes('invalid login')) return new ChybaDB('spatne_udaje', 'Špatný e-mail nebo heslo.');
    if (m.includes('email not confirmed')) return new ChybaDB('nepotvrzeno', 'Nejdřív potvrď e-mail přes odkaz, který ti přišel.');
    if (m.includes('password')) return new ChybaDB('heslo', 'Heslo musí mít aspoň 6 znaků.');
    if (error && error.code === '23505') return new ChybaDB('uz_odehrano', 'Tohle okénko už máš odehrané.');
    if (error && error.code === '42501') return new ChybaDB('zamceno', 'Tohle okénko ještě není otevřené.');
    return new ChybaDB('neznama', 'Něco se pokazilo. Zkus to prosím znovu.');
  }

  return {
    typ: 'supabase',
    async start() {
      await nactiKnihovnu();
      // vlastní „zámek“: výchozí zámek přes navigator.locks se v Safari občas zasekne a požadavek nikdy neodejde
      sb = window.supabase.createClient(NASTAVENI.SUPABASE_URL, NASTAVENI.SUPABASE_KLIC, {
        auth: { lock: async (nazev, cekani, fn) => fn() }
      });
      const { data } = await sb.auth.getSession();
      uzivatel = data.session ? await profil(data.session.user) : null;
      return uzivatel;
    },
    async registrace({ jmeno, prijmeni, email, heslo }) {
      const { data, error } = await sb.auth.signUp({ email, password: heslo, options: { data: { jmeno, prijmeni } } });
      if (error) throw prelozChybu(error);
      if (!data.session) throw new ChybaDB('potvrd_email', 'Hotovo! Poslali jsme ti e-mail. Klikni na odkaz v něm a pak se přihlas.');
      uzivatel = await profil(data.user);
      return uzivatel;
    },
    async prihlaseni({ email, heslo }) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password: heslo });
      if (error) throw prelozChybu(error);
      uzivatel = await profil(data.user);
      return uzivatel;
    },
    async odhlaseni() {
      await sb.auth.signOut();
      uzivatel = null;
    },
    async mojeVysledky() {
      if (!uzivatel) return {};
      const { data, error } = await sb.from('vysledky').select('den, body').eq('user_id', uzivatel.id);
      if (error) throw prelozChybu(error);
      const out = {};
      data.forEach((r) => { out[r.den] = { body: r.body }; });
      return out;
    },
    async ulozVysledek(den, body) {
      if (!uzivatel) throw new ChybaDB('neprihlasen', 'Nejsi přihlášený. Obnov stránku a přihlas se.');
      let posledni = null;
      // až 3 pokusy – na mobilu občas vypadne síť nebo se požadavek zasekne
      for (let pokus = 0; pokus < 3; pokus++) {
        try {
          const { error } = await sLimitem(sb.from('vysledky').insert({ user_id: uzivatel.id, den, body }), 8000);
          if (!error) return { body };
          if (error.code === '23505') {
            // výsledek už v databázi je (třeba se uložil, ale nepřišla odpověď) → vrátíme ten uložený
            const { data } = await sLimitem(sb.from('vysledky').select('body').eq('user_id', uzivatel.id).eq('den', den).maybeSingle(), 8000);
            return { body: data ? data.body : body };
          }
          posledni = prelozChybu(error);
          if (error.code === '42501') throw posledni;
        } catch (e) {
          if (e.kod === 'zamceno') throw e;
          posledni = e instanceof ChybaDB ? e : new ChybaDB('offline', 'Nepodařilo se spojit s databází.');
        }
        if (pokus < 2) await new Promise((ok) => setTimeout(ok, 1000 * (pokus + 1)));
      }
      throw posledni || new ChybaDB('neznama', 'Výsledek se nepodařilo uložit.');
    },
    async zebricek(pocet = 3) {
      const { data, error } = await sb.rpc('zebricek', { pocet });
      if (error) throw prelozChybu(error);
      return data.map((r) => ({ jmeno: r.jmeno, prijmeni: r.prijmeni, body: Number(r.body) }));
    },
    async smazatVse() { /* v ostré databázi se nic nemaže z webu */ }
  };
}

// tester s kódem hraje jen „naoko“ v prohlížeči, do ostré soutěže se nic neukládá
window.DB = (!NASTAVENI.TESTER && NASTAVENI.SUPABASE_URL && NASTAVENI.SUPABASE_KLIC) ? supabaseDB() : lokalniDB();
