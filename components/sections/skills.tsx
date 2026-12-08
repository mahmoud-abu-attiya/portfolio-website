import {
  Code2,
  Database,
  Gauge,
  Layers,
  Palette,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import { useTranslations } from "next-intl"

import { RevealGroup } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"

type Group = {
  key: "frontend" | "frameworks" | "styling" | "backend" | "ai" | "tools" | "practice"
  icon: LucideIcon
  skills: string[]
}

const groups: Group[] = [
  {
    key: "frontend",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    key: "frameworks",
    icon: Layers,
    skills: ["React", "Next.js", "Angular", "Redux", "Zustand"],
  },
  {
    key: "styling",
    icon: Palette,
    skills: ["Tailwind CSS", "Bootstrap", "SASS / SCSS", "shadcn/ui", "Material UI"],
  },
  {
    key: "backend",
    icon: Database,
    skills: ["Supabase", "PostgreSQL", "REST APIs", "Clerk"],
  },
  {
    key: "ai",
    icon: Sparkles,
    skills: ["LLM integration", "Prompt engineering", "AI data extraction"],
  },
  {
    key: "tools",
    icon: Wrench,
    skills: ["Git", "GitHub Actions", "Docker", "Webpack", "Vite", "Figma"],
  },
  {
    key: "practice",
    icon: Gauge,
    skills: ["Performance", "SEO", "Responsive design", "Accessibility", "Agile"],
  },
]

export default function Skills() {
  const t = useTranslations("Skills")

  return (
    <section id="skills" className="scroll-mt-20 border-t border-border bg-muted/45 py-20 md:py-28">
      <RevealGroup className="container">
        <SectionHeader title={t("title")} intro={t("intro")} />

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const Icon = group.icon

            return (
              <div key={group.key} className="border-t border-foreground/15 pt-4">
                <div data-reveal className="flex items-center gap-2.5">
                  <Icon
                    data-reveal-icon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-primary"
                  />
                  <h3 className="text-lg font-bold tracking-[-0.01em]">
                    {t(`groups.${group.key}`)}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      data-reveal
                      className="rounded-[2px] border border-border bg-background px-2.5 py-1.5 text-[13px] font-medium leading-none text-foreground/90 transition-colors hover:border-primary hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <p data-reveal className="mt-10 max-w-3xl border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
          {t("note")}
        </p>
      </RevealGroup>
    </section>
  )
}
