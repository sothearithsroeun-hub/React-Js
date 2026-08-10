// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ add this
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCFc4bbx_PH0zi__qaj1R_gzFTCtP-tC2c",
  authDomain: "my-first-project-45a37.firebaseapp.com",
  projectId: "my-first-project-45a37",
  storageBucket: "my-first-project-45a37.firebasestorage.app",
  messagingSenderId: "790449122261",
  appId: "1:790449122261:web:476cf6824d52422a62ab5c",
  measurementId: "G-P3M2TD011S",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);    

// ✅ Initialize and export Auth
export const auth = getAuth(app);
