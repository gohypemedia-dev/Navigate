"use client"

import Image from "next/image"
import { useRef } from "react"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type SplitMergeImageProps = {
  src: string
  alt: string
  className?: string
  /** Optional subtle center label that fades in once the two halves merge into one. */
  overlayText?: string
}

/**
 * Scroll-driven split-image-into-one animation with a seamless crossfade layer
 * so the center seam disappears completely once the two halves connect.
 */
export function SplitMergeImage({ src, alt, className, overlayText }: SplitMergeImageProps) {
  const root = useRef<HTMLDivElement>(null)
  const leftPane = useRef<HTMLDivElement>(null)
  const rightPane = useRef<HTMLDivElement>(null)
  const merged = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 85%",
          end: "center 45%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(
        leftPane.current,
        { xPercent: -4, yPercent: 14 },
        { xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.9 },
        0
      )
      tl.fromTo(
        rightPane.current,
        { xPercent: 4, yPercent: -14 },
        { xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.9 },
        0
      )
      // Crossfade in single full photo as halves connect so 0px seam remains
      tl.fromTo(
        merged.current,
        { opacity: 0 },
        { opacity: 1, ease: "none", duration: 0.1 },
        0.88
      )

      if (label.current) {
        tl.fromTo(
          label.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 0.25 },
          0.75
        )
      }
    },
    { scope: root }
  )

  return (
    <div ref={root} className={cn("relative aspect-[16/10] w-full py-6", className)}>
      <div className="relative flex h-full w-full items-stretch">
        {/* Left half */}
        <div
          ref={leftPane}
          className="relative h-full w-[calc(50%+1px)] overflow-hidden will-change-transform"
        >
          <div className="relative h-full w-[200%]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right half */}
        <div
          ref={rightPane}
          className="relative -ml-px h-full w-[calc(50%+1px)] overflow-hidden will-change-transform"
        >
          <div className="relative -left-full h-full w-[200%]">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Seamless single photo eliminates any subpixel hairline line once merged */}
        <div ref={merged} className="pointer-events-none absolute inset-0 opacity-0">
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Optional subtle label emerging as the image fuses */}
        {overlayText && (
          <span
            ref={label}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-4 z-10 text-center text-[clamp(1.75rem,4vw,3.5rem)] font-medium tracking-[0.14em] text-paper/90 uppercase drop-shadow-md"
          >
            {overlayText}
          </span>
        )}
      </div>
    </div>
  )
}
