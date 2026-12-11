import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

// Check whether the current user is authenticated
onAuthStateChanged(auth, (user) => {

    if (!user) {

        // Redirect unauthenticated users to the login page
        window.location.replace("login.html");

    }
<script type="module" src="auth-guard.js"></script>
<script type="module" src="menu.js"></script>
});
