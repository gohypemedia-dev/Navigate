import type { Metadata } from "next"
import { Suspense } from "react"
import { partner, site } from "@/content/site"
import { PageHero } from "@/components/sections/shared"
import { EnquiryForm, EnquiryFormFromQuery } from "@/components/sections/enquiry-form"
import { FadeIn, RevealText, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui-kit"

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Enquiries for restaurant brands, property owners, real estate investors and strategic partners. Let's create the next food destination together.",
  alternates: { canonical: "/partner" },
}

export default function PartnerPage() {
  return (
    <>
      <PageHero {...partner.hero} />

      {/* Who we partner with */}
      <section className="container-x py-28 lg:py-36">
        <Eyebrow index="01" className="mb-8 text-taupe">Who we partner with</Eyebrow>
        <RevealText
          text="Three ways to build with Navigate."
          accent={["Navigate."]}
          className="display mb-20 max-w-[16ch] fs-d2"
        />
        <Stagger className="grid gap-px bg-ink/10 lg:grid-cols-3">
          {partner.audiences.map((a, i) => (
            <StaggerItem key={a.key} className="group flex flex-col bg-paper py-10 lg:px-10 lg:first:pl-0">
              <span className="text-sm font-semibold text-brand">0{i + 1}</span>
              <h3 className="mt-8 fs-h3 font-medium tracking-tight">{a.title}</h3>
              <p className="mt-4 leading-relaxed text-taupe">{a.body}</p>
              <ul className="mt-8 space-y-3 border-t border-ink/10 pt-6 text-sm font-medium">
                {a.points.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* For Property Owners — benefits & criteria */}
      <section className="border-t border-ink/10 bg-paper py-28 lg:py-36">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow index="02" className="mb-8 text-taupe">{partner.propertyOwners.eyebrow}</Eyebrow>
              <RevealText
                text={partner.propertyOwners.title}
                accent={["property."]}
                className="display max-w-[16ch] fs-d2"
              />
            </div>
            <FadeIn delay={0.08} className="lg:col-span-5 lg:justify-self-end">
              <p className="max-w-md text-lg leading-relaxed text-ink/75">{partner.propertyOwners.intro}</p>
            </FadeIn>
          </div>

          <Stagger className="mt-16 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
            {partner.propertyOwners.benefits.map((b, i) => (
              <StaggerItem key={b.title} className="flex flex-col justify-between bg-paper p-7 lg:min-h-[240px]">
                <span className="text-sm font-semibold text-brand">0{i + 1}</span>
                <div className="mt-8">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">{b.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {partner.propertyOwners.criteria.map((c) => (
              <FadeIn key={c.title} className="border border-ink/10 bg-sand/40 p-8 lg:p-10">
                <p className="eyebrow text-brand">{c.subtitle}</p>
                <h3 className="mt-3 fs-h3 font-medium tracking-tight">{c.title}</h3>
                <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm font-medium text-ink/85">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="scroll-mt-24 bg-sand/60 py-28 lg:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow index="03" className="mb-8 text-taupe">Enquire</Eyebrow>
              <RevealText text="Start the conversation." accent={["conversation."]} className="display fs-d2" />
              <FadeIn delay={0.1}>
                <div className="mt-12 space-y-6 text-sm">
                  <div>
                    <p className="eyebrow mb-2 text-taupe">Email</p>
                    <a className="link-underline text-lg font-medium" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                  </div>
                  {!/00000/.test(site.contact.phone) && (
                    <div>
                      <p className="eyebrow mb-2 text-taupe">Phone</p>
                      <a className="link-underline text-lg font-medium" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a>
                    </div>
                  )}
                  {!/^910{6,}$|^0+$/.test(site.contact.whatsapp.replace(/\D/g, "")) && (
                    <div>
                      <p className="eyebrow mb-2 text-taupe">WhatsApp</p>
                      <a className="link-underline text-lg font-medium" href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noreferrer">
                        Chat with our team
                      </a>
                    </div>
                  )}
                </div>
              </FadeIn>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Suspense fallback={<EnquiryForm />}>
              <EnquiryFormFromQuery />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  )
}
