// ---------- STEP 1: Store all quiz questions in an array ----------
// Each question is an object with: the question text, 4 options,
// and the index (position) of the correct answer (0 = first option).

const questions = [
  {
    question: "Which tag is used to define an unordered list in HTML?",
    options: ["<li>", "<ul>", "<list>", "<ol>"],
    correctIndex: 1
  },
  {
    question: " Which HTML tag is used to create a hyperlink?",
    options: ["<img>", "<href>", "<link>", "<a>"],
    correctIndex: 3
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    options: ["text-color", "font-color", "color", "background-color"],
    correctIndex: 2
  },
  {
    question: "Which CSS property controls the space between an element's border and its content?",
    options: ["margin", "gap", "spacing", "padding"],
    correctIndex: 3
  },
  {
    question: "Which operator is used in JavaScript to compare both value and type (strict equality)?",
    options: ["!=", "===", "=", "=="],
    correctIndex: 1
  }
];

// ---------- STEP 2: Set up variables to keep track of progress ----------
let currentQuestion = 0;   // which question we are on (starts at 0)
let score = 0;             // number of correct answers
let answered = false;      // has the user answered the current question yet?

// ---------- STEP 3: Grab the HTML elements we need to update ----------
const questionCountEl = document.getElementById("question-count");
const questionTextEl  = document.getElementById("question-text");
const optionsEl       = document.getElementById("options");
const feedbackEl      = document.getElementById("feedback");
const resultEl        = document.getElementById("result");
const nextBtn         = document.getElementById("next-btn");
const restartBtn      = document.getElementById("restart-btn");
const homeScreenEl    = document.getElementById("home-screen");
const quizScreenEl    = document.getElementById("quiz-screen");
const progressFillEl  = document.getElementById("progress-fill");
const confettiCanvas  = document.getElementById("confetti-canvas");

// ---------- Function to start the quiz from the home screen ----------
function startQuiz() {
  homeScreenEl.classList.add("hidden");
  quizScreenEl.classList.remove("hidden");
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

// ---------- STEP 4: Function to display a question on the screen ----------
function loadQuestion() {
  answered = false;
  feedbackEl.textContent = "";
  resultEl.textContent = "";

  const current = questions[currentQuestion];

  // update the progress bar to reflect how far through the quiz we are
  const progressPercent = (currentQuestion / questions.length) * 100;
  progressFillEl.style.width = progressPercent + "%";

  // show "Question 1 of 5" style text
  questionCountEl.textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;

  // show the question text
  questionTextEl.textContent = current.question;

  // clear old option buttons before adding new ones
  optionsEl.innerHTML = "";

  // create a button for each option
  current.options.forEach(function (optionText, index) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.onclick = function () {
      checkAnswer(index, btn);
    };
    optionsEl.appendChild(btn);
  });
}

// ---------- STEP 5: Function to check if the selected answer is correct ----------
function checkAnswer(selectedIndex, selectedBtn) {
  // stop the user from answering the same question twice
  if (answered) return;
  answered = true;

  const current = questions[currentQuestion];
  const allButtons = optionsEl.querySelectorAll("button");

  if (selectedIndex === current.correctIndex) {
    // user chose the correct answer
    selectedBtn.classList.add("correct");
    feedbackEl.textContent = "Correct!";
    feedbackEl.style.color = "#28a745";
    score++;
  } else {
    // user chose the wrong answer
    selectedBtn.classList.add("wrong");
    feedbackEl.textContent = "Wrong! Correct answer: " + current.options[current.correctIndex];
    feedbackEl.style.color = "#dc3545";

    // also highlight the correct answer in green
    allButtons[current.correctIndex].classList.add("correct");
  }

  // once answered, disable all buttons so the user can't click again
  allButtons.forEach(function (btn) {
    btn.disabled = true;
  });
}

// ---------- STEP 6: Function to move to the next question ----------
function nextQuestion() {
  // if the user hasn't answered yet, don't let them skip
  if (!answered) {
    feedbackEl.textContent = "Please select an answer first!";
    feedbackEl.style.color = "#dc3545";
    return;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// ---------- STEP 7: Function to show the final score ----------
function showResult() {
  progressFillEl.style.width = "100%";
  questionCountEl.textContent = "";
  questionTextEl.textContent = "";
  optionsEl.innerHTML = "";   // clears all old answer buttons before adding new one
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";
  restartBtn.style.display = "inline-block";

  resultEl.textContent = "You scored " + score + " out of " + questions.length + "!";

  launchConfetti();
}

// ---------- Confetti celebration (plays once the quiz is finished) ----------
function launchConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ["#667eea", "#764ba2", "#f093fb", "#4facfe", "#22c55e", "#facc15"];
  const pieces = [];
  const pieceCount = 120;

  for (let i = 0; i < pieceCount; i++) {
    pieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * confettiCanvas.height * 0.5,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 3,
      speedX: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 10
    });
  }

  let frame = 0;
  const totalFrames = 220; // roughly a few seconds at 60fps

  function draw() {
    frame++;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    pieces.forEach(function (p) {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.spin;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    if (frame < totalFrames) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  draw();
}

// ---------- STEP 8: Function to go back to the home screen ----------
function goHome() {
  nextBtn.style.display = "inline-block";
  restartBtn.style.display = "none";
  progressFillEl.style.width = "0%";
  quizScreenEl.classList.add("hidden");
  homeScreenEl.classList.remove("hidden");
}

// ---------- STEP 9: Show the home screen when the page opens ----------
// (the quiz itself starts only when the user clicks "Start Quiz")
