"use client"

import { useEffect, useRef } from "react"
import { ReactLenis, useLenis, type LenisRef } from "lenis/react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

/** Keeps GSAP ScrollTrigger in sync with every Lenis scroll frame. */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger
 * parallax and pinning stay perfectly in sync with the scroll.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    // Gentle lag smoothing avoids violent scroll jumps after brief mobile frame pauses
    gsap.ticker.lagSmoothing(500, 33)
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -80 },
      }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}
