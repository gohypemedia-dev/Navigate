import { home } from "@/content/site"
import { Audiences, Concept, FeaturedNetwork, Highlights, HomeHero, Models, Process, Statement } from "@/components/sections/home"
import { CtaBand } from "@/components/sections/shared"
import { ModelFlow } from "@/components/sections/model-flow"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Statement />
      <Concept />
      <Highlights />
      <section className="container-x py-28 lg:py-36">
        <ModelFlow />
      </section>
      <Process />
      <Models />
      <FeaturedNetwork />
      <Audiences />
      <CtaBand title={home.cta.title} accent={home.cta.titleAccent} body={home.cta.body} />
    </>
  )
}
