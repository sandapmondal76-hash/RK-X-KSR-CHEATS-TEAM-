// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyByoDfQzqmkC13p3IxD1Fyufh4vTElWLmA",
  authDomain: "rk-x-modz.firebaseapp.com",
  databaseURL: "https://rk-x-modz-default-rtdb.firebaseio.com",
  projectId: "rk-x-modz",
  storageBucket: "rk-x-modz.firebasestorage.app",
  messagingSenderId: "733093534728",
  appId: "1:733093534728:web:bb69b5047311fa34da05bd",
  measurementId: "G-BYCGRZEM4L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };