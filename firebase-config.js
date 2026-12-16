import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";

import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAnALkqGvik0mewq3Oact0dYbuN8tHiYGw",
    authDomain: "uniwell-3399c.firebaseapp.com",
    projectId: "uniwell-3399c",
    storageBucket: "uniwell-3399c.firebasestorage.app",
    messagingSenderId: "868949896159",
    appId: "1:868949896159:web:a83c14d1761f60e08b726a"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);


export { app, auth, db };
export { onAuthStateChanged };


