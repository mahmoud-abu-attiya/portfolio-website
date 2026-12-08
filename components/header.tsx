"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { useTranslations } from "next-intl"

import { BrandMark } from "@/components/brand-mark"
import LanguageSwitcher from "@/components/language-switcher"
import { ModeToggle } from "@/components/mode-toggle"
import { LocalTime } from "@/components/local-time"
import { ScrollProgress } from "@/components/scroll-progress"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/routing"
import { gsap, useGSAP } from "@/lib/gsap"
import { useActiveSection } from "@/hooks/use-active-section"
import { cn } from "@/lib/utils"

const SECTION_IDS = ["about", "work", "skills", "career", "contact"]

export default function Header() {
  const t = useTranslations("Header")
  const [isOpen, setIsOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const panelRef = useRef<HTMLDivElement>(null)

  const navLinks = [
    { href: "#about", label: t("about"), id: "about" },
    { href: "#work", label: t("work"), id: "work" },
    { href: "#skills", label: t("skills"), id: "skills" },
    { href: "#career", label: t("career"), id: "career" },
    { href: "#contact", label: t("contact"), id: "contact" },
  ]

  useEffect(() => {
    if (!isOpen) return

    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus()

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen])

  useGSAP(
    () => {
      if (!isOpen) return

      const panel = panelRef.current
      if (!panel) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(panel, { autoAlpha: 0, yPercent: -1.5, duration: 0.3, ease: "power2.out" })
        gsap.from(panel.querySelectorAll("[data-menu-item]"), {
          autoAlpha: 0,
          y: 16,
          duration: 0.45,
          stagger: 0.045,
          delay: 0.06,
          ease: "power3.out",
        })
      })

      return () => mm.revert()
    },
    { scope: panelRef, dependencies: [isOpen] },
  )

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/85">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-foreground"
            onClick={() => setIsOpen(false)}
          >
            <span className="sr-only">{t("home")}</span>
            <BrandMark className="h-7 text-primary transition-transform duration-500 group-hover:-rotate-6" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] sm:text-[11px]">
                Mahmoud Abu-Attiya
              </span>
              <span className="label mt-1.5 text-[9px] text-muted-foreground sm:text-[10px]">
                {t("role")}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={t("primaryNav")}>
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={cn(
                  "group relative inline-flex items-center gap-2 px-3 py-2 text-[13px] font-medium transition-colors",
                  active === link.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full transition-colors",
                    active === link.id ? "bg-primary" : "bg-border group-hover:bg-muted-foreground",
                  )}
                />
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LocalTime label={t("cairo")} className="hidden xl:inline-flex" />
            <span aria-hidden="true" className="hidden h-4 w-px bg-border xl:block" />
            <LanguageSwitcher />
            <ModeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={isOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {isOpen ? (
        <div
          id="mobile-nav"
          ref={panelRef}
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto border-t border-border bg-background px-5 pb-8 pt-6 lg:hidden"
        >
          <nav className="flex flex-col" aria-label={t("mobileNav")}>
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                data-menu-item
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center justify-between border-b border-border py-4 text-3xl font-bold tracking-[-0.02em] transition-colors",
                  active === link.id ? "text-primary" : "text-foreground",
                )}
              >
                {link.label}
                <ArrowUpRight className="h-5 w-5 text-muted-foreground rtl:-scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-8">
            <p data-menu-item className="label flex items-center gap-2 text-muted-foreground">
              <span className="size-1.5 rounded-full bg-live motion-safe:animate-pulse-dot" />
              {t("available")}
            </p>
            <a
              href="mailto:mahmoud.abuattiya106@gmail.com"
              data-menu-item
              className="link-underline text-sm text-muted-foreground"
            >
              mahmoud.abuattiya106@gmail.com
            </a>
            <LocalTime label={t("cairo")} className="flex" alwaysLabel />
          </div>
        </div>
      ) : null}
    </>
  )
}
