const questions = [
  {
    question: "Which keyword is used to declare a variable in modern JavaScript?",
    answers: [
      { text: "var", correct: false },
      { text: "int", correct: false },
      { text: "let", correct: true }
    ]
  },
  {
    question: "HTML stands for?",
    answers: [
      { text: "Hyper text markup language", correct: true },
      { text: "Higher text market language", correct: false },
      { text: "high technology making language", correct: false }
    ]
  },
  {
    question: "Which CSS property controls the text size?",
    answers: [
      { text: "font-size", correct: true },
      { text: "text-style", correct: false },
      { text: "font-weight", correct: false }
    ]
  },
  {
    question: "Which language is used to style a website?",
    answers: [
      { text: "Javascript", correct: false },
      { text: "CSS", correct: true },
      { text: "All of the above", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("ans-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let scoreSaved = false;

function requireAuth(){
    firebase.auth().onAuthStateChanged(user => {
        if (!user){
            window.location.href = "login.html";
        }
    });
}

requireAuth();

function saveScore(){
    try {
        const user = firebase.auth().currentUser;
        const payload = {
            score: score,
            total: questions.length,
            createdAt: Date.now()
        };

        if (user){
            payload.uid = user.uid;
            payload.email = user.email || null;
            return firebase.database()
                .ref(`users/${user.uid}/scores`)
                .push(payload);
        }

        return firebase.database().ref("scores").push(payload);
    } catch (error){
        console.error("Score save failed:", error);
    }
}

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    scoreSaved = false;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click" , selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while (answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else{
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;

    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
    if (!scoreSaved){
        scoreSaved = true;
        saveScore();
    }
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else{
        showScore();
    }
}

nextButton.addEventListener("click" , ()=> {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else{
        startQuiz();
    }
});
startQuiz()