const lifestyleForm = document.getElementById("lifestyle-form");
const saveMessage = document.getElementById("save-message");

// Load previously saved answers when the page opens
function loadAnswers() {

    const savedAnswers = localStorage.getItem("lifestyleAnswers");

    if (savedAnswers) {

        const answers = JSON.parse(savedAnswers);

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

// Save the answers when the form is submitted
lifestyleForm.addEventListener("submit", function(event) {

    event.preventDefault();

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

    localStorage.setItem("lifestyleAnswers", JSON.stringify(answers));

    saveMessage.textContent = "Your answers have been saved!";

});

// Load answers when the page opens
loadAnswers();