import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";

export const ADMIN_EMAIL = "tazul.max@gmail.com";

export const firebaseConfig = {
  apiKey: "AIzaSyCQV_4nv_ohzevtZRxLj3Aq4kVafVEiLKw",
  authDomain: "tazul503.firebaseapp.com",
  databaseURL: "https://tazul503-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tazul503",
  storageBucket: "tazul503.firebasestorage.app",
  messagingSenderId: "190926921011",
  appId: "1:190926921011:web:77822854066e6a840f3246",
  measurementId: "G-GNHSXE22TQ"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

export function loginWithEmail(email, password) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export function requireAuth({ adminEmail = null, onReady } = {}) {
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.replace("index.html");
      return;
    }
    if (adminEmail && user.email !== adminEmail) {
      window.location.replace("dashboard.html");
      return;
    }
    if (typeof onReady === "function") {
      onReady(user, auth, db);
    }
  });
}

export async function logoutUser() {
  await signOut(auth);
  window.location.replace("index.html");
}
