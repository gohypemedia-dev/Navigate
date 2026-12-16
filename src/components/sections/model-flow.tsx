"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowDown, ArrowRight } from "lucide-react"
import { modelFlow } from "@/content/site"
import { cn } from "@/lib/utils"
import { Eyebrow } from "@/components/ui-kit"
import { RevealText } from "@/components/motion/reveal"

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Visual explainer of the Restaurant-as-a-Service model:
 * Property owners → Navigate → Restaurant brands → Travellers & diners.
 * Each partner is a photo card showing what they give and what they get.
 * Horizontal on desktop, stacked on mobile.
 */
export function ModelFlow({ showHeading = true }: { showHeading?: boolean }) {
  const { nodes, services } = modelFlow

  return (
    <div>
      {showHeading && (
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-8 text-taupe">{modelFlow.eyebrow}</Eyebrow>
            <RevealText text={modelFlow.title} accent={["wins."]} className="display max-w-[22ch] fs-d2" />
          </div>
          <p className="max-w-md text-taupe lg:col-span-5 lg:justify-self-end">{modelFlow.intro}</p>
        </div>
      )}

      <motion.ol
        className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
      >
        {nodes.map((node, i) => {
          const isNavigate = node.key === "navigate"
          return (
            <li key={node.key} className="contents">
              <motion.article
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
                }}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-sm",
                  isNavigate
                    ? "bg-brand text-paper shadow-[0_30px_80px_-30px_rgba(115,36,58,0.75)]"
                    : "border border-ink/10 bg-white/60"
                )}
              >
                {/* photo */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={node.image}
                    alt={node.title}
                    fill
                    sizes="(min-width:1024px) 25vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
                  />
                  <div className={cn("absolute inset-0", isNavigate ? "bg-brand/35" : "bg-gradient-to-t from-ink/50 to-transparent")} />
                  <span className="absolute top-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-ink backdrop-blur">
                    STEP 0{i + 1}
                  </span>
                  {isNavigate && (
                    <span className="absolute right-3 bottom-3 flex size-12 items-center justify-center rounded-full bg-brand ring-4 ring-paper/20">
                      <Image src="/brand/mark-white.png" alt="" width={140} height={142} className="size-7" />
                    </span>
                  )}
                </div>

                {/* text */}
                <div className="flex flex-1 flex-col p-6">
                  <p className={cn("eyebrow", isNavigate ? "text-paper/60" : "text-taupe")}>{node.role}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{node.title}</h3>

                  <dl className={cn("mt-5 space-y-3 border-t pt-4 text-sm", isNavigate ? "border-paper/20" : "border-ink/10")}>
                    <div className="grid grid-cols-[3.25rem_1fr] gap-2">
                      <dt className={cn("pt-0.5 text-[10px] font-bold tracking-[0.16em] uppercase", isNavigate ? "text-paper/55" : "text-taupe")}>
                        Gives
                      </dt>
                      <dd className={cn("leading-snug", isNavigate ? "text-paper/90" : "text-ink/80")}>{node.gives}</dd>
                    </div>
                    <div className="grid grid-cols-[3.25rem_1fr] gap-2">
                      <dt className={cn("pt-0.5 text-[10px] font-bold tracking-[0.16em] uppercase", isNavigate ? "text-paper" : "text-brand")}>
                        Gets
                      </dt>
                      <dd className={cn("leading-snug font-medium", isNavigate ? "text-paper" : "text-ink")}>{node.gets}</dd>
                    </div>
                  </dl>
                </div>
              </motion.article>

              {i < nodes.length - 1 && <Connector />}
            </li>
          )
        })}
      </motion.ol>

      {/* what Navigate takes care of */}
      <motion.div
        className="mt-10 flex flex-wrap items-center gap-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } } }}
      >
        <span className="eyebrow mr-3 text-taupe">Navigate handles</span>
        {services.map((s) => (
          <motion.span
            key={s}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
            className="rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold tracking-wide text-ink/80"
          >
            {s}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}

/** Arrow between two cards — points down on mobile, right on desktop. */
function Connector() {
  return (
    <motion.div
      aria-hidden
      className="relative flex items-center justify-center py-4 lg:w-14 lg:py-0"
      variants={{
        hidden: { opacity: 0, scale: 0.6 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } },
      }}
    >
      <span className="absolute inset-y-0 left-1/2 w-px bg-ink/15 lg:inset-x-0 lg:top-1/2 lg:left-0 lg:h-px lg:w-auto" />
      <span className="relative flex size-10 items-center justify-center rounded-full bg-ink text-paper shadow-lg">
        <ArrowDown className="size-4 lg:hidden" />
        <ArrowRight className="hidden size-4 lg:block" />
      </span>
    </motion.div>
  )
}
