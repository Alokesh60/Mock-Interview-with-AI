import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCk1t2P0up9Myw6kPBzC8F_QLRHvserLio",
  authDomain: "prepwise-new-22f12.firebaseapp.com",
  projectId: "prepwise-new-22f12",
  storageBucket: "prepwise-new-22f12.firebasestorage.app",
  messagingSenderId: "894103871117",
  appId: "1:894103871117:web:70bb2a9fc190b715914cc4",
  measurementId: "G-0MKD5PPW4G",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

export default app;
