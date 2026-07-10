import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase";

export async function signInUser(email, password) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );
  return userCredential.user.uid;
}

export async function fetchUserFromFirestore(uid) {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    throw new Error("User not found in database.");
  }

  return { uid, ...userSnap.data() };
}

export async function updateLastLogin(uid) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    last_login: serverTimestamp(),
  });
}
