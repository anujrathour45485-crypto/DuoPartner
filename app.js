import {
  auth,
  createEmailAccount,
  loginEmail,
  logout
} from "./auth.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const statusEl = document.querySelector("#status");
const say = message => statusEl.textContent = message;

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#signupBtn").addEventListener("click", async () => {
  try {
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const result = await createEmailAccount(email, password);
    say("Account created: " + result.user.email);
  } catch (e) {
    say(e.message);
  }
});

document.querySelector("#loginBtn").addEventListener("click", async () => {
  try {
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const result = await loginEmail(email, password);
    say("Signed in: " + result.user.email);
  } catch (e) {
    say(e.message);
  }
});

document.querySelector("#logoutBtn").addEventListener("click", async () => {
  try {
    await logout();
    say("Signed out.");
  } catch (e) {
    say(e.message);
  }
});

onAuthStateChanged(auth, user => {
  document.querySelector("#logoutBtn").hidden = !user;
  if (user) say("Signed in: " + (user.email || user.phoneNumber));
});
