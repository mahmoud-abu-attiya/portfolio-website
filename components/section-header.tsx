import { cn } from "@/lib/utils"

type Props = {
  title: string
  intro?: string
  action?: React.ReactNode
  tone?: "light" | "dark"
  className?: string
}

export function SectionHeader({ title, intro, action, tone = "light", className }: Props) {
  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-6 border-t pt-6 md:flex-row md:items-end md:justify-between",
        tone === "dark" ? "border-white/15" : "border-border",
        className,
      )}
    >
      <div className="max-w-2xl">
        <h2 className="display text-[clamp(2.2rem,4.6vw,3.6rem)]">{title}</h2>
        {intro ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-pretty text-[15px] leading-7 sm:text-base",
              tone === "dark" ? "text-white/60" : "text-muted-foreground",
            )}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
