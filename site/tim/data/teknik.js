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
      ['Vad behövs för att en elektrisk krets ska fungera?', 'Strömkälla, ledning och sluten krets', 'Bara en lampa', 'Bara ett batteri', 'En öppen krets', 'Strömmen måste kunna gå ett helt varv.'],
      ['Vad gör en LED-lampa?', 'Lyser när ström passerar åt rätt håll', 'Lagrar energi', 'Mäter temperatur', 'Skapar ljud', 'Ett motstånd behövs för att skydda LED:n.'],
      ['Vad är en sensor?', 'En komponent som känner av något i omgivningen', 'En motor', 'Ett batteri', 'En lampa', 'Exempel: ljus-, temperatur- och rörelsesensor.'],
      ['Vad är en aktuator?', 'En komponent som utför en handling, till exempel en motor', 'En komponent som mäter', 'En batterityp', 'En ledning', 'Aktuatorer styr rörelse eller ljud.'],
      ['Vad är ett styrsystem med återkoppling?', 'Systemet använder mätvärden för att justera sitt agerande', 'Systemet gör alltid samma sak', 'Systemet har inga sensorer', 'Systemet är manuellt', 'Termostaten är ett exempel.'],
      ['Vad är binärt talsystem?', 'Ett talsystem med bara siffrorna 0 och 1', 'Ett system med tio siffror', 'Ett system med bokstäver', 'Ett system med romerska siffror', 'Datorer arbetar binärt.'],
      ['Vad är det binära talet 101 i vårt vanliga talsystem?', '5', '3', '7', '101', '1·4 + 0·2 + 1·1 = 5.'],
      ['Vad är det binära talet 1010 i vårt vanliga talsystem?', '10', '12', '8', '1010', '1·8 + 0·4 + 1·2 + 0·1 = 10.'],
      ['Vad är en algoritm?', 'En stegvis instruktion för att lösa ett problem', 'Ett datorprogramspråk', 'En komponent', 'En virus', 'Recept är ett vardagligt exempel.'],
      ['Vad gör en loop (upprepning) i ett program?', 'Upprepar instruktioner flera gånger', 'Stoppar programmet', 'Raderar variabler', 'Skapar felmeddelanden', 'Loopar sparar kod och tid.']
    ]},
    { namn: 'Teknik och hållbarhet', beskr: 'Material, livscykel, återvinning, teknikutveckling', f: [
      ['Vad är livscykelanalys?', 'En bedömning av en produkts miljöpåverkan från tillverkning till avfall', 'En lagbok', 'Ett sätt att sälja', 'En ritning', 'Man räknar in råvaror, tillverkning, användning och avfall.'],
      ['Vilket material är förnybart?', 'Trä', 'Olja', 'Kol', 'Naturgas', 'Trä kan växa upp igen. Fossila material tar slut.'],
      ['Vad menas med att material kan återvinnas?', 'Att det kan användas igen som råvara', 'Att det kan slängas', 'Att det är billigt', 'Att det är gammalt', 'Metall och glas kan återvinnas många gånger.'],
      ['Vilket är en fördel med att reparera istället för att köpa nytt?', 'Mindre avfall och resursbesparing', 'Mer plast', 'Högre kostnad', 'Mindre utbud', 'Reparation förlänger livslängden.'],
      ['Vad är en teknisk lösning?', 'Ett sätt att lösa ett praktiskt problem', 'Ett kemiskt ämne', 'En konstform', 'Ett gammalt verktyg', 'Teknik handlar om att lösa behov.'],
      ['Vad är en prototyp?', 'En första modell som testas', 'En färdig slutprodukt', 'En reklamfilm', 'En manual', 'Prototyper hjälper att hitta fel tidigt.'],
      ['Vad är en ritning?', 'En bild som visar hur något är uppbyggt med mått', 'En lista med priser', 'En text om en produkt', 'En film', 'Måttsatta ritningar används vid tillverkning.'],
      ['Vilken uppfinning förändrade informationsspridning kraftigt på 1400-talet?', 'Boktryckarkonsten', 'Telefonen', 'Ångmaskinen', 'Radion', 'Gutenbergs tryckpress gjorde böcker billigare.'],
      ['Vad menas med energieffektiv teknik?', 'Teknik som utnyttjar energi på ett bra sätt', 'Teknik som använder mycket energi', 'Teknik utan el', 'Teknik som är dyr', 'LED-lampor är ett exempel.'],
      ['Vad är ett exempel på cirkulär ekonomi?', 'Material återanvänds och återvinns i stället för att slängas', 'Man tillverkar och slänger direkt', 'Man köper bara nytt', 'Man bränner allt avfall', 'Målet är att minska resursanvändning och avfall.']
    ]}
  ]
};
