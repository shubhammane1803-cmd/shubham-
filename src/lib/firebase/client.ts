// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// IMPORTANT: Replace this with your actual Firebase config
const firebaseConfig = {
  "projectId": "affiliate-zone-kppd2",
  "appId": "1:583050424570:web:45298309ec1be4448b5943",
  "storageBucket": "affiliate-zone-kppd2.firebasestorage.app",
  "apiKey": "AIzaSyA9oQx-1eKTRq20Tzmt-QzHNnuWICgAyh8",
  "authDomain": "affiliate-zone-kppd2.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "583050424570"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
