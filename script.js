// Select board
const board = document.querySelector('.board');

const blockSize = 50;

// Calculate rows and cols
const cols = Math.floor(board.clientWidth / blockSize);
const rows = Math.floor(board.clientHeight / blockSize);

// Store blocks in object
const blocks = {};

// Snake initial position
const snake = [
    { x: 1, y: 3 },
    { x: 1, y: 4 },
    { x: 1, y: 5 }
];

// Initial direction
let direction = "right";


// ✅ Create board
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {

        const block = document.createElement("div");
        block.classList.add("block");

        board.appendChild(block);

        // store using key
        blocks[`${row}-${col}`] = block;

        // optional debug text
        // block.innerText = `${row}-${col}`;
    }
}


// ✅ Render snake
function render() {

    // Clear all blocks
    Object.values(blocks).forEach(block => {
        block.classList.remove("fill");
    });

    // Draw snake
    snake.forEach(segment => {

        const key = `${segment.x}-${segment.y}`;

        if (blocks[key]) {
            blocks[key].classList.add("fill");
        }

    });
}


// ✅ Move snake
function move() {

    const currentHead = snake[0];
    let newHead;

    if (direction === "left") {
        newHead = { x: currentHead.x, y: currentHead.y - 1 };
    }
    else if (direction === "right") {
        newHead = { x: currentHead.x, y: currentHead.y + 1 };
    }
    else if (direction === "up") {
        newHead = { x: currentHead.x - 1, y: currentHead.y };
    }
    else if (direction === "down") {
        newHead = { x: currentHead.x + 1, y: currentHead.y };
    }

    // Wall collision check
    if (
        newHead.x < 0 ||
        newHead.y < 0 ||
        newHead.x >= rows ||
        newHead.y >= cols
    ) {
        alert("Game Over");
        clearInterval(gameLoop);
        return;
    }

    // Add new head
    snake.unshift(newHead);

    // Remove tail
    snake.pop();

    // Render snake
    render();
}


// ✅ Keyboard controls
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    }
    else if (event.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    }
    else if (event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    }
    else if (event.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    }

});


// ✅ Start game loop
const gameLoop = setInterval(move, 400);


// Initial render
render();
