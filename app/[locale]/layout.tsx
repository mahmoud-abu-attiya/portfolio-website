import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Archivo, Cairo, JetBrains_Mono } from "next/font/google"
import { notFound } from "next/navigation"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations } from "next-intl/server"

import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ScrollRefresh } from "@/components/scroll-refresh"
import { Toaster } from "@/components/ui/toaster"
import { routing } from "@/i18n/routing"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Seo" })
  const title = t("title")
  const description = t("description")

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ??
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
    ),
    title,
    description,
    applicationName: "Mahmoud Abu-Attiya",
    authors: [{ name: "Mahmoud Abu-Attiya", url: "https://github.com/mahmoud-abu-attiya" }],
    creator: "Mahmoud Abu-Attiya",
    keywords: [
      "Mahmoud Abu-Attiya",
      "frontend engineer",
      "frontend developer",
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "RTL",
      "Egypt",
      "Giza",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      siteName: "Mahmoud Abu-Attiya",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
    icons: {
      icon: "/favicon.ico",
    },
    robots: { index: true, follow: true },
  }
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  const messages = await getMessages()

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mahmoud Abu-Attiya",
    alternateName: "Mida",
    jobTitle: "Frontend Engineer",
    email: "mailto:mahmoud.abuattiya106@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Giza",
      addressCountry: "EG",
    },
    sameAs: [
      "https://github.com/mahmoud-abu-attiya",
      "https://www.linkedin.com/in/mahmoud-abu-attiya-978496210/",
      "https://www.instagram.com/mahmoud_abu_attiya/",
    ],
  }

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body
        className={`${archivo.variable} ${jetbrains.variable} ${cairo.variable} font-sans`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
            >
              {locale === "ar" ? "روح للمحتوى" : "Skip to content"}
            </a>
            <Header />
            <ScrollRefresh />
            {children}
            <Toaster />
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  )
}
