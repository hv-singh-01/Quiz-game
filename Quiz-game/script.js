const questions = [
    {
        ques : "when India got independence?",
        ans : ["1947", "1948", "1950", "1952"],
        correct : "1947"
    },
    {
        ques: "What is the capital of India?",
        ans: ["New Delhi", "Mumbai", "Kolkata", "Chennai"],
        correct: "New Delhi"    
    },
    {
        ques : "What is the national animal of India?",
        ans : ["Tiger", "Lion", "Elephant", "Peacock"],
        correct : "Tiger"
    },
    {
        ques : "What is the national bird of India?",
        ans : ["Peacock", "Sparrow", "Parrot", "Eagle"],
        correct : "Peacock"
    },
    {
        ques : "What is the national flower of India?",
        ans : ["Lotus", "Rose", "Lily", "Sunflower"],
        correct : "Lotus"
    }
]


const questionElement = document.querySelector(".question h2");
const answerButtons = document.querySelectorAll(".answer");
const nextButton = document.querySelector(".sub button");
const scoreElement = document.querySelector(".score h2");

let currrentQuestionIndex = 0;
let score = 0;


function showQuestion() {
    questionElement.innerHTML = questions[currrentQuestionIndex].ques;

    for (let j = 0; j < answerButtons.length; j++) {
        answerButtons[j].innerHTML = questions[currrentQuestionIndex].ans[j];
    }
}

for (let j = 0; j < answerButtons.length; j++) {
    answerButtons[j].addEventListener("click", function() {
        if (answerButtons[j].innerHTML === questions[currrentQuestionIndex].correct) {
            alert("7 crore");
            score++;
            scoreElement.innerHTML = "Score: " + score;
            
        } else {
            alert("Padhai karo, galat jawab diya hai");
        }
    });
}
scoreElement.innerHTML = "Score: " + score;

nextButton.addEventListener("click", function() {
    currrentQuestionIndex++;
    showQuestion();
});

showQuestion();