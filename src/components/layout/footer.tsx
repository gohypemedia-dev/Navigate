"use client"

import Image from "next/image"
import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"
import { navigation, site } from "@/content/site"
import { TransitionLink } from "@/components/transition-link"
import { ArrowLink } from "@/components/ui-kit"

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
    <footer ref={wrap} className="relative overflow-hidden bg-ink text-paper">
      <div ref={inner} className="will-change-transform">
        <div className="container-x grid gap-16 pt-24 pb-16 lg:grid-cols-12 lg:pt-32">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6 text-paper/50">Start a conversation</p>
            <h2 className="display fs-d2">
              Have a brand <span className="serif-accent">or</span> a site in mind?
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowLink href="/partner?type=brand" variant="light">For Restaurant Brands</ArrowLink>
              <ArrowLink href="/partner?type=landlord" variant="outline-light">For Property Owners</ArrowLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3 lg:col-span-5 lg:col-start-8">
            <div>
              <p className="eyebrow mb-5 text-paper/40">Explore</p>
              <ul className="space-y-3">
                {navigation.map((n) => (
                  <li key={n.href}>
                    <TransitionLink href={n.href} className="link-underline text-paper/80 hover:text-paper">{n.label}</TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5 text-paper/40">Contact</p>
              <ul className="space-y-3 text-paper/80">
                <li><a className="link-underline break-all hover:text-paper" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
                {hasRealPhone && (
                  <li><a className="link-underline hover:text-paper" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a></li>
                )}
                <li>{site.contact.address}</li>
              </ul>
            </div>
            {activeSocial.length > 0 && (
              <div>
                <p className="eyebrow mb-5 text-paper/40">Follow</p>
                <ul className="space-y-3">
                  {activeSocial.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer" className="link-underline text-paper/80 hover:text-paper">{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="container-x">
          <div className="h-px w-full bg-paper/10" />
          <div className="relative py-10 sm:py-14">
            <Image
              src="/brand/logo-color.png"
              alt="Navigate Food Malls"
              width={2092}
              height={608}
              unoptimized
              className="h-auto w-full opacity-95"
            />
          </div>
          <div className="flex flex-col gap-3 pb-10 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {site.copyrightYear} {site.name}. All rights reserved.</p>
            <p>{site.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
