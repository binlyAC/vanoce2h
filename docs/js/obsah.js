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
  1:  { typ: 'hra', hra: 'pexeso', nazev: 'Vánoční pexeso', ikona: '🃏' },

  2:  { typ: 'kviz', nazev: 'Advent a adventní věnec', ikona: '🕯️', otazky: [
    ['Kolik svíček bývá na tradičním adventním věnci?', '4', '3', '5', '7'],
    ['Co znamená slovo advent (z latinského adventus)?', 'Příchod', 'Čekání', 'Světlo', 'Půst'],
    ['Kdy začíná advent?', 'Čtvrtou neděli před Štědrým dnem', '1. prosince', 'Na svatého Mikuláše', 'Na svatého Martina'],
    ['Jak se lidově říká čtvrté, poslední adventní neděli?', 'Zlatá', 'Stříbrná', 'Bronzová', 'Železná'],
    ['Kterou adventní neděli se lidově říká bronzová?', 'Druhou', 'První', 'Třetí', 'Čtvrtou'],
    ['Jakou barvu má v katolické tradici svíčka, která se zapaluje třetí adventní neděli?', 'Růžovou', 'Zlatou', 'Bílou', 'Zelenou'],
    ['V které zemi vznikl první adventní věnec?', 'V Německu', 'V Itálii', 'Ve Francii', 'V Rakousku'],
    ['Jak se jmenují ranní adventní mše, které se konají ještě za tmy?', 'Roráty', 'Půlnoční', 'Koledy', 'Litanie'],
    ['Čím býval advent dříve kromě čekání na Vánoce?', 'Obdobím půstu', 'Obdobím plesů', 'Obdobím sklizně', 'Obdobím her a karnevalů']
  ] },

  3:  { typ: 'hra', hra: 'darky', nazev: 'Chytej dárky', ikona: '🎁' },

  4:  { typ: 'kviz', nazev: 'Svatá Barbora a Mikuláš', ikona: '🌸', otazky: [
    ['Kdy má svátek svatá Barbora?', '4. prosince', '6. prosince', '13. prosince', '1. prosince'],
    ['Co se podle tradice řeže na svatou Barboru?', 'Třešňové větvičky', 'Jmelí', 'Smrkové větve', 'Vrbové proutky'],
    ['Co podle pověry znamená, když barborka do Štědrého dne rozkvete?', 'Svobodná dívka se do roka vdá', 'Budou bílé Vánoce', 'Rodina zbohatne', 'Přijde tuhá zima'],
    ['Čí patronkou je svatá Barbora?', 'Horníků', 'Rybářů', 'Kuchařů', 'Lékařů'],
    ['Kdy večer chodí Mikuláš s čertem a andělem po domech?', '5. prosince', '4. prosince', '13. prosince', '23. prosince'],
    ['Kým byl skutečný svatý Mikuláš?', 'Biskupem v maloasijské Myře', 'Římským císařem', 'Českým knížetem', 'Mnichem z Prahy'],
    ['Co tradičně dostanou od Mikuláše zlobivé děti?', 'Uhlí a brambory', 'Sušené švestky', 'Hrách a čočku', 'Prázdný pytel'],
    ['Čím čert při mikulášské obchůzce chřestí?', 'Řetězem', 'Zvonečkem', 'Klíči', 'Hrncem'],
    ['Ze kterého světce vznikla postava Santa Clause?', 'Ze svatého Mikuláše', 'Ze svatého Václava', 'Ze svatého Štěpána', 'Ze svatého Martina']
  ] },

  5:  { typ: 'hra', hra: 'mikulas', nazev: 'Mikulášův noční let', ikona: '🛷' },

  6:  { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – 1. díl', ikona: '🕯️', velky: true, pribeh: {
    dil: '1. díl',
    scena: [
      ['d', 'Ježíškovi vítr odfoukl z obláčku seznam dárků a roztrhal ho na kousky. Teď jsou rozházené po celém Česku!'],
      ['d', 'Santa slíbil, že pomůže hledat. Má ale podmínku: chce zjistit, jestli jsou české Vánoce opravdu lepší než ty americké.'],
      ['d', 'Odpovídej podle českých tradic. Když vybereš americký zvyk, poradíš Ježíškovi jen napůl a dostaneš polovinu bodů.'],
      ['v', 'Nad zasněženou vesnicí přistály se zvoněním sáně. Ježíšek už čekal na obláčku a nervózně si mnul ruce.'],
      ['s', 'Ho ho ho! Tak kde jsi ten seznam ztratil? Mám GPS, osm sobů a skoro nulovou trpělivost.'],
      ['j', 'Kdybych to věděl, nepotřeboval bych tě. Začneme v tomhle domě, svítí se tam.'],
      ['v', 'Z koupelny se ozvalo šplouchnutí. Santa nakoukl dovnitř a rozzářil se.'],
      ['s', 'Oni mají ve vaně rybu! To je jejich mazlíček? Pojmenuju ho Rudolf Druhý.'],
      ['j', 'To je kapr. Moc si na něj nezvykej… Ale podívej, na kraji vany je přilepený kousek mého seznamu!'],
      ['v', 'V kuchyni voněly plné plechovky cukroví. Santa se okamžitě začal rozhlížet po sklenici mléka.'],
      ['s', 'Kde mi nechali sušenky a mléko? U nás je dostávám v každém domě.'],
      ['j', 'Tady se cukroví peče už týdny dopředu a jí ho celá rodina. Ale jeden rohlíček ti dám, když mi pomůžeš hledat dál.'],
      ['s', 'Dva rohlíčky. A plácneme si.']
    ],
    otazky: [
      ['Kam se u nás tradičně dávají vánoční dárky?', ['Pod stromeček', 1], ['Do punčoch na krbu', 0.5], ['Za okno', 0], ['Pod polštář', 0]],
      ['Co někteří lidé udělají s kaprem z vany, když ho nechtějí sníst?', ['Pustí ho zpátky do rybníka nebo řeky', 1], ['Nechají ho v akváriu až do jara', 0], ['Darují ho do zoo', 0], ['Pošlou ho Ježíškovi', 0]],
      ['Které cukroví se peče z křehkého těsta a slepuje marmeládou?', ['Linecké', 1], ['Čokoládové cookies', 0.5], ['Vanilkové rohlíčky', 0], ['Kokosky', 0]]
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

  12: { typ: 'hra', hra: 'skritci', nazev: 'Chyť skřítka', ikona: '🧝' },

  13: { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – 2. díl', ikona: '🕯️', velky: true, pribeh: {
    dil: '2. díl',
    scena: [
      ['d', 'Hledání pokračuje! Ježíšek se Santou už mají první kousek seznamu. Kde bude další?'],
      ['d', 'Odpovídej podle českých tradic. Když vybereš americký zvyk, poradíš Ježíškovi jen napůl a dostaneš polovinu bodů.'],
      ['v', 'Byl večer 13. prosince. Santa si v jedné uličce zrovna zapisoval, kam všude musí ještě do Vánoc doletět.'],
      ['v', 'Najednou se ze tmy vynořila postava v bílém s husím křídlem v ruce.'],
      ['s', 'Duch! Ježíšku, tady straší! Schovej mě!'],
      ['j', 'To není duch, to je Lucie. Dneska večer chodí po domech a kontroluje, jestli lidi uklidili a nelenoší.'],
      ['v', 'Lucie si Santu přísně prohlédla, oprášila mu husím křídlem čepici a podala Ježíškovi kousek seznamu, který našla při úklidu.'],
      ['s', 'Dobře, uznávám. Tohle je děsivější než všichni naši skřítci.'],
      ['v', 'V okně nedalekého domu stála váza se suchými větvičkami.'],
      ['s', 'Proč mají ve váze suché klacky? To jim nikdo nekoupil kytky?'],
      ['j', 'To jsou třešňové větvičky. Řežou se 4. prosince, na svatou Barboru. Když do Vánoc rozkvetou, dívka se do roka vdá.'],
      ['s', 'A kdy se tady vlastně rozbalují dárky? U nás až 25. ráno a děti kvůli tomu nemůžou celou noc spát.'],
      ['j', 'Tady už 24. večer po večeři. Jakmile zazvoní zvoneček.']
    ],
    otazky: [
      ['Kdy se u nás rozbalují vánoční dárky?', ['Na Štědrý večer po večeři', 1], ['25. prosince ráno', 0.5], ['6. prosince ráno', 0], ['Na Silvestra o půlnoci', 0]],
      ['Kdo chodí 13. prosince v bílém a hlídá, jestli lidé nelenoší?', ['Lucie', 1], ['Barborka', 0], ['Anděl', 0], ['Bílá paní', 0]],
      ['Kdy se řežou třešňové větvičky, aby do Vánoc rozkvetly?', ['4. prosince na svatou Barboru', 1], ['Na Štědrý den ráno', 0], ['Na svatého Martina', 0], ['První adventní neděli', 0]]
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

  17: { typ: 'hra', hra: 'cukrovi', nazev: 'Pečeme cukroví', ikona: '🥣' },

  18: { typ: 'kviz', nazev: 'Zimní příroda a zvířata', ikona: '🦌', otazky: [
    ['Které zvíře NEMÁ zimní spánek ani zimní klid?', 'Liška', 'Medvěd', 'Svišť', 'Jezevec'],
    ['Který pták odlétá na zimu do teplých krajin?', 'Špaček obecný', 'Sojka obecná', 'Brhlík lesní', 'Sýkora koňadra'],
    ['Který strom se NEpoužívá jako vánoční stromeček?', 'Modřín', 'Borovice', 'Smrk', 'Jedle'],
    ['Jak se nazývají ledové krystalky, které se v mrazu tvoří na trávě?', 'Jinovatka', 'Sníh', 'Rampouch', 'Mlžina'],
    ['Jak se odborně nazývá zimní spánek zvířat?', 'Hibernace', 'Emigrace', 'Deportace', 'Meditace'],
    ['Který strom na zimu shazuje jehličí?', 'Modřín', 'Smrk', 'Borovice', 'Jedle'],
    ['Který pták si v mrazu vyhrabává ve sněhu noru, aby se v ní ohřál?', 'Tetřev hlušec', 'Kos černý', 'Strakapoud velký', 'Sýkora modřinka']
  ] },

  19: { typ: 'hra', hra: 'koulovacka', nazev: 'Mistrovská střelnice', ikona: '🎯', tezsi: true },

  20: { typ: 'hra', hra: 'pribeh', nazev: 'Ježíšek vs. Santa – 3. díl', ikona: '🕯️', velky: true, pribeh: {
    dil: '3. díl',
    scena: [
      ['d', 'Kousky seznamu se pomalu skládají dohromady. Chybí už jen poslední!'],
      ['d', 'Odpovídej podle českých tradic. Když vybereš americký zvyk, poradíš Ježíškovi jen napůl a dostaneš polovinu bodů.'],
      ['v', 'Na Štědrý den ráno Santovi hlasitě zakručelo v břiše.'],
      ['s', 'Dáme si snídani? Nejlíp lívance se sirupem a k obědu pořádného krocana.'],
      ['j', 'Kdo vydrží celý den nejíst, uvidí večer zlaté prasátko. Nechceš to zkusit?'],
      ['s', 'Zlaté prasátko? Pro to vydržím cokoliv!'],
      ['v', 'Vydržel přesně do oběda. Pak začal po očku pokukovat po sobím krmení.'],
      ['v', 'Večer nahlédli do okna jednoho domu. Rodina zrovna prostírala stůl a jeden talíř zůstal prázdný.'],
      ['s', 'Pro koho je ten talíř? Ještě někdo přijde?'],
      ['j', 'Prostírá se pro nečekaného hosta, aby nikdo nebyl na Vánoce sám. A myslím, že dneska to budeš ty.'],
      ['v', 'A opravdu. Hospodyně Santu zahlédla za oknem, pozvala ho dál a posadila ho k prázdnému talíři. Na stůl přišla polévka a smažený kapr s bramborovým salátem.'],
      ['s', 'Tohle je lepší než krocan. Ale v Americe to nikomu neříkej. A kde je to zlaté prasátko?'],
      ['j', 'To uvidí jen ten, kdo vydržel celý den. Ne ten, kdo okusoval sobí krmení.'],
      ['v', 'Když Santa po večeři zvedl talíř, našel pod ním kapří šupinu pro štěstí… a poslední kousek seznamu!']
    ],
    otazky: [
      ['Co se tradičně jí na Štědrý večer?', ['Smažený kapr nebo řízek s bramborovým salátem', 1], ['Pečený krocan', 0.5], ['Svíčková na smetaně', 0], ['Pizza', 0]],
      ['Co má podle pověry uvidět ten, kdo na Štědrý den vydrží nejíst?', ['Zlaté prasátko', 1], ['Betlémskou hvězdu', 0], ['Ježíška', 0], ['Svou budoucí lásku', 0]],
      ['Proč se na Štědrý večer prostírá jeden talíř navíc?', ['Pro nečekaného hosta', 1], ['Pro Ježíška', 0], ['Pro kapra', 0], ['Na kosti a šupiny', 0]]
    ]
  } },

  21: { typ: 'kviz', nazev: 'Herní dárky pod stromeček', ikona: '🎧', otazky: [
        ['Kdy se víc hodí darovat herní předplatné (Game Pass, PS Plus) než jednu hru?', 'Když hráč rád zkouší různé hry', 'Když nemá žádné herní zařízení', 'Když chce jednu sběratelskou edici', 'Když potřebuje větší úložiště'],
        ['Na co se dívat při výběru herního headsetu?', 'Konektor, pohodlí a mikrofon', 'Kolik disků do něj jde vložit', 'Podporu 4K Blu-ray filmů', 'Slot na paměťovou kartu'],
        ['Co potěší hráče, kterému dochází místo na hry?', 'Externí disk nebo větší úložiště', 'Silikonové krytky na páčky', 'Stojánek na krabičky her', 'Fólie na displej mobilu'],
        ['Co znamená označení PEGI 18 na obalu hry?', 'Hra je jen pro dospělé od 18 let', 'Hru hraje až 18 hráčů naráz', 'Příběh trvá zhruba 18 hodin', 'Hra je pro děti pod dohledem rodičů'],
        ['Proč zjistit, jakou verzi PS5 má obdarovaný, než mu koupíš hru na disku?', 'Digital Edition bez mechaniky disky nepřehraje', 'Starší PS5 hrají jen stažené hry', 'Disky fungují jen bez internetu', 'Každá verze má jiný tvar krabičky']
      ] },

  22: { typ: 'hra', hra: 'skritci', nazev: 'Návrat skřítků', ikona: '🧝', tezsi: true },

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
      ['v', 'Seznam byl konečně celý. Jenže než se rodiny dojí, musí být všechny dárky pod stromečky.'],
      ['j', 'Tolik domů za jeden večer… To nestihnu.'],
      ['s', 'Na to máš mě. Mám osm sobů, rychlé sáně a za celý den jsem skoro nic nejedl, takže jsem lehčí.'],
      ['v', 'Sáně se rozletěly nad zasněženou krajinou. Ježíšek nosil dárky pod stromečky a Santa hlídal, aby nikde nezazvonil zvoneček dřív.'],
      ['v', 'V posledním domě pouštěly děti v umyvadle lodičky z ořechových skořápek se svíčkou.'],
      ['s', 'Co to dělají? Závody?'],
      ['j', 'Věští budoucnost. Čí lodička odpluje daleko od kraje, toho čeká dlouhá cesta. Komu zůstane u kraje, ten zůstane doma.'],
      ['v', 'Santa si jednu lodičku pustil taky. Okamžitě odplula až na druhý konec umyvadla.'],
      ['s', 'Vidíš? Dlouhá cesta. Stejně musím zpátky do Ameriky, tam na mě taky čekají.'],
      ['v', 'Než odletěl, ukázal mu Ježíšek ještě jeden zvyk. Santa se postavil zády ke dveřím a hodil botou přes rameno. Bota dopadla špičkou ke dveřím.'],
      ['j', 'Tak to tě letos čeká cesta z domu. Teda spíš let.'],
      ['s', 'Uznávám, Ježíšku. Vaše Vánoce jsou tišší, ale mají víc kouzla. Příští rok ti se seznamem pomůžu zase.'],
      ['v', 'Vtom se mezi vločkami objevil Duch Vánoc.'],
      ['d', 'Ještě jedna věc. Chci vědět, jestli si celý příběh pamatuje i náš hráč.'],
      ['d', 'Každá správná odpověď rozsvítí jedno světýlko na stromečku.']
    ],
    otazky: [
      ['Co Ježíškovi odfoukl vítr?', ['Seznam dárků', 1], ['Zvoneček', 0], ['Sáně', 0], ['Mapu Česka', 0]],
      ['Jak chtěl Santa pojmenovat kapra ve vaně?', ['Rudolf Druhý', 1], ['Pepík', 0], ['Šupinka', 0], ['Mr. Fish', 0]],
      ['Koho se Santa 13. prosince lekl?', ['Lucie', 1], ['Čerta', 0], ['Sněhuláka', 0], ['Skřítka', 0]],
      ['Kde Santa našel poslední kousek seznamu?', ['Pod talířem pro nečekaného hosta', 1], ['Pod stromečkem', 0], ['Ve vaně u kapra', 0], ['V lodičce z ořechu', 0]],
      ['Kam mířila špička Santovy boty?', ['Ke dveřím', 1], ['Ke stromečku', 0], ['Do kuchyně', 0], ['K oknu', 0]]
    ],
    svetla: true,
    zaver: [
      ['v', 'S každou správnou odpovědí se na stromečku rozsvítilo jedno světýlko.'],
      ['v', 'Ve všech domech zazvonil zvoneček a pod stromečky čekaly dárky. Přesně podle seznamu.'],
      ['j', 'Děkuju. Tobě i Santovi.'],
      ['s', 'Ho ho ho! Veselé Vánoce!']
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
