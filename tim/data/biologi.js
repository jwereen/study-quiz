/* Fråga: [fråga, RÄTT svar, fel1, fel2, fel3, förklaring] – appen blandar svarsalternativen. */
window.QUIZDATA = window.QUIZDATA || {};
window.QUIZDATA.biologi = {
  id: 'biologi', namn: 'Biologi', ikon: '🧬',
  varianter: [
    { namn: 'Ekologi och miljö', beskr: 'Näringskedjor, fotosyntes, ekosystem', f: [
      ['Vad kallas organismer som tillverkar sin egen näring med hjälp av solljus?', 'Producenter', 'Konsumenter', 'Nedbrytare', 'Rovdjur', 'Gröna växter är producenter. De bygger upp socker ur koldioxid och vatten med hjälp av ljus.'],
      ['Vilken är rätt sammanfattning av fotosyntesen?', 'Koldioxid + vatten + ljus ger druvsocker + syre', 'Syre + druvsocker ger koldioxid + vatten', 'Vatten + syre + ljus ger koldioxid + socker', 'Koldioxid + syre ger vatten + energi', 'Växten tar upp koldioxid och vatten och bildar druvsocker (glukos). Syre är en restprodukt.'],
      ['Vilka organismer är nedbrytare?', 'Svampar och bakterier', 'Gräs och träd', 'Hjortar och harar', 'Rävar och ugglor', 'Nedbrytare bryter ner döda växter och djur och för tillbaka näringsämnen till jorden.'],
      ['I näringskedjan gräs → gräshoppa → groda → orm, vilken är konsument av tredje ordningen?', 'Ormen', 'Grodan', 'Gräshoppan', 'Gräset', 'Gräshoppan är första ordningens konsument, grodan andra och ormen tredje.'],
      ['Ungefär hur stor del av energin förs vidare från en näringsnivå till nästa?', 'Cirka 10 procent', 'Cirka 90 procent', 'Cirka 50 procent', 'Hela energin', 'Det mesta går åt till värme och livsprocesser, därför blir det färre individer högre upp i kedjan.'],
      ['Vad är ett ekosystem?', 'Levande organismer och den livlösa miljön de lever i, som samspelar', 'Alla djur i en skog', 'Bara växterna i en sjö', 'En samling av samma art', 'Ett ekosystem består av både levande delar och icke-levande delar som luft, vatten och jord.'],
      ['Vilken gas är viktigast för den förstärkta växthuseffekten som orsakas av människan?', 'Koldioxid', 'Syre', 'Kväve', 'Helium', 'Förbränning av fossila bränslen släpper ut koldioxid som förstärker växthuseffekten.'],
      ['Vad menas med biologisk mångfald?', 'Variationen av arter, gener och ekosystem', 'Antalet individer av en art', 'Att alla djur äter växter', 'Att naturen är opåverkad', 'Biologisk mångfald handlar om hur många olika arter, gener och livsmiljöer som finns.'],
      ['När två arter lever tillsammans och båda har nytta av det kallas det…', 'Symbios (mutualism)', 'Parasitism', 'Konkurrens', 'Predation', 'Exempel är biet och blomman. Båda vinner på samarbetet.'],
      ['Vilka ämnen använder cellerna i cellandningen?', 'Druvsocker och syre', 'Koldioxid och vatten', 'Kväve och vatten', 'Enbart syre', 'Cellandning bryter ner druvsocker med syre och frigör energi. Restprodukter är koldioxid och vatten.']
    ]},
    { namn: 'Människokroppen', beskr: 'Organ, blod, matsmältning, nervsystem', f: [
      ['Vilket organ pumpar runt blodet i kroppen?', 'Hjärtat', 'Lungorna', 'Levern', 'Njurarna', 'Hjärtat är en kraftig muskel som pumpar blodet genom kroppens blodkärl.'],
      ['Vad transporterar syre i blodet?', 'Röda blodkroppar', 'Vita blodkroppar', 'Blodplättar', 'Blodplasma', 'Röda blodkroppar innehåller hemoglobin som binder syre.'],
      ['Vilka blodkroppar är en del av immunförsvaret?', 'Vita blodkroppar', 'Röda blodkroppar', 'Blodplättar', 'Muskelceller', 'Vita blodkroppar bekämpar bakterier, virus och andra inkräktare.'],
      ['Var sker det mesta av näringsupptaget till blodet?', 'I tunntarmen', 'I magsäcken', 'I tjocktarmen', 'I matstrupen', 'Tunntarmens vägg har tarmludd som ger stor yta för upptag av näring.'],
      ['Vad sker i lungornas lungblåsor (alveoler)?', 'Syre går in i blodet och koldioxid lämnar det', 'Maten bryts ner', 'Blodet renas från gifter', 'Hormoner bildas', 'Gasutbytet sker genom lungblåsornas tunna väggar.'],
      ['Vad är njurarnas främsta uppgift?', 'Rena blodet och bilda urin', 'Pumpa blodet', 'Bryta ner fett', 'Producera galla', 'Njurarna filtrerar bort avfall och överskottsvatten ur blodet.'],
      ['Vilka två delar utgör det centrala nervsystemet?', 'Hjärnan och ryggmärgen', 'Hjärtat och lungorna', 'Nerver i armar och ben', 'Ögon och öron', 'Det centrala nervsystemet styr kroppen. Nerverna ute i kroppen tillhör det perifera.'],
      ['Vilket är kroppens största organ?', 'Huden', 'Levern', 'Lungorna', 'Tarmen', 'Huden täcker hela kroppen och skyddar mot smitta, uttorkning och skador.'],
      ['Vilket hormon sänker blodsockret och bildas i bukspottkörteln?', 'Insulin', 'Adrenalin', 'Östrogen', 'Testosteron', 'Insulin hjälper cellerna att ta upp socker ur blodet.'],
      ['Vad gör skelettets muskler när man böjer armen?', 'De drar ihop sig och drar i skelettet', 'De trycker ut skelettet', 'De producerar blodceller', 'De lagrar kalk', 'Muskler kan bara dra ihop sig. Därför arbetar de i par.']
    ]},
    { namn: 'Cell, arv och evolution', beskr: 'Celler, DNA, gener, naturligt urval', f: [
      ['Vilken del av cellen innehåller arvsmassan?', 'Cellkärnan', 'Cellväggen', 'Mitokondrien', 'Cellmembranet', 'Cellkärnan innehåller DNA i kromosomerna.'],
      ['Vad finns i växtceller men inte i djurceller?', 'Cellvägg och kloroplaster', 'Cellkärna', 'Cellmembran', 'Mitokondrier', 'Kloroplasterna sköter fotosyntesen och cellväggen ger stadga.'],
      ['Hur många kromosomer har en vanlig människocell?', '46', '23', '48', '92', 'Vi har 23 kromosompar, alltså 46. Könscellerna har 23.'],
      ['Vad är DNA?', 'Molekylen som bär på arvsanlagen', 'Ett protein i blodet', 'Ett hormon', 'En typ av vitamin', 'DNA innehåller koden för hur en organism byggs upp.'],
      ['Vad är en mutation?', 'En förändring i DNA', 'En sjukdom som smittar', 'En typ av cell', 'En ny art', 'Mutationer kan vara skadliga, ofarliga eller ibland till nytta.'],
      ['Vad innebär naturligt urval?', 'De individer som är bäst anpassade överlever och får fler avkommor', 'De starkaste djuren vinner alltid', 'Människan väljer vilka som får leva', 'Alla individer får lika många ungar', 'Över många generationer sprids de egenskaper som ger en fördel.'],
      ['Vem lade fram teorin om evolution genom naturligt urval?', 'Charles Darwin', 'Carl von Linné', 'Isaac Newton', 'Albert Einstein', 'Darwin publicerade sin teori 1859 i boken Om arternas uppkomst.'],
      ['Hur många kromosomer finns i en äggcell eller spermie hos människan?', '23', '46', '12', '92', 'Könscellerna har hälften så många kromosomer, så att barnet får 46 när de smälter samman.'],
      ['Vad menas med ett dominant anlag (allel)?', 'Den syns även om man bara har en kopia av den', 'Den syns bara om man har två kopior', 'Den är alltid starkast', 'Den finns bara hos män', 'Dominant anlag kommer till uttryck även tillsammans med ett recessivt anlag.'],
      ['Varför får syskon olika utseende trots samma föräldrar?', 'Varje barn får en unik blandning av föräldrarnas gener', 'Mamman bestämmer allt', 'Det beror enbart på miljön', 'Generna förändras av maten', 'Vid könscellsbildningen blandas anlagen på nya sätt varje gång.']
    ]},
    { namn: 'Hälsa, smitta och samlevnad', beskr: 'Immunförsvar, näring, pubertet, samtycke', f: [
      ['Mot vilken typ av mikroorganismer fungerar antibiotika?', 'Bakterier', 'Virus', 'Svampar och virus', 'Alla smittämnen', 'Antibiotika hjälper inte mot virus som vid förkylning och influensa.'],
      ['Hur fungerar ett vaccin?', 'Det tränar immunförsvaret att känna igen ett smittämne', 'Det dödar alla bakterier i kroppen', 'Det ersätter vita blodkroppar', 'Det ger permanent feber', 'Vaccinet innehåller ofarliga delar eller försvagade smittämnen som ger immunförsvaret minne.'],
      ['Vilket är det bästa sättet att minska smittspridning av vanliga förkylningar?', 'Tvätta händerna ofta', 'Äta mer godis', 'Sova mindre', 'Bära tjocka kläder', 'Handtvätt tar bort smittämnen som sitter på huden.'],
      ['Vilket näringsämne är kroppens viktigaste byggmaterial?', 'Protein', 'Socker', 'Salt', 'Vatten', 'Protein bygger upp muskler och många vävnader i kroppen.'],
      ['Vilket vitamin bildas i huden när den får solljus?', 'D-vitamin', 'C-vitamin', 'A-vitamin', 'K-vitamin', 'D-vitamin behövs för att skelettet ska få kalk.'],
      ['Vad menas med samtycke?', 'Att alla inblandade frivilligt och tydligt säger ja', 'Att man inte säger nej', 'Att en av parterna bestämmer', 'Att man är tyst', 'Utan samtycke är det inte okej. Man kan också ändra sig när som helst.'],
      ['Vad orsakar de flesta kroppsliga förändringar under puberteten?', 'Könshormoner', 'Vitaminer', 'Vaccin', 'Syre', 'Hormoner som östrogen och testosteron sätter igång puberteten.'],
      ['Vilket skydd mot både graviditet och de flesta könssjukdomar finns bland dessa?', 'Kondom', 'P-piller', 'Spiral', 'Inget skydd finns', 'Kondom är det enda vanliga preventivmedlet som även skyddar mot könssjukdomar.'],
      ['Ungefär hur mycket sömn behöver en tonåring per natt?', '8–10 timmar', '4–5 timmar', '6 timmar', '12–14 timmar', 'Sömn är viktig för hjärnan, inlärning och hälsa.'],
      ['Vad är ett bra sätt att minska stress?', 'Motion, sömn och att prata med någon', 'Sova mindre', 'Äta mycket socker', 'Undvika kompisar', 'Rörelse, vila och stöd från andra hjälper både kropp och sinne.']
    ]}
  ]
};
