let minutesEl = document.getElementById("minutes");
let secondsEl = document.getElementById("seconds");
let millisecondsEl = document.getElementById("milliseconds");

let startbtn = document.getElementById("startbtn");
let stopbtn = document.getElementById("stopbtn");
let pausebtn = document.getElementById("pausebtn");
let resetbtn = document.getElementById("resetbtn");

startbtn.addEventListener('click', starttimer);
stopbtn.addEventListener('click', stoptimer);
pausebtn.addEventListener('click', pausetimer);
resetbtn.addEventListener('click', resettimer);


let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timer = null;
let isRunning = false;

function updateDisplay() {
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');
    millisecondsEl.textContent = milliseconds.toString().padStart(2, '0');
}

function starttimer() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            milliseconds++;
            if (milliseconds === 100) {
                milliseconds = 0;
                seconds++;
            }
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            updateDisplay();
        }, 10);
    }
}

function stoptimer() {
    clearInterval(timer);
    isRunning = false;
    let lapTime = `${minutes.toString().padStart(2, '0')} : ${seconds.toString().padStart(2, '0')} : ${milliseconds.toString().padStart(2, '0')}`;
    let li = document.createElement("li");
    li.textContent = "Lap: " + lapTime;
    document.getElementById("lap-list").appendChild(li);
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    updateDisplay();
}

function pausetimer() {
    clearInterval(timer);
    isRunning = false;
}

function resettimer() {
    clearInterval(timer);
    isRunning = false;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    updateDisplay();
}

