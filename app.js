var questions = [
  {
    question: "HTML ka full form kya hai?",
    option1: "Hyper Text Markup Language",
    option2: "High Text Machine Language",
    option3: "Hyper Transfer Markup Language",
    correctAnswer: "option1"
  },
  {
    question: "HTML me sabse badi heading ka tag konsa hai?",
    option1: "<h1>",
    option2: "<h3>",
    option3: "<h6>",
    correctAnswer: "option1"
  },
  {
    question: "Image insert karne ke liye konsa tag use hota hai?",
    option1: "<img>",
    option2: "<image>",
    option3: "<pic>",
    correctAnswer: "option1"
  },
  {
    question: "CSS ka full form kya hai?",
    option1: "Creative Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Computer Style Sheets",
    correctAnswer: "option2"
  },
  {
    question: "Text ka color change karne ke liye CSS ki konsi property use hoti hai?",
    option1: "font-color",
    option2: "text-color",
    option3: "color",
    correctAnswer: "option3"
  },
  {
    question: "Background color set karne ke liye CSS ki konsi property use hoti hai?",
    option1: "background-color",
    option2: "bg-color",
    option3: "back-color",
    correctAnswer: "option1"
  },
  {
    question: "Link banane ke liye HTML me konsa tag use hota hai?",
    option1: "<a>",
    option2: "<link>",
    option3: "<href>",
    correctAnswer: "option1"
  },
  {
    question: "External CSS file ko HTML se connect karne ke liye konsa tag use hota hai?",
    option1: "<style>",
    option2: "<css>",
    option3: "<link>",
    correctAnswer: "option3"
  },
  {
    question: "HTML me line break dene ke liye konsa tag use hota hai?",
    option1: "<br>",
    option2: "<lb>",
    option3: "<break>",
    correctAnswer: "option1"
  },
  {
    question: "CSS me text ko center align karne ke liye kya likhte hain?",
    option1: "align: center",
    option2: "text-align: center",
    option3: "center-text: true",
    correctAnswer: "option2"
  }
];

var ques = document.getElementById("ques");
var opt1 = document.getElementById("opt1");
var opt2 = document.getElementById("opt2");
var opt3 = document.getElementById("opt3");
var btn = document.getElementById("btn");
var timer = document.getElementById("timer");

var index = 0;
var score = 0;

var min = 0;
var sec = 10;
var intervel;

function startTimer() {
    clearInterval(intervel);

    min = 0;
    sec = 10;

    intervel = setInterval(function () {
        timer.innerHTML = `${min}:${sec}`;
        sec--;

        if (sec < 0) {
            nextquestion();
        }
    }, 1000);
}

function loadQuestion() {

    if (index >= questions.length) {
        clearInterval(intervel);

        alert(
            "Your Percentage is : " +
            ((score / questions.length) * 100).toFixed(2) + "%"
        );
        return;
    }

    ques.innerText = questions[index].question;
    opt1.innerText = questions[index].option1;
    opt2.innerText = questions[index].option2;
    opt3.innerText = questions[index].option3;

    btn.disabled = true;
}

function nextquestion() {

    var getoption = document.getElementsByName("option");

    for (var i = 0; i < getoption.length; i++) {

        if (getoption[i].checked) {

            var selectedvalue = getoption[i].value;
            var correctoption = questions[index].correctAnswer;

            if ("option" + selectedvalue == correctoption) {
                score++;
            }
        }

        getoption[i].checked = false;
    }

    index++;

    loadQuestion();
    startTimer();
}

function clicked() {
    btn.disabled = false;
}

// START QUIZ
loadQuestion();
startTimer();