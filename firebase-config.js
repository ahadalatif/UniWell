// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAnALkqGvik0mewq3Oact0dYbuN8tHiYGw",
    authDomain: "uniwell-3399c.firebaseapp.com",
    projectId: "uniwell-3399c",
    storageBucket: "uniwell-3399c.firebasestorage.app",
    messagingSenderId: "868949896159",
    appId: "1:868949896159:web:a83c14d1761f60e08b726a"
};

// Initialise Firebase
const app = initializeApp(firebaseConfig);

// Initialise Authentication
const auth = getAuth(app);

// Export Firebase services
export { app, auth };