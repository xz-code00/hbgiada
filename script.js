/*
  Personalizzazione veloce
  - Cambia PIN, nome, firma, foto e testi in CONFIG.
  - Metti le immagini in /assets e aggiorna i percorsi photo.src.
  - Per la musica, aggiungi assets/musica.mp3. Non parte mai in automatico.
*/

const CONFIG = {
  pin: "2005", // Cambialo prima di pubblicare. Su GitHub Pages è solo un deterrente, non sicurezza reale.
  pinHint: "Il giorno speciale, senza slash.",
  girlName: "Giada",
  birthdayDate: "20 Maggio", // Esempio: "24 maggio"
  signature: "Sergio",
  heroInitial: "G",
  mainMessage: [
    "Non so esattamente in che momento tu abbia iniziato a rendere le mie giornate un po’ più belle.",
    "Forse è stato un sorriso, una frase detta senza pensarci, o semplicemente il modo in cui riesci a farti notare senza nemmeno provarci.",
    "Oggi è il tuo compleanno, e io volevo regalarti qualcosa che non fosse solo un oggetto.",
    "Volevo regalarti un piccolo posto, anche se digitale, fatto solo per te.",
    "Un posto dove ricordarti che sei speciale, che meriti cose belle, attenzioni vere e sorrisi sinceri.",
    "Non so dove ci porterà il tempo, ma so che sono felice di averti incontrata.",
    "E oggi volevo solo dirti questo:",
    "Buon compleanno! Ti voglio bene."
  ],
  timeline: [
    {
      title: "Quando ti ho notata",
      text: "Non per qualcosa di rumoroso. Più per quella sensazione leggera di voler capire un po’ di più di te."
    },
    {
      title: "Quando mi hai fatto sorridere",
      text: "Ci sono sorrisi che arrivano senza chiedere permesso. Alcuni, ultimamente, hanno il tuo nome."
    },
    {
      title: "Oggi",
      text: "Un piccolo regalo, fatto con cura, per ricordarti che meriti attenzioni belle e sincere."
    }
  ],
  photos: [
    { src: "assets/foto-1.jpg", caption: "Ricordo 1", secret: "Questa mi fa sorridere ogni volta." },
    { src: "assets/foto-2.jpg", caption: "Ricordo 2", secret: "Qui ho pensato: ‘quanto è bella?’" },
    { src: "assets/foto-3.jpg", caption: "Ricordo 3", secret: "Questo momento lo terrei in una tasca." },
    { src: "assets/foto-4.jpg", caption: "Ricordo 4", secret: "Mi piace quando rendi tutto un po’ più leggero." },
    { src: "assets/foto-5.jpg", caption: "Ricordo 5", secret: "Qui c’è qualcosa che resta, anche dopo." },
    { src: "assets/foto-6.jpg", caption: "Ricordo 6", secret: "Non è solo la foto. È quello che mi fa ricordare." },
    { src: "assets/foto-7.jpg", caption: "Ricordo 7", secret: "A volte basta poco, tipo lui <3." },
    { src: "assets/foto-8.jpg", caption: "Ricordo 8", secret: "Questa ha una luce che ti somiglia ihihihi." }
  ],
  things: [
    { title: "Il tuo sorriso quando non te ne accorgi", text: "È uno di quei dettagli piccoli che però cambiano il tono di una giornata." },
    { title: "Il modo in cui parli delle cose che ti piacciono", text: "Si sente quando qualcosa ti accende. Ed è bello vederti così." },
    { title: "La tua dolcezza nascosta", text: "Quella che non urla, ma arriva. Ed è forse la più bella." },
    { title: "I tuoi occhi", text: "Hanno quel modo particolare di restare impressi senza fare rumore." },
    { title: "La tua energia", text: "Rendi le cose un po’ meno normali, anche quando non fai niente di speciale." },
    { title: "Il fatto che hai qualcosa che resta", text: "Non tutti lasciano una sensazione bella dopo essere andati via. Tu sì." }
  ],
  notes: [
    { title: "Pensiero 1", text: "Spero che oggi tu ti senta vista come meriti." },
    { title: "Pensiero 2", text: "Mi piace l’idea che questo piccolo posto esista solo per te." },
    { title: "Pensiero 3", text: "Non volevo esagerare. Volevo solo essere sincero." },
    { title: "Pensiero 4", text: "Hai un modo tutto tuo di restare nei pensieri belli." },
    { title: "Pensiero 5", text: "Che oggi ti arrivino solo cose delicate, vere e luminose." },
    { title: "Pensiero 6", text: "Sono felice di averti incontrata. Davvero." }
  ],
  quiz: {
    question: "Secondo me, cosa ti meriti oggi?",
    answers: [
      { label: "Un giorno normale", correct: false },
      { label: "Cose belle, attenzioni vere e sorrisi sinceri", correct: true },
      { label: "Un messaggio copiato male", correct: false }
    ],
    success: "Esatto. E magari anche un po’ di magia in più."
  },
  heartMessages: [
    "Hai trovato un pezzetto di quello che penso di te.",
    "Secondo pezzetto: hai qualcosa che resta.",
    "Terzo: mi piace la tua luce quando sorridi.",
    "Quarto: sei una presenza bella da incontrare.",
    "Quinto: oggi volevo farti sentire speciale."
  ],
  heartFinal: "Ok, ora posso dirtelo davvero: sei una delle cose più belle che mi siano capitate ultimamente.",
  scrollSecrets: [
    "Non tutte le cose belle fanno rumore.",
    "Alcune arrivano piano e restano addosso.",
    "Tu, in questo periodo, sei stata una di quelle."
  ],
  finalLetter: [
    "Ti auguro un compleanno pieno di cose belle, ma soprattutto ti auguro di sentirti scelta, apprezzata e vista.",
    "Perché tu sei una di quelle persone che non passano inosservate.",
    "Non per il rumore che fanno, ma per quello che lasciano.",
    "E io, nel mio piccolo, volevo lasciarti questo.",
    "Un pensiero fatto con cura. Solo per te."
  ]
};

const state = {
  unlockedPhotos: 0,
  heartsFound: 0,
  musicPlaying: false,
  typingDone: false
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function init() {
  hydratePersonalDetails();
  setupPinGate();
  setupOpeningFlow();
  setupCanvasMagic();
  setupCursorTrail();
  setupRevealObservers();
  renderTimeline();
  renderGallery();
  renderThings();
  renderNotes();
  renderQuiz();
  renderHeartGame();
  renderScrollSecrets();
  setupEnvelope();
  setupMusicAndMagic();
  setupNightMode();
  setupRunnerButton();
}

document.addEventListener("DOMContentLoaded", init);

function hydratePersonalDetails() {
  document.title = `Un piccolo regalo per ${CONFIG.girlName}`;
  $("#pinHint").innerHTML = CONFIG.pinHint;
  $$("[data-name]").forEach(el => el.textContent = CONFIG.girlName);
  $(".hero-token span").textContent = CONFIG.heroInitial || CONFIG.girlName.charAt(0);
  $("#heartTotal").textContent = String(CONFIG.heartMessages.length);
}

function setupPinGate() {
  const pinScreen = $("#pinScreen");
  const form = $("#pinForm");
  const input = $("#pinInput");
  const error = $("#pinError");

  if (sessionStorage.getItem("birthdayGiftAccess") === "yes") {
    pinScreen.classList.remove("is-visible");
    $("#startScreen").classList.add("is-visible");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim() === CONFIG.pin) {
      sessionStorage.setItem("birthdayGiftAccess", "yes");
      error.textContent = "";
      burstAt(window.innerWidth / 2, window.innerHeight / 2, 38);
      transitionScreens(pinScreen, $("#startScreen"));
    } else {
      error.textContent = "Non ancora… prova con più dolcezza.";
      input.animate([
        { transform: "translateX(0)" },
        { transform: "translateX(-8px)" },
        { transform: "translateX(8px)" },
        { transform: "translateX(0)" }
      ], { duration: 280, easing: "ease" });
      input.select();
    }
  });
}

function setupOpeningFlow() {
  $("#openGiftBtn").addEventListener("click", async () => {
    burstAt(window.innerWidth / 2, window.innerHeight / 2, 90);
    transitionScreens($("#startScreen"), $("#countdownScreen"));
    await runCountdown();
    $("#countdownScreen").classList.remove("is-visible");
    $("#siteContent").classList.add("is-visible");
    document.body.style.overflowY = "auto";
    setTimeout(() => typeMainLetter(), 550);
  });
}

function transitionScreens(from, to) {
  from.classList.remove("is-visible");
  setTimeout(() => to.classList.add("is-visible"), 320);
}

async function runCountdown() {
  const lines = $$(".count-line");
  for (const line of lines) {
    line.classList.add("show");
    await sleep(1500);
    line.classList.add("hide");
    await sleep(500);
    line.classList.remove("show", "hide");
  }

  const title = $("#birthdayTitle");
  title.classList.add("show");
  await typeText(title, `Buon compleanno, ${CONFIG.girlName}`, 58);
  await sleep(1350);
}

async function typeMainLetter() {
  if (state.typingDone) return;
  state.typingDone = true;
  const container = $("#mainLetter");
  container.innerHTML = "";

  for (const paragraph of CONFIG.mainMessage) {
    const p = document.createElement("p");
    p.className = "type-cursor";
    container.appendChild(p);
    await typeText(p, paragraph, 16);
    p.classList.remove("type-cursor");
    await sleep(220);
  }
}

async function typeText(element, text, speed = 26) {
  element.textContent = "";
  for (const char of text) {
    element.textContent += char;
    await sleep(char === " " ? Math.max(6, speed / 2) : speed);
  }
}

function setupRevealObservers() {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.16 });

  $$(".reveal-section").forEach(section => sectionObserver.observe(section));

  const secretObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.7 });

  $$(".secret-line").forEach(line => secretObserver.observe(line));
}

function renderTimeline() {
  const root = $("#timeline");
  root.innerHTML = CONFIG.timeline.map((item, index) => `
    <div class="timeline-item">
      <span class="timeline-dot" aria-hidden="true">${index + 1}</span>
      <div class="timeline-card">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
      </div>
    </div>
  `).join("");
}

function renderGallery() {
  const gallery = $("#photoGallery");
  gallery.innerHTML = CONFIG.photos.map((photo, index) => `
    <button class="polaroid" style="--tilt:${index % 2 ? 1.4 : -1.2}deg" type="button" aria-label="Apri ricordo ${index + 1}">
      <span class="polaroid-inner">
        <span class="polaroid-face front">
          <span class="photo-placeholder">Sostituisci foto ${index + 1}</span>
          <img src="${photo.src}" alt="${escapeHtml(photo.caption)}" loading="lazy" onerror="this.classList.add('is-placeholder');" />
          <span class="polaroid-caption">${escapeHtml(photo.caption)}</span>
        </span>
        <span class="polaroid-face back">
          <p>${escapeHtml(photo.secret)}</p>
        </span>
      </span>
    </button>
  `).join("");

  $$(".polaroid", gallery).forEach(card => {
    card.addEventListener("click", (event) => {
      card.classList.toggle("is-flipped");
      tinySparkles(event.clientX, event.clientY);
    });
  });

  $("#unlockPhotoBtn").addEventListener("click", () => unlockNextPhoto());
  unlockNextPhoto();
  unlockNextPhoto();
}

function unlockNextPhoto() {
  const cards = $$(".polaroid");
  const next = cards[state.unlockedPhotos];
  if (!next) {
    $("#unlockPhotoBtn").textContent = "Hai scoperto tutti i ricordi ✨";
    $("#unlockPhotoBtn").disabled = true;
    return;
  }

  next.classList.add("is-unlocked");
  state.unlockedPhotos += 1;
  burstAt(window.innerWidth / 2, window.innerHeight * 0.62, 18);

  if (state.unlockedPhotos >= cards.length) {
    $("#unlockPhotoBtn").textContent = "Hai scoperto tutti i ricordi ✨";
  }
}

function renderThings() {
  const root = $("#thingsGrid");
  root.innerHTML = CONFIG.things.map(item => `
    <button class="thing-card" type="button">
      <span class="front-label">${escapeHtml(item.title)}</span>
      <span class="hidden-text">${escapeHtml(item.text)}</span>
    </button>
  `).join("");

  $$(".thing-card", root).forEach(card => {
    card.addEventListener("click", (event) => {
      card.classList.toggle("is-open");
      tinySparkles(event.clientX, event.clientY);
      card.animate([
        { transform: "translateY(0) scale(1)" },
        { transform: "translateY(-3px) scale(1.015)" },
        { transform: "translateY(0) scale(1)" }
      ], { duration: 420, easing: "ease" });
    });
  });
}

function renderNotes() {
  const root = $("#notesGrid");
  root.innerHTML = CONFIG.notes.map(note => `
    <button class="note-card" type="button">
      <span class="front-label">${escapeHtml(note.title)}</span>
      <span class="hidden-text">${escapeHtml(note.text)}</span>
    </button>
  `).join("");

  $$(".note-card", root).forEach(card => {
    card.addEventListener("click", (event) => {
      card.classList.toggle("is-open");
      tinySparkles(event.clientX, event.clientY);
    });
  });
}

function renderQuiz() {
  $("#quizQuestion").textContent = CONFIG.quiz.question;
  const answers = $("#quizAnswers");
  answers.innerHTML = CONFIG.quiz.answers.map((answer, index) => `
    <button class="quiz-answer" type="button" data-index="${index}">${escapeHtml(answer.label)}</button>
  `).join("");

  $$(".quiz-answer", answers).forEach(button => {
    button.addEventListener("click", (event) => {
      const answer = CONFIG.quiz.answers[Number(button.dataset.index)];
      if (answer.correct) {
        button.classList.add("is-correct");
        $("#quizFeedback").textContent = CONFIG.quiz.success;
        burstAt(event.clientX, event.clientY, 28);
      } else {
        $("#quizFeedback").textContent = "Quasi… ma oggi meriti molto di più.";
        tinySparkles(event.clientX, event.clientY);
      }
    });
  });
}

function renderHeartGame() {
  const playground = $("#heartPlayground");
  const positions = [
    { x: 12, y: 22 },
    { x: 78, y: 16 },
    { x: 48, y: 44 },
    { x: 18, y: 76 },
    { x: 84, y: 72 },
    { x: 62, y: 82 },
    { x: 34, y: 63 },
    { x: 72, y: 42 }
  ];

  playground.innerHTML = CONFIG.heartMessages.map((message, index) => {
    const pos = positions[index % positions.length];
    return `
      <button class="hidden-heart" type="button" style="left:${pos.x}%; top:${pos.y}%;" data-message="${escapeHtml(message)}" aria-label="Cuore nascosto ${index + 1}">♥</button>
    `;
  }).join("");

  $$(".hidden-heart", playground).forEach(heart => {
    heart.addEventListener("click", (event) => {
      if (heart.classList.contains("found")) return;
      heart.classList.add("found");
      state.heartsFound += 1;
      $("#heartProgress").textContent = `${state.heartsFound} cuori trovati`;
      $("#heartFinalMessage").textContent = heart.dataset.message;
      burstAt(event.clientX, event.clientY, 24);

      if (state.heartsFound === CONFIG.heartMessages.length) {
        setTimeout(() => {
          $("#heartFinalMessage").textContent = CONFIG.heartFinal;
          confetti(56);
        }, 850);
      }
    });
  });
}

function renderScrollSecrets() {
  $("#scrollSecrets").innerHTML = CONFIG.scrollSecrets.map(text => `
    <p class="secret-line">${escapeHtml(text)}</p>
  `).join("");
}

function setupEnvelope() {
  const envelope = $("#envelope");
  envelope.addEventListener("click", () => {
    envelope.classList.add("is-open");
    const letter = $("#finalLetter");
    letter.innerHTML = [
      ...CONFIG.finalLetter.map(p => `<p>${escapeHtml(p)}</p>`),
      `<p><span class="handwritten">Con un sorriso,<br>${escapeHtml(CONFIG.signature)}</span></p>`
    ].join("");
    setTimeout(() => letter.classList.add("is-visible"), 520);
    setTimeout(() => $("#finale").scrollIntoView({ behavior: "smooth", block: "start" }), 1500);
  }, { once: true });
}

function setupMusicAndMagic() {
  const btn = $("#musicBtn");
  const finalBtn = $("#finalMagicBtn");
  const audio = $("#softMusic");

  btn.addEventListener("click", async () => {
    confetti(40);
    await toggleMusic(audio, btn);
  });

  finalBtn.addEventListener("click", async () => {
    burstAt(window.innerWidth / 2, window.innerHeight / 2, 120);
    confetti(100);
    await toggleMusic(audio, btn);
  });
}

async function toggleMusic(audio, btn) {
  try {
    if (!state.musicPlaying) {
      await audio.play();
      state.musicPlaying = true;
      btn.textContent = "Metti in pausa la magia";
    } else {
      audio.pause();
      state.musicPlaying = false;
      btn.textContent = "Premi qui per aggiungere un po’ di magia";
    }
  } catch (error) {
    btn.textContent = "Magia aggiunta ✨";
  }
}

function setupNightMode() {
  const toggle = $("#nightToggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("night");
    toggle.textContent = document.body.classList.contains("night") ? "☀" : "☾";
    tinySparkles(toggle.getBoundingClientRect().left + 20, toggle.getBoundingClientRect().top + 20);
  });
}

function setupRunnerButton() {
  const btn = $("#surpriseRunner");
  let clicks = 0;
  btn.addEventListener("pointerenter", () => moveRunner(btn));
  btn.addEventListener("click", (event) => {
    clicks += 1;
    if (clicks < 2) {
      btn.textContent = "ok, questa era facile 😌";
      moveRunner(btn);
    } else {
      btn.textContent = "sorpresa: oggi sei tu la magia";
      btn.style.position = "relative";
      btn.style.left = "0";
      btn.style.top = "0";
      burstAt(event.clientX, event.clientY, 36);
    }
  });
}

function moveRunner(btn) {
  if (window.innerWidth < 860) return;
  const section = btn.closest(".hero-section").getBoundingClientRect();
  const x = Math.random() * Math.max(40, section.width - 230);
  const y = Math.random() * Math.max(40, section.height - 80);
  btn.style.right = "auto";
  btn.style.bottom = "auto";
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

function setupCanvasMagic() {
  const canvas = $("#magicCanvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  window.addEventListener("resize", resize);
  resize();

  window.__addParticle = function addParticle(x, y, amount = 24) {
    for (let i = 0; i < amount; i++) {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 4.6,
        vy: (Math.random() - 0.75) * 4.6,
        size: 2 + Math.random() * 4,
        life: 1,
        decay: 0.012 + Math.random() * 0.018,
        shape: Math.random() > 0.55 ? "heart" : "dot"
      });
    }
  };

  function drawHeart(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 18, size / 18);
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-10, -4, -16, 5, 0, 15);
    ctx.bezierCurveTo(16, 5, 10, -4, 0, 5);
    ctx.fill();
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.life -= p.decay;

      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.shape === "heart" ? "rgba(189,102,126,0.72)" : "rgba(217,181,109,0.82)";
      if (p.shape === "heart") drawHeart(p.x, p.y, p.size * 2.8);
      else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (p.life <= 0) particles.splice(i, 1);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  frame();
}

function setupCursorTrail() {
  let last = 0;
  window.addEventListener("pointermove", (event) => {
    const now = Date.now();
    if (now - last < 80 || event.pointerType === "touch") return;
    last = now;
    const dot = document.createElement("span");
    dot.className = "cursor-spark";
    dot.style.left = `${event.clientX}px`;
    dot.style.top = `${event.clientY}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 820);
  });
}

function burstAt(x, y, amount = 24) {
  if (window.__addParticle) window.__addParticle(x, y, amount);
}

function tinySparkles(x, y) {
  const symbols = ["✦", "✧", "♡", "✶"];
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle-pop";
    sparkle.textContent = symbols[i % symbols.length];
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
    sparkle.style.setProperty("--dy", `${-20 - Math.random() * 95}px`);
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 940);
  }
}

function confetti(amount = 60) {
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.setProperty("--x", `${(Math.random() - 0.5) * 180}px`);
    piece.style.setProperty("--fall", `${2200 + Math.random() * 1800}ms`);
    piece.style.animationDelay = `${Math.random() * 280}ms`;
    piece.style.opacity = String(0.62 + Math.random() * 0.35);
    piece.style.width = `${5 + Math.random() * 7}px`;
    piece.style.height = `${9 + Math.random() * 11}px`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4300);
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
