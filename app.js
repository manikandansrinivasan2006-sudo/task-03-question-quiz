const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];
let index = 0, score = 0, answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreEl = document.getElementById('score');

function render() {
  const question = questions[index];
  questionEl.textContent = question.text;
  feedbackEl.textContent = '';
  answered = false;
  answersEl.replaceChildren();

  question.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.onclick = () => checkAnswer(choiceIndex);
    answersEl.append(button);
  });
}

function checkAnswer(choiceIndex) {
  if (answered) return; // count each question only once
  answered = true;

  const question = questions[index];
  if (choiceIndex === question.answer) {
    score++;
    feedbackEl.textContent = 'Correct!';
  } else {
    feedbackEl.textContent = 'Incorrect. The answer is ' + question.choices[question.answer] + '.';
  }
  answersEl.querySelectorAll('button').forEach(button => button.disabled = true);
}

nextButton.onclick = () => {
  if (!answered) {
    feedbackEl.textContent = 'Choose an answer first.';
    return;
  }
  index++;
  if (index < questions.length) {
    render();
  } else {
    questionEl.textContent = 'Quiz complete';
    answersEl.replaceChildren();
    feedbackEl.textContent = '';
    nextButton.hidden = true;
    scoreEl.textContent = 'Your score: ' + score + ' out of ' + questions.length;
  }
};

render();
