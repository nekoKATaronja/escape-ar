
const puzzles = [
  {
    title: "La puerta",
    story: "La entrada se cierra de golpe. En la pared hay una nota: «El tiempo siempre deja una señal». Un reloj antiguo marca las 3.",
    object: "Una nota con el número 3.",
    question: "¿Qué número debes introducir en la cerradura?",
    answers: ["3", "7", "12"],
    correct: 0,
    hint: "Observa la hora que marca el reloj.",
    success: "La cerradura se abre lentamente. Algo se mueve al otro lado."
  },
  {
    title: "El retrato",
    story: "En el pasillo hay tres retratos. Una inscripción dice: «Busca a quien no tiene ojos para mirar».",
    object: "Un retrato con los ojos arrancados.",
    question: "¿Qué retrato debes examinar?",
    answers: ["El hombre", "La niña", "La mujer sin ojos"],
    correct: 2,
    hint: "La respuesta está literalmente en la inscripción.",
    success: "Detrás del retrato encuentras una llave oxidada."
  },
  {
    title: "La habitación",
    story: "Una habitación oscura contiene una vela, una chimenea y una lámpara de aceite. Solo tienes una cerilla.",
    object: "Una caja con una sola cerilla.",
    question: "¿Qué debes encender primero?",
    answers: ["La vela", "La chimenea", "La cerilla"],
    correct: 2,
    hint: "No puedes encender nada sin hacer primero otra cosa.",
    success: "La llama ilumina unas palabras escritas en el espejo."
  },
  {
    title: "El espejo",
    story: "El espejo está empañado. Al limpiarlo aparece un mensaje: «Cuanto más quitas, más grande me hago».",
    object: "Un espejo agrietado.",
    question: "¿Qué soy?",
    answers: ["Un agujero", "Una sombra", "Una habitación"],
    correct: 0,
    hint: "Piensa en algo que crece cuando le quitas material.",
    success: "El espejo se desplaza y revela una puerta secreta."
  },
  {
    title: "La salida",
    story: "Llegas a la última puerta. Una voz susurra: «Tengo ciudades, pero no casas; montañas, pero no árboles; agua, pero no peces».",
    object: "Un mapa antiguo.",
    question: "¿Qué soy?",
    answers: ["Un sueño", "Un mapa", "Un cuadro"],
    correct: 1,
    hint: "Es el objeto que tienes delante.",
    success: "La puerta se abre. Has conseguido escapar... por ahora."
  }
];

let currentPuzzle = 0;

const intro = document.getElementById("intro");
const game = document.getElementById("game");
const startBtn = document.getElementById("startBtn");
const sceneTitle = document.getElementById("sceneTitle");
const story = document.getElementById("story");
const object = document.getElementById("object");
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const progress = document.getElementById("progress");
const hintBtn = document.getElementById("hintBtn");
const hint = document.getElementById("hint");
const feedback = document.getElementById("feedback");

startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  game.classList.remove("hidden");
  currentPuzzle = 0;
  showPuzzle();
});

function showPuzzle() {
  const puzzle = puzzles[currentPuzzle];

  sceneTitle.textContent = puzzle.title;
  story.textContent = puzzle.story;
  object.textContent = puzzle.object;
  question.textContent = puzzle.question;
  progress.textContent = `PISTA ${currentPuzzle + 1} DE ${puzzles.length}`;

  answers.innerHTML = "";
  hint.textContent = "";
  feedback.textContent = "";

  puzzle.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => checkAnswer(index));
    answers.appendChild(button);
  });
}

function checkAnswer(index) {
  const puzzle = puzzles[currentPuzzle];

  if (index !== puzzle.correct) {
    feedback.textContent = "Respuesta incorrecta. Escucha... algo se acerca.";
    return;
  }

  feedback.textContent = puzzle.success;

  Array.from(answers.children).forEach(button => {
    button.disabled = true;
  });

  const nextButton = document.createElement("button");
  nextButton.textContent = currentPuzzle === puzzles.length - 1
    ? "VER FINAL"
    : "CONTINUAR";
  nextButton.addEventListener("click", () => {
    currentPuzzle++;

    if (currentPuzzle >= puzzles.length) {
      showEnding();
    } else {
      showPuzzle();
    }
  });

  answers.appendChild(nextButton);
}

hintBtn.addEventListener("click", () => {
  hint.textContent = puzzles[currentPuzzle].hint;
});

function showEnding() {
  sceneTitle.textContent = "Has escapado";
  story.textContent = "Has resuelto los cinco enigmas y has salido de la casa. Pero cuando miras atrás, ves una silueta en la ventana. No estabas solo.";
  object.textContent = "EXPEDIENTE 013 — CERRADO";
  question.textContent = "¿Te atreves a volver a entrar?";
  answers.innerHTML = "";

  const replayButton = document.createElement("button");
  replayButton.textContent = "VOLVER A JUGAR";
  replayButton.addEventListener("click", () => {
    currentPuzzle = 0;
    showPuzzle();
  });

  answers.appendChild(replayButton);
  progress.textContent = "EXPEDIENTE COMPLETADO";
  hint.textContent = "";
  feedback.textContent = "FIN DEL EXPEDIENTE 013";
}
