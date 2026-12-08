"use client"

import Image from "next/image"
import { useRef } from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"

import portrait from "@/public/about.jpeg"
import { LocalTime } from "@/components/local-time"
import { Ticker } from "@/components/ticker"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/routing"
import { gsap, useGSAP } from "@/lib/gsap"

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "GSAP",
  "RTL / i18n",
  "SEO & Performance",
]

const RULER_TICKS = 34

export default function Hero() {
  const t = useTranslations("Hero")
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isRtl = getComputedStyle(document.documentElement).direction === "rtl"

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

        tl.from(
          "[data-hero-tick]",
          {
            scaleX: 0,
            autoAlpha: 0,
            duration: 0.45,
            stagger: 0.012,
            transformOrigin: isRtl ? "right center" : "left center",
          },
          0.05,
        )
          .from(
            "[data-hero-cross]",
            { autoAlpha: 0, rotation: -90, scale: 0.5, duration: 0.7, ease: "back.out(2)" },
            0.3,
          )
          .from("[data-hero-line] > span", { yPercent: 112, duration: 1.05, stagger: 0.08 }, 0.15)
          .from(
            "[data-hero-fade]",
            { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.09 },
            "-=0.62",
          )
          .from(
            "[data-hero-frame]",
            { autoAlpha: 0, x: isRtl ? -18 : 18, y: 18, duration: 0.9 },
            "-=0.9",
          )
          .fromTo(
            "[data-hero-media]",
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power4.inOut" },
            "-=0.95",
          )
          .from("[data-hero-media] img", { scale: 1.14, duration: 1.6 }, "<")
          .from("[data-hero-bar]", { autoAlpha: 0, y: 10, duration: 0.6 }, "-=0.4")
          .from("[data-hero-ticker]", { autoAlpha: 0, duration: 0.6 }, "-=0.45")

        gsap.fromTo(
          "[data-hero-scroll-dot]",
          { yPercent: -140 },
          {
            yPercent: 430,
            duration: 2.6,
            repeat: -1,
            repeatDelay: 0.15,
            ease: "power2.inOut",
          },
        )
      })

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const zone = root.current?.querySelector<HTMLElement>("[data-hero-portrait]")
          const media = root.current?.querySelector<HTMLElement>("[data-hero-media]")
          const frame = root.current?.querySelector<HTMLElement>("[data-hero-frame]")
          if (!zone || !media || !frame) return

          const mediaX = gsap.quickTo(media, "x", { duration: 0.9, ease: "power3" })
          const mediaY = gsap.quickTo(media, "y", { duration: 0.9, ease: "power3" })
          const frameX = gsap.quickTo(frame, "x", { duration: 1.1, ease: "power3" })
          const frameY = gsap.quickTo(frame, "y", { duration: 1.1, ease: "power3" })

          const onMove = (event: PointerEvent) => {
            const rect = zone.getBoundingClientRect()
            const nx = (event.clientX - rect.left) / rect.width - 0.5
            const ny = (event.clientY - rect.top) / rect.height - 0.5

            mediaX(nx * 8)
            mediaY(ny * 8)
            frameX(nx * -14)
            frameY(ny * -14)
          }

          const onLeave = () => {
            mediaX(0)
            mediaY(0)
            frameX(0)
            frameY(0)
          }

          zone.addEventListener("pointermove", onMove)
          zone.addEventListener("pointerleave", onLeave)

          return () => {
            zone.removeEventListener("pointermove", onMove)
            zone.removeEventListener("pointerleave", onLeave)
          }
        },
      )

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="top" ref={root} className="relative overflow-hidden border-b border-border pt-16">
      <div
        aria-hidden="true"
        className="grid-paper pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
      />

      <div className="container relative grid min-h-[calc(100svh-8rem)] items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-16 start-0 hidden w-6 min-[1280px]:block"
        >
          <div data-hero-cross className="absolute -top-5 left-1/2 -ml-1.5 size-3">
            <span className="absolute left-0 top-1/2 h-px w-3 bg-primary" />
            <span className="absolute left-1/2 top-0 h-3 w-px bg-primary" />
          </div>
          <div className="flex h-full flex-col justify-between">
            {Array.from({ length: RULER_TICKS }).map((_, index) => (
              <span
                key={index}
                data-hero-tick
                className={`block h-px bg-foreground/20 ${index % 5 === 0 ? "w-6" : "w-3"}`}
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(2.9rem,8.4vw,6rem)] uppercase">
            <span data-hero-line className="block overflow-hidden pb-1">
              <span className="block">{t("nameFirst")}</span>
            </span>
            <span data-hero-line className="block overflow-hidden pb-1">
              <span className="block">
                {t("nameLast")}
                <span className="text-primary">.</span>
              </span>
            </span>
          </h1>

          <div className="mt-6 flex items-start gap-4 md:mt-8">
            <span aria-hidden="true" className="mt-2 hidden h-px w-16 shrink-0 bg-primary sm:block" />
            <p
              data-hero-fade
              className="max-w-[52ch] text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
            >
              {t("lead")}
            </p>
          </div>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="group max-sm:w-full">
              <Link href="#work">
                {t("ctaWork")}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="group max-sm:w-full">
              <Link href="#contact">
                {t("ctaContact")}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </Link>
            </Button>
          </div>

          <dl
            data-hero-fade
            className="mt-10 grid max-w-lg grid-cols-1 gap-y-3 border-t border-border pt-5 text-sm sm:grid-cols-2 sm:gap-x-8"
          >
            <div className="flex flex-col sm:block">
              <dt className="label text-muted-foreground">{t("nowLabel")}</dt>
              <dd className="mt-1 font-medium">{t("nowValue")}</dd>
            </div>
            <div className="flex flex-col sm:block">
              <dt className="label text-muted-foreground">{t("basedLabel")}</dt>
              <dd className="mt-1 font-medium">{t("basedValue")}</dd>
            </div>
          </dl>

          <div data-hero-fade className="mt-9 hidden items-center gap-3 sm:flex">
            <span aria-hidden="true" className="relative flex h-9 w-px overflow-hidden bg-border">
              <span data-hero-scroll-dot className="absolute inset-x-0 top-0 h-2.5 bg-primary" />
            </span>
            <span className="label text-muted-foreground">{t("scroll")}</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div
            data-hero-portrait
            className="relative mx-auto w-full max-w-[380px] lg:ms-auto lg:me-0"
          >
            <div
              data-hero-frame
              aria-hidden="true"
              className="absolute -bottom-3 -end-3 top-3 start-3 border border-primary/45"
            />
            <div
              data-hero-media
              className="frame-ticks relative overflow-hidden border border-foreground/15 bg-muted"
            >
              <Image
                src={portrait}
                alt={t("portraitAlt")}
                priority
                sizes="(max-width: 1024px) 70vw, 380px"
                className="aspect-[4/5] w-full object-cover object-top grayscale-[18%] transition-[filter] duration-700 hover:grayscale-0"
              />

              <div
                data-hero-bar
                className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-ink/90 px-3 py-2.5 text-[#f3f1eb]"
              >
                <span className="label flex items-center gap-2 text-[10px]">
                  <span className="size-1.5 rounded-full bg-[#ff6a4d] motion-safe:animate-pulse-dot" />
                  {t("onAir")}
                </span>
                <LocalTime label={t("cairo")} className="text-white/55 [&_time]:text-white" />
              </div>
            </div>

            <div className="mt-3 flex items-start justify-between gap-4 px-1">
              <div>
                <p className="label text-muted-foreground">{t("station")}</p>
                <p className="mt-1 text-sm font-semibold">{t("stationValue")}</p>
              </div>
              <p className="label whitespace-nowrap text-primary">{t("since")}</p>
            </div>
          </div>
        </div>
      </div>

      <div data-hero-ticker>
        <Ticker label={t("stack")} items={STACK} />
      </div>
    </section>
  )
}
