/* Teknik, Del 5–14 */
(function () {
  var S = window.QUIZDATA.teknik;
  S.varianter.forEach(function (v) { if (!v.niva) v.niva = 'E'; });
  var K1 = "Program\nrepetera 4 gånger:\n  gå framåt 10 steg\n  sväng höger 90 grader";
  var K2 = "om avståndet < 20 cm:\n  stanna\nannars:\n  kör framåt";
  S.varianter.push(
    { namn: 'Material och egenskaper', beskr: 'Trä, metall, plast, hårdhet, elasticitet och val av material', niva: 'E', f: [
      ["Vilken egenskap beskriver hur lätt ett material kan böjas tillbaka?", "Elasticitet", "Hårdhet", "Densitet", "Konduktivitet", "Elastiskt material återgår till sin form."],
      ["Vilket material leder elektricitet bäst?", "Koppar", "Plast", "Trä", "Glas", "Metaller leder ström."],
      ["Vilket material är bra som isolator i en sladd?", "Plast", "Koppar", "Aluminium", "Järn", "Isolatorer leder inte ström."],
      ["Vilket byggmaterial växer upp igen efter skörd?", "Trä", "Plast", "Stål", "Betong", "Skog växer upp igen."],
      ["Vad betyder hårdhet hos ett material?", "Motstånd mot repor och intryck", "Förmåga att leda värme", "Förmåga att flyta på vatten", "Hur tungt det är", "Hårda material är svåra att repa."],
      ["Vilket material är tillverkat av olja?", "Plast", "Trä", "Glas", "Stål", "Plast görs av råolja."],
      ["Vilket material är starkt och används i broar?", "Stål", "Papper", "Skumgummi", "Vax", "Stål tål stora laster."],
      ["Vad är en legering?", "En blandning av metaller", "En sorts plast", "Ett naturligt trä", "En typ av glas", "Exempel: mässing är koppar och zink."],
      ["Varför används aluminium i flygplan?", "Det är lätt och ganska starkt", "Det är mycket tungt", "Det är billigt och mjukt", "Det är en isolator", "Låg vikt sparar bränsle."],
      ["Vad kallas processen när järn bildar rost?", "Korrosion", "Smältning", "Förbränning", "Kondensering", "Syre och vatten orsakar rost."]
    ] },
    { namn: 'Energi och energikällor', beskr: 'Förnybara källor, energiomvandlingar och verkningsgrad', niva: 'E', f: [
      ["Vilken energikälla är förnybar?", "Vindkraft", "Kol", "Olja", "Naturgas", "Vinden tar aldrig slut."],
      ["Vilken energiform har en boll högt upp?", "Lägesenergi", "Rörelseenergi", "Värmeenergi", "Kemisk energi", "Höjd ger lägesenergi."],
      ["Vilken energiomvandling sker i en glödlampa?", "Elenergi till ljus och värme", "Ljus till elenergi", "Värme till rörelse", "Kemisk energi till ljus", "Det mesta blir värme."],
      ["Vad omvandlar en solcell?", "Solljus till elektricitet", "Vind till värme", "Vatten till ånga", "Värme till rörelse", "Solceller ger elektricitet."],
      ["Vad är verkningsgrad?", "Hur stor del av energin som blir nyttig", "Hur mycket energi som finns", "Hur snabbt energin förbrukas", "Hur dyr energin är", "Förluster blir oftast värme."],
      ["Vilken enhet mäter elenergi på elräkningen?", "kWh", "Watt", "Volt", "Ampere", "kilowattimme."],
      ["Hur mycket energi använder 2 kW i 3 timmar?", "6 kWh", "5 kWh", "1,5 kWh", "2 kWh", "Energi = effekt · tid."],
      ["Vilken kraftkälla används i ett vattenkraftverk?", "Strömmande vatten", "Brinnande kol", "Solens värme", "Kärnklyvning", "Vatten driver turbiner."],
      ["Vad är en fördel med vindkraft?", "Inga utsläpp under drift", "Fungerar vid vindstilla", "Kräver ingen yta", "Producerar mycket avfall", "Vindkraft släpper inte ut koldioxid."],
      ["Vad händer med energin enligt energiprincipen?", "Den bevaras men byter form", "Den försvinner", "Den skapas från ingenting", "Den fördubblas", "Energi kan inte skapas eller förstöras."]
    ] },
    { namn: 'Elektriska kretsar', beskr: 'Serie, parallell, Ohms lag och effekt', niva: 'C', f: [
      ["Vad är spänning och vilken enhet har den?", "Drivkraft för strömmen, volt", "Mängd ström, ampere", "Motstånd, ohm", "Energi, joule", "U mäts i V."],
      ["Vad mäts i ampere?", "Strömstyrka", "Spänning", "Motstånd", "Effekt", "Strömstyrka I mäts i A."],
      ["Vilken formel är Ohms lag?", "U = R · I", "P = U · R", "I = U · R", "R = I · U", "Spänning = motstånd · ström."],
      ["Beräkna strömmen: 12 V över 4 Ω.", "3 A", "48 A", "8 A", "0,3 A", "I = U / R = 12 / 4."],
      ["Beräkna effekten: 230 V och 2 A.", "460 W", "115 W", "232 W", "228 W", "P = U · I."],
      ["Hur stort är motståndet vid seriekoppling av 10 Ω och 20 Ω?", "30 Ω", "15 Ω", "200 Ω", "10 Ω", "I serie adderas motstånden."],
      ["Hur stort är motståndet vid parallellkoppling av två 10 Ω?", "5 Ω", "20 Ω", "10 Ω", "100 Ω", "Två lika parallella ger hälften."],
      ["Vad händer om en lampa går sönder i en seriekoppling?", "Alla lampor slocknar", "Bara den lampan slocknar", "Lamporna lyser starkare", "Ingenting händer", "Kretsen bryts."],
      ["Varför är lampor i hemmet parallellkopplade?", "Så att de lyser oberoende av varandra", "Så att de drar mer ström", "Så att de håller längre", "Så att de blir billigare", "Varje lampa får full spänning."],
      ["Vad gör en säkring?", "Bryter strömmen vid överbelastning", "Ökar spänningen", "Lagrar elenergi", "Minskar motståndet", "Skyddar mot brand."],
      ["Vilket instrument mäter spänning?", "Voltmeter", "Amperemeter", "Termometer", "Ohmmeter", "Voltmeter kopplas parallellt."]
    ] },
    { namn: 'Mekanik och enkla maskiner', beskr: 'Hävstång, block, lutande plan och växlar', niva: 'C', f: [
      ["Vad gör en hävstång?", "Förstorar kraften genom ett längre lastarm", "Skapar energi", "Minskar vikten", "Ökar friktionen", "Lång arm ger mindre kraft."],
      ["Beräkna momentet: 20 N på 0,5 m.", "10 Nm", "40 Nm", "20,5 Nm", "100 Nm", "Moment = kraft · arm."],
      ["Vad gör ett fast block?", "Ändrar kraftens riktning", "Halverar kraften", "Fördubblar sträckan", "Skapar energi", "Det ändrar bara riktning."],
      ["Vad gör ett rörligt block?", "Halverar kraften som behövs", "Ändrar bara riktningen", "Ökar kraften", "Minskar sträckan", "Du drar dubbelt så långt."],
      ["Vad gör ett lutande plan?", "Minskar kraften men ökar sträckan", "Ökar kraften och minskar sträckan", "Ändrar bara riktningen", "Skapar mer energi", "Ramp = mindre kraft."],
      ["Hur går ett litet drev som driver ett stort drev?", "Det stora går långsammare", "Det stora går snabbare", "De går lika fort", "Det stora stannar", "Växlar ändrar varvtal."],
      ["10 tänder driver 30 tänder. Vad blir utväxlingen?", "Varvtalet minskar till en tredjedel", "Varvtalet tredubblas", "Varvtalet blir lika", "Varvtalet halveras", "Tänderna relateras 1:3."],
      ["Vad är friktion?", "Kraft som motverkar rörelse mellan ytor", "Kraft som skapar rörelse", "Ett slags energi", "Ett slags motstånd i kretsar", "Friktion ger värme."],
      ["Vad är tyngdkraften på en kropp med massan 10 kg? (g ≈ 10)", "100 N", "10 N", "1 N", "1000 N", "F = m · g."],
      ["Vilken enhet har kraft?", "Newton", "Joule", "Watt", "Pascal", "Kraft mäts i N."]
    ] },
    { namn: 'Styrning och programmering', beskr: 'Sensorer, aktuatorer, loopar, villkor och variabler', niva: 'C', f: [
      ["Vad är en sensor?", "En komponent som mäter något", "En komponent som rör sig", "En komponent som lagrar data", "En komponent som lyser", "Exempel: temperaturgivare."],
      ["Vad är en aktuator?", "En komponent som utför en handling", "En komponent som mäter", "En komponent som lagrar", "En komponent som skyddar", "Exempel: motor."],
      ["Vad gör programmet?", "Går en kvadrat", "Går en rak linje", "Går i en cirkel", "Står still", "4 gånger framåt och sväng 90°.", K1],
      ["Vad är en loop?", "Kod som upprepas", "Kod som aldrig körs", "En variabel", "Ett fel i koden", "Repetition sparar rader."],
      ["Vad händer om avståndet är 10 cm?", "Roboten stannar", "Roboten kör framåt", "Roboten backar", "Roboten svänger", "10 < 20 så stanna.", K2],
      ["Vad händer om avståndet är 50 cm?", "Roboten kör framåt", "Roboten stannar", "Roboten svänger", "Roboten startar om", "Annars-delen körs.", K2],
      ["Vad är en variabel?", "En plats som lagrar ett värde", "En kommandorad", "En sensor", "En knapp", "Variabler kan ändras."],
      ["Vad betyder if i ett program?", "Ett villkor som styr vad som händer", "En upprepning", "Ett slut på programmet", "En kommentar", "If = om."],
      ["Vad kallas ett fel i ett program?", "Bugg", "Loop", "Variabel", "Sensor", "Att hitta felet kallas felsökning."],
      ["Varför kommenterar man kod?", "För att förklara vad den gör", "För att göra den snabbare", "För att dölja fel", "För att korta ner den", "Kommentarer körs inte."]
    ] },
    { namn: 'Ritning och konstruktion', beskr: 'Skala, perspektiv, ritteknik, prototyp och stabilitet', niva: 'C', f: [
      ["Vad betyder skala 1:50?", "Verkligheten är 50 gånger större", "Ritningen är 50 gånger större", "Ritningen är lika stor", "Ritningen är 5 gånger större", "1 cm på ritningen = 50 cm i verkligheten."],
      ["En vägg är 4 m i verkligheten. Hur lång blir den i skala 1:50?", "8 cm", "4 cm", "80 cm", "0,8 cm", "400 cm / 50 = 8 cm."],
      ["Vad är en prototyp?", "Ett första provexemplar av en produkt", "En färdig produkt i butik", "En sorts ritning", "Ett patent", "Testas innan tillverkning."],
      ["Vad visar en sprängskiss?", "Hur delar sitter ihop", "Vilket pris produkten har", "Hur tung produkten är", "Hur den görs i fabriken", "Delarna ritas isär."],
      ["Vad gör en triangel i en konstruktion?", "Gör den stabil", "Gör den rörlig", "Gör den lättare", "Gör den billigare", "Triangel är en stabil form."],
      ["Vilken ritning visar föremålet från ovan, fram och sida?", "Vyer", "Perspektiv", "Skiss", "Diagram", "Vyer visar flera sidor."],
      ["Vad är en skiss?", "En snabb och enkel ritning", "En exakt måttsatt ritning", "En tillverkad modell", "Ett datorprogram", "Skiss används för idéer."],
      ["Vad betyder måttsättning?", "Att skriva mått på ritningen", "Att göra en modell", "Att välja material", "Att skriva en rapport", "Mått ska vara tydliga."],
      ["Vilken form tål tryck bäst i en bro?", "Båge", "Platt skiva", "Lös lina", "Kub utan stöd", "Bågar fördelar kraften."],
      ["Varför används balkar med I-form?", "De tål böjning med lite material", "De är lättare att måla", "De ser bättre ut", "De rostar inte", "Material placeras där det behövs."]
    ] },
    { namn: 'Teknikens historia', beskr: 'Uppfinningar och teknikskiften', niva: 'C', f: [
      ["Vilken uppfinning drev den industriella revolutionen?", "Ångmaskinen", "Mobiltelefonen", "Datorn", "Radion", "Ångkraft gav fabriker energi."],
      ["Vem anses ha uppfunnit boktryckarkonsten i Europa?", "Johannes Gutenberg", "Thomas Edison", "Alfred Nobel", "Isaac Newton", "Cirka 1450."],
      ["Vilken uppfinning gjorde det möjligt med elektrisk belysning?", "Glödlampan", "Telefonen", "Hjulet", "Skrivmaskinen", "Edison förbättrade glödlampan."],
      ["Vem uppfann dynamiten?", "Alfred Nobel", "Gustaf Dalén", "Lars Magnus Ericsson", "Anders Celsius", "Nobel var svensk."],
      ["Vad kallas tekniken som lagrar information som ettor och nollor?", "Digital teknik", "Analog teknik", "Mekanisk teknik", "Hydraulik", "Datorer är digitala."],
      ["Vad möjliggjorde internet?", "Datorer som kopplas samman i nätverk", "Elektriska bilar som laddas vid hemmet", "Mikrovågsugnar som värmer upp maten", "Ångfartyg som transporterar post över hav", "Internet är ett nätverk."],
      ["Vilken fördel gav tryckpressen?", "Böcker kunde spridas billigt", "Böcker blev dyrare och färre kunde köpa dem", "Färre människor lärde sig läsa och skriva", "Texter blev kortare och lättare att skriva", "Kunskap spreds."],
      ["Vad är ett patent?", "Ensamrätt att tillverka en uppfinning under en tid", "En sorts ritning som visar hur något ska byggas", "Ett prov av en produkt som visas för kunder", "Ett tillstånd att resa mellan länder med varor", "Skyddar uppfinnaren."],
      ["Vad kallas energin som drev tidiga fabriker innan elen?", "Vatten- och ångkraft", "Solenergi från stora solfångare på taket", "Kärnkraft från små reaktorer vid fabriken", "Vindkraft från stora moderna vindkraftverk", "Fabriker låg vid älvar."],
      ["Vad betyder automation?", "Att maskiner utför arbete utan människor", "Att människor arbetar mer och maskiner mindre", "Att fabriker stängs och produktionen flyttar", "Att verktyg blir dyrare och svårare att köpa", "Robotar är automation."]
    ] },
    { namn: 'Hållbar teknik och livscykel', beskr: 'Resurser, återvinning, cirkulär ekonomi och livscykelanalys', niva: 'A', f: [
      ["Vad är en livscykelanalys?", "En bedömning av miljöpåverkan från tillverkning till avfall", "En bedömning av hur snabb produkten är i användning", "En bedömning av vad produkten kostar att tillverka", "En bedömning av hur populär produkten är bland kunder", "Hela livet beaktas."],
      ["Vad innebär cirkulär ekonomi?", "Att material återanvänds och återvinns", "Att produkter tillverkas i runda former för bättre fraktning", "Att man köper mer så att ekonomin växer snabbare", "Att allt slängs fortare så att nya varor behövs", "Mål: minska avfall."],
      ["Vilket är bäst för miljön?", "Reparera och använda längre", "Köpa nytt varje år", "Slänga trasiga saker", "Byta för att det är nytt", "Längre livslängd minskar påverkan."],
      ["Vad är fossilfri el?", "El som inte görs av kol, olja eller gas", "El som görs av kol i kraftverk med filter", "El som görs av naturgas i moderna kraftverk", "El från dieselaggregat som körs på biodiesel", "Vind och vatten är fossilfria."],
      ["Vad är e-avfall?", "Uttjänta elektriska produkter", "Matavfall som blivit över efter en måltid", "Trädgårdsavfall som grenar och löv från trädgården", "Glasförpackningar som lämnas till återvinning", "Lämnas till återvinning."],
      ["Varför är sällsynta metaller i mobiler ett miljöproblem?", "Utvinningen skadar miljön och är begränsad", "De är för lätta för att kunna användas i mobiler", "De rostar snabbt och förstör telefonen från insidan", "De är så billiga att alla företag köper för mycket", "Gruvdrift påverkar naturen."],
      ["Vad menas med planerat åldrande?", "Att produkter görs så att de går sönder", "Att produkter är gjorda för att hålla i många år", "Att produkter byggs om så att de kan användas igen", "Att produkter säljs billigt när de börjar bli gamla", "Kritiserat ur miljösynpunkt."],
      ["Vilken åtgärd minskar elanvändning i hemmet?", "Byta till LED-lampor", "Ha lampor tända hela dagen", "Använda elradiator mer", "Köpa större frysar", "LED drar mindre ström."],
      ["Vad är en nackdel med engångsprodukter?", "De skapar mycket avfall", "De är alltid dyra", "De är mycket starka", "De räcker i flera år", "Resurser går till spillo."],
      ["Vad kan göras med plast för att spara resurser?", "Materialåtervinna den", "Elda den ute", "Gräva ner den", "Lägga den i naturen", "Sortera i förpackningsinsamlingen."]
    ] },
    { namn: 'Teknisk problemlösning och designprocess', beskr: 'Behov, idéer, test, utvärdering och teknikens konsekvenser', niva: 'A', f: [
      ["Vilken ordning har designprocessen?", "Behov, idéer, prototyp, test, förbättring", "Test, behov, förbättring, idéer och sist en prototyp", "Prototyp, behov, test, idéer och sist en förbättring", "Idéer, test, behov, prototyp och sist en förbättring", "Utgå från behovet."],
      ["Varför testar man en prototyp?", "För att hitta fel och förbättra", "För att göra produkten dyrare innan den säljs", "För att slippa tillverka produkten i större antal", "För att kunna spara ritningarna på ett säkert ställe", "Test visar brister."],
      ["Vad är en kravspecifikation?", "En lista över vad lösningen ska klara", "En ritning med alla mått för tillverkning av delarna", "Ett pris på produkten som kunden måste betala", "En reklamtext som beskriver produkten för kunderna", "Krav styr designen."],
      ["Vad är ett exempel på ett konstruktionskrav?", "Bron ska bära 500 kg", "Bron ska vara snygg", "Bron ska vara populär", "Bron ska vara rolig", "Mätbart krav."],
      ["Vilken fråga hjälper vid utvärdering?", "Uppfyller lösningen kraven?", "Vem gillar färgen?", "Hur lång är rapporten?", "Hur många ritningar finns?", "Jämför med kraven."],
      ["Vad är en konsekvens av ny teknik?", "Den kan ge både nytta och problem", "Den ger bara fördelar och aldrig några problem", "Den ger bara nackdelar och aldrig någon nytta", "Den påverkar inte samhället eller människors vardag", "Teknik har två sidor."],
      ["Hur kan sociala medier vara en nackdel?", "Kan påverka sömn och självkänsla negativt", "De ökar alltid sömnen och förbättrar självkänslan", "De ersätter all kontakt med vänner på riktigt", "De är alltid gratis och kostar aldrig någon tid", "Teknik påverkar människor."],
      ["Vad betyder ergonomi?", "Anpassning av teknik till människans kropp", "Att göra produkter billiga så att alla kan köpa dem", "Att göra produkter starkare så att de håller längre", "Att minska ljudet från maskiner i en fabrik", "Bra ergonomi minskar belastning."],
      ["Varför dokumenterar man ett teknikprojekt?", "För att kunna förstå och förbättra det senare", "För att göra projektet dyrare och mer komplicerat", "För att slippa testa produkten innan den säljs", "För att dölja misstag som man har gjort i arbetet", "Dokumentation hjälper andra."],
      ["Vad är en avvägning i teknik?", "Att välja mellan egenskaper som drar åt olika håll", "Att räkna ut en vikt med hjälp av en våg", "Att mäta en längd med hjälp av en linjal", "Att välja färg till en produkt som ska säljas", "Exempel: billigt eller hållbart."]
    ] },
    { namn: 'Provträning blandat', beskr: 'Blandade frågor i provets stil', niva: 'A', f: [
      ["Beräkna strömmen: 24 V över 6 Ω.", "4 A", "144 A", "18 A", "0,25 A", "I = U / R."],
      ["Vilket material leder värme och ström bra?", "Koppar", "Trä", "Plast", "Gummi", "Metall leder bra."],
      ["Du lyfter en last med ett rörligt block. Vad gäller?", "Du drar halva kraften men dubbelt så långt", "Du drar lika hårt men dubbelt så långt", "Du drar dubbla kraften men halva sträckan", "Du drar lika hårt och lika långt", "Vinsten i kraft kostar sträcka."],
      ["Vilken enhet har effekt?", "Watt", "Joule", "Newton", "Volt", "P mäts i W."],
      ["Vad är en prototyp?", "Ett första provexemplar", "En färdig butiksvara", "En ritning på papper", "Ett patent på idén", "Testas före serietillverkning."],
      ["Vilken komponent känner av temperatur, ljus eller avstånd?", "Sensor", "Aktuator", "Motor", "Batteri", "Sensorer ger indata."],
      ["Vilken form är stabilast i en konstruktion?", "Triangel", "Fyrkant utan stöd", "Cirkel som rullar", "Lös ring", "Triangeln deformeras inte."],
      ["Hur lång blir 3 m i skala 1:100?", "3 cm", "30 cm", "0,3 cm", "300 cm", "300 cm / 100 = 3 cm."],
      ["Vad innebär cirkulär ekonomi?", "Material används om och om igen", "Att produkter tillverkas i runda former för bättre fraktning", "Att man köper mer så att ekonomin växer snabbare", "Att allt slängs fortare så att nya varor behövs", "Minskar avfall."],
      ["Vilken energikälla är förnybar?", "Solenergi", "Kol", "Olja", "Naturgas", "Solen tar inte slut."]
    ] }
  );
})();
