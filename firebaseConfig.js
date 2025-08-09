// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase config (you provided it)
const firebaseConfig = {
  apiKey: "AIzaSyCnltmusWvScuh37d8KdJZusp_154XPdME",
  authDomain: "eventorganizerapp-a5414.firebaseapp.com",
  projectId: "eventorganizerapp-a5414",
  storageBucket: "eventorganizerapp-a5414.firebasestorage.app",
  messagingSenderId: "154470744208",
  appId: "1:154470744208:web:895d4bf4dc58ea2ef2d815"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth & Firestore instances
export const auth = getAuth(app);
export const db = getFirestore(app);
