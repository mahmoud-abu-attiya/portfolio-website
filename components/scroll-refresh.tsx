"use client"

import { useLocale } from "next-intl"

import { ScrollTrigger, useGSAP } from "@/lib/gsap"

/**
 * Layout changes with the locale (RTL copy is often a different height), so
 * ScrollTrigger positions are recalculated after the swap and once fonts land.
 */
export function ScrollRefresh() {
  const locale = useLocale()

  useGSAP(
    () => {
      const refresh = () => ScrollTrigger.refresh()
      const id = window.setTimeout(refresh, 300)

      document.fonts?.ready.then(refresh)
      window.addEventListener("load", refresh)

      return () => {
        window.clearTimeout(id)
        window.removeEventListener("load", refresh)
      }
    },
    { dependencies: [locale], revertOnUpdate: true },
  )

  return null
}
