import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const aimsForm = document.getElementById("aims-form");

const waterInput = document.getElementById("water-input");
const sleepInput = document.getElementById("sleep-input");
const exerciseInput = document.getElementById("exercise-input");

const waterDisplay = document.getElementById("water-display");
const sleepDisplay = document.getElementById("sleep-display");
const exerciseDisplay = document.getElementById("exercise-display");

const saveMessage = document.getElementById("save-message");
const submitButton = aimsForm.querySelector('[type="submit"]');

const defaultAims = {
    water: 10,
    sleep: 8,
    exercise: 45
};

let currentUser = null;
let savedAims = { ...defaultAims };

submitButton.disabled = true;

// Display the student's lifestyle goals
function displayAims() {
    waterDisplay.textContent = savedAims.water;
    sleepDisplay.textContent = savedAims.sleep;
    exerciseDisplay.textContent = savedAims.exercise;

    waterInput.value = savedAims.water;
    sleepInput.value = savedAims.sleep;
    exerciseInput.value = savedAims.exercise;
}

// Validate lifestyle goal values
function validAims(aims) {
    return Number.isInteger(aims.water)
        && aims.water >= 1
        && aims.water <= 30

        && Number.isFinite(aims.sleep)
        && aims.sleep >= 1
        && aims.sleep <= 24

        && Number.isInteger(aims.exercise)
        && aims.exercise >= 0
        && aims.exercise <= 1440;
}

// Load goals belonging to the authenticated student
async function loadAims(user) {
    try {
        const aimsRef = doc(
            db,
            "users",
            user.uid,
            "lifestyle",
            "aims"
        );

        const snapshot = await getDoc(aimsRef);

        if (auth.currentUser?.uid !== user.uid) {
            return;
        }

        if (snapshot.exists()) {
            const data = snapshot.data();

            if (!validAims(data)) {
                saveMessage.textContent =
                    "Unable to load saved lifestyle goals.";
                return;
            }

            savedAims = data;
        }

        displayAims();
        submitButton.disabled = false;

    } catch (error) {
        if (auth.currentUser?.uid === user.uid) {
            saveMessage.textContent =
                "Unable to load your aims. Please try again.";
        }
    }
}

// Verify authentication before accessing personal goals
onAuthStateChanged(auth, async (user) => {
    currentUser = user;

    submitButton.disabled = true;
    saveMessage.textContent = "";

    savedAims = { ...defaultAims };
    displayAims();

    if (!user) {
        window.location.replace("login.html");
        return;
    }

    await loadAims(user);
});

// Validate and securely save lifestyle goals
aimsForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!currentUser ||
        auth.currentUser?.uid !== currentUser.uid) {
        window.location.replace("login.html");
        return;
    }

    if (
        waterInput.value.trim() === "" ||
        sleepInput.value.trim() === "" ||
        exerciseInput.value.trim() === ""
    ) {
        saveMessage.textContent =
            "Please complete all lifestyle goals.";
        return;
    }

    const newAims = {
        water: Number(waterInput.value),
        sleep: Number(sleepInput.value),
        exercise: Number(exerciseInput.value)
    };

    if (!validAims(newAims)) {
        saveMessage.textContent =
            "Please enter valid water, sleep and exercise goals.";
        return;
    }

    const user = currentUser;

    submitButton.disabled = true;
    saveMessage.textContent = "Saving your aims...";

    try {
        const aimsRef = doc(
            db,
            "users",
            user.uid,
            "lifestyle",
            "aims"
        );

        await setDoc(aimsRef, newAims);

        if (auth.currentUser?.uid === user.uid) {
            savedAims = newAims;

            displayAims();

            saveMessage.textContent =
                "Your aims have been saved!";
        }

    } catch (error) {
        if (auth.currentUser?.uid === user.uid) {
            saveMessage.textContent =
                "Unable to save your aims. Please try again.";
        }

    } finally {
        if (auth.currentUser?.uid === user.uid) {
            submitButton.disabled = false;
        }
    }
});
