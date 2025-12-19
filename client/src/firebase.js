// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2jV_sAmhOJN0QNfzMbxPtkFZ7UTbF0aI",
  authDomain: "onlinefooddeliverywebsit-6c6cf.firebaseapp.com",
  projectId: "onlinefooddeliverywebsit-6c6cf",
  storageBucket: "onlinefooddeliverywebsit-6c6cf.firebasestorage.app",
  messagingSenderId: "100038021390",
  appId: "1:100038021390:web:7f15b9670e4a567906475f",
  measurementId: "G-M8BBG10H8E",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
