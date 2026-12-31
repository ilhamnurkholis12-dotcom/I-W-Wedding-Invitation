import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBgRb02TLeCaujHoaQzHPclJLnspUulwBY",
  authDomain: "ilham-winda-wedding.firebaseapp.com",
  projectId: "ilham-winda-wedding",
  storageBucket: "ilham-winda-wedding.firebasestorage.app",
  messagingSenderId: "1074070506480",
  appId: "1:1074070506480:web:8ea35cc556c8ccf3e1eb35"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
