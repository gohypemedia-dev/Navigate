"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { useLenis } from "lenis/react"
import { ArrowDown, ArrowUpRight, MapPin, Ruler, X } from "lucide-react"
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
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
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
  const [open, setOpen] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    lenis?.stop()
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open, lenis])

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            setOpen(true)
          }
        }}
        className={cn("group relative cursor-pointer text-left", className)}
      >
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
          <span
            aria-hidden
            className="absolute right-4 bottom-4 flex size-9 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 shadow-md backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 pt-5">
          <div>
            <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-brand">{project.name}</h3>
            <p className="mt-1 text-sm text-taupe">{project.location}</p>
            {project.brands && project.brands.length > 0 && (
              <p className="mt-1.5 text-xs font-medium text-brand/90">{project.brands.join(" · ")}</p>
            )}
          </div>
          <span className="mt-1 shrink-0 border-b border-current/30 pb-0.5 text-[11px] font-semibold tracking-[0.2em] text-taupe uppercase">
            {project.model}
          </span>
        </div>
      </article>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                data-lenis-prevent
                className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={project.name}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-sm bg-paper text-ink shadow-2xl"
                >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close location details"
                className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-ink hover:text-paper"
              >
                <X className="size-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand">
                {project.video ? (
                  <video
                    src={project.video}
                    poster={project.image}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(min-width: 768px) 672px, 100vw"
                    className="object-cover"
                  />
                )}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase backdrop-blur-md",
                      project.status === "Operational" ? "bg-paper/90 text-ink" : "bg-brand text-paper"
                    )}
                  >
                    {project.status}
                  </span>
                  <span className="rounded-full bg-ink/75 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase backdrop-blur-md">
                    {project.model}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h2 className="display fs-d3 leading-[1.08]">{project.name}</h2>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4 text-brand" /> {project.location}
                  </span>
                  {project.footprint && (
                    <span className="inline-flex items-center gap-1.5">
                      <Ruler className="size-4 text-brand" /> {project.footprint}
                    </span>
                  )}
                </div>

                {project.brands && project.brands.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.brands.map((b) => (
                      <span
                        key={b}
                        className="rounded-full border border-brand/25 bg-brand/8 px-3 py-1 text-xs font-semibold text-brand"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                )}

                {project.summary && (
                  <p className="mt-6 text-base leading-relaxed text-ink/80">{project.summary}</p>
                )}

                {project.address && (
                  <div className="mt-5 rounded-sm border border-ink/10 bg-sand/35 p-4 text-sm text-ink/80">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-taupe uppercase">Address</p>
                    <p className="mt-1 leading-relaxed">{project.address}</p>
                  </div>
                )}

                {project.branches && project.branches.length > 1 && (
                  <div className="mt-5 space-y-2">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-taupe uppercase">Branches at this destination</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {project.branches.map((br) => (
                        <div key={br.name} className="overflow-hidden rounded-sm border border-ink/10">
                          {br.image && (
                            <div className="relative aspect-[16/9] w-full bg-sand">
                              <Image src={br.image} alt={br.name} fill sizes="320px" className="object-cover" />
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                            <span className="font-medium text-ink">{br.name}</span>
                            {br.mapUrl && (
                              <a
                                href={br.mapUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand hover:underline"
                              >
                                Map <ArrowUpRight className="size-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.facilities && project.facilities.length > 0 && (
                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="text-xs font-semibold tracking-[0.16em] text-taupe uppercase">Key highlights</p>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm font-medium sm:grid-cols-2">
                      {project.facilities.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span className="size-1.5 rounded-full bg-brand" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6">
                  {project.mapUrl ? (
                    <a
                      href={project.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand hover:underline"
                    >
                      <MapPin className="size-3.5" /> Open in Google Maps <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <p className="text-xs text-taupe">
                      Site details &amp; brand roster available on enquiry.
                    </p>
                  )}
                  <ArrowLink href="/partner?type=brand" variant="dark">
                    Enquire for this site
                  </ArrowLink>
                </div>
              </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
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
    <section className="relative overflow-hidden border-t border-ink/10 bg-paper text-ink">
      <div className="pointer-events-none absolute -top-1/2 -right-1/4 size-[80vw] rounded-full bg-sand/70 blur-3xl" />
      <div className="container-x relative grid gap-12 py-28 lg:grid-cols-12 lg:items-end lg:py-40">
        <h2 className="display fs-d2 lg:col-span-8">
          <RevealText as="span" text={title} className="block" />
          <RevealText as="span" text={accent} className="block text-brand" wordClassName="serif-accent" delay={0.2} />
        </h2>
        <div className="lg:col-span-4">
          <p className="mb-8 max-w-sm text-lg leading-relaxed text-taupe">{body}</p>
          <div className="flex flex-wrap gap-3">
            <ArrowLink href="/partner" variant="brand">Partner With Us</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
