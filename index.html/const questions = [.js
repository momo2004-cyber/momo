const questions = [
{
question: "Quelle est la capitale de la France ?",
answers: ["Paris", "Londres", "Madrid", "Rome"],
correct: 0
},
{
question: "Combien font 5 x 6 ?",
answers: ["30", "20", "25", "35"],
correct: 0
},
{
question: "Qui a inventé la lampe électrique ?",
answers: ["Einstein", "Edison", "Newton", "Tesla"],
correct: 1
}
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function showQuestion() {
let q = questions[currentQuestion];
questionEl.textContent = q.question;
answersEl.innerHTML = "";

q.answers.forEach((answer, index) => {
const btn = document.createElement("button");
btn.textContent = answer;
btn.classList.add("answer");
btn.addEventListener("click", () => checkAnswer(index));
answersEl.appendChild(btn);
});
}

function checkAnswer(selected) {
let q = questions[currentQuestion];
if (selected === q.correct) {
score++;
}

Array.from(answersEl.children).forEach((btn, i) => {
btn.disabled = true;
if (i === q.correct) {
btn.style.background = "green";
} else if (i === selected) {
btn.style.background = "red";
}
});

nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
currentQuestion++;
if (currentQuestion < questions.length) {
showQuestion();
nextBtn.style.display = "none";
} else {
endQuiz();
}
});

function endQuiz() {
questionEl.textContent = "Quiz terminé 🎉";
answersEl.innerHTML = "";
nextBtn.style.display = "none";
scoreEl.textContent = `Ton score : ${score} / ${questions.length}`;
}

showQuestion();
