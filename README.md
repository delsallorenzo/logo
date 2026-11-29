# HOOKE: logo reattivo

Il logo HOOKE con cinque cerchi che si allargano quando si parla al microfono.
Realizzato con [p5.js](https://p5js.org/) 1.1.9 e p5.sound 1.0.1.

## Come aprirlo

Il microfono funziona solo su pagine servite da `https://` o da `localhost`,
quindi aprire `index.html` con un doppio clic non basta.

- **Online:** attiva GitHub Pages (Settings → Pages, branch `main`) e apri
  `https://delsallorenzo.github.io/logo/`.
- **In locale:** dalla cartella del progetto avvia un piccolo server, per esempio
  `python3 -m http.server 8000`, poi apri `http://localhost:8000`.

Al primo avvio il browser chiede il permesso per il microfono. Poi clicca o tocca
la pagina per attivare l'audio.

## Personalizzare

Le impostazioni sono in cima a `sketch.js`:

- `FASCE`: le frequenze (in Hz) a cui risponde ogni cerchio;
- `SOGLIA_RUMORE`: alzala se i cerchi si vedono anche in silenzio;
- `RAGGIO_MINIMO`, `RAGGIO_MASSIMO`: quando i cerchi spariscono e quanto crescono;
- `EASING`: quanto è fluido il movimento;
- `COLORE_CERCHI`: colore e trasparenza del bordo.
