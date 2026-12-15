/* ==========================================================
   PERSONALIZACIÓN RÁPIDA
   Cambia aquí los textos, fotos, enlaces y música.
   Las imágenes pueden ser JPG, PNG, WebP o GIF.
   Para archivos locales usa rutas como "assets/recuerdo-1.jpg".
   ========================================================== */
const LETTER_CONFIG = {
  recipient: "mi reina linda",
  greeting: "Para mi reina linda, mi más bonita casualidad...",
  pageOne: [
    "Tengo que dirigirme a ti porque se que he cometido un error, hice algo que tanto para ti como para mi fue terrible y no quiero que eso marque el final de esta linda historia.",
    "Quiero ser directo y me disculpo por haber arruinado ese lindo momento que habías preparado para mi, créeme que estoy arrepentido y no hay nada que quisiera mas aparte de volver en el tiempo y evitar que todo esto pasara, y solo vivir una linda noche con la mujer mas hermosa que he visto. Se que fui un grosero al quitarte el celular en un intento desesperado de que te pusieras bien y esto no es para ver quien tiene la culpa solo es para disculparme porque enserio lo siento mucho.",
    "Ademas de todo eso pues esto es una carta de amor para la mujer mas enojona y mal geniada que existe, la mujer que no se porque aun no ha recibido un premio por ser la que mas se puso brava en una semana o la que mas tiene marchando al marido, creo que nos van a salir canas porque yo tambien estoy esperando el premio al domador de fieras del año… nadie se imagina yo como soy de feliz con mi niña jeticas."
  ],
  pageTwo: [
    "Por encima de cualquier cosa, soy consciente de la persona que tengo a mi lado. Como te he dicho tantas veces, eres la persona más especial de mi vida, cuya compañía disfruto como la de nadie más y con quien me encanta compartir hasta la última de mis energías.",
    "Eres la mujer que me inspira a ser mejor, que me impulsa a crecer a su manera y que, incluso entre regaños, siempre encuentra la forma de demostrarme su amor. Me niego a imaginar una vida en la que no pueda compartir mi felicidad contigo, porque eres tú con quien me veo en mi pasado, mi presente y todo lo que todavía nos espera.",
    "No te imaginas cuántas veces he escuchado decir que hacemos una gran pareja o que es increíble que hayamos durado tanto. Y la verdad es que entiendo por qué: porque, a pesar de nuestras diferencias, encuentro en ti razones para seguir avanzando, para construir y para elegirnos una vez más."
  ],
  secret: "Quiero pedirte que guardemos lo que pasó en un lugar donde nadie más pueda alcanzarlo, nisiquiera nosotros mismos, hemos podido olvidar problemas que hemos tenido con este método y creo que hoy más que nunca lo necesitamos poner en práctica.",
  finalMessage: "Sé que fui un grosero y créeme que soy plenamente consciente de ello. Más que tu yo mismo lo note porque solo yo se el proceso que me ha costado dejar atrás esa actitud de muchas veces terminar dejándome llevar por el orgullo y respondiendo con la misma rabia con la que tú reaccionas, en lugar de tener la paciencia y el amor que nuestra relación merece. Sé que no es fácil olvidar lo que pasó, pero quizás pueda ser un poquito más sencillo si me permites proponerte algo. Sabes que siempre busco la manera de arreglar las cosas cuando algo no sale como esperábamos. Quiero devolverte lo que gastaste ese día y que volvamos a vivir ese momento, que lo repitamos desde cero. Créeme cuando te digo que se nos metió el demonio de la Navidad y terminó arruinándonos algo que debía ser bonito. Pero no quiero que ese recuerdo sea el que nos quede. Quiero que tengamos la oportunidad de crear uno mucho más lindo.",
  backMessage: "Tambien quisiera aprovechar esto para saber si me quisieras dar el placer de ir a comer un helado conmigo. La cita seria cuando salgas del trabajo y la hora la pones tu yo estare atento.",
  signature: "Con amor, Dieguito",
  movieUrl: "https://drive.google.com/file/d/1vCeJJP77K2pIMOTtNBQvPHU63m2eCfUE/view?usp=sharing", // Reemplaza por el enlace real.
  musicUrl: "assets/cancionamor.mp3", // Añade tu MP3 a la carpeta assets.
  musicVolume: 0.32,
  photosPageOne: [
    { src: "assets/imagen1.jpg", caption: "Uy yios mio yo no puedo\ncon esas jetas", date: "" },
    { src: "assets/imagen2.jpg", caption: "Y sabes que me enamore\nhasta de tus enojos.", date: "" }
  ],
  photosPageTwo: [
  {
    src: "assets/imagen6.gif",
    caption: "Hasta el final desde el dia 1",
    date: ""
  },
  {
    src: "assets/imagen4.jpg",
    caption: "Nuestra conexion es unica entre miles.",
    date: ""
  },
  {
    src: "assets/imagen3.jpg",
    caption: "Somos felices como loquitos y raritos",
    date: ""
  }
]
};

/* ==========================================================
   MOTOR DE LA EXPERIENCIA
   ========================================================== */
const $ = (selector) => document.querySelector(selector);
const universe = $("#universe");
const audio = $("#backgroundMusic");
const musicControl = $("#musicControl");
let musicStarted = false;
let activeTyping = null;
let hasOpened = false;

function createAtmosphere() {
  const stars = $("#starField");
  const dust = $("#dust");
  for (let i = 0; i < 115; i++) {
    const star = document.createElement("i");
    star.className = "star" + (Math.random() > .88 ? " large" : "");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--duration", `${2.5 + Math.random() * 5}s`);
    star.style.setProperty("--delay", `${Math.random() * 5}s`);
    stars.appendChild(star);
  }
  for (let i = 0; i < 18; i++) {
    const particle = document.createElement("i");
    particle.className = "dust-particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${60 + Math.random() * 45}%`;
    particle.style.animationDelay = `${Math.random() * 12}s`;
    particle.style.animationDuration = `${9 + Math.random() * 10}s`;
    dust.appendChild(particle);
  }
}

function setText(selector, value) { $(selector).textContent = value; }
function renderParagraphs(selector, paragraphs) {
  const container = $(selector);
  container.replaceChildren();
  paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    container.appendChild(p);
  });
}

function renderPhotos(selector, photos) {
  const container = $(selector);
  container.replaceChildren();

  photos.forEach((photo, index) => {
    const frame = document.createElement("figure");
    frame.className = "memory";

    // Botón que permite girar cada fotografía.
    const flipper = document.createElement("button");
    flipper.className = "memory-flipper";
    flipper.type = "button";
    flipper.setAttribute("aria-pressed", "false");

    // ------------------------------
    // FRENTE: FOTOGRAFÍA
    // ------------------------------

    const front = document.createElement("span");
    front.className = "memory-face memory-front";

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt || photo.caption || "Recuerdo";
    image.loading = "lazy";
    image.decoding = "async";

    front.appendChild(image);

    // ------------------------------
    // REVERSO: MENSAJE
    // ------------------------------

    const back = document.createElement("span");
    back.className = "memory-face memory-back";

    const ornament = document.createElement("span");
    ornament.className = "memory-back-ornament";
    ornament.textContent = "❧";

    const caption = document.createElement("span");
    caption.className = "memory-caption";
    caption.textContent = photo.caption || "";

    back.append(ornament, caption);

    if (photo.date) {
      const date = document.createElement("span");
      date.className = "memory-date";
      date.textContent = photo.date;
      back.appendChild(date);
    }

    const hint = document.createElement("span");
    hint.className = "memory-back-hint";
    hint.textContent = "Toca para volver a la foto";

    back.appendChild(hint);

    // ------------------------------
    // INTERACCIÓN
    // ------------------------------

    const photoName = photo.alt || photo.caption || `recuerdo ${index + 1}`;

    flipper.setAttribute(
      "aria-label",
      `Voltear ${photoName}`
    );

    flipper.append(front, back);
    frame.appendChild(flipper);

    flipper.addEventListener("click", () => {
      const flipped = frame.classList.toggle("is-flipped");

      flipper.setAttribute("aria-pressed", String(flipped));

      flipper.setAttribute(
        "aria-label",
        flipped
          ? `Mostrar fotografía de ${photoName}`
          : `Voltear ${photoName}`
      );
    });

    container.appendChild(frame);
  });
}

function typePage(containerSelector, paragraphs, speed = 23) {
  if (activeTyping) activeTyping.cancelled = true;
  const container = $(containerSelector);
  container.replaceChildren();
  const state = { cancelled: false };
  activeTyping = state;
  const page = $("#letterWrap");
  page.dataset.typing = "true";
  let paragraphIndex = 0;
  let charIndex = 0;
  let currentParagraph = null;

  function tick() {
    if (state.cancelled) return;
    if (paragraphIndex >= paragraphs.length) {
      page.dataset.typing = "false";
      activeTyping = null;
      return;
    }
    if (!currentParagraph) {
      currentParagraph = document.createElement("p");
      container.appendChild(currentParagraph);
    }
    const fullText = paragraphs[paragraphIndex];
    currentParagraph.textContent = fullText.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex >= fullText.length) {
      paragraphIndex++;
      charIndex = 0;
      currentParagraph = null;
      window.setTimeout(tick, 310);
    } else {
      window.setTimeout(tick, speed + (Math.random() * 11));
    }
  }
  tick();
}

function showFullText(containerSelector, paragraphs) {
  if (activeTyping) activeTyping.cancelled = true;
  activeTyping = null;
  const container = $(containerSelector);
  container.replaceChildren();
  paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    container.appendChild(p);
  });
  $("#letterWrap").dataset.typing = "false";
}

function startMusic() {
  if (!LETTER_CONFIG.musicUrl || musicStarted) return;
  audio.src = LETTER_CONFIG.musicUrl;
  audio.volume = Math.max(0, Math.min(1, LETTER_CONFIG.musicVolume));
  audio.play().then(() => {
    musicStarted = true;
    musicControl.classList.add("is-playing");
    musicControl.setAttribute("aria-label", "Pausar música");
    musicControl.title = "Pausar música";
  }).catch(() => {
    musicControl.classList.remove("is-playing");
    musicControl.setAttribute("aria-label", "Reproducir música");
    musicControl.title = "Reproducir música";
  });
}

function toggleMusic() {
  if (!audio.src) audio.src = LETTER_CONFIG.musicUrl;
  if (audio.paused) {
    audio.play().then(() => {
      musicStarted = true;
      musicControl.classList.add("is-playing");
      musicControl.setAttribute("aria-label", "Pausar música");
      musicControl.title = "Pausar música";
    }).catch(() => {
      musicControl.setAttribute("aria-label", "No se pudo reproducir la música");
    });
  } else {
    audio.pause();
    musicControl.classList.remove("is-playing");
    musicControl.setAttribute("aria-label", "Reproducir música");
    musicControl.title = "Reproducir música";
  }
}

function openLetter() {
  if (hasOpened) return;
  hasOpened = true;
  startMusic();
  universe.classList.add("is-opening");
  $("#smallHint").textContent = "";
  window.setTimeout(() => {
    universe.classList.add("is-open");
    typePage("#pageOneText", LETTER_CONFIG.pageOne);
  }, 950);
}

function activateSeal() {
  if (hasOpened) return;
  const seal = $("#waxSeal");
  if (seal.classList.contains("is-activating")) return;
  seal.classList.add("is-activating");
  seal.setAttribute("aria-label", "La huella se está iluminando");
  window.setTimeout(() => {
    openLetter();
    seal.classList.remove("is-activating");
    seal.setAttribute("aria-label", "Abrir la carta");
  }, 850);
}

function toggleNote(button, note) {
  const open = !note.classList.contains("open");
  note.classList.toggle("open", open);
  note.setAttribute("aria-hidden", String(!open));
  button.setAttribute("aria-expanded", String(open));
}

function nextPage() {
  showFullText("#pageOneText", LETTER_CONFIG.pageOne);
  $("#secretNote").classList.remove("open");
  $("#secretNote").setAttribute("aria-hidden", "true");
  $("#secretToggle").setAttribute("aria-expanded", "false");
  universe.classList.add("show-page-two");
  $("#pageOne").setAttribute("aria-hidden", "true");
  $("#pageTwo").setAttribute("aria-hidden", "false");
  const pageTwo = $("#pageTwo");
  pageTwo.scrollTop = 0;
  window.setTimeout(() => typePage("#pageTwoText", LETTER_CONFIG.pageTwo, 24), 620);
}

function closeExperience() {
  $("#finalNote").classList.remove("open");
  $("#finalNote").setAttribute("aria-hidden", "true");
  universe.classList.add("is-closing");
  window.setTimeout(() => {
    universe.classList.remove("is-open", "show-page-two", "is-opening");
    universe.classList.add("is-closed");
    $("#backMessage").setAttribute("aria-hidden", "false");
  }, 850);
}

function returnToStart() {
  // Reinicio completo: cancela escritura y limpia cualquier estado visual
  // que pueda dejar la animación de cierre o el cambio de página.
  if (activeTyping) activeTyping.cancelled = true;
  activeTyping = null;
  const letterWrap = $("#letterWrap");
  letterWrap.dataset.typing = "false";

  ["#pageOne", "#pageTwo"].forEach((selector) => {
    const page = $(selector);
    page.scrollTop = 0;
    page.scrollLeft = 0;
  });
  ["#secretNote", "#finalNote"].forEach((selector) => {
    $(selector).classList.remove("open");
    $(selector).setAttribute("aria-hidden", "true");
  });
  $("#secretToggle").setAttribute("aria-expanded", "false");
  $("#finalToggle").setAttribute("aria-expanded", "false");
  $("#pageOne").setAttribute("aria-hidden", "false");
  $("#pageTwo").setAttribute("aria-hidden", "true");
  $("#backMessage").setAttribute("aria-hidden", "true");
  $("#smallHint").textContent = "Toca el corazón para descubrir tu carta";

  // Quita todos los estados de apertura/cierre y restablece el sello.
  universe.classList.remove("is-closed", "is-closing", "is-open", "show-page-two", "is-opening");
  $("#waxSeal").classList.remove("is-activating");
  $("#waxSeal").setAttribute("aria-label", "Abrir la carta");
  hasOpened = false;

  // Vuelve al inicio real del documento, no solo al scroll interno de la carta.
  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  requestAnimationFrame(() => {
    letterWrap.scrollTop = 0;
    letterWrap.scrollLeft = 0;
    $("#waxSeal").focus({ preventScroll: true });
  });
}

function initialize() {
  createAtmosphere();
  setText("#salutation", LETTER_CONFIG.greeting);
  setText("#secretText", LETTER_CONFIG.secret);
  setText("#finalText", LETTER_CONFIG.finalMessage);
  setText("#backText", LETTER_CONFIG.backMessage);
  setText("#signature", LETTER_CONFIG.signature);
  $("#movieLink").href = LETTER_CONFIG.movieUrl;
  audio.volume = LETTER_CONFIG.musicVolume;
  renderParagraphs("#pageOneText", LETTER_CONFIG.pageOne);
  renderParagraphs("#pageTwoText", LETTER_CONFIG.pageTwo);
  renderPhotos("#pageOnePhotos", LETTER_CONFIG.photosPageOne);
  renderPhotos("#pageTwoPhotos", LETTER_CONFIG.photosPageTwo);

  const seal = $("#waxSeal");
  seal.addEventListener("click", activateSeal);
  seal.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); activateSeal(); }
  });
  musicControl.addEventListener("click", toggleMusic);
  $("#secretToggle").addEventListener("click", () => toggleNote($("#secretToggle"), $("#secretNote")));
  $("#secretNote .note-close").addEventListener("click", () => toggleNote($("#secretToggle"), $("#secretNote")));
  $("#continueButton").addEventListener("click", nextPage);
  $("#finalToggle").addEventListener("click", () => toggleNote($("#finalToggle"), $("#finalNote")));
  $("#finalNote .note-close").addEventListener("click", () => toggleNote($("#finalToggle"), $("#finalNote")));
  $("#closeWithLove").addEventListener("click", closeExperience);
  $("#returnToStart").addEventListener("click", returnToStart);
  $("#movieLink").addEventListener("click", (event) => {
    if (!LETTER_CONFIG.movieUrl || LETTER_CONFIG.movieUrl === "https://example.com") {
      event.preventDefault();
      alert("Edita LETTER_CONFIG.movieUrl en script.js y añade el enlace de vuestro vídeo.");
    }
  });
}

document.addEventListener("DOMContentLoaded", initialize);
