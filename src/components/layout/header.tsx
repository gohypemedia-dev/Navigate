"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import { useLenis } from "lenis/react"
import { cn } from "@/lib/utils"
import { navigation, site } from "@/content/site"
import { TransitionLink } from "@/components/transition-link"
import { ArrowLink, Logo } from "@/components/ui-kit"

const EASE = [0.76, 0, 0.24, 1] as const

export function Header() {
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const lenis = useLenis()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  // the menu remembers the page it was opened on, so it closes itself on navigation
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 80)
    setHidden(y > prev && y > 320)
  })

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open, lenis])

  const solid = scrolled && !open
  const darkContent = solid || open
  const links = navigation.filter((n) => n.href !== "/partner")

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-[background-color,backdrop-filter,color,border-color] duration-500",
            solid
              ? "border-b border-ink/10 bg-marble/90 text-ink backdrop-blur-xl"
              : open
                ? "border-b border-transparent text-ink"
                : "border-b border-transparent text-paper"
          )}
        >
          <div className={cn("container-x flex items-center justify-between transition-[height] duration-500", solid ? "h-[72px]" : "h-[92px]")}>
            <TransitionLink href="/" aria-label={`${site.name} — home`} className="relative z-10">
              <Logo tone={darkContent ? "brand" : "light"} />
            </TransitionLink>

            <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
              {links.map((item) => {
                const active = pathname.startsWith(item.href)
                return (
                  <TransitionLink
                    key={item.href}
                    href={item.href}
                    className={cn("link-underline py-1 text-[13px] font-medium tracking-wide", active && "bg-[length:100%_1px]")}
                  >
                    {item.label}
                  </TransitionLink>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              <ArrowLink
                href="/partner"
                variant={solid ? "dark" : "light"}
                className="hidden h-11 sm:inline-flex"
              >
                Partner With Us
              </ArrowLink>
              <button
                type="button"
                onClick={() => setOpenOn(open ? null : pathname)}
                aria-expanded={open}
                aria-controls="site-menu"
                className="relative z-10 flex h-11 items-center gap-3 rounded-full px-2 text-[13px] font-semibold tracking-wide lg:hidden"
              >
                <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
                <span className="relative block h-3 w-7">
                  <span className={cn("absolute left-0 h-px w-full bg-current transition-all duration-500", open ? "top-1.5 rotate-45" : "top-0")} />
                  <span className={cn("absolute left-0 h-px bg-current transition-all duration-500", open ? "top-1.5 w-full -rotate-45" : "top-3 w-2/3")} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MenuOverlay pathname={pathname} />}</AnimatePresence>
    </>
  )
}

function MenuOverlay({ pathname }: { pathname: string }) {
  return (
    <motion.div
      id="site-menu"
      className="bg-marble fixed inset-0 z-40 flex flex-col text-ink"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <nav className="container-x flex flex-1 flex-col justify-center gap-1 pt-24" aria-label="Mobile">
        {navigation.map((item, i) => (
          <div key={item.href} className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              exit={{ y: "110%" }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
            >
              <TransitionLink
                href={item.href}
                className={cn(
                  "group flex items-baseline gap-4 py-1 fs-menu leading-[1.05] font-medium tracking-[-0.03em]",
                  pathname.startsWith(item.href) ? "text-brand" : "text-ink/55 hover:text-ink"
                )}
              >
                <span className="text-xs tracking-widest text-ink/40">0{i + 1}</span>
                <span className="transition-transform duration-500 group-hover:translate-x-3">{item.label}</span>
              </TransitionLink>
            </motion.div>
          </div>
        ))}
      </nav>
      <motion.div
        className="container-x flex flex-col gap-2 border-t border-ink/10 py-8 text-sm text-ink/60 sm:flex-row sm:justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.6 } }}
        exit={{ opacity: 0 }}
      >
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        <span>{site.tagline}</span>
      </motion.div>
    </motion.div>
  )
}
