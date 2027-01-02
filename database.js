import { getFirestore, doc, setDoc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { auth } from "./auth.js";
export const db = getFirestore();

export async function saveMyBasicProfile(displayName) {
  const user = auth.currentUser;
  if (!user) throw new Error("Pehle sign in karein.");
  await setDoc(doc(db, "users", user.uid), {
    displayName: String(displayName).slice(0, 60),
    updatedAt: serverTimestamp()
  }, {merge:true});
}
export async function readMyProfile() {
  const user = auth.currentUser;
  if (!user) throw new Error("Pehle sign in karein.");
  const snap = await getDoc(doc(db, "users", user.uid));
  return snap.exists() ? snap.data() : null;
}