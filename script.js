const questions = [
    {
        question: "Which country won the world war 1?",
        answers: ["France", "Germany", "United Kingdom", "United States"],
        correct: 2
    },
    {
        question: "Which country is the largest in the world?",
        answers: ["Russia", "Canada", "China", "USA"],
        correct: 0
    },
    {
        question: "What is the capital of France?",
        answers: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "What is the biggest animal in the world?",
        answers: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        correct: 1
    },
    {
        question: "Who was the first president of the United States?",
        answers: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "Benjamin Franklin"],
        correct: 2
    },
    {
        question: "Who created this quiz?",
        answers: ["Muhammad", "Yussuf", "Ali", "Ahmedin"],
        correct: 3
    },
    {
        question: "Who was the first person to walk on the moon?",
        answers: ["Neil Armstrong", "Buzz Aldrin", "Charles Duke", "Michael Collins"],
        correct: 0
    },
    {
        question: "Who is the Best player in the world?",
        answers: ["Lionel Messi", "Cristiano Ronaldo", "Neymar Jr.", "Kylian Mbappé"],
        correct: 0
    },
    {
        question: "What is the population in the world?",
        answers: ["8 billion", "100 million", "7.5 billion", "1 billion"],
        correct: 0
    },
    {
        question: "What is the biggest spider in the world?",
        answers: ["Goliath Birdeater", "Brazilian Wandering Spider", "Sydney Funnel-web", "Huntsman Spider"],
        correct: 0
    }
];
let currentIndex = 0;
let score = 0;
const question = document.getElementById("question");
const answers = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
function showQuestion() {
    answers.innerHTML = "";
    nextBtn.disabled = true;
    let q = questions[currentIndex];
    question.textContent = q.question;
    document.getElementById("progress-text").textContent =
        "Question " + (currentIndex + 1) + " of 10";
    document.getElementById("progress").style.width =
        ((currentIndex + 1) / 10 * 100) + "%";
    for (let i = 0; i < q.answers.length; i++) {
        let button = document.createElement("button");
        button.textContent = q.answers[i];
        button.classList.add("answer-btn");
        button.onclick = function() {
            checkAnswer(i, button);
        };
        answers.appendChild(button);
    }
}
function checkAnswer(selected, button) {

    let correct = questions[currentIndex].correct;

    let buttons = answers.querySelectorAll("button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        if (i === correct) {
            buttons[i].classList.add("correct");
        }
    }
    if (selected === correct) {
        score++;
    } else {
        button.classList.add("wrong");
    }
    nextBtn.disabled = false;
}
nextBtn.onclick = function() {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
};
function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");
    document.getElementById("score").textContent =
        score + " / 10";
    if (score >= 8) {
        document.getElementById("message").textContent =
            "Excellent work!";
    } else if (score >= 5) {
        document.getElementById("message").textContent =
            "Good effort!";
    } else {
        document.getElementById("message").textContent =
            "Keep practising!";
    }
}
document.getElementById("play-again").onclick = function() {
    currentIndex = 0;
    score = 0;
    document.getElementById("result").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    showQuestion();
};
showQuestion();