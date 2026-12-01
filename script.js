import { auth } from "./firebase-config.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

console.log("UniWell login script loaded");

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    console.log("Login button clicked");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Signing in...";

    console.log("Sending login request to Firebase");

    try {

        await signInWithEmailAndPassword(auth, email, password);

        console.log("Firebase login successful");

        loginMessage.textContent = "Login successful!";

        window.location.href = "home.html";

    } catch (error) {

        loginMessage.textContent = "Incorrect email or password. Please try again.";

        console.error("Login error:", error.code);

    }

});