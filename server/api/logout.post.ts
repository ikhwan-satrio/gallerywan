import { SESSION_COOKIE } from "../lib/auth";

export default defineEventHandler((event) => {
  deleteCookie(event, SESSION_COOKIE, { path: "/" });
  return { ok: true };
});
