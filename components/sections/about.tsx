import { useTranslations } from "next-intl"

import { RevealGroup } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"

export default function About() {
  const t = useTranslations("About")
  const highlights = t.raw("highlights") as string[]

  const facts = [
    { label: t("facts.based"), value: t("facts.basedValue") },
    { label: t("facts.experience"), value: t("facts.experienceValue") },
    { label: t("facts.focus"), value: t("facts.focusValue") },
    { label: t("facts.languages"), value: t("facts.languagesValue") },
    { label: t("facts.status"), value: t("facts.statusValue") },
  ]

  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <RevealGroup className="container">
        <SectionHeader title={t("title")} intro={t("intro")} />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <dl className="border-t border-border">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  data-reveal
                  className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-b border-border py-3"
                >
                  <dt className="label text-muted-foreground">{fact.label}</dt>
                  <dd className="text-sm font-medium leading-5">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <p data-reveal className="text-pretty text-xl leading-9 sm:text-2xl sm:leading-10">
              {t("lead")}
            </p>
            <div className="mt-6 space-y-5 text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">
              <p data-reveal>{t("motivation")}</p>
            </div>

            <h3 data-reveal className="label mt-10 text-muted-foreground">
              {t("highlightsTitle")}
            </h3>
            <ul className="mt-4 space-y-3">
              {highlights.map((highlight, index) => (
                <li key={index} data-reveal className="flex gap-3 text-[15px] leading-7">
                  <span
                    aria-hidden="true"
                    className="mt-[11px] size-1.5 shrink-0 bg-primary"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealGroup>
    </section>
  )
}
