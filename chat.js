// Safe starter for one-to-one chat. This module deliberately does not expose
// public message access. Add a trusted server-side conversation-membership
// workflow before enabling chat in a real launch.
import { collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { db } from "./database.js";
import { auth } from "./auth.js";

export async function sendMessage(conversationId, text) {
  const user = auth.currentUser;
  const clean = String(text || "").trim();
  if (!user) throw new Error("Sign in required.");
  if (!conversationId || !clean || clean.length > 1000) throw new Error("Invalid message.");
  // Firestore rules must verify the sender is a member of this conversation.
  return addDoc(collection(db, "conversations", conversationId, "messages"), {
    senderId: user.uid, text: clean, createdAt: serverTimestamp()
  });
}
export function watchMessages(conversationId, callback) {
  const q = query(collection(db, "conversations", conversationId, "messages"),
    orderBy("createdAt", "asc"), limit(100));
  return onSnapshot(q, snap => callback(snap.docs.map(d => ({id:d.id,...d.data()}))));
}