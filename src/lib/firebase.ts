// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, initializeFirestore, memoryLocalCache, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCmiw9DuhcJ2hQJGTClhXSUFt43LDjRomM",
  authDomain: "lucky-sevens-imqul.firebaseapp.com",
  projectId: "lucky-sevens-imqul",
  storageBucket: "lucky-sevens-imqul.appspot.com",
  messagingSenderId: "411192652229",
  appId: "1:411192652229:web:09f2b9e5c6b6d2ac6f5bac"
};

let app: FirebaseApp;
let db: Firestore | null = null;
let auth: Auth | null = null;

function initializeServices() {
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApp();
    }
}

// This function will be called from client components to ensure
// Firebase is only initialized on the client-side.
export function getDb(): Firestore {
    if (!app) {
        initializeServices();
    }

    if (!db) {
        db = initializeFirestore(app, {
            localCache: memoryLocalCache(),
        });
    }
    
    return db;
}

export function getAuthInstance(): Auth {
    if (!app) {
        initializeServices();
    }

    if (!auth) {
        auth = getAuth(app);
    }

    return auth;
}
