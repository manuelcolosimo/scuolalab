# Scuola Lab: come funziona il sito

La vetrina (`index.html`) legge l'elenco delle app da `app.json` e crea da sola le schede.
Per pubblicare una nuova app non si tocca mai la vetrina.

## Struttura

```
index.html          la vetrina: non va modificata
app.json            l'elenco delle app e i dati del sito (nome, payoff, link social)
comune/stile.css    la barra in alto comune a tutte le app
comune/comune.js    aggiunge la barra «← tutte le app» e il nome del sito in ogni app
semaforo/           App 1: index.html + icona.svg
interrogazioni/     App 2: index.html + icona.svg
.nojekyll           file vuoto che serve a GitHub Pages: lascialo
```

## Pubblicare il sito la prima volta (GitHub Pages)

1. Crea un account su github.com.
2. Crea un nuovo repository pubblico, per esempio `scuolalab`.
3. Nel repository: **Add file → Upload files**, trascina tutto il contenuto della cartella (non la cartella stessa) e premi **Commit changes**.
4. Vai in **Settings → Pages**. In «Build and deployment» scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, e salva.
5. Dopo uno o due minuti il sito è online su `https://TUONOME.github.io/scuolalab/`.

Da qui in poi ogni file che carichi o modifichi va online da solo in circa un minuto.

## Aggiungere una nuova app (3 passaggi)

1. Crea una cartella con un nome breve, senza spazi né accenti (es. `verifiche`), con dentro `index.html` e, se vuoi, `icona.svg` (quadrata).
2. Nell'`index.html` dell'app, prima di `</head>`, aggiungi:
   `<link rel="stylesheet" href="../comune/stile.css">`
   e prima di `</body>`:
   `<script src="../comune/comune.js"></script>`
3. In `app.json`, nella lista `"app"`, aggiungi una scheda come questa (attenzione alla virgola tra una scheda e l'altra):

```json
{
  "numero": 3,
  "cartella": "verifiche",
  "nome": "Verifica A/B/C",
  "problema": "In verifica si copia dal compagno di banco",
  "descrizione": "Incolli le domande e ottieni tre versioni mescolate con i correttori.",
  "per": ["docenti"],
  "categoria": "Valutazione",
  "data": "2026-12-10"
}
```

- `per` può contenere `"docenti"`, `"studenti"` o entrambi.
- Le categorie nel filtro si creano da sole a partire da quello che scrivi.
- Per preparare un'app senza mostrarla ancora, aggiungi `"nascosta": true`.
- La più recente (numero più alto) compare in alto come «Ultima uscita».

## Collegare la newsletter (La Campanella)

1. Crea su Kit (kit.com) una landing page di iscrizione e copia il suo indirizzo (inizia con https://).
2. In `app.json`, nella parte `"sito"`, incollalo in `"newsletter"`: `"newsletter": "https://...",`
3. Carica `app.json` su GitHub. In un minuto il pulsante «Iscriviti gratis» si attiva nella vetrina, nel piè di pagina e nella barra in alto di ogni app.

Il nome della newsletter si cambia in `"newsletter_nome"`.

## Modulo di contatto (scuole e docenti)

1. Crea il modulo Google con lo script `strumenti/crea_modulo_contatti.gs` (istruzioni dentro il file), oppure a mano.
2. Copia il link del modulo (quello che inizia con https://docs.google.com/forms/...).
3. Incollalo in `app.json`, nella parte `"sito"`, alla voce `"modulo_contatto"`.

Si attivano insieme il pulsante della sezione «Per le scuole» e quello del finale «Hai un problema da risolvere a scuola?». Finché il campo è vuoto mostrano «Modulo in arrivo».

## Cambiare nome, payoff o link

Tutto è in `app.json`, nella parte `"sito"`. I link (newsletter, Instagram, TikTok, YouTube) compaiono solo quando inizi con `https://`.

## Se la vetrina non mostra le app

Quasi sempre è un errore in `app.json` (una virgola mancante o in più). Puoi controllarlo incollandolo su jsonlint.com.
Aprendo `index.html` direttamente dal computer la vetrina non legge `app.json`: provala dal sito pubblicato.

## Dominio

Quando compri il dominio (es. scuolalab.it), si collega da **Settings → Pages → Custom domain**. Gli indirizzi delle app restano uguali, cambia solo la parte iniziale.
