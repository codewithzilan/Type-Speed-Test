const words = [
    "developer", "javascript", "portfolio", "challenge", "project",
    "keyboard", "application", "frontend", "backend", "database",
    "algorithm", "function", "variable", "constant", "async"
];

let score = 0, time = 30, interval, startTime;

const wordEl = document.getElementById("word");
const inputEl = document.getElementById("input");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const restartBtn = document.getElementById("restartBtn");

function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

function displayWord() {
    wordEl.textContent = getRandomWord();
}

function updateScore() {
    score++;
    scoreEl.textContent = score;
}

function updateTime() {
    time--;
    timeEl.textContent = time;
    if (time <= 0) endGame();
}

function startGame() {
    score = 0;
    time = 30;
    scoreEl.textContent = score;
    timeEl.textContent = time;
    inputEl.value = "";
    inputEl.focus();
    displayWord();
    clearInterval(interval);
    startTime = Date.now();
    interval = setInterval(updateTime, 1000);
}

function endGame() {
    clearInterval(interval);
    inputEl.disabled = true;
    const minutes = (Date.now() - startTime) / 60000;
    const wpm = Math.round(score / minutes);
    wpmEl.textContent = wpm;
    alert("Game Over! Your WPM: " + wpm);
}

function restartGame() {
    inputEl.disabled = false;
    startGame();
}

inputEl.addEventListener("input", () => {
    if (inputEl.value.toLowerCase() === wordEl.textContent.toLowerCase()) {
        updateScore();
        displayWord();
        inputEl.value = "";
        inputEl.classList.add("correct");
        setTimeout(() => inputEl.classList.remove("correct"), 200);
    } else {
        inputEl.classList.add("wrong");
        setTimeout(() => inputEl.classList.remove("wrong"), 200);
    }
});

restartBtn.addEventListener("click", restartGame);

startGame();
