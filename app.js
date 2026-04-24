// Database updated to April 2026 realities
const database = {
    winners: {
        title: "IPL Champions (2008 - 2025)",
        time: 180,
        headers: ["Year", "Winning Team"],
        data: [
            { hint: "2008", answer: "Rajasthan Royals" },
            { hint: "2009", answer: "Deccan Chargers" },
            { hint: "2010", answer: "Chennai Super Kings" },
            { hint: "2011", answer: "Chennai Super Kings" },
            { hint: "2012", answer: "Kolkata Knight Riders" },
            { hint: "2013", answer: "Mumbai Indians" },
            { hint: "2014", answer: "Kolkata Knight Riders" },
            { hint: "2015", answer: "Mumbai Indians" },
            { hint: "2016", answer: "Sunrisers Hyderabad" },
            { hint: "2017", answer: "Mumbai Indians" },
            { hint: "2018", answer: "Chennai Super Kings" },
            { hint: "2019", answer: "Mumbai Indians" },
            { hint: "2020", answer: "Mumbai Indians" },
            { hint: "2021", answer: "Chennai Super Kings" },
            { hint: "2022", answer: "Gujarat Titans" },
            { hint: "2023", answer: "Chennai Super Kings" },
            { hint: "2024", answer: "Kolkata Knight Riders" },
            { hint: "2025", answer: "Royal Challengers Bengaluru" }
        ]
    },
    orangeCap: {
        title: "Orange Cap Kings",
        time: 180,
        headers: ["Year", "Player"],
        data: [
            { hint: "2022", answer: "Jos Buttler" },
            { hint: "2023", answer: "Shubman Gill" },
            { hint: "2024", answer: "Virat Kohli" },
            { hint: "2025", answer: "Sai Sudharsan" }
            // Add historical players here to expand the quiz
        ]
    },
    purpleCap: {
        title: "Purple Cap Warriors",
        time: 180,
        headers: ["Year", "Player"],
        data: [
            { hint: "2022", answer: "Yuzvendra Chahal" },
            { hint: "2023", answer: "Mohammed Shami" },
            { hint: "2024", answer: "Harshal Patel" },
            { hint: "2025", answer: "Prasidh Krishna" }
            // Add historical players here to expand the quiz
        ]
    }
};

// Check if we are on the quiz page
if (window.location.pathname.includes('quiz.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const quizId = urlParams.get('id');
    const quiz = database[quizId];

    if (!quiz) {
        document.getElementById('quiz-title').innerText = "Scroll Not Found";
    } else {
        initQuiz(quiz);
    }
}

function initQuiz(quiz) {
    document.getElementById('quiz-title').innerText = quiz.title;
    let score = 0;
    const total = quiz.data.length;
    let timeRemaining = quiz.time;
    let timerInterval = null;
    let isPlaying = false;

    // Build the UI Table
    const tableContainer = document.getElementById('table-container');
    let tableHTML = `<table class="quiz-table">
        <thead><tr><th>${quiz.headers[0]}</th><th>${quiz.headers[1]}</th></tr></thead>
        <tbody>`;
    
    quiz.data.forEach((row, index) => {
        tableHTML += `
            <tr id="row-${index}">
                <td class="hint-cell">${row.hint}</td>
                <td class="answer-cell" id="ans-${index}">Hidden</td>
            </tr>`;
    });
    tableHTML += `</tbody></table>`;
    tableContainer.innerHTML = tableHTML;

    // Update HUD
    const scoreDisplay = document.getElementById('score-display');
    const timeDisplay = document.getElementById('time-display');
    scoreDisplay.innerText = `0 / ${total}`;
    
    const updateTimeDisplay = (seconds) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        timeDisplay.innerText = `${m}:${s}`;
    };
    updateTimeDisplay(timeRemaining);

    // Gameplay logic
    const startBtn = document.getElementById('start-btn');
    const inputField = document.getElementById('guess-input');

    startBtn.addEventListener('click', () => {
        if (isPlaying) return;
        isPlaying = true;
        startBtn.style.display = 'none';
        inputField.disabled = false;
        inputField.focus();

        timerInterval = setInterval(() => {
            timeRemaining--;
            updateTimeDisplay(timeRemaining);
            if (timeRemaining <= 0) endGame();
        }, 1000);
    });

    inputField.addEventListener('input', (e) => {
        const guess = e.target.value.trim().toLowerCase();
        
        quiz.data.forEach((item, index) => {
            if (guess === item.answer.toLowerCase() && !document.getElementById(`ans-${index}`).classList.contains('revealed')) {
                // Reveal Answer
                const cell = document.getElementById(`ans-${index}`);
                cell.innerText = item.answer;
                cell.classList.add('revealed');
                
                // Update Score
                score++;
                scoreDisplay.innerText = `${score} / ${total}`;
                
                // Clear Input
                inputField.value = '';

                // Win Condition
                if (score === total) endGame(true);
            }
        });
    });

    function endGame(won = false) {
        clearInterval(timerInterval);
        inputField.disabled = true;
        isPlaying = false;
        
        if (won) {
            document.getElementById('quiz-title').innerText = "TRIAL COMPLETED: VICTORY";
            document.getElementById('quiz-title').style.color = "var(--neon-green)";
        } else {
            // Reveal missed answers
            quiz.data.forEach((item, index) => {
                const cell = document.getElementById(`ans-${index}`);
                if (!cell.classList.contains('revealed')) {
                    cell.innerText = item.answer;
                    cell.style.color = "red";
                }
            });
        }
    }
}