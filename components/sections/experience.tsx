import { ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"

import { CareerRail } from "@/components/career-rail"
import { RevealGroup } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"

export default function Experience() {
  const t = useTranslations("Experience")

  const roles = [
    {
      key: "dg",
      date: t("roles.dg.date"),
      role: t("roles.dg.position"),
      company: t("roles.dg.company"),
      type: t("roles.dg.type"),
      current: true,
      bullets: t.raw("roles.dg.bullets") as string[],
      stack: ["Next.js", "TypeScript", "Supabase", "Clerk", "PostgreSQL", "Docker"],
    },
    {
      key: "itp",
      date: t("roles.itp.date"),
      role: t("roles.itp.position"),
      company: t("roles.itp.company"),
      type: t("roles.itp.type"),
      current: false,
      bullets: t.raw("roles.itp.bullets") as string[],
      stack: ["React", "Next.js", "Supabase", "Redux"],
    },
    {
      key: "wesam",
      date: t("roles.wesam.date"),
      role: t("roles.wesam.position"),
      company: t("roles.wesam.company"),
      type: t("roles.wesam.type"),
      current: false,
      bullets: t.raw("roles.wesam.bullets") as string[],
      stack: ["Next.js", "REST APIs", "Performance", "SEO"],
    },
    {
      key: "orizon",
      date: t("roles.orizon.date"),
      role: t("roles.orizon.position"),
      company: t("roles.orizon.company"),
      type: t("roles.orizon.type"),
      current: false,
      bullets: t.raw("roles.orizon.bullets") as string[],
      stack: ["HTML", "SCSS", "JavaScript", "Figma", "Lighthouse"],
    },
  ]

  const education = [
    { key: "iti", title: t("education.iti.title"), meta: t("education.iti.meta") },
    { key: "ba", title: t("education.ba.title"), meta: t("education.ba.meta") },
  ]

  return (
    <section id="career" className="scroll-mt-20 py-20 md:py-28">
      <RevealGroup className="container">
        <SectionHeader
          title={t("title")}
          intro={t("intro")}
          action={
            <a
              href="https://github.com/mahmoud-abu-attiya"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm font-medium text-primary"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        <ol className="relative mt-12 md:ps-8">
          <CareerRail />
          {roles.map((role, index) => (
            <li
              key={role.key}
              data-reveal
              className="grid gap-4 border-t border-border py-8 md:grid-cols-[190px_1fr] md:gap-10 md:py-10"
            >
              <div>
                <p className="font-mono text-[12px] leading-5 text-muted-foreground">
                  <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mx-2 text-border">/</span>
                  {role.date}
                </p>
                <p className="mt-2 flex items-center gap-2 text-[12px] text-muted-foreground">
                  {role.current ? (
                    <span
                      className="size-1.5 bg-live motion-safe:animate-pulse-dot"
                      aria-hidden="true"
                    />
                  ) : null}
                  {role.type}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl font-bold tracking-[-0.01em] sm:text-2xl">{role.role}</h3>
                  <p className="text-sm font-medium text-primary">{role.company}</p>
                </div>

                <ul className="mt-4 space-y-2">
                  {role.bullets.map((bullet, bulletIndex) => (
                    <li
                      key={bulletIndex}
                      className="flex gap-3 text-[15px] leading-7 text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[13px] h-px w-3 shrink-0 bg-foreground/25"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-[11px] leading-5 text-muted-foreground/80">
                  {role.stack.join(" · ")}
                </p>
              </div>
            </li>
          ))}

          <li
            data-reveal
            className="grid gap-4 border-t border-border py-6 md:grid-cols-[190px_1fr] md:gap-10"
          >
            <p className="font-mono text-[12px] text-muted-foreground">{t("military.date")}</p>
            <p className="text-[15px] text-muted-foreground">
              <span className="font-semibold text-foreground">{t("military.title")}</span>
              <span className="mx-2 text-border">/</span>
              {t("military.status")}
            </p>
          </li>
        </ol>

        <div
          data-reveal
          className="mt-14 grid gap-6 border-t border-border pt-6 md:grid-cols-[190px_1fr] md:gap-10"
        >
          <h3 className="label text-muted-foreground">{t("education.title")}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((item) => (
              <div key={item.key}>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealGroup>
    </section>
  )
}
