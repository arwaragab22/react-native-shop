// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASEapiKey,
  authDomain: import.meta.env.VITE_FIREBASEauthDomain,
  projectId: import.meta.env.VITE_FIREBASEprojectId,
  storageBucket: import.meta.env.VITE_FIREBASEstorageBucket,
  messagingSenderId: import.meta.env.VITE_FIREBASEmessagingSenderId,
  appId: import.meta.env.VITE_FIREBASEappId,
  measurementId: import.meta.env.VITE_FIREBASEmeasurementId
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);

export function getAuthToken() {
  return new Promise<string>((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      if (!user) {
        reject(new Error("Not signed in"));
        return;
      }
      user.getIdToken().then(resolve, reject);
    }, (error) => {
      unsubscribe();
      reject(error);
    });
  });
}