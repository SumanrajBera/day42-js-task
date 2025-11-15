const iplQuestions = [
    {
        question: "Which IPL team is also known as the Men in Yellow?",
        answer: "Chennai Super Kings",
        nickname: "CSK",
        fact: "CSK has one of the highest win percentages in IPL history."
    },
    {
        question: "Which team is co-owned by Bollywood star Shah Rukh Khan?",
        answer: "Kolkata Knight Riders",
        nickname: "KKR",
        fact: "KKR won the IPL trophy in 2012 and 2014."
    },
    {
        question: "Which team is famously called the Royal Challengers?",
        answer: "Royal Challengers Bangalore",
        nickname: "RCB",
        fact: "RCB has never won an IPL title but holds the record for highest team total: 263/5."
    },
    {
        question: "Which IPL team has a lion as its logo and plays at Wankhede Stadium?",
        answer: "Mumbai Indians",
        nickname: "MI",
        fact: "Mumbai Indians have won the IPL title five times."
    },
    {
        question: "Which team is based in the pink city Jaipur?",
        answer: "Rajasthan Royals",
        nickname: "RR",
        fact: "RR won the inaugural IPL season in 2008 under Shane Warne."
    },
    {
        question: "Which IPL team represents India’s capital city?",
        answer: "Delhi Capitals",
        nickname: "DC",
        fact: "DC was earlier known as Delhi Daredevils."
    },
    {
        question: "Which team is known as the Orange Army?",
        answer: "Sunrisers Hyderabad",
        nickname: "SRH",
        fact: "SRH won the IPL in 2016 under David Warner’s captaincy."
    },
    {
        question: "Which team joined IPL in 2022 and won the title in their debut season?",
        answer: "Gujarat Titans",
        nickname: "GT",
        fact: "GT won the IPL 2022 title under Hardik Pandya."
    },
    {
        question: "Which team was earlier known as Kings XI Punjab?",
        answer: "Punjab Kings",
        nickname: "PBKS",
        fact: "PBKS has reached the finals once, in 2014."
    },
    {
        question: "Which team represents Lucknow?",
        answer: "Lucknow Super Giants",
        nickname: "LSG",
        fact: "LSG qualified for playoffs in their debut season (2022)."
    }
];


let score = 0;
let questIndex = 0;
let timeInterval;
let time = 0;
const gamescreen = document.querySelector(".questionFormat")
let scoreBox = document.querySelector("#score span")
let timeBox = document.querySelector("#time span")

function renderStartBtn() {
    const startBtn = document.createElement("button");
    startBtn.className = "start";
    startBtn.textContent = "Start";
    gamescreen.appendChild(startBtn)
}

function renderQuestionFormat() {

    // ---------- restart-next div ----------
    const restartNextDiv = document.createElement("div");
    restartNextDiv.className = "restart-next";

    // Restart button
    const restartBtn = document.createElement("button");
    restartBtn.className = "restart";
    restartBtn.textContent = "Reset";

    // Next button
    const nextBtn = document.createElement("button");
    nextBtn.className = "next";
    nextBtn.textContent = "Next";

    // Append buttons to restart-next div
    restartNextDiv.appendChild(restartBtn);
    restartNextDiv.appendChild(nextBtn);



    // ---------- Add everything to main container ----------
    gamescreen.appendChild(restartNextDiv);
}

function renderQuestion() {
    const div = document.createElement("div")
    div.id = "question"
    // ---------- Question label ----------
    const quesLabel = document.createElement("label");
    quesLabel.setAttribute("for", "ans");
    quesLabel.id = "ques";

    // Span inside label
    const span = document.createElement("span");
    span.textContent = "Question: ";

    // Append span and question text
    let { question } = iplQuestions[questIndex]
    quesLabel.appendChild(span);
    quesLabel.append(question);

    // ---------- Input Section ----------
    const inputDiv = document.createElement("div");
    inputDiv.className = "input";

    // Input box
    const inputField = document.createElement("input");
    inputField.type = "text";
    inputField.id = "ans";
    inputField.placeholder = "Eg. CSK or Chennai Super Kings";

    // Submit button
    const submitBtn = document.createElement("button");
    submitBtn.className = "submit"
    submitBtn.textContent = "Submit";

    // Append input + submit to input div
    inputDiv.appendChild(inputField);
    inputDiv.appendChild(submitBtn);

    div.appendChild(quesLabel)
    div.appendChild(inputDiv)

    gamescreen.appendChild(div);
}

function removeQuestion() {
    let n = gamescreen.childNodes.length
    gamescreen.removeChild(gamescreen.childNodes[n - 1])
}

function renderAnswer(answer, fact) {
    // Main container
    const answerFactDiv = document.createElement("div");
    answerFactDiv.className = "answer-fact";

    // Answer div
    const answerDiv = document.createElement("div");
    answerDiv.className = "answer";
    answerDiv.textContent = `Your answer is ${answer}!`;
    if (answer === "wrong") answerDiv.style.color = "red"

    // Fact div
    const factDiv = document.createElement("div");
    factDiv.className = "fact";
    const span = document.createElement("span");
    span.textContent = "Interesting Fact About Team: "
    span.style.color = "black";
    factDiv.appendChild(span);
    factDiv.append(fact);

    // Append answer + fact
    answerFactDiv.appendChild(answerDiv);
    answerFactDiv.appendChild(factDiv);

    // Append to body (or any container you want)
    gamescreen.appendChild(answerFactDiv);
}

function renderScore(score, time) {
    // Main score container
    const scoreDiv = document.createElement("div");
    scoreDiv.className = "score";

    // Paragraph
    const p = document.createElement("p");
    p.textContent = `You scored ${score} out of 10 in ${time} seconds`;

    // Append p to score container
    scoreDiv.appendChild(p);

    // Append to body (or any other container)
    gamescreen.appendChild(scoreDiv);
}

function startTimer() {
    timeInterval = setInterval(function() {
        time++;
        timeBox.textContent = time
    }, 1000)
}

function stopTimer() {
    clearInterval(timeInterval);
    time = 0;
    timeBox.textContent = time;
}

renderStartBtn()

gamescreen.addEventListener("click", function (e) {
    if (e.target.classList.contains("start")) {
        gamescreen.innerHTML = ""
        renderQuestionFormat()
        renderQuestion()
        startTimer()
    }

    if (e.target.classList.contains("restart")) {
        gamescreen.innerHTML = ""
        score = 0;
        scoreBox.textContent = 0
        renderStartBtn()
        stopTimer()
    }

    if (e.target.classList.contains("next")) {
        removeQuestion();

        if (questIndex < iplQuestions.length - 1) {
            questIndex++;
            renderQuestion()
        } else {
            questIndex = 0;
            gamescreen.innerHTML = ""
            renderStartBtn()
            renderScore(score, time)
            stopTimer()
            scoreBox.textContent = 0;
        }
    }

    if (e.target.classList.contains("submit")) {
        let inp = document.querySelector("input").value.trim().toLowerCase();
        if (inp !== "") {
            let { answer: ans1, nickname: ans2, fact } = iplQuestions[questIndex]
            if (ans1.toLowerCase() === inp || ans2.toLowerCase() === inp) {
                score++;
                scoreBox.textContent = score;
                removeQuestion()
                renderAnswer("correct", fact)
            } else {
                removeQuestion()
                renderAnswer("wrong", fact)
            }
        }
    }
})