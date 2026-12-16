const openPopupButton = document.getElementById("open-exercise-popup");
const closePopupButton = document.getElementById("close-exercise-popup");
const exercisePopup = document.getElementById("exercise-popup");

const exerciseInput = document.getElementById("exercise-amount");
const exerciseTotalDisplay = document.getElementById("exercise-total");
const exerciseMessage = document.getElementById("exercise-message");

const exerciseTarget = 45;
const today = new Date().toLocaleDateString();

let exerciseTotal = 0;

const savedExercise = JSON.parse(localStorage.getItem("exerciseData"));

if (savedExercise && savedExercise.date === today) {
    exerciseTotal = savedExercise.total;
}

function updateExerciseDisplay() {

    exerciseTotalDisplay.textContent =
        `You have had ${exerciseTotal} minutes of exercise so far today`;

    const remaining = exerciseTarget - exerciseTotal;

    if (remaining > 0) {
        exerciseMessage.textContent =
            `You have ${remaining} more minutes of exercise to hit your target today. Nearly there!`;
    } else {
        exerciseMessage.textContent =
            "You've reached your daily exercise target! Well done!";
    }
}

updateExerciseDisplay();

openPopupButton.addEventListener("click", () => {
    exercisePopup.classList.add("active");
});

closePopupButton.addEventListener("click", () => {

    const amount = Number(exerciseInput.value);

    if (!Number.isInteger(amount) || amount <= 0 || amount > 1440) {
        alert("Please enter a whole number between 1 and 1440 minutes.");
        return;
    }

    if (exerciseTotal + amount > 1440) {
        alert("Your daily exercise total cannot exceed 24 hours.");
        return;
    }

    exerciseTotal += amount;

    localStorage.setItem("exerciseData", JSON.stringify({
        date: today,
        total: exerciseTotal
    }));

    updateExerciseDisplay();

    exerciseInput.value = "";
    exercisePopup.classList.remove("active");

});