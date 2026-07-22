"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  return <div className="language-switcher" aria-label="Language selector">
    <button className={locale === "en" ? "active" : ""} onClick={() => router.replace(pathname, { locale: "en" })}>🇬🇧 <span>EN</span></button>
    <button className={locale === "tr" ? "active" : ""} onClick={() => router.replace(pathname, { locale: "tr" })}>🇹🇷 <span>TR</span></button>
  </div>;
}
