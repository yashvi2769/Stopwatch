let timer;
let isRunning = false;
let time = 0;

const clockDisplay = document.getElementById('MyClockDisplay');
const startStopButton = document.getElementById('startStopButton');
const resetButton = document.getElementById('resetButton');

startStopButton.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timer);
        startStopButton.textContent = 'Start';
    } else {
        timer = setInterval(updateTime, 10);
        startStopButton.textContent = 'Stop';
    }
    isRunning = !isRunning;
});

resetButton.addEventListener('click', () => {
    clearInterval(timer);
    isRunning = false;
    time = 0;
    clockDisplay.textContent = formatTime(time);
    startStopButton.textContent = 'Start';
});

function updateTime() {
    time += 10;
    clockDisplay.textContent = formatTime(time);
}

function formatTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor(ms % 1000);
    return `${padZero(minutes)}:${padZero(seconds)}:${padZero(milliseconds)}`;
}

function padZero(num, length = 2) {
    return num.toString().padStart(length, '0');
}