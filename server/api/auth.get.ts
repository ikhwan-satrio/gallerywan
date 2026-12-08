import { isAuthConfigured } from "../lib/auth";

export default defineEventHandler(() => {
  return { configured: isAuthConfigured() };
});
