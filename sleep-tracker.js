const openPopupButton = document.getElementById("open-sleep-popup");
const closePopupButton = document.getElementById("close-sleep-popup");
const sleepPopup = document.getElementById("sleep-popup");

const hoursInput = document.getElementById("sleep-hours");
const minutesInput = document.getElementById("sleep-minutes");

const sleepTotalDisplay = document.getElementById("sleep-total");
const sleepMessage = document.getElementById("sleep-message");

const sleepTarget = 8 * 60;
const today = new Date().toLocaleDateString();

let totalSleepMinutes = 0;

const savedSleep = JSON.parse(localStorage.getItem("sleepData"));

if (savedSleep && savedSleep.date === today) {
    totalSleepMinutes = savedSleep.total;
}

function updateSleepDisplay() {

    const totalHours = Math.floor(totalSleepMinutes / 60);
    const totalMinutes = totalSleepMinutes % 60;

    sleepTotalDisplay.textContent =
        `${totalHours} hours and ${totalMinutes} minutes`;

    const remaining = sleepTarget - totalSleepMinutes;

    if (remaining > 0) {

        const remainingHours = Math.floor(remaining / 60);
        const remainingMinutes = remaining % 60;

        sleepMessage.textContent =
            `You need ${remainingHours} hours and ${remainingMinutes} minutes more sleep.`;

        sleepMessage.appendChild(document.createElement("br"));
        sleepMessage.appendChild(document.createTextNode("You can do it!"));

    } else {

        sleepMessage.textContent =
            "You've reached your 8-hour sleep target! Well done!";

    }
}

updateSleepDisplay();

openPopupButton.addEventListener("click", () => {
    sleepPopup.classList.add("active");
});

closePopupButton.addEventListener("click", () => {

    const hours = hoursInput.value === "" ? 0 : Number(hoursInput.value);
    const minutes = minutesInput.value === "" ? 0 : Number(minutesInput.value);

    if (
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        hours < 0 ||
        hours > 24 ||
        minutes < 0 ||
        minutes > 59 ||
        (hours === 0 && minutes === 0)
    ) {
        alert("Please enter a valid number of hours and minutes.");
        return;
    }

    const addedSleep = (hours * 60) + minutes;

    // Prevent impossible daily sleep totals
    if (totalSleepMinutes + addedSleep > 1440) {
        alert("Your daily sleep total cannot exceed 24 hours.");
        return;
    }

    totalSleepMinutes += addedSleep;

    localStorage.setItem("sleepData", JSON.stringify({
        date: today,
        total: totalSleepMinutes
    }));

    updateSleepDisplay();

    hoursInput.value = "";
    minutesInput.value = "";

    sleepPopup.classList.remove("active");

});