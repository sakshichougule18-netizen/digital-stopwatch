/* ==========================================
   DIGITAL CLOCK
========================================== */

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").innerHTML =
        `${hours}:${minutes}:${seconds}`;

    document.getElementById("ampm").innerHTML = ampm;

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-US", options);

}

updateClock();

setInterval(updateClock, 1000);


/* ==========================================
   STOPWATCH
========================================== */

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(time){

    const milliseconds = Math.floor((time % 1000) / 10);
    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor((time / 60000) % 60);
    const hours = Math.floor(time / 3600000);

    return (
        String(hours).padStart(2,"0") + ":" +
        String(minutes).padStart(2,"0") + ":" +
        String(seconds).padStart(2,"0") + "." +
        String(milliseconds).padStart(2,"0")
    );

}

function updateStopwatch(){

    elapsedTime = Date.now() - startTime;

    display.innerHTML = formatTime(elapsedTime);

}


/* ==========================================
   START BUTTON
========================================== */

document.getElementById("start").addEventListener("click",()=>{

    if(timerInterval!==null) return;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(updateStopwatch,10);

});


/* ==========================================
   STOP BUTTON
========================================== */

document.getElementById("stop").addEventListener("click",()=>{

    clearInterval(timerInterval);

    timerInterval = null;

});


/* ==========================================
   RESET BUTTON
========================================== */

document.getElementById("reset").addEventListener("click",()=>{

    clearInterval(timerInterval);

    timerInterval = null;

    elapsedTime = 0;

    display.innerHTML = "00:00:00.00";

    laps.innerHTML = "";

});


/* ==========================================
   LAP BUTTON
========================================== */

document.getElementById("lap").addEventListener("click",()=>{

    if(elapsedTime===0) return;

    const li = document.createElement("li");

    li.innerHTML =
        `Lap ${laps.children.length + 1} - ${formatTime(elapsedTime)}`;

    laps.prepend(li);

});


/* ==========================================
   PAGE LOADED
========================================== */

window.addEventListener("load",()=>{

    console.log("Digital Clock & Stopwatch Loaded Successfully!");

});