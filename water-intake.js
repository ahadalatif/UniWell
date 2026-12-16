const openPopupButton = document.getElementById("open-water-popup");
const closePopupButton = document.getElementById("close-water-popup");
const waterPopup = document.getElementById("water-popup");

const waterInput = document.getElementById("water-amount");
const waterTotalDisplay = document.getElementById("water-total");
const waterMessage = document.getElementById("water-message");

const waterTarget = 10;
const today = new Date().toLocaleDateString();

let waterTotal = 0;

const savedWater = JSON.parse(localStorage.getItem("waterData"));

if (savedWater && savedWater.date === today) {
    waterTotal = savedWater.total;
}

    
if (!Number.isInteger(amount) || amount <= 0 || amount > 30) {
    alert("Please enter a whole number between 1 and 30 glasses.");
    return;
}

if (waterTotal + amount > 30) {
    alert("Your recorded daily total cannot exceed 30 glasses.");
    return;
}

    waterTotal += amount;
function updateWaterDisplay() {

    waterTotalDisplay.textContent = `${waterTotal} Glasses`;

    const remaining = waterTarget - waterTotal;

    if (remaining > 0) {

        waterMessage.textContent =
    `You have ${remaining} more glasses of water to drink today.`;

waterMessage.appendChild(document.createElement("br"));
waterMessage.appendChild(document.createTextNode("Keep it up!"));

    } else {
        waterMessage.textContent =
            "You've reached your daily water target! Well done!";
    }
}

updateWaterDisplay();

openPopupButton.addEventListener("click", () => {
    waterPopup.classList.add("active");
});

closePopupButton.addEventListener("click", () => {

    const amount = Number(waterInput.value);

    if (!Number.isInteger(amount) || amount <= 0) {
        alert("Please enter a valid number of glasses.");
        return;
    }

    waterTotal += amount;

    localStorage.setItem("waterData", JSON.stringify({
        date: today,
        total: waterTotal
    }));

    updateWaterDisplay();

    waterInput.value = "";
    waterPopup.classList.remove("active");

});
