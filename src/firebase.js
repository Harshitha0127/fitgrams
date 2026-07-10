import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBONdG6lWLO3KaKVBwqYq7tYnllYLMhzsQ",
  authDomain: "cook-book-44467.firebaseapp.com",
  projectId: "cook-book-44467",
  storageBucket: "cook-book-44467.firebasestorage.app",
  messagingSenderId: "793638388677",
  appId: "1:793638388677:web:5215893f0f0ff8bc1181ac",
  measurementId: "G-PCRNJ962Q6",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
