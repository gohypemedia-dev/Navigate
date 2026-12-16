import type { Metadata } from "next"
import { about } from "@/content/site"
import { CtaBand, PageHero, SectionHeading } from "@/components/sections/shared"
import { DrawLine, FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { ParallaxImage, ScrubText } from "@/components/motion/scroll"
import { Eyebrow } from "@/components/ui-kit"
import { ModelFlow } from "@/components/sections/model-flow"

export const metadata: Metadata = {
  title: "About Us",
  description: "Our story, vision and mission — and the Restaurant-as-a-Service model behind Navigate Food Malls.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero {...about.hero} />

      {/* Story */}
      <section className="container-x py-28 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="01" className="mb-8 text-taupe">{about.story.eyebrow}</Eyebrow>
            <RevealText text={about.story.title} accent={["real", "estate."]} className="display fs-d2" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink/75 lg:col-span-6 lg:col-start-7 lg:pt-4">
            {about.story.paragraphs.map((p, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <p>{p}</p>
              </FadeIn>
            ))}
          </div>
        </div>
        <ParallaxImage src={about.story.image} alt="Restaurant interior" reveal className="mt-24 aspect-[16/9] w-full lg:aspect-[21/9]" />
      </section>

      {/* Vision & Mission */}
      <section className="bg-ink py-28 text-paper lg:py-40">
        <div className="container-x grid gap-20 lg:grid-cols-2 lg:gap-12">
          {[about.vision, about.mission].map((v, i) => (
            <div key={v.title}>
              <Eyebrow index={`0${i + 2}`} className="mb-10 text-paper/60">{v.title}</Eyebrow>
              <ScrubText text={v.body} className="fs-lead-xl leading-[1.15] font-medium tracking-[-0.025em]" />
            </div>
          ))}
        </div>
      </section>

      {/* Business model */}
      <section className="container-x py-28 lg:py-40">
        <div className="mb-20 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading index="04" eyebrow={about.model.eyebrow} title={about.model.title} accent={["Restaurant-as-a-Service"]} className="lg:col-span-8" />
          <p className="max-w-sm text-lg text-taupe lg:col-span-4 lg:justify-self-end">{about.model.body}</p>
        </div>
        <div className="mb-20">
          <ModelFlow showHeading={false} />
        </div>
        <Stagger className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {about.model.pillars.map((p, i) => (
            <StaggerItem key={p.title} className="group flex min-h-[280px] flex-col justify-between bg-paper p-8 transition-colors duration-700 hover:bg-ink hover:text-paper">
              <span className="text-sm font-semibold text-taupe transition-colors group-hover:text-paper/50">0{i + 1}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe transition-colors group-hover:text-paper/70">{p.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Why Navigate */}
      <section className="bg-sand/60 py-28 lg:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading index="05" eyebrow={about.why.eyebrow} title={about.why.title} accent={["Every", "layer"]} />
              <ParallaxImage src="/images/dal-naan.jpg" alt="Dal, naan and rice served in a steel thali" className="mt-12 hidden aspect-[4/3] w-full lg:block" sizes="40vw" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {about.why.reasons.map((r, i) => (
              <FadeIn key={r.title} className="py-10">
                <DrawLine />
                <div className="mt-10 grid grid-cols-[3.5rem_1fr] gap-4">
                  <span className="text-sm font-semibold text-brand">0{i + 1}</span>
                  <div>
                    <h3 className="fs-h3 font-medium tracking-tight">{r.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-taupe">{r.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
