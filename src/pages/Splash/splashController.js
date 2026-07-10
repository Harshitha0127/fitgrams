import { getStoredUser } from "./splashDataSource";

export function splashController() {
  return getStoredUser() ? "/dashboard" : "/login";
}
