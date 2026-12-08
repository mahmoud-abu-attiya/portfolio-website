"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  label: string
  className?: string
  alwaysLabel?: boolean
}

/** Broadcast-style local clock for Cairo, rendered after mount to avoid a hydration mismatch. */
export function LocalTime({ label, className, alwaysLabel = false }: Props) {
  const [time, setTime] = useState<string>("--:--")

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date())

    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className={cn("label inline-flex items-center gap-2 text-muted-foreground", className)}>
      <span className={alwaysLabel ? undefined : "hidden sm:inline"}>{label}</span>
      <time className="tabular-nums text-foreground">{time}</time>
    </span>
  )
}
