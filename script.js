let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

function updateDisplay() {

let time = elapsedTime;

let hours = Math.floor(time / 3600000);
let minutes = Math.floor((time % 3600000) / 60000);
let seconds = Math.floor((time % 60000) / 1000);
let milliseconds = time % 1000;

document.getElementById("display").textContent =
String(hours).padStart(2,'0') + ":" +
String(minutes).padStart(2,'0') + ":" +
String(seconds).padStart(2,'0') + "." +
String(milliseconds).padStart(3,'0');
}

function startTimer(){

if(running) return;

running = true;

startTime = Date.now() - elapsedTime;

timerInterval = setInterval(() => {

elapsedTime = Date.now() - startTime;
updateDisplay();

},10);
}

function pauseTimer(){

running = false;
clearInterval(timerInterval);

}

function resetTimer(){

running = false;
clearInterval(timerInterval);

elapsedTime = 0;

updateDisplay();

document.getElementById("laps").innerHTML = "";
}

function lapTime(){

if(!running) return;

let lap = document.createElement("li");

lap.textContent =
"Lap " +
(document.querySelectorAll("#laps li").length + 1)
+ " : " +
document.getElementById("display").textContent;

document.getElementById("laps").prepend(lap);
}

updateDisplay();