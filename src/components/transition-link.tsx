"use client"

import Link from "next/link"
import type { ComponentProps } from "react"
import { usePageTransition } from "@/components/providers/page-transition"

type Props = ComponentProps<typeof Link>

/** A next/link that plays the curtain page transition before navigating. */
export function TransitionLink({ href, onNavigate, ...props }: Props) {
  const { navigate } = usePageTransition()
  const url = typeof href === "string" ? href : (href.pathname ?? "/") + (href.search ?? "")

  return (
    <Link
      href={href}
      {...props}
      onNavigate={(e) => {
        onNavigate?.(e)
        e.preventDefault()
        navigate(url)
      }}
    />
  )
}
