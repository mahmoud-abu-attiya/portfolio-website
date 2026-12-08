"use client"

import { useRef } from "react"
import { useLocale } from "next-intl"

import { gsap, useGSAP } from "@/lib/gsap"

type Props = {
  label: string
  items: readonly string[]
}

/**
 * Seamless marquee driven by GSAP instead of a CSS keyframe: it measures the
 * gap between the two copies, so it loops exactly for either text direction,
 * slows down under the pointer and stays still when motion is reduced.
 */
export function Ticker({ label, items }: Props) {
  const locale = useLocale()
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = track.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let tween: gsap.core.Tween | null = null
        let frame = 0

        const build = () => {
          tween?.kill()
          const first = el.children[0] as HTMLElement | undefined
          const second = el.children[1] as HTMLElement | undefined
          if (!first || !second) return

          const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left
          if (!distance) return

          tween = gsap.fromTo(
            el,
            { x: 0 },
            { x: -distance, duration: Math.abs(distance) / 55, ease: "none", repeat: -1 },
          )
        }

        const rebuild = () => {
          window.cancelAnimationFrame(frame)
          frame = window.requestAnimationFrame(build)
        }

        const observer = new ResizeObserver(rebuild)
        observer.observe(el)
        document.fonts?.ready.then(build)
        build()

        const shell = root.current?.parentElement ?? null
        const slow = () => {
          if (tween) gsap.to(tween, { timeScale: 0.15, duration: 0.6, overwrite: true })
        }
        const resume = () => {
          if (tween) gsap.to(tween, { timeScale: 1, duration: 0.8, overwrite: true })
        }

        shell?.addEventListener("pointerenter", slow)
        shell?.addEventListener("pointerleave", resume)

        return () => {
          window.cancelAnimationFrame(frame)
          observer.disconnect()
          tween?.kill()
          shell?.removeEventListener("pointerenter", slow)
          shell?.removeEventListener("pointerleave", resume)
        }
      })

      return () => mm.revert()
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <div ref={root} className="relative flex items-center gap-0 border-t border-border bg-background/70">
      <span className="label z-10 hidden shrink-0 border-e border-border bg-background px-5 py-3 text-muted-foreground sm:block">
        {label}
      </span>
      <div className="mask-fade-x relative flex-1 overflow-hidden py-3">
        <div ref={track} className="flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex items-center gap-8">
              {items.map((item) => (
                <span key={`${copy}-${item}`} className="label text-muted-foreground">
                  {item}
                  <span aria-hidden="true" className="ms-8 text-primary">
                    /
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
