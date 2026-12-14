import { auth } from "./firebase-config.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

const menuButton = document.querySelector(".menu-button");
const menuContainer = document.querySelector(".menu-container");
const dropdownMenu = document.querySelector(".dropdown-menu");

// Securely sign the user out of Firebase
async function logoutUser(event) {

    event.preventDefault();

    try {

        await signOut(auth);

        window.location.replace("login.html");

    } catch (error) {

        alert("Unable to log out. Please try again.");

    }

}

// Create the logout link when the page loads
if (dropdownMenu) {

    let logoutLink = dropdownMenu.querySelector(".logout-button");

    if (!logoutLink) {

        logoutLink = document.createElement("a");

        logoutLink.href = "login.html";
        logoutLink.textContent = "Log Out";
        logoutLink.classList.add("logout-button");

        dropdownMenu.appendChild(logoutLink);

    }

}

// Connect all logout buttons to Firebase
const logoutButtons = document.querySelectorAll(".logout-button");

logoutButtons.forEach(button => {

    button.addEventListener("click", logoutUser);

});

// Handle dropdown menu functionality
if (menuButton && menuContainer) {

    menuButton.addEventListener("click", () => {

        menuContainer.classList.toggle("open");

    });

    document.addEventListener("click", (event) => {

        if (!menuContainer.contains(event.target)) {

            menuContainer.classList.remove("open");

        }

    });

    const menuLinks = menuContainer.querySelectorAll("a");

    menuLinks.forEach(link => {

        link.addEventListener("click", () => {

            menuContainer.classList.remove("open");

        });

    });

}
