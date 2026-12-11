const lifestyleForm = document.getElementById("lifestyle-form");
const saveMessage = document.getElementById("save-message");

function loadAnswers() {
    const savedAnswers = localStorage.getItem("lifestyleAnswers");

    if (savedAnswers) {

    let answers;

    // Safely process stored assessment information
    try {
        answers = JSON.parse(savedAnswers);

        if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
            throw new Error("Invalid assessment data");
        }

    } catch (error) {
        saveMessage.textContent = "Unable to load saved answers.";
        return;
    }

        document.getElementById("age").value = answers.age || "";
        document.getElementById("gender").value = answers.gender || "";
        document.getElementById("sex").value = answers.sex || "";
        document.getElementById("height").value = answers.height || "";
        document.getElementById("weight").value = answers.weight || "";
        document.getElementById("diet").value = answers.diet || "";
        document.getElementById("restrictions").value = answers.restrictions || "";
        document.getElementById("year").value = answers.year || "";
        document.getElementById("sleep").value = answers.sleep || "";
        document.getElementById("exercise").value = answers.exercise || "";
        document.getElementById("disability").value = answers.disability || "";
        document.getElementById("social").value = answers.social || "";
        document.getElementById("mental-health").value = answers.mentalHealth || "";
    }
}
lifestyleForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const age = document.getElementById("age").value.trim();
const height = document.getElementById("height").value.trim();
const weight = document.getElementById("weight").value.trim();
const sleep = document.getElementById("sleep").value.trim();

if (age !== "" && (!Number.isInteger(Number(age)) ||
    Number(age) < 1 || Number(age) > 120)) {
    saveMessage.textContent = "Please enter a valid age between 1 and 120.";
    return;
}

if (height !== "" && (!Number.isInteger(Number(height)) ||
    Number(height) < 1 || Number(height) > 250)) {
    saveMessage.textContent = "Please enter a valid height in centimetres.";
    return;
}

if (weight !== "" && (!Number.isFinite(Number(weight)) ||
    Number(weight) < 1 || Number(weight) > 500)) {
    saveMessage.textContent = "Please enter a valid weight in kilograms.";
    return;
}

if (sleep !== "" && (!Number.isFinite(Number(sleep)) ||
    Number(sleep) < 0 || Number(sleep) > 24 ||
    !Number.isInteger(Number(sleep) * 2))) {
    saveMessage.textContent = "Please enter between 0 and 24 hours of sleep in half-hour increments.";
    return;
}

// Limit free-text input lengths
const restrictions = document.getElementById("restrictions").value;
const disability = document.getElementById("disability").value;

if (restrictions.length > 500 || disability.length > 500) {
    saveMessage.textContent = "Text answers must not exceed 500 characters.";
    return;
}
   

    const answers = {

        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        sex: document.getElementById("sex").value,
        height: document.getElementById("height").value,
        weight: document.getElementById("weight").value,
        diet: document.getElementById("diet").value,
        restrictions: document.getElementById("restrictions").value,
        year: document.getElementById("year").value,
        sleep: document.getElementById("sleep").value,
        exercise: document.getElementById("exercise").value,
        disability: document.getElementById("disability").value,
        social: document.getElementById("social").value,
        mentalHealth: document.getElementById("mental-health").value
    };
try {

    localStorage.setItem("lifestyleAnswers", JSON.stringify(answers));
    saveMessage.textContent = "Your answers have been saved!";

} catch (error) {

    saveMessage.textContent = "Unable to save your answers. Please try again.";

}
    
});

loadAnswers();
