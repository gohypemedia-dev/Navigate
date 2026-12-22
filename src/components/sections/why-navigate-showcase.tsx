"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { DrawLine, FadeIn } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/shared"
import { cn } from "@/lib/utils"

type Reason = { title: string; body: string }

const REASON_IMAGES = [
  { src: "/images/navigate-invest-plan.jpg", alt: "Capital-efficient planning and architectural scale model" },
  { src: "/images/navigate-equip-kitchen.jpg", alt: "Ready-to-operate plug-and-play commercial kitchen" },
  { src: "/images/landmark-night-aerial.jpg", alt: "Prime highway destination at night with full parking" },
  { src: "/images/navigate-develop-site.jpg", alt: "World-class steel and glass construction standards in Bengaluru" },
  { src: "/images/navigate-travellers-diners.jpg", alt: "Hassle-free thriving dining hall full of families and travellers" },
  { src: "/images/empire-highway-render.jpg", alt: "Completed sustainable flagship highway restaurant destination" },
]

/**
 * Sticky editorial showcase: as you scroll through the 6 reasons, the left
 * architectural photograph smoothly crossfades to match the active reason.
 */
export function WhyNavigateShowcase({
  eyebrow,
  title,
  reasons,
}: {
  eyebrow: string
  title: string
  reasons: Reason[]
}) {
  const [active, setActive] = useState(0)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            if (!Number.isNaN(idx)) setActive(idx)
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    )

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [reasons.length])

  const current = REASON_IMAGES[active] ?? REASON_IMAGES[0]

  return (
    <section className="bg-sand/60 py-20 sm:py-28 lg:py-40">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="07"
              eyebrow={eyebrow}
              title={title}
              accent={["Every", "layer"]}
            />

            {/* Smooth crossfading infrastructure image */}
            <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-sm bg-ink/5 lg:mt-12">
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={current.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 hidden items-center justify-between text-xs font-medium text-taupe lg:flex">
              <span>{reasons[active]?.title}</span>
              <span>0{active + 1} / 0{reasons.length}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {reasons.map((r, i) => {
            const isActive = i === active
            return (
              <div
                key={r.title}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                data-index={i}
                className="py-8 sm:py-10"
              >
                <FadeIn>
                  <DrawLine />
                  <div className="mt-8 grid grid-cols-[3rem_1fr] gap-4 sm:mt-10 sm:grid-cols-[3.5rem_1fr]">
                    <span
                      className={cn(
                        "text-sm font-semibold transition-colors duration-500",
                        isActive ? "text-brand" : "text-taupe/60"
                      )}
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <h3
                        className={cn(
                          "fs-h3 font-medium tracking-tight transition-colors duration-500",
                          isActive ? "text-ink" : "text-ink/55"
                        )}
                      >
                        {r.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-3 max-w-md leading-relaxed transition-colors duration-500",
                          isActive ? "text-ink/75" : "text-taupe/80"
                        )}
                      >
                        {r.body}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
