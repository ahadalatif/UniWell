import { auth, db } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    updateProfile,
    setPersistence,
    browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const registerForm = document.getElementById("register-form");
const registerButton = registerForm.querySelector('button[type="submit"]');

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
    if (!email || !password || !confirmPassword ||
    !fullName || !studentNumber || !dateOfBirth) {

    registerMessage.textContent = "Please complete all required fields.";
    return;
}

    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }
// Enforce a stronger minimum password length
if (password.length < 15) {
    registerMessage.textContent = "Password must be at least 15 characters.";
    return;
}
  
// Prevent duplicate registration submissions
registerButton.disabled = true;
    
    registerMessage.textContent = "Creating your account...";
try {

    // Limit authentication to the browser session
    await setPersistence(auth, browserSessionPersistence);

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


        registerMessage.textContent = "Account created successfully!";

       window.location.replace("home.html");

   } catch (error) {

    // Avoid exposing sensitive account information
    if (error.code === "auth/invalid-email") {

        registerMessage.textContent = "Please enter a valid email address.";

    } else if (error.code === "auth/weak-password") {

        registerMessage.textContent = "Please choose a stronger password.";

    } else {

        registerMessage.textContent = "Unable to create an account. Please check your details or try signing in.";

    }

} finally {

    // Re-enable the registration button
    registerButton.disabled = false;

}

});
