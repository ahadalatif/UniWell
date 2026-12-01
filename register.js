import { auth, db } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

console.log("UniWell registration script loaded");

const registerForm = document.getElementById("register-form");

const registerMessage = document.createElement("p");
registerMessage.id = "register-message";
registerMessage.setAttribute("role", "alert");

registerForm.appendChild(registerMessage);

registerForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const fullName = document.getElementById("full-name").value.trim();
    const studentNumber = document.getElementById("student-number").value.trim();
    const dateOfBirth = document.getElementById("date-of-birth").value;

    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }

    if (password.length < 6) {
        registerMessage.textContent = "Password must be at least 6 characters.";
        return;
    }

    registerMessage.textContent = "Creating your account...";

    try {

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        await updateProfile(user, {
            displayName: fullName
        });

        await setDoc(doc(db, "users", user.uid), {
            fullName: fullName,
            email: email,
            studentNumber: studentNumber,
            dateOfBirth: dateOfBirth,
            createdAt: serverTimestamp()
        });

        console.log("Registration successful");

        registerMessage.textContent = "Account created successfully!";

        window.location.href = "home.html";

    } catch (error) {

        console.error("Registration error:", error);
        console.error("Error code:", error.code);
        console.error("Error message:", error.message);

        if (error.code === "auth/email-already-in-use") {
            registerMessage.textContent = "This email already has an account.";
        } else if (error.code === "auth/invalid-email") {
            registerMessage.textContent = "Please enter a valid email address.";
        } else if (error.code === "auth/weak-password") {
            registerMessage.textContent = "Please choose a stronger password.";
        } else {
            registerMessage.textContent = "Something went wrong. Please try again.";
        }

    }

});