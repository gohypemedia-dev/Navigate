"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { TransitionLink } from "@/components/transition-link"

/* Brand logo — white artwork, recoloured to ink with a CSS filter. */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Image
      src="/brand/logo-white.png"
      alt="Navigate Food Malls"
      width={523}
      height={152}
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

/* Small label with a leading index, used above section titles. */
export function Eyebrow({ children, className, index }: { children: React.ReactNode; className?: string; index?: string }) {
  return (
    <div className={cn("eyebrow flex items-center gap-3", className)}>
      {index && <span className="opacity-50">{index}</span>}
      <span className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  )
}
