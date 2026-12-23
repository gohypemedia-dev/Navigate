"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { gsap, useGSAP } from "@/lib/gsap"
import { home, projects } from "@/content/site"
import { usePageTransition } from "@/components/providers/page-transition"
import { FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Counter, ParallaxImage, ScrubText } from "@/components/motion/scroll"
import { ArrowLink, Eyebrow } from "@/components/ui-kit"
import { TransitionLink } from "@/components/transition-link"
import { FormatsMarquee, ProjectCard, SectionHeading } from "@/components/sections/shared"

const EASE = [0.16, 1, 0.3, 1] as const

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

export function HomeHero() {
  const { ready } = usePageTransition()
  const root = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const { hero } = home
  const slides = hero.slides
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)

  const goTo = (i: number) => {
    if (i === active) return
    setPrev(active)
    setActive(i)
  }

  // Auto-advance once the intro curtain has lifted (clicking a slide restarts the timer).
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => {
      setPrev(active)
      setActive((active + 1) % slides.length)
    }, hero.slideDuration * 1000)
    return () => clearTimeout(t)
  }, [active, ready, slides.length, hero.slideDuration])

  useGSAP(
    () => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true }
      gsap.to(media.current, { yPercent: 30, scale: 1.08, ease: "none", scrollTrigger: st })
      gsap.to(content.current, { yPercent: -40, opacity: 0, ease: "none", scrollTrigger: st })
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      {/* ---- rotating banner ---- */}
      <div ref={media} className="absolute inset-0 origin-top will-change-transform">
        {slides.map((slide, i) => {
          const isActive = i === active
          const isPrev = i === prev
          return (
            <motion.div
              key={slide.image}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: isActive ? 2 : isPrev ? 1 : 0 }}
              initial={false}
              animate={{ clipPath: isActive || isPrev ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)" }}
              transition={{ duration: isActive && prev !== null ? 1.4 : 0, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ scale: (isActive && ready) || isPrev ? 1 : 1.18 }}
                transition={{ duration: isActive ? hero.slideDuration + 1.6 : 0, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <Image
                  src={slide.image}
                  alt={isActive ? slide.alt : ""}
                  fill
                  sizes="100vw"
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : "low"}
                  loading={i === 0 ? undefined : "eager"}
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          )
        })}
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-ink/70 via-ink/25 to-ink/85" />
        <div className="grain absolute inset-0 z-[3]" />
      </div>

      <div ref={content} className="container-x relative z-10 flex flex-1 flex-col justify-end pt-24 pb-8 sm:pt-32 sm:pb-10 lg:pt-36 lg:pb-12">
        <h1 className="display fs-hero leading-[0.95] lg:leading-[0.9]">
          {hero.title.map((line, i) => (
            <RevealText
              key={line}
              as="span"
              text={line}
              trigger="ready"
              delay={0.35 + i * 0.12}
              className="block"
              wordClassName={line === hero.accentWord ? "serif-accent pr-2" : undefined}
            />
          ))}
        </h1>

        <motion.div
          className="mt-5 grid gap-5 border-t border-paper/20 pt-5 sm:mt-8 sm:gap-6 sm:pt-6 md:grid-cols-12 md:items-end"
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
        >
          <div className="md:col-span-6">
            <p className="max-w-md text-base leading-relaxed text-paper/80 md:text-lg">{hero.lead}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <ArrowLink href="/network" variant="outline-light">Explore the Network</ArrowLink>
          </div>
        </motion.div>

        {/* bottom slide indicator — active title right next to 4 slim dashes */}
        <motion.div
          className="mt-6 flex flex-row items-center justify-between gap-3 sm:justify-end sm:gap-4"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
        >
            <div className="relative h-5 min-w-0 flex-1 overflow-hidden sm:min-w-[220px] sm:flex-none sm:text-right">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  className="text-xs font-medium tracking-[0.06em] text-paper/80"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {slides[active].label}
                </motion.p>
              </AnimatePresence>
            </div>
            <ul className="flex items-center gap-2" aria-label="Banner slides">
              {slides.map((slide, i) => {
                const isActive = i === active
                return (
                  <li key={slide.image}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Show slide ${i + 1}: ${slide.label}`}
                      aria-current={isActive}
                      className="group block py-1.5"
                    >
                      <span
                        className={cn(
                          "relative block h-[2px] overflow-hidden rounded-full bg-paper/30 transition-[width,background-color] duration-500 group-hover:bg-paper/60",
                          isActive ? "w-12" : "w-6"
                        )}
                      >
                        {isActive && ready && (
                          <motion.span
                            key={`${active}-progress`}
                            className="absolute inset-0 origin-left bg-paper"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: hero.slideDuration, ease: "linear" }}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  STATEMENT                                                          */
/* ------------------------------------------------------------------ */

export function Statement() {
  return (
    <section className="container-x py-28 lg:py-44">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <FadeIn className="max-w-[240px]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-sand">
              <Image
                src="/images/navigate-invest-plan.jpg"
                alt="Navigate Food Malls site planning and architectural model"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs font-medium tracking-wide text-taupe">
              Bengaluru · Est. 2017
            </p>
          </FadeIn>
        </div>
        <div className="lg:col-span-9">
          <ScrubText
            text={home.statement}
            className="fs-lead-xl leading-[1.15] font-medium tracking-[-0.025em]"
          />
          <FadeIn className="mt-14" delay={0.1}>
            <ArrowLink href="/about" variant="outline-dark">More about Navigate</ArrowLink>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CONCEPT                                                            */
/* ------------------------------------------------------------------ */

export function Concept() {
  const { concept } = home
  return (
    <section className="relative bg-sand/60 py-28 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <Eyebrow index="02" className="mb-8 text-taupe">{concept.eyebrow}</Eyebrow>
          <h2 className="display whitespace-nowrap text-[1.45rem] sm:whitespace-normal sm:fs-d2">
            <RevealText as="span" text={concept.title} className="inline mr-1.5 lg:mr-0 lg:block" />
            <RevealText as="span" text={concept.titleAccent} className="inline text-brand lg:block" wordClassName="serif-accent" delay={0.15} />
          </h2>
          {/* mobile photo directly after title */}
          <div className="mt-8 lg:hidden">
            <ParallaxImage
              src={concept.imageSecondary}
              alt="Navigate Food Malls Devanahalli featuring Empire Restaurant and Starbucks"
              reveal
              className="aspect-[4/3] w-full rounded-sm"
              sizes="100vw"
            />
          </div>
          <FadeIn delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/75 lg:mt-10">{concept.body}</p>
          </FadeIn>

          <Stagger className="mt-10 space-y-0 lg:mt-14">
            {concept.points.map((p, i) => (
              <StaggerItem key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/15 py-6">
                <span className="text-xs font-semibold text-taupe">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-taupe">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="relative hidden lg:col-span-6 lg:col-start-7 lg:block">
          <ParallaxImage
            src={concept.image}
            alt="Navigate Food Malls Channapatna illuminated highway destination"
            reveal
            className="aspect-[3/4] w-full"
            sizes="(min-width:1024px) 50vw, 100vw"
          />
          <ParallaxImage
            src={concept.imageSecondary}
            alt="Navigate Food Malls Devanahalli featuring Empire Restaurant and Starbucks"
            speed={20}
            className="absolute -bottom-12 -left-6 hidden aspect-[4/3] w-[48%] border-[10px] border-paper shadow-2xl sm:block lg:-left-20"
            sizes="25vw"
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  HIGHLIGHTS                                                         */
/* ------------------------------------------------------------------ */

export function Highlights() {
  return (
    <section className="bg-ink py-24 text-paper lg:py-32">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Eyebrow index="03" className="text-paper/60">Key highlights</Eyebrow>
          <p className="max-w-sm text-sm leading-relaxed text-paper/60">
            A growing platform of highway and city destinations, built and managed by one team.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {home.highlights.map((h, i) => (
            <FadeIn key={h.label} delay={i * 0.08} className="border-t border-paper/15 py-8 pr-6 lg:border-t-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <Counter value={h.value} suffix={h.suffix} decimals={h.decimals} className="block fs-stat leading-none font-medium tracking-[-0.04em]" />
              <p className="mt-5 max-w-[18ch] text-sm leading-snug text-paper/60">{h.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  PROCESS — pinned horizontal scroll on desktop                      */
/* ------------------------------------------------------------------ */

export function Process() {
  const { process } = home
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const mobileTrack = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Desktop: heading + 5 cards slide together horizontally
      mm.add("(min-width: 1024px)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(track.current, { x: () => -distance(), ease: "none" }, 0)
        tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)

        gsap.utils.toArray<HTMLElement>("[data-step-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tl,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          )
        })
      })

      // Mobile / tablet: heading stays pinned above while the 5 cards slide horizontally
      mm.add("(max-width: 1023px)", () => {
        const distance = () =>
          Math.max(0, mobileTrack.current!.scrollWidth - window.innerWidth)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(mobileTrack.current, { x: () => -distance(), ease: "none" }, 0)
        tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      className="relative flex h-[100svh] flex-col justify-center overflow-hidden bg-paper lg:block lg:h-screen"
    >
      {/* Mobile / tablet fixed heading above sliding cards */}
      <div className="container-x mb-6 shrink-0 lg:hidden">
        <h2 className="display text-[1.45rem] leading-[1.08] tracking-[-0.03em] sm:text-3xl">
          {process.title}
        </h2>
        <p className="mt-2.5 text-sm leading-snug text-taupe">
          Five integrated stages. One accountable partner.
        </p>
      </div>

      {/* Horizontal track (desktop includes heading; mobile only cards) */}
      <div
        ref={track}
        className="w-full lg:flex lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-8"
      >
        <div className="container-x hidden shrink-0 lg:block lg:w-[38vw] lg:max-w-none lg:pr-0 lg:pl-12">
          <SectionHeading eyebrow={process.eyebrow} index="04" title={process.title} accent={["destination."]} />
          <p className="mt-8 max-w-sm text-taupe">Five integrated stages. One accountable partner.</p>
        </div>

        <div
          ref={mobileTrack}
          className="flex w-max flex-row items-start gap-4 px-5 sm:gap-6 sm:px-8 lg:w-auto lg:gap-8 lg:px-0 lg:pr-12"
        >
          {process.steps.map((s) => (
            <article key={s.no} className="w-[78vw] shrink-0 sm:w-[56vw] lg:w-[30vw] lg:max-w-none">
              <div className="relative h-[46svh] overflow-hidden rounded-sm bg-sand lg:h-[56vh] lg:rounded-none">
                <div data-step-img className="absolute inset-y-0 -inset-x-[12%]">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 35vw, 80vw" className="object-cover" />
                </div>
                <span className="absolute top-4 left-4 fs-num leading-none font-medium tracking-tighter text-paper mix-blend-difference lg:top-5 lg:left-5">
                  {s.no}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight lg:mt-6 lg:text-2xl">{s.title}</h3>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-taupe sm:text-sm lg:mt-2">{s.body}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Scroll progress bar (now visible on both mobile and desktop) */}
      <div className="absolute inset-x-5 bottom-6 h-px bg-ink/10 sm:inset-x-8 lg:inset-x-12 lg:bottom-10">
        <div ref={bar} className="h-full origin-left bg-brand" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  MODELS — Highway & City                                            */
/* ------------------------------------------------------------------ */

export function Models() {
  const root = useRef<HTMLElement>(null)
  const leftCard = useRef<HTMLDivElement>(null)
  const rightCard = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "center 45%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        tl.fromTo(
          leftCard.current,
          { xPercent: -4, yPercent: 10 },
          { xPercent: 0, yPercent: 0, ease: "power2.out" },
          0
        )
        tl.fromTo(
          rightCard.current,
          { xPercent: 4, yPercent: -10 },
          { xPercent: 0, yPercent: 0, ease: "power2.out" },
          0
        )
      })
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} className="overflow-hidden bg-ink py-20 text-paper sm:py-28 lg:py-40">
      <div className="container-x">
        <div className="mb-10 grid gap-6 sm:mb-14 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionHeading
            tone="light"
            index="05"
            eyebrow="Two ways we build"
            title="On the highway. In the city."
            accent={["city."]}
            className="lg:col-span-8"
          />
          <p className="max-w-sm text-sm text-paper/60 sm:text-base lg:col-span-4 lg:justify-self-end">
            Two development models, one standard of infrastructure — wherever our partners need to be.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 md:gap-1 lg:gap-1.5">
          {home.models.map((m, i) => (
            <div
              key={m.key}
              ref={i === 0 ? leftCard : rightCard}
              className="will-change-transform"
            >
              <TransitionLink href="/network" className="group block">
                <div className="relative overflow-hidden rounded-sm lg:rounded-none">
                  {m.video ? (
                    <div className="relative aspect-video w-full overflow-hidden bg-ink-soft">
                      <video
                        src={m.video}
                        poster={m.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <ParallaxImage
                      src={m.image}
                      alt={m.title}
                      className="aspect-[16/10] w-full sm:aspect-[4/3] lg:aspect-[5/6]"
                      sizes="(min-width:768px) 50vw, 100vw"
                      imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-ink/85 via-ink/15 to-transparent lg:block" />
                  <div className="absolute inset-x-0 bottom-0 hidden p-10 lg:block">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-paper/25 bg-ink/50 px-3 py-1 text-[11px] font-medium tracking-wide text-paper/90 backdrop-blur-sm">
                        {m.spec}
                      </span>
                    </div>
                    <h3 className="display fs-d3">{m.title}</h3>
                    <p className="mt-4 max-w-md text-paper/75 transition-all duration-700 lg:max-h-0 lg:translate-y-4 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-40 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {m.body}
                    </p>
                  </div>
                </div>
                {/* Mobile / tablet content cleanly below the unobstructed photo */}
                <div className="mt-4 lg:hidden">
                  <span className="inline-block rounded-full border border-paper/20 bg-paper/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-paper/80">
                    {m.spec}
                  </span>
                  <h3 className="display mt-2.5 fs-d3">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/70">
                    {m.body}
                  </p>
                </div>
              </TransitionLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  FEATURED NETWORK                                                   */
/* ------------------------------------------------------------------ */

export function FeaturedNetwork() {
  const featured = projects.filter((p) => p.status === "Operational").slice(0, 3)
  const upcoming = projects.filter((p) => p.status === "Upcoming").slice(0, 1)
  const list = [...featured, ...upcoming]
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(max-width: 639px)", () => {
        const distance = () =>
          Math.max(0, trackRef.current!.scrollWidth - window.innerWidth)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(trackRef.current, { x: () => -distance(), ease: "none" }, 0)
        tl.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)
      })
      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      className="flex min-h-[100svh] flex-col justify-center overflow-hidden pt-16 pb-0 sm:block sm:min-h-0 sm:pt-28 sm:pb-0 lg:pt-40 lg:pb-0"
    >
      <div className="container-x">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-14 sm:gap-6 md:flex-row md:items-end lg:mb-16 lg:gap-10">
          <SectionHeading index="06" eyebrow="Our Network" title="Destinations, operational and upcoming." accent={["upcoming."]} />
          <FadeIn>
            <ArrowLink href="/network" variant="outline-dark">View all locations</ArrowLink>
          </FadeIn>
        </div>
      </div>

      {/* Mobile: pinned horizontal scroll track with clean 20px left/right padding; Desktop: staggered grid inside container-x */}
      <div className="relative overflow-hidden sm:mx-auto sm:w-full sm:max-w-[1600px] sm:overflow-visible sm:px-8 lg:px-12">
        <div
          ref={trackRef}
          className="flex w-max gap-4 px-5 pb-2 sm:grid sm:w-auto sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {list.map((p, i) => (
            <FadeIn
              key={p.slug}
              delay={i * 0.08}
              className={cn(
                "w-[74vw] shrink-0 sm:w-auto",
                i % 2 === 1 && "mt-8 sm:mt-0 lg:mt-24"
              )}
            >
              <ProjectCard project={p} tall />
            </FadeIn>
          ))}
        </div>

        {/* Mobile scroll progress bar */}
        <div className="mx-5 mt-6 h-px bg-ink/10 sm:hidden">
          <div ref={barRef} className="h-full origin-left bg-brand" />
        </div>
      </div>

      <div className="mt-10 border-t border-ink/10 sm:mt-16 lg:mt-20">
        <FormatsMarquee />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  AUDIENCES                                                          */
/* ------------------------------------------------------------------ */

export function Audiences() {
  return (
    <section className="grid md:grid-cols-2">
      {home.audiences.map((a) => (
        <TransitionLink key={a.href} href={a.href} className="group relative block min-h-[80svh] overflow-hidden text-paper">
          <ParallaxImage src={a.image} alt="" className="absolute inset-0" sizes="50vw" imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
          <div className="absolute inset-0 bg-ink/55 transition-colors duration-700 group-hover:bg-ink/40" />
          <div className="relative flex h-full min-h-[80svh] flex-col justify-between p-8 lg:p-14">
            <p className="eyebrow text-paper/70">{a.eyebrow}</p>
            <div>
              <h3 className="display max-w-[14ch] fs-d3">{a.title}</h3>
              <p className="mt-5 max-w-sm text-paper/75">{a.body}</p>
              <span className="mt-10 inline-flex items-center gap-3 border-b border-paper/40 pb-1 text-sm font-semibold tracking-wide transition-colors group-hover:border-paper">
                {a.cta} <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
              </span>
            </div>
          </div>
        </TransitionLink>
      ))}
    </section>
  )
}
