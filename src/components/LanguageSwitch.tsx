"use client";

import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, locales, localeNames, type Locale } from "@/i18n";

// EN | RU switch. Remembers the choice in a cookie (so "/" opens the same
// language next time) and keeps the current section (#projects etc.).
export function LanguageSwitch({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const router = useRouter();
  return (
    <nav aria-label={label} className="flex items-center gap-1 font-pixel text-[10px]">
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          {i > 0 && (
            <span className="text-muted" aria-hidden="true">
              |
            </span>
          )}
          <a
            href={`/${locale}`}
            hrefLang={locale}
            lang={locale}
            title={localeNames[locale]}
            aria-current={locale === current ? "true" : undefined}
            className={
              locale === current
                ? "px-1 text-accent underline underline-offset-4"
                : "pixel-link px-1 text-muted hover:text-accent"
            }
            onClick={(e) => {
              e.preventDefault();
              document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
              if (locale !== current) {
                router.push(`/${locale}${window.location.hash}`);
              }
            }}
          >
            {locale.toUpperCase()}
          </a>
        </span>
      ))}
    </nav>
  );
}
