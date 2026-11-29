
const puzzles = [
  {
    title: "La puerta",
    story: "La entrada se cierra de golpe. En la pared hay una nota: «El tiempo siempre deja una señal». Un reloj antiguo marca las 3.",
    object: "Una llave oxidada escondida bajo una nota húmeda.",
    item: "Llave oxidada",
    icon: "🗝️",
    question: "¿Qué número debes introducir en la cerradura?",
    answers: ["3", "7", "12"],
    correct: 0,
    hint: "Observa la hora que marca el reloj.",
    success: "La cerradura se abre lentamente. Algo se mueve al otro lado."
  },
  {
    title: "El retrato",
    story: "En el pasillo hay tres retratos. Una inscripción dice: «Busca a quien no tiene ojos para mirar».",
    object: "Un pequeño fragmento de una fotografía antigua.",
    item: "Fotografía rota",
    icon: "🖼️",
    question: "¿Qué retrato debes examinar?",
    answers: ["El hombre", "La niña", "La mujer sin ojos"],
    correct: 2,
    hint: "La respuesta está literalmente en la inscripción.",
    success: "Detrás del retrato encuentras una llave oxidada."
  },
  {
    title: "La habitación",
    story: "Una habitación oscura contiene una vela, una chimenea y una lámpara de aceite. Solo tienes una cerilla.",
    object: "Una caja de cerillas olvidada.",
    item: "Caja de cerillas",
    icon: "🔥",
    question: "¿Qué debes encender primero?",
    answers: ["La vela", "La chimenea", "La cerilla"],
    correct: 2,
    hint: "No puedes encender nada sin hacer primero otra cosa.",
    success: "La llama ilumina unas palabras escritas en el espejo."
  },
  {
    title: "El espejo",
    story: "El espejo está empañado. Al limpiarlo aparece un mensaje: «Cuanto más quitas, más grande me hago».",
    object: "Un fragmento de espejo con un símbolo grabado.",
    item: "Fragmento de espejo",
    icon: "🔍",
    question: "¿Qué soy?",
    answers: ["Un agujero", "Una sombra", "Una habitación"],
    correct: 0,
    hint: "Piensa en algo que crece cuando le quitas material.",
    success: "El espejo se desplaza y revela una puerta secreta."
  },
  {
    title: "La salida",
    story: "Llegas a la última puerta. Una voz susurra: «Tengo ciudades, pero no casas; montañas, pero no árboles; agua, pero no peces».",
    object: "Un mapa antiguo con una marca en la salida.",
    item: "Mapa antiguo",
    icon: "🗺️",
    question: "¿Qué soy?",
    answers: ["Un sueño", "Un mapa", "Un cuadro"],
    correct: 1,
    hint: "Es el objeto que tienes delante.",
    success: "La puerta se abre. Has conseguido escapar... por ahora."
  }
];

let currentPuzzle = 0;
let inventory = [];
let puzzleSolved = false;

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
const collectBtn = document.getElementById("collectBtn");
const inventoryItems = document.getElementById("inventoryItems");

function renderInventory() {
  inventoryItems.innerHTML = "";

  if (inventory.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-inventory";
    empty.textContent = "Todavía no tienes objetos.";
    inventoryItems.appendChild(empty);
    return;
  }

  inventory.forEach(item => {
    const slot = document.createElement("div");
    slot.className = "inventory-item";

    const icon = document.createElement("span");
    icon.className = "inventory-icon";
    icon.textContent = item.icon;

    const name = document.createElement("span");
    name.textContent = item.name;

    slot.append(icon, name);
    inventoryItems.appendChild(slot);
  });
}

function collectObject() {
  const puzzle = puzzles[currentPuzzle];

  if (inventory.some(item => item.name === puzzle.item)) {
    return;
  }

  inventory.push({
    name: puzzle.item,
    icon: puzzle.icon
  });

  renderInventory();

  collectBtn.textContent = "OBJETO RECOGIDO ✓";
  collectBtn.disabled = true;

  feedback.textContent = `Has guardado: ${puzzle.item}.`;

  if (puzzleSolved) {
    showContinueButton();
  }
}

function showPuzzle() {
  const puzzle = puzzles[currentPuzzle];

  puzzleSolved = false;

  sceneTitle.textContent = puzzle.title;
  story.textContent = puzzle.story;
  object.textContent = puzzle.object;
  question.textContent = puzzle.question;
  progress.textContent = `ENIGMA ${currentPuzzle + 1} DE ${puzzles.length}`;

  answers.innerHTML = "";
  hint.textContent = "";
  feedback.textContent = "";

  collectBtn.disabled = false;
  collectBtn.textContent = "RECOGER OBJETO";

  puzzle.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => checkAnswer(index));
    answers.appendChild(button);
  });
}

function checkAnswer(index) {
  const puzzle = puzzles[currentPuzzle];

  if (puzzleSolved) return;

  if (index !== puzzle.correct) {
    feedback.textContent = "Respuesta incorrecta. Escucha... algo se acerca.";
    return;
  }

  puzzleSolved = true;

  feedback.textContent = puzzle.success;

  Array.from(answers.children).forEach(button => {
    button.disabled = true;
  });

  if (inventory.some(item => item.name === puzzle.item)) {
    showContinueButton();
  } else {
    feedback.textContent += " Recoge el objeto antes de continuar.";
  }
}

function showContinueButton() {
  if (answers.querySelector(".continue-button")) return;

  const nextButton = document.createElement("button");
  nextButton.className = "continue-button";
  nextButton.textContent =
    currentPuzzle === puzzles.length - 1
      ? "ABRIR LA SALIDA"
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

function showEnding() {
  sceneTitle.textContent = "Has escapado";
  story.textContent =
    "Has resuelto los cinco enigmas y reunido los objetos necesarios. " +
    "La puerta se abre. Pero cuando miras atrás, ves una silueta en la ventana.";

  object.textContent = "EXPEDIENTE 013 — CERRADO";
  question.textContent = "¿Te atreves a volver a entrar?";

  answers.innerHTML = "";

  const replayButton = document.createElement("button");
  replayButton.textContent = "VOLVER A JUGAR";

  replayButton.addEventListener("click", () => {
    currentPuzzle = 0;
    inventory = [];
    renderInventory();
    showPuzzle();
  });

  answers.appendChild(replayButton);

  progress.textContent = "EXPEDIENTE COMPLETADO";
  hint.textContent = "";
  feedback.textContent = `Objetos recogidos: ${inventory.length} de ${puzzles.length}`;
  collectBtn.disabled = true;
  collectBtn.textContent = "EXPEDIENTE CERRADO";
}

startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  game.classList.remove("hidden");

  currentPuzzle = 0;
  inventory = [];

  renderInventory();
  showPuzzle();
});

collectBtn.addEventListener("click", collectObject);

hintBtn.addEventListener("click", () => {
  hint.textContent = puzzles[currentPuzzle].hint;
});

renderInventory();
