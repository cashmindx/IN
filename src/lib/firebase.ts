
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

// This is a public sample configuration from the Firebase documentation.
// It's safe to use for demonstration and testing.
const firebaseConfig = {
  apiKey: "AIzaSyDOCAbC123dEf456GhI789jKl01-MnO",
  authDomain: "fir-ui-demo-56291.firebaseapp.com",
  databaseURL: "https://fir-ui-demo-56291.firebaseio.com",
  projectId: "fir-ui-demo-56291",
  storageBucket: "fir-ui-demo-56291.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:321abc456def7890"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const functions = getFunctions(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, functions, googleProvider };
