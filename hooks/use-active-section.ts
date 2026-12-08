"use client"

import { useEffect, useState } from "react"

/** Tracks which section owns the viewport so the header can mark it. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("")
  const key = ids.join("|")

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const visible = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio)
          else visible.delete(entry.target.id)
        }

        const ranked = [...visible.entries()].sort((a, b) => b[1] - a[1])
        setActive(ranked[0]?.[0] ?? "")
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.15, 0.4] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}
