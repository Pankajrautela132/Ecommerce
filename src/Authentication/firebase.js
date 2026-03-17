// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIY1z9Yr89lyGX4_rmw5MjhBml0LerX24",
  authDomain: "ecommerce-edb5a.firebaseapp.com",
  projectId: "ecommerce-edb5a",
  storageBucket: "ecommerce-edb5a.firebasestorage.app",
  messagingSenderId: "871656097832",
  appId: "1:871656097832:web:a2e6b012f4932dcba3cd1d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); 