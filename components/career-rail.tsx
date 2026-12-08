"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"

/**
 * A hairline that draws itself down the career list as the page scrolls.
 * Desktop only; the list keeps its border-top rhythm on small screens.
 */
export function CareerRail() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const rail = ref.current
      const list = rail?.parentElement
      if (!rail || !list) return

      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const fill = rail.querySelector<HTMLElement>("[data-rail-fill]")
        if (!fill) return

        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 78%",
              end: "bottom 72%",
              scrub: 0.6,
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-y-0 start-0 hidden w-px bg-border md:block"
    >
      <div data-rail-fill className="h-full w-px origin-top bg-primary" />
    </div>
  )
}
