/* Tyska, Del 5–13 */
(function () {
  var S = window.QUIZDATA.tyska;
  S.varianter.forEach(function (v) { if (!v.niva) v.niva = 'E'; });
  var T1 = "Hallo! Ich heiße Lena und ich bin vierzehn Jahre alt. Ich wohne in Hamburg mit meiner Mutter, meinem Vater und meinem Bruder Max. Am Wochenende spiele ich gern Fußball. Meine Lieblingsfächer sind Musik und Sport, aber Mathe finde ich schwer.";
  var T2 = "Am Samstag fahre ich mit meiner Familie nach Berlin. Wir nehmen den Zug um halb neun. Die Reise dauert vier Stunden. In Berlin besuchen wir meine Oma und gehen abends ins Kino.";
  S.varianter.push(
    { namn: 'Verb i presens', beskr: 'Regelbundna verb samt sein och haben', niva: 'E', f: [
      ["Vilken form är rätt: Ich ___ (machen) meine Hausaufgaben.", "mache", "machst", "macht", "machen", "Ich + verbstam + e."],
      ["Vilken form är rätt: Er ___ (spielen) Fußball.", "spielt", "spiele", "spielst", "spielen", "Er/sie/es + t."],
      ["Vilken form är rätt: Wir ___ (wohnen) in Falkenberg.", "wohnen", "wohnt", "wohne", "wohnst", "Wir + infinitiv."],
      ["Vilken form är rätt: Du ___ (lernen) Deutsch.", "lernst", "lerne", "lernt", "lernen", "Du + st."],
      ["Vilken form är rätt: Ihr ___ (kommen) aus Schweden.", "kommt", "komme", "kommst", "kommen", "Ihr + t."],
      ["Vilken form är rätt: Ich ___ vierzehn Jahre alt. (sein)", "bin", "bist", "ist", "sind", "Ich bin."],
      ["Vilken form är rätt: Du ___ einen Bruder. (haben)", "hast", "habe", "hat", "haben", "Du hast."],
      ["Vilken form är rätt: Sie ___ Lehrerin. (hon, sein)", "ist", "bist", "sind", "seid", "Sie ist."],
      ["Vilken form är rätt: Wir ___ Hunger. (haben)", "haben", "habt", "hast", "hat", "Wir haben."],
      ["Vilken form är rätt: Ihr ___ in der Schule. (sein)", "seid", "sind", "ist", "bist", "Ihr seid."]
    ] },
    { namn: 'Ordförråd: familj, skola och mat', beskr: 'Vanliga ord i vardagen', niva: 'E', f: [
      ["Vad betyder der Bruder?", "bror", "syster", "kusin", "farbror", "Bruder = bror."],
      ["Vad betyder die Schwester?", "syster", "bror", "moster", "mormor", "Schwester = syster."],
      ["Vad betyder die Großmutter?", "farmor eller mormor", "moster eller faster", "mamma eller pappa", "syster eller bror", "Oma är vardagligt."],
      ["Vad betyder das Brot?", "bröd", "smör", "ost", "mjölk", "Brot = bröd."],
      ["Vad betyder der Apfel?", "äpple", "päron", "banan", "citron", "Apfel = äpple."],
      ["Vad betyder die Klasse?", "klass", "skola", "lärare", "rast", "Klasse = klass."],
      ["Vad betyder der Lehrer?", "lärare", "elev", "rektor", "vän", "Lehrer = lärare."],
      ["Vad betyder das Wasser?", "vatten", "mjölk", "saft", "kaffe", "Wasser = vatten."],
      ["Vad betyder trinken?", "dricka", "äta", "laga", "köpa", "Trinken = dricka."],
      ["Vad betyder essen?", "äta", "dricka", "sova", "läsa", "Essen = äta."],
      ["Vad betyder der Hund?", "hund", "katt", "häst", "fisk", "Hund = hund."]
    ] },
    { namn: 'Artiklar, genus och plural', beskr: 'der, die, das och kasus', niva: 'C', f: [
      ["Vilken artikel har Mädchen?", "das", "der", "die", "den", "Ord på -chen är alltid das."],
      ["Vilken artikel har Tisch?", "der", "die", "das", "den", "Der Tisch."],
      ["Vilken artikel har Lampe?", "die", "der", "das", "dem", "Die Lampe."],
      ["Vilken är pluralen av das Kind?", "die Kinder", "die Kinds", "die Kinden", "die Kindern", "Kind → Kinder."],
      ["Vilken är pluralen av der Tag?", "die Tage", "die Tags", "die Tagen", "die Täge", "Tag → Tage."],
      ["Vilken är pluralen av die Frau?", "die Frauen", "die Fraue", "die Fraus", "die Fräuen", "Frau → Frauen."],
      ["Vilken form är rätt: Ich sehe ___ Mann.", "den", "der", "dem", "des", "Mann är maskulin ackusativ."],
      ["Vilken form är rätt: Ich habe ___ Hund.", "einen", "ein", "eine", "einem", "Der Hund → einen Hund."],
      ["Vilken form är rätt: Das ist ___ Tasche.", "eine", "ein", "einen", "einem", "Die Tasche → eine Tasche."],
      ["Vilken form är rätt: Ich kaufe ___ Buch.", "ein", "eine", "einen", "einem", "Das Buch → ein Buch."]
    ] },
    { namn: 'Ordföljd och negation', beskr: 'Verb på plats två, frågor, nicht och kein', niva: 'C', f: [
      ["Vilken mening är rätt?", "Heute spiele ich Fußball.", "Heute ich spiele Fußball.", "Ich heute spiele Fußball.", "Spiele heute ich Fußball.", "Verbet står på plats två."],
      ["Vilken fråga är rätt?", "Spielst du Tennis?", "Du Tennis spielst?", "Tennis du spielst?", "Spielst Tennis du?", "Ja/nej-frågor börjar med verbet."],
      ["Vilken fråga är rätt?", "Wo wohnst du?", "Wo du wohnst?", "Wo wohnen du?", "Wohnst wo du?", "Frågeord + verb + subjekt."],
      ["Vilken form är rätt: Ich habe ___ Auto.", "kein", "nicht", "keine", "keinen", "Auto är das → kein."],
      ["Vilket ord är rätt: Ich esse ___ gern Fisch.", "nicht", "kein", "keine", "keinen", "Nicht negerar verbet."],
      ["Vilken mening är rätt?", "Ich stehe um sieben Uhr auf.", "Ich aufstehe um sieben Uhr.", "Ich stehe um auf sieben Uhr.", "Ich um sieben Uhr aufstehe.", "Prefixet flyttar sist."],
      ["Vilken mening är rätt?", "Morgen fahren wir nach Berlin.", "Morgen wir fahren nach Berlin.", "Wir morgen fahren nach Berlin.", "Fahren morgen wir nach Berlin.", "Verb på plats två."],
      ["Vad betyder Ich habe keine Zeit?", "Jag har ingen tid.", "Jag har inte tid.", "Jag har lite tid.", "Jag har mycket tid.", "Keine = ingen."],
      ["Vilken mening är rätt?", "Warum lernst du Deutsch?", "Warum du lernst Deutsch?", "Warum Deutsch lernst du?", "Lernst warum du Deutsch?", "Frågeord + verb."],
      ["Vilken mening är rätt?", "Das ist nicht mein Buch.", "Das nicht ist mein Buch.", "Das ist kein mein Buch.", "Nicht das ist mein Buch.", "Nicht står före substantivet med ägande."]
    ] },
    { namn: 'Klockan, dagar och månader', beskr: 'Tid, veckodagar, månader och årstider', niva: 'C', f: [
      ["Vad betyder Es ist halb drei?", "Klockan är halv tre.", "Klockan är tre.", "Klockan är halv fyra.", "Klockan är två.", "Halb drei = 2:30."],
      ["Vad betyder Viertel nach acht?", "Kvart över åtta", "Kvart i åtta", "Halv åtta", "Åtta", "Viertel nach = kvart över."],
      ["Vad betyder Viertel vor acht?", "Kvart i åtta", "Kvart över åtta", "Halv åtta", "Åtta", "Viertel vor = kvart i."],
      ["Vad betyder Mittwoch?", "onsdag", "tisdag", "torsdag", "fredag", "Mittwoch = onsdag."],
      ["Vad betyder Donnerstag?", "torsdag", "tisdag", "onsdag", "fredag", "Donnerstag = torsdag."],
      ["Vad betyder Samstag?", "lördag", "söndag", "fredag", "måndag", "Samstag = lördag."],
      ["Vad betyder der Frühling?", "våren", "sommaren", "hösten", "vintern", "Frühling = vår."],
      ["Vad betyder der Herbst?", "hösten", "våren", "sommaren", "vintern", "Herbst = höst."],
      ["Vilken månad är der Mai?", "maj", "mars", "juni", "juli", "Mai = maj."],
      ["Vad betyder dreizehn?", "13", "30", "3", "31", "Dreizehn = 13."],
      ["Vad betyder fünfzig?", "50", "15", "5", "55", "Fünfzig = 50."]
    ] },
    { namn: 'Läsförståelse: korta texter', beskr: 'Förstå vardagliga texter', niva: 'C', f: [
      ["Hur gammal är Lena?", "14 år", "13 år", "15 år", "16 år", "Se första raden.", T1],
      ["Var bor Lena?", "I Hamburg", "I Berlin", "I München", "I Köln", "Se texten.", T1],
      ["Vem heter Max?", "Lenas bror", "Lenas pappa", "Lenas lärare", "Lenas vän", "Se texten.", T1],
      ["Vad gör Lena gärna på helgen?", "Spelar fotboll", "Läser böcker", "Åker tåg", "Lagar mat", "Se texten.", T1],
      ["Vilket ämne tycker Lena är svårt?", "Matte", "Musik", "Idrott", "Engelska", "Se sista meningen.", T1],
      ["Vart ska familjen åka på lördag?", "Berlin", "Hamburg", "Wien", "Zürich", "Se texten.", T2],
      ["Hur reser de?", "Med tåg", "Med bil", "Med flyg", "Med buss", "Se texten.", T2],
      ["När går tåget?", "Halv nio", "Klockan nio", "Halv tio", "Kvart i nio", "Halb neun = 8:30.", T2],
      ["Hur lång tid tar resan?", "Fyra timmar", "Två timmar", "Tre timmar", "Fem timmar", "Se texten.", T2],
      ["Vem besöker de i Berlin?", "Mormor eller farmor", "Sin moster", "Sin lärare", "Sin kusin", "Oma = mormor eller farmor.", T2]
    ] },
    { namn: 'Fraser och samtal', beskr: 'Hälsa, handla, fråga om hjälp', niva: 'A', f: [
      ["Vad svarar du på Wie geht's?", "Danke, gut!", "Ich heiße Max.", "Ich bin vierzehn.", "Ja, bitte.", "Wie geht's = hur mår du."],
      ["Hur säger man tack så mycket?", "Vielen Dank", "Guten Tag", "Auf Wiedersehen", "Entschuldigung", "Danke schön."],
      ["Vad betyder Entschuldigung?", "Förlåt, ursäkta", "Tack så mycket", "Hej då", "Varsågod", "Används när man ber om ursäkt."],
      ["Vad betyder Wie viel kostet das?", "Vad kostar det?", "Vad heter du?", "Var bor du?", "Hur mår du?", "Kosten = kosta."],
      ["Vad betyder Kannst du mir helfen?", "Kan du hjälpa mig?", "Kan du köpa det?", "Vill du äta?", "Har du tid?", "Helfen = hjälpa."],
      ["Hur säger man Jag heter Anna?", "Ich heiße Anna.", "Ich habe Anna.", "Ich bin Annas.", "Mein Anna ist.", "Heißen = heta."],
      ["Vad betyder Wie alt bist du?", "Hur gammal är du?", "Hur mår du?", "Var bor du?", "Vad heter du?", "Alt = gammal."],
      ["Hur säger man Jag skulle vilja ha en glass?", "Ich möchte ein Eis.", "Ich habe ein Eis.", "Ich bin ein Eis.", "Ich esse kein Eis.", "Ich möchte = jag skulle vilja."],
      ["Hur säger man Hej då?", "Auf Wiedersehen", "Guten Morgen", "Guten Appetit", "Gute Nacht", "Hej då = Tschüss eller Auf Wiedersehen."],
      ["Vad betyder Guten Appetit?", "Smaklig måltid", "God natt", "Tack för maten", "God morgon", "Säger man före maten."]
    ] },
    { namn: 'Modalverb och perfekt', beskr: 'können, müssen, wollen samt haben/sein + particip', niva: 'A', f: [
      ["Vilken form är rätt: Ich ___ schwimmen. (können)", "kann", "kannst", "können", "kannt", "Ich kann."],
      ["Vilken form är rätt: Du ___ Hausaufgaben machen. (müssen)", "musst", "muss", "müssen", "müsst", "Du musst."],
      ["Vilken form är rätt: Wir ___ ins Kino gehen. (wollen)", "wollen", "will", "willst", "wollt", "Wir wollen."],
      ["Vad betyder Ich muss lernen?", "Jag måste plugga.", "Jag kan plugga.", "Jag vill plugga.", "Jag får plugga.", "Müssen = måste."],
      ["Vad betyder Er kann nicht kommen?", "Han kan inte komma.", "Han vill inte komma.", "Han måste inte komma.", "Han får inte komma.", "Können = kan."],
      ["Vilken form är rätt: Ich habe Fußball ___. (spielen)", "gespielt", "spielt", "gespielen", "spielte", "Perfekt: haben + particip."],
      ["Vilken form är rätt: Wir sind nach Berlin ___. (fahren)", "gefahren", "gefahrt", "fährt", "fuhren", "Fahren → gefahren."],
      ["Vilket hjälpverb används: Er ___ gestern gekommen.", "ist", "hat", "hatte", "habe", "Kommen böjs med sein."],
      ["Vilket hjälpverb används: Ich ___ Pizza gegessen.", "habe", "bin", "ist", "sind", "Essen böjs med haben."],
      ["Vilken mening är rätt?", "Ich kann gut Deutsch sprechen.", "Ich kann gut sprechen Deutsch.", "Ich gut kann Deutsch sprechen.", "Kann ich gut Deutsch sprechen.", "Infinitiv sist."]
    ] },
    { namn: 'Provträning blandat', beskr: 'Blandade frågor i provets stil', niva: 'A', f: [
      ["Vad betyder die Mutter?", "mamma", "pappa", "syster", "moster", "Mutter = mamma."],
      ["Vilken form är rätt: Er ___ in Schweden. (wohnen)", "wohnt", "wohne", "wohnst", "wohnen", "Er + t."],
      ["Vilken artikel har Buch?", "das", "der", "die", "den", "Das Buch."],
      ["Vilken är pluralen av das Haus?", "die Häuser", "die Hause", "die Hausen", "die Haus", "Haus → Häuser."],
      ["Vad betyder halb vier?", "halv fyra (3:30)", "halv fem (4:30)", "fyra (4:00)", "tre (3:00)", "Halb vier = 3:30."],
      ["Vilken mening är rätt?", "Wir fahren morgen nach Hause.", "Wir morgen fahren nach Hause.", "Morgen wir fahren nach Hause.", "Fahren wir morgen nach Hause.", "Verb på plats två."],
      ["Vad betyder die Schule?", "skolan", "klassen", "läraren", "rasten", "Schule = skola."],
      ["Vilket ord är rätt: Ich habe ___ Bruder.", "keinen", "kein", "keine", "nicht", "Der Bruder ackusativ → keinen."],
      ["Vad betyder Wie heißt du?", "Vad heter du?", "Hur gammal är du?", "Var bor du?", "Hur mår du?", "Heißen = heta."],
      ["Vilket ord betyder fredag?", "Freitag", "Samstag", "Montag", "Dienstag", "Freitag = fredag."]
    ] }
  );
})();
