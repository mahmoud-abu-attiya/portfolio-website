"use client"

import { useRef } from "react"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"

type Props = {
  children: React.ReactNode
  className?: string
  /** Distance the item travels on the way in. */
  y?: number
  /** Seconds between items inside the same batch. */
  stagger?: number
  /** ScrollTrigger start position, e.g. "top 88%". */
  start?: string
}
/**
 * Scroll-driven entrance for anything marked with `data-reveal` inside it.
 * Items already in (or above) the viewport are left visible, so content never
 * gets stuck hidden if a trigger misses. `data-reveal-icon` children get a
 * small pop of their own once their parent lands.
 */
export function RevealGroup({ children, className, y = 22, stagger = 0.07, start = "top bottom-=80" }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const scope = root.current
      if (!scope) return

      const items = gsap.utils
        .toArray<HTMLElement>("[data-reveal]", scope)
        .filter((item) => item.getBoundingClientRect().top > window.innerHeight)

      if (!items.length) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(items, { autoAlpha: 0, y })

        ScrollTrigger.batch(items, {
          start,
          once: true,
          onEnter: (batch) => {
            const icons = batch.flatMap((item) => Array.from(item.querySelectorAll<HTMLElement>("[data-reveal-icon]")))

            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              stagger,
              clearProps: "all",
              overwrite: true,
            })

            if (icons.length) {
              gsap.fromTo(
                icons,
                { scale: 0.5, rotation: -28, autoAlpha: 0 },
                {
                  scale: 1,
                  rotation: 0,
                  autoAlpha: 1,
                  duration: 0.6,
                  delay: 0.12,
                  stagger: 0.06,
                  ease: "back.out(1.9)",
                  overwrite: true,
                },
              )
            }
          },
        })
      })

      return () => mm.revert()
    },
    { scope: root, dependencies: [] },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
