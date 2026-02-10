const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");

let score = 0;
let timeLeft = 30;
let gameInterval;
let timer;

document.addEventListener("mousemove", movePlayer);
document.addEventListener("touchmove", moveTouch);

function movePlayer(e) {
  let x = e.clientX - game.offsetLeft - 30;
  if (x > 0 && x < 240) player.style.left = x + "px";
}

function moveTouch(e) {
  let x = e.touches[0].clientX - game.offsetLeft - 30;
  if (x > 0 && x < 240) player.style.left = x + "px";
}

function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * 280 + "px";
  star.style.top = "0px";
  game.appendChild(star);

  let fall = setInterval(() => {
    let top = star.offsetTop + 5;
    star.style.top = top + "px";

    if (top > 360) {
      star.remove();
      clearInterval(fall);
    }

    if (
      top > 330 &&
      star.offsetLeft > player.offsetLeft &&
      star.offsetLeft < player.offsetLeft + 60
    ) {
      score++;
      scoreText.textContent = score;
      star.remove();
      clearInterval(fall);
    }
  }, 20);
}

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreText.textContent = score;
  timeText.textContent = timeLeft;

  gameInterval = setInterval(createStar, 800);

  timer = setInterval(() => {
    timeLeft--;
    timeText.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(gameInterval);
      clearInterval(timer);
      alert("Game Over! Your score: " + score);
    }
  }, 1000);
}
