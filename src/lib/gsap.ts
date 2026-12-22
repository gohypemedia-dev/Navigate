"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
  // Prevent mobile browser address-bar show/hide from triggering jittery ScrollTrigger refreshes
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
  })
  gsap.defaults({ ease: "power3.out", duration: 1 })
}

export { gsap, ScrollTrigger, useGSAP }
