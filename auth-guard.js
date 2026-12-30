import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCQV_4nv_ohzevtZRxLj3Aq4kVafVEiLKw",
  authDomain: "tazul503.firebaseapp.com",
  databaseURL: "https://tazul503-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tazul503",
  storageBucket: "tazul503.firebasestorage.app",
  messagingSenderId: "190926921011",
  appId: "1:190926921011:web:77822854066e6a840f3246"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export function requireAuth({ adminEmail = null, onReady } = {}) {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.replace("index.html");
      return;
    }

    if (adminEmail && user.email !== adminEmail) {
      window.location.replace("dashboard.html");
      return;
    }

    if (typeof onReady === "function") {
      onReady(user, auth);
    }
  });
}

export async function logoutUser() {
  await signOut(auth);
  window.location.replace("index.html");
}
