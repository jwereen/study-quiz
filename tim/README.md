# Tims plugg – årskurs 8, vårterminen

Övningsquiz i 13 ämnen. Varje ämne har 4 varianter med 10 flervalsfrågor, samt ett blandat läge med 10 slumpade frågor. Appen visar förklaring efter varje svar och sparar resultatet per ämne och variant.

Ämnen: Biologi, Engelska, Fysik, Geografi, Hem- och konsumentkunskap, Historia, Kemi, Matematik, Tyska, Religionskunskap, Samhällskunskap, Svenska, Teknik.

## Hur resultaten sparas
Resultaten sparas i webbläsarens localStorage på enheten Tim använder (`timquiz.v1`). Översikten visar snitt av de fem senaste försöken per ämne och pekar ut svagaste ämnet. Knappen "Kopiera resultat" ger en textsammanfattning som kan skickas vidare. Rensas webbläsardata försvinner resultaten, och de följer inte med mellan enheter.

## Publicera på GitLab Pages
1. Skapa ett projekt i GitLab och pusha innehållet i den här mappen till `main`.
2. `.gitlab-ci.yml` bygger sajten automatiskt. Adressen visas under Deploy → Pages.
3. Pages är publik som standard. Sätt projektets Pages-åtkomst efter behov under Settings → General → Visibility.

Ingen byggprocess behövs. Sajten är statiska filer och kan också öppnas direkt genom att dubbelklicka på `index.html`.

## Lägga till eller ändra frågor
Frågorna ligger i `data/<ämne>.js`. Varje fråga är en rad:

```js
['Fråga', 'RÄTT svar', 'fel 1', 'fel 2', 'fel 3', 'Förklaring']
```

Det rätta svaret står alltid först. Appen blandar ordningen. Håll antalet frågor per variant till 10 om du vill att varianternas resultat ska vara jämförbara.

## Obs
Innehållet är allmänt och följer kursplanen (Lgr22) för åk 7–9. Det är inte anpassat efter Vesterhavsskolans planering eller Tims prov. Be gärna lärarna titta på ett par frågor i de ämnen som är viktigast.
