import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signInAnonymously,
    GoogleAuthProvider,
    GithubAuthProvider
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyByeL3D2j56CRp4_8pGLLFlQ4vFn58pvi0",
    authDomain: "auth-process-7cab5.firebaseapp.com",
    projectId: "auth-process-7cab5",
    storageBucket: "auth-process-7cab5.appspot.com",
    messagingSenderId: "404914049734",
    appId: "1:404914049734:web:18748d5a28ba8cfa027dc7"
};

// Initialize only once
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Correct variable name
const provider = new GithubAuthProvider();

// Github Login
document.getElementById('guestBtn').addEventListener('click', () => {
    signInWithPopup(auth, provider)
        .then((result) => {
            alert('SignIn With Github Successfully');
            console.log(result.user);
        })
        .catch((err) => {
            alert(err.message);
        });
});
const guestBtn = document.getElementById('guestBtn');
guestBtn.onclick = () => {
  signInAnonymously(auth)
    .then((cred) => {
      alert("You are now in Guest Mode.");
      console.log("Guest user:", cred.user);
    })
    .catch((err) => {
      console.log(err);
      alert(err.message);
    });
};
