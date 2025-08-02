import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBR_ukjtaxmr2tvpNKQveWAx_7id0Bdhus",
  authDomain: "appointment-app-native.firebaseapp.com",
  projectId: "appointment-app-native",
  storageBucket: "appointment-app-native.firebasestorage.app",
  messagingSenderId: "204294889417",
  appId: "1:204294889417:android:2ece078a34616c3e905218",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
