import type { Metadata } from "next"
import { network, projects } from "@/content/site"
import { CtaBand, FormatsMarquee, PageHero, SectionHeading } from "@/components/sections/shared"
import { ProjectGrid } from "@/components/sections/project-grid"
import { SplitMergeImage } from "@/components/sections/split-merge"
import { FadeIn } from "@/components/motion/reveal"
import { Counter } from "@/components/motion/scroll"
import { Eyebrow } from "@/components/ui-kit"

export const metadata: Metadata = {
  title: "Our Network",
  description: "Existing locations, upcoming developments and restaurant brand partnerships across Navigate's highway and city network.",
  alternates: { canonical: "/network" },
}

export default function NetworkPage() {
  const operational = projects.filter((p) => p.status === "Operational").length
  const upcoming = projects.filter((p) => p.status === "Upcoming").length
  const highway = projects.filter((p) => p.model === "Highway").length
  const city = projects.filter((p) => p.model === "City").length

  const stats = [
    { value: operational, label: "Operational" },
    { value: upcoming, label: "Upcoming" },
    { value: highway, label: "Highway destinations" },
    { value: city, label: "City destinations" },
  ]

  return (
    <>
      <PageHero {...network.hero} />

      <section className="container-x py-28 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index="01" className="mb-8 text-taupe">The Network</Eyebrow>
            <FadeIn>
              <p className="fs-lead-xl leading-[1.2] font-medium tracking-[-0.02em]">{network.intro}</p>
            </FadeIn>
          </div>
          <div className="grid grid-cols-2 gap-px self-end bg-ink/10 lg:col-span-5 lg:col-start-8">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.06} className="bg-paper px-6 py-7 sm:px-8 sm:py-8">
                <Counter value={s.value} className="block fs-stat leading-none font-medium tracking-[-0.04em]" />
                <p className="mt-3 text-sm text-taupe">{s.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-28 lg:pb-40">
        <ProjectGrid />
      </section>

      {/* Brand partnerships */}
      <section className="overflow-hidden bg-ink pt-28 pb-0 text-paper lg:pt-40 lg:pb-0">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading tone="light" index="02" eyebrow={network.brands.eyebrow} title={network.brands.title} accent={["travel"]} />
            <FadeIn delay={0.1}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/70">{network.brands.body}</p>
            </FadeIn>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SplitMergeImage
              src="/images/landmark-render-dusk.jpg"
              alt="Navigate Food Malls landmark highway destination merging into one frame"
            />
          </div>
        </div>
        <div className="mt-16 border-t border-paper/10 text-paper/90">
          <FormatsMarquee />
        </div>
      </section>

      <CtaBand title="Bring your brand" accent="to our network." body="Explore available locations and upcoming developments with our partnerships team." />
    </>
  )
}
