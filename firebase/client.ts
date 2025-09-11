import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZ_uXUmehXE4uM9YDnnWFRAqXNIX0CTFA",
  authDomain: "prepwise-9dc63.firebaseapp.com",
  projectId: "prepwise-9dc63",
  storageBucket: "prepwise-9dc63.firebasestorage.app",
  messagingSenderId: "219025285496",
  appId: "1:219025285496:web:d2d693e27e0ed57e8da88d",
  measurementId: "G-7WBVST3L0R",
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
