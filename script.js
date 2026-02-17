const board = document.querySelector('.board');
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("high-score");
const timeEl = document.getElementById("time");

const blockSize = 50;

let cols;
let rows;

const blocks = {};


//GAME VARIABLES

let snake = [];
let direction = "right";
let food = null;

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;

let seconds = 0;

let gameLoop = null;
let timerLoop = null;

let gameRunning = false;

//CREATE BOARD

function createBoard() {

    board.innerHTML = "";

    cols = Math.floor(board.clientWidth / blockSize);
    rows = Math.floor(board.clientHeight / blockSize);

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {

            const block = document.createElement("div");
            block.classList.add("block");

            board.appendChild(block);

            blocks[`${row}-${col}`] = block;
        }
    }

}
//TIMER

function startTimer() {

    clearInterval(timerLoop);

    timerLoop = setInterval(() => {

        if (!gameRunning) return;

        seconds++;

        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;

        timeEl.innerText =
            `${String(mins).padStart(2, "0")}-${String(secs).padStart(2, "0")}`;

    }, 1000);

}
//FOOD

function generateFood() {

    let x, y;

    do {
        x = Math.floor(Math.random() * rows);
        y = Math.floor(Math.random() * cols);
    }
    while (snake.some(seg => seg.x === x && seg.y === y));

    food = { x, y };

}

//RENDER

function render() {

    Object.values(blocks).forEach(block => {
        block.classList.remove("fill");
        block.style.backgroundColor = "";
    });

    // draw snake
    snake.forEach((segment, index) => {

        const key = `${segment.x}-${segment.y}`;

        if (blocks[key]) {

            blocks[key].classList.add("fill");

            if (index === 0)
                blocks[key].style.backgroundColor = "#00ff88";

        }

    });

    // draw food
    if (food) {

        const key = `${food.x}-${food.y}`;

        if (blocks[key])
            blocks[key].style.backgroundColor = "red";

    }

}


// MOVE

function move() {

    if (!gameRunning) return;

    const head = snake[0];

    let newHead;

    if (direction === "left")
        newHead = { x: head.x, y: head.y - 1 };

    else if (direction === "right")
        newHead = { x: head.x, y: head.y + 1 };

    else if (direction === "up")
        newHead = { x: head.x - 1, y: head.y };

    else if (direction === "down")
        newHead = { x: head.x + 1, y: head.y };


    // WALL COLLISION
    if (
        newHead.x < 0 ||
        newHead.y < 0 ||
        newHead.x >= rows ||
        newHead.y >= cols
    ) {
        gameOver();
        return;
    }
    // SELF COLLISION
    if (snake.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
        gameOver();
        return;
    }
    // FOOD COLLISION
    if (food &&
        newHead.x === food.x &&
        newHead.y === food.y) {

        snake.unshift(newHead);

        score += 10;

        scoreEl.innerText = score;

        if (score > highScore) {

            highScore = score;

            localStorage.setItem("highScore", highScore);

            highScoreEl.innerText = highScore;
        }

        generateFood();

    }
    else {

        snake.unshift(newHead);

        snake.pop();

    }

    render();
}
//GAME OVER

function gameOver() {

    gameRunning = false;

    clearInterval(gameLoop);
    clearInterval(timerLoop);

    alert("Game Over");
}

//START GAME

function startGame() {

    gameRunning = true;

    snake = [
        { x: 1, y: 5 },
        { x: 1, y: 4 },
        { x: 1, y: 3 }
    ];

    direction = "right";

    score = 0;
    seconds = 0;

    scoreEl.innerText = score;
    highScoreEl.innerText = highScore;
    timeEl.innerText = "00-00";

    generateFood();

    clearInterval(gameLoop);
    clearInterval(timerLoop);

    gameLoop = setInterval(move, 300);
    startTimer();
    render();
}
//RESTART

function restartGame() {
    startGame();
}
//KEYBOARD

document.addEventListener("keydown", (e) => {

    if (!gameRunning) return;

    if (e.key === "ArrowLeft" && direction !== "right")
        direction = "left";

    else if (e.key === "ArrowRight" && direction !== "left")
        direction = "right";

    else if (e.key === "ArrowUp" && direction !== "down")
        direction = "up";

    else if (e.key === "ArrowDown" && direction !== "up")
        direction = "down";

});


// ================= INIT =================

window.onload = () => {

    createBoard();

    startGame();

};
