// HOOKE: logo reattivo alla voce.
// Cinque cerchi dietro la prima "O" del logo si allargano in base al volume
// di cinque fasce di frequenza captate dal microfono.

// ---------------------------------------------------------------------------
// Impostazioni (puoi cambiarle liberamente)
// ---------------------------------------------------------------------------

// Fasce di frequenza in Hz, una per cerchio: [da, a].
// Sono scelte per la voce parlata (circa 200 Hz - 5 kHz).
// Per tornare al comportamento originale (bande 100-300 dell'FFT a 44,1 kHz)
// usa: [[2150, 2150], [3015, 3015], [3875, 3875], [5600, 5600], [6460, 6460]]
const FASCE = [
  [200, 400],
  [400, 800],
  [800, 1500],
  [1500, 3000],
  [3000, 5000],
];

// Energia sotto la quale il suono è considerato rumore di fondo (0-255).
// Alzala se i cerchi restano visibili anche quando nessuno parla.
const SOGLIA_RUMORE = 40;

// Raggio sotto il quale ogni cerchio sparisce (nello spazio del logo 500x500).
const RAGGIO_MINIMO = [8, 5, 5, 5, 5];

// Raggio massimo dei cerchi.
const RAGGIO_MASSIMO = 250;

// Morbidezza del movimento: minore è il valore, più lento e fluido.
const EASING = 0.1;

// Colore del bordo dei cerchi: r, g, b, alpha.
const COLORE_CERCHI = [90, 165, 255, 127.5];

// Geometria del logo, misurata su logotipo.png disegnato a 500x500:
// centro della prima "O" e distanza orizzontale tra un cerchio e il successivo.
const LOGO_LATO = 500;
const CENTRO_O_X = 203.4723;
const CENTRO_O_Y = 250;
const PASSO_CERCHI = 12.8522;

// ---------------------------------------------------------------------------

let mic, fft, img;
let raggi = FASCE.map(() => 1);
let erroreMicrofono = false;

function preload() {
  img = loadImage('logotipo.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  mic = new p5.AudioIn();
  mic.start(
    () => { erroreMicrofono = false; },
    () => { erroreMicrofono = true; }
  );
  fft = new p5.FFT(0.9, 1024);
  fft.setInput(mic);

  textFont('sans-serif');
  textAlign(CENTER, CENTER);
}

function draw() {
  background(255);
  fft.analyze();

  // Il logo occupa al massimo 500 px e si rimpicciolisce sugli schermi piccoli.
  const scala = min(1, (min(width, height) - 32) / LOGO_LATO);

  push();
  translate(width / 2, height / 2);
  scale(scala);
  translate(-LOGO_LATO / 2, -LOGO_LATO / 2);

  noFill();
  strokeWeight(2);
  for (let i = 0; i < FASCE.length; i++) {
    const [da, a] = FASCE[i];
    const energia = fft.getEnergy(da, a);
    const obiettivo = map(energia, SOGLIA_RUMORE, 255, 0, RAGGIO_MASSIMO, true);
    raggi[i] += (obiettivo - raggi[i]) * EASING;

    // Il cerchio sparisce quando nessuno parla.
    if (raggi[i] <= RAGGIO_MINIMO[i]) {
      noStroke();
    } else {
      stroke(...COLORE_CERCHI);
    }
    ellipse(CENTRO_O_X + PASSO_CERCHI * i, CENTRO_O_Y, raggi[i], raggi[i]);
  }

  imageMode(CENTER);
  image(img, LOGO_LATO / 2, LOGO_LATO / 2, LOGO_LATO, LOGO_LATO);
  pop();

  disegnaAvviso(scala);
}

// Messaggio sotto il logo finché l'audio non è attivo o se il microfono manca.
function disegnaAvviso(scala) {
  let messaggio = '';
  if (erroreMicrofono) {
    messaggio = 'Microfono non disponibile: consenti l\'accesso e ricarica la pagina';
  } else if (getAudioContext().state !== 'running') {
    messaggio = 'Clicca o tocca per attivare il microfono';
  }
  if (!messaggio) return;

  noStroke();
  fill(90);
  textSize(14);
  text(messaggio, width / 2, height / 2 + (LOGO_LATO / 2) * scala * 0.45);
}

// I browser tengono l'audio in pausa finché l'utente non interagisce.
// mousePressed copre il clic (anche su Firefox), touchStarted il tocco.
function mousePressed() {
  userStartAudio();
}

function touchStarted() {
  userStartAudio();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
