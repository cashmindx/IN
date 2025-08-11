
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3RdSWJwva0mDMeJTyGnzaIRFtd-f0nGw",
  authDomain: "inflowcash.firebaseapp.com",
  projectId: "inflowcash",
  storageBucket: "inflowcash.appspot.com",
  messagingSenderId: "62431480699",
  appId: "1:62431480699:web:9ada24fd0455d5e9260bde"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const functions = getFunctions(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, functions, googleProvider };
