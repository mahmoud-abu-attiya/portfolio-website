import Image, { type StaticImageData } from "next/image"
import { ArrowUpRight, Github } from "lucide-react"
import { useTranslations } from "next-intl"

import dgMenu from "@/public/Projects/dg-menu.png"
import stalker from "@/public/Projects/stalker-rat.png"
import lama from "@/public/Projects/lama.png"
import arabCenter from "@/public/Projects/center.png"
import nees from "@/public/Projects/nees.png"
import brainwave from "@/public/Projects/brainwave.png"

import { RevealGroup } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"
import { SpotlightCard } from "@/components/spotlight-card"

type Project = {
  key: string
  title: string
  description: string
  image: StaticImageData
  live: string
  code?: string
  stack: string[]
}

const featured: Project = {
  key: "dg",
  title: "DG Menus",
  description: "",
  image: dgMenu,
  live: "https://dgmenus.com",
  code: "https://github.com/mahmoud-abu-attiya/dg-menu",
  stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Clerk", "Docker"],
}

const projects: Project[] = [
  {
    key: "stalker",
    title: "Stalker Rat",
    description: "",
    image: stalker,
    live: "https://staker-rat-v2.vercel.app/",
    code: "https://github.com/mahmoud-abu-attiya/staker-rat-v2",
    stack: ["Next.js", "JavaScript", "Tailwind CSS"],
  },
  {
    key: "lama",
    title: "LAMA",
    description: "",
    image: lama,
    live: "https://lama-beta-seven.vercel.app/",
    code: "https://github.com/mahmoud-abu-attiya/next-ecommerce",
    stack: ["Next.js", "TypeScript", "Zustand", "WIX API"],
  },
  {
    key: "center",
    title: "Arab Center",
    description: "",
    image: arabCenter,
    live: "https://arab-centre.vercel.app/",
    stack: ["Next.js", "Redux Toolkit", "Axios", "Tailwind CSS"],
  },
  {
    key: "nees",
    title: "NEES",
    description: "",
    image: nees,
    live: "https://nees.vercel.app/dashboard",
    code: "https://github.com/mahmoud-abu-attiya/dashboard",
    stack: ["React", "JavaScript", "Material UI"],
  },
]

const alsoShipped: Project[] = [
  {
    key: "planora",
    title: "Planora",
    description: "",
    image: brainwave,
    live: "",
    stack: ["React", "Supabase", "Redux", "Tailwind CSS"],
  },
  {
    key: "lumio",
    title: "Lumio",
    description: "",
    image: brainwave,
    live: "",
    stack: ["Next.js", "TypeScript", "RTL"],
  },
  {
    key: "steaktown",
    title: "Steak Town",
    description: "",
    image: brainwave,
    live: "",
    stack: ["Vanilla JS", "CSS3", "SEO"],
  },
  {
    key: "brainwave",
    title: "BrainWave",
    description: "",
    image: brainwave,
    live: "https://beack.vercel.app/",
    code: "https://github.com/mahmoud-abu-attiya/beack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
]

function ProjectLinks({
  project,
  liveLabel,
  codeLabel,
  privateLabel,
}: {
  project: Project
  liveLabel: string
  codeLabel: string
  privateLabel: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8fb4ff] hover:text-white"
        >
          {liveLabel}
          <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
        </a>
      ) : null}
      {project.code ? (
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-1.5 text-[13px] font-medium text-white/60 hover:text-white"
        >
          <Github className="h-3.5 w-3.5" />
          {codeLabel}
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-[13px] text-white/55">
          <Github className="h-3.5 w-3.5" />
          {privateLabel}
        </span>
      )}
    </div>
  )
}

export default function Projects() {
  const t = useTranslations("Projects")

  return (
    <section id="work" className="scroll-mt-20 bg-ink py-20 text-[#f3f1eb] md:py-28">
      <RevealGroup className="container">
        <SectionHeader
          tone="dark"
          title={t("title")}
          intro={t("intro")}
          action={
            <a
              href="https://github.com/mahmoud-abu-attiya?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"
            >
              {t("allRepos")}
              <Github className="h-4 w-4" />
            </a>
          }
        />

        <SpotlightCard className="mt-10 lg:mt-12">
          <article data-reveal className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <a
              href={featured.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden border border-white/12 bg-white/[0.03] lg:col-span-7"
            >
              <Image
                src={featured.image}
                alt={featured.title}
                sizes="(max-width: 1024px) 100vw, 760px"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <span className="absolute start-3 top-3 inline-flex items-center gap-2 bg-ink/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
                <span className="size-1.5 bg-[#ff6a4d]" aria-hidden="true" />
                {t("featuredBadge")}
              </span>
            </a>

            <div className="lg:col-span-5">
              <p className="label text-white/55">{t("featuredMeta")}</p>
              <h3 className="display mt-3 text-[clamp(2.2rem,4.2vw,3.2rem)]">{featured.title}</h3>
              <p className="mt-4 text-[15px] leading-7 text-white/65">{t("items.dg.description")}</p>

              <p className="mt-5 font-mono text-[11px] leading-6 text-white/55">
                {featured.stack.join(" · ")}
              </p>

              <div className="mt-6">
                <ProjectLinks
                  project={featured}
                  liveLabel={t("live")}
                  codeLabel={t("code")}
                  privateLabel={t("private")}
                />
              </div>
            </div>
          </article>
        </SpotlightCard>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.key}
              data-reveal
              className="group flex flex-col border border-white/10 bg-white/[0.02] transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-white/[0.04]"
            >
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden border-b border-white/10"
                aria-label={`${t("live")} — ${project.title}`}
                tabIndex={-1}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  sizes="(max-width: 768px) 100vw, 620px"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-[-0.01em]">{project.title}</h3>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/25 transition-colors group-hover:text-primary rtl:-scale-x-100" />
                </div>
                <p className="mt-2 text-[14px] leading-6 text-white/55">
                  {t(`items.${project.key}.description`)}
                </p>
                <p className="mt-4 font-mono text-[10px] leading-5 text-white/55">
                  {project.stack.join(" · ")}
                </p>
                <div className="mt-auto pt-5">
                  <ProjectLinks
                    project={project}
                    liveLabel={t("live")}
                    codeLabel={t("code")}
                    privateLabel={t("private")}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <div data-reveal className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-5">
            <h3 className="label text-white/55">{t("alsoTitle")}</h3>
            <p className="text-[13px] text-white/55">{t("alsoIntro")}</p>
          </div>

          <ul>
            {alsoShipped.map((project) => (
              <li
                key={project.key}
                data-reveal
                className="grid gap-2 border-b border-white/10 py-5 md:grid-cols-[220px_1fr_auto] md:items-baseline md:gap-8"
              >
                <h4 className="text-base font-bold">{project.title}</h4>
                <p className="text-[14px] leading-6 text-white/55">
                  {t(`more.${project.key}`)}
                </p>
                <p className="font-mono text-[10px] text-white/55">{project.stack.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </RevealGroup>
    </section>
  )
}
