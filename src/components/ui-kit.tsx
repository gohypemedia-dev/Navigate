"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { TransitionLink } from "@/components/transition-link"

/* Brand logo — white artwork, recoloured to ink or brand maroon with CSS. */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark" | "brand"
  className?: string
}) {
  if (tone === "brand") {
    return (
      <span
        role="img"
        aria-label="Navigate Food Malls"
        className={cn("block aspect-[2092/608] w-[156px] bg-brand sm:w-[184px]", className)}
        style={{
          maskImage: "url(/brand/logo-white.png)",
          WebkitMaskImage: "url(/brand/logo-white.png)",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
    )
  }

  return (
    <Image
      src="/brand/logo-white.png"
      alt="Navigate Food Malls"
      width={2092}
      height={608}
      preload
      className={cn(
        "h-auto w-[156px] transition-[filter] duration-500 sm:w-[184px]",
        tone === "dark" && "brightness-0",
        className
      )}
    />
  )
}

/* Pill button with a sliding arrow. */
type ArrowLinkProps = {
  href: string
  children: React.ReactNode
  variant?: "light" | "dark" | "brand" | "outline-light" | "outline-dark"
  className?: string
}

const variants = {
  light: "bg-paper text-ink hover:bg-white",
  dark: "bg-ink text-paper hover:bg-ink-soft",
  brand: "bg-brand text-paper hover:bg-brand-deep",
  "outline-light": "border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  "outline-dark": "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
}

export function ArrowLink({ href, children, variant = "dark", className }: ArrowLinkProps) {
  return (
    <TransitionLink
      href={href}
      className={cn(
        "group inline-flex h-12 items-center gap-3 rounded-full pr-1.5 pl-6 text-[13px] font-semibold tracking-wide transition-colors duration-500",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full bg-current/10">
        <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-5 group-hover:-translate-y-5" />
        <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </TransitionLink>
  )
}

/* Eyebrow labels intentionally hidden to keep headings clean and minimal. */
export function Eyebrow(_props: { children: React.ReactNode; className?: string; index?: string }) {
  return null
}
