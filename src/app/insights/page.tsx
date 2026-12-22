import type { Metadata } from "next"
import Image from "next/image"
import { insights } from "@/content/site"
import { CtaBand, PageHero, SectionHeading } from "@/components/sections/shared"
import { FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { ParallaxImage } from "@/components/motion/scroll"
import { Eyebrow } from "@/components/ui-kit"

export const metadata: Metadata = {
  title: "Market Insights",
  description: "Navigate's perspective on restaurant expansion, highway dining and the rise of Restaurant-as-a-Service.",
  alternates: { canonical: "/insights" },
}

export default function InsightsPage() {
  const [featured, ...rest] = insights.articles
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

      {/* Featured */}
      <section className="container-x pb-24">
        <article className="group grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:items-end">
          <ParallaxImage src={featured.image} alt="" reveal className="aspect-[16/10] w-full lg:col-span-7" sizes="(min-width:1024px) 60vw, 100vw" />
          <div className="lg:col-span-5 lg:pl-6">
            <p className="eyebrow mb-6 flex gap-4 text-taupe">
              <span className="text-brand">{featured.tag}</span>
              <span>{featured.readTime}</span>
            </p>
            <RevealText text={featured.title} as="h2" className="display fs-d3 leading-[1.02]" />
            <FadeIn delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">{featured.excerpt}</p>
            </FadeIn>
          </div>
        </article>
      </section>

      <section className="container-x pb-28 lg:pb-40">
        <Stagger className="grid gap-x-6 gap-y-16 md:grid-cols-3">
          {rest.map((a) => (
            <StaggerItem key={a.title}>
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                  />
                </div>
                <p className="eyebrow mt-6 flex gap-4 text-taupe">
                  <span className="text-brand">{a.tag}</span>
                  <span>{a.readTime}</span>
                </p>
                <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-taupe">{a.excerpt}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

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
