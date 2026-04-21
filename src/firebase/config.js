import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBEGPd58QICVh9LZ_rD31hk-K67JvMZFJk",
  authDomain: "evelyn-24d17.firebaseapp.com",
  projectId: "evelyn-24d17",
  storageBucket: "evelyn-24d17.firebasestorage.app",
  messagingSenderId: "566086654580",
  appId: "1:566086654580:web:a58d835df43854ae780f21",
  measurementId: "G-XKC1LZ17XB",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);