const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const exitBtn = document.getElementById('exitBtn');

const box = 20;
const canvasSize = 400;

let snake = [{x: 9 * box, y: 10 * box}];
let food = {x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box};
let score = 0;
let dir = "";

document.addEventListener("keydown", direction);

function direction(event) {
  if(event.key === "ArrowLeft" && dir !== "RIGHT") dir = "LEFT";
  else if(event.key === "ArrowUp" && dir !== "DOWN") dir = "UP";
  else if(event.key === "ArrowRight" && dir !== "LEFT") dir = "RIGHT";
  else if(event.key === "ArrowDown" && dir !== "UP") dir = "DOWN";
}

function collision(head, array) {
  for(let i=0; i<array.length; i++){
    if(head.x === array[i].x && head.y === array[i].y){
      return true;
    }
  }
  return false;
}

function draw() {
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvasSize, canvasSize);

  for(let i=0; i<snake.length; i++){
    ctx.fillStyle = (i===0) ? "green" : "darkgreen";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if(dir === "LEFT") snakeX -= box;
  if(dir === "UP") snakeY -= box;
  if(dir === "RIGHT") snakeX += box;
  if(dir === "DOWN") snakeY += box;

  if(snakeX === food.x && snakeY === food.y){
    score++;
    food = {x: Math.floor(Math.random() * 20) * box, y: Math.floor(Math.random() * 20) * box};
  } else {
    snake.pop();
  }

  const newHead = {x: snakeX, y: snakeY};

  if(snakeX < 0 || snakeY < 0 || snakeX >= canvasSize || snakeY >= canvasSize || collision(newHead, snake)){
    clearInterval(game);
    alert(`Game Over! Your score: ${score}`);
    snake = [{x: 9 * box, y: 10 * box}];
    score = 0;
    dir = "";
    startGame();
    return;
  }

  snake.unshift(newHead);
  document.getElementById('score').textContent = `Score: ${score}`;
}

function startGame() {
  game = setInterval(draw, 150);
}

startGame();

// Exit Fullscreen Button
exitBtn.addEventListener('click', () => {
  if(document.exitFullscreen) document.exitFullscreen();
});

// Double click to fullscreen
document.querySelector('.game-container').addEventListener('dblclick', () => {
  const elem = document.querySelector('.game-container');
  if(elem.requestFullscreen) elem.requestFullscreen();
});
