const today = new Date().toLocaleDateString();

const savedWater = JSON.parse(localStorage.getItem("waterData"));
const savedSleep = JSON.parse(localStorage.getItem("sleepData"));
const savedExercise = JSON.parse(localStorage.getItem("exerciseData"));

let waterTotal = 0;
let sleepTotal = 0;
let exerciseTotal = 18;

if (savedWater && savedWater.date === today) {
    waterTotal = savedWater.total;
}

if (savedSleep && savedSleep.date === today) {
    sleepTotal = savedSleep.total;
}

if (savedExercise && savedExercise.date === today) {
    exerciseTotal = savedExercise.total;
}

document.getElementById("water-habit").textContent =
    `${waterTotal} Glasses out of 10`;

document.getElementById("sleep-habit").textContent =
    `${Math.floor(sleepTotal / 60)} Hours and ${sleepTotal % 60} Minutes out of 8 Hours`;

document.getElementById("exercise-habit").textContent =
    `${exerciseTotal} Minutes out of 45 Minutes`;

document.getElementById("water-progress").style.width =
    `${Math.min(waterTotal / 10 * 100, 100)}%`;

document.getElementById("sleep-progress").style.width =
    `${Math.min(sleepTotal / 480 * 100, 100)}%`;

document.getElementById("exercise-progress").style.width =
    `${Math.min(exerciseTotal / 45 * 100, 100)}%`;