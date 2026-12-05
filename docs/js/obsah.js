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

  6:  { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – 1. díl', ikona: '🕯️', velky: true, pribeh: {
    dil: '1. díl',
    scena: [
      ['d', 'Ježíšek a Santa Claus soupeří, čí Vánoce jsou lepší – ty české, nebo americké. Pomoz Ježíškovi vrátit lidem vánoční náladu!'],
      ['d', 'Odpovídej podle českých tradic. Když vybereš americký zvyk, poradíš Ježíškovi jen napůl a dostaneš polovinu bodů.'],
      ['v', 'Nad zasněženou vesnicí seděl na obláčku Ježíšek a smutně se díval do oken.'],
      ['v', 'Dřív děti netrpělivě vyhlížely, co pro ně přichystá, ale teď jim tváře osvětlovaly jen mobily.'],
      ['v', 'Ticho přerušily rolničky. Vedle obláčku zabrzdily sáně a z nich se vysoukal vousáč v červeném.'],
      ['s', 'Ho ho ho! Zrovna letím z USA a pytel dárků už mám nachystaný. Já se už nemůžu dočkat, až všechno rozvezu!'],
      ['j', 'Já to své nadělování v Česku chystám potichu… Jenže si toho skoro nikdo nevšímá.'],
      ['v', 'Slétli k nejbližšímu domu. Z koupelny se ozvalo šplouchnutí a Santa zvědavě nakoukl dovnitř.'],
      ['s', 'Já se chtěl jen podívat, a ten šupinatý nájemník mi zmáčel vousy!'],
      ['j', 'Já bych na tvém místě kapra nerušil. Má vanu rád sám pro sebe.'],
      ['v', 'V kuchyni zrovna chladly perníčky. Ježíšek si k nim spokojeně přivoněl a Santa vytáhl z kapsy pruhovanou cukrovou hůlku.'],
      ['s', 'Já bez ní z USA neodlétám.']
    ],
    otazky: [
      ['Kdo u nás nosí dárky?', ['Ježíšek', 1], ['Santa Claus', 0.5], ['Velikonoční zajíček', 0], ['Sněhulák', 0]],
      ['Jaké zvíře se u nás před Vánoci tradičně nechává plavat ve vaně?', ['Kapr', 1], ['Husa', 0], ['Žába', 0], ['Tuleň', 0]],
      ['Jaké dobroty se jí na Vánoce?', ['Vánoční perníčky', 1], ['Cukrová hůlka', 0.5], ['Velikonoční mazanec', 0], ['Lívance s borůvkami', 0]]
    ]
  } },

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

  13: { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – 2. díl', ikona: '🕯️', velky: true, pribeh: {
    dil: '2. díl',
    scena: [
      ['d', 'Ježíšek a Santa Claus soupeří, čí Vánoce jsou lepší – ty české, nebo americké. Pomoz Ježíškovi vrátit lidem vánoční náladu!'],
      ['d', 'Odpovídej podle českých tradic. Když vybereš americký zvyk, poradíš Ježíškovi jen napůl a dostaneš polovinu bodů.'],
      ['v', 'O týden později listoval Santa diářem.'],
      ['s', 'Já mám nejvíc práce v noci, aby děti 25. prosince ráno našly plné punčochy.'],
      ['j', 'Já to mám o kousek dřív. Jakmile 24. prosince vyjde první hvězda, musím být připravený.'],
      ['v', 'Ve dveřích uviděli větvičku s bílými kuličkami. Zastavila se pod ní dvojice a dala si pusu.'],
      ['s', 'Já tohle v USA vídám často.'],
      ['j', 'Já si zase přeji, aby to jmelí přineslo domu štěstí.'],
      ['v', 'Pak Ježíšek vzal ze stolu jablko a rozkrojil ho napříč.'],
      ['j', 'Já jsem vždycky zvědavý, co o budoucím roce prozradí. Hvězdička! To bude dobrý rok.']
    ],
    otazky: [
      ['Kdy je Štědrý den?', ['24. prosince', 1], ['25. prosince', 0.5], ['6. prosince', 0], ['31. prosince', 0]],
      ['K čemu podle tradice slouží jmelí?', ['Přináší do domu štěstí', 1], ['Líbají se pod ním zamilovaní', 0.5], ['Odhání čerty', 0], ['Krmí se jím sobi', 0]],
      ['Který vánoční zvyk má prozradit, jaký bude příští rok?', ['Rozkrojení jablka', 1], ['Zdobení stromečku', 0], ['Pečení cukroví', 0], ['Psaní dopisu Ježíškovi', 0]]
    ]
  } },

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

  15: { typ: 'hra', hra: 'puzzle', nazev: 'Vánoční puzzle', ikona: '🧩' },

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

  20: { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – 3. díl', ikona: '🕯️', velky: true, pribeh: {
    dil: '3. díl',
    scena: [
      ['d', 'Ježíšek a Santa Claus soupeří, čí Vánoce jsou lepší – ty české, nebo americké. Pomoz Ježíškovi vrátit lidem vánoční náladu!'],
      ['d', 'Odpovídej podle českých tradic. Když vybereš americký zvyk, poradíš Ježíškovi jen napůl a dostaneš polovinu bodů.'],
      ['v', 'Santovi zakručelo v břiše tak hlasitě, že se sobi lekli.'],
      ['s', 'Já si představuju pořádného vypečeného krocana, jako mívají v USA.'],
      ['j', 'Já se zase těším, až o Štědrém večeru zavoní řízek nebo kapr a vedle bude mísa bramborového salátu.'],
      ['v', 'Na stěně visel kalendář. U 24. prosince stálo drobným písmem „Adam a Eva“.'],
      ['j', 'Já jim nesmím zapomenout popřát.'],
      ['v', 'Santa mezitím obrátil list zpátky.'],
      ['s', 'Já tuhle 5. prosince večer málem narazil do čerta! Vedle něj šel anděl a vousatý pán s berlou.'],
      ['j', 'Já Mikuláše dobře znám. Toho sis se mnou určitě nespletl.']
    ],
    otazky: [
      ['Co se u nás tradičně jí na Štědrý večer?', ['Kapr nebo řízek s bramborovým salátem', 1], ['Pečený krocan', 0.5], ['Svíčková na smetaně', 0], ['Pizza', 0]],
      ['Kdo má v kalendáři svátek 24. prosince?', ['Adam a Eva', 1], ['Štěpán', 0], ['Silvestr', 0], ['Mikuláš', 0]],
      ['Kdo chodí 5. prosince večer s čertem a andělem?', ['Mikuláš', 1], ['Ježíšek', 0], ['Tři králové', 0], ['Duch Vánoc', 0]]
    ]
  } },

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

  24: { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – finále', ikona: '🕯️', velky: true, pribeh: {
    dil: 'Finále',
    scena: [
      ['v', 'Přišel Štědrý den a mnoho lidí stále hledělo do displejů.'],
      ['s', 'Já jsem si myslel, že musím vyhrát. Teď ti chci raději pomoct.'],
      ['j', 'Já tvou pomoc rád přijmu.'],
      ['v', 'Vtom se mezi vločkami objevil Duch Vánoc.'],
      ['d', 'Já znám někoho, kdo vám může pomoct. Pozorného hráče, kterému v příběhu neunikla žádná maličkost.'],
      ['d', 'Každá správná odpověď rozsvítí jedno světýlko a vrátí lidem kousek vánoční nálady.']
    ],
    otazky: [
      ['Kdo Santovi v koupelně zmáčel vousy?', ['Kapr', 1], ['Sob Rudolf', 0], ['Kocour', 0], ['Pes', 0]],
      ['Bez čeho Santa nikdy neodlétá z USA?', ['Bez cukrové hůlky', 1], ['Bez perníčků', 0], ['Bez mapy', 0], ['Bez deštníku', 0]],
      ['Co našel Ježíšek v rozkrojeném jablku?', ['Hvězdičku', 1], ['Křížek', 0], ['Červíka', 0], ['Minci', 0]],
      ['Na koho Santa málem narazil 5. prosince večer?', ['Na čerta', 1], ['Na sněhuláka', 0], ['Na Ducha Vánoc', 0], ['Na Ježíška', 0]],
      ['Komu Ježíšek nesměl zapomenout popřát 24. prosince?', ['Adamovi a Evě', 1], ['Štěpánovi', 0], ['Mikulášovi', 0], ['Santovi', 0]]
    ],
    svetla: true,
    zaver: [
      ['v', 'S každou správnou odpovědí se rozzářilo jedno světýlko. Lidé začali zvedat oči, zdobit stromečky a povídat si.'],
      ['v', 'Ježíšek se konečně usmál a Santa zvolal své nejhlasitější:'],
      ['s', 'Ho ho ho!'],
      ['v', 'Vánoční nálada byla zpátky.']
    ]
  } }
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
