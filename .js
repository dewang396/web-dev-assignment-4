// ===============================
// Prompt Quizzer – A Quiz Game
// Run in the browser console
// Section A: 5 one-word questions
// Section B: 5 random MCQs picked from a bigger pool
// ===============================

const TIME_LIMIT_SECONDS = 20; // time limit per question
const MCQ_COUNT = 5;           // how many random MCQs to ask
const HIGH_SCORE_KEY = "promptQuizzerHighScore";

// ---------- Section A: 5 one-word questions (always asked) ----------
const oneWordQuestions = [
  { type: "word", question: "What is the capital of France?", answer: "Paris", hint: "It is home to the Eiffel Tower." },
  { type: "word", question: "Which planet is known as the Red Planet?", answer: "Mars", hint: "It is named after the Roman god of war." },
  { type: "word", question: "Which language is used to make web pages interactive?", answer: "JavaScript", hint: "It runs directly inside your browser." },
  { type: "word", question: "Which gas do humans need to breathe to survive?", answer: "Oxygen", hint: "Its chemical symbol is O." },
  { type: "word", question: "Which is the largest ocean on Earth?", answer: "Pacific", hint: "Its name means 'peaceful'." }
];

// ---------- Section B: MCQ pool (5 random ones are picked each run) ----------
const mcqPool = [
  { type: "mcq", question: "Which HTML tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: "<a>", hint: "It is called the 'anchor' tag." },
  { type: "mcq", question: "What does CSS stand for?", options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets", hint: "The first word describes how styles flow down." },
  { type: "mcq", question: "Which symbol is used for single-line comments in JavaScript?", options: ["//", "#", "<!-- -->", "**"], answer: "//", hint: "Two slashes." },
  { type: "mcq", question: "What is 5 + 7?", options: ["10", "11", "12", "13"], answer: "12", hint: "Think of a dozen." },
  { type: "mcq", question: "Which keyword declares a constant in JavaScript?", options: ["var", "let", "const", "static"], answer: "const", hint: "Short for 'constant'." },
  { type: "mcq", question: "Which method converts a string to lowercase?", options: ["toUpperCase()", "toLowerCase()", "trim()", "slice()"], answer: "toLowerCase()", hint: "The method name says what it does." },
  { type: "mcq", question: "Which company originally created JavaScript?", options: ["Microsoft", "Google", "Netscape", "Apple"], answer: "Netscape", hint: "It made an early popular web browser." },
  { type: "mcq", question: "Which CSS symbol is used to select an element by its id?", options: [".", "#", "*", "&"], answer: "#", hint: "Also called the hash symbol." },
  { type: "mcq", question: "Which HTML tag creates the largest heading?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: "<h1>", hint: "Headings are numbered, and the smallest number is the biggest." },
  { type: "mcq", question: "Which function shows a message popup in the browser?", options: ["alert()", "print()", "log()", "message()"], answer: "alert()", hint: "It is used for feedback in this quiz." }
];

// ---------- Helper functions ----------

// Fisher-Yates shuffle, returns a new shuffled array
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Build the full quiz: 5 one-word + 5 random MCQs
function buildQuizQuestions() {
  return [...oneWordQuestions, ...shuffle(mcqPool).slice(0, MCQ_COUNT)];
}

function getHighScore() {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch (e) {
    return 0;
  }
}

function saveHighScore(score) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch (e) {
    // Storage not available, ignore
  }
}

// Build the text shown in the prompt
function buildPromptText(item, number, total) {
  let text = `Question ${number} of ${total}\n${item.question}\n\n`;
  if (item.type === "mcq") {
    const letters = ["A", "B", "C", "D"];
    for (let j = 0; j < item.options.length; j++) {
      text += `${letters[j]}) ${item.options[j]}\n`;
    }
    text += `\nType the letter or the answer (${TIME_LIMIT_SECONDS} seconds).`;
  } else {
    text += `Type your one-word answer (${TIME_LIMIT_SECONDS} seconds).`;
  }
  return text;
}

// Normalize the input; for MCQs, convert A/B/C/D to the option text
function resolveAnswer(input, item) {
  const cleaned = input.toLowerCase().trim();
  if (item.type === "mcq") {
    const index = ["a", "b", "c", "d"].indexOf(cleaned);
    if (index !== -1 && index < item.options.length) {
      return item.options[index].toLowerCase().trim();
    }
  }
  return cleaned;
}

// Score-based messages
function getScoreMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) return "Perfect score! Excellent work!";
  if (percent >= 70) return "Great job! Keep it up!";
  if (percent >= 40) return "Good effort! Try again to improve.";
  return "Keep practicing, you'll get better!";
}

// ---------- Main quiz function ----------

function runQuiz() {
  const quizQuestions = buildQuizQuestions(); // 5 one-word + 5 random MCQs
  let score = 0;
  let totalSeconds = 0; // total time taken for the whole quiz

  for (let i = 0; i < quizQuestions.length; i++) {
    const item = quizQuestions[i];

    // Announce when the MCQ section begins
    if (i === 0) alert("Section A: One-word questions");
    if (i === oneWordQuestions.length) alert("Section B: Multiple-choice questions");

    const startTime = Date.now();
    const userAnswer = prompt(buildPromptText(item, i + 1, quizQuestions.length));
    const secondsTaken = (Date.now() - startTime) / 1000;
    totalSeconds += secondsTaken;

    // Timer info shown in the console and in the feedback alert
    const timeInfo = `Time taken: ${secondsTaken.toFixed(1)}s (limit ${TIME_LIMIT_SECONDS}s)`;
    console.log(`Q${i + 1}: ${timeInfo}`);

    if (userAnswer === null) {
      alert("Quiz cancelled.");
      return;
    }

    const correctAnswer = item.answer.toLowerCase().trim();

    if (secondsTaken > TIME_LIMIT_SECONDS) {
      alert(`Time's up! ${timeInfo}\nThe correct answer is: ${item.answer}`);
    } else if (resolveAnswer(userAnswer, item) === correctAnswer) {
      alert(`Correct!\n${timeInfo}`);
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${item.answer}\nHint: ${item.hint}\n${timeInfo}`);
    }
  }

  alert(
    `Quiz Over! Your final score is ${score} out of ${quizQuestions.length}\n` +
    `Total time: ${totalSeconds.toFixed(1)}s\n` +
    getScoreMessage(score, quizQuestions.length)
  );

  const highScore = getHighScore();
  if (score > highScore) {
    saveHighScore(score);
    alert(`New high score: ${score}!`);
  } else {
    alert(`High score: ${highScore}`);
  }
}

// Restart option
function startQuiz() {
  let playAgain = true;
  while (playAgain) {
    runQuiz();
    playAgain = confirm("Do you want to play again?");
  }
  console.log("Thanks for playing Prompt Quizzer!");
}

startQuiz();