"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, LayoutGroup, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { projects, type Project } from "@/content/site"
import { ProjectCard } from "@/components/sections/shared"
import { ScrollTrigger } from "@/lib/gsap"

const statusFilters = ["All", "Operational", "Upcoming"] as const
const modelFilters = ["All models", "Highway", "City"] as const

export function ProjectGrid() {
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("All")
  const [model, setModel] = useState<(typeof modelFilters)[number]>("All models")

  const list = useMemo(
    () =>
      projects.filter(
        (p: Project) => (status === "All" || p.status === status) && (model === "All models" || p.model === model)
      ),
    [status, model]
  )

  const count = (s: (typeof statusFilters)[number]) =>
    s === "All" ? projects.length : projects.filter((p) => p.status === s).length

  return (
    <div>
      <div className="mb-14 flex flex-col gap-6 border-b border-ink/15 pb-6 md:flex-row md:items-end md:justify-between">
        <LayoutGroup id="status">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
            {statusFilters.map((s) => (
              <button
                key={s}
                role="tab"
                aria-selected={status === s}
                onClick={() => setStatus(s)}
                className={cn(
                  "relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500",
                  status === s ? "text-paper" : "text-ink/60 hover:text-ink"
                )}
              >
                {status === s && (
                  <motion.span layoutId="status-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                )}
                <span className="relative">
                  {s} <sup className="ml-0.5 text-[10px] opacity-60">{count(s)}</sup>
                </span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <div className="flex gap-6 text-sm" aria-label="Filter by model">
          {modelFilters.map((m) => (
            <button
              key={m}
              onClick={() => setModel(m)}
              className={cn(
                "border-b pb-1 font-semibold tracking-wide transition-colors",
                model === m ? "border-brand text-ink" : "border-transparent text-ink/45 hover:text-ink"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" onExitComplete={() => ScrollTrigger.refresh()}>
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 6) * 0.04 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && <p className="py-20 text-center text-taupe">No locations match this filter yet.</p>}
    </div>
  )
}
