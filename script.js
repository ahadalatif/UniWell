import { auth } from "./firebase-config.js";

import {
    signInWithEmailAndPassword,
    setPersistence,
    browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const loginButton = loginForm.querySelector('button[type="submit"]');

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
// Prevent empty login submissions
if (!email || !password) {
    loginMessage.textContent = "Please enter your email and password.";
    return;
}
    // Prevent duplicate login submissions
loginButton.disabled = true;
    loginMessage.textContent = "Signing in...";


    try {

        await setPersistence(auth, browserSessionPersistence);

await signInWithEmailAndPassword(auth, email, password);

        loginMessage.textContent = "Login successful!";

       window.location.replace("home.html");
} catch (error) {

    loginMessage.textContent = "Incorrect email or password. Please try again.";

} finally {

    loginButton.disabled = false;

}
 

});
