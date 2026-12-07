window.QUIZDATA = window.QUIZDATA || {};
window.QUIZDATA.teknik = {
  id: 'teknik', namn: 'Teknik', ikon: '⚙️',
  varianter: [
    { namn: 'Konstruktion och hållfasthet', beskr: 'Krafter i konstruktioner, balkar, broar', f: [
      ['Vilken form är starkast i en konstruktion?', 'Triangeln', 'Fyrkanten', 'Rektangeln', 'Parallellogrammet', 'Triangeln är stabil och kan inte skjuvas ihop.'],
      ['Vad kallas när ett material trycks ihop?', 'Tryck', 'Drag', 'Böjning', 'Vridning', 'Pelare utsätts ofta för tryck.'],
      ['Vad kallas när ett material sträcks ut?', 'Drag', 'Tryck', 'Skjuvning', 'Vridning', 'Linor och kablar utsätts för drag.'],
      ['Vilken typ av bro har sin vägbana upphängd i kablar som löper mellan höga torn och förankras i land?', 'Hängbro', 'Balkbro', 'Valvbro', 'Pontonbro', 'Exempel är Golden Gate-bron i USA och Högakustenbron i Sverige.'],
      ['Varför är ett valv starkt?', 'Det leder över krafter som tryck ner i stöden', 'Det är lätt', 'Det är gjort av trä', 'Det har stora hål', 'Valvet fördelar lasten som tryckkrafter.'],
      ['Vad menas med att en konstruktion är stabil?', 'Att den inte välter eller rasar', 'Att den är billig', 'Att den är vacker', 'Att den är lätt', 'Stabilitet beror på tyngdpunkt och underlag.'],
      ['Hur kan man göra en balk starkare mot böjning?', 'Göra den högre (djupare) i riktning mot lasten', 'Göra den kortare', 'Göra den bredare i sidled', 'Måla den', 'En hög balk motstår böjning bättre.'],
      ['Vilket material är starkt i både drag och tryck?', 'Stål', 'Betong', 'Glas', 'Papper', 'Betong är bra på tryck men svag på drag, därför armeras den med stål.'],
      ['Vad är armerad betong?', 'Betong med inbyggt stål', 'Betong utan sand', 'Betong med trä', 'Betong som är färgad', 'Stålet tar upp dragkrafter.'],
      ['Vad menas med lastfördelning?', 'Hur belastning sprids över en konstruktion', 'Hur tungt ett material är', 'Hur mycket något kostar', 'Hur högt en byggnad är', 'Bra lastfördelning ger starkare konstruktioner.']
    ]},
    { namn: 'Mekanik och maskiner', beskr: 'Hävstänger, kugghjul, lutande plan, utväxling', f: [
      ['Vad är en hävstång?', 'En stång som vrider sig kring en vridpunkt', 'En typ av rep', 'En remskiva', 'Ett kugghjul', 'Exempel: sax, tång, spade.'],
      ['Vad är fördelen med en lång hävarm?', 'Man behöver mindre kraft', 'Man behöver mer kraft', 'Rörelsen blir kortare', 'Det blir tyngre', 'Kraft · arm = last · arm (momentlagen).'],
      ['Vilket enkelt verktyg gör det lättare att lyfta något genom att man går längre väg?', 'Lutande plan', 'Fjäder', 'Hammare', 'Skruvmejsel', 'Man behöver mindre kraft men får längre väg.'],
      ['Hur roterar två kugghjul som greppar i varandra?', 'Åt motsatta håll', 'Åt samma håll', 'De står stilla', 'Bara det ena roterar', 'Kuggarna skjuter varandra åt motsatt håll.'],
      ['Ett litet kugghjul (10 kuggar) driver ett stort (20 kuggar). Vad händer med varvtalet på det stora?', 'Det blir hälften så högt', 'Det blir dubbelt så högt', 'Det blir lika högt', 'Det blir noll', 'Utväxling 10:20 = 1:2.'],
      ['Vad gör en remskiva?', 'Överför rörelse med en rem och kan ändra kraft eller riktning', 'Värmer upp', 'Mäter hastighet', 'Skapar ljud', 'Remmen överför rotationsrörelse.'],
      ['Vad gör ett fast block (talja)?', 'Ändrar kraftens riktning men inte storleken', 'Halverar kraften', 'Fördubblar kraften', 'Gör rörelsen snabbare', 'Flera block ger mer kraftförstärkning.'],
      ['Vilket verktyg är ett exempel på en kil?', 'Yxa', 'Sax', 'Tång', 'Spade', 'Yxan kluvar genom att leda kraft i sidled.'],
      ['Vilken typ av rörelse gör en pendel?', 'Svängande fram och tillbaka', 'Roterande runt en axel', 'Rätlinjig rörelse', 'Cirkulär rörelse utan stopp', 'Exempel på svängningsrörelse.'],
      ['Vad är friktion bra för på en cykel?', 'Att bromsarna kan stoppa hjulet', 'Att cykeln går snabbare', 'Att kedjan glider fritt', 'Att däcken blir mjuka', 'Friktion mellan broms och fälg bromsar.']
    ]},
    { namn: 'Elektronik och programmering', beskr: 'Kretsar, sensorer, binära tal, algoritmer', f: [
      ['Vad behövs för att en elektrisk krets ska fungera?', 'Strömkälla, ledning och sluten krets', 'Bara en lampa som sitter fast på en vägg', 'Bara ett batteri som ligger i en låda', 'En öppen krets där strömmen kan vandra fritt', 'Strömmen måste kunna gå ett helt varv.'],
      ['Vad gör en LED-lampa?', 'Lyser när ström passerar åt rätt håll', 'Lagrar energi som den sedan släpper ut som ljus', 'Mäter temperaturen i rummet där den sitter fast', 'Skapar ljud när man trycker på en knapp', 'Ett motstånd behövs för att skydda LED:n.'],
      ['Vad är en sensor?', 'En komponent som känner av något i omgivningen', 'En motor som får ett hjul eller en axel att snurra', 'Ett batteri som lagrar elektrisk energi i en krets', 'En lampa som lyser när ström går genom den', 'Exempel: ljus-, temperatur- och rörelsesensor.'],
      ['Vad är en aktuator?', 'En komponent som utför en handling, till exempel en motor', 'En komponent som mäter temperatur, ljus eller avstånd', 'En batterityp som används i små elektroniska prylar', 'En ledning som leder ström mellan olika delar', 'Aktuatorer styr rörelse eller ljud.'],
      ['Vad är ett styrsystem med återkoppling?', 'Systemet använder mätvärden för att justera sitt agerande', 'Systemet gör alltid precis samma sak utan hänsyn', 'Systemet saknar sensorer och mäter aldrig något', 'Systemet styrs helt för hand av en person', 'Termostaten är ett exempel.'],
      ['Vad är binärt talsystem?', 'Ett talsystem med bara siffrorna 0 och 1', 'Ett system med tio siffror som vi använder dagligen', 'Ett system som bygger på bokstäver från A till Ö', 'Ett system som använder romerska siffror som I och V', 'Datorer arbetar binärt.'],
      ['Vad är det binära talet 101 i vårt vanliga talsystem?', '5', '3', '7', '101', '1·4 + 0·2 + 1·1 = 5.'],
      ['Vad är det binära talet 1010 i vårt vanliga talsystem?', '10', '12', '8', '1010', '1·8 + 0·4 + 1·2 + 0·1 = 10.'],
      ['Vad är en algoritm?', 'En stegvis instruktion för att lösa ett problem', 'Ett datorprogramspråk som man skriver kod i', 'En komponent som sitter på ett kretskort', 'Ett virus som kan skada datorer och telefoner', 'Recept är ett vardagligt exempel.'],
      ['Vad gör en loop (upprepning) i ett program?', 'Upprepar instruktioner flera gånger', 'Stoppar programmet så att det inte går att köra', 'Raderar alla variabler som man har skapat tidigare', 'Skapar felmeddelanden varje gång man kör koden', 'Loopar sparar kod och tid.']
    ]},
    { namn: 'Teknik och hållbarhet', beskr: 'Material, livscykel, återvinning, teknikutveckling', f: [
      ['Vad är livscykelanalys?', 'En bedömning av en produkts miljöpåverkan från tillverkning till avfall', 'En lagbok som beskriver regler för tillverkning', 'Ett sätt att sälja produkter till fler kunder', 'En ritning som visar hur en produkt är uppbyggd', 'Man räknar in råvaror, tillverkning, användning och avfall.'],
      ['Vilket material är förnybart?', 'Trä', 'Olja', 'Kol', 'Naturgas', 'Trä kan växa upp igen. Fossila material tar slut.'],
      ['Vad menas med att material kan återvinnas?', 'Att det kan användas igen som råvara', 'Att det kan slängas i soporna utan att skada miljön', 'Att det är billigt att köpa i butiken', 'Att det är gammalt och inte längre används', 'Metall och glas kan återvinnas många gånger.'],
      ['Vilket är en fördel med att reparera istället för att köpa nytt?', 'Mindre avfall och resursbesparing', 'Mer plast i naturen och fler nya förpackningar', 'Högre kostnad för både tillverkare och köpare', 'Mindre utbud av varor i butiker och på nätet', 'Reparation förlänger livslängden.'],
      ['Vad är en teknisk lösning?', 'Ett sätt att lösa ett praktiskt problem', 'Ett kemiskt ämne som används i laboratorier', 'En konstform som visas upp på muséer och gallerier', 'Ett gammalt verktyg som numera inte används', 'Teknik handlar om att lösa behov.'],
      ['Vad är en prototyp?', 'En första modell som testas', 'En färdig slutprodukt som säljs i butik', 'En reklamfilm som visas på tv och nätet', 'En manual som förklarar hur man använder något', 'Prototyper hjälper att hitta fel tidigt.'],
      ['Vad är en ritning?', 'En bild som visar hur något är uppbyggt med mått', 'En lista med priser som en butik har på sina varor', 'En text som beskriver hur en produkt säljs', 'En film som visar hur en produkt tillverkas', 'Måttsatta ritningar används vid tillverkning.'],
      ['Vilken uppfinning förändrade informationsspridning kraftigt på 1400-talet?', 'Boktryckarkonsten', 'Telefonen som gjorde det möjligt att tala på distans', 'Ångmaskinen som drev fabriker och tåg', 'Radion som spred nyheter till många hem', 'Gutenbergs tryckpress gjorde böcker billigare.'],
      ['Vad menas med energieffektiv teknik?', 'Teknik som utnyttjar energi på ett bra sätt', 'Teknik som använder mycket energi för att fungera', 'Teknik som fungerar utan någon form av el', 'Teknik som är dyr att köpa men billig att äga', 'LED-lampor är ett exempel.'],
      ['Vad är ett exempel på cirkulär ekonomi?', 'Material återanvänds och återvinns i stället för att slängas', 'Man tillverkar en vara och slänger den direkt', 'Man köper bara nya varor och slänger de gamla', 'Man bränner allt avfall för att få värme', 'Målet är att minska resursanvändning och avfall.']
    ]}
  ]
};
