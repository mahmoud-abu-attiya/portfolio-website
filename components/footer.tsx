import { Github, Instagram, Linkedin, Mail, ArrowUp } from "lucide-react"
import { useTranslations } from "next-intl"

import { BrandMark } from "@/components/brand-mark"
import { LocalTime } from "@/components/local-time"
import { RevealGroup } from "@/components/reveal"
import { Link } from "@/i18n/routing"

const socials = [
  { name: "GitHub", href: "https://github.com/mahmoud-abu-attiya", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mahmoud-abu-attiya-978496210/",
    icon: Linkedin,
  },
  { name: "Instagram", href: "https://www.instagram.com/mahmoud_abu_attiya/", icon: Instagram },
  { name: "Email", href: "mailto:mahmoud.abuattiya106@gmail.com", icon: Mail },
]

export default function Footer() {
  const t = useTranslations("Footer")
  const year = new Date().getFullYear()

  const nav = [
    { href: "#about", label: t("about") },
    { href: "#work", label: t("work") },
    { href: "#skills", label: t("skills") },
    { href: "#career", label: t("career") },
    { href: "#contact", label: t("contact") },
  ]

  return (
    <footer className="border-t border-white/10 bg-ink text-[#f3f1eb]">
      <RevealGroup className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div data-reveal>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="sr-only">{t("home")}</span>
              <BrandMark className="h-8 text-[#7fa8ff]" />
              <span className="text-sm font-extrabold uppercase tracking-[0.14em]">
                Mahmoud Abu-Attiya
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-6 text-white/60">{t("blurb")}</p>
            <p className="label mt-6 flex items-center gap-2 text-white/50">
              <span className="size-1.5 rounded-full bg-[#ff6a4d] motion-safe:animate-pulse-dot" />
              {t("available")}
            </p>
          </div>

          <div data-reveal>
            <h2 className="label text-white/55">{t("navigate")}</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-white/75 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal>
            <h2 className="label text-white/55">{t("elsewhere")}</h2>
            <ul className="mt-4 space-y-2.5">
              {socials.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="link-underline group text-sm text-white/75 hover:text-white"
                  >
                    <item.icon className="h-3.5 w-3.5 text-white/55 group-hover:text-[#7fa8ff]" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="mailto:mahmoud.abuattiya106@gmail.com"
              className="mt-6 block text-sm font-medium text-[#7fa8ff] hover:text-white"
            >
              mahmoud.abuattiya106@gmail.com
            </a>
          </div>
        </div>

        <div
          data-reveal
          className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-white/55 md:flex-row md:items-center md:justify-between"
        >
          <p>
            © {year} Mahmoud Abu-Attiya. {t("rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="label text-white/55">{t("location")}</span>
            <LocalTime label={t("cairo")} className="text-white/55 [&_time]:text-white/80" />
            <span className="label text-white/55">{t("builtWith")}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-white/70 hover:text-white"
            >
              {t("backToTop")}
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </RevealGroup>
    </footer>
  )
}
