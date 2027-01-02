import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { firebaseConfig } from "./firebase-config.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export async function createEmailAccount(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function loginEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  return signOut(auth);
}

let confirmation = null;

export async function sendPhoneCode(phoneNumber) {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "normal"
    });
  }
  confirmation = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
  return confirmation;
}

export async function verifyPhoneCode(code) {
  if (!confirmation) throw new Error("Pehle SMS code mangwayein.");
  return confirmation.confirm(code);
}
