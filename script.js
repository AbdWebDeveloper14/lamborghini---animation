const scene = document.querySelector('.scene');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const speedRange = document.getElementById('speedRange');
const speedVal = document.getElementById('speedVal');
const carImg = document.getElementById('car');

let isRunning = false;

function setSpeed(multiplier) {
  const base = 8;
  const duration = base / multiplier;
  document.documentElement.style.setProperty('--speed', duration + 's');
  speedVal.textContent = multiplier.toFixed(2) + 'x';
}

// Start/Stop all animations
function setAnimationState(state) {
  document.querySelectorAll('.city-layer, .lane-markers, .car-wrapper, .neon-underglow, #car')
    .forEach(el => el.style.animationPlayState = state);
}

// Start
startBtn.addEventListener('click', () => {
  setAnimationState('running');
  isRunning = true;
});

// Stop
stopBtn.addEventListener('click', () => {
  setAnimationState('paused');
  isRunning = false;
});

// Speed range control
speedRange.addEventListener('input', (e) => {
  setSpeed(parseFloat(e.target.value));
});

// Initial speed
setSpeed(parseFloat(speedRange.value));

// Keyboard nudges
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') flashNudge(1.5);
  else if (e.key === 'ArrowLeft') flashNudge(0.7);
});

function flashNudge(mult) {
  const prev = parseFloat(speedRange.value);
  setSpeed(prev * mult);
  setTimeout(() => setSpeed(prev), 300);
}

// Click car toggle
carImg.addEventListener('click', () => {
  if (isRunning) stopBtn.click(); else startBtn.click();
});

// Start paused
setAnimationState('paused');
