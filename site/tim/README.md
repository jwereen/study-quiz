# Tims plugg – årskurs 8, vårterminen

Övningsquiz i 13 ämnen. Varje ämne har 4 varianter med 10 flervalsfrågor, samt ett blandat läge med 10 slumpade frågor. Appen visar förklaring efter varje svar och sparar resultatet per ämne och variant.

Ämnen: Biologi, Engelska, Fysik, Geografi, Hem- och konsumentkunskap, Historia, Kemi, Matematik, Tyska, Religionskunskap, Samhällskunskap, Svenska, Teknik.

## Hur resultaten sparas
Varje försök sparas på servern (API:et under `/api`) och som en kopia i webbläsarens localStorage (`timquiz.v1`). Historiken är därför densamma på alla enheter. Om servern inte svarar sparas resultatet lokalt och skickas senare. Översikten visar snitt av de fem senaste försöken per ämne och pekar ut svagaste ämnet. Knappen "Historik" visar alla försök med dag och tid, och "Kopiera resultat" ger en textsammanfattning.

## Publicering
Sidorna ligger i `site/` och deployas till servern av GitHub Actions (`.github/workflows/deploy-api.yml`). Se `server/README.md`.

Sajten är statiska filer. Öppnas den direkt som en lokal fil (dubbelklick på `index.html`) fungerar den, men då sparas resultaten bara i webbläsaren.

## Lägga till eller ändra frågor
Frågorna ligger i `data/<ämne>.js`. Varje fråga är en rad:

```js
['Fråga', 'RÄTT svar', 'fel 1', 'fel 2', 'fel 3', 'Förklaring']
```

Det rätta svaret står alltid först. Appen blandar ordningen. Håll antalet frågor per variant till 10 om du vill att varianternas resultat ska vara jämförbara.

## Obs
Innehållet är allmänt och följer kursplanen (Lgr22) för åk 7–9. Det är inte anpassat efter Vesterhavsskolans planering eller Tims prov. Be gärna lärarna titta på ett par frågor i de ämnen som är viktigast.

## Delar, delmål och nivåer

Varje ämne består av Delar (`varianter` i `data/<ämne>.js`, med tillägg i `-b.js`/`-c.js`).
Biologi, fysik, kemi och samhällskunskap har 17 Delar vardera, indelade i E, C och A.
En Del är klar vid minst 80 % rätt. Stjärnor: 60 / 80 / 90 %. Veckomål: 4 övningsdagar.
Frågetyper: `mc` (flerval), `QM` (flera rätt), `QP` (matchning). Kör `node tools/validate.js` efter ändringar i frågorna.
