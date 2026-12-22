"use client"

import Image from "next/image"
import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"

type SplitExpandShowcaseProps = {
  src: string
  alt: string
  vision: { title: string; body: string }
  mission: { title: string; body: string }
}

/**
 * Full-screen pinned scroll showcase using 100% GPU-composited transforms (no width/height
 * layout thrashing) and a seamless merged base layer so the center seam disappears completely:
 * 1. Two vertically staggered halves float with a gap.
 * 2. Both halves glide inward and merge seamlessly into one photograph.
 * 3. The full-resolution image scales smoothly to fill the viewport edge-to-edge.
 * 4. Vision & Mission cards glide up over a bottom dark gradient scrim.
 */
export function SplitExpandShowcase({
  src,
  alt,
  vision,
  mission,
}: SplitExpandShowcaseProps) {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const leftPane = useRef<HTMLDivElement>(null)
  const rightPane = useRef<HTMLDivElement>(null)
  const merged = useRef<HTMLDivElement>(null)
  const scrim = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=190%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Stage 1 -> 2: Two staggered halves glide smoothly together (pure GPU transform)
      tl.fromTo(
        leftPane.current,
        { xPercent: -7, yPercent: 14 },
        { xPercent: 0, yPercent: 0, ease: "power2.inOut", duration: 0.34 },
        0
      )
      tl.fromTo(
        rightPane.current,
        { xPercent: 7, yPercent: -14 },
        { xPercent: 0, yPercent: 0, ease: "power2.inOut", duration: 0.34 },
        0
      )

      // Crossfade in the single seamless full-frame image right as the halves meet (zero seam!)
      tl.fromTo(
        merged.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.06 },
        0.31
      )

      // Stage 2 -> 3: GPU scale from framed card to edge-to-edge 100vw x 100svh (zero layout jitter!)
      tl.fromTo(
        stage.current,
        { scale: 0.72 },
        { scale: 1, ease: "power2.inOut", duration: 0.36 },
        0.33
      )

      // Stage 3 -> 4: Bottom dark scrim + Vision & Mission cards fade/glide up inside the photo
      tl.fromTo(
        scrim.current,
        { opacity: 0 },
        { opacity: 1, ease: "power2.out", duration: 0.24 },
        0.62
      )
      tl.fromTo(
        copy.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, ease: "power3.out", duration: 0.28 },
        0.66
      )
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-paper"
    >
      {/* Full-viewport GPU-scaled stage — no width/height animation */}
      <div
        ref={stage}
        className="relative h-full w-full origin-center will-change-transform"
        style={{ transform: "scale(0.72)" }}
      >
        {/* Split halves */}
        <div className="relative flex h-full w-full items-stretch">
          <div
            ref={leftPane}
            className="relative h-full w-[calc(50%+1px)] overflow-hidden will-change-transform"
          >
            <div className="relative h-full w-[200%]">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div
            ref={rightPane}
            className="relative -ml-px h-full w-[calc(50%+1px)] overflow-hidden will-change-transform"
          >
            <div className="relative -left-full h-full w-[200%]">
              <Image
                src={src}
                alt=""
                fill
                sizes="100vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Seamless single photo fades in once halves meet so any 1px subpixel line disappears */}
        <div ref={merged} className="pointer-events-none absolute inset-0 opacity-0">
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        </div>

        {/* Dark bottom-weighted gradient overlay so building stays bright & bottom text pops */}
        <div
          ref={scrim}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/60 via-45% to-transparent opacity-0"
        />
      </div>

      {/* Vision & Mission anchored cleanly at the bottom inside the full-bleed photo */}
      <div
        ref={copy}
        className="pointer-events-none absolute inset-0 z-10 flex items-end pb-8 opacity-0 sm:pb-12 lg:pb-14"
      >
        <div className="container-x grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-8">
          {[vision, mission].map((item) => (
            <div
              key={item.title}
              className="rounded-sm border border-paper/15 border-t-2 border-t-[#e8b878] bg-ink/55 p-5 backdrop-blur-md sm:p-7 lg:p-8"
            >
              <h3 className="mb-2.5 text-xs font-semibold tracking-[0.18em] text-[#f0c78c] uppercase sm:mb-3">
                {item.title}
              </h3>
              <p className="text-base leading-[1.4] font-medium tracking-[-0.015em] text-paper sm:text-lg lg:text-xl">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
