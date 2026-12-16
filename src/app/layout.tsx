import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Manrope } from "next/font/google"
import "./globals.css"
import { site } from "@/content/site"
import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { PageTransition } from "@/components/providers/page-transition"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Analytics, ScrollProgress, WhatsAppButton } from "@/components/layout/extras"
import { Toaster } from "@/components/ui/sonner"

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" })
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Reimagining Restaurant Infrastructure`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Restaurant-as-a-Service",
    "restaurant infrastructure",
    "food mall",
    "highway food mall",
    "plug-and-play restaurant space",
    "restaurant expansion India",
    "Navigate Food Malls",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Reimagining Restaurant Infrastructure`,
    description: site.description,
    images: [{ url: "/images/highway-mumbai.jpg", width: 2200, height: 1467 }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
}

export const viewport: Viewport = {
  themeColor: "#0f0e0d",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${instrument.variable}`}>
      <body className="min-h-screen bg-paper text-ink">
        <SmoothScroll>
          <PageTransition>
            <ScrollProgress />
            <Header />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
          </PageTransition>
        </SmoothScroll>
        <Toaster position="bottom-left" theme="light" />
        <Analytics />
      </body>
    </html>
  )
}
