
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

    let timeline: gsap.core.Timeline | null = null
    let initialTimer: ReturnType<typeof setTimeout> | undefined

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    // Guardar o comportamento original do scroll
    const root = document.documentElement
    const originalScrollBehavior = root.style.scrollBehavior

    // Restaurar o scroll nativo
    const restoreScrollBehavior = () => {
      root.style.scrollBehavior = originalScrollBehavior
    }

    // Preparar o estado inicial do overlay
    const resetOverlay = () => {
      gsap.set(overlay, {
        autoAlpha: 0,
        pointerEvents: "none",
      })

      gsap.set(background, {
        opacity: 0,
      })

      gsap.set(svg, {
        scale: 0.15,
        transformOrigin: "50% 50%",
      })

      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        fill: "transparent",
      })
    }

    // Calcular a posição da secção de destino
    const getTargetScroll = (target: HTMLElement) => {
      const top =
        target.getBoundingClientRect().top + window.scrollY - 24

      return Math.max(0, top)
    }

    // Scroll instantâneo para movimento reduzido
    const scrollToSection = (target: HTMLElement) => {
      root.style.scrollBehavior = "auto"

      window.scrollTo({
        top: getTargetScroll(target),
        behavior: "instant",
      })
    }

    // Revelar o conteúdo depois do preloader
    const revealPage = (targetId: string) => {
      gsap.to(page, {
        autoAlpha: 1,
        duration: 0.55,
        ease: "power2.out",

        onComplete: () => {
          window.dispatchEvent(
            new CustomEvent("portfolio:transition-complete", {
              detail: { targetId },
            })
          )

          restoreScrollBehavior()

          isTransitioning.current = false
          timeline = null
        },
      })
    }

    // Executar a transição
    const animateTransition = (target?: HTMLElement) => {
      if (isTransitioning.current) return

      isTransitioning.current = true

      const targetId = target?.id ?? "home"

      // Avisar a secção de destino
      window.dispatchEvent(
        new CustomEvent("portfolio:transition-start", {
          detail: { targetId },
        })
      )

      // Movimento reduzido
      if (reducedMotion) {
        if (target) scrollToSection(target)

        gsap.set(page, {
          autoAlpha: 1,
        })

        window.dispatchEvent(
          new CustomEvent("portfolio:transition-complete", {
            detail: { targetId },
          })
        )

        isTransitioning.current = false

        return
      }

      timeline?.kill()

      // Desativar o scroll nativo durante a animação
      root.style.scrollBehavior = "auto"

      // Guardar a posição atual e o destino
      const scrollState = {
        y: window.scrollY,
      }

      const targetScroll = target
        ? getTargetScroll(target)
        : window.scrollY

      // Esconder o conteúdo
      gsap.set(page, {
        autoAlpha: 0,
      })

      // Mostrar o overlay
      gsap.set(overlay, {
        autoAlpha: 1,
        pointerEvents: "auto",
      })

      // Preparar o fundo
      gsap.set(background, {
        opacity: 0,
      })

      // Preparar o N
      gsap.set(svg, {
        scale: 0.15,
        transformOrigin: "50% 50%",
      })

      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        fill: "transparent",
      })

      // Timeline principal
      timeline = gsap.timeline({
        onComplete: () => {
          // Garantir que o overlay desapareceu
          resetOverlay()

          // Revelar a secção de destino
          revealPage(targetId)
        },
      })

      timeline

        // 1. Desenhar o N
        .to(path, {
          strokeDashoffset: 0,
          duration: 0.8,
          ease: "power2.inOut",
        })

        // 2. Preencher o N
        .to(path, {
          fill: VIOLET,
          duration: 0.3,
          ease: "power1.in",
        })

        // 3. Expandir o N
        .to(
          svg,
          {
            scale: 28,
            duration: 0.85,
            ease: "power3.in",
          },
          "-=0.05"
        )

        // 4. Cobrir o ecrã com violeta
        .to(
          background,
          {
            opacity: 1,
            duration: 0.65,
            ease: "power2.in",
          },
          "-=0.65"
        )

      // 5. Deslocar suavemente até à secção
      if (target) {
        timeline.to(scrollState, {
          y: targetScroll,
          duration: 1.1,
          ease: "power2.inOut",

          onUpdate: () => {
            window.scrollTo(0, scrollState.y)
          },
        })
      }

      // 6. Desaparecer o preloader
      timeline.to(overlay, {
        autoAlpha: 0,
        duration: 0.5,
        ease: "power2.out",
      })
    }

    // Interceptar navegação entre secções
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return

      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const clicked = event.target

      if (!(clicked instanceof Element)) return

      const link = clicked.closest<HTMLAnchorElement>(
        "a[href^='#']"
      )

      if (!link || link.hasAttribute("data-no-transition")) return

      const href = link.getAttribute("href")

      if (!href || href === "#") return

      let target: HTMLElement | null = null

      try {
        target = document.getElementById(
          decodeURIComponent(href.slice(1))
        )
      } catch {
        return
      }

      if (!target) return

      event.preventDefault()

      if (isTransitioning.current) return

      // Atualizar o endereço sem provocar scroll automático
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href)
      }

      animateTransition(target)
    }

    // Inicialização
    resetOverlay()

    document.addEventListener("click", handleClick, true)

    if (reducedMotion) {
      gsap.set(page, {
        autoAlpha: 1,
      })

      window.dispatchEvent(
        new CustomEvent("portfolio:transition-complete", {
          detail: { targetId: "home" },
        })
      )
    } else {
      // Esconder o conteúdo antes do preloader
      gsap.set(page, {
        autoAlpha: 0,
      })

      initialTimer = setTimeout(() => {
        animateTransition()
      }, 100)
    }

    return () => {
      if (initialTimer) {
        clearTimeout(initialTimer)
      }

      document.removeEventListener("click", handleClick, true)

      timeline?.kill()

      restoreScrollBehavior()
    }
  }, [])

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{
        visibility: "hidden",
        opacity: 0,
      }}
    >
      {/* FUNDO VIOLETA */}
      <div
        ref={backgroundRef}
        className="absolute inset-0"
        style={{
          backgroundColor: VIOLET,
        }}
      />

      {/* LETRA N */}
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
