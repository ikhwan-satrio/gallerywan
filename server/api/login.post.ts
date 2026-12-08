import {
  isAuthConfigured,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  signSession,
  verifyPassword,
} from "../lib/auth";

function safeNext(value: unknown) {
  if (typeof value !== "string") return "/upload";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/upload";
  }
  return value;
}

export default defineEventHandler(async (event) => {
  const dict = getDictionary(getLanguage(getLocale(event))).login;

  if (!isAuthConfigured()) {
    throw createError({ statusCode: 500, message: dict.errorConfig });
  }

  const body = await readBody<{ password?: string; next?: string }>(event).catch(
    () => ({}) as { password?: string; next?: string },
  );

  const next = safeNext(body.next);

  if (!verifyPassword(String(body.password ?? ""))) {
    // Slow down brute-force attempts a little.
    await new Promise((resolve) => setTimeout(resolve, 600));
    throw createError({ statusCode: 401, message: dict.errorPassword });
  }

  const token = await signSession(Date.now() + SESSION_MAX_AGE * 1000);
  if (!token) {
    throw createError({ statusCode: 500, message: dict.errorSession });
  }

  setCookie(event, SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  return { ok: true, next };
});
