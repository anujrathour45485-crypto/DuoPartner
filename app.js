import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { firebaseConfig } from "./firebase-config.js";
import { auth, createEmailAccount, loginEmail, logout, sendPhoneCode, verifyPhoneCode } from "./auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const statusEl = document.querySelector("#status");
const say = message => statusEl.textContent = message;
document.querySelector("#year").textContent = new Date().getFullYear();

const configured = firebaseConfig.apiKey !== "PASTE_API_KEY_HERE" &&
                   firebaseConfig.projectId !== "PASTE_PROJECT_ID";
if (!configured) {
  say("Firebase config abhi add nahi hua. firebase-config.js mein Firebase Web app ki settings paste karne ke baad login activate hoga.");
} else {
  initializeApp(firebaseConfig);
  document.querySelector("#signupBtn").addEventListener("click", async () => {
    try {
      const result = await createEmailAccount(document.querySelector("#email").value.trim(), document.querySelector("#password").value);
      say("Account created: " + result.user.email);
    } catch (e) { say(e.message); }
  });
  document.querySelector("#loginBtn").addEventListener("click", async () => {
    try {
      const result = await loginEmail(document.querySelector("#email").value.trim(), document.querySelector("#password").value);
      say("Signed in: " + (result.user.email || result.user.phoneNumber));
    } catch (e) { say(e.message); }
  });
  document.querySelector("#logoutBtn").addEventListener("click", async () => {
    try { await logout(); say("Signed out."); } catch(e) { say(e.message); }
  });
  document.querySelector("#sendOtpBtn").addEventListener("click", async () => {
    try {
      await sendPhoneCode(document.querySelector("#phone").value.trim());
      say("SMS code bhej diya gaya. Apne phone par aaya code yahan enter karein.");
    } catch(e) { say(e.message); }
  });
  document.querySelector("#verifyOtpBtn").addEventListener("click", async () => {
    try {
      const result = await verifyPhoneCode(document.querySelector("#otp").value.trim());
      say("Phone verified: " + result.user.phoneNumber);
    } catch(e) { say(e.message); }
  });
  onAuthStateChanged(auth, user => {
    document.querySelector("#logoutBtn").hidden = !user;
    if (user) say("Signed in: " + (user.email || user.phoneNumber));
  });
}