window.QUIZDATA = window.QUIZDATA || {};
window.QUIZDATA.fysik = {
  id: 'fysik', namn: 'Fysik', ikon: '⚡',
  varianter: [
    { namn: 'Kraft och rörelse', beskr: 'Hastighet, Newton, gravitation, tryck, densitet', f: [
      ['Vilken formel ger medelhastighet?', 'v = s / t', 'v = s · t', 'v = t / s', 'v = s + t', 'Hastighet är sträcka delat med tid.'],
      ['En cyklist far 30 km på 2 timmar. Vilken är medelhastigheten?', '15 km/h', '60 km/h', '32 km/h', '28 km/h', '30 km / 2 h = 15 km/h.'],
      ['Vilken enhet har kraft?', 'Newton (N)', 'Joule (J)', 'Watt (W)', 'Pascal (Pa)', 'Kraft mäts i newton, efter Isaac Newton.'],
      ['Newtons första lag (tröghetslagen) säger att…', 'ett föremål fortsätter vila eller röra sig likformigt om ingen kraft verkar', 'kraft är massa gånger hastighet', 'varje kraft har en lika stor motkraft', 'tyngre föremål faller snabbare', 'Utan yttre kraft ändras inte rörelsen.'],
      ['Vilken kraft drar föremål mot jordens mitt?', 'Tyngdkraften', 'Friktionskraften', 'Magnetkraften', 'Lyftkraften', 'Tyngdkraften orsakas av gravitationen.'],
      ['Hur påverkas tyngd (kraft) om du flyttar till månen?', 'Den blir mindre, men massan är oförändrad', 'Massan blir mindre', 'Både massa och tyngd ökar', 'Ingenting förändras', 'Månen har svagare gravitation. Massan är densamma överallt.'],
      ['Vad motverkar friktionskraften?', 'Rörelse mellan två ytor', 'Tyngdkraften', 'Värme', 'Ljus', 'Friktion bromsar rörelse mellan ytor som är i kontakt.'],
      ['Vilken formel gäller för tryck?', 'p = F / A', 'p = F · A', 'p = A / F', 'p = F + A', 'Tryck är kraft per areaenhet. Därför sjunker du mindre i snö med skidor.'],
      ['Vilken formel ger densitet?', 'ρ = m / V', 'ρ = m · V', 'ρ = V / m', 'ρ = m + V', 'Densitet är massa per volym, t.ex. g/cm³.'],
      ['Varför flyter ett föremål i vatten?', 'Om dess densitet är lägre än vattnets', 'Om det är stort', 'Om det är runt', 'Om det är kallt', 'Densiteten avgör, inte storlek eller form.']
    ]},
    { namn: 'Energi och värme', beskr: 'Energiformer, effekt, verkningsgrad, värmetransport', f: [
      ['Vad säger energiprincipen?', 'Energi kan inte försvinna eller skapas, bara omvandlas', 'Energi försvinner när den används', 'Energi kan skapas ur ingenting', 'Bara värmeenergi finns', 'Energi bevaras, men den kan byta form.'],
      ['Vilken energiform har en rullande boll?', 'Rörelseenergi', 'Lägesenergi', 'Kärnenergi', 'Kemisk energi', 'Alla föremål i rörelse har rörelseenergi.'],
      ['Vilken sorts energi har en bok på en hög hylla?', 'Lägesenergi', 'Rörelseenergi', 'Värmeenergi', 'Strålningsenergi', 'Höjd ger lägesenergi, som kan bli rörelseenergi om boken faller.'],
      ['Vilken enhet har energi?', 'Joule (J)', 'Newton (N)', 'Volt (V)', 'Kelvin (K)', 'Energi mäts i joule, ofta även i kWh.'],
      ['Vilken formel gäller för effekt?', 'P = E / t', 'P = E · t', 'P = t / E', 'P = E + t', 'Effekt är hur mycket energi som används per tid. Enheten är watt (W).'],
      ['En lampa på 60 W lyser i 10 timmar. Hur mycket energi används?', '0,6 kWh', '6 kWh', '60 kWh', '0,06 kWh', '60 W = 0,06 kW. 0,06 kW · 10 h = 0,6 kWh.'],
      ['Vad är verkningsgrad?', 'Hur stor del av tillförd energi som blir nyttig energi', 'Hur snabbt energi används', 'Hur stor energin är', 'Hur varm något blir', 'Den uttrycks ofta i procent. Resten blir oftast värme.'],
      ['Hur sprids värme genom en fast metallstång?', 'Ledning', 'Strålning', 'Strömning', 'Reflektion', 'I fasta ämnen sprids värme genom ledning.'],
      ['Hur når solens värme jorden?', 'Genom strålning', 'Genom ledning', 'Genom strömning', 'Genom friktion', 'Strålning kan färdas även genom tomma rymden.'],
      ['Vilken energikälla är förnybar?', 'Vindkraft', 'Kol', 'Olja', 'Naturgas', 'Vind, sol och vatten förnyas ständigt. Fossila bränslen tar slut.']
    ]},
    { namn: 'Elektricitet', beskr: 'Spänning, ström, resistans, Ohms lag, kretsar', f: [
      ['Vilken enhet har elektrisk spänning?', 'Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)', 'Spänning mäts i volt, ström i ampere, resistans i ohm.'],
      ['Vilken enhet har elektrisk ström?', 'Ampere (A)', 'Volt (V)', 'Ohm (Ω)', 'Joule (J)', 'Ström är hur mycket laddning som passerar per tid.'],
      ['Vad säger Ohms lag?', 'U = R · I', 'U = R + I', 'U = I / R', 'U = R / I', 'Spänning är resistans gånger ström.'],
      ['Spänningen är 12 V och resistansen 4 Ω. Hur stor är strömmen?', '3 A', '48 A', '8 A', '0,33 A', 'I = U / R = 12 / 4 = 3 A.'],
      ['Vilken formel gäller för elektrisk effekt?', 'P = U · I', 'P = U / I', 'P = U + I', 'P = I / U', 'Effekt är spänning gånger ström.'],
      ['Vad kännetecknar en seriekoppling?', 'Strömmen har bara en väg genom komponenterna', 'Varje komponent har egen väg', 'Spänningen är noll', 'Alla lampor lyser starkare', 'Går en komponent sönder i en serie bryts hela kretsen.'],
      ['Vad kännetecknar en parallellkoppling?', 'Strömmen kan gå flera vägar', 'Strömmen har bara en väg', 'Det finns ingen spänning', 'Lampor delar på samma ström', 'Går en lampa sönder fortsätter de andra lysa. Därför är hemmets lampor parallella.'],
      ['Vilket material leder elektrisk ström bra?', 'Koppar', 'Plast', 'Gummi', 'Glas', 'Metaller som koppar innehåller fria elektroner.'],
      ['Vad gör en säkring?', 'Bryter strömmen vid för hög belastning', 'Ökar spänningen', 'Lagrar energi', 'Gör lampor starkare', 'Den skyddar mot överhettning och brand.'],
      ['Vilken apparat mäter spänning?', 'Voltmeter', 'Amperemeter', 'Termometer', 'Barometer', 'Voltmetern kopplas parallellt över komponenten.']
    ]},
    { namn: 'Ljus, ljud och universum', beskr: 'Ljus, reflektion, ljud, solsystemet, atomer', f: [
      ['Hur snabbt färdas ljuset i vakuum, ungefär?', '300 000 km/s', '340 m/s', '1 000 km/h', '30 000 km/s', 'Ljusets hastighet är cirka 300 000 kilometer per sekund.'],
      ['Vad händer när ljus träffar en spegel?', 'Det reflekteras med infallsvinkel lika med reflektionsvinkel', 'Det absorberas helt', 'Det blir till ljud', 'Det byter färg', 'Reflektionslagen: infallsvinkeln = reflektionsvinkeln.'],
      ['Vad kallas när ljus ändrar riktning då det går från luft till vatten?', 'Brytning', 'Reflektion', 'Absorption', 'Spridning', 'Hastigheten ändras och därför böjs ljusstrålen.'],
      ['Vilka färger ingår i vitt ljus?', 'Regnbågens alla färger', 'Bara blått och rött', 'Bara grönt', 'Inga färger', 'Ett prisma delar upp vitt ljus i spektrum.'],
      ['Vad behövs för att ljud ska kunna färdas?', 'Ett material, till exempel luft', 'Vakuum', 'Ljus', 'Elektricitet', 'Ljud är svängningar som kräver ett medium. Det finns inget ljud i rymden.'],
      ['Vad avgör hur högt eller lågt ett ljud låter (tonhöjden)?', 'Frekvensen', 'Amplituden', 'Temperaturen', 'Färgen', 'Hög frekvens ger hög ton. Amplituden avgör ljudstyrkan.'],
      ['Vilken enhet har frekvens?', 'Hertz (Hz)', 'Decibel (dB)', 'Watt (W)', 'Meter (m)', 'Hertz är antal svängningar per sekund. Decibel mäter ljudnivå.'],
      ['Vilken stjärna finns i mitten av vårt solsystem?', 'Solen', 'Polstjärnan', 'Jupiter', 'Mars', 'Solen är en stjärna. Planeterna kretsar kring den.'],
      ['Vad består en atom av?', 'Protoner, neutroner och elektroner', 'Bara protoner', 'Molekyler', 'Celler', 'Protoner och neutroner finns i kärnan. Elektronerna rör sig runt den.'],
      ['Vilken partikel i atomen har negativ laddning?', 'Elektron', 'Proton', 'Neutron', 'Kärna', 'Protonen är positiv och neutronen neutral.']
    ]}
  ]
};
