# SostaAlpina

Directory statica italiana in Astro, TypeScript e Tailwind CSS. Usa Node 24 e npm.

- Installa con `npm ci`, avvia con `npm run dev`.
- Verifica con `npm run check` e `npm run build`. Per provare dist usa `npm run preview`.
- Su GitHub pubblica il ramo del progetto. Su Vercel importa il repository con preset Astro, radice del repository, build `npm run build`, output `dist`. Non servono chiavi. Il dominio predefinito è `https://www.sostasicuracamper.it`. Se definita, la variabile `SITE_URL` ha la precedenza in fase di build. Canonical, Open Graph, sitemap e robots.txt usano lo stesso valore.

## Prima della pubblicazione

Le 25 schede sono candidate in attesa di riscontro. In src/data/aree-sosta.json usa null per i dati ignoti. Prima di compilare last_verified controlla nominativo, accesso camper, ordinanze, servizi e coordinate precise presso il gestore o il Comune. Finché la data è assente, le coordinate di zona servono solo a stimare la distanza e Maps effettua una ricerca nominativa. Le immagini generate sono illustrative. Sostituisci foto con il percorso pubblico delle immagini effettive. Il filtro Carico/Scarico include le soste con scarico delle acque grigie o nere. Le distanze sono in linea d’aria. La geolocalizzazione richiede HTTPS o localhost.

Aggiungi guide Markdown in src/content/guide con title e description. Per attivare il box PDF assegna il percorso del file pubblico alla costante pdf in src/Directory.astro. Il box accessori si trova nella pagina dinamica delle aree.

## Checklist via email

Dopo la validazione il box mostra subito PDF e HTML. Senza configurazione l’indirizzo resta nel browser e viene cancellato dal modulo. Per attivare anche l’invio email imposta
`PUBLIC_NEWSLETTER_ENDPOINT` su Vercel e rigenera il sito. Usa un URL HTTPS pubblico
per moduli, mai una chiave API. Il browser invia un POST multipart con il campo
`email` e richiede JSON. Il servizio deve consentire CORS dal dominio del sito e
rispondere con HTTP 2xx solo se accetta la richiesta. Per API private usa un endpoint
server che custodisca le credenziali.

Prima dell’attivazione configura presso il provider la consegna della checklist,
la conferma dell’iscrizione e la disiscrizione in un clic. Completa l’informativa
privacy con i dati del titolare, del servizio e i tempi di conservazione.
