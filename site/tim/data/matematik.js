window.QUIZDATA = window.QUIZDATA || {};
window.QUIZDATA.matematik = {
  id: 'matematik', namn: 'Matematik', ikon: '➗',
  varianter: [
    { namn: 'Algebra och ekvationer', beskr: 'Uttryck, ekvationer, negativa tal, potenser', f: [
      ['Lös ekvationen: x + 7 = 15', 'x = 8', 'x = 22', 'x = 7', 'x = 9', 'Subtrahera 7 från båda sidor: 15 − 7 = 8.'],
      ['Lös ekvationen: 3x = 21', 'x = 7', 'x = 18', 'x = 63', 'x = 24', 'Dividera båda sidor med 3.'],
      ['Lös ekvationen: 2x + 5 = 17', 'x = 6', 'x = 11', 'x = 5', 'x = 12', '2x = 12, alltså x = 6.'],
      ['Vad är värdet av 3a + 2b om a = 4 och b = 5?', '22', '14', '29', '17', '3·4 + 2·5 = 12 + 10 = 22.'],
      ['Förenkla: 5x + 3x', '8x', '15x', '8x²', '2x', 'Lika termer adderas: 5x + 3x = 8x.'],
      ['Beräkna: −3 + (−5)', '−8', '−2', '8', '2', 'Två negativa tal adderas till ett mer negativt tal.'],
      ['Beräkna: −4 · (−6)', '24', '−24', '−10', '10', 'Negativt gånger negativt blir positivt.'],
      ['Beräkna: 2³', '8', '6', '9', '23', '2³ = 2·2·2 = 8.'],
      ['Beräkna: 10²', '100', '20', '1 000', '12', '10² = 10·10 = 100.'],
      ['Förenkla: 4(x + 3)', '4x + 12', '4x + 3', 'x + 12', '4x + 7', 'Multiplicera 4 med både x och 3.']
    ]},
    { namn: 'Procent och proportionalitet', beskr: 'Procent, förändringsfaktor, bråk, andel', f: [
      ['Hur mycket är 25 % av 80?', '20', '25', '40', '2', '25 % = ¼ och ¼ av 80 = 20.'],
      ['Hur mycket är 10 % av 350?', '35', '3,5', '350', '70', 'Dela med 10: 350/10 = 35.'],
      ['En tröja kostar 400 kr och sänks med 20 %. Vad kostar den nu?', '320 kr', '380 kr', '420 kr', '200 kr', '20 % av 400 = 80. 400 − 80 = 320. Eller 400 · 0,8.'],
      ['Vilken förändringsfaktor motsvarar en höjning med 15 %?', '1,15', '0,15', '1,5', '0,85', 'Höjning med p % → 1 + p/100.'],
      ['Vilken förändringsfaktor motsvarar en sänkning med 30 %?', '0,70', '1,30', '0,30', '0,03', '1 − 0,30 = 0,70.'],
      ['Skriv 3/4 som procent.', '75 %', '34 %', '43 %', '7,5 %', '3 ÷ 4 = 0,75 = 75 %.'],
      ['Skriv 0,2 som procent.', '20 %', '2 %', '0,2 %', '200 %', 'Multiplicera med 100.'],
      ['En klass har 30 elever, varav 12 är pojkar. Hur många procent är pojkar?', '40 %', '12 %', '30 %', '60 %', '12/30 = 0,4 = 40 %.'],
      ['Om 3 pennor kostar 18 kr, vad kostar 5 pennor?', '30 kr', '24 kr', '36 kr', '15 kr', 'En penna kostar 6 kr. 5 · 6 = 30.'],
      ['Priset höjs från 200 kr till 250 kr. Hur många procent är höjningen?', '25 %', '20 %', '50 %', '5 %', 'Ökningen är 50 kr. 50/200 = 0,25 = 25 %.']
    ]},
    { namn: 'Geometri', beskr: 'Area, omkrets, volym, vinklar, Pythagoras', f: [
      ['Hur stor är arean av en rektangel med sidorna 6 cm och 4 cm?', '24 cm²', '10 cm²', '20 cm²', '48 cm²', 'Area = bas · höjd = 6 · 4 = 24.'],
      ['Hur stor är omkretsen av samma rektangel (6 cm och 4 cm)?', '20 cm', '24 cm', '10 cm', '14 cm', 'Omkrets = 2 · (6 + 4) = 20.'],
      ['Hur stor är arean av en triangel med basen 10 cm och höjden 6 cm?', '30 cm²', '60 cm²', '16 cm²', '36 cm²', 'Area = bas · höjd / 2 = 60/2 = 30.'],
      ['Hur stor är summan av vinklarna i en triangel?', '180°', '90°', '360°', '270°', 'Alla trianglar har vinkelsumma 180°.'],
      ['Hur stor är summan av vinklarna i en fyrhörning?', '360°', '180°', '270°', '540°', 'En fyrhörning kan delas upp i två trianglar.'],
      ['En rätvinklig triangel har kateterna 3 cm och 4 cm. Hur lång är hypotenusan?', '5 cm', '7 cm', '6 cm', '12 cm', 'Pythagoras sats: 3² + 4² = 9 + 16 = 25, och √25 = 5.'],
      ['Vad är volymen av en kub med sidan 3 cm?', '27 cm³', '9 cm³', '18 cm³', '6 cm³', 'Volym = sida · sida · sida = 27.'],
      ['Vad är volymen av ett rätblock med längd 5, bredd 4 och höjd 2 (cm)?', '40 cm³', '20 cm³', '11 cm³', '80 cm³', '5 · 4 · 2 = 40.'],
      ['Hur lång är omkretsen av en cirkel med radien 5 cm? (π ≈ 3,14)', 'Cirka 31,4 cm', 'Cirka 78,5 cm', 'Cirka 15,7 cm', 'Cirka 10 cm', 'Omkrets = 2πr = 2 · 3,14 · 5 = 31,4.'],
      ['Vad är arean av en cirkel med radien 3 cm? (π ≈ 3,14)', 'Cirka 28,3 cm²', 'Cirka 18,8 cm²', 'Cirka 9,4 cm²', 'Cirka 56,5 cm²', 'Area = πr² = 3,14 · 9 = 28,26.']
    ]},
    { namn: 'Statistik, sannolikhet och funktioner', beskr: 'Medelvärde, median, sannolikhet, linjära funktioner', f: [
      ['Vad är medelvärdet av 4, 6, 8, 10 och 12?', '8', '10', '6', '40', 'Summan 40 delat på 5 värden = 8.'],
      ['Vad är medianen av 3, 9, 4, 7, 5?', '5', '9', '4', '6', 'Sortera: 3, 4, 5, 7, 9. Mittersta värdet är 5.'],
      ['Vad är typvärdet av 2, 3, 3, 5, 3, 7?', '3', '2', '5', '7', 'Typvärdet är det värde som förekommer flest gånger.'],
      ['Vad är variationsbredden i 12, 5, 9, 20, 7?', '15', '20', '5', '12', 'Största minus minsta: 20 − 5 = 15.'],
      ['Du kastar en vanlig tärning. Vad är sannolikheten att få en sexa?', '1/6', '1/2', '1/3', '6/1', 'Sex lika troliga utfall, ett är gynnsamt.'],
      ['Vad är sannolikheten att få ett jämnt tal på en tärning?', '1/2', '1/6', '1/3', '2/3', 'Tre av sex utfall (2, 4, 6).'],
      ['En påse har 3 röda och 7 blå kulor. Hur stor är sannolikheten att dra en röd?', '3/10', '7/10', '3/7', '1/3', 'Gynnsamma 3 av totalt 10.'],
      ['Vilken funktion beskriver en linje med lutningen 2 som skär y-axeln i 3?', 'y = 2x + 3', 'y = 3x + 2', 'y = 2x − 3', 'y = x + 5', 'y = kx + m där k är lutningen och m är y-axelns skärning.'],
      ['Vad är y för funktionen y = 3x − 2 då x = 4?', '10', '14', '12', '6', '3 · 4 − 2 = 10.'],
      ['I ett koordinatsystem, vad kallas den vågräta axeln?', 'x-axeln', 'y-axeln', 'z-axeln', 'm-axeln', 'x-axeln är horisontell, y-axeln är vertikal.']
    ]}
  ]
};
