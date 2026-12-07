# Quiz-API – gemensam historik

Litet API (Node, inga beroenden) som sparar quizförsök så att historiken syns på alla enheter. Körs på en egen VPS och deployas av GitHub Actions över SSH.

## Engångsinställning

1. **Skapa en VPS** (minsta storleken räcker) med Ubuntu 22.04/24.04 eller Debian 12 och en SSH-nyckel för inloggning. Portarna 80 och 443 måste vara öppna utifrån (för HTTPS).
2. **Skapa ett nytt SSH-nyckelpar** som bara används för den här servern, till exempel `ssh-keygen -t ed25519 -f quiz_deploy -C quiz-deploy`. Lägg den publika nyckeln (`quiz_deploy.pub`) på servern.
3. **Lägg in secrets** i GitHub: repot → Settings → Secrets and variables → Actions → New repository secret.
   - `DEPLOY_HOST`: serverns IP-adress, till exempel `203.0.113.5`
   - `DEPLOY_SSH_KEY`: hela den *privata* nyckeln (`quiz_deploy`), inklusive raderna BEGIN/END
   - `DEPLOY_USER`: valfri, standard är `root`. Om du använder en annan användare måste den ha sudo utan lösenord.
   Den privata nyckeln ska aldrig ligga i själva repot.
4. **Kör flödet:** Actions → "Deploy quiz-API" → Run workflow (det körs också automatiskt när något under `server/` ändras på `main`). Flödet kopierar koden, installerar Node och Caddy, startar tjänsten och provar den utifrån.
5. **Slå på i sajten:** sätt `api` i `tim/config.js` till adressen som flödet skriver ut, till exempel `https://203-0-113-5.sslip.io`.

Adressen `<ip med bindestreck>.sslip.io` pekar på servern och får ett riktigt certifikat utan egen domän. Vill du använda en egen domän: peka en A-post mot servern och sätt miljövariabeln `DOMAIN` i bootstrap-steget.

## Så fungerar det

- `GET /api/attempts?person=tim` returnerar alla försök för personen.
- `POST /api/attempts` tar emot ett försök eller en lista (max 200). Varje försök har ett id, så samma försök sparas aldrig två gånger.
- Data ligger i `/var/lib/quiz-api/attempts.jsonl` (en rad per försök). Säkerhetskopiera filen vid behov.
- Servern släpper bara in webbläsare från `https://jwereen.github.io` (CORS) och begränsar antalet anrop per IP.

## Säkerhet i korthet

Det finns ingen inloggning. Den som känner till adressen kan läsa och lägga till resultat. Det är bara poäng, ämne och tid som sparas. Vill man ha skydd kan en enkel PIN-kod per person läggas till.

## Köra lokalt

```bash
DATA_FILE=/tmp/a.jsonl PORT=3000 ALLOWED_ORIGINS=http://localhost:8765 node server.js
```
