const openPopupButton = document.getElementById("open-water-popup");
const closePopupButton = document.getElementById("close-water-popup");
const waterPopup = document.getElementById("water-popup");

const waterInput = document.getElementById("water-amount");
const waterTotalDisplay = document.getElementById("water-total");
const waterMessage = document.getElementById("water-message");

let waterTotal = 0;
const waterTarget = 10;

openPopupButton.addEventListener("click", () => {
    waterPopup.classList.add("active");
});

closePopupButton.addEventListener("click", () => {

    const amount = Number(waterInput.value);

    
if (!Number.isInteger(amount) || amount <= 0 || amount > 30) {
    alert("Please enter a whole number between 1 and 30 glasses.");
    return;
}

if (waterTotal + amount > 30) {
    alert("Your recorded daily total cannot exceed 30 glasses.");
    return;
}

    waterTotal += amount;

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

    waterInput.value = "";
    waterPopup.classList.remove("active");

});
