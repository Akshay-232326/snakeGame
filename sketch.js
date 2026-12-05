const r = require("raylib");

const { drawSnake, updateDirection, checkCollision, eatFood } = require("./snake");


const setup = () => {
    const cellSize = 30;
    const cellCount = 25;

    const FPS = 5;

    const food = {
        x: Math.floor(r.GetRandomValue(0, cellCount)),
        y: Math.floor(r.GetRandomValue(0, cellCount)),
        color: r.WHITE,
    }

    const snake = {
        x: [8, 7, 6, 5],
        y: [8, 8, 8, 8],
        direction: { x: 1, y: 0 },
        score: 0,
        color: r.RED,
    }

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(cellSize * cellCount, cellSize * cellCount, "Retro Snake");
    r.SetTargetFPS(FPS);

    return { cellCount, cellSize, food, snake };
}

const drawFood = (food, cellSize) => {
    r.DrawRectangle(food.x * cellSize, food.y * cellSize, cellSize, cellSize, food.color);
}

const drawScore = snake => {
    r.DrawText("Score : " + snake.score, 500, 30, 30, r.BLACK);
}

const update = (world) => {
    const { snake, food, cellCount } = world;

    if (checkCollision(snake, cellCount)) return;

    eatFood(snake, food, cellCount);

    updateDirection(snake.direction);

    snake.x.pop();
    snake.x.unshift(snake.x[0] + snake.direction.x);

    snake.y.pop();
    snake.y.unshift(snake.y[0] + snake.direction.y);

}

const draw = (world) => {
    const { cellSize, cellCount, food, snake } = world;
    r.BeginDrawing();
    r.ClearBackground(r.GREEN);

    drawFood(food, cellSize);
    drawSnake(snake, cellSize);
    drawScore(snake);

    if (checkCollision(snake, cellCount)) {
        r.DrawText("GAME OVER", 300, 300, 40, r.RED);
    }

    r.EndDrawing();
}

const running = () => {
    return !r.WindowShouldClose();
}

const teardown = () => {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};

