// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbQfk7dTrTqR-sz-vHzCme0mtBRjT3ZEs",
  authDomain: "bookingevent-6b713.firebaseapp.com",
  projectId: "bookingevent-6b713",
  storageBucket: "bookingevent-6b713.firebasestorage.app",
  messagingSenderId: "596578784791",
  appId: "1:596578784791:web:696b8f5ba58bae4575ee52",
  measurementId: "G-7DWM9234T6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Setup reCAPTCHA (call this before sign-in)
export const setupRecaptcha = () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      "recaptcha-container",
      {
        size: "invisible", // Use 'normal' if you want visible box
        callback: (response) => {
          console.log("reCAPTCHA solved:", response);
        },
      },
      auth
    );
  }
};

export default auth;
