"use client"

import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"
import { navigation, site } from "@/content/site"
import { TransitionLink } from "@/components/transition-link"
import { ArrowLink, Logo } from "@/components/ui-kit"

export function Footer() {
  const wrap = useRef<HTMLElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  // Parallax "reveal from beneath" as the footer scrolls in.
  useGSAP(
    () => {
      gsap.fromTo(
        inner.current,
        { yPercent: -35 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom bottom", scrub: true } }
      )
    },
    { scope: wrap }
  )

  const hasRealPhone = !/00000/.test(site.contact.phone)
  const activeSocial = site.social.filter((s) => s.href && s.href !== "#")

  return (
    <footer ref={wrap} className="bg-marble relative overflow-hidden border-t border-ink/10 text-ink">
      <div ref={inner} className="will-change-transform">
        <div className="container-x grid gap-16 pt-24 pb-16 lg:grid-cols-12 lg:pt-32">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6 text-taupe">Start a conversation</p>
            <h2 className="display fs-d2">
              Have a brand <span className="serif-accent">or</span> a site in mind?
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowLink href="/partner?type=brand" variant="brand">For Restaurant Brands</ArrowLink>
              <ArrowLink href="/partner?type=landlord" variant="outline-dark">For Property Owners</ArrowLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3 lg:col-span-5 lg:col-start-8">
            <div>
              <p className="eyebrow mb-5 text-taupe">Explore</p>
              <ul className="space-y-3">
                {navigation.map((n) => (
                  <li key={n.href}>
                    <TransitionLink href={n.href} className="link-underline text-ink/75 hover:text-brand">{n.label}</TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5 text-taupe">Contact</p>
              <ul className="space-y-3 text-ink/75">
                <li><a className="link-underline break-all hover:text-brand" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
                {hasRealPhone && (
                  <li><a className="link-underline hover:text-brand" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a></li>
                )}
                <li>
                  <a
                    href={site.contact.officeMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline hover:text-brand"
                  >
                    {site.contact.address}
                  </a>
                  <a
                    href={site.contact.officeMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Navigate Food Malls office in Google Maps"
                    className="group relative mt-3 block h-28 w-full overflow-hidden rounded-sm border border-ink/15 bg-sand/40"
                  >
                    <iframe
                      title="Navigate Food Malls Office Location"
                      src={site.contact.officeMapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="pointer-events-none h-full w-full border-0 grayscale-[20%] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 bottom-2 rounded-full bg-marble/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-ink shadow-sm backdrop-blur-sm">
                      Open Map ↗
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            {activeSocial.length > 0 && (
              <div>
                <p className="eyebrow mb-5 text-taupe">Follow</p>
                <ul className="space-y-3">
                  {activeSocial.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer" className="link-underline text-ink/75 hover:text-brand">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="container-x">
          <div className="h-px w-full bg-ink/10" />
          <div className="relative py-10 sm:py-14">
            <Logo tone="brand" className="w-full opacity-95 sm:w-full" />
          </div>
          <div className="flex flex-col gap-3 pb-10 text-xs text-ink/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© {site.copyrightYear} {site.name}. All rights reserved.</p>
            <p>{site.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
