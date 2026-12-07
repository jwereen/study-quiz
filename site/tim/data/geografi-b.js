/* Geografi, Del 5–16 */
(function () {
  var S = window.QUIZDATA.geografi;
  S.varianter.forEach(function (v) { if (!v.niva) v.niva = 'E'; });
  var KD1 = "Månad | Temp (°C) | Nederbörd (mm)\nJan | 2 | 90\nApr | 14 | 40\nJul | 27 | 5\nOkt | 18 | 70";
  var KD2 = "Månad | Temp (°C) | Nederbörd (mm)\nJan | −12 | 30\nApr | −2 | 25\nJul | 14 | 60\nOkt | 0 | 40";
  var BT = "Land | Folkmängd (milj.) | Yta (1 000 km²)\nA | 1 400 | 3 200\nB | 85 | 380\nC | 10 | 450\nD | 220 | 920";
  var BT2 = "År | Befolkning i stad (%)\n1950 | 30\n1980 | 39\n2000 | 47\n2020 | 56";
  S.varianter.push(
    { namn: 'Kartor och koordinater', beskr: 'Latitud, longitud, skala, tidszoner, kartläsning', niva: 'E', f: [
      ['Vad kallas den tänkta linjen runt jorden som ligger 0° latitud?', 'Ekvatorn', 'Nollmeridianen', 'Vändkretsen', 'Polcirkeln', 'Ekvatorn delar jorden i norra och södra halvklotet.'],
      ['Vilken linje går genom Greenwich i London?', 'Nollmeridianen', 'Ekvatorn', 'Polcirkeln', 'Vändkretsen', 'Nollmeridianen = 0° longitud.'],
      ['Vad mäter latitud?', 'Avståndet norr eller söder om ekvatorn', 'Avståndet öster eller väster om Greenwich', 'Höjd över havet', 'Djup i havet', 'Latitud anges i grader norr/söder.'],
      ['Vad mäter longitud?', 'Avståndet öster eller väster om nollmeridianen', 'Avståndet norr eller söder om ekvatorn', 'Höjden på marken över havets nivå', 'Avståndet till närmaste hav eller sjö', 'Longitud anges i grader öster/väster.'],
      ['På en karta är skalan 1:100 000. 3 cm på kartan motsvarar…', '3 km', '300 m', '30 km', '300 km', '3 cm · 100 000 = 300 000 cm = 3 km.'],
      ['Vad visar höjdkurvorna på en karta?', 'Hur högt marken ligger över havet', 'Hur varmt det är på olika platser', 'Hur många människor som bor i området', 'Hur djupt havet är utanför kusten', 'Täta kurvor betyder brant terräng.'],
      ['Vad betyder det när höjdkurvorna ligger tätt på kartan?', 'Marken är brant', 'Marken är platt', 'Det finns en sjö', 'Det finns en väg', 'Tätt = snabb höjdförändring.'],
      ['Hur många tidszoner delas jorden in i, ungefär?', '24', '12', '7', '60', 'En tidszon är ungefär 15° bred.'],
      ['Om klockan är 12.00 i Sverige, vad är den ungefär i New York (6 timmar bakom)?', '06.00', '18.00', '12.00', '24.00', 'New York ligger väster om Sverige.'],
      ['Vad är en tematisk karta?', 'En karta som visar en särskild sak, till exempel befolkning', 'En karta som visar alla länder i världen', 'En karta som bara visar vägar och järnvägar', 'En karta som bara visar landets gränser', 'Exempel: klimatkarta, befolkningskarta.'],
      ['Vilken typ av karta visar länders gränser och städer?', 'Politisk karta', 'Fysisk karta', 'Klimatkarta', 'Sjökort', 'Politisk karta visar stater.'],
      ['Vad visar en fysisk karta?', 'Land, berg och vatten', 'Länders gränser', 'Politiska partier', 'Folkmängd', 'Fysisk karta visar naturen.']
    ] },
    { namn: 'Sverige: natur, städer och resurser', beskr: 'Landskap, naturresurser, näringsliv och befolkning', niva: 'E', f: [
      ['Vilken är Sveriges största sjö?', 'Vänern', 'Vättern', 'Mälaren', 'Hjälmaren', 'Vänern är den största i Sverige och Västeuropa.'],
      ['Vilket är Sveriges högsta berg?', 'Kebnekaise', 'Åreskutan', 'Sylarna', 'Hallandsåsen', 'Kebnekaise ligger i Lappland.'],
      ['Vilka tre landsdelar delas Sverige ofta in i?', 'Norrland, Svealand och Götaland', 'Skåne, Dalarna och Blekinge', 'Öst, väst och syd', 'Norr, mitt och Gotland', 'Landsdelarna har olika natur och näringar.'],
      ['Vilken naturresurs är viktig i Norrland?', 'Skog, vattenkraft och malm', 'Olja från djupa borrhål i marken', 'Kol från stora gruvor under jord', 'Diamanter från gamla vulkaner i fjällen', 'Norrland har skog och älvar med kraftverk.'],
      ['Var bryts järnmalm i Sverige?', 'Kiruna och Malmberget', 'Göteborg och Mölndal i Västsverige', 'Malmö och Lund i södra Skåne', 'Visby och Slite på Gotland', 'LKAB bryter malm i Norrbotten.'],
      ['Vilken är Sveriges största stad?', 'Stockholm', 'Göteborg', 'Malmö', 'Uppsala', 'Stockholm är huvudstad och största stad.'],
      ['Ungefär hur många invånare har Sverige?', '10,5 miljoner', '5 miljoner', '20 miljoner', '1 miljon', 'Befolkningen är koncentrerad till söder.'],
      ['Var bor de flesta svenskar?', 'I södra delarna och längs kusten', 'I fjällen och längs de stora älvarna', 'I norra Norrland nära gränsen mot Finland', 'På öarna i Östersjön och i skärgårdarna', 'Södra Sverige är tätbefolkat.'],
      ['Vilken sorts energikälla är vattenkraft?', 'Förnybar', 'Icke förnybar', 'Fossil', 'Kärnenergi', 'Älvarna ger el.'],
      ['Vad är Göta älv känd för?', 'Den rinner från Vänern ut i Kattegatt vid Göteborg', 'Den är Sveriges längsta älv från norr till söder', 'Den rinner genom Stockholm och ut i Östersjön', 'Den rinner från Vättern ut i Östersjön', 'Göta älv är viktig för industrin.'],
      ['Vad menas med glesbygd?', 'Ett område där få människor bor på stor yta', 'Ett område där många människor bor tätt tillsammans', 'Ett område som ligger vid kusten och har hamn', 'Ett område där industrin har sina största fabriker', 'Norrland har mycket glesbygd.'],
      ['Vilket hav ligger väster om Sverige?', 'Kattegatt och Skagerrak', 'Östersjön med Bottenviken och Bottenhavet', 'Medelhavet med Italien och Spanien', 'Barents hav i norra Ryssland och Norge', 'Östersjön ligger öster om Sverige.']
    ] },
    { namn: 'Befolkning och migration', beskr: 'Folkmängd, födelsetal, åldersstruktur, push- och pullfaktorer', niva: 'C', f: [
      ['Ungefär hur många människor bor på jorden i dag?', '8 miljarder', '4 miljarder', '6 miljarder', '12 miljarder', 'Befolkningen passerade 8 miljarder 2022.'],
      ['Vilka två länder har flest invånare?', 'Indien och Kina', 'USA och Ryssland', 'Brasilien och Nigeria', 'Japan och Indonesien', 'Indien och Kina har cirka 1,4 miljarder var.'],
      ['Vad menas med födelsetal?', 'Antal födda per 1 000 invånare och år', 'Antal dödsfall per 1 000 invånare och år', 'Antal personer som flyttar in per 1 000 och år', 'Antal giftermål per 1 000 invånare och år', 'Räknas oftast per 1 000 invånare.'],
      ['Vad menas med befolkningstäthet?', 'Antal invånare per kvadratkilometer', 'Antal städer i förhållande till landets yta', 'Medelåldern hos invånarna i ett land', 'Antal barn som varje kvinna får i genomsnitt', 'Täthet = invånare / yta.'],
      ['Vilket land har högst befolkningstäthet i tabellen?', 'A', 'B', 'C', 'D', 'A: ca 437 inv/km², D: 239, B: 224, C: 22.', BT],
      ['Vad är en push-faktor vid migration?', 'Något som får människor att lämna sin hemort, till exempel krig', 'Något som lockar människor till en ny plats', 'Ett bra jobb som finns på en ny plats', 'Goda möjligheter till skolgång i målområdet', 'Push = knuff bort.'],
      ['Vad är en pull-faktor vid migration?', 'Något som lockar människor till en ny plats, till exempel arbete', 'Krig och oroligheter på hemorten', 'Fattigdom och brist på arbete på hemorten', 'En naturkatastrof som drabbar hemorten', 'Pull = dragningskraft.'],
      ['Vad är skillnaden mellan flykting och arbetskraftsinvandrare?', 'Flyktingar flyr från förföljelse eller krig, arbetskraftsinvandrare flyttar för jobb', 'Det är samma sak, båda flyttar av samma skäl', 'Flyktingar flyttar för att få arbete i ett annat land', 'Arbetskraftsinvandrare flyr undan krig och förföljelse', 'Orsaken till flytten skiljer dem åt.'],
      ['Vad visar en befolkningspyramid?', 'Hur befolkningen fördelar sig på ålder och kön', 'Var folk bor i förhållande till städer och landsbygd', 'Hur många som arbetar i olika yrken i landet', 'Hur rika människor är i olika åldersgrupper', 'Bred bas betyder många barn.'],
      ['Vad betyder en smal bas i en befolkningspyramid?', 'Få barn föds', 'Många barn föds', 'Många dör unga', 'Många flyttar in', 'Smal bas = låga födelsetal.'],
      ['Vad menas med en åldrande befolkning?', 'Andelen äldre ökar', 'Andelen barn ökar', 'Alla blir äldre samtidigt', 'Befolkningen minskar snabbt', 'Vanligt i Europa och Japan.'],
      ['Vilken världsdel växer snabbast i befolkning?', 'Afrika', 'Europa', 'Nordamerika', 'Australien', 'Afrika har höga födelsetal.']
    ] },
    { namn: 'Städer och urbanisering', beskr: 'Urbanisering, megastäder, slum, stadsplanering', niva: 'C', f: [
      ['Vad menas med urbanisering?', 'När allt fler flyttar till städer', 'När städer rivs', 'När människor flyttar ut på landet', 'När industrin minskar', 'Sedan 2007 bor fler i städer än på landet.'],
      ['Vad kallas en stad med över 10 miljoner invånare?', 'Megastad', 'Småstad', 'Landsby', 'Villastad', 'Exempel: Tokyo och Delhi.'],
      ['Vilken är en av världens största städer?', 'Tokyo', 'Stockholm', 'Madrid', 'Oslo', 'Stor-Tokyo har över 35 miljoner invånare.'],
      ['Vad är en slum?', 'Ett område med dåliga bostäder och bristande service', 'Ett fint villaområde med stora trädgårdar', 'Ett industriområde med fabriker och lager', 'Ett köpcentrum med många olika butiker', 'Vanligt i snabbt växande städer.'],
      ['Vad kan orsaka urbanisering?', 'Jobb och bättre service i städer', 'Att allt fler flyttar från staden', 'Att jordbruket utvecklas', 'Att industrin stängs', 'Pull-faktorer lockar.'],
      ['Vad kan vara ett problem med snabb urbanisering?', 'Bostadsbrist, trafik och föroreningar', 'För få människor som bor i staden', 'För många åkrar inne i stadens centrum', 'För mycket tystnad i stadens parker och torg', 'Städerna måste planeras.'],
      ['Vad menas med hållbar stadsplanering?', 'Att bygga städer som minskar miljöpåverkan och ger bra liv', 'Att bygga så många hus som möjligt på kort tid', 'Att bygga bara bostäder och inga arbetsplatser', 'Att bygga bara vägar och parkeringsplatser', 'Exempel: kollektivtrafik och gröna ytor.'],
      ['Vilket fenomen kallas urban sprawl?', 'Att städer breder ut sig över stora områden', 'Att städer krymper och blir mindre över tid', 'Att människor flyttar från städer till landsbygden', 'Att städer byggs tätare och högre i centrum', 'Det kräver mer mark och transporter.'],
      ['Ungefär hur stor andel av världens befolkning bor i städer?', 'Drygt hälften', 'En tiondel', 'Nästan alla', 'En tredjedel', 'Andelen är ca 56 procent.', BT2],
      ['Hur har andelen stadsbor förändrats enligt tabellen?', 'Den har ökat från 30 till 56 procent', 'Den har minskat', 'Den har varit oförändrad', 'Den har ökat från 1 till 56 procent', 'Läs av tabellen.', BT2],
      ['Vad är en förort?', 'Ett bostadsområde utanför stadens centrum', 'Ett fängelse som ligger utanför en stor stad', 'En flygplats där många flygplan landar', 'Ett hamnområde med kranar och containrar', 'Förorter ligger nära större städer.'],
      ['Varför är kollektivtrafik bra i städer?', 'Den minskar trängsel och utsläpp', 'Den ökar biltrafiken', 'Den kräver fler parkeringar', 'Den förbjuder cyklar', 'Bättre för klimatet.']
    ] },
    { namn: 'Naturkatastrofer och risker', beskr: 'Jordbävning, vulkan, tsunami, orkan, översvämning, torka', niva: 'C', f: [
      ['Vad orsakar en tsunami?', 'Jordbävning eller vulkanutbrott under havet', 'Starka vindar som blåser över ett hav', 'Månens dragningskraft som skapar flodvågor', 'Kraftigt regn som faller över kusten', 'Stora vågor rör sig över havet.'],
      ['Vad kallas stormar över tropiska hav?', 'Orkaner, cykloner eller tyfoner', 'Tornados som uppstår över stora slätter', 'Snöstormar som drabbar kalla länder', 'Sandstormar som uppstår i stora öknar', 'Namnet beror på var de uppstår.'],
      ['Vilken region kallas Eldringen?', 'Området runt Stilla havet med många vulkaner och jordbävningar', 'Området runt Medelhavet med varma somrar', 'Området runt Sahara med stora sanddyner', 'Området runt Alperna med höga bergstoppar', 'Där möts flera plattor.'],
      ['Hur mäter man ofta en jordbävnings styrka?', 'Richterskalan eller momentmagnitud', 'Beaufortskalan som mäter vindens styrka', 'Celsiusskalan som mäter temperaturen', 'Decibelskalan som mäter ljudets styrka', 'Skalan ger styrka vid källan.'],
      ['Vad är en vulkan?', 'Ett berg där magma kan nå jordytan', 'En stor sjö som bildas i en gammal krater', 'En djup grotta som löper under marken', 'Ett högt vattenfall som störtar ned över en klippa', 'Utbrott släpper ut lava och aska.'],
      ['Vilket år drabbades Indiska oceanen av en stor tsunami?', '2004', '1995', '2012', '1980', 'Över 200 000 människor omkom.'],
      ['Varför är fattigare länder ofta hårdare drabbade av naturkatastrofer?', 'De har sämre byggnader och sämre beredskap', 'De har fler jordbävningar än rika länder', 'De har mer pengar att bygga starka hus för', 'De har ofta bättre varningssystem än rika länder', 'Sårbarhet beror på resurser.'],
      ['Vad menas med att ett område är sårbart?', 'Att det har stor risk att drabbas hårt', 'Att det är väldigt vackert och fint att besöka', 'Att det är tyst och lugnt hela året om', 'Att det är rikt och har många invånare', 'Risk beror på hot och sårbarhet.'],
      ['Vad gör man i ett jordbävningsområde för att minska skadorna?', 'Bygger jordbävningssäkra hus och övar evakuering', 'Bygger så höga hus som det bara går', 'Bygger närmare havet så att man ser vågorna', 'Ignorerar risken och hoppas att inget händer', 'Förebyggande åtgärder räddar liv.'],
      ['Vad orsakar torka?', 'Långvarig brist på nederbörd', 'För mycket regn under en lång tid', 'Kalla vindar som blåser från polerna', 'Stora havsvågor som sköljer över kusten', 'Torka påverkar jordbruk.'],
      ['Vilken typ av katastrof kan följa av kraftigt regn och snösmältning?', 'Översvämning', 'Vulkanutbrott', 'Jordbävning', 'Tsunami', 'Floder kan svämma över.'],
      ['Vilken är den vanligaste orsaken till jordbävningar?', 'Plattektonik', 'Starka vindar som blåser över stora hav', 'Havsvågor som slår mot kusterna', 'Regn som tränger ned i jorden', 'Spänningar mellan plattor.']
    ] },
    { namn: 'Klimatförändringar', beskr: 'Växthuseffekt, global uppvärmning, konsekvenser, Parisavtalet', niva: 'C', f: [
      ['Vad är växthuseffekten?', 'Gaser i atmosfären håller kvar värme från solen', 'Att växthus blir varma när solen skiner på dem', 'Att jorden blir kallare när molnen blir tjocka', 'Att solen blir starkare och värmer jorden mer', 'En naturlig effekt som förstärks av utsläpp.'],
      ['Vilken gas bidrar mest till den förstärkta växthuseffekten?', 'Koldioxid', 'Syre', 'Kväve', 'Helium', 'Koldioxid kommer bland annat från fossila bränslen.'],
      ['Vad är en källa till koldioxidutsläpp?', 'Förbränning av olja, kol och gas', 'Fotosyntes hos växter som tar upp koldioxid', 'Vindkraft som producerar el utan utsläpp', 'Solenergi som omvandlas till el i solceller', 'Fossila bränslen släpper ut CO₂.'],
      ['Ungefär hur mycket har jordens medeltemperatur ökat sedan 1800-talet?', 'Ca 1,1–1,2 grader', 'Ca 10 grader', 'Ca 0,01 grader', 'Ca 5 grader', 'Små förändringar ger stor effekt.'],
      ['Vad är en konsekvens av global uppvärmning?', 'Havsnivån stiger när isar smälter', 'Mer is bildas på polerna varje år', 'Mer snö faller över hela jorden jämt', 'Mindre vatten finns kvar i alla världshav', 'Havsnivån höjs och kuster hotas.'],
      ['Vad kallas det internationella klimatavtal som antogs 2015?', 'Parisavtalet', 'Kyotoprotokollet', 'Berlinavtalet', 'Rioavtalet', 'Målet är att begränsa uppvärmningen.'],
      ['Vad är målet i Parisavtalet?', 'Hålla uppvärmningen väl under 2 grader, helst 1,5', 'Hålla uppvärmningen under 10 grader hela vägen', 'Låta jorden värmas så mycket den vill', 'Stoppa all industri i hela världen direkt', 'Fördelen är att länder bidrar efter förmåga.'],
      ['Vad kan länder göra för att minska utsläppen?', 'Satsa på förnybar energi och effektivare transporter', 'Bygga fler kolkraftverk för att få mer el', 'Skära ned skog för att få mer odlingsmark', 'Öka biltrafiken genom att bygga fler vägar', 'Åtgärder krävs från alla.'],
      ['Vad menas med klimatanpassning?', 'Att anpassa samhället till de klimatförändringar som redan sker', 'Att ändra klimatet så att det blir kallare igen', 'Att stoppa alla utsläpp av växthusgaser helt', 'Att bygga värmare som värmer upp stora städer', 'Exempel: bättre översvämningsskydd.'],
      ['Varför är skogen viktig för klimatet?', 'Träd tar upp koldioxid när de växer', 'Träd släpper ut koldioxid när de växer upp', 'Träd ger inget syre och tar upp lite vatten', 'Träd värmer luften och gör klimatet varmare', 'Skog fungerar som kolsänka.'],
      ['Vad menas med klimatflykting?', 'Någon som tvingas lämna sitt hem på grund av klimatrelaterade förändringar', 'Någon som reser för nöjes skull till varma länder', 'Någon som bor i en kall stad långt uppe i norr', 'Någon som arbetar med klimatforskning vid ett universitet', 'Torka och höjd havsnivå driver flykt.'],
      ['Vad kan glaciärer och havsis berätta om klimatet?', 'Att de smälter snabbare när det blir varmare', 'Att de blir större när det blir varmare', 'Att de inte påverkas', 'Att de är otillgängliga', 'Smältande is är en tydlig signal.']
    ] },
    { namn: 'Energi, resurser och hållbar utveckling', beskr: 'Förnybart och fossilt, Agenda 2030, ekologiskt fotavtryck', niva: 'C', f: [
      ['Vilken energikälla är förnybar?', 'Vindkraft', 'Kol', 'Olja', 'Naturgas', 'Förnybara källor tar inte slut.'],
      ['Vilken energikälla är icke förnybar?', 'Olja', 'Solenergi', 'Vattenkraft', 'Biogas', 'Fossila bränslen bildas under miljontals år.'],
      ['Hur många globala mål finns i Agenda 2030?', '17', '8', '5', '30', 'Målen antogs av FN 2015.'],
      ['Vad menas med hållbar utveckling?', 'Utveckling som möter dagens behov utan att äventyra framtiden', 'Utveckling bara för rika länder och deras invånare', 'Utveckling som sker utan någon miljöhänsyn alls', 'Utveckling som innebär att tillväxten stoppas helt', 'Ekologisk, social och ekonomisk hållbarhet.'],
      ['Vilka tre dimensioner ingår i hållbar utveckling?', 'Ekologisk, social och ekonomisk', 'Politisk, religiös och teknisk', 'Fysisk, kemisk och biologisk', 'Nationell, regional och lokal', 'Alla tre hänger ihop.'],
      ['Vad mäter det ekologiska fotavtrycket?', 'Hur mycket naturresurser en person eller ett land använder', 'Hur stora skor en person eller ett land använder', 'Hur långt människor går i genomsnitt varje dag', 'Hur mycket skog som växer i ett land varje år', 'Mäts i globala hektar.'],
      ['Vad menas med att ta resurser från framtida generationer?', 'Att använda mer än jorden kan återskapa', 'Att spara resurser så att de räcker längre', 'Att dela rättvist mellan alla världens länder', 'Att återvinna alla material som man har använt', 'Överutnyttjande hotar framtiden.'],
      ['Vad är fairtrade?', 'Märkning som ska ge odlare rättvisare villkor', 'En tullavgift som tas ut på importerade varor', 'En sport som spelas i många länder världen över', 'Ett EU-förbud mot handel med utvecklingsländer', 'Odlare får bättre pris.'],
      ['Vilket av följande är ett exempel på hållbar konsumtion?', 'Laga och återanvända saker', 'Köpa nytt varje gång', 'Slänga det som är trasigt', 'Flyga så mycket som möjligt', 'Mindre avfall och utsläpp.'],
      ['Vad är cirkulär ekonomi?', 'Ett system där material återvinns och används igen', 'Ett runt hus där alla rum är lika stora', 'En butik som säljer bara cirkelformade saker', 'En bank som lånar ut pengar mot ränta', 'Mindre avfall, mer återbruk.'],
      ['Varför är vatten en viktig resurs?', 'Alla levande varelser behöver rent vatten', 'Det är billigt och finns överallt på jorden', 'Det finns bara i fjällen och i stora sjöar', 'Det behövs bara när man är törstig eller trött', 'Brist på vatten ger konflikter.'],
      ['Vilket av FN:s mål handlar om ren energi?', 'Hållbar energi för alla', 'Ingen fattigdom', 'Jämställdhet', 'Fredliga samhällen', 'Mål 7 i Agenda 2030.']
    ] },
    { namn: 'Länder och världsdelar', beskr: 'Asien, Afrika, Amerika, Oceanien: natur och befolkning', niva: 'C', f: [
      ['Vilken världsdel är störst till både yta och folkmängd?', 'Asien', 'Afrika', 'Europa', 'Sydamerika', 'Där finns ca 60 procent av jordens befolkning.'],
      ['Vilket berg är jordens högsta?', 'Mount Everest', 'Mont Blanc', 'Kilimanjaro', 'Kebnekaise', 'Ca 8 849 meter.'],
      ['Vilken är jordens största öken?', 'Sahara (varm öken)', 'Gobi i Mongoliet och norra Kina', 'Kalahari i södra Afrika', 'Atacama i norra Chile', 'Antarktis är störst om man räknar kalla öknar.'],
      ['Vilket land är störst i Sydamerika?', 'Brasilien', 'Argentina', 'Peru', 'Chile', 'Landet täcker nästan hälften av kontinenten.'],
      ['Vilken regnskog är världens största?', 'Amazonas', 'Kongo', 'Borneo', 'Sumatra', 'Amazonas är viktig för klimatet.'],
      ['Vilket land är folkrikast i Afrika?', 'Nigeria', 'Egypten', 'Sydafrika', 'Kenya', 'Nigeria har över 200 miljoner invånare.'],
      ['Vilken bergskedja löper längs Sydamerikas västkust?', 'Anderna', 'Alperna', 'Himalaya', 'Klippiga bergen', 'Anderna är världens längsta bergskedja.'],
      ['Vilket land är kontinent och land på en gång?', 'Australien', 'Kanada', 'Brasilien', 'Indien', 'Australien ligger i Oceanien.'],
      ['Vilket hav skiljer Europa från Afrika?', 'Medelhavet', 'Röda havet', 'Östersjön', 'Norra ishavet', 'Gibraltar sund är passagen.'],
      ['Vad är savann?', 'Ett gräsland med spridda träd', 'En tät regnskog med höga och täta träd', 'En torr öken med sand och sanddyner', 'En kall tundra där marken är frusen', 'Vanligt i Afrika.'],
      ['Vilken flod rinner genom Egypten?', 'Nilen', 'Amazonas', 'Donau', 'Rhen', 'Nilen är livsnerven för Egypten.'],
      ['Vilket land har flest invånare i Sydostasien?', 'Indonesien', 'Thailand', 'Vietnam', 'Filippinerna', 'Indonesien har ca 280 miljoner.']
    ] },
    { namn: 'Tolka klimatdiagram och data', beskr: 'Läsa av klimatdiagram, tabeller och statistik', niva: 'A', f: [
      ['Vilken månad är varmast?', 'Juli', 'Januari', 'April', 'Oktober', 'Högsta temperaturen är 27 °C i juli.', KD1],
      ['Vilken månad har mest nederbörd?', 'Januari', 'Juli', 'April', 'Oktober', '90 mm i januari.', KD1],
      ['Vilket klimat passar bäst in?', 'Medelhavsklimat med varma torra somrar', 'Tropiskt regnskogsklimat med regn varje dag', 'Tundraklimat med kalla vintrar och korta somrar', 'Ökenklimat där det nästan aldrig regnar', 'Mild vinter, torr och varm sommar.', KD1],
      ['Hur stor är temperaturskillnaden mellan varmaste och kallaste månaden?', '25 °C', '27 °C', '2 °C', '15 °C', '27 − 2 = 25.', KD1],
      ['Vilket klimat passar bäst in?', 'Subarktiskt klimat med kalla vintrar', 'Tropiskt regnskogsklimat med regn varje dag', 'Tropiskt monsunklimat med kraftiga regn', 'Ökenklimat där det nästan aldrig regnar', 'Vintern är mycket kall.', KD2],
      ['Vilken månad är kallast?', 'Januari', 'Juli', 'April', 'Oktober', '−12 °C i januari.', KD2],
      ['Hur stor är medeltemperaturen för de fyra månaderna i tabellen?', '0 °C', '14 °C', '−12 °C', '−2 °C', '(−12 − 2 + 14 + 0)/4 = 0.', KD2],
      ['Hur stor är skillnaden mellan juli och januari?', '26 °C', '14 °C', '12 °C', '2 °C', '14 − (−12) = 26.', KD2],
      ['Vad betyder en hög årlig nederbörd?', 'Mycket regn eller snö under året', 'Torka som drabbar jordbruket i området', 'Låg luftfuktighet och klart väder', 'Mycket sol och få molnbildningar över året', 'Mäts i millimeter.'],
      ['Vilket diagram används ofta för klimat?', 'Ett klimatdiagram med staplar för nederbörd och kurva för temperatur', 'Cirkeldiagram där varje månad är en sektor', 'Punktdiagram där varje månad är en punkt', 'Lådagram som visar min och max varje år', 'Staplar + kurva ger överblick.'],
      ['Vad visar tabellen över stadsbefolkning?', 'Att andelen stadsbor har ökat över tid', 'Att andelen stadsbor har minskat över tid', 'Att alla människor bor på landet i dag', 'Att världens befolkning har blivit mindre', 'Från 30 till 56 procent.', BT2],
      ['Hur kan du förklara utvecklingen i tabellen?', 'Fler flyttar till städer för arbete och service', 'Fler människor flyttar från städerna till landet', 'Städerna har blivit mindre och färre', 'Jordbruket växer så kraftigt att alla bor där', 'Urbanisering.', BT2]
    ] },
    { namn: 'Orsak, konsekvens och samband', beskr: 'Förklara geografiska samband på flera nivåer', niva: 'A', f: [
      ['Vilken är en orsak till att havsnivån stiger?', 'Smältande inlandsis och att vattnet utvidgas när det blir varmare', 'Att mer regn faller över landområden', 'Att månen kommer närmare jorden varje år', 'Att floder rinner snabbare mot haven', 'Två processer bidrar.'],
      ['Vilken är en konsekvens av avskogning i Amazonas?', 'Mindre koldioxid tas upp och arter förlorar sina livsmiljöer', 'Mer regn faller över hela världen jämt', 'Det växer mer skog i hela Sydamerika', 'Klimatet blir kallare i hela regionen', 'Avskogning påverkar både klimat och natur.'],
      ['Varför är Sahara torrt?', 'Området ligger i ett högtrycksbälte med nedåtgående, torr luft', 'Det ligger nära polerna där kall luft sjunker', 'Höga bergskedjor fångar allt regn från havet', 'Det ligger nära havet och får mycket fukt', 'Luftcirkulationen styr klimatet.'],
      ['Varför får Norge och Sverige mildare klimat än platser på samma breddgrad som Kanada?', 'Golfströmmen för med varmt vatten', 'De ligger närmare ekvatorn än Kanada gör', 'De har mer sol än alla andra länder i världen', 'De har fler vulkaner som värmer upp luften', 'Havsströmmar värmer.'],
      ['Varför bor många människor på floddeltan?', 'Fruktbar jord och tillgång till vatten', 'Marken är mager och svår att odla på', 'Det råder brist på vatten och mat', 'Det finns få människor som bor där i dag', 'Odling och handel.'],
      ['Vad kan en konsekvens av snabb urbanisering vara?', 'Slum, trafikproblem och brist på bostäder', 'Fler åkrar och mer jordbruk inne i städerna', 'Mer orörd natur kring alla större städer', 'Färre jobb i alla städer på en gång', 'Stadsplanering behövs.'],
      ['Hur kan klimatförändringar påverka jordbruket?', 'Torka och översvämningar kan skada skördarna', 'Alla odlingar blir bättre och ger högre skördar', 'Jordbruket påverkas inte alls av klimatet', 'Det blir kallare över hela jorden och skördarna ökar', 'Effekter varierar.'],
      ['Varför kan en jordbävning få större skador i en fattig stad?', 'Byggnaderna är ofta sämre och beredskapen lägre', 'Jordbävningen är starkare i fattiga städer än i rika', 'Fattiga städer ligger alltid närmare vulkaner', 'Det bor alltid fler människor i fattiga städer', 'Sårbarhet påverkar.'],
      ['Vilket samband finns mellan befolkningsökning och resursanvändning?', 'Fler människor kan öka efterfrågan på mat, vatten och energi', 'Fler människor minskar efterfrågan på mat och vatten', 'Det finns inget samband mellan folkmängd och resurser', 'Resursanvändningen minskar alltid när fler föds', 'Men det beror även på konsumtion.'],
      ['Varför är Sverige glest befolkat i norr?', 'Kallt klimat och långa avstånd gör att färre bosätter sig där', 'Det finns inga naturresurser i norra Sverige', 'Det saknas vatten i hela norra Sverige', 'Det saknas skog att bo och arbeta i', 'Natur och klimat styr.'],
      ['Hur påverkar monsunen livet i Sydasien?', 'Regnet ger vatten för odling men kan orsaka översvämningar', 'Den ger bara torka och aldrig någon nederbörd', 'Den ger bara snö över hela området', 'Den påverkar inte jordbruket i regionen', 'Årstidsberoende vindar.'],
      ['Vad menas med att ett problem är globalt?', 'Det berör många länder och kräver samarbete', 'Det finns bara i ett enda land och ingen annan', 'Det finns bara i Europa och ingen annanstans', 'Det är oviktigt och bör ignoreras av länder', 'Exempel: klimat och handel.']
    ] },
    { namn: 'Resonera om hållbarhet och rättvisa', beskr: 'Väga för och emot, flera perspektiv, egna slutsatser', niva: 'A', f: [
      ['Vilket argument stödjer satsning på kollektivtrafik?', 'Det minskar utsläppen och trängseln i städerna', 'Det gör bilar billigare och lättare att köpa', 'Det ger fler parkeringsplatser i stadens centrum', 'Det ökar vägbyggandet och bilarnas framkomlighet', 'Miljö och framkomlighet.'],
      ['Vilket motargument kan man ha mot att bygga fler vindkraftverk?', 'De kan påverka landskapet och djurlivet', 'De släpper ut mycket koldioxid när de drivs', 'De är dyra att driva och ger mycket avfall', 'De ger ingen el alls och gör landskapet fult', 'Alla energikällor har nackdelar.'],
      ['Varför är det en rättvisefråga att rika länder släpper ut mest?', 'Fattiga länder drabbas hårt trots mindre utsläpp', 'Rika länder drabbas hårdast av klimatförändringarna', 'Fattiga länder släpper ut mest växthusgaser', 'Alla länder drabbas lika hårt av klimatförändringarna', 'Klimaträttvisa.'],
      ['Vad menas med att en lösning är kortsiktig?', 'Den löser ett problem nu men kanske inte på sikt', 'Den håller i hundra år och löser problemet för alltid', 'Den är billig att genomföra men dålig för miljön', 'Den är dyr att genomföra men håller för alltid', 'Långsiktiga lösningar behövs.'],
      ['Vilket förslag är mest hållbart för en stad?', 'Fler cykelbanor och gröna ytor tillsammans med kollektivtrafik', 'Fler motorvägar och större parkeringsplatser', 'Färre träd och mer asfalt i centrum', 'Fler parkeringsplatser för bilar vid alla butiker', 'Flera dimensioner förbättras.'],
      ['Varför kan det vara svårt att enas om klimatåtgärder?', 'Länder har olika intressen och olika ekonomier', 'Alla länder tycker lika och har samma ekonomi', 'Det finns ingen forskning om klimatet i världen', 'Åtgärderna är alldeles för billiga för alla länder', 'Förhandlingar kräver kompromisser.'],
      ['Vad menas med en målkonflikt?', 'När två mål är svåra att uppnå samtidigt', 'När två lag möts i en match om samma mål', 'När ett mål är fel och måste göras om', 'När ingen vill ha några mål i en organisation', 'Exempel: ekonomisk tillväxt och minskade utsläpp.'],
      ['Vilket är ett bra sätt att värdera information om klimatet?', 'Kontrollera vem som har skrivit och vilka belägg som finns', 'Läsa en enda blogg och lita på den helt', 'Lita på vad som står i kommentarsfält på nätet', 'Välja den källa som är mest sensationell', 'Källkritik.'],
      ['Vad är skillnaden mellan miljö och klimat?', 'Miljö är allt omkring oss, klimat är medelvädret under lång tid', 'Miljö och klimat är samma sak och betyder lika', 'Klimat är lokalt och miljö är bara globalt', 'Miljö gäller bara djur och inte människor', 'Klimat är en del av miljön.'],
      ['Vilken åtgärd kan en enskild person göra?', 'Äta mer växtbaserat, resa mer klimatsmart och minska avfall', 'Köpa fler saker för att stödja ekonomin', 'Flyga oftare för att besöka fler länder', 'Låta lampan vara tänd så att det blir ljust', 'Små val tillsammans gör skillnad.'],
      ['Varför behövs både lokala och globala insatser?', 'Problemen finns på flera nivåer och påverkar varandra', 'Bara lokala insatser behövs eftersom de är billiga', 'Bara globala insatser behövs eftersom de gäller alla', 'Inga insatser behövs eftersom problemen löser sig', 'Samarbete.'],
      ['Vilken slutsats är rimligast efter att ha vägt för- och nackdelar med kärnkraft?', 'Den ger lite koldioxid men skapar avfall och risker', 'Den är helt riskfri och släpper inte ut något avfall', 'Den är helt oanvändbar och ger ingen el alls', 'Den släpper ut mest koldioxid av alla energikällor', 'Ingen energikälla är perfekt.']
    ] },
    { namn: 'Provträning blandat', beskr: 'Blandade frågor i provets stil', niva: 'A', f: [
      ['Vad kallas den linje som delar jorden i norra och södra halvklotet?', 'Ekvatorn', 'Nollmeridianen', 'Polcirkeln', 'Vändkretsen', 'Latitud 0°.'],
      ['Vilken är den vanligaste orsaken till jordbävningar?', 'Rörelser mellan jordskorpsplattor', 'Starka vindar som blåser över stora hav', 'Havsvågor som slår mot kusterna', 'Regn som tränger ned i jorden', 'Plattektonik.'],
      ['Vad kännetecknar en megastad?', 'Den har över 10 miljoner invånare', 'Den har över 1 miljon invånare', 'Den ligger alltid vid havet', 'Den är huvudstad i sitt land', 'Exempel: Tokyo.'],
      ['Vilken gas bidrar mest till växthuseffekten?', 'Koldioxid', 'Syre', 'Kväve', 'Argon', 'Från fossila bränslen.'],
      ['Vad visar en befolkningspyramid?', 'Ålders- och könsfördelning', 'Var folk bor i förhållande till städer och landsbygd', 'Hur många som arbetar i olika yrken i landet', 'Hur rika människor är i olika åldersgrupper', 'Bred bas = höga födelsetal.'],
      ['Vilken är Sveriges högsta fjäll?', 'Kebnekaise', 'Sylarna', 'Åreskutan', 'Kinnekulle', 'Ligger i Lappland.'],
      ['Vad är en push-faktor?', 'Något som får människor att lämna ett område', 'Något som lockar människor till ett område', 'Ett jobbtillfälle i en annan stad', 'En bra skola som finns i en annan region', 'Exempel: krig och torka.'],
      ['Vad menas med hållbar utveckling?', 'Utveckling som tar hänsyn till både nuvarande och kommande generationer', 'Utveckling bara för rika länder och deras invånare', 'Utveckling som sker utan någon miljöhänsyn alls', 'Utveckling som innebär att tillväxten stoppas helt', 'Ekologiskt, socialt och ekonomiskt.'],
      ['Vilket klimat har Sahara?', 'Öken', 'Tundra', 'Regnskog', 'Medelhav', 'Mycket lite nederbörd.'],
      ['Vilken är världens största regnskog?', 'Amazonas', 'Kongo', 'Borneo', 'Daintree', 'Ligger i Sydamerika.'],
      ['Vad är en tsunami?', 'Stor havsvåg orsakad av ett undervattensutbrott eller jordbävning', 'En kraftig storm över ett varmt hav', 'En flodvåg som uppstår efter kraftigt regn', 'En vindstöt som uppstår över ett öppet hav', 'Förstör kuster.'],
      ['Vad är förnybar energi?', 'Energi som inte tar slut, till exempel sol och vind', 'Energi från olja och kol som bildats under miljoner år', 'Energi från naturgas som pumpas upp ur marken', 'Energi från kärnkraftsavfall som lagras under jord', 'Förnybar = återkommande.']
    ] }
  );
})();
