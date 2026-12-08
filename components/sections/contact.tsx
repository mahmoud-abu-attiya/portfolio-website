"use client"

import { useState } from "react"
import emailjs from "@emailjs/browser"
import { z } from "zod"
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RevealGroup } from "@/components/reveal"
import { useToast } from "@/hooks/use-toast"

const socials = [
  { name: "GitHub", href: "https://github.com/mahmoud-abu-attiya", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mahmoud-abu-attiya-978496210/",
    icon: Linkedin,
  },
  { name: "Instagram", href: "https://www.instagram.com/mahmoud_abu_attiya/", icon: Instagram },
  { name: "WhatsApp", href: "https://wa.me/+201017166378", icon: MessageCircle },
]

export default function Contact() {
  const t = useTranslations("Contact")
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})

  const schema = z.object({
    name: z.string().trim().min(1, t("validation.nameRequired")),
    email: z
      .string()
      .trim()
      .min(1, t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    message: z.string().trim().min(1, t("validation.messageRequired")),
  })

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    const parsed = schema.safeParse(formData)
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {}
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0]
        if (key) nextErrors[String(key)] ??= issue.message
      })
      setErrors(nextErrors)
      toast({
        title: t("toast.validationTitle"),
        description: t("toast.validationBody"),
        variant: "destructive",
      })
      return
    }

    setErrors({})
    setIsLoading(true)

    try {
      await emailjs.send("service_y5ggft9", "template_vgg0stb", formData, {
        publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      })
      toast({ title: t("toast.successTitle"), description: t("toast.successBody") })
      setFormData({ name: "", email: "", message: "" })
    } catch {
      toast({
        title: t("toast.errorTitle"),
        description: t("toast.errorBody"),
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const contactRows = [
    {
      icon: Mail,
      label: t("info.email"),
      value: "mahmoud.abuattiya106@gmail.com",
      href: "mailto:mahmoud.abuattiya106@gmail.com",
      dir: "ltr" as const,
    },
    {
      icon: Phone,
      label: t("info.phone"),
      value: "+20 101 716 6378",
      href: "tel:+201017166378",
      dir: "ltr" as const,
    },
    {
      icon: MapPin,
      label: t("info.location"),
      value: t("info.locationValue"),
      href: "https://maps.google.com/?q=Giza,+Egypt",
      dir: undefined,
    },
  ]

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border py-20 md:py-28">
      <RevealGroup className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 data-reveal className="display text-[clamp(2.6rem,5.4vw,4.6rem)]">{t("title")}</h2>
            <p data-reveal className="mt-5 max-w-md text-pretty text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t("intro")}
            </p>

            <a
              href="mailto:mahmoud.abuattiya106@gmail.com"
              data-reveal
              className="group mt-8 inline-flex items-start gap-3 text-[15px] font-semibold text-primary sm:text-2xl"
            >
              <span className="break-all border-b border-primary/30 pb-1 transition-colors group-hover:border-primary">
                mahmoud.abuattiya106@gmail.com
              </span>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </a>

            <dl className="mt-10 border-t border-border">
              {contactRows.map((row) => (
                <div
                  key={row.label}
                  data-reveal
                  className="flex items-center gap-3 border-b border-border py-4 sm:gap-4"
                >
                  <row.icon data-reveal-icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <dt className="label w-16 shrink-0 text-muted-foreground sm:w-20">{row.label}</dt>
                  <dd className="min-w-0 break-all text-[13px] sm:text-sm">
                    <a
                      href={row.href}
                      dir={row.dir}
                      className="inline-block break-all hover:text-primary"
                    >
                      {row.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
              {socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <item.icon data-reveal-icon className="h-4 w-4" />
                </a>
              ))}
              <span className="label ms-2 flex items-center gap-2 text-muted-foreground">
                <span className="size-1.5 bg-live motion-safe:animate-pulse-dot" aria-hidden="true" />
                {t("available")}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <form
              data-reveal
              onSubmit={handleSubmit}
              noValidate
              className="border border-border bg-card p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border pb-4">
                <h3 className="text-lg font-bold">{t("form.title")}</h3>
                <span className="label hidden text-muted-foreground sm:inline">{t("form.note")}</span>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="name" className="label mb-2 block text-muted-foreground">
                    {t("form.name")}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder={t("form.placeholderName")}
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-2 text-[12px] text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="label mb-2 block text-muted-foreground">
                    {t("form.email")}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    dir="ltr"
                    placeholder={t("form.placeholderEmail")}
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-2 text-[12px] text-destructive">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="message" className="label mb-2 block text-muted-foreground">
                    {t("form.message")}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={t("form.placeholderMessage")}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-2 text-[12px] text-destructive">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <Button type="submit" className="group w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t("form.sending")}
                    </>
                  ) : (
                    <>
                      {t("form.submit")}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </RevealGroup>
    </section>
  )
}
