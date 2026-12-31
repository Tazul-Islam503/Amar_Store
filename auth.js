import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getDatabase, get, ref } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";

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

export async function getUserRole(uid) {
  if (!uid) return null;
  try {
    const snap = await get(ref(db, `roles/${uid}/role`));
    return snap.exists() ? snap.val() : null;
  } catch {
    // Rules যদি roles রিড না দেয়, তবুও পেজ ক্র্যাশ করবে না; আসল চেক Rules-েই হবে
    return null;
  }
}

export function requireAuth({ onReady } = {}) {
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      window.location.replace("index.html");
      return;
    }
    const role = await getUserRole(user.uid);
    if (typeof onReady === "function") {
      onReady(user, auth, db, role);
    }
  });
}

export async function logoutUser() {
  await signOut(auth);
  window.location.replace("index.html");
}
