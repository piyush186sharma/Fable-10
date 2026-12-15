// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "fable-cf3d7.firebaseapp.com",
  projectId: "fable-cf3d7",
  storageBucket: "fable-cf3d7.firebasestorage.app",
  messagingSenderId: "172690579664",
  appId: "1:172690579664:web:a60f4f6dfc666f51217ed5",
  measurementId: "G-E4BBNLGTNM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()