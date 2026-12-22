import type { Metadata } from "next"
import { insights } from "@/content/site"
import { CtaBand, PageHero, SectionHeading } from "@/components/sections/shared"
import { InsightsArticles } from "@/components/sections/insights-articles"
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui-kit"

export const metadata: Metadata = {
  title: "Market Insights",
  description: "Navigate's perspective on restaurant expansion, highway dining and the rise of Restaurant-as-a-Service.",
  alternates: { canonical: "/insights" },
}

export default function InsightsPage() {
  return (
    <>
      <PageHero {...insights.hero} />

      <section className="container-x py-28 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <Eyebrow index="01" className="text-taupe lg:col-span-3">Perspectives</Eyebrow>
          <FadeIn className="lg:col-span-8">
            <p className="fs-lead-xl leading-[1.2] font-medium tracking-[-0.02em]">{insights.intro}</p>
          </FadeIn>
        </div>
      </section>

      <InsightsArticles />

      {/* Market themes */}
      <section className="bg-ink py-20 text-paper sm:py-28 lg:py-36">
        <div className="container-x">
          <SectionHeading tone="light" index="02" eyebrow="Market themes" title="What's shaping the industry." accent={["industry."]} className="mb-10 sm:mb-14" />
          <Stagger className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {insights.themes.map((t, i) => (
              <StaggerItem
                key={t.title}
                className="group flex flex-col rounded-sm border border-paper/10 border-t-2 border-t-[#a33252] bg-gradient-to-b from-brand/20 via-ink-soft/80 to-ink-soft/60 p-5 transition-colors duration-500 hover:border-paper/20 hover:border-t-[#c94a6c] sm:p-7 lg:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="fs-num leading-none font-medium tracking-tighter text-[#d96080]">
                    0{i + 1}
                  </span>
                  <span className="h-px w-8 bg-[#c94a6c]/70 transition-all duration-500 group-hover:w-12 group-hover:bg-[#e0b36c]" />
                </div>
                <div className="mt-6 border-t border-paper/10 pt-4 sm:mt-10 sm:pt-6">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-paper sm:text-xl">{t.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-paper/70 sm:mt-3">{t.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand title="Let's talk" accent="growth." body="Share your expansion plans or your property with our team." />
    </>
  )
}
