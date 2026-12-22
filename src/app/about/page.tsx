import type { Metadata } from "next"
import { about } from "@/content/site"
import { CtaBand, PageHero, SectionHeading } from "@/components/sections/shared"
import { DrawLine, FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { ParallaxImage } from "@/components/motion/scroll"
import { Eyebrow } from "@/components/ui-kit"
import { ModelFlow } from "@/components/sections/model-flow"
import { SplitExpandShowcase } from "@/components/sections/split-expand-showcase"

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
            <FadeIn delay={0.12}>
              <p className="mt-8 border-t border-ink/10 pt-5 text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
                {about.story.meta}
              </p>
            </FadeIn>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink/75 lg:col-span-6 lg:col-start-7 lg:pt-4">
            {about.story.paragraphs.map((p, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <p>{p}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Split-merge → Full-screen expand → Vision & Mission inside */}
      <SplitExpandShowcase
        src={about.story.image}
        alt="Navigate Food Malls landmark restaurant destination"
        vision={about.vision}
        mission={about.mission}
      />

      {/* What makes Navigate different */}
      <section className="container-x pt-28 pb-10 lg:pt-40 lg:pb-16">
        <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            index="04"
            eyebrow={about.differentiators.eyebrow}
            title={about.differentiators.title}
            accent={["hospitality."]}
            className="lg:col-span-9"
          />
        </div>
        <Stagger className="grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {about.differentiators.items.map((item, i) => (
            <StaggerItem key={item.title} className="flex flex-col justify-between bg-paper p-8 lg:min-h-[260px]">
              <span className="text-sm font-semibold text-brand">0{i + 1}</span>
              <div className="mt-10">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe">{item.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Competitive advantage */}
      <section className="container-x py-20 lg:py-28">
        <div className="grid gap-12 border-t border-ink/15 pt-16 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-5">
            <Eyebrow index="05" className="mb-6 text-taupe">{about.advantage.eyebrow}</Eyebrow>
            <RevealText text={about.advantage.title} accent={["design."]} className="display fs-d3" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink/75 lg:col-span-6 lg:col-start-7">
            {about.advantage.paragraphs.map((p, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <p>{p}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Business model */}
      <section className="container-x py-28 lg:py-40">
        <div className="mb-20 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading index="06" eyebrow={about.model.eyebrow} title={about.model.title} accent={["Restaurant-as-a-Service"]} className="lg:col-span-8" />
          <p className="max-w-sm text-lg text-taupe lg:col-span-4 lg:justify-self-end">{about.model.body}</p>
        </div>
        <ModelFlow showHeading={false} />
      </section>

      {/* Why Navigate */}
      <section className="bg-sand/60 py-28 lg:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading index="07" eyebrow={about.why.eyebrow} title={about.why.title} accent={["Every", "layer"]} />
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
