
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
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const overlay = overlayRef.current
    const background = backgroundRef.current
    const svg = svgRef.current
    const path = pathRef.current

    if (!overlay || !background || !svg || !path) return

    const pathLength = path.getTotalLength()

    gsap.set(overlay, { autoAlpha: 0 })
    gsap.set(background, { opacity: 0 })
    gsap.set(svg, { scale: 0.15, transformOrigin: "50% 50%" })

    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
      fill: "transparent",
    })

    const scrollToSection = (target: HTMLElement) => {
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        24

      window.scrollTo(0, Math.max(0, top))
    }

    const transition = (target?: HTMLElement) => {
      if (isTransitioning.current) return

      // Respeitar a preferência por movimento reduzido
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (target) scrollToSection(target)
        return
      }

      isTransitioning.current = true

      timelineRef.current?.kill()

      gsap.set(overlay, { autoAlpha: 1 })
      gsap.set(background, { opacity: 0 })
      gsap.set(svg, { scale: 0.15 })
      gsap.set(path, {
        strokeDashoffset: pathLength,
        fill: "transparent",
      })

      const timeline = gsap.timeline({
        onComplete: () => {
          // Só mudamos de secção quando o ecrã já está coberto
          if (target) scrollToSection(target)

          gsap.to(overlay, {
            autoAlpha: 0,
            duration: 0.45,
            ease: "power2.out",
            onComplete: () => {
              gsap.set(background, { opacity: 0 })
              gsap.set(svg, { scale: 0.15 })
              gsap.set(path, {
                strokeDashoffset: pathLength,
                fill: "transparent",
              })

              isTransitioning.current = false
              timelineRef.current = null
            },
          })
        },
      })

      timelineRef.current = timeline

      timeline
        // Desenhar o contorno do N
        .to(path, {
          strokeDashoffset: 0,
          duration: 0.8,
          ease: "power2.inOut",
        })
        // Preencher o N
        .to(path, {
          fill: VIOLET,
          duration: 0.3,
          ease: "power1.in",
        })
        // Expandir o N e preencher o ecrã
        .to(
          svg,
          {
            scale: 28,
            duration: 0.85,
            ease: "power3.in",
          },
          "-=0.05"
        )
        // O fundo violeta acompanha a expansão
        .to(
          background,
          {
            opacity: 1,
            duration: 0.65,
            ease: "power2.in",
          },
          "-=0.65"
        )
    }

    // Interceptar links internos que apontam para secções
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return
      if (event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const clickedElement = event.target

      if (!(clickedElement instanceof Element)) return

      const link = clickedElement.closest("a[href^='#']")

      if (!(link instanceof HTMLAnchorElement)) return
      if (link.hasAttribute("data-no-transition")) return

      const href = link.getAttribute("href")

      if (!href || href === "#") return

      const target = document.querySelector<HTMLElement>(href)

      if (!target) return

      event.preventDefault()

      // Atualizar o endereço sem provocar o scroll automático
      window.history.pushState(null, "", href)

      transition(target)
    }

    document.addEventListener("click", handleClick, true)

    // Animação inicial ao carregar a página
    const initialTimer = window.setTimeout(() => {
      transition()
    }, 150)

    return () => {
      window.clearTimeout(initialTimer)
      document.removeEventListener("click", handleClick, true)
      timelineRef.current?.kill()
    }
  }, [])

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[9999] invisible"
      style={{ visibility: "hidden" }}
    >
      {/* Fundo que completa o preenchimento do ecrã */}
      <div
        ref={backgroundRef}
        className="absolute inset-0"
        style={{ backgroundColor: VIOLET }}
      />

      {/* Letra N em SVG */}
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
