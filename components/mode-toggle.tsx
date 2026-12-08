"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const t = useTranslations("Header")

  useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9 text-foreground"
      aria-label={mounted ? (isDark ? t("themeToLight") : t("themeToDark")) : t("theme")}
      title={mounted ? (isDark ? t("themeToLight") : t("themeToDark")) : t("theme")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun
        className={`h-[1.05rem] w-[1.05rem] transition-transform duration-500 ${
          mounted && isDark ? "rotate-90 scale-0" : "rotate-0 scale-100"
        }`}
      />
      <Moon
        className={`absolute h-[1.05rem] w-[1.05rem] transition-transform duration-500 ${
          mounted && isDark ? "rotate-0 scale-100" : "-rotate-90 scale-0"
        }`}
      />
    </Button>
  )
}
