const aimsForm = document.getElementById("aims-form");

const waterInput = document.getElementById("water-input");
const sleepInput = document.getElementById("sleep-input");
const exerciseInput = document.getElementById("exercise-input");

const waterDisplay = document.getElementById("water-display");
const sleepDisplay = document.getElementById("sleep-display");
const exerciseDisplay = document.getElementById("exercise-display");

const saveMessage = document.getElementById("save-message");

// Default aims
const defaultAims = {
    water: 10,
    sleep: 8,
    exercise: 45
};

// Load saved aims or use default aims
let savedAims = JSON.parse(localStorage.getItem("lifestyleAims")) || defaultAims;

// Display the aims
function displayAims() {

    waterDisplay.textContent = savedAims.water;
    sleepDisplay.textContent = savedAims.sleep;
    exerciseDisplay.textContent = savedAims.exercise;

    waterInput.value = savedAims.water;
    sleepInput.value = savedAims.sleep;
    exerciseInput.value = savedAims.exercise;

}

// Save manually changed aims
aimsForm.addEventListener("submit", (event) => {

    event.preventDefault();

    savedAims = {
        water: Number(waterInput.value),
        sleep: Number(sleepInput.value),
        exercise: Number(exerciseInput.value)
    };

    // Save aims in localStorage
    localStorage.setItem("lifestyleAims", JSON.stringify(savedAims));

    // Update displayed aims
    displayAims();

    saveMessage.textContent = "Your aims have been saved!";

});

// Display saved aims when the page loads
displayAims();