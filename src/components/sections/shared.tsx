"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { formats, partnerBrands, type Project } from "@/content/site"
import { usePageTransition } from "@/components/providers/page-transition"
import { RevealText } from "@/components/motion/reveal"
import { Marquee } from "@/components/motion/scroll"
import { ArrowLink, Eyebrow } from "@/components/ui-kit"

const EASE = [0.16, 1, 0.3, 1] as const

/* ------------------------------------------------------------------ */
/*  Inner page hero — full-bleed photo with parallax + masked title    */
/* ------------------------------------------------------------------ */

export function PageHero({
  eyebrow,
  title,
  titleAccent,
  image,
}: {
  eyebrow: string
  title: string
  titleAccent?: string
  image: string
}) {
  const { ready } = usePageTransition()
  const root = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true }
      gsap.to(media.current, { yPercent: 25, ease: "none", scrollTrigger: st })
      gsap.to(content.current, { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: st })
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative flex min-h-[max(88svh,560px)] flex-col overflow-hidden bg-ink text-paper">
      <div ref={media} className="absolute inset-0 will-change-transform">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: ready ? 1 : 1.2 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          <Image src={image} alt="" fill preload sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/25 to-ink/80" />
        <div className="grain absolute inset-0" />
      </div>

      <div ref={content} className="container-x relative flex flex-1 flex-col justify-end pt-36 pb-14 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        >
          <Eyebrow className="mb-8 text-paper/80">{eyebrow}</Eyebrow>
        </motion.div>
        <h1 className="display max-w-[20ch] fs-d1">
          <RevealText as="span" text={title} trigger="ready" delay={0.25} className="block" />
          {titleAccent && (
            <RevealText as="span" text={titleAccent} trigger="ready" delay={0.45} className="block" wordClassName="serif-accent" />
          )}
        </h1>
        <motion.div
          className="mt-10 flex items-center gap-3 text-xs tracking-[0.25em] text-paper/60 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <ArrowDown className="size-4 animate-bounce" /> Scroll
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Section heading                                                    */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  accent,
  index,
  className,
  tone = "dark",
}: {
  eyebrow: string
  title: string
  accent?: string[]
  index?: string
  className?: string
  tone?: "dark" | "light"
}) {
  return (
    <div className={className}>
      <Eyebrow index={index} className={cn("mb-8", tone === "light" ? "text-paper/70" : "text-taupe")}>
        {eyebrow}
      </Eyebrow>
      <RevealText text={title} accent={accent} className="display max-w-[22ch] fs-d2" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Project card                                                       */
/* ------------------------------------------------------------------ */

export function ProjectCard({ project, className, tall }: { project: Project; className?: string; tall?: boolean }) {
  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden bg-sand", tall ? "aspect-[3/4]" : "aspect-[4/3]")}>
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase backdrop-blur-md",
              project.status === "Operational" ? "bg-paper/85 text-ink" : "bg-brand/90 text-paper"
            )}
          >
            {project.status}
          </span>
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-1 text-sm text-taupe">{project.location}</p>
        </div>
        <span className="mt-1 shrink-0 border-b border-current/30 pb-0.5 text-[11px] font-semibold tracking-[0.2em] text-taupe uppercase">
          {project.model}
        </span>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/*  Partner brands (or formats, until logos arrive)                    */
/* ------------------------------------------------------------------ */

export function FormatsMarquee({ className }: { className?: string }) {
  const items = partnerBrands.length ? partnerBrands.map((b) => b.name) : formats
  return (
    <Marquee className={cn("py-10", className)} duration={36}>
      {items.map((f) => (
        <span key={f} className="flex items-center gap-10 pr-10 fs-marquee font-medium tracking-[-0.03em] whitespace-nowrap">
          {f}
          <span className="inline-block size-2.5 rounded-full bg-brand" />
        </span>
      ))}
    </Marquee>
  )
}

/* ------------------------------------------------------------------ */
/*  Closing call to action                                             */
/* ------------------------------------------------------------------ */

export function CtaBand({
  title = "Let's build what's next",
  accent = "together.",
  body = "Whether you lead a restaurant brand or own the perfect site, we'd like to hear from you.",
}: {
  title?: string
  accent?: string
  body?: string
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-paper">
      <div className="pointer-events-none absolute -top-1/2 -right-1/4 size-[80vw] rounded-full bg-brand-deep/60 blur-3xl" />
      <div className="container-x relative grid gap-12 py-28 lg:grid-cols-12 lg:items-end lg:py-40">
        <h2 className="display fs-d2 lg:col-span-8">
          <RevealText as="span" text={title} className="block" />
          <RevealText as="span" text={accent} className="block" wordClassName="serif-accent" delay={0.2} />
        </h2>
        <div className="lg:col-span-4">
          <p className="mb-8 max-w-sm text-lg leading-relaxed text-paper/80">{body}</p>
          <div className="flex flex-wrap gap-3">
            <ArrowLink href="/partner" variant="light">Partner With Us</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
