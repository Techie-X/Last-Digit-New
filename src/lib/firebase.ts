// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCmiw9DuhcJ2hQJGTClhXSUFt43LDjRomM",
  authDomain: "lucky-sevens-imqul.firebaseapp.com",
  databaseURL: "https://lucky-sevens-imqul-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "lucky-sevens-imqul",
  storageBucket: "lucky-sevens-imqul.firebasestorage.app",
  messagingSenderId: "411192652229",
  appId: "1:411192652229:web:ee2d7ad4053cd7a36f5bac"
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
        // Implementing persistent local cache to significantly reduce Firestore reads.
        // This stores data on the user's device, preventing "Rate exceeded"
        // errors by minimizing hits to the database.
        db = initializeFirestore(app, {
            localCache: persistentLocalCache({
                tabManager: persistentMultipleTabManager()
            }),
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
