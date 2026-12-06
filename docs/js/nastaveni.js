/* =========================================================
   NASTAVENÍ – tady se přepíná test / ostrá verze
   Měň jen hodnoty za dvojtečkou.
   ========================================================= */
window.NASTAVENI = {

  // true  = TEST: všechna okénka jsou otevřená hned (bez ohledu na datum)
  // false = OSTRÁ VERZE: okénka se otevírají postupně podle data
  TESTOVACI_REZIM: false,

  // false = každé okénko jde zahrát jen JEDNOU (jako naostro)
  // true  = hry jdou hrát pořád dokola (jen pro ladění)
  HRAT_ZNOVU: false,

  ROK: 2026,

  // true  = web ještě NENÍ spuštěný: registrace je pozastavená, místo ní se ukáže
  //         „Brzy otevíráme“ s polem na kód pro testery
  // false = OSTRÉ SPUŠTĚNÍ: normální registrace a přihlášení
  PRED_SPUSTENIM: false,

  // Admin / testovací vstup: otevři vanoce2h.fun/#admin a zadej tenhle kód.
  // Pak je vše odemčené, hry jdou hrát znovu a body se ukládají jen v tom
  // zařízení – do databáze ani na stupně vítězů se nic nepočítá.
  KOD_TESTERU: 'tester333',

  // Náhled: na okénkách a v oknech her označí, co ještě chybí (otázky, hry, grafika)
  OZNACIT_CO_CHYBI: false,

  // Od této chvíle (český čas) se místo kalendáře ukážou jen stupně vítězů
  VYSLEDKY_OD: '2026-12-25T12:00',

  // ---- DATABÁZE (Supabase) ----
  // Dokud jsou tyhle dvě hodnoty prázdné, ukládá se všechno jen do prohlížeče (test).
  // Hodnoty najdeš v Supabase: Project Settings → API (Project URL a "anon public" klíč).
  SUPABASE_URL: 'https://aavdjnngybcesuteblhm.supabase.co',
  SUPABASE_KLIC: 'sb_publishable_Uk27yT1AEwG29HogbpqTcw_RQenyiXw',

  // Jak se ukáže jméno na stupních vítězů:
  // false = "Jana N."   true = "Jana Nováková"
  CELA_PRIJMENI: true,

  // V testu bez databáze přidá do výsledků pár vymyšlených hráčů, ať je co vidět
  UKAZKOVI_HRACI: true,

  // ---- HOTOVÁ GRAFIKA ----
  // Až grafici dodají obrázky, nahraj je do složky assets a přepni tady na true.
  // Když obrázek chybí, zůstane náhradní vzhled.
  GRAFIKA: {
    pozadi: true,         // assets/pozadi/pozadi_mobil.webp + pozadi_pc.webp (PC verze zatím chybí)
    padani: true,         // assets/padani/*.png – padající dárky a cukroví přes pozadí
    postavicky: false,    // assets/pozadi/stromecek.png + postavicka.png
    policka: true,       // assets/policka/den01_dvirka.webp, den01_vnitrek.webp …
    den01_pexeso: true,   // assets/den01/rub.png, karta_01.png … karta_06.png, pozadi.webp
    den03_darky: true,   // assets/den03/sane.png, darek.png, bonbon.png, pernicek.png, hvezda.png, uhli.png
    den12_skritci: true  // assets/den12/skritek.png, snehulak.png, hvezda.png
  }
};

// Tester s platným kódem (uloženo v prohlížeči): vše odemčené a bez ostré databáze
(function () {
  let tester = false;
  try { tester = localStorage.getItem('v2h_tester') === '1'; } catch (e) { /* nic */ }
  NASTAVENI.TESTER = tester;
  if (tester) {
    NASTAVENI.TESTOVACI_REZIM = true;
    NASTAVENI.HRAT_ZNOVU = true;
  }
})();
