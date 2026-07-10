import {
  signInUser,
  fetchUserFromFirestore,
  updateLastLogin,
} from "./loginDataSource";
import UserType from "../../constants/userType";

export async function loginController(email, password) {
  const uid = await signInUser(email, password);

  const userData = await fetchUserFromFirestore(uid);

  if (
    userData.type !== UserType.ADMIN &&
    userData.type !== UserType.USER &&
    userData.type !== UserType.SUPERADMIN
  ) {
    throw new Error(
      "Access denied. You are not authorized to access this app.",
    );
  }

  await updateLastLogin(uid);

  return userData;
}
