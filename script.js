// DOM ELEMENTS
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-question');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progessBar = document.getElementById('progress');

const quizQuestions = [
  {
    question: 'What is the capital of France?',
    answers: [
      { text: 'London', correct: false },
      { text: 'Berlin', correct: false },
      { text: 'Paris', correct: true },
      { text: 'Madrid', correct: false },
    ],
  },
  {
    question: 'Which planet is known as the Red Planet?',
    answers: [
      { text: 'Venus', correct: false },
      { text: 'Mars', correct: true },
      { text: 'Jupiter', correct: false },
      { text: 'Saturn', correct: false },
    ],
  },
  {
    question: 'What is the largest ocean on Earth?',
    answers: [
      { text: 'Atlantic Ocean', correct: false },
      { text: 'Indian Ocean', correct: false },
      { text: 'Arctic Ocean', correct: false },
      { text: 'Pacific Ocean', correct: true },
    ],
  },
  {
    question: 'Which of these is NOT a programming language?',
    answers: [
      { text: 'Java', correct: false },
      { text: 'Python', correct: false },
      { text: 'Banana', correct: true },
      { text: 'JavaScript', correct: false },
    ],
  },
  {
    question: 'What is the chemical symbol for gold?',
    answers: [
      { text: 'Go', correct: false },
      { text: 'Gd', correct: false },
      { text: 'Au', correct: true },
      { text: 'Ag', correct: false },
    ],
  },
];

// QUIZ STATE VARS

let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length

// Auxiliary functions

const showResults = () => {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');

  finalScoreSpan.textContent = score;

  const scorePercentage = (score/quizQuestions.length) * 100;

  let resultMessageText = 'Keep studying! You will get better!';

  switch(true) {
    case scorePercentage === 100:
      resultMessageText = 'Perfect! You are a Genius!';
      break;
    case scorePercentage >= 80:
      resultMessageText = 'Great job! You know your stuff!';
      break;
    case scorePercentage >= 60:
      resultMessageText = 'Good effort! Keep learning!';
      break;
    case scorePercentage >= 40:
      resultMessageText = 'Not bad! Try again to improve!';
      break;
    default:
      break;
  }

  resultMessage.textContent = resultMessageText;
}

const selectAnswer = (e) => {
  if(answerDisabled) return;
  answerDisabled = true;

  const selectedAnswer = e.target;
  const isCorrectAnswer = selectedAnswer.dataset.correct === 'true';

  Array.from(answersContainer.children).forEach(answer => {
    answer.dataset.correct === 'true' ? answer.classList.add('correct') : answer.classList.add('incorrect');
  });

  if(isCorrectAnswer) {
    score ++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    currentQuestionIndex < quizQuestions.length ? showQuestion() : showResults();
  }, 1000)
}

const showQuestion = () => {
  answerDisabled = false;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progessBar.style.width = progressPercent + '%';

  const currentQuestion = quizQuestions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = '';

  currentQuestion.answers.forEach(answer => {
    const btn = document.createElement('button');
    btn.innerText = answer.text;
    btn.classList.add('answer-btn');
    btn.dataset.correct = answer.correct;
    btn.addEventListener('click', selectAnswer)

    answersContainer.appendChild(btn);
  });
}

const startQuiz = () => {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  
  startScreen.classList.remove('active');
  quizScreen.classList.add('active');

  showQuestion();
}

const resetQuiz = () => {
  resultScreen.classList.remove('active');
  startScreen.classList.add('active');
}

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', resetQuiz);