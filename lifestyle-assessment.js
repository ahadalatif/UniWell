import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const lifestyleForm = document.getElementById("lifestyle-form");
const saveMessage = document.getElementById("save-message");
const submitButton = lifestyleForm.querySelector('[type="submit"]');

let currentUser = null;

const fields = {
    age: "age",
    gender: "gender",
    sex: "sex",
    height: "height",
    weight: "weight",
    diet: "diet",
    restrictions: "restrictions",
    year: "year",
    sleep: "sleep",
    exercise: "exercise",
    disability: "disability",
    social: "social",
    mentalHealth: "mental-health"
};

submitButton.disabled = true;

// Load the authenticated student's assessment
async function loadAnswers(user) {
    try {
        const assessmentRef = doc(
            db,
            "users",
            user.uid,
            "lifestyle",
            "assessment"
        );

        const snapshot = await getDoc(assessmentRef);

        if (auth.currentUser?.uid !== user.uid) {
            return;
        }

        if (snapshot.exists()) {
            const answers = snapshot.data();

            for (const [key, elementId] of Object.entries(fields)) {
                document.getElementById(elementId).value =
                    typeof answers[key] === "string"
                        ? answers[key]
                        : "";
            }
        }

        submitButton.disabled = false;

    } catch (error) {
        saveMessage.textContent =
            "Unable to load saved answers. Please refresh and try again.";
    }
}

// Verify authentication before accessing personal information
onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    submitButton.disabled = true;

    lifestyleForm.reset();

    if (!user) {
        window.location.replace("login.html");
        return;
    }

    await loadAnswers(user);
});

// Validate and securely save assessment information
lifestyleForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!currentUser ||
        auth.currentUser?.uid !== currentUser.uid) {
        window.location.replace("login.html");
        return;
    }

    const age = document.getElementById("age").value.trim();
    const height = document.getElementById("height").value.trim();
    const weight = document.getElementById("weight").value.trim();
    const sleep = document.getElementById("sleep").value.trim();

    if (age !== "" && (
        !Number.isInteger(Number(age)) ||
        Number(age) < 1 ||
        Number(age) > 120
    )) {
        saveMessage.textContent =
            "Please enter a valid age between 1 and 120.";
        return;
    }

    if (height !== "" && (
        !Number.isInteger(Number(height)) ||
        Number(height) < 1 ||
        Number(height) > 250
    )) {
        saveMessage.textContent =
            "Please enter a valid height in centimetres.";
        return;
    }

    if (weight !== "" && (
        !Number.isFinite(Number(weight)) ||
        Number(weight) < 1 ||
        Number(weight) > 500
    )) {
        saveMessage.textContent =
            "Please enter a valid weight in kilograms.";
        return;
    }

    if (sleep !== "" && (
        !Number.isFinite(Number(sleep)) ||
        Number(sleep) < 0 ||
        Number(sleep) > 24 ||
        !Number.isInteger(Number(sleep) * 2)
    )) {
        saveMessage.textContent =
            "Please enter between 0 and 24 hours of sleep in half-hour increments.";
        return;
    }

    const restrictions =
        document.getElementById("restrictions").value;

    const disability =
        document.getElementById("disability").value;

    if (restrictions.length > 500 || disability.length > 500) {
        saveMessage.textContent =
            "Text answers must not exceed 500 characters.";
        return;
    }

    const answers = {};

    for (const [key, elementId] of Object.entries(fields)) {
        answers[key] =
            document.getElementById(elementId).value.trim();
    }

    const user = currentUser;

    submitButton.disabled = true;
    saveMessage.textContent = "Saving your answers...";

    try {
        const assessmentRef = doc(
            db,
            "users",
            user.uid,
            "lifestyle",
            "assessment"
        );

        await setDoc(assessmentRef, answers);

        if (auth.currentUser?.uid === user.uid) {
            saveMessage.textContent =
                "Your answers have been saved!";
        }

    } catch (error) {
        if (auth.currentUser?.uid === user.uid) {
            saveMessage.textContent =
                "Unable to save your answers. Please try again.";
        }

    } finally {
        if (auth.currentUser?.uid === user.uid) {
            submitButton.disabled = false;
        }
    }
});
