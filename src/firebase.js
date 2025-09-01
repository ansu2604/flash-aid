// src/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDCbmUaLxC0Nj8SxwY0sfkbLccKsMpJUbA",
  authDomain: "flashaid-f0b3e.firebaseapp.com",
  projectId: "flashaid-f0b3e",
  storageBucket: "flashaid-f0b3e.firebasestorage.app",
  messagingSenderId: "174393259072",
  appId: "1:174393259072:web:e4f29ae01715914cf9dba5",
};

// ⚠️  initialize only once
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db   = getFirestore(app);
