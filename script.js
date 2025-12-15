const wordBox = document.getElementById("wordBox");
const buttons = document.querySelectorAll(".buttons button");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");

const colors = ["red", "blue", "green", "yellow"];

let score = 0;
let time = 20;
let timer;
let correctColor = "";

function randomRound() {
  const text = colors[Math.floor(Math.random() * colors.length)];
  correctColor = colors[Math.floor(Math.random() * colors.length)];

  wordBox.textContent = text.toUpperCase();
  wordBox.style.color = correctColor;
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (time === 0) return;

    if (btn.dataset.color === correctColor) {
      score++;
    } else {
      score--;
    }

    scoreEl.textContent = score;
    randomRound();
  });
});

function startGame() {
  score = 0;
  time = 20;
  scoreEl.textContent = score;
  timeEl.textContent = time;

  randomRound();
  clearInterval(timer);

  timer = setInterval(() => {
    time--;
    timeEl.textContent = time;

    if (time === 0) {
      clearInterval(timer);
      alert("Game Over! Your score: " + score);
    }
  }, 1000);
}
