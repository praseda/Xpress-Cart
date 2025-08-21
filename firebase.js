import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import firebase from "firebase/compat/app";

const firebaseConfig = {
  apiKey: "AIzaSyCzjWHeRQB-glMOqMEQzyyIsVudqG0ynfA",
  authDomain: "batch-10am-reactbatch-64c96.firebaseapp.com",
  projectId: "batch-10am-reactbatch-64c96",
  storageBucket: "batch-10am-reactbatch-64c96.firebasestorage.app",
  messagingSenderId: "640630047748",
  appId: "1:640630047748:web:7a7cd0139351ce3aa8a151",
  measurementId: "G-BKWQ5YE8Q8"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
