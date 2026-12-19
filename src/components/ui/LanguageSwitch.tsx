import Link from "next/link";
import type { Locale } from "@/content/types";

interface LanguageSwitchProps {
  locale: Locale;
  label: string;
  surfaceClassName?: string;
  compactOnMobile?: boolean;
}

/**
 * Bilingual language switcher:
 * - Optional compact 44x44 single-button toggle on mobile (< lg) freeing space for the navbar logo
 * - Segmented two-pill switcher on desktop (>= lg) and in static contexts
 */
export function LanguageSwitch({
  locale,
  label,
  surfaceClassName = "bg-[#1A1A1A]/80",
  compactOnMobile = false,
}: LanguageSwitchProps) {
  const targetHref = locale === "ar" ? "/en" : "/";
  const targetCode = locale === "ar" ? "EN" : "AR";

  return (
    <>
      {compactOnMobile && (
        <Link
          href={targetHref}
          aria-label={label}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/15 bg-[#1A1A1A] text-[13px] font-extrabold tracking-wide text-[#F5F5F5] transition-colors hover:border-white/30 hover:bg-[#222222] lg:hidden"
        >
          {targetCode}
        </Link>
      )}

      <div
        role="group"
        aria-label={label}
        className={`${
          compactOnMobile ? "hidden lg:inline-flex" : "inline-flex"
        } h-11 items-center rounded-[10px] border border-white/15 ${surfaceClassName} text-[12.5px] font-bold`}
      >
        <Link
          href="/en"
          aria-current={locale === "en" ? "page" : undefined}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-1"
        >
          <span
            className={`inline-flex h-[34px] w-full items-center justify-center rounded-[7px] px-2 transition-colors ${
              locale === "en"
                ? "bg-[#B51219] text-white"
                : "text-[#A3A3A3] hover:text-[#F5F5F5]"
            }`}
          >
            EN
          </span>
        </Link>
        <span className="h-4 w-px bg-white/15" aria-hidden="true" />
        <Link
          href="/"
          aria-current={locale === "ar" ? "page" : undefined}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center p-1"
        >
          <span
            className={`inline-flex h-[34px] w-full items-center justify-center rounded-[7px] px-2 transition-colors ${
              locale === "ar"
                ? "bg-[#B51219] text-white"
                : "text-[#A3A3A3] hover:text-[#F5F5F5]"
            }`}
          >
            AR
          </span>
        </Link>
      </div>
    </>
  );
}
