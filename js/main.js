// ---------- VARIABLES ----------
let totalSeconds = 0;     // current time in seconds
let timerId = null;       // id from setInterval
let mode = "focus";       // "focus" or "break"


// ---------- ELEMENTS ----------
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const alarmSound = document.getElementById("alarmSound");


const focusInput = document.getElementById("focusInput");
const breakInput = document.getElementById("breakInput");

// ---------- FUNCTIONS ----------
function updateScreen() {
  // convert seconds to minutes and seconds
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  // always show 2 digits
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");

  // update the UI
  timeEl.textContent = `${mm}:${ss}`;
}

function tick() {
  // subtract 1 second
  totalSeconds = totalSeconds - 1;

  // when time is finished
  if (totalSeconds < 0) {
    alarmSound.play();

    if (mode === "focus") {
      // switch to break mode
      mode = "break";
      totalSeconds = Number(breakInput.value) * 60;
    } else {
      // switch to focus mode
      mode = "focus";
      totalSeconds = Number(focusInput.value) * 60;
    }
  }

  updateScreen();
}

function stopTimer() {
  // stop the interval
  clearInterval(timerId);
  timerId = null;
}

// ---------- EVENTS ----------
startBtn.addEventListener("click", () => {
  // do nothing if timer is already running
  if (timerId !== null) return;

  // start in focus mode
  mode = "focus";
  totalSeconds = Number(focusInput.value) * 60;

  // run tick() every second
  timerId = setInterval(tick, 1000);
});

pauseBtn.addEventListener("click", () => {
  // pause the timer
  stopTimer();
});

resetBtn.addEventListener("click", () => {
  // reset everything
  stopTimer();
  mode = "focus";
  totalSeconds = Number(focusInput.value) * 60;
  updateScreen();
});

// ---------- INITIAL SETUP ----------
totalSeconds = Number(focusInput.value) * 60;
updateScreen();
