"use client"

import { motion, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePageTransition } from "@/components/providers/page-transition"

const EASE = [0.16, 1, 0.3, 1] as const

/* ------------------------------------------------------------------ */
/*  Masked word-by-word text reveal                                    */
/* ------------------------------------------------------------------ */

type RevealTextProps = {
  text: string
  as?: "h1" | "h2" | "h3" | "p" | "span"
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
  /** "view" animates when scrolled into view; "ready" waits for the page transition. */
  trigger?: "view" | "ready"
  /** Words (exact match, punctuation stripped) rendered in the serif italic accent. */
  accent?: string[]
}

export function RevealText({
  text,
  as = "h2",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  trigger = "view",
  accent = [],
}: RevealTextProps) {
  const { ready } = usePageTransition()
  const Tag = motion[as]
  const words = text.split(" ")

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const word: Variants = {
    hidden: { y: "110%", rotate: 4 },
    show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE } },
  }

  const triggerProps =
    trigger === "ready"
      ? { initial: "hidden", animate: ready ? "show" : "hidden" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }

  return (
    <Tag className={className} aria-label={text} {...triggerProps} variants={container}>
      {words.map((w, i) => {
        const isAccent = accent.includes(w.replace(/[.,!?]/g, ""))
        // long hyphenated words (e.g. "Restaurant-as-a-Service") may wrap at the hyphens
        const parts = w.split(/(?<=-)/)
        return parts.map((part, j) => (
          <span key={`${i}-${j}`} aria-hidden className="-mt-[0.1em] -mr-[0.12em] -mb-[0.26em] inline-block overflow-hidden pt-[0.1em] pr-[0.12em] pb-[0.26em] align-top">
            <motion.span
              variants={word}
              className={cn("inline-block origin-top-left will-change-transform", isAccent && "serif-accent", wordClassName)}
            >
              {part}
              {j === parts.length - 1 && i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))
      })}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/*  Fade + rise on scroll                                              */
/* ------------------------------------------------------------------ */

type FadeInProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "section" | "li" | "article" | "p"
}

export function FadeIn({ children, className, delay = 0, y = 40, as = "div" }: FadeInProps) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/*  Staggered list                                                     */
/* ------------------------------------------------------------------ */

export function Stagger({
  children,
  className,
  stagger = 0.1,
}: {
  children: React.ReactNode
  className?: string
  stagger?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Horizontal rule that draws itself                                  */
/* ------------------------------------------------------------------ */

export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      className={cn("h-px w-full origin-left bg-current opacity-20", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE, delay }}
    />
  )
}
