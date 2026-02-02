const questions = [
  {
    question: "What does MERN stack stand for?",
    answer: [
      { text: "MongoDB, Express, React, Node", correct: true },
      { text: "MySQL, Express, Redux, Node", correct: false },
      { text: "MongoDB, Ember, React, Node", correct: false },
      { text: "MongoDB, Express, React, Next", correct: false }
    ]
  },
  {
    question: "Which database is used in MERN Stack?",
    answer: [
      { text: "MySQL", correct: false },
      { text: "PostgreSQL", correct: false },
      { text: "MongoDB", correct: true },
      { text: "Oracle", correct: false }
    ]
  },
  {
    question: "Which library is used for building UI in MERN Stack?",
    answer: [
      { text: "Angular", correct: false },
      { text: "Vue", correct: false },
      { text: "React", correct: true },
      { text: "Bootstrap", correct: false }
    ]
  },
  {
    question: "Which framework is used to create backend APIs in MERN Stack?",
    answer: [
      { text: "Django", correct: false },
      { text: "Spring Boot", correct: false },
      { text: "Flask", correct: false },
      { text: "Express.js", correct: true }
    ]
  },
  {
    question: "Which language is used in Node.js?",
    answer: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer_buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "NEXT";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML =
    `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answer.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = "true";
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML =
    `You scored ${score} out of ${questions.length}`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

startQuiz();
