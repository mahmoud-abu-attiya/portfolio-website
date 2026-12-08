"use client"

import { useTransition } from "react"
import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const LOCALES = [
  { code: "en", label: "EN", title: "English" },
  { code: "ar", label: "ع", title: "العربية" },
] as const

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations("Header")
  const [isPending, startTransition] = useTransition()

  function onChange(nextLocale: string) {
    if (nextLocale === locale) return
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale })
    })
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn(
        "flex h-9 items-center gap-0.5 rounded-sm border border-border p-0.5",
        isPending && "opacity-60",
      )}
    >
      {LOCALES.map((item) => {
        const isActive = locale === item.code
        return (
          <button
            key={item.code}
            type="button"
            lang={item.code}
            title={item.title}
            aria-pressed={isActive}
            onClick={() => onChange(item.code)}
            className={cn(
              "flex h-full min-w-7 items-center justify-center rounded-[2px] px-1.5 text-[11px] font-semibold leading-none transition-colors",
              isActive
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
