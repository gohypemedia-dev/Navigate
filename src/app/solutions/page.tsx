import type { Metadata } from "next"
import { solutions } from "@/content/site"
import { CtaBand, PageHero } from "@/components/sections/shared"
import { FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { ParallaxImage, ScrubText } from "@/components/motion/scroll"
import { Eyebrow } from "@/components/ui-kit"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Fully equipped ready-to-operate restaurants, turnkey infrastructure, location identification & development, and infrastructure management & maintenance.",
  alternates: { canonical: "/solutions" },
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero {...solutions.hero} />

      <section className="container-x py-28 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow className="text-taupe">What we deliver</Eyebrow>
          </div>
          <ScrubText
            text={solutions.intro}
            className="fs-lead-xl leading-[1.15] font-medium tracking-[-0.025em] lg:col-span-9"
          />
        </div>
      </section>

      {/* Index of solutions */}
      <section className="container-x pb-10">
        <Stagger className="grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.items.map((s) => (
            <StaggerItem key={s.no} className="border-b border-ink/15 py-6 sm:pr-6 lg:border-b-0">
              <a href={`#solution-${s.no}`} className="group flex items-start gap-4">
                <span className="text-xs font-semibold text-brand">{s.no}</span>
                <span className="text-sm font-semibold tracking-tight transition-colors group-hover:text-brand">{s.title}</span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Solutions */}
      {solutions.items.map((s, i) => {
        const flip = i % 2 === 1
        return (
          <section
            key={s.no}
            id={`solution-${s.no}`}
            className={cn("scroll-mt-24 py-24 lg:py-36", i % 2 === 1 && "bg-sand/60")}
          >
            <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
              <div className={cn("lg:col-span-6", flip ? "lg:order-2 lg:col-start-7" : "")}>
                <ParallaxImage src={s.image} alt={s.title} reveal className="aspect-[4/5] w-full lg:aspect-[5/6]" sizes="(min-width:1024px) 50vw, 100vw" />
              </div>
              <div className={cn("lg:col-span-5", flip ? "lg:order-1" : "lg:col-start-8")}>
                <span className="block fs-num leading-none font-medium tracking-[-0.05em] text-ink/10">{s.no}</span>
                <RevealText text={s.title} className="display mt-4 fs-d3 leading-[1]" />
                <FadeIn delay={0.1}>
                  <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/75">{s.body}</p>
                </FadeIn>
                <Stagger className="mt-10 grid grid-cols-1 gap-px sm:grid-cols-2">
                  {s.features.map((f) => (
                    <StaggerItem key={f} className="flex items-center gap-3 border-t border-ink/15 py-4 text-sm font-medium">
                      <span className="size-1.5 rounded-full bg-brand" />
                      {f}
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </section>
        )
      })}

      <CtaBand title="Ready when" accent="you are." body="Tell us where you want to grow — we'll show you the infrastructure to get there." />
    </>
  )
}
