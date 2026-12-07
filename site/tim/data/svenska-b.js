/* Svenska, Del 5–17 */
(function () {
  var S = window.QUIZDATA.svenska;
  S.varianter.forEach(function (v) { if (!v.niva) v.niva = 'E'; });
  var N1 = "Det var sent på kvällen när Elsa stängde dörren efter sig. Gatan var tom och blåsten drog i hennes jacka. Hon tänkte på brevet i fickan. Vad skulle hon säga? Hennes hjärta slog som en trumma, men hon gick ändå vidare, steg för steg, mot det gula huset vid torget.";
  var N2 = "Jag hade aldrig sett honom förut, men han såg ut som någon jag kände. Hans leende var som en solstråle en grå dag. Jag visste inte då att den här mannen skulle förändra mitt liv för alltid.";
  var F1 = "Allt fler ungdomar sover för lite. Enligt en undersökning från 2023 sover varannan tonåring färre än åtta timmar per natt. Forskare menar att det kan påverka både skolresultat och humör. Skolor som börjar senare på morgonen har sett att eleverna presterar bättre.";
  var F2 = "Cykling har många fördelar. Den är bra för hälsan, billig och bra för miljön. Därför borde kommunen bygga fler cykelbanor. Det skulle få fler att välja cykeln i stället för bilen, och det skulle minska trafiken i centrum.";
  var F3 = "Rubrik: Skolan inför mobilfria raster\nEfter att rektorn tagit beslutet får eleverna inte längre använda mobilen mellan lektionerna. – Vi vill att eleverna ska prata med varandra, säger rektor Anna Berg. Några elever är nöjda, andra tycker att regeln är orättvis.";
  S.varianter.push(
    { namn: 'Ordböjning', beskr: 'Tempus, plural, bestämd form, komparation', niva: 'E', f: [
      ['Vilket tempus är "Jag åt middag"?', 'Preteritum', 'Presens', 'Perfekt', 'Futurum', 'Preteritum beskriver något som hänt.'],
      ['Vilket tempus är "Hon har läst boken"?', 'Perfekt', 'Preteritum', 'Presens', 'Pluskvamperfekt', 'Har + supinum bildar perfekt.'],
      ['Vilken är pluralformen av "en flicka"?', 'flickor', 'flickar', 'flickan', 'flicker', 'Substantiv på -a får ofta plural på -or.'],
      ['Vilken är pluralformen av "ett barn"?', 'barn', 'barnen', 'barns', 'barner', 'Vissa ord har samma form i plural.'],
      ['Vilken är bestämd form av "ett hus"?', 'huset', 'husen', 'hus', 'husar', 'Ett-ord får -et.'],
      ['Vilken är bestämd form plural av "en bil"?', 'bilarna', 'bilen', 'bilar', 'bilens', 'Bilar → bilarna.'],
      ['Vilken är komparativ av "stor"?', 'större', 'störst', 'storare', 'mer stor', 'Stor – större – störst.'],
      ['Vilken är superlativ av "liten"?', 'minst', 'litenast', 'mindre', 'mest liten', 'Liten – mindre – minst.'],
      ['Vilken är supinum av "skriva"?', 'skrivit', 'skrev', 'skriver', 'skriven', 'Skriva – skrev – skrivit.'],
      ['Vilken är imperativ av "komma"?', 'kom', 'kommer', 'kommit', 'kom på', 'Imperativ är grundformen utan ändelse.'],
      ['Vilken är rätt form: "Hon ... sin kompis igår."', 'träffade', 'träffar', 'träffat', 'träffa', 'Igår kräver preteritum.'],
      ['Vilken är rätt form: "Barnen ... på rasten nu."', 'leker', 'lekte', 'lekt', 'leka', 'Nu kräver presens.']
    ] },
    { namn: 'Stavning och vanliga fel', beskr: 'De/dem, särskrivning, stor bokstav, sje- och tje-ljud', niva: 'E', f: [
      ['Vilken mening är rätt?', 'De kommer snart hit.', 'Dem kommer snart hit.', 'Dom kommer snart hit.', 'De kommer snart här.', 'De är subjekt, dem är objekt.'],
      ['Vilken mening är rätt?', 'Jag såg dem igår.', 'Jag såg de igår.', 'Jag såg dom igår.', 'Jag såg dem igår på.', 'Dem används som objekt.'],
      ['Vilket ord är rätt stavat?', 'sjukdom', 'chukdom', 'stjukdom', 'sjukdomm', 'Sje-ljudet stavas ofta sj.'],
      ['Vilket ord är rätt stavat?', 'tjugo', 'kjugo', 'sjugo', 'tjuggo', 'Tje-ljudet stavas ofta tj.'],
      ['Vilken mening är rätt?', 'Hon har en jättefin bil.', 'Hon har en jätte fin bil.', 'Hon har en jätte-fin bil.', 'Hon har en jättefin bil och.', 'Sammansatta ord skrivs ihop.'],
      ['Vilken stavning är rätt?', 'hundkoja', 'hund koja', 'hund-koja', 'hundd koja', 'Sammansatta ord skrivs ihop.'],
      ['Vilken mening är rätt?', 'Maria och jag åkte till Stockholm.', 'maria och jag åkte till stockholm.', 'Maria och jag åkte till stockholm.', 'maria och jag åkte till Stockholm.', 'Namn skrivs med stor bokstav.'],
      ['Vilken är rätt stavning?', 'kanske', 'kansker', 'kanskee', 'kansche', 'Kanske är ett ord.'],
      ['Vilken är rätt stavning?', 'egentligen', 'egentligenn', 'egenligen', 'egentlijen', 'Egentligen skrivs med tl.'],
      ['Vilken mening är rätt?', 'Jag vet inte vad hon heter.', 'Jag vet inte va hon heter.', 'Jag vet inte vad hon heter?', 'jag vet inte vad hon heter.', 'Börja med stor bokstav.'],
      ['Vilket ord är rätt?', 'tycker', 'tyker', 'tijker', 'tycher', 'Tje-ljudet i tycker stavas ck.'],
      ['Vilken mening är rätt?', 'Hon sa att hon kom senare.', 'Hon sa att kom hon senare.', 'Hon sa hon att kom senare.', 'Hon sa att senare hon kom.', 'I bisats står subjektet före verbet.']
    ] },
    { namn: 'Satsdelar fördjupning', beskr: 'Subjekt, predikat, objekt, adverbial och attribut', niva: 'C', f: [
      ['Vilken är subjektet i "Katten jagar musen"?', 'Katten', 'jagar', 'musen', 'Katten jagar', 'Subjektet utför handlingen.'],
      ['Vilken är predikatet i "Anna läser en bok"?', 'läser', 'Anna', 'bok', 'en bok', 'Predikatet är verbet.'],
      ['Vilket är objektet i "Pelle äter en glass"?', 'en glass', 'Pelle', 'äter', 'Pelle äter', 'Objektet svarar på vad.'],
      ['Vilket är adverbialet i "Han springer snabbt"?', 'snabbt', 'Han', 'springer', 'Han springer', 'Adverbial svarar på hur, var, när.'],
      ['Vilket är adverbialet i "Jag åker till Göteborg i morgon"?', 'till Göteborg och i morgon', 'Jag och åker', 'åker till Göteborg', 'Jag åker till', 'Det finns flera adverbial.'],
      ['Vilket är attributet i "den stora bilen"?', 'stora', 'den', 'bilen', 'den bilen', 'Attribut beskriver substantivet.'],
      ['Hur många satsdelar har "Eva ger Karin en present"?', 'Fyra: subjekt, predikat, indirekt och direkt objekt', 'Två: ett subjekt och ett predikat', 'Tre: subjekt, predikat och ett objekt', 'Fem: subjekt, predikat, två objekt och adverbial', 'Eva ger Karin en present.'],
      ['Vad är en huvudsats?', 'En sats som kan stå ensam', 'En sats som bara kan stå efter en annan', 'En sats utan verb', 'En sats utan subjekt', 'Huvudsats = meningsbärande.'],
      ['Vad är en bisats?', 'En sats som inte kan stå ensam och hänger ihop med en huvudsats', 'En sats som kan stå ensam och bildar en hel mening', 'En sats som saknar både verb och subjekt', 'En sats som alltid börjar med ordet och', 'Bisats börjar ofta med att, som, när.'],
      ['Vilken mening innehåller en bisats?', 'Jag vet att du kommer.', 'Jag vet inte.', 'Du kommer hem.', 'Kom hit nu!', 'Att du kommer är en bisats.'],
      ['Vilket ord är en konjunktion?', 'och', 'snabb', 'springa', 'hon', 'Konjunktioner binder ihop ord eller satser.'],
      ['Vilket ord är en preposition?', 'under', 'snabb', 'springa', 'hon', 'Prepositioner anger läge eller riktning.']
    ] },
    { namn: 'Skiljetecken och dialog', beskr: 'Punkt, komma, frågetecken, citattecken och replikskrivning', niva: 'C', f: [
      ['Vilket skiljetecken ska sluta en fråga?', 'Frågetecken', 'Punkt', 'Komma', 'Utropstecken', 'Fråga = frågetecken.'],
      ['Vilken mening har rätt skiljetecken?', 'Hej! Hur mår du?', 'Hej, hur mår du.', 'Hej hur mår du?', 'Hej. Hur mår du,', 'Utropstecken och frågetecken har olika uppgift.'],
      ['Vilken mening är rätt med komma?', 'Jag köpte äpplen, päron och bananer.', 'Jag köpte äpplen päron och bananer.', 'Jag köpte, äpplen, päron och bananer.', 'Jag köpte äpplen päron, och bananer.', 'Komma vid uppräkning.'],
      ['Hur skrivs dialog med talstreck?', '– Hej, sa Anna.', '"Hej" sa Anna', 'Hej sa Anna', '– Hej sa Anna.', 'Talstreck används i skönlitteratur.'],
      ['Vilken är en korrekt replik med citattecken?', '"Jag kommer snart", sa Erik.', '"Jag kommer snart" sa Erik.', 'Jag kommer snart, sa Erik.', '"Jag kommer snart." sa Erik.', 'Komma efter repliken.'],
      ['När ska man använda semikolon?', 'För att binda ihop två nära besläktade huvudsatser', 'Efter varje mening i en längre text', 'Före varje fråga som ställs i texten', 'Som avslutning på ett brev till en vän', 'Semikolon är ovanligt.'],
      ['När används kolon?', 'Före en uppräkning eller förklaring', 'I slutet av varje fråga i en text', 'Efter varje komma i en längre mening', 'Före varje nytt ord i en uppräkning', 'Exempel: Jag behöver: mjölk, ägg och mjöl.'],
      ['Vad används tankstreck till?', 'För att markera en paus eller ett inskott', 'För att avsluta en mening på ett tydligt sätt', 'För att ställa en fråga till den som läser', 'För att räkna upp saker i en lång rad', 'Tankstreck är längre än bindestreck.'],
      ['Vilken mening har rätt stor bokstav?', 'Vi åker till Italien i juli.', 'Vi åker till italien i Juli.', 'vi åker till Italien i juli.', 'Vi åker till Italien i Juli.', 'Namn på länder, ej månader.'],
      ['Vilken mening är rätt?', 'Hon sa: "Kom hit!"', 'Hon sa "kom hit!"', 'Hon sa: kom hit!', 'Hon sa kom hit!', 'Direkt tal markeras med citattecken.'],
      ['Vad är ett bindestreck till för?', 'Att binda ihop ord eller dela ord vid radslut', 'Att avsluta meningar på ett tydligt sätt', 'Att markera att någon talar i en dialog', 'Att ersätta kommatecken i uppräkningar', 'Exempel: svensk-engelsk.'],
      ['Vilken mening är rätt skriven?', 'Vi stannar hemma om det regnar.', 'Vi stannar hemma, om, det regnar.', 'Vi stannar hemma om, det regnar.', 'Vi, stannar hemma om det regnar.', 'Komma ska inte stå mitt i satsen.']
    ] },
    { namn: 'Stilfigurer och berättarteknik', beskr: 'Metafor, liknelse, personifiering, hyperbol, ironi, berättarperspektiv', niva: 'C', f: [
      ['Vilken stilfigur är "Hennes hjärta slog som en trumma"?', 'Liknelse', 'Metafor', 'Personifiering', 'Ironi', 'Liknelse använder som eller liksom.', N1],
      ['Vilken stilfigur är "Han är ett lejon i slagsmål"?', 'Metafor', 'Liknelse', 'Hyperbol', 'Ironi', 'En metafor jämför utan som.'],
      ['Vilken stilfigur är "Vinden viskade i träden"?', 'Personifiering', 'Metafor', 'Liknelse', 'Ironi', 'Vinden får mänsklig egenskap.'],
      ['Vilken stilfigur är "Jag har sagt det en miljon gånger"?', 'Hyperbol', 'Liknelse', 'Metafor', 'Personifiering', 'Hyperbol är överdrift.'],
      ['Vilken stilfigur är "Vilket underbart väder", sagt i hällregn?', 'Ironi', 'Hyperbol', 'Metafor', 'Liknelse', 'Ironi säger motsatsen till vad man menar.'],
      ['Vilket berättarperspektiv har texten?', 'Tredjepersonsberättare', 'Jag-berättare', 'Du-berättare', 'Alvetande berättare', 'Elsa beskrivs utifrån med hon.', N1],
      ['Vilket berättarperspektiv har texten?', 'Jag-berättare', 'Tredjepersonsberättare', 'Du-berättare', 'Alvetande berättare', 'Jag berättar om vad jag upplever.', N2],
      ['Vilken stilfigur är "Hans leende var som en solstråle"?', 'Liknelse', 'Hyperbol', 'Personifiering', 'Ironi', 'Som visar att det är en liknelse.', N2],
      ['Vad är en tillbakablick i en berättelse?', 'Ett avsnitt som berättar om något som hänt tidigare', 'Ett avsnitt som beskriver slutet på berättelsen', 'Ett avsnitt som bara beskriver en miljö', 'Ett avsnitt där berättaren talar direkt till läsaren', 'Används för att förklara bakgrund.'],
      ['Vad skapar spänning i en berättelse?', 'Olösta frågor och hot om att något ska hända', 'Långa beskrivningar där ingenting händer', 'Att allt förklaras direkt i början av berättelsen', 'Att berättelsen saknar både början och slut', 'Spänning bygger på osäkerhet.', N1],
      ['Vad kallas den del av berättelsen där konflikten är som störst?', 'Klimax', 'Inledning', 'Upplösning', 'Epilog', 'Efter klimax kommer upplösning.'],
      ['Vilken effekt har frågor i texten "Vad skulle hon säga?"', 'De visar hennes tankar och bygger spänning', 'De avslutar berättelsen på ett oväntat sätt', 'De beskriver vädret och miljön utanför huset', 'De gör texten kortare och mer saklig', 'Inre tankar ger närhet.', N1]
    ] },
    { namn: 'Texttyper', beskr: 'Nyhetsartikel, debattartikel, insändare, recension, referat', niva: 'C', f: [
      ['Vilken texttyp försöker övertyga läsaren om en åsikt?', 'Debattartikel', 'Nyhetsartikel', 'Referat', 'Instruktion', 'Debatt = argumenterande text.'],
      ['Vilken texttyp ska vara saklig och svara på vem, vad, var, när?', 'Nyhetsartikel', 'Insändare', 'Krönika', 'Recension', 'Nyheter ska vara objektiva.'],
      ['Vad är ett referat?', 'En sammanfattning av vad någon sagt eller skrivit', 'En åsiktstext där skribenten argumenterar för något', 'En berättelse som skribenten har hittat på själv', 'En dikt som handlar om en verklig händelse', 'Referat återger kort och saklig.'],
      ['Vad är en recension?', 'En text som bedömer en film, bok eller produkt', 'En nyhetsartikel som berättar vad som hänt idag', 'Ett referat som sammanfattar ett möte kort', 'En instruktion som förklarar hur man gör något', 'Recensenten ger betyg och motiv.'],
      ['Vad är en krönika?', 'En personlig text där skribenten delar åsikter och upplevelser', 'En saklig rapport som bara innehåller fakta', 'Ett protokoll från ett möte med en förening', 'Ett referat som sammanfattar en annan text', 'Krönikan har ofta en personlig ton.'],
      ['Vilken är en bra rubrik till en nyhetsartikel?', 'Skolan inför mobilfria raster', 'Mobilen är ett problem!', 'Därför borde du sluta med mobilen', 'Jag älskar min mobil', 'Rubriken sammanfattar nyheten.', F3],
      ['Vilken del av nyhetsartikeln innehåller de viktigaste fakta?', 'Ingressen', 'Slutet', 'Bildtexten', 'Signaturen', 'Ingress = inledande fakta.'],
      ['Vilken texttyp är F2 (cykeltexten)?', 'Argumenterande text', 'Nyhetsartikel som bara redovisar fakta', 'Berättelse med en huvudperson och en handling', 'Instruktion som förklarar hur man gör något', 'Texten ger skäl för en åsikt.', F2],
      ['Vad är tesen i F2?', 'Kommunen bör bygga fler cykelbanor', 'Cykling är farligt och bör förbjudas i staden', 'Bilar är bättre än cyklar i alla situationer', 'Det regnar ofta och därför bör man åka buss', 'Tesen är det som skribenten vill bevisa.', F2],
      ['Vilket argument anger F2?', 'Cykling är bra för hälsan, billig och bra för miljön', 'Bilar är dyra och släpper ut mycket avgaser', 'Vägarna är fulla och det är svårt att parkera', 'Cyklar är roligare att åka än alla andra fordon', 'Argument ger skäl för tesen.', F2],
      ['Vad skiljer fakta från åsikt?', 'Fakta kan kontrolleras, åsikter uttrycker tyckande', 'Fakta är alltid långa medan åsikter är korta', 'Åsikter är alltid fel medan fakta alltid är rätt', 'Fakta är alltid roliga och åsikter är tråkiga', 'Åsikter är inte sanna eller falska.'],
      ['Vilken text är mest saklig?', 'Enligt en undersökning från 2023 sover varannan tonåring färre än åtta timmar.', 'Alla tonåringar är trötta hela tiden och orkar inget.', 'Jag tycker att skolan börjar alldeles för tidigt.', 'Det är hemskt att så många ungdomar inte sover bra.', 'Källa och siffror ger sakligt innehåll.', F1]
    ] },
    { namn: 'Läsförståelse: skönlitterär text', beskr: 'Tolka karaktärer, miljö, känslor och mening', niva: 'C', f: [
      ['Vilken stämning har texten?', 'Spänd och orolig', 'Glad och lugn', 'Humoristisk', 'Likgiltig', 'Tom gata, blåst och hjärtklappning.', N1],
      ['Vad kan brevet i fickan betyda?', 'Det är viktigt och gör henne nervös', 'Det är en inköpslista som hon glömt lämna hemma', 'Det är en reklamlapp som hon fått av någon', 'Det är ett kvitto som hon ska lämna tillbaka', 'Texten antyder att hon bär något viktigt.', N1],
      ['Var utspelar sig texten?', 'Ute på en gata på kvällen', 'Hemma i köket tillsammans med familjen', 'I skolan under en vanlig lektion på dagen', 'På ett tåg på väg genom landet på natten', 'Gatan var tom.', N1],
      ['Vad är Elsa på väg till?', 'Det gula huset vid torget', 'Skolan där hon går i nionde klass', 'Hemmet som ligger bortom torget', 'Stationen där hon ska ta tåget', 'Sista meningen.', N1],
      ['Vad är textens huvudkaraktär?', 'Elsa', 'Brevbäraren', 'Rektorn', 'En pojke', 'Berättelsen följer Elsa.', N1],
      ['Vilken känsla visar jaget i andra texten?', 'Nyfikenhet och en känsla av att något viktigt ska hända', 'Ilska över att någon har kommit för sent', 'Ledsamhet över att ha förlorat en vän', 'Rädsla för att mannen ska göra något farligt', 'Texten förebådar förändring.', N2],
      ['Vad innebär "förändra mitt liv för alltid"?', 'Att mötet får stor betydelse längre fram', 'Att jaget flyttar till en annan stad nästa år', 'Att jaget blir sjuk och måste vara hemma', 'Att mannen går bort och lämnar en tom plats', 'Antyder något stort.', N2],
      ['Vilken typ av berättare använder N2?', 'Jag-berättare', 'Alvetande berättare', 'Du-berättare', 'Ingen berättare', 'Jag-formen ger närhet.', N2],
      ['Vad kan man misstänka om mannen?', 'Att han kommer spela en viktig roll i berättelsen', 'Att han är en lärare som jaget känner sedan innan', 'Att han är en sjuk man som behöver hjälp', 'Att han är en brevbärare som bara går förbi', 'Förebådande mening.', N2],
      ['Vad menas med en miljöbeskrivning?', 'Beskrivning av platsen där något utspelar sig', 'Beskrivning av en person och dennes utseende', 'Beskrivning av en känsla som någon har inombords', 'Beskrivning av hur berättelsen tar slut', 'Miljö = plats och tid.'],
      ['Vad menas med tema i en berättelse?', 'Det huvudsakliga ämnet eller budskapet', 'Antalet kapitel som finns i en bok', 'Namnet på den som har skrivit berättelsen', 'Hur handlingen slutar i berättelsen', 'Tema kan vara vänskap eller mod.'],
      ['Vad skiljer en roman från en novell?', 'Romanen är lång, novellen kort', 'Romanen är sann, novellen påhittad', 'Romanen är dikt', 'Novellen har bilder', 'Längd är en skillnad.']
    ] },
    { namn: 'Läsförståelse: sakprosa', beskr: 'Hitta fakta, huvudtanke och slutsatser i faktatexter', niva: 'C', f: [
      ['Hur många tonåringar sover färre än åtta timmar enligt texten?', 'Varannan', 'Alla', 'Var tionde', 'Ingen', 'Se första meningen.', F1],
      ['Vad menar forskare att sömnbrist kan påverka?', 'Skolresultat och humör', 'Längden och vikten hos barn och ungdomar', 'Syn och hörsel hos barn och ungdomar', 'Åldern då man blir vuxen och flyttar hemifrån', 'Se texten.', F1],
      ['Vad har skolor som börjar senare sett?', 'Att eleverna presterar bättre', 'Att eleverna sover mindre', 'Att eleverna blir sjuka', 'Att de får fler lov', 'Se sista meningen.', F1],
      ['Vilken är textens huvudtanke?', 'Många ungdomar sover för lite och det kan ha negativa effekter', 'Skolan är dålig och bör förändras i grunden', 'Tonåringar är lata och vill bara sova länge', 'Forskare vet inget om hur sömn påverkar ungdomar', 'Sammanfattning.', F1],
      ['Vilket ord i texten visar att uppgiften kommer från en källa?', 'Enligt en undersökning', 'Allt fler ungdomar', 'Sover för lite', 'Skolor som börjar senare', 'Det visar källa.', F1],
      ['Vilket är ett exempel på en åsikt?', 'Jag tycker att skolan ska börja senare.', 'Varannan tonåring sover för lite varje natt.', 'Undersökningen gjordes av en forskargrupp 2023.', 'Forskare har skrivit flera rapporter om sömn.', 'Åsikt = tyckande.', F1],
      ['Vad kan man dra för slutsats av texten?', 'Senare skolstart kan hjälpa elever', 'Alla ska sova mer än tio timmar varje natt', 'Skolor ska stänga och eleverna ska vara hemma', 'Läxor är dåliga och bör tas bort helt', 'Slutsats bygger på texten.', F1],
      ['Vilken fråga kan man ställa för att granska texten?', 'Vem har gjort undersökningen?', 'Hur många ord är det i hela texten?', 'Vilken färg har texten och rubriken?', 'Hur gammal är den som läser texten?', 'Källkritik.', F1],
      ['Vad menas med att skumma en text?', 'Att snabbt läsa för att få en överblick', 'Att läsa varje ord noggrant och långsamt', 'Att läsa texten bakifrån och framåt', 'Att stryka under allt som står i texten', 'Skumläsning ger överblick.'],
      ['Vad menas med att läsa mellan raderna?', 'Att förstå sådant som inte står uttryckligen', 'Att läsa fort för att hinna med mer text', 'Att läsa högt för andra i klassrummet', 'Att hoppa över ord som man inte förstår', 'Slutsatser av antydningar.'],
      ['Vilken typ av text är F3?', 'Nyhetsartikel', 'Debattartikel', 'Dikt', 'Instruktion', 'Texten rapporterar om ett beslut.', F3],
      ['Vad gör citatet i F3?', 'Det visar vad rektorn själv säger', 'Det avslutar texten', 'Det beskriver vädret', 'Det ger en åsikt av skribenten', 'Citat ger röst åt personer.', F3]
    ] },
    { namn: 'Språkhistoria, dialekter och minoritetsspråk', beskr: 'Språkfamiljer, svenskan, dialekter, nationella minoritetsspråk', niva: 'C', f: [
      ['Vilken språkfamilj tillhör svenskan?', 'Indoeuropeiska (germanska)', 'Finsk-ugriska, tillsammans med finska och estniska', 'Semitiska, tillsammans med arabiska och hebreiska', 'Slaviska, tillsammans med ryska och polska', 'Svenska är ett germanskt språk.'],
      ['Vilka är Sveriges fem nationella minoritetsspråk?', 'Samiska, finska, meänkieli, romani chib och jiddisch', 'Engelska, tyska, franska, spanska och italienska', 'Danska, norska, isländska, färöiska och grönländska', 'Arabiska, persiska, kurdiska, somaliska och turkiska', 'De har särskilt skydd i lag.'],
      ['Vilket språk är det närmast släkt med svenskan?', 'Norska', 'Finska', 'Ryska', 'Samiska', 'Skandinaviska språk förstås ofta.'],
      ['Vad är en dialekt?', 'En regional variant av ett språk', 'Ett eget språk', 'En slang', 'Ett skriftspråk', 'Dialekter har egna ord och uttal.'],
      ['Vad är slang?', 'Informellt ordförråd som ofta används av en viss grupp', 'Ett skriftspråk som används i officiella texter', 'Ett helt eget språk som talas i ett land', 'Ett ord som bara används i en särskild dialekt', 'Slang förändras snabbt.'],
      ['Vad menas med lånord?', 'Ord som tagits från andra språk', 'Ord som lånas ut mellan elever på en skola', 'Ord som har försvunnit ur språket för länge sedan', 'Ord som har dubbel betydelse i samma språk', 'Exempel: pizza, internet.'],
      ['Vilket är ett lånord från engelskan?', 'cool', 'fika', 'skål', 'hej', 'Cool kommer från engelska.'],
      ['Vilket språk är finska släkt med?', 'Estniska', 'Svenska', 'Ryska', 'Tyska', 'Finska tillhör finsk-ugriska språk.'],
      ['Vad menas med modersmål?', 'Det första språk man lärt sig som barn', 'Alla språk som man har lärt sig i skolan', 'Det språk som man talar mest under en dag', 'Det språk som man skriver bäst på', 'Modersmål är det första språket.'],
      ['Vad menas med flerspråkighet?', 'Att kunna flera språk', 'Att tala för mycket', 'Att tala högt', 'Att tala snabbt', 'Fördelar för tänkandet.'],
      ['Vad är riksspråk?', 'Ett gemensamt standardspråk för hela landet', 'En dialekt som talas i en särskild region', 'Ett utländskt språk som lärs ut i skolan', 'Ett dött språk som inte längre talas av någon', 'Riksspråket används i skolan och media.'],
      ['Varför förändras språket över tid?', 'Nya ord och uttryck behövs och språkbruk förändras', 'För att folk glömmer ord och regler med tiden', 'För att regeringen bestämmer vilka ord som ska finnas', 'För att nya böcker byter ut de gamla', 'Språk är levande.']
    ] },
    { namn: 'Argumentation och retorik', beskr: 'Tes, argument, motargument, ethos, pathos, logos', niva: 'A', f: [
      ['Vad är en tes?', 'Det påstående som skribenten vill bevisa', 'Ett avslut som sammanfattar alla argument i texten', 'En fråga som ställs till läsaren i början', 'Ett exempel som visar hur något fungerar', 'Tesen är textens huvudpåstående.'],
      ['Vad är ett argument?', 'Ett skäl som stöder tesen', 'En åsikt som framförs utan några som helst skäl', 'En fråga som ställs för att få fram svar', 'Ett skäl som talar emot den tes som framförs', 'Argument ger underlag.'],
      ['Vad är ett motargument?', 'Ett skäl som talar emot tesen', 'Ett skäl som stöder den tes som skribenten har', 'En fråga som skribenten ställer till läsaren', 'En slutsats som sammanfattar hela texten', 'Bemöts ofta i texten.'],
      ['Vad menas med ethos?', 'Avsändarens trovärdighet', 'Appell till känslor', 'Logik och fakta', 'Överdrift', 'Ethos handlar om vem som talar.'],
      ['Vad menas med pathos?', 'Appell till läsarens känslor', 'Avsändarens trovärdighet', 'Fakta och logik', 'Humor', 'Pathos väcker känslor.'],
      ['Vad menas med logos?', 'Appell till förnuft med fakta och logik', 'Appell till läsarens känslor och upplevelser', 'Avsändarens trovärdighet och erfarenhet i ämnet', 'Humor som används för att få läsaren att skratta', 'Logos använder resonemang.'],
      ['Vilket argument är starkast?', 'Cykling minskar utsläppen och sparar pengar, vilket visas av flera studier', 'Cykling är roligt och många tycker om att cykla', 'Alla gillar cykling och därför ska man cykla mer', 'Cykling är bra och därför bör man cykla oftare', 'Starka argument har skäl och belägg.'],
      ['Vilket är en bra avslutning på en debattartikel?', 'Därför bör kommunen bygga fler cykelbanor nu', 'Det var allt jag hade att säga om saken', 'Tack för att du orkade läsa hela min text', 'Jag vet inte riktigt vad jag tycker om det', 'Avslutningen upprepar tesen.', F2],
      ['Hur bemöter man ett motargument?', 'Erkänn det och förklara varför tesen ändå är rimlig', 'Ignorera det och hoppas att ingen märker det', 'Förlöjliga det och peka ut den som har sagt det', 'Upprepa den egna tesen högre och ännu tydligare', 'Bemötande stärker texten.'],
      ['Vilken retorisk fråga är exempel på pathos?', 'Vill du verkligen att dina barn ska växa upp i smog?', 'Hur många bilar finns det i hela Sverige i dag?', 'Vilken budget har kommunen för cykelbanor i år?', 'När byggdes den första cykelbanan i kommunen?', 'Starka känslor.'],
      ['Vad är en halmgubbe?', 'Att förvränga motpartens åsikt för att lättare kunna kritisera den', 'Ett exempel som visar att tesen stämmer helt', 'En liknelse som jämför två saker med varandra', 'Ett citat som hämtats från en känd person', 'Ett vanligt argumentationsfel.'],
      ['Vad är en generalisering?', 'Att dra en slutsats för alla från bara några få fall', 'Att dra en slutsats från många och noga valda fall', 'Att fråga alla personer som berörs av frågan', 'Att räkna siffror för att få fram ett medelvärde', 'Kan vara ett argumentationsfel.']
    ] },
    { namn: 'Jämföra och tolka texter', beskr: 'Skillnader i syfte, mottagare, ton och språk', niva: 'A', f: [
      ['Vad är skillnaden mellan F1 och F2?', 'F1 informerar, F2 argumenterar', 'F1 argumenterar, F2 informerar', 'Båda berättar en saga', 'Båda är dikter', 'F1 redovisar fakta, F2 ger skäl för en åsikt.', F1 + "\n\n" + F2],
      ['Vilken text har en mer känslomässig ton?', 'N2', 'F1', 'F3', 'En nyhetsartikel', 'N2 är personlig och upplevelsestyrd.', N2 + "\n\n" + F1],
      ['Vilket syfte har N1?', 'Att underhålla och skapa spänning', 'Att informera om vad som hänt på kvällen', 'Att övertyga läsaren om en viss åsikt', 'Att instruera läsaren i hur man gör något', 'Skönlitteratur vill ofta engagera.', N1],
      ['Vilken är mottagaren för en insändare?', 'Tidningens läsare', 'En enskild person', 'Regeringen', 'En skola', 'Insändare skrivs till publiken.'],
      ['Vilken text innehåller mest personlig åsikt?', 'En krönika', 'En nyhetsartikel', 'Ett referat', 'En instruktion', 'Krönikan är personlig.'],
      ['Vilken språkstil passar i en debattartikel?', 'Tydlig, saklig men engagerande', 'Mycket slang och korta, slarviga meningar', 'Enbart poetisk och bildrik med få fakta', 'Bara fakta utan åsikter eller argument', 'Måste vara övertygande.'],
      ['Varför kan två texter om samma sak låta olika?', 'Syftet och mottagaren skiljer sig', 'De skrivs på olika dagar', 'De skrivs av olika skribenter alltid', 'De har olika rubriker', 'Syfte styr stilen.'],
      ['Vilken rubrik passar en insändare?', 'Fler cykelbanor – nu!', 'Kommunen har tagit beslut', 'Så bakar du bullar', 'Dagens väder', 'Insändare uttrycker åsikt.'],
      ['Vilken text är mest objektiv?', 'Nyhetsartikeln i F3', 'N2, som är en personlig berättelse', 'F2, som argumenterar för en åsikt', 'En krönika där skribenten delar åsikter', 'Nyheter ska vara objektiva.', F3],
      ['Vad kan ett citat bidra med i en nyhetsartikel?', 'Trovärdighet och levande röster', 'Längre text som fyller ut spalten', 'En rolig stil som underhåller läsaren', 'Fler bilder som gör sidan mer färgglad', 'Citat ger källor.', F3],
      ['Vilken del hör till inledningen i en berättelse?', 'Presentation av miljö och personer', 'Slutet där alla trådar knyts ihop', 'Klimax där konflikten är som störst', 'Epilog som berättar vad som hände efteråt', 'Inledning presenterar.'],
      ['Vad menas med att texten har ett budskap?', 'Att den förmedlar en tanke eller lärdom', 'Att den är lång och har många kapitel', 'Att den är rolig och får läsaren att skratta', 'Att den har många bilder och rubriker', 'Budskap = vad texten vill säga.']
    ] },
    { namn: 'Skriva och revidera', beskr: 'Disposition, stycken, bindeord, korrektur och omarbetning', niva: 'A', f: [
      ['Vilken är rätt ordning på en argumenterande text?', 'Inledning med tes, argument, motargument, avslutning', 'Slut, argument och inledning med tesen sist', 'Argument, avslutning och sist en tes', 'Bara inledning och inga argument alls', 'Disposition ger tydlighet.'],
      ['Vad gör man vid korrekturläsning?', 'Rättar stavning och skiljetecken', 'Skriver om hela texten från början till slut', 'Lägger till bilder och diagram i texten', 'Byter ämne för att texten ska bli roligare', 'Korrektur = kontroll av detaljer.'],
      ['Vilket bindeord visar motsats?', 'men', 'och', 'därför', 'så', 'Men visar kontrast.'],
      ['Vilket bindeord visar orsak?', 'eftersom', 'men', 'trots att', 'medan', 'Eftersom förklarar.'],
      ['Vilket bindeord visar följd?', 'därför', 'men', 'trots att', 'medan', 'Därför visar resultat.'],
      ['Hur gör man en text mer varierad?', 'Genom att byta ut upprepade ord mot synonymer', 'Genom att upprepa samma ord så ofta som möjligt', 'Genom att skriva enbart korta och enkla meningar', 'Genom att inte använda några bindeord alls', 'Variation gör texten läsvänlig.'],
      ['Vad menas med stycke?', 'En avgränsad del av en text med en huvudtanke', 'Ett enda ord som står ensamt på en rad', 'En enda mening som slutar med punkt', 'En rubrik som står överst i en text', 'Nytt stycke vid ny tanke.'],
      ['Vilken mening är skriven på ett tydligt sätt?', 'Cyklar är bra för miljön eftersom de inte släpper ut avgaser.', 'Cyklar är bra på grund av att och därför att de är det.', 'Cyklar bra miljö och inga avgaser från dem.', 'Cyklar eftersom bra och bra miljö är.', 'Tydlig och korrekt.'],
      ['Vad menas med att revidera en text?', 'Att ändra och förbättra innehåll och språk', 'Att kopiera den och skicka den till andra', 'Att ta bort den och börja om med en ny', 'Att läsa den högt för sina klasskamrater', 'Revidering = omarbetning.'],
      ['Vilken fråga hjälper dig att förbättra din text?', 'Förstår läsaren vad jag menar?', 'Hur lång är texten i antal ord och sidor?', 'Är rubriken skriven i en fin färg?', 'Vilket typsnitt och vilken storlek har texten?', 'Läsarperspektiv.'],
      ['Hur gör man ett referat kortare utan att ändra innehållet?', 'Tar bort detaljer och behåller huvuddragen', 'Lägger till egna åsikter om det som sagts', 'Skriver om det och ändrar budskapet helt', 'Tar bort rubriken och namnet på avsändaren', 'Referat ska vara trogen originalet.'],
      ['Varför är en bra inledning viktig?', 'Den väcker intresse och presenterar ämnet', 'Den ersätter slutet så att man slipper skriva det', 'Den måste vara mycket lång för att vara bra', 'Den ska vara så rolig som möjligt hela tiden', 'Första intrycket.']
    ] },
    { namn: 'Provträning blandat', beskr: 'Blandade frågor i provets stil', niva: 'A', f: [
      ['Vilken ordklass är "snabbt" i "Han springer snabbt"?', 'Adverb', 'Adjektiv', 'Verb', 'Substantiv', 'Adverb beskriver verb.'],
      ['Vilket tempus är "Jag har ätit"?', 'Perfekt', 'Preteritum', 'Presens', 'Futurum', 'Har + supinum.'],
      ['Vilken stilfigur är "Han är en räv"?', 'Metafor', 'Liknelse', 'Hyperbol', 'Ironi', 'En jämförelse utan som.'],
      ['Vilket är subjektet i "De kommer imorgon"?', 'De', 'kommer', 'imorgon', 'De kommer', 'Subjekt = den som utför.'],
      ['Vilken är pluralformen av "ett äpple"?', 'äpplen', 'äpplar', 'äppel', 'äpplena', 'Obestämd plural.'],
      ['Vad är en bisats?', 'En sats som hänger ihop med en huvudsats', 'En sats som kan stå ensam och bildar en hel mening', 'En sats som saknar både verb och subjekt', 'En sats som alltid börjar med ordet och', 'Bisats kan inte stå ensam.'],
      ['Vad menas med en tes?', 'Det som skribenten vill bevisa', 'Ett slut som sammanfattar alla argument i texten', 'En fråga som skribenten ställer till läsaren', 'Ett citat som skribenten hämtat från en källa', 'Huvudpåståendet.'],
      ['Vilket är rätt skrivet?', 'Hon har ett jätte bra jobb.', 'Hon har ett jättebra jobb.', 'Hon har ett jätte-bra jobb.', 'Hon har ett jättebra jobb och.', 'Sammansatt ord skrivs ihop.'],
      ['Vad kallas en regional variant av ett språk?', 'Dialekt', 'Riksspråk', 'Slang', 'Lånord', 'Dialekter har egna ord och uttal.'],
      ['Vilken texttyp ska vara saklig och objektiv?', 'Nyhetsartikel', 'Krönika', 'Debattartikel', 'Dikt', 'Fakta utan åsikter.'],
      ['Vilket ord visar följd?', 'därför', 'men', 'eftersom', 'medan', 'Därför = resultat.'],
      ['Vad menas med att läsa mellan raderna?', 'Att förstå det som inte står uttryckligen', 'Att läsa fort för att hinna med mer text', 'Att läsa högt för andra i klassrummet', 'Att hoppa över ord som man inte förstår', 'Slutsatser av antydningar.']
    ] }
  );
})();
