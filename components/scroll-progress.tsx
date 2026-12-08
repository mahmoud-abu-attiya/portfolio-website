"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"

/** Hairline scroll indicator pinned above the header, driven by ScrollTrigger. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const el = bar.current
    if (!el) return

    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.25,
        },
      },
    )
  })

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent" aria-hidden="true">
      <div
        ref={bar}
        className="h-full w-full origin-left bg-primary rtl:origin-right"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  )
}
