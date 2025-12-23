const arena = document.getElementById("arena");
const orb = document.getElementById("orb");
const burst = document.getElementById("burst");

const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const msgEl = document.getElementById("msg");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

let score = 0;
let best = Number(localStorage.getItem("neonBest") || 0);
let timeLeft = 30;
let running = false;
let timerId = null;

bestEl.textContent = best;

function rand(min, max){ return Math.floor(Math.random() * (max - min + 1)) + min; }

function placeOrb(){
  const rect = arena.getBoundingClientRect();
  // keep orb fully inside arena
  const pad = 40;
  const x = rand(pad, rect.width - pad);
  const y = rand(pad, rect.height - pad);

  orb.style.left = `${x}px`;
  orb.style.top = `${y}px`;
}

function showBurst(x, y){
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;
  burst.classList.remove("show");
  // reflow to restart animation
  void burst.offsetWidth;
  burst.classList.add("show");
}

function tick(){
  timeLeft -= 1;
  timeEl.textContent = timeLeft;

  if (timeLeft <= 0){
    endGame();
  }
}

function startGame(){
  if (running) return;

  running = true;
  score = 0;
  timeLeft = 30;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;

  msgEl.textContent = "Go!";
  startBtn.textContent = "Running…";
  startBtn.disabled = true;

  orb.style.display = "block";
  placeOrb();

  clearInterval(timerId);
  timerId = setInterval(tick, 1000);
}

function endGame(){
  running = false;
  clearInterval(timerId);

  orb.style.display = "none";
  startBtn.disabled = false;
  startBtn.textContent = "Start";

  if (score > best){
    best = score;
    localStorage.setItem("neonBest", best);
    bestEl.textContent = best;
    msgEl.textContent = `Time! New best: ${best} 🔥`;
  } else {
    msgEl.textContent = `Time! Final score: ${score}`;
  }
}

function resetAll(){
  running = false;
  clearInterval(timerId);

  score = 0;
  timeLeft = 30;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;

  orb.style.display = "none";
  startBtn.disabled = false;
  startBtn.textContent = "Start";
  msgEl.textContent = "Ready when you are.";
}

orb.addEventListener("click", (e) => {
  if (!running) return;

  score += 1;
  scoreEl.textContent = score;

  // burst at click position (relative to arena)
  const arenaRect = arena.getBoundingClientRect();
  const x = e.clientX - arenaRect.left;
  const y = e.clientY - arenaRect.top;
  showBurst(x, y);

  placeOrb();
});

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetAll);

resetAll();
