"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

/**
 * One place to register GSAP once. Every animated component imports from here
 * so plugins are never registered twice and defaults stay consistent.
 */
gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({ ease: "power3.out", duration: 0.7 })

ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, useGSAP }
