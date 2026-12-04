
"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

import {
  Code2,
  Lightbulb,
  Monitor,
  Sparkles,
} from "lucide-react"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)


useEffect(() => {
  const section = sectionRef.current

  if (!section) return

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  const elements = section.querySelectorAll(
    ".about-reveal, .about-photo-desktop, .about-photo-mobile"
  )

  let context: gsap.Context | null = null
  let isReady = false

  // Preparar todos os elementos
  const prepareElements = () => {
    gsap.set(".about-photo-desktop", {
      autoAlpha: 0,
      x: -35,
      scale: 0.96,
    })

    gsap.set(".about-photo-mobile", {
      autoAlpha: 0,
      y: 35,
      scale: 0.92,
      rotationY: -22,
      transformPerspective: 1000,
    })

    gsap.set(".about-reveal", {
      autoAlpha: 0,
      y: 30,
    })
  }

  // Mostrar sem animação se o utilizador preferir movimento reduzido
  if (prefersReducedMotion) {
    gsap.set(elements, {
      autoAlpha: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotationY: 0,
    })

    return
  }

  // Criar animações apenas depois do preloader
  const createAnimations = () => {
    context?.revert()

    context = gsap.context(() => {
      // FOTOGRAFIA DESKTOP
      gsap.to(".about-photo-desktop", {
        autoAlpha: 1,
        x: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-photo-desktop",
          start: "top 85%",
          once: true,
        },
      })

      // FOTOGRAFIA MOBILE
      gsap.to(".about-photo-mobile", {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotationY: 0,
        duration: 1.2,
        ease: "power3.out",
        transformPerspective: 1000,
        scrollTrigger: {
          trigger: ".about-photo-mobile",
          start: "top 85%",
          once: true,
        },
      })

      // CONTEÚDO TEXTUAL
      gsap.to(".about-reveal", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-reveal",
          start: "top 90%",
          once: true,
        },
      })
    }, section)

    // Atualizar as posições dos gatilhos
    ScrollTrigger.refresh()
  }

  // Preparar antes de qualquer animação
  prepareElements()

  // Antes de entrar na secção novamente
  const handleTransitionStart = (event: Event) => {
    const customEvent = event as CustomEvent<{
      targetId: string
    }>

    if (customEvent.detail?.targetId !== "about") return

    context?.revert()
    context = null

    prepareElements()
  }

  // Depois de o preloader desaparecer
  const handleTransitionComplete = (event: Event) => {
    const customEvent = event as CustomEvent<{
      targetId: string
    }>

    if (!isReady) {
      isReady = true
    }

    // Criar os gatilhos depois do carregamento inicial,
    // ou quando regressamos diretamente ao About
    if (
      customEvent.detail?.targetId === "home" ||
      customEvent.detail?.targetId === "about"
    ) {
      requestAnimationFrame(() => {
        createAnimations()
      })
    }
  }

  window.addEventListener(
    "portfolio:transition-start",
    handleTransitionStart
  )

  window.addEventListener(
    "portfolio:transition-complete",
    handleTransitionComplete
  )

  return () => {
    context?.revert()

    window.removeEventListener(
      "portfolio:transition-start",
      handleTransitionStart
    )

    window.removeEventListener(
      "portfolio:transition-complete",
      handleTransitionComplete
    )
  }
}, [])


  return (
    <section
      ref={sectionRef}
      id="about"
      className="
        relative w-full overflow-hidden
        px-5 py-24
        sm:px-8
        lg:px-12 lg:py-32
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* CABEÇALHO */}
        <header className="relative mb-16 flex flex-col items-center text-center">

          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              left-1/2 top-0
              -translate-x-1/2 -translate-y-1/2
              whitespace-nowrap font-berlin
              text-[clamp(3.5rem,10vw,7rem)]
              leading-none tracking-tight
              text-neutral-400/30
              dark:text-neutral-600/20
            "
          >
            ABOUT ME
          </span>

          <div className="relative z-10 flex items-center gap-2">

            {/* SUBTÍTULO */}
            <h2 className="
              relative z-10 pt-3 text-center
              text-base font-bold uppercase
              tracking-tight
              sm:text-xl sm:top-2
            ">
              <span className="mr-1 text-lg">/</span>
              SOBRE MIM
            </h2>
          </div>

          <h2 className="
            relative z-10 mt-7
            text-3xl font-bold tracking-tight
            text-neutral-950 dark:text-white
            sm:text-4xl lg:text-5xl
          ">
            A pessoa por trás dos{" "}
            <span className="text-violet-600">projetos.</span>
          </h2>
        </header>

        {/* CONTEÚDO */}
        <div className="
          mx-auto grid max-w-6xl
          grid-cols-1 items-center gap-10
          lg:grid-cols-2 lg:gap-16
        ">

          {/* FOTOGRAFIA */}
          <div className="relative mx-auto w-full max-w-[460px]">

            {/* EFEITO DE LUZ */}
            <div className="
              absolute -left-4 -top-4
              size-32 rounded-full
              bg-violet-400/20 blur-3xl
            " />

            {/* DESKTOP */}
            <div className="about-photo-desktop relative hidden lg:block">

              <div className="
                group relative aspect-[4/5]
                overflow-hidden rounded-[30px]
                border border-violet-200/70
                bg-[#E9DDFB]
                shadow-[0_15px_45px_rgba(139,92,246,0.16)]
                dark:border-violet-400/10
                dark:bg-[#292039]
              ">
                <Image
                  src="/images/fotoabout.png"
                  alt="Retrato profissional de Nelson Abreu"
                  fill
                  priority
                  sizes="460px"
                  className="
                    object-cover object-center
                    transition-transform duration-700
                    group-hover:scale-[1.035]
                  "
                />

                {/* IDENTIFICAÇÃO */}
                <div className="
                  absolute bottom-5 left-5
                  flex items-center gap-2
                  rounded-full border border-white/30
                  bg-white/75 px-4 py-2.5
                  text-xs font-semibold text-neutral-900
                  shadow-sm backdrop-blur-xl
                  dark:border-neutral-700
                  dark:bg-neutral-950/70
                  dark:text-white
                ">
                  <span className="size-2 rounded-full bg-violet-500" />
                  Nelson de Abreu
                </div>
              </div>
            </div>

            {/* MOBILE */}
            <div
              className="
                about-photo-mobile relative mx-auto
                w-full max-w-[380px]
                lg:hidden
              "
            >
              <div className="
                relative aspect-[4/5]
                overflow-hidden rounded-[30px]
                border border-violet-200/70
                bg-gradient-to-b from-[#E9DDFB] to-[#DCCAF5]
                shadow-[0_15px_45px_rgba(139,92,246,0.16)]
                dark:border-violet-400/10
                dark:from-[#292039]
                dark:to-[#1D1728]
              ">
                <Image
                  src="/images/front-profile.png"
                  alt="Nelson de Abreu olhando diretamente para a frente"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 380px"
                  className="
                    object-contain object-bottom
                    scale-[1.04]
                    transition-transform duration-700
                  "
                />

                {/* IDENTIFICAÇÃO */}
                <div className="
                  absolute bottom-5 left-1/2 z-10
                  flex -translate-x-1/2 items-center gap-2
                  whitespace-nowrap
                  rounded-full border border-white/30
                  bg-white/75 px-4 py-2.5
                  text-xs font-semibold text-neutral-900
                  shadow-sm backdrop-blur-xl
                  dark:border-neutral-700
                  dark:bg-neutral-950/70
                  dark:text-white
                ">
                  <span className="size-2 rounded-full bg-violet-500" />
                  Nelson de Abreu
                </div>
              </div>
            </div>

            {/* ELEMENTO DECORATIVO */}
            <div className="
              absolute -bottom-5 -right-5
              -z-10 size-32 rounded-[28px]
              border border-violet-400/30
            " />
          </div>

          {/* QUEM SOU — DIREITA */}
          <div className="flex flex-col">

            <div className="about-reveal">
              <span className="
                text-xs font-semibold uppercase
                tracking-[0.18em] text-violet-600
              ">
                Quem sou
              </span>

              <h3 className="
                mt-4 max-w-xl
                text-2xl font-bold leading-tight
                tracking-tight text-neutral-900
                dark:text-white
                sm:text-3xl lg:text-4xl
              ">
                Desenvolvedor FullStack, curioso por natureza e apaixonado por tecnologia.
              </h3>
            </div>

            {/* APRESENTAÇÃO */}
            <div className="about-reveal mt-6 space-y-4">
              <p className="
                text-sm leading-7
                text-neutral-600 dark:text-neutral-400
                sm:text-base
              ">
                Gosto de transformar ideias em experiências digitais
                funcionais, intuitivas e visualmente interessantes.
                Para mim, desenvolver vai além de escrever código:
                é compreender problemas e construir soluções que
                façam a diferença.
              </p>

              <p className="
                text-sm leading-7
                text-neutral-600 dark:text-neutral-400
                sm:text-base
              ">
                Tenho especial interesse pelo desenvolvimento
                de interfaces, design de experiências e criação
                de produtos digitais. Estou sempre à procura
                de novos conhecimentos e desafios que me permitam evoluir.
              </p>
            </div>

            {/* ESPECIALIDADES */}
            <div className="about-reveal mt-8">
              <span className="
                mb-4 block text-xs font-semibold
                uppercase tracking-[0.15em]
                text-neutral-500 dark:text-neutral-400
              ">
                Áreas de interesse
              </span>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Desenvolvimento", icon: Code2 },
                  { label: "UI / UX Design", icon: Monitor },
                  { label: "Tecnologia", icon: Lightbulb },
                ].map((item) => {
                  const Icon = item.icon

                  return (
                    <span
                      key={item.label}
                      className="
                        inline-flex items-center gap-2
                        rounded-full border border-violet-200
                        bg-violet-100/70 px-3.5 py-2
                        text-xs font-medium text-violet-700
                        dark:border-violet-500/20
                        dark:bg-violet-500/10
                        dark:text-violet-300
                      "
                    >
                      <Icon size={14} />
                      {item.label}
                    </span>
                  )
                })}
              </div>
            </div>

            {/* FRASE */}
            <div className="
              about-reveal relative mt-9
              overflow-hidden rounded-[24px]
              border border-neutral-200/80
              bg-white p-6
              shadow-[0_8px_25px_rgba(139,92,246,0.08)]
              dark:border-neutral-800
              dark:bg-neutral-900
            ">
              <div className="
                absolute -bottom-12 -right-8
                size-32 rounded-full
                bg-violet-500/10 blur-2xl
              " />

              <div className="relative z-10 flex gap-4">
                <Sparkles
                  size={24}
                  className="shrink-0 text-violet-500"
                />

                <div>
                  <p className="
                    text-base font-semibold italic
                    leading-relaxed text-neutral-800
                    dark:text-neutral-100 sm:text-lg
                  ">
                    Programar é uma paixão, aprender é um hábito
                    e a curiosidade é praticamente inevitável.
                  </p>

                  <span className="
                    mt-3 block text-[10px]
                    font-semibold uppercase
                    tracking-[0.15em] text-violet-600
                  ">
                    A minha filosofia
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
