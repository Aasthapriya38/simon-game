let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// score
let score = 0;
let highScore = 0;
let scoreSpan = document.querySelector("#score");

// start game
document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});

// sound
function playSound(color) {
    let audio = new Audio(color + ".mp3");
    audio.play();
}

// flash
function gameFlash(btn) {
    playSound(btn.id);
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 300);
}

function userFlash(btn) {
    playSound(btn.id);
    btn.classList.add("userflash");
    setTimeout(() => btn.classList.remove("userflash"), 300);
}

// level up
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    score = level;
    scoreSpan.innerText = score;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);

    let i = 0;
    let interval = setInterval(() => {
        let color = gameSeq[i];
        let btn = document.querySelector(`#${color}`);
        gameFlash(btn);
        i++;

        if (i >= gameSeq.length) {
            clearInterval(interval);
        }
    }, 600);
}

// check
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (score > highScore) {
            highScore = score;
        }
        h2.innerText = `Game Over! Score: ${score} | High Score: ${highScore}`;

        document.body.style.backgroundColor = "red";
        setTimeout(() => {
            document.body.style.backgroundColor = "white";
        }, 200);

        reset();
    }
}

// click
function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// restart
let restartBtn = document.querySelector("#restart");
restartBtn.addEventListener("click", function () {
    reset();
    started = true;
    levelUp();
});

// reset
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}