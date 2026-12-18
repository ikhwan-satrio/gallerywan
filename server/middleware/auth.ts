import { SESSION_COOKIE, verifySession } from "../lib/auth";

export default defineEventHandler(async (event) => {
  const url = getRequestURL(event);
  if (url.pathname !== "/upload" && url.pathname !== "/login") return;

  const session = await verifySession(getCookie(event, SESSION_COOKIE));

  if (url.pathname === "/upload" && !session) {
    const next = encodeURIComponent(`${url.pathname}${url.search}`);
    return sendRedirect(event, `/login?next=${next}`, 302);
  }

  if (url.pathname === "/login" && session) {
    return sendRedirect(event, "/upload", 302);
  }
});
