"use client"

import Image from "next/image"
import { useRef } from "react"
import { animate, useInView, useMotionValue, useTransform, motion } from "framer-motion"
import { useEffect } from "react"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  Parallax image — the photo drifts inside its frame while scrolling */
/* ------------------------------------------------------------------ */

type ParallaxImageProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  /** Strength of the drift, in % of the frame height. */
  speed?: number
  sizes?: string
  preload?: boolean
  /** Reveal the frame with a clip-path wipe when it enters. */
  reveal?: boolean
}

export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  speed = 12,
  sizes = "100vw",
  preload,
  reveal = false,
}: ParallaxImageProps) {
  const frame = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        inner.current,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      )
      if (reveal) {
        gsap.fromTo(
          frame.current,
          { clipPath: "inset(12% 8% 12% 8%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: frame.current, start: "top 85%", once: true },
          }
        )
      }
    },
    { scope: frame }
  )

  return (
    <div ref={frame} className={cn("relative overflow-hidden bg-ink-soft", className)}>
      <div ref={inner} className="absolute inset-x-0 -inset-y-[15%] will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={cn("object-cover", imgClassName)} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Scroll-scrubbed statement — words light up as you scroll           */
/* ------------------------------------------------------------------ */

export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

  useGSAP(
    () => {
      const words = ref.current!.querySelectorAll("[data-word]")
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true },
        }
      )
    },
    { scope: ref }
  )

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word className="inline">
          {w}{" "}
        </span>
      ))}
    </p>
  )
}

/* ------------------------------------------------------------------ */
/*  Animated counter                                                   */
/* ------------------------------------------------------------------ */

export function Counter({
  value,
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number
  suffix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString().padStart(2, "0")
  )

  useEffect(() => {
    if (!inView) return
    const controls = animate(mv, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [inView, mv, value])

  return (
    <span ref={ref} className={className}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Marquee that speeds up / reverses with scroll velocity             */
/* ------------------------------------------------------------------ */

export function Marquee({
  children,
  className,
  duration = 40,
}: {
  children: React.ReactNode
  className?: string
  duration?: number
}) {
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tween = gsap.to(track.current, { xPercent: -50, ease: "none", duration, repeat: -1 })
      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300)
          const dir = self.direction === 1 ? 1 : -1
          gsap.to(tween, {
            timeScale: dir * (1 + Math.abs(v)),
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              gsap.to(tween, { timeScale: dir, duration: 1.2, overwrite: true })
            },
          })
        },
      })
      return () => st.kill()
    },
    { scope: track }
  )

  return (
    <div className={cn("overflow-hidden", className)}>
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
