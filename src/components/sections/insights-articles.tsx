"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { useLenis } from "lenis/react"
import { ArrowUpRight, X } from "lucide-react"
import { insights } from "@/content/site"
import { FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { ParallaxImage } from "@/components/motion/scroll"
import { ArrowLink } from "@/components/ui-kit"

type Article = (typeof insights.articles)[number]

export function InsightsArticles() {
  const [selected, setSelected] = useState<Article | null>(null)
  const [featured, ...rest] = insights.articles
  const lenis = useLenis()

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null)
    }
    lenis?.stop()
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [selected, lenis])

  return (
    <>
      {/* Featured */}
      <section className="container-x pb-24">
        <article
          role="button"
          tabIndex={0}
          onClick={() => setSelected(featured)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              setSelected(featured)
            }
          }}
          className="group grid cursor-pointer gap-10 border-t border-ink/15 pt-10 text-left lg:grid-cols-12 lg:items-end"
        >
          <ParallaxImage
            src={featured.image}
            alt={featured.title}
            reveal
            className="aspect-[16/10] w-full lg:col-span-7"
            sizes="(min-width:1024px) 60vw, 100vw"
          />
          <div className="lg:col-span-5 lg:pl-6">
            <p className="eyebrow mb-6 flex gap-4 text-taupe">
              <span className="text-brand">{featured.tag}</span>
              <span>{featured.readTime}</span>
            </p>
            <RevealText text={featured.title} as="h2" className="display fs-d3 leading-[1.02] transition-colors group-hover:text-brand" />
            <FadeIn delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">{featured.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm font-semibold tracking-wide transition-colors group-hover:border-brand group-hover:text-brand">
                Read article <ArrowUpRight className="size-4" />
              </span>
            </FadeIn>
          </div>
        </article>
      </section>

      {/* Remaining articles */}
      <section className="container-x pb-28 lg:pb-40">
        <Stagger className="grid gap-x-6 gap-y-16 md:grid-cols-3">
          {rest.map((a) => (
            <StaggerItem key={a.title}>
              <article
                role="button"
                tabIndex={0}
                onClick={() => setSelected(a)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setSelected(a)
                  }
                }}
                className="group flex h-full cursor-pointer flex-col text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                  />
                </div>
                <p className="eyebrow mt-6 flex gap-4 text-taupe">
                  <span className="text-brand">{a.tag}</span>
                  <span>{a.readTime}</span>
                </p>
                <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-tight transition-colors group-hover:text-brand">
                  {a.title}
                </h3>
                <p className="mt-3 leading-relaxed text-taupe">{a.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink/80 transition-colors group-hover:text-brand">
                  Read article <ArrowUpRight className="size-4" />
                </span>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Article reader modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                data-lenis-prevent
                className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={selected.title}
              >
                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-sm bg-paper text-ink shadow-2xl"
                >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close article"
                className="fixed top-6 right-6 z-20 flex size-10 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md backdrop-blur transition-colors hover:bg-ink hover:text-paper sm:sticky sm:float-right sm:mt-4 sm:mr-4 sm:top-4 sm:right-4"
              >
                <X className="size-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-10 lg:p-12">
                <p className="eyebrow flex gap-4 text-taupe">
                  <span className="text-brand">{selected.tag}</span>
                  <span>{selected.readTime}</span>
                </p>
                <h2 className="display mt-4 fs-d3 leading-[1.08]">{selected.title}</h2>
                <div className="mt-8 space-y-5 text-base leading-[1.75] text-ink/80 sm:text-lg">
                  {selected.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-8">
                  <p className="text-sm text-taupe">Interested in partnering with Navigate Food Malls?</p>
                  <ArrowLink href="/partner" variant="dark">
                    Partner With Us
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
