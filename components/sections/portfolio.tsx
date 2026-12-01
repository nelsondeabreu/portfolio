
"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import PortfolioCard from "@/components/portfolio/portfolio-card"

gsap.registerPlugin(ScrollTrigger)

// PROJETOS
const projects = [
  {
    id: 1,
    title: "Mais +Saúde",
    description: "Uma experiência digital pensada para aproximar pessoas dos serviços de saúde.",
    category: "web",
    categoryLabel: "Landing Page",
    image: "/images/project.png",
    href: "#",
  },
  {
    id: 2,
    title: "Projeto Mobile",
    description: "Uma aplicação mobile com uma experiência simples, intuitiva e funcional.",
    category: "mobile",
    categoryLabel: "Mobile App",
    image: "/images/project.png",
    href: "#",
  },
  {
    id: 3,
    title: "Projeto Web",
    description: "Uma solução web moderna, desenvolvida para responder a necessidades reais.",
    category: "web",
    categoryLabel: "Website",
    image: "/images/project.png",
    href: "#",
  },
  {
    id: 4,
    title: "Design System",
    description: "Um sistema visual consistente para melhorar a experiência dos utilizadores.",
    category: "figma",
    categoryLabel: "UI/UX Design",
    image: "/images/project.png",
    href: "#",
  },
  {
    id: 5,
    title: "Aplicação Digital",
    description: "Uma aplicação criada para simplificar tarefas e melhorar processos.",
    category: "mobile",
    categoryLabel: "Mobile App",
    image: "/images/project.png",
    href: "#",
  },
  {
    id: 6,
    title: "Prototipagem UX",
    description: "Um protótipo interativo focado na usabilidade e na experiência do utilizador.",
    category: "figma",
    categoryLabel: "Figma",
    image: "/images/project.png",
    href: "#",
  },
]

const filters = [
  { label: "Tudo", value: "all" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "Figma", value: "figma" },
]

type TransitionDetail = {
  targetId: string
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all")

  const containerRef = useRef<HTMLDivElement>(null)

  const hasPreloaderPassed = useRef(false)
  const isTransitioning = useRef(true)

  const revealedCards = useRef(new WeakSet<HTMLElement>())

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        )

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    let triggers: ScrollTrigger[] = []
    let refreshFrame = 0

    const getCards = () =>
      Array.from(
        container.querySelectorAll<HTMLElement>("[data-portfolio-card]")
      )

    // Remover os ScrollTriggers anteriores
    const killTriggers = () => {
      triggers.forEach((trigger) => trigger.kill())
      triggers = []
    }

    // Criar animações individuais para os cards
    const setupCardAnimations = () => {
      killTriggers()

      const cards = getCards()

      cards.forEach((card, index) => {
        // Não repetir animações já concluídas
        if (revealedCards.current.has(card)) return

        gsap.set(card, {
          autoAlpha: 0,
          y: 35,
        })

        const trigger = ScrollTrigger.create({
          trigger: card,
          start: "top 88%",

          onEnter: (self) => {
            // Nunca animar durante o preloader
            if (
              !hasPreloaderPassed.current ||
              isTransitioning.current
            ) {
              return
            }

            revealedCards.current.add(card)

            gsap.to(card, {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              delay: (index % 3) * 0.12,
              ease: "power3.out",
              overwrite: "auto",
              onComplete: () => {
                gsap.set(card, {
                  clearProps: "transform",
                })
              },
            })

            self.kill()
          },
        })

        triggers.push(trigger)
      })
    }

    // Início de uma transição
    const handleTransitionStart = (event: Event) => {
      const customEvent = event as CustomEvent<TransitionDetail>
      const targetId = customEvent.detail?.targetId

      isTransitioning.current = true

      // Preparar novamente os cards ao regressar ao Portfolio
      if (targetId === "projects") {
        killTriggers()

        getCards().forEach((card) => {
          revealedCards.current.delete(card)

          gsap.set(card, {
            autoAlpha: 0,
            y: 35,
          })
        })
      }
    }

    // Fim do preloader
    const handleTransitionComplete = () => {
      hasPreloaderPassed.current = true
      isTransitioning.current = false

      // Só criar os gatilhos depois da revelação da página
      cancelAnimationFrame(refreshFrame)

      refreshFrame = requestAnimationFrame(() => {
        setupCardAnimations()

        ScrollTrigger.refresh()
        ScrollTrigger.update()
      })
    }

    window.addEventListener(
      "portfolio:transition-start",
      handleTransitionStart
    )

    window.addEventListener(
      "portfolio:transition-complete",
      handleTransitionComplete
    )

    // Suportar alterações nos filtros depois do preloader
    if (hasPreloaderPassed.current && !isTransitioning.current) {
      setupCardAnimations()
      ScrollTrigger.refresh()
    } else {
      // Preparar os cards antes da primeira revelação
      getCards().forEach((card) => {
        gsap.set(card, {
          autoAlpha: 0,
          y: 35,
        })
      })
    }

    return () => {
      cancelAnimationFrame(refreshFrame)

      killTriggers()

      window.removeEventListener(
        "portfolio:transition-start",
        handleTransitionStart
      )

      window.removeEventListener(
        "portfolio:transition-complete",
        handleTransitionComplete
      )
    }
  }, [activeFilter])

  return (
    <section
      id="projects"
      className="
        relative w-full overflow-hidden
        bg-background px-5 py-24
        text-foreground transition-colors duration-300
        sm:px-8 sm:py-28
        lg:px-12 lg:py-32
      "
    >
      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-[1100px]"
      >
        {/* CABEÇALHO */}
        <header
          className="
            relative mb-10 text-center
            sm:mb-12
          "
        >
          {/* TÍTULO DE FUNDO */}
          <span
            className="
              pointer-events-none absolute
              left-1/2 top-[-35px] -translate-x-1/2
              whitespace-nowrap
              text-[clamp(3.5rem,10vw,6.5rem)]
              font-black uppercase leading-none font-berlin
              tracking-[0.12em]
              text-neutral-300/70
              dark:text-neutral-700/35
            "
          >
            PORTFOLIO
          </span>

          {/* SUBTÍTULO */}
          <h2
            className="
              relative z-10 pt-3 text-center
              text-base font-bold uppercase
              tracking-tight
              sm:text-xl sm:top-8
            "
          >
            <span className="mr-1 text-lg">/</span>
            SELECIONE O TRABALHO
          </h2>
        </header>

        {/* FILTROS */}
        <div
          className="
            mb-5 flex flex-wrap items-center
            justify-between gap-5
          "
        >
          <div
            className="
              flex flex-wrap items-center gap-4
              sm:gap-5
            "
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
                className="
                  relative pb-1 text-xs font-medium
                  uppercase transition-colors duration-200
                  hover:text-neutral-500
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-neutral-500
                  sm:text-sm
                "
              >
                {filter.label}

                {activeFilter === filter.value && (
                  <span
                    className="
                      absolute bottom-0 left-1/2
                      size-1 -translate-x-1/2
                      rounded-full bg-violet-500
                    "
                  />
                )}
              </button>
            ))}
          </div>

          {/* VER TODOS */}
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="
              group inline-flex items-center gap-1.5
              rounded-full bg-neutral-950
              px-3 py-1.5 text-[10px]
              font-medium uppercase italic text-white
              transition-all duration-300
              hover:bg-neutral-700
              dark:bg-white dark:text-black
              dark:hover:bg-neutral-300
            "
          >
            Ver todos

            <ArrowUpRight
              size={13}
              className="
                transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </button>
        </div>

        {/* GRELHA DE PROJETOS */}
        <div
          className="
            grid grid-cols-1 gap-x-8 gap-y-7
            sm:grid-cols-2
            lg:grid-cols-3
            lg:gap-x-9 lg:gap-y-8
          "
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              data-portfolio-card
              className="h-full"
            >
              <PortfolioCard project={project} />
            </div>
          ))}
        </div>

        {/* SEM RESULTADOS */}
        {filteredProjects.length === 0 && (
          <p
            className="
              py-16 text-center text-sm
              text-neutral-500
            "
          >
            Ainda não existem projetos nesta categoria.
          </p>
        )}
      </div>
    </section>
  )
}
