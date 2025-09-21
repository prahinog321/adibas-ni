import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics"; 
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyByJLlnebC-fZW3CAKiP2sVG8tUu4iuHnw",
  authDomain: "goalproject-jfp.firebaseapp.com",
  projectId: "goalproject-jfp",
  storageBucket: "goalproject-jfp.firebasestorage.app",
  messagingSenderId: "194376269196",
  appId: "1:194376269196:web:a7837cb6893bed2604eaa9"
};


const app = initializeApp(firebaseConfig);


let analytics;
if (typeof window !== 'undefined' && isSupported()) {
  analytics = getAnalytics(app);
}

export const db = getFirestore(app);
export const auth = getAuth(app);
