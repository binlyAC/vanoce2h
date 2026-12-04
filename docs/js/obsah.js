/* =========================================================
   OBSAH KALENDÁŘE – co je za kterým okénkem
   ---------------------------------------------------------
   typ: 'kviz'     → otázky v poli "otazky"
   typ: 'hra'      → hra podle názvu (pexeso, darky, koulovacka, skritci)
   typ: 'pripravujeme' → místo pro hru, která ještě není hotová
   nevymysleno: true   → okénko, pro které zatím nic není vymyšlené
   cekaGrafika: true   → hra funguje, ale čeká se na obrázky od grafika

   ZÁPIS OTÁZKY:
   ['Otázka?', 'SPRÁVNÁ odpověď', 'špatná', 'špatná', 'špatná']
   → správná odpověď je vždy DRUHÁ v pořadí (hra je pak sama zamíchá).
   Když u kvízu chybí "otazky", ukážou se ukázkové otázky.
   ========================================================= */

window.DNY = {
  1:  { typ: 'hra', hra: 'pexeso', nazev: 'Vánoční pexeso', ikona: '🃏', cekaGrafika: true },

  2:  { typ: 'kviz', nazev: 'Advent a adventní věnec', ikona: '🕯️' },

  3:  { typ: 'hra', hra: 'darky', nazev: 'Chytej dárky', ikona: '🎁', cekaGrafika: true },

  4:  { typ: 'kviz', nazev: 'Svatá Barbora a Mikuláš', ikona: '🌸' },

  5:  { typ: 'pripravujeme', nazev: 'Mikulášova cesta', ikona: '🧭', popis: 'Bludiště: provedeš Mikuláše zasněženou vesnicí k domku, posbíráš jablka a ořechy a vyhneš se čertovi.' },

  6:  { typ: 'pripravujeme', nazev: '2. adventní neděle', ikona: '🕯️', velky: true, nevymysleno: true },

  7:  { typ: 'kviz', nazev: 'Vánoční zvyky a pověry', ikona: '🍎', otazky: [
        ['Co znamená hvězdička z jadérek v rozkrojeném jablku?', 'Zdraví a štěstí pro celou rodinu', 'Výhru a bohatství', 'Brzkou svatbu', 'Dlouhou a tuhou zimu'],
        ['Proč nesmí nikdo vstát od štědrovečerní večeře, dokud všichni nedojí?', 'Kdo vstane první, příští Vánoce se nedožije', 'Ježíšek by nenadělil dárky', 'Neurodilo by se obilí', 'Celý rok by se v domě hádali'],
        ['Jak má dívka hodit střevícem, aby zjistila, jestli se vdá?', 'Zády ke dveřím přes rameno', 'Pravou rukou přes práh', 'Z okna na dvůr', 'Roztočit ho na stole'],
        ['Co na Štědrý den podle pověr nosilo smůlu?', 'Praní a věšení prádla', 'Kapří šupina pod talířem', 'Zpívání koled u stromečku', 'Svázání nohou stolu provazem'],
        ['Co musí člověk splnit, aby uviděl zlaté prasátko?', 'Celý Štědrý den do večeře nejíst', 'O půlnoci sníst celou vánočku', 'Třikrát obejít kostel pozpátku', 'Schovat minci pod talíř']
      ] },

  8:  { typ: 'hra', hra: 'koulovacka', nazev: 'Sněhová střelnice', ikona: '❄️' },

  9:  { typ: 'kviz', nazev: 'Vánoce v počítačových hrách', ikona: '🎮', otazky: [
        ['Ve kterém roce vyšla jedna z prvních vánočních her, Special Delivery: Santa\'s Christmas Chaos?', '1984', '1978', '1990', '1995'],
        ['Jak se jmenuje vánoční událost ve hře Fortnite?', 'Winterfest', 'Snow Battle', 'Christmas Royale', 'Winter Battle'],
        ['Ve kterém roce dostala GTA Online první vánoční aktualizaci Holiday Gifts?', '2013', '2015', '2017', '2018'],
        ['Kdo je hlavním protivníkem ve hře Minecraft?', 'Ender Dragon', 'Enderman', 'Creeper', 'Zombie'],
        ['Jak se jmenuje hlavní postava herní série Zaklínač (The Witcher)?', 'Geralt z Rivie', 'Arthur Morgan', 'Kratos', 'Ezio Auditore']
      ] },

  10: { typ: 'hra', hra: 'rozdily', nazev: 'Najdi rozdíly', ikona: '🔍' },

  11: { typ: 'kviz', nazev: 'Zima a sníh', ikona: '❄️', otazky: [
    ['Co je to sněhová vločka?', 'Zmrzlá voda ve tvaru hvězdičky', 'Kus ledu z lednice', 'Bílý cukr, který spadl z nebe', 'Plastová dekorace z IKEA', 'Věc, kterou si dáváš do nápoje v létě'],
    { otazka: 'Proč je sníh bílý?', spravna: 0, zamichat: true, vzdy: true, moznosti: ['Protože odráží skoro všechno světlo', 'Protože se tak cítí', 'Jen tak do baga', 'Protože ho Santa namaloval', 'Protože se stydí'] },
    ['Jaká teplota je obvykle potřeba, aby sněžilo?', 'Kolem 0 °C nebo méně', '100 °C (fakt ne)', '25 °C', 'Pokojová teplota', 'Taková ideální'],
    ['Co se stane, když sníh roztaje?', 'Změní se na vodu', 'Změní se na cukrovou vatu', 'Vznikne z něj hnědá kobra', 'Stane se z něj navždy ledová tříšť', 'Promění se v humus'],
    ['Jak se jmenuje slavná vánoční písnička o sněhu a saních?', 'Jingle Bells', 'Monday', 'Happy Birthday', 'Hannah Montana', 'Gangnam Style'],
    { otazka: 'Co lidé často dělají, když napadne hodně sněhu?', spravna: 3, moznosti: ['Pečou perníčky', 'Zapnou topení a jdou spát', 'Hrají hry na PC a dělají, že venku nic není', 'Staví sněhuláka', 'Všechny výše uvedené možnosti'] },
    ['Proč se říká „bílé Vánoce“?', 'Když na Vánoce leží sníh', 'Nefunguje lanovka', 'Když si Ježíšek oblékne bílé ponožky', 'Sněží uvnitř', 'Když se všichni obléknou do bílého']
  ] },

  12: { typ: 'hra', hra: 'skritci', nazev: 'Chyť skřítka', ikona: '🧝', cekaGrafika: true },

  13: { typ: 'pripravujeme', nazev: '3. adventní neděle', ikona: '🕯️', velky: true, nevymysleno: true },

  14: { typ: 'kviz', nazev: 'Cukroví a vánoční jídlo', ikona: '🍪', otazky: [
    ['Po kterém městě je pojmenované linecké cukroví?', 'Linec (Rakousko)', 'Lindava (Česko)', 'Lipsko (Německo)', 'Lince (Itálie)'],
    ['V čem se obalují ještě teplé vanilkové rohlíčky?', 'Ve směsi moučkového a vanilkového cukru', 'V kokosu', 'V mletých oříšcích', 'Ve skořicovém cukru'],
    ['Kolik pramenů se tradičně plete do vánočky?', '9', '5', '7', '12'],
    ['Z čeho se připravuje tradiční štědrovečerní „kuba“?', 'Z krup a sušených hub', 'Z rýže a hrášku', 'Z čočky a cibule', 'Z brambor a zelí'],
    ['Proč se dává kapří šupina pod talíř nebo do peněženky?', 'Aby celý rok nechyběly peníze', 'Pro zdraví', 'Pro lásku', 'Aby se příští rok dobře rybařilo'],
    ['Kdo vydrží na Štědrý den celý den nejíst, uvidí podle pověry…', 'Zlaté prasátko', 'Betlémskou hvězdu', 'Svou budoucí lásku', 'Ježíška'],
    ['Které cukroví se připravuje hlavně z bílků, cukru a strouhaného kokosu?', 'Kokosky', 'Pracny', 'Vosí hnízda', 'Išelské dortíčky'],
    ['Který český region je nejvíce proslulý chovem vánočních kaprů?', 'Třeboňsko', 'Valašsko', 'Krkonoše', 'Chodsko']
  ] },

  15: { typ: 'pripravujeme', nazev: 'Vánoční puzzle', ikona: '🧩', popis: 'Posuvné puzzle 3 × 3. Poskládej obrázek zimní vesnice.' },

  16: { typ: 'kviz', nazev: 'Videoherní kvíz', ikona: '🎮', otazky: [
    ['Která příšera v Minecraftu tiše syčí, než vybuchne?', 'Creeper', 'Enderman', 'Zombie', 'Skeleton'],
    ['Jak se jmenuje bratr Maria, který nosí zelenou čepici?', 'Luigi', 'Wario', 'Yoshi', 'Toad'],
    ['Jakého typu je Pokémon Pikachu?', 'Elektrický', 'Ohnivý', 'Vodní', 'Travní'],
    ['Co musíš ve Fortnite hlídat, aby tě nepohltila bouře?', 'Bezpečnou zónu', 'Červenou zónu', 'Tajnou zónu', 'Startovní zónu'],
    ['Kolik čtverečků tvoří jeden dílek v Tetrisu?', 'Čtyři', 'Tři', 'Pět', 'Šest'],
    ['Jak se jmenuje červený duch, který v Pac-Manovi pronásleduje hráče?', 'Blinky', 'Pinky', 'Inky', 'Clyde'],
    ['Ve kterém roce vznikla první verze hry Tetris?', '1984', '1982', '1986', '1988'],
    ['Který předmět v Mario Kart pronásleduje hráče na prvním místě?', 'Modrý krunýř', 'Červený krunýř', 'Zlatá hvězda', 'Černá bomba'],
    ['Ve které dimenzi Minecraftu najdeš Ender Dragona?', 'The End', 'Nether', 'Overworld', 'Deep Dark'],
    ['Jaká slavná věta se objevuje ve hře Portal?', 'The cake is a lie', 'The cake is alive', 'The cake is missing', 'The cake is mine'],
    ['Která role posádky v Among Us může lézt do ventilačních šachet?', 'Engineer', 'Scientist', 'Guardian Angel', 'Tracker'],
    ['Kdo získá Triforce odvahy v sérii The Legend of Zelda?', 'Link', 'Zelda', 'Ganondorf', 'Impa'],
    ['Kdo vytvořil původní hru Tetris?', 'Alexey Pajitnov', 'Shigeru Miyamoto', 'Hideo Kojima', 'Markus Persson']
  ] },

  17: { typ: 'pripravujeme', nazev: 'Pečeme cukroví', ikona: '🥣', popis: 'Suroviny se rozsvěcují jedna po druhé a ty musíš zopakovat jejich pořadí.' },

  18: { typ: 'kviz', nazev: 'Zimní příroda a zvířata', ikona: '🦌' },

  19: { typ: 'pripravujeme', nazev: 'Hledání v pokoji', ikona: '🛋️', popis: 'Najdi v obýváku se stromečkem 8 schovaných předmětů.' },

  20: { typ: 'pripravujeme', nazev: '4. adventní neděle', ikona: '🕯️', velky: true, nevymysleno: true },

  21: { typ: 'kviz', nazev: 'Herní dárky pod stromeček', ikona: '🎧', otazky: [
        ['Kdy se víc hodí darovat herní předplatné (Game Pass, PS Plus) než jednu hru?', 'Když hráč rád zkouší různé hry', 'Když nemá žádné herní zařízení', 'Když chce jednu sběratelskou edici', 'Když potřebuje větší úložiště'],
        ['Na co se dívat při výběru herního headsetu?', 'Konektor, pohodlí a mikrofon', 'Kolik disků do něj jde vložit', 'Podporu 4K Blu-ray filmů', 'Slot na paměťovou kartu'],
        ['Co potěší hráče, kterému dochází místo na hry?', 'Externí disk nebo větší úložiště', 'Silikonové krytky na páčky', 'Stojánek na krabičky her', 'Fólie na displej mobilu'],
        ['Co znamená označení PEGI 18 na obalu hry?', 'Hra je jen pro dospělé od 18 let', 'Hru hraje až 18 hráčů naráz', 'Příběh trvá zhruba 18 hodin', 'Hra je pro děti pod dohledem rodičů'],
        ['Proč zjistit, jakou verzi PS5 má obdarovaný, než mu koupíš hru na disku?', 'Digital Edition bez mechaniky disky nepřehraje', 'Starší PS5 hrají jen stažené hry', 'Disky fungují jen bez internetu', 'Každá verze má jiný tvar krabičky']
      ] },

  22: { typ: 'pripravujeme', nazev: 'Sáňkování', ikona: '🛷', popis: 'Jedeš na saních z kopce, ťuknutím skáčeš přes překážky a sbíráš hvězdy.' },

  23: { typ: 'kviz', nazev: 'Velký finálový kvíz', ikona: '🏆', otazky: [
    ['Které postavičky jezdí na snowboardu na zasněžené trati Mount Wario v Mario Kart 8 Deluxe?', 'Shy Guy', 'Luigi', 'Toad', 'Yoshi', 'Bowser'],
    ['Které jídlo se tradičně podává k české štědrovečerní večeři?', 'Smažený kapr s bramborovým salátem', 'Svíčková na smetaně', 'Vepřo knedlo zelo', 'Guláš s chlebem', 'Rajská omáčka'],
    ['Jaký předmět nebo blok v Minecraftu obvykle nenajdeš v iglú?', 'Obsidian', 'Golden apple', 'Redstone torch', 'Cactus', 'Stone axe'],
    ['Která herní konzole vyšla v roce 1989 a stala se jedním z nejznámějších vánočních dárků své doby?', 'Game Boy', 'PlayStation', 'Nintendo Switch', 'Xbox', 'Nintendo DS'],
    ['Které zvíře si dělá zásoby potravy na zimu a ukládá je do dutin nebo pod zem?', 'Veverka', 'Ježek', 'Liška', 'Srnec', 'Zajíc']
  ] },

  24: { typ: 'pripravujeme', nazev: 'Štědrý den', ikona: '🎄', velky: true, nevymysleno: true }
};


/* ---------------------------------------------------------
   Sada otázek, která zatím nemá den (obecné videohry).
   Až se rozhodne, kam patří, přesuň ji ke dni jako "otazky".
   --------------------------------------------------------- */
window.SADA_BEZ_DNE = [
  ['Která příšera v Minecraftu tiše syčí, než vybuchne?', 'Creeper', 'Enderman', 'Zombie', 'Skeleton'],
  ['Jak se jmenuje bratr Maria, který nosí zelenou čepici?', 'Luigi', 'Wario', 'Yoshi', 'Toad'],
  ['Jakého typu je Pokémon Pikachu?', 'Elektrický', 'Ohnivý', 'Vodní', 'Travní'],
  ['Co musíš ve Fortnite hlídat, aby tě nepohltila bouře?', 'Bezpečnou zónu', 'Červenou zónu', 'Tajnou zónu', 'Startovní zónu'],
  ['Kolik čtverečků tvoří jeden dílek v Tetrisu?', 'Čtyři', 'Tři', 'Pět', 'Šest'],
  ['Jak se jmenuje červený duch, který v Pac-Manovi pronásleduje hráče?', 'Blinky', 'Pinky', 'Inky', 'Clyde'],
  ['Ve kterém roce vznikla první verze hry Tetris?', '1984', '1982', '1986', '1988']
];


/* ---------------------------------------------------------
   UKÁZKOVÉ OTÁZKY – použijí se jen u kvízů, které ještě
   nemají vlastní otázky. Až dorazí hotové, tyhle zmizí samy.
   --------------------------------------------------------- */
window.UKAZKOVE_OTAZKY = [
  ['Kolik okének má klasický adventní kalendář?', '24', '25', '12', '31'],
  ['Jak se jmenuje sob s červeným nosem?', 'Rudolf', 'Blesk', 'Kometa', 'Fanda'],
  ['Která ryba se v Česku tradičně jí na Štědrý večer?', 'Kapr', 'Losos', 'Treska', 'Tuňák'],
  ['Co znamená slovo „advent“?', 'Příchod', 'Půst', 'Světlo', 'Dárek'],
  ['Kolik adventních nedělí je před Vánoci?', '4', '3', '5', '6'],
  ['Kdo podle české tradice nosí dárky?', 'Ježíšek', 'Santa Claus', 'Děda Mráz', 'Mikuláš'],
  ['Kdy slavíme Štědrý den?', '24. prosince', '25. prosince', '23. prosince', '6. ledna'],
  ['Jak se říká čtvrté adventní neděli?', 'Zlatá', 'Stříbrná', 'Bronzová', 'Železná'],
  ['Kdy se slaví svátek Tří králů?', '6. ledna', '1. ledna', '26. prosince', '2. února'],
  ['Kdo má svátek 26. prosince?', 'Štěpán', 'Adam', 'Silvestr', 'Václav'],
  ['Kdo chodí s Mikulášem?', 'Anděl a čert', 'Ježíšek a sob', 'Skřítek a sněhulák', 'Král a královna'],
  ['Z jakého těsta se peče vánočka?', 'Z kynutého', 'Z listového', 'Z bramborového', 'Z piškotového'],
  ['Co je purpura?', 'Vánoční vonná směs', 'Druh cukroví', 'Vánoční koleda', 'Ozdoba na stromek'],
  ['Kdy začíná astronomická zima?', '21. nebo 22. prosince', '1. prosince', '24. prosince', '1. ledna']
];
