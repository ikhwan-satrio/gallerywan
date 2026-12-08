import {
  getDictionary,
  getLanguage,
  resolveLocale,
  type Dictionary,
  type Language,
} from "#shared/utils/i18n";

export type { Dictionary, Language };

/**
 * Reads the request `accept-language` header once (SSR) and keeps it for the
 * whole session so the markup and the hydrated client always agree.
 */
export function useDictionary() {
  const locale = useState<string>("dictionary-locale", () =>
    resolveLocale(
      import.meta.server
        ? useRequestHeaders(["accept-language"])["accept-language"]
        : typeof navigator !== "undefined"
          ? navigator.language
          : null,
    ),
  );

  const language = computed<Language>(() => getLanguage(locale.value));
  const t = computed<Dictionary>(() => getDictionary(language.value));

  return { locale, language, t };
}
