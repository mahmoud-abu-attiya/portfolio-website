"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  className?: string
}

/**
 * A pointer-following glow for a card. Gives the featured project a bit of
 * life without moving any layout: one absolutely positioned light, driven by
 * gsap.quickTo so repeated moves reuse a single tween.
 */
export function SpotlightCard({ children, className }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = root.current
      const light = glow.current
      if (!el || !light) return

      const mm = gsap.matchMedia()

      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const xTo = gsap.quickTo(light, "x", { duration: 0.55, ease: "power3" })
        const yTo = gsap.quickTo(light, "y", { duration: 0.55, ease: "power3" })

        const onMove = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect()
          xTo(event.clientX - rect.left)
          yTo(event.clientY - rect.top)
        }
        const onEnter = () => gsap.to(light, { autoAlpha: 1, duration: 0.35, overwrite: "auto" })
        const onLeave = () => gsap.to(light, { autoAlpha: 0, duration: 0.45, overwrite: "auto" })

        el.addEventListener("pointermove", onMove)
        el.addEventListener("pointerenter", onEnter)
        el.addEventListener("pointerleave", onLeave)

        return () => {
          el.removeEventListener("pointermove", onMove)
          el.removeEventListener("pointerenter", onEnter)
          el.removeEventListener("pointerleave", onLeave)
        }
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} className={cn("relative overflow-hidden", className)}>
      {children}
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 size-[420px] rounded-full opacity-0 blur-3xl"
        style={{
          marginLeft: -210,
          marginTop: -210,
          background: "radial-gradient(circle, rgba(127,168,255,0.35), transparent 62%)",
        }}
      />
    </div>
  )
}
