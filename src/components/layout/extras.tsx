"use client"

import Script from "next/script"
import { useState } from "react"
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion"
import { site } from "@/content/site"

/** Thin brand-coloured scroll progress bar at the very top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-brand" />
}

/** Floating WhatsApp shortcut — hidden automatically until a real number is configured. */
export function WhatsAppButton() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  // appear once the visitor has scrolled past the hero, so it never covers hero CTAs
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 500))

  const digits = site.contact.whatsapp.replace(/\D/g, "")
  if (!digits || /^910{6,}$|^0+$/.test(digits)) return null

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(
    "Hello Navigate Food Malls, I'd like to discuss a partnership."
  )}`
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.08 }}
      className="fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_40px_-8px_rgba(0,0,0,0.45)] sm:right-8 sm:bottom-8"
    >
      <svg viewBox="0 0 32 32" className="size-7 fill-current" aria-hidden>
        <path d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.1.56 4.16 1.62 5.97L4 27l6.25-1.6a12.1 12.1 0 0 0 5.79 1.47h.01c6.63 0 12.03-5.36 12.03-11.96C28.08 8.36 22.68 3 16.04 3Zm0 21.86h-.01a10 10 0 0 1-5.1-1.39l-.37-.22-3.71.95.99-3.6-.24-.37a9.86 9.86 0 0 1-1.53-5.27c0-5.48 4.5-9.94 10-9.94 5.5 0 9.98 4.46 9.98 9.94 0 5.49-4.49 9.9-10.01 9.9Zm5.48-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.46-2.41-1.47-.89-.79-1.49-1.76-1.67-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.71.22 1.36.19 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </motion.a>
  )
}

/** Google Analytics 4 — active only when NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID
  if (!id) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  )
}
