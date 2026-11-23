
const dailyGoal = 2000;
let waterIntake = 0;

const progressText = document.getElementById("water-progress");
const messageText = document.getElementById("water-message");
const addButton = document.getElementById("add-water");
const resetButton = document.getElementById("reset-water");

function updateProgress() {
    progressText.textContent =
        waterIntake + " / " + dailyGoal + " ml";

    if (waterIntake >= dailyGoal) {
        messageText.textContent =
            "Congratulations! You reached your daily goal!";
    } else {
        messageText.textContent =
            "Keep going! Every glass counts.";
    }
}

addButton.addEventListener("click", function () {
    waterIntake += 250;
    updateProgress();
});

resetButton.addEventListener("click", function () {
    waterIntake = 0;
    updateProgress();
});

updateProgress();
