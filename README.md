# Regalo digitale di compleanno

Progetto statico pronto per GitHub Pages.

## File principali

- `index.html`
- `style.css`
- `script.js`
- `robots.txt` per scoraggiare l'indicizzazione
- cartella `assets/` per foto e musica

## Personalizzazione rapida

Apri `script.js` e modifica l'oggetto `CONFIG`:

- `pin`: PIN di accesso semplice
- `girlName`: nome della ragazza
- `signature`: firma finale
- `mainMessage`: messaggio principale
- `photos`: percorsi foto e dediche
- `things`: card cliccabili
- `finalLetter`: lettera finale

## Foto

Inserisci le foto nella cartella `assets/` e chiamale, per esempio:

- `foto-1.jpg`
- `foto-2.jpg`
- `foto-3.jpg`

Oppure cambia i percorsi dentro `CONFIG.photos`.

## Musica

La musica non parte automaticamente. Per usarla, aggiungi un file:

`assets/musica.mp3`

Il pulsante proverà ad avviarla solo dopo il click.

## GitHub Pages

1. Crea un repository GitHub.
2. Carica questi file nella root del repository.
3. Vai in `Settings` → `Pages`.
4. Scegli branch `main` e folder `/root`.
5. Salva e apri il link pubblicato.

## Nota privacy importante

Il PIN è solo un filtro front-end molto semplice: su GitHub Pages il codice sorgente resta pubblico e una persona tecnica può leggerlo. Anche `noindex` e `robots.txt` scoraggiano i motori di ricerca, ma non rendono il sito privato al 100%.

Per una vera protezione servirebbe hosting con autenticazione o accesso privato.
