# SostaAlpina

Directory statica italiana in Astro, TypeScript e Tailwind CSS. Usa Node 24 e npm.

- Installa con `npm ci`, avvia con `npm run dev`.
- Verifica con `npm run check` e `npm run build`. Per provare dist usa `npm run preview`.
- Su GitHub pubblica il ramo del progetto. Su Vercel importa il repository con preset Astro, radice del repository, build `npm run build`, output `dist`. Non servono chiavi. Allinea il dominio in astro.config.mjs e public/robots.txt prima di cambiare URL.

## Prima della pubblicazione

I sei record sono esempi, incluse coordinate, date, sicurezza e tariffe. Sostituiscili in src/data/aree-sosta.json con informazioni controllate, aggiorna last_verified e rimuovi demo solo dopo la verifica. Le immagini generate sono illustrative. Sostituisci foto con il percorso pubblico delle immagini effettive. Il filtro Carico/Scarico richiede acqua e i due scarichi. Le distanze sono in linea d’aria. La geolocalizzazione richiede HTTPS o localhost.

Aggiungi guide Markdown in src/content/guide con title e description. Per attivare il box PDF assegna il percorso del file pubblico alla costante pdf in src/Directory.astro. Il box accessori si trova nella pagina dinamica delle aree.
