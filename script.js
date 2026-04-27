const quiz = [
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: 1
    },
    {
        question: "Capital of Pakistan?",
        options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
        answer: 2
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Text Markup Language", "High Tech Machine Language", "Home Tool Markup Language", "None"],
        answer: 0
    },
    {
        question: "CSS is used for?",
        options: ["Logic", "Styling", "Database", "Server"],
        answer: 1
    },
    {
        question: "JavaScript is?",
        options: ["Programming Language", "Database", "OS", "Hardware"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quiz[currentQuestion];
    document.getElementById("question").innerText = q.question;

    const buttons = document.querySelectorAll(".option");
    buttons.forEach((btn, index) => {
        btn.innerText = q.options[index];
    });
}

function selectAnswer(index) {
    if (index === quiz[currentQuestion].answer) {
        score++;
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quiz.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            `<h2>Your Score: ${score}/${quiz.length}</h2>`;
    }
}

loadQuestion();