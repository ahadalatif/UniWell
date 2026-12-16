import { auth } from "./firebase-config.js";

import {
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";



const forgotForm = document.getElementById("forgot-form");
const forgotMessage = document.getElementById("forgot-message");
const forgotButton = document.querySelector(".forgot-button");

forgotForm.addEventListener("submit", async (event) => {

    event.preventDefault();
    // Prevent duplicate password recovery requests
if (forgotButton.disabled) {
    return;
}

    const email = document.getElementById("email").value.trim();
    
// Prevent empty password recovery submissions
if (!email) {
    forgotMessage.textContent = "Please enter your email address.";
    return;
}
    
    forgotMessage.textContent = "Sending reset email...";
    forgotButton.disabled = true;

    try {

        await sendPasswordResetEmail(auth, email);

        forgotMessage.textContent =
            "If an account exists for this email, a password reset link has been sent. Please check your inbox.";

        forgotForm.reset();

        

    } catch (error) {

        

       if (error.code === "auth/invalid-email") {
    forgotMessage.textContent =
        "Please enter a valid email address.";

} else if (error.code === "auth/too-many-requests") {
    forgotMessage.textContent =
        "Too many attempts. Please try again later.";

} else if (error.code === "auth/user-not-found") {
    forgotMessage.textContent =
        "If an account exists for this email, a password reset link has been sent. Please check your inbox.";

    forgotForm.reset();

} else {
    forgotMessage.textContent =
        "Something went wrong. Please try again.";
}

    } finally {

        forgotButton.disabled = false;

    }

});
