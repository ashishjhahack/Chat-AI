// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";     

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "chat-ai-5ce5d.firebaseapp.com",
  projectId: "chat-ai-5ce5d",
  storageBucket: "chat-ai-5ce5d.firebasestorage.app",
  messagingSenderId: "395681214060",
  appId: "1:395681214060:web:1840fd366c40d74a90b249"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
