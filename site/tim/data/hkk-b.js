/* Hem- och konsumentkunskap, Del 5–15 */
(function () {
  var S = window.QUIZDATA.hkk;
  S.varianter.forEach(function (v) { if (!v.niva) v.niva = 'E'; });
  var B1 = "Månadsbudget\nInkomst efter skatt | 6 000 kr\nHyra | 2 000 kr\nMat | 1 800 kr\nTelefon | 300 kr\nBuss | 500 kr\nNöje | 600 kr";
  var M1 = "Innehåll per 100 g\nEnergi | 420 kcal\nFett | 20 g\nvarav mättat | 12 g\nKolhydrater | 52 g\nvarav socker | 31 g\nFiber | 2 g\nProtein | 6 g";
  S.varianter.push(
    { namn: 'Näringsämnen', beskr: 'Kolhydrater, protein, fett, vitaminer och mineraler', niva: 'E', f: [
      ["Vilket näringsämne ger främst snabb energi?", "Kolhydrater", "Mineraler", "Vatten", "Fibrer", "Kolhydrater är kroppens bränsle."],
      ["Vilket näringsämne bygger upp och reparerar kroppen?", "Protein", "Socker", "Salt", "Fibrer", "Protein bygger muskler."],
      ["Vilket näringsämne har mest energi per gram?", "Fett", "Kolhydrater", "Protein", "Vatten", "Fett 9 kcal/g, andra 4 kcal/g."],
      ["Vilket ämne behövs för starka skelett?", "Kalcium", "Järn", "Jod", "C-vitamin", "Finns i mjölk och ost."],
      ["Vilket ämne behövs för att bilda blod?", "Järn", "Kalcium", "Kalium", "Zink", "Järn finns i kött och bönor."],
      ["Vilket vitamin får man främst från solljus?", "D-vitamin", "C-vitamin", "A-vitamin", "B-vitamin", "Hud tillverkar D-vitamin."],
      ["Vilken mat är en bra källa till C-vitamin?", "Apelsin", "Smör", "Ris", "Bröd", "Citrusfrukter innehåller C-vitamin."],
      ["Varför är fibrer bra?", "De hjälper magen och ger mättnad", "De ger snabb energi", "De bygger muskler", "De ger starka tänder", "Fullkorn har mycket fibrer."],
      ["Vilket livsmedel är en bra proteinkälla?", "Ägg", "Läsk", "Socker", "Smör", "Ägg, kött, fisk och bönor."],
      ["Vilket näringsämne behöver kroppen allra mest av?", "Vatten", "Fett", "Protein", "Salt", "Kroppen består mest av vatten."]
    ] },
    { namn: 'Tallriksmodellen och kost', beskr: 'Balanserade måltider och bra val', niva: 'E', f: [
      ["Hur stor del av tallriksmodellen är grönsaker?", "Ungefär hälften", "Ungefär en tiondel", "Ungefär en fjärdedel", "Ungefär tre fjärdedelar", "Grönsaker fyller halva tallriken."],
      ["Vad ska fylla en fjärdedel av tallriken?", "Potatis, ris eller pasta", "Läsk", "Godis", "Bara bröd", "Kolhydrater tar en fjärdedel."],
      ["Vad ska fylla en fjärdedel av tallriken?", "Protein som fisk, kött eller bönor", "Bara sås", "Bara ketchup", "Bara ost", "Protein tar en fjärdedel."],
      ["Vilket val är bäst som mellanmål?", "Frukt och yoghurt", "Chips och läsk", "Bullar och saft", "Godis och kakor", "Mat med näring ger energi."],
      ["Vilken fisk rekommenderas två–tre gånger i veckan?", "Fet fisk som lax och sill", "Panerad fisk varje dag", "Bara fiskpinnar", "Bara kaviar", "Fet fisk ger D-vitamin."],
      ["Varför är frukost viktigt?", "Det ger energi inför dagen", "Det gör att man kan hoppa lunch", "Det ger bara socker", "Det saknar näring", "Frukost hjälper koncentrationen."],
      ["Vilken dryck är bäst när man är törstig?", "Vatten", "Läsk", "Energidryck", "Saft", "Vatten släcker törsten utan socker."],
      ["Vad står Nyckelhålet för?", "Ett hälsosammare val i butiken", "En billig vara", "Ett svenskt ursprung", "En ekologisk vara", "Mindre socker, salt och mättat fett."],
      ["Vilket livsmedel är fullkorn?", "Havregryn", "Vitt mjöl", "Skalat ris", "Franskbröd", "Fullkorn har hela kornet."],
      ["Hur mycket frukt och grönt rekommenderas per dag?", "Minst 500 gram frukt och grönt", "Minst 50 gram", "Minst 100 gram", "Minst 5 gram", "Fem om dagen."]
    ] },
    { namn: 'Matlagning, mått och recept', beskr: 'Mått, metoder och omräkning av recept', niva: 'C', f: [
      ["Hur många milliliter är 1 dl?", "100 ml", "10 ml", "1 000 ml", "1 ml", "1 dl = 100 ml."],
      ["Hur många milliliter är 1 msk?", "15 ml", "5 ml", "50 ml", "150 ml", "1 msk = 15 ml."],
      ["Hur många milliliter är 1 tsk?", "5 ml", "15 ml", "1 ml", "50 ml", "1 tsk = 5 ml."],
      ["Hur många deciliter är 1 liter?", "10 dl", "1 dl", "100 dl", "5 dl", "1 l = 10 dl."],
      ["Ett recept är för 4 personer och kräver 6 dl mjölk. Hur mycket för 2 personer?", "3 dl", "12 dl", "6 dl", "2 dl", "Halvera mängden."],
      ["Vad betyder att sjuda?", "Att koka mycket försiktigt", "Att stek hårt", "Att fritera", "Att grilla", "Små bubblor."],
      ["Vilken metod använder man för att koka pasta?", "Koka i saltat vatten", "Fritera i olja", "Grilla utan vatten", "Röka över eld", "Pasta kokas tills den är al dente."],
      ["Vad betyder rumsvarmt smör i ett recept?", "Smör som fått stå framme en stund", "Smör rakt från frysen", "Smör som smälts helt", "Smör som är flytande", "Mjukt smör blandas lättare."],
      ["Varför ska man läsa hela receptet först?", "För att inte missa moment och ingredienser", "För att det gör maten godare", "För att spara tid på diskning", "För att slippa mäta", "Planering ger bättre resultat."],
      ["Vad är fördelen med att stänga av plattan lite i förväg?", "Eftervärmen räcker och sparar energi", "Maten blir kallare", "Maten blir hårdare", "Maten blir torrare", "Man utnyttjar restvärmen."]
    ] },
    { namn: 'Hygien, förvaring och livsmedelssäkerhet', beskr: 'Kyla, korsförorening, datummärkning och säker mat', niva: 'C', f: [
      ["Hur kall ska en frys vara?", "−18 °C", "0 °C", "+4 °C", "−5 °C", "Djupfryst ska hålla −18 °C eller kallare."],
      ["Högst hur varmt ska ett kylskåp vara?", "8 °C", "15 °C", "20 °C", "12 °C", "Livsmedelsverket anger högst 8 °C."],
      ["Vad är korsförorening?", "Bakterier flyttas från en rå vara till en annan", "Att mat byter smak", "Att mat fryser sönder", "Att mat blir för varm", "Använd olika skärbrädor."],
      ["Vad ska man göra efter att ha hanterat rå kyckling?", "Tvätta händer och redskap noga", "Torka händerna på handduk", "Torka händerna på byxorna", "Smaka på maten direkt", "Kyckling kan ha salmonella."],
      ["Vad innebär Bäst före?", "Maten kan ofta ätas efter datumet om den ser bra ut", "Maten är farlig efter datumet", "Maten måste kastas samma dag", "Maten är alltid färsk", "Kvaliteten kan minska men säkerheten finns kvar."],
      ["Vad innebär Sista förbrukningsdag?", "Maten ska inte ätas efter datumet", "Maten är bäst före datumet", "Maten är hållbar i flera dagar efter", "Maten måste frysas", "Gäller t.ex. rå fisk och kött."],
      ["Vilken temperatur bör färs ha inuti när den är genomstekt?", "Minst 70 °C", "Minst 20 °C", "Minst 40 °C", "Minst 5 °C", "Det dödar bakterier."],
      ["Hur tinar man frysta livsmedel säkrast?", "I kylskåp", "På bänken i flera timmar", "Ute i solen", "I varmt vatten länge", "Kyla minskar tillväxt av bakterier."],
      ["Varför ska man inte frysa om upptinad mat?", "Bakterier kan ha växt och kvaliteten blir sämre", "Den blir för kall", "Den blir för sur", "Den blir för sällsynt", "Upptinad mat bör ätas."],
      ["Vad ska man göra med mat som har stått framme länge i värmen?", "Slänga den", "Ställa in den i frysen", "Äta den direkt", "Värma den lite", "Bakterier kan ha vuxit."]
    ] },
    { namn: 'Märkning och innehåll', beskr: 'Näringsdeklaration, märken och E-nummer', niva: 'C', f: [
      ["Vilket tal anger energi per 100 g i tabellen?", "420 kcal", "52 g", "20 g", "6 g", "Energi står först.", M1],
      ["Hur mycket socker innehåller produkten per 100 g?", "31 g", "52 g", "20 g", "12 g", "Titta på varav socker.", M1],
      ["Vilket påstående stämmer?", "Produkten har mycket socker", "Produkten har mycket fiber", "Produkten har mycket protein", "Produkten saknar fett", "31 g socker per 100 g är högt.", M1],
      ["Vad betyder KRAV-märkt?", "Ekologisk produktion enligt svenska regler", "Billig vara som tillverkas i stora mängder", "Importerad vara som kommer från andra länder", "Vara med mycket lång hållbarhet i butik", "KRAV är en svensk ekologisk märkning."],
      ["Vad står Fairtrade för?", "Bättre villkor för odlare och arbetare", "Billigare priser i butik för alla kunder", "Svensk tillverkning i små lokala företag", "Ekologisk odling utan konstgödsel och gift", "Rättvis handel."],
      ["Vad är ett E-nummer?", "En kod för ett tillsatsämne", "Ett inköpspris som anges på prislappen", "Ett recept som står på baksidan av paketet", "Ett datum som visar när maten är bäst före", "Tillsatser har nummer inom EU."],
      ["I vilken ordning står ingredienserna i en innehållsförteckning?", "Störst mängd först", "Minst mängd först", "Alfabetisk ordning", "Slumpmässig ordning", "Det som det finns mest av står först."],
      ["Vad betyder att en vara är laktosfri?", "Den saknar mjölksocker", "Den saknar all mjölk", "Den saknar socker", "Den saknar protein", "Laktos är mjölksocker."],
      ["Varför är innehållsförteckningen viktig för allergiker?", "Den visar allergener i produkten", "Den visar priset som varan kostar i butiken", "Den visar vilken tillverkare som gjort varan", "Den visar hur länge varan håller sig färsk", "Allergener ska framgå."],
      ["Vad står Svenskt Sigill för?", "Svensk odling och kontroll", "Ekologisk produktion enligt svenska regler", "Rättvis handel med bättre villkor för odlare", "Billig produktion i stora anläggningar utomlands", "Livsmedel med svenskt ursprung."]
    ] },
    { namn: 'Hushållsekonomi', beskr: 'Budget, kostnader, sparande och lån', niva: 'C', f: [
      ["Hur mycket kostar fasta utgifter i budgeten?", "Hyra, telefon och buss: 2 800 kr", "Hyra och mat: 3 800 kr", "Allt utom hyra: 3 200 kr", "Bara hyra: 2 000 kr", "2 000 + 300 + 500 = 2 800 kr.", B1],
      ["Hur mycket blir utgifterna totalt?", "5 200 kr", "6 000 kr", "4 600 kr", "5 800 kr", "2 000 + 1 800 + 300 + 500 + 600.", B1],
      ["Hur mycket kan sparas i månaden?", "800 kr", "600 kr", "1 000 kr", "5 200 kr", "6 000 − 5 200.", B1],
      ["Vilken utgift är rörlig?", "Mat", "Hyra", "Lånebetalning", "Försäkring", "Rörliga kostnader varierar."],
      ["Vilken utgift är fast?", "Hyra", "Mat", "Nöjen", "Kläder", "Fast summa varje månad."],
      ["Vad är inkomst efter skatt?", "Det man faktiskt får utbetalt", "Det man tjänar före skatt", "Allt man sparat", "Det man lånat", "Nettolön."],
      ["Vad betyder ränta på ett lån?", "Avgift för att låna pengar", "Avgift för att spara", "Belöning för att köpa", "Rabatt i butik", "Ju högre ränta, desto dyrare lån."],
      ["Vad är inflation?", "Att priser i allmänhet stiger", "Att priser sjunker", "Att lönen alltid ökar", "Att räntan alltid sjunker", "Då räcker pengarna kortare."],
      ["Vad är ett bra första steg för att spara?", "Sätta undan en bestämd summa varje månad", "Spendera allt och spara sen", "Låna pengar att spara", "Köpa något dyrt", "Regelbundet sparande."],
      ["Vad är en buffert?", "Sparade pengar för oväntade utgifter", "Ett lån till bil", "En sorts budget", "En typ av räkning", "Skyddar mot överraskningar."]
    ] },
    { namn: 'Konsumenträtt', beskr: 'Reklamation, ångerrätt och köp', niva: 'C', f: [
      ["Hur länge har man reklamationsrätt på de flesta varor i Sverige?", "Tre år", "Tre månader", "Tre veckor", "Ett år", "Konsumentköplagen ger tre år."],
      ["Hur lång ångerrätt har man vid köp på nätet?", "14 dagar", "30 dagar", "7 dagar", "3 dagar", "Gäller distansköp."],
      ["Har man alltid ångerrätt när man köper i en vanlig butik?", "Nej, det beror på butikens policy", "Ja, alltid 14 dagar efter att man köpt varan", "Ja, alltid 30 dagar efter att man köpt varan", "Ja, alltid 3 dagar efter att man köpt varan", "Ångerrätt gäller distansköp."],
      ["Vad är en reklamation?", "Att klaga på en vara som är felaktig", "Att ångra ett köp som man gjort på nätet", "Att köpa en vara som man sett i reklam", "Att byta färg på en vara som man redan köpt", "Felet ska ha funnits vid köpet."],
      ["Vem kan ge råd om konsumentfrågor?", "Konsumentverket", "Skatteverket", "Försäkringskassan", "Polisen", "Hallå konsument."],
      ["Vad är en garanti?", "Ett löfte från säljaren som kan ge mer rättigheter", "Ett lån som kunden får för att kunna köpa varan", "Ett kvitto som visar vad varan har kostat", "En reklam som säger att varan är mycket bra", "Garantin ersätter inte lagen."],
      ["Vad är viktigt att spara vid ett köp?", "Kvittot", "Påsen", "Streckkoden", "Skylten", "Visar att man köpt varan."],
      ["Vad betyder avtalsvillkor?", "Regler som gäller för köpet", "Priset på varan som man ska köpa i butiken", "Färgen på varan som man ska köpa i butiken", "Namnet på butiken som man köper varan av", "Läs villkoren före köp."],
      ["Vad innebär kreditköp?", "Man köper nu och betalar senare", "Man betalar innan man köper", "Man får varan gratis", "Man delar varan", "Kan ge avgifter och ränta."],
      ["Vad bör man göra om en vara går sönder inom en månad?", "Kontakta säljaren och reklamera", "Slänga varan direkt och glömma bort köpet", "Köpa en ny likadan vara utan att säga något", "Vänta ett helt år innan man gör något alls", "Reklamera i skälig tid."]
    ] },
    { namn: 'Tvätt och städning', beskr: 'Tvättsymboler, sortering och rengöring', niva: 'A', f: [
      ["Varför sorterar man mörk och ljus tvätt?", "För att undvika avfärgning", "För att spara vatten", "För att tvätta snabbare", "För att undvika skrynklor", "Mörkt kan färga av."],
      ["Vad visar en tvättsymbol med ett kar och en siffra?", "Högsta tvätttemperaturen", "Antal varv per minut", "Antal tvättar", "Mängden tvättmedel", "Siffran visar grader."],
      ["Vilket tvättprogram passar ull?", "Skontvätt eller ullprogram", "Kokprogram på hög temperatur med många varv", "Snabbprogram med högt varvtal och mycket tvättmedel", "Torktumlare på varm inställning efter tvätten", "Ull krymper i hetta."],
      ["Varför ska man inte överdosera tvättmedel?", "Det belastar miljön och ger rester", "Det gör kläderna svarta av alla tvättmedelsrester", "Det ger kallare vatten i tvättmaskinen under tvätten", "Det sparar tid eftersom tvätten blir klar snabbare", "Överdos ger inget bättre resultat."],
      ["Hur sparar man energi vid tvätt?", "Fylla maskinen och tvätta på lägre temperatur", "Köra maskinen halvtom och tvätta på hög temperatur", "Tvätta alltid på 90 grader för att få rent", "Tvätta varje plagg för sig i en egen tvätt", "Full maskin, lägre grad."],
      ["Vad bör man aldrig blanda vid städning?", "Klor och sura rengöringsmedel", "Vatten och diskmedel i en vanlig hink", "Trasa och vatten när man torkar bordet", "Såpa och vatten när man moppar golvet", "Kan bilda farliga gaser."],
      ["Vad gör man först när man städar ett rum?", "Dammar och tar bort lösa saker uppifrån", "Moppar golvet först och dammar sedan hyllorna", "Torkar fönstren sist och sopar före dammsugning", "Sopar golvet innan man tar bort lösa saker", "Uppifrån och ner."],
      ["Varför är det bra att lufta?", "Fuktig luft kan ge mögel", "Det ökar värmen", "Det gör luften torrare alltid", "Det sparar el", "Vädring minskar fukt."],
      ["Vilken symbol betyder att plagget inte får torktumlas?", "Ruta med cirkel överkorsad", "Kar med en siffra som visar tvättemperaturen", "Strykjärn med prickar som visar strykinställning", "Triangel som visar att man får använda blekmedel", "Överkorsad torktumlare."],
      ["Varför ska man rengöra skärbrädor?", "För att minska bakterier", "För att de ska bli tyngre", "För att de ska se nya ut", "För att de ska ändra form", "Hygien minskar sjukdom."]
    ] },
    { namn: 'Reklam och påverkan', beskr: 'Marknadsföring, influencers och kritiskt tänkande', niva: 'A', f: [
      ["Vad är syftet med reklam?", "Att få människor att köpa något", "Att informera helt neutralt om en vara", "Att ge läsaren kunskap om hur produkter görs", "Att underhålla läsaren utan något annat syfte", "Reklam säljer."],
      ["Vad ska en influencer skriva vid betald marknadsföring?", "Att det är ett samarbete eller reklam", "Ingenting alls, eftersom ingen behöver veta något", "Hur mycket pengar som betalats för samarbetet", "Sin ålder och var hen bor i landet", "Kommersiella samarbeten ska märkas."],
      ["Vad är ett exempel på påverkan i butik?", "Godis vid kassan", "Prislappar på hyllan", "Kassans ordning", "Skyltarnas färg", "Impulsköp."],
      ["Vad menas med impulsköp?", "Att köpa utan att ha planerat det", "Att köpa något billigt för att spara pengar", "Att köpa något begagnat för att hjälpa miljön", "Att köpa något i stora mängder för att få rabatt", "Oplanerat köp."],
      ["Vilken fråga är bra att ställa före ett köp?", "Behöver jag verkligen detta?", "Är det rea i butiken just nu i dag?", "Har kompisen också en likadan sådan sak?", "Är det dyrt eller billigt jämfört med andra?", "Behov före lust."],
      ["Varför är erbjudande 3 för 2 inte alltid billigt?", "Man kanske köper mer än man behöver", "Priset blir alltid högre än vanligt pris", "Varan går alltid sönder snabbare än annars", "Man får alltid sämre kvalitet i erbjudandet", "Man ska räkna enhetspris."],
      ["Vad är jämförpris?", "Pris per kilo eller liter", "Pris per förpackning", "Pris per butik", "Pris per dag", "Jämförpriset visar vad som är billigast."],
      ["Vad betyder att reklam ska vara tydligt avgränsad?", "Man ska förstå att det är reklam", "Reklam ska vara dold så att ingen märker den", "Reklam ska vara kort så att alla orkar läsa", "Reklam ska vara dyr så att den syns mer", "Marknadsföringslagen."],
      ["Vad är ett exempel på kritiskt förhållningssätt?", "Fråga vem som tjänar på budskapet", "Tro på allt som står i reklamen direkt", "Köpa direkt när man ser ett bra erbjudande", "Tacka ja till alla erbjudanden man får hem", "Kritisk läsning av reklam."],
      ["Varför delar företag ut gratisprover?", "För att kunden ska prova och sedan köpa", "För att bli av med varor som de inte kan sälja", "För att sänka priset på alla varor i butiken", "För att slippa betala skatt på sin försäljning", "Prover kan öka försäljning."]
    ] },
    { namn: 'Hållbart hushåll', beskr: 'Matsvinn, klimat, säsong och transporter', niva: 'A', f: [
      ["Hur kan man minska matsvinn?", "Planera inköp och använda rester", "Köpa mer än man behöver så att det finns kvar", "Slänga mat redan vid bäst före-datumet", "Handla utan inköpslista så man ser vad som finns", "Planering minskar svinn."],
      ["Vilken mat har oftast störst klimatpåverkan?", "Nötkött", "Linser", "Potatis", "Morötter", "Kött från nötkreatur ger stora utsläpp."],
      ["Vilket val är mest klimatsmart?", "Baljväxter som bönor och linser", "Färskt kött i stora mängder varje dag", "Mat som flugits långt för att vara färsk", "Färdigrätter som är packade i engångsförpackningar", "Växtbaserat är oftast bättre."],
      ["Varför är säsongsmat bra?", "Det kräver ofta mindre energi och transport", "Det är alltid billigare än all annan mat", "Det smakar oftast sämre än mat utanför säsong", "Det håller längre i kylskåpet än annan mat", "Närodlat och i säsong."],
      ["Vad är ett exempel på hållbar transport?", "Cykel eller gång", "Flyg", "Ensam i stor bil", "Motorbåt", "Minst utsläpp."],
      ["Vad innebär ekologisk odling?", "Odling utan konstgödsel och kemiska bekämpningsmedel", "Odling med mycket gift för att skydda grödorna", "Odling i växthus som värms med mycket el", "Odling utan jord som sker i vatten inomhus", "Skyddar jord och vatten."],
      ["Hur sparar man vatten hemma?", "Duscha kortare och stänga kranen", "Låta kranen rinna medan man borstar tänderna", "Tvätta små mängder kläder många gånger", "Bada i badkaret varje dag efter skolan", "Vatten är en resurs."],
      ["Vad är ett exempel på återbruk?", "Köpa en begagnad cykel", "Slänga en gammal cykel", "Bränna en cykel", "Köpa en ny cykel varje år", "Förlänger produktens liv."],
      ["Vad är källsortering?", "Att sortera avfall för återvinning", "Att slänga allt avfall tillsammans i en påse", "Att bränna allt avfall i en tunna hemma", "Att gräva ner allt avfall i trädgården", "Material kan återvinnas."],
      ["Varför är det bra att laga mat i större mängder?", "Man kan frysa in och slippa laga ofta", "Maten blir godare om man lagar mycket på en gång", "Maten blir dyrare men går att äta längre", "Maten blir kallare och måste värmas flera gånger", "Sparar tid och energi."]
    ] },
    { namn: 'Provträning blandat', beskr: 'Blandade frågor i provets stil', niva: 'A', f: [
      ["Vilket näringsämne ger mest energi per gram?", "Fett", "Kolhydrater", "Protein", "Fibrer", "9 kcal per gram."],
      ["Hur många ml är 2 dl?", "200 ml", "20 ml", "2 000 ml", "2 ml", "1 dl = 100 ml."],
      ["Högst vilken temperatur ska kylskåpet ha?", "8 °C", "20 °C", "15 °C", "12 °C", "Kallt hindrar bakterier."],
      ["Hur länge gäller reklamationsrätten på de flesta varor?", "Tre år", "Tre månader", "Ett år", "Tre veckor", "Konsumentköplagen."],
      ["Hur stor del av tallriken ska vara grönsaker?", "Ungefär hälften", "Ungefär en tiondel", "Ungefär en femtedel", "Nästan hela", "Halva tallriken."],
      ["Vad betyder Sista förbrukningsdag?", "Maten ska inte ätas efter det", "Maten smakar bäst före", "Maten kan frysas", "Maten kan säljas dyrare", "Säkerhetsdatum."],
      ["Vilken kostnad är lika stor varje månad?", "Hyra", "Mat", "Kläder", "Nöje", "Fasta kostnader varierar inte."],
      ["Vad står KRAV för?", "Ekologisk produktion", "Låga priser", "Svenskt ursprung", "Lång hållbarhet", "KRAV-märkt."],
      ["Vilket mineral finns mycket i mjölk och ost?", "Kalcium", "Järn", "Jod", "Zink", "Mjölkprodukter."],
      ["Varför sorterar man tvätt?", "För att undvika avfärgning", "För att spara tid", "För att slippa tvättmedel", "För att få varmare vatten", "Mörkt färgar av."]
    ] }
  );
})();
