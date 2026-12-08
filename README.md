# Nocilla

Sito vetrina per Azienda Agricola Nocilla, da Ribera a Pisa. Realizzato con Vite e JavaScript, pronto per Vercel.

## Sviluppo

```sh
npm install
npm run dev
npm run build
```

Le immagini sono illustrazioni generate con AI, non foto dell'azienda; sostituirle con fotografie e video autentici autorizzati prima della pubblicazione definitiva. Verificare con l'azienda orari, indirizzo, contatti e informazioni commerciali. Le fonti sono raccolte in `RICERCA_NOCILLA.md`.

## Pubblicazione automatica GitHub Pages

Il workflow `.github/workflows/deploy.yml` pubblica la build ad ogni push su `main`. Per attivarlo, nelle impostazioni del repository selezionare **Settings → Pages → Build and deployment → Source: GitHub Actions**. Dopo l'esecuzione riuscita, il sito è raggiungibile all'URL mostrato dal job di deploy (normalmente `https://andreafalasca.github.io/Nocilla/`). Verificare indirizzo, contatti e autorizzazioni delle immagini prima della pubblicazione definitiva.
