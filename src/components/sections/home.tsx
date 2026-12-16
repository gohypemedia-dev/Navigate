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

      <div ref={content} className="container-x relative z-10 flex flex-1 flex-col justify-end pt-36 pb-10 sm:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
        >
          <Eyebrow className="mb-8 text-paper/80">{hero.eyebrow}</Eyebrow>
        </motion.div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display fs-hero leading-[0.9]">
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

          {/* slide indicators — click to jump */}
          <motion.ul
            className="flex gap-2 lg:w-[300px] lg:flex-col lg:gap-0"
            initial={{ opacity: 0, x: 20 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 1 }}
            aria-label="Banner slides"
          >
            {slides.map((slide, i) => {
              const isActive = i === active
              return (
                <li key={slide.image} className="flex-1 lg:flex-none">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show slide ${i + 1}: ${slide.label}`}
                    aria-current={isActive}
                    className="group block w-full py-2 text-left lg:py-2.5"
                  >
                    <span
                      className={cn(
                        "hidden items-baseline gap-3 pb-2 text-[13px] font-medium transition-colors duration-500 lg:flex",
                        isActive ? "text-paper" : "text-paper/45 group-hover:text-paper/80"
                      )}
                    >
                      <span className="text-[10px] tracking-[0.2em] opacity-60">0{i + 1}</span>
                      {slide.label}
                    </span>
                    <span className="relative block h-[2px] w-full overflow-hidden bg-paper/20">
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
          </motion.ul>
        </div>

        <motion.div
          className="mt-8 grid gap-6 border-t border-paper/20 pt-6 md:grid-cols-12 md:items-end"
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
        >
          <div className="md:col-span-6">
            {/* caption of the current slide */}
            <div className="relative mb-3 h-5 overflow-hidden lg:hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  className="eyebrow absolute text-paper/70"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  0{active + 1} — {slides[active].label}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="max-w-md text-base leading-relaxed text-paper/80 md:text-lg">{hero.lead}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <ArrowLink href="/partner" variant="light">Partner With Us</ArrowLink>
            <ArrowLink href="/network" variant="outline-light">Explore the Network</ArrowLink>
          </div>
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
          <Eyebrow index="01" className="text-taupe">Who we are</Eyebrow>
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
          <h2 className="display fs-d2">
            <RevealText as="span" text={concept.title} className="block" />
            <RevealText as="span" text={concept.titleAccent} className="block text-brand" wordClassName="serif-accent" delay={0.15} />
          </h2>
          <FadeIn delay={0.1}>
            <p className="mt-10 max-w-md text-lg leading-relaxed text-ink/75">{concept.body}</p>
          </FadeIn>

          <Stagger className="mt-14 space-y-0">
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

        <div className="relative lg:col-span-6 lg:col-start-7">
          <ParallaxImage src={concept.image} alt="A professional restaurant kitchen" reveal className="aspect-[4/5] w-full" sizes="(min-width:1024px) 50vw, 100vw" />
          <ParallaxImage
            src={concept.imageSecondary}
            alt="A restaurant bar counter"
            speed={20}
            className="absolute -bottom-16 -left-6 hidden aspect-square w-[42%] border-[10px] border-paper shadow-2xl sm:block lg:-left-24"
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
              <Counter value={h.value} suffix={h.suffix} className="block fs-stat leading-none font-medium tracking-[-0.04em]" />
              <p className="mt-5 max-w-[16ch] text-sm leading-snug text-paper/60">{h.label}</p>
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
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1024px)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.to(track.current, { x: () => -distance(), ease: "none" }, 0)
        tl.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0)

        // inner image parallax while sliding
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
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative overflow-hidden bg-paper lg:h-screen">
      <div ref={track} className="flex flex-col gap-12 py-28 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-8 lg:py-0">
        <div className="container-x shrink-0 lg:w-[38vw] lg:max-w-none lg:pr-0 lg:pl-12">
          <SectionHeading eyebrow={process.eyebrow} index="04" title={process.title} accent={["destination."]} />
          <p className="mt-8 max-w-sm text-taupe">Five integrated stages. One accountable partner.</p>
        </div>

        {process.steps.map((s) => (
          <article key={s.no} className="container-x shrink-0 lg:w-[30vw] lg:max-w-none lg:px-0 lg:last:mr-12">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand lg:aspect-auto lg:h-[56vh]">
              <div data-step-img className="absolute inset-y-0 -inset-x-[12%]">
                <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
              </div>
              <span className="absolute top-5 left-5 fs-num leading-none font-medium tracking-tighter text-paper mix-blend-difference">
                {s.no}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-taupe">{s.body}</p>
          </article>
        ))}
      </div>

      <div className="absolute inset-x-12 bottom-10 hidden h-px bg-ink/10 lg:block">
        <div ref={bar} className="h-full origin-left bg-brand" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  MODELS — Highway & City                                            */
/* ------------------------------------------------------------------ */

export function Models() {
  return (
    <section className="bg-ink py-28 text-paper lg:py-40">
      <div className="container-x">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            tone="light"
            index="05"
            eyebrow="Two ways we build"
            title="On the highway. In the city."
            accent={["city."]}
            className="lg:col-span-8"
          />
          <p className="max-w-sm text-paper/60 lg:col-span-4 lg:justify-self-end">
            Two development models, one standard of infrastructure — wherever our partners need to be.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {home.models.map((m, i) => (
            <FadeIn key={m.key} delay={i * 0.12}>
              <TransitionLink href="/network" className="group relative block">
                <ParallaxImage src={m.image} alt={m.title} className="aspect-[4/5] w-full lg:aspect-[5/6]" sizes="(min-width:768px) 50vw, 100vw" imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 lg:p-10">
                  <p className="eyebrow mb-4 text-paper/60">{m.eyebrow}</p>
                  <h3 className="display fs-d3">{m.title}</h3>
                  <p className="mt-4 max-w-md text-paper/75 transition-all duration-700 lg:max-h-0 lg:translate-y-4 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-40 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    {m.body}
                  </p>
                </div>
              </TransitionLink>
            </FadeIn>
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
  return (
    <section className="py-28 lg:py-40">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <SectionHeading index="06" eyebrow="Our Network" title="Destinations, operational and upcoming." accent={["upcoming."]} />
          <FadeIn>
            <ArrowLink href="/network" variant="outline-dark">View all locations</ArrowLink>
          </FadeIn>
        </div>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 0.08} className={i % 2 === 1 ? "lg:mt-24" : ""}>
              <ProjectCard project={p} tall />
            </FadeIn>
          ))}
        </div>
      </div>
      <div className="mt-28 border-y border-ink/10">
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
