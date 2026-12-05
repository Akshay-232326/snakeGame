const r = require("raylib");

const drawSnake = (snake, cellSize) => {
    const { x, y, color } = snake;

    for (let i = 0; i < x.length; i++) {
        r.DrawRectangle(x[i] * cellSize, y[i] * cellSize, cellSize, cellSize, color);
    }

}

const checkCollision = (snake, cellCount) => {
    if (snake.x[0] === cellCount ||
        snake.x[0] === -1 ||
        snake.y[0] === cellCount ||
        snake.y[0] === -1
    ) {
        return true;
    }

    for (let i = 1; i < snake.x.length; i++) {
        if (snake.x[0] === snake.x[i] &&
            snake.y[0] === snake.y[i]
        ) {
            return true;
        }
    }

    return false;
}

const updateDirection = (direction) => {
    if (r.IsKeyPressed(r.KEY_RIGHT) && direction.x !== -1) {
        direction.x = 1;
        direction.y = 0;
    }

    if (r.IsKeyPressed(r.KEY_LEFT) && direction.x !== 1) {
        direction.x = -1;
        direction.y = 0;
    }

    if (r.IsKeyPressed(r.KEY_UP) && direction.y !== 1) {
        direction.x = 0;
        direction.y = -1;
    }

    if (r.IsKeyPressed(r.KEY_DOWN) && direction.y !== -1) {
        direction.x = 0;
        direction.y = 1;
    }

}

const increaseSnakeSize = (snake) => {
    snake.x.push(snake.x.at(-1) + 1);
    snake.y.push(snake.y.at(-1) + 1);
}

const eatFood = (snake, food, cellCount) => {
    if (food.x === snake.x[0] && food.y === snake.y[0]) {

        food.x = Math.floor(r.GetRandomValue(0, cellCount - 1));
        food.y = Math.floor(r.GetRandomValue(0, cellCount - 1));

        snake.score++;

        increaseSnakeSize(snake);
    }
}


module.exports = {
    drawSnake,
    updateDirection,
    increaseSnakeSize,
    checkCollision,
    eatFood,
}