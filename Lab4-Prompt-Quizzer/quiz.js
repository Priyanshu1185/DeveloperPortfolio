function runQuiz() {
    let questions = [
        {
            question: "Which language is used to structure web pages?",
            answer: "html"
        },
        {
            question: "Which language is used to style web pages?",
            answer: "css"
        },
        {
            question: "Which language makes web pages interactive?",
            answer: "javascript"
        },
        {
            question: "Which symbol is used for comments in JavaScript (single line)?",
            answer: "//"
        },
        {
            question: "Which keyword is used to declare a variable that can be reassigned?",
            answer: "let"
        }
    ];

    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        let userAnswer = prompt(questions[i].question);

        if (userAnswer !== null) {
            userAnswer = userAnswer.trim().toLowerCase();

            if (userAnswer === questions[i].answer) {
                alert("Correct answer!");
                score++;
            } else {
                alert("Incorrect! Correct answer: " + questions[i].answer);
            }
        } else {
            alert("You skipped this question.");
        }
    }

    alert("Quiz completed! Your score is " + score + " out of " + questions.length);
}

runQuiz();