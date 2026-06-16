import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBKPo8gjtmzUwlGCUfPE_7r8iN1Tkav97A",
    authDomain: "onion-downloader.firebaseapp.com",
    projectId: "onion-downloader",
    storageBucket: "onion-downloader.firebasestorage.app",
    messagingSenderId: "891405719218",
    appId: "1:891405719218:web:d30e18590dbf5757091bab",
    measurementId: "G-T9LR7WRY5D"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { auth, googleProvider, analytics, db };
