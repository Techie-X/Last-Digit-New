
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, initializeFirestore, memoryLocalCache, Firestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

let app: FirebaseApp;
let db: Firestore;

function initializeServices() {
    const isConfigured = getApps().length > 0;
    if (!isConfigured) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApp();
    }
    db = initializeFirestore(app, {
        localCache: memoryLocalCache(),
    });
}

// This function will be called from client components to ensure
// Firebase is only initialized on the client-side.
export function getDb() {
    if (typeof window !== 'undefined') {
        if (!db) {
            initializeServices();
        }
        return db;
    }
    return null;
}
