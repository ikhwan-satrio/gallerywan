import { resolveLocale } from "#shared/utils/i18n";

/** Locale of the current request, resolved from the `accept-language` header. */
export function getLocale(event: Parameters<typeof getRequestHeader>[0]) {
  return resolveLocale(getRequestHeader(event, "accept-language"));
}
