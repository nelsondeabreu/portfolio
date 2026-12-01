
"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

const VIOLET = "#9747FF"

export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  const isTransitioning = useRef(false)

  useEffect(() => {
    const overlay = overlayRef.current
    const background = backgroundRef.current
    const svg = svgRef.current
    const path = pathRef.current
    const page = document.querySelector<HTMLElement>("#page-content")

    if (!overlay || !background || !svg || !path || !page) return

    const pathLength = path.getTotalLength()
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let timeline: gsap.core.Timeline | null = null

    const scrollToSection = (target: HTMLElement) => {
      const top =
        target.getBoundingClientRect().top + window.scrollY - 24

      window.scrollTo({ top, behavior: "instant" })
    }

    const resetOverlay = () => {
      gsap.set(overlay, { autoAlpha: 0 })
      gsap.set(background, { opacity: 0 })
      gsap.set(svg, { scale: 0.15 })
      gsap.set(path, {
        strokeDashoffset: pathLength,
        fill: "transparent",
      })
    }

    const animateTransition = (target?: HTMLElement) => {
      if (isTransitioning.current) return

      if (reducedMotion) {
        if (target) scrollToSection(target)
        gsap.set(page, { autoAlpha: 1 })
        return
      }

      isTransitioning.current = true

      timeline?.kill()

      // Esconder o conteúdo antes de começar
      gsap.set(page, { autoAlpha: 0 })

      // Preparar o preloader
      gsap.set(overlay, { autoAlpha: 1 })
      gsap.set(background, { opacity: 0 })
      gsap.set(svg, { scale: 0.15 })
      gsap.set(path, {
        strokeDashoffset: pathLength,
        fill: "transparent",
      })

      timeline = gsap.timeline({
        onComplete: () => {
          if (target) scrollToSection(target)

          // Primeiro desaparecer o preloader
          gsap.to(overlay, {
            autoAlpha: 0,
            duration: 0.45,
            ease: "power2.out",
            onComplete: () => {
              // Só agora revelar o conteúdo
              gsap.to(page, {
                autoAlpha: 1,
                duration: 0.55,
                ease: "power2.out",
                onComplete: () => {
                  isTransitioning.current = false
                  timeline = null
                },
              })
            },
          })
        },
      })

      timeline
        .to(path, {
          strokeDashoffset: 0,
          duration: 0.8,
          ease: "power2.inOut",
        })
        .to(path, {
          fill: VIOLET,
          duration: 0.3,
          ease: "power1.in",
        })
        .to(svg, {
          scale: 28,
          duration: 0.85,
          ease: "power3.in",
        }, "-=0.05")
        .to(background, {
          opacity: 1,
          duration: 0.65,
          ease: "power2.in",
        }, "-=0.65")
    }

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return

      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return

      const clicked = event.target

      if (!(clicked instanceof Element)) return

      const link = clicked.closest<HTMLAnchorElement>("a[href^='#']")

      if (!link || link.hasAttribute("data-no-transition")) return

      const href = link.getAttribute("href")
      if (!href || href === "#") return

      const target = document.querySelector<HTMLElement>(href)
      if (!target) return

      event.preventDefault()

      window.history.pushState(null, "", href)

      animateTransition(target)
    }

    document.addEventListener("click", handleClick, true)

    // Estado inicial: esconder a página antes de revelar
    if (reducedMotion) {
      resetOverlay()
      gsap.set(page, { autoAlpha: 1 })
    } else {
      gsap.set(page, { autoAlpha: 0 })

      // Pequeno atraso para garantir que a página já está montada
      const timer = window.setTimeout(() => {
        animateTransition()
      }, 100)

      return () => {
        window.clearTimeout(timer)
        document.removeEventListener("click", handleClick, true)
        timeline?.kill()
      }
    }

    return () => {
      document.removeEventListener("click", handleClick, true)
      timeline?.kill()
    }
  }, [])

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] invisible"
      style={{ visibility: "hidden" }}
    >
      <div
        ref={backgroundRef}
        className="absolute inset-0"
        style={{ backgroundColor: VIOLET }}
      />

      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          ref={pathRef}
          d="
            M 18 12
            H 36
            L 64 67
            V 12
            H 82
            V 88
            H 64
            L 36 33
            V 88
            H 18
            Z
          "
          fill="transparent"
          stroke={VIOLET}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
