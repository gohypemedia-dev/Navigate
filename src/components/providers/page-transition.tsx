"use client"

import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { animate } from "framer-motion"
import { useLenis } from "lenis/react"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { ScrollTrigger } from "@/lib/gsap"

type Ctx = {
  /** Navigate with the curtain transition. */
  navigate: (href: string) => void
  /** True once the current page is revealed — use it to start hero animations. */
  ready: boolean
}

const TransitionContext = createContext<Ctx>({ navigate: () => {}, ready: true })
export const usePageTransition = () => useContext(TransitionContext)

const EASE = [0.76, 0, 0.24, 1] as const

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const lenis = useLenis()

  const brandRef = useRef<HTMLDivElement>(null)
  const inkRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)

  const [ready, setReady] = useState(false)
  const busy = useRef(false)
  const pendingPath = useRef<string | null>(null)
  const lastPath = useRef(pathname)

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const reveal = useCallback(async () => {
    const brand = brandRef.current
    const ink = inkRef.current
    const mark = markRef.current
    if (!brand || !ink || !mark) return
    const d = reduced() ? 0 : 1

    lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    requestAnimationFrame(() => ScrollTrigger.refresh())

    setReady(true)
    animate(mark, { opacity: 0, y: -24 }, { duration: 0.35 * d, ease: "easeIn" })
    await Promise.all([
      animate(brand, { y: "-100%" }, { duration: 0.9 * d, ease: EASE }),
      animate(ink, { y: "-100%" }, { duration: 0.9 * d, ease: EASE, delay: 0.1 * d }),
    ])
    // park the curtains below the viewport for the next transition
    await Promise.all([
      animate(ink, { y: "100%" }, { duration: 0 }),
      animate(brand, { y: "100%" }, { duration: 0 }),
    ])
    brand.style.pointerEvents = "none"
    busy.current = false
  }, [lenis])

  // Intro: curtain starts closed, then lifts once the first page is painted.
  useEffect(() => {
    const t = setTimeout(reveal, reduced() ? 0 : 900)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // When the route actually changes, lift the curtain.
  useEffect(() => {
    if (pathname === lastPath.current) return
    lastPath.current = pathname
    if (pendingPath.current) {
      pendingPath.current = null
      reveal()
    }
  }, [pathname, reveal])

  const navigate = useCallback(
    async (href: string) => {
      const url = new URL(href, window.location.href)
      if (url.pathname === window.location.pathname) {
        router.push(url.pathname + url.search + url.hash, { scroll: false })
        lenis?.scrollTo(url.hash || 0, { duration: 1.2 })
        return
      }
      if (busy.current) return
      busy.current = true

      const brand = brandRef.current!
      const ink = inkRef.current!
      const mark = markRef.current!
      const d = reduced() ? 0 : 1
      brand.style.pointerEvents = "auto"

      await animate(mark, { opacity: 0, y: 24 }, { duration: 0 })
      await Promise.all([
        animate(ink, { y: "0%" }, { duration: 0.75 * d, ease: EASE }),
        animate(brand, { y: "0%" }, { duration: 0.75 * d, ease: EASE, delay: 0.1 * d }),
      ])
      animate(mark, { opacity: 1, y: 0 }, { duration: 0.4 * d, ease: "easeOut" })
      setReady(false)

      pendingPath.current = url.pathname
      router.push(url.pathname + url.search + url.hash, { scroll: false })

      // Safety net: never leave the curtain closed.
      setTimeout(() => {
        if (pendingPath.current) {
          pendingPath.current = null
          reveal()
        }
      }, 4000)
    },
    [lenis, reveal, router]
  )

  return (
    <TransitionContext.Provider value={{ navigate, ready }}>
      {children}

      <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
        <div ref={brandRef} className="pointer-events-auto absolute inset-0 bg-brand will-change-transform">
          <div className="absolute inset-0 flex items-center justify-center">
            <div ref={markRef} className="flex flex-col items-center gap-6">
              <Image
                src="/brand/logo-white.png"
                alt=""
                width={523}
                height={152}
                className="h-auto w-[220px] sm:w-[280px]"
                preload
              />
            </div>
          </div>
        </div>
        <div ref={inkRef} className="absolute inset-0 bg-ink will-change-transform" style={{ zIndex: -1 }} />
      </div>
    </TransitionContext.Provider>
  )
}
