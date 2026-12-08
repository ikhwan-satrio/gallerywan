import { SESSION_COOKIE, verifySession } from "../lib/auth";

/**
 * Mirrors the Next.js `proxy.ts`: the album is public, the upload page is not,
 * and a signed-in visitor is bounced away from the login screen.
 */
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
