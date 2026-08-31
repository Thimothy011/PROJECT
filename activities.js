const quizForm = document.getElementById("quizForm");
const restartBtn = document.getElementById("restartBtn");

const scoreDisplay = document.getElementById("score");
const messageDisplay = document.getElementById("message");
const resultBox = document.getElementById("result");


/* Correct answers */

const answers = {

    q1: "b",

    q2: "c",

    q3: ["ram", "random access memory"],

    q4: "c",

    q5: [
        "monitor printer",
        "printer monitor",
        "monitor, printer",
        "printer, monitor",
        "speaker monitor",
        "monitor speaker"
    ],

    q6: [
        "html",
        "hypertext markup language"
    ],

    q7: "c",

    q8: "a",

    q9: [
        "p",
        "<p>"
    ],

    q10: "b",

    q11: [
        "css",
        "cascading style sheets"
    ],

    q12: "c",

    q13: [
        "font-family",
        "font family"
    ],

    q14: "b",

    q15: "c"

};


/* Check answers */

quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;


    /* Multiple choice answers */

    for (let i = 1; i <= 15; i++) {

        const question = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        if (!question) {
            continue;
        }


        if (typeof answers[`q${i}`] === "string") {

            if (question.value === answers[`q${i}`]) {
                score++;
            }

        }

    }


    /* Text answers */

    score += checkTextAnswer("q3");
    score += checkTextAnswer("q5");
    score += checkTextAnswer("q6");
    score += checkTextAnswer("q9");
    score += checkTextAnswer("q11");
    score += checkTextAnswer("q13");


    /* Display score */

    scoreDisplay.textContent = `${score} / 15`;

    resultBox.classList.add("show");


    /* Display message */

    if (score === 15) {

        messageDisplay.textContent =
            "🎉 Perfect score! Excellent work!";

    } else if (score >= 12) {

        messageDisplay.textContent =
            "🔥 Great job! You really know your ICT!";

    } else if (score >= 9) {

        messageDisplay.textContent =
            "👍 Good work! Review the lessons and try again.";

    } else if (score >= 6) {

        messageDisplay.textContent =
            "📚 Keep studying! You can improve your score.";

    } else {

        messageDisplay.textContent =
            "💡 Review the lessons and try the activity again.";

    }


    /* Move to result */

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* Check typed answers */

function checkTextAnswer(questionName) {

    const input = document.querySelector(
        `input[name="${questionName}"]`
    );

    if (!input) {
        return 0;
    }


    let userAnswer = input.value
        .trim()
        .toLowerCase();


    userAnswer = userAnswer
        .replace(/[.,!?]/g, "")
        .replace(/\s+/g, " ");


    const correctAnswers = answers[questionName];


    for (let answer of correctAnswers) {

        let correctAnswer = answer
            .toLowerCase()
            .replace(/[.,!?]/g, "")
            .replace(/\s+/g, " ");


        if (userAnswer === correctAnswer) {
            return 1;
        }

    }


    return 0;
}


/* Restart activity */

restartBtn.addEventListener("click", function() {

    quizForm.reset();

    scoreDisplay.textContent = "0 / 15";

    messageDisplay.textContent =
        "Answer the questions and submit your activity.";

    resultBox.classList.remove("show");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});