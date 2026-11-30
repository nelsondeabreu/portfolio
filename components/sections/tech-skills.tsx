
"use client"

import { useEffect, useRef, useState } from "react"
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiSupabase,
  SiGit,
  SiGithub,
  SiVercel,
  SiFramer,
  SiGreensock,
} from "react-icons/si"

import {
  Code2,
  LayoutGrid,
  Palette,
  Server,
  Wrench,
} from "lucide-react"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Registar plugin
gsap.registerPlugin(ScrollTrigger)

// --------------------------------------------------
// FILTROS
// --------------------------------------------------

const filters = [
  { label: "Tudo", value: "all", icon: LayoutGrid },
  { label: "Frontend", value: "frontend", icon: Code2 },
  { label: "UI / Design", value: "design", icon: Palette },
  { label: "Backend", value: "backend", icon: Server },
  { label: "Ferramentas", value: "tools", icon: Wrench },
]

// --------------------------------------------------
// TECNOLOGIAS
// --------------------------------------------------

const technologies = [
  {
    name: "React",
    category: "frontend",
    description: "Frontend Development",
    icon: SiReact,
    color: "#61DAFB",
    background: "bg-[#61DAFB]/15",
  },
  {
    name: "Next.js",
    category: "frontend",
    description: "Frontend Development",
    icon: SiNextdotjs,
    color: "#111111",
    background: "bg-neutral-200 dark:bg-neutral-700",
  },
  {
    name: "JavaScript",
    category: "frontend",
    description: "Frontend Development",
    icon: SiJavascript,
    color: "#F7DF1E",
    background: "bg-[#F7DF1E]/15",
  },
  {
    name: "TypeScript",
    category: "frontend",
    description: "Frontend Development",
    icon: SiTypescript,
    color: "#3178C6",
    background: "bg-[#3178C6]/15",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    description: "Frontend Development",
    icon: SiTailwindcss,
    color: "#06B6D4",
    background: "bg-[#06B6D4]/15",
  },
  {
    name: "Figma",
    category: "design",
    description: "UI / UX Design",
    icon: SiFigma,
    color: "#F24E1E",
    background: "bg-[#F24E1E]/15",
  },
  {
    name: "Node.js",
    category: "backend",
    description: "Backend Development",
    icon: SiNodedotjs,
    color: "#339933",
    background: "bg-[#339933]/15",
  },
  {
    name: "Express",
    category: "backend",
    description: "Backend Development",
    icon: SiExpress,
    color: "#777777",
    background: "bg-neutral-200 dark:bg-neutral-700",
  },
  {
    name: "Prisma",
    category: "backend",
    description: "Database ORM",
    icon: SiPrisma,
    color: "#5A67D8",
    background: "bg-[#5A67D8]/15",
  },
  {
    name: "Supabase",
    category: "backend",
    description: "Database & Backend",
    icon: SiSupabase,
    color: "#3ECF8E",
    background: "bg-[#3ECF8E]/15",
  },
  {
    name: "Git",
    category: "tools",
    description: "Version Control",
    icon: SiGit,
    color: "#F05032",
    background: "bg-[#F05032]/15",
  },
  {
    name: "GitHub",
    category: "tools",
    description: "Code Hosting",
    icon: SiGithub,
    color: "#181717",
    background: "bg-neutral-200 dark:bg-neutral-700",
  },
  {
    name: "Vercel",
    category: "tools",
    description: "Deployment",
    icon: SiVercel,
    color: "#000000",
    background: "bg-neutral-200 dark:bg-neutral-700",
  },
  {
    name: "Framer Motion",
    category: "tools",
    description: "Animations",
    icon: SiFramer,
    color: "#8B5CF6",
    background: "bg-violet-500/15",
  },
  {
    name: "GSAP",
    category: "tools",
    description: "Animation Library",
    icon: SiGreensock,
    color: "#88CE02",
    background: "bg-[#88CE02]/15",
  },
]

// --------------------------------------------------
// COMPONENTE PRINCIPAL
// --------------------------------------------------

export default function TechSkills() {
  const [activeFilter, setActiveFilter] = useState("all")

  const gridRef = useRef<HTMLDivElement>(null)

  // Filtrar tecnologias
  const filteredTechnologies =
    activeFilter === "all"
      ? technologies
      : technologies.filter(
          (technology) => technology.category === activeFilter
        )

  // --------------------------------------------------
  // GSAP + SCROLL TRIGGER
  // --------------------------------------------------

  useEffect(() => {
    const grid = gridRef.current

    if (!grid) return

    const cards = grid.querySelectorAll<HTMLElement>(".tech-card")

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    // Respeitar preferência de movimento reduzido
    if (prefersReducedMotion) {
      gsap.set(cards, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
      })

      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 35,
          scale: 0.97,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
          },
        }
      )
    }, grid)

    return () => {
      context.revert()
    }
  }, [activeFilter])

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <section
      id="tech-skills"
      className="
        relative w-full overflow-hidden
        px-5 py-24
        sm:px-8
        lg:px-12 lg:py-32
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* CABEÇALHO */}
        <header
          className="
            relative mb-12 flex
            flex-col items-center text-center
            sm:mb-14
          "
        >
          {/* Título decorativo */}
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
            TECH & SKILLS
          </span>

          {/* Subtítulo */}
          <div className="relative z-10 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-violet-600" />

            <span
              className="
                text-xs font-semibold uppercase
                tracking-[0.18em]
                text-neutral-700
                dark:text-neutral-300
              "
            >
              / Tecnologias & Ferramentas
            </span>
          </div>

          {/* Título principal */}
          <h2
            className="
              relative z-10 mt-7 max-w-2xl
              text-3xl font-bold tracking-tight
              text-neutral-950 dark:text-white
              sm:text-4xl lg:text-5xl
            "
          >
            As ferramentas por trás das minhas{" "}
            <span className="text-violet-600">
              ideias.
            </span>
          </h2>

          {/* Descrição */}
          <p
            className="
              relative z-10 mt-4 max-w-xl
              text-sm leading-relaxed
              text-neutral-600 dark:text-neutral-400
              sm:text-base
            "
          >
            Uma seleção das tecnologias e ferramentas
            que utilizo regularmente para desenvolver
            experiências digitais.
          </p>
        </header>

        {/* FILTROS */}
        <div
          className="
            mb-9 flex flex-wrap
            items-center justify-center gap-2
          "
        >
          {filters.map((filter) => {
            const Icon = filter.icon
            const isActive = activeFilter === filter.value

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={isActive}
                className={`
                  inline-flex items-center gap-2
                  rounded-full px-4 py-2.5
                  text-xs font-semibold
                  transition-all duration-300
                  sm:text-sm
                  ${
                    isActive
                      ? `
                        bg-violet-600 text-white
                        shadow-md shadow-violet-600/20
                      `
                      : `
                        bg-neutral-200/70
                        text-neutral-500
                        hover:bg-neutral-300/70
                        hover:text-neutral-900
                        dark:bg-neutral-800
                        dark:text-neutral-400
                        dark:hover:bg-neutral-700
                        dark:hover:text-white
                      `
                  }
                `}
              >
                <Icon size={14} />
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* CARTÕES */}
        <div
          ref={gridRef}
          className="
            mx-auto grid max-w-4xl
            grid-cols-1 gap-3 sm:grid-cols-2
          "
          aria-live="polite"
        >
          {filteredTechnologies.map((technology) => {
            const Icon = technology.icon

            return (
              <article
                key={technology.name}
                className="
                  tech-card group flex min-h-[82px]
                  items-center gap-4
                  rounded-2xl
                  border border-neutral-200/80
                  bg-white p-3.5

                  transition-colors duration-300
                  hover:border-violet-300
                  hover:shadow-[0_8px_22px_rgba(139,92,246,0.09)]

                  dark:border-neutral-800
                  dark:bg-neutral-900
                  dark:hover:border-violet-500/40
                "
              >
                {/* ÍCONE */}
                <div
                  className={`
                    flex size-11 shrink-0
                    items-center justify-center
                    rounded-xl
                    ${technology.background}
                  `}
                >
                  <Icon
                    size={23}
                    style={{ color: technology.color }}
                  />
                </div>

                {/* INFORMAÇÕES */}
                <div className="min-w-0">
                  <h3
                    className="
                      text-sm font-bold
                      text-neutral-800
                      dark:text-neutral-100
                      sm:text-base
                    "
                  >
                    {technology.name}
                  </h3>

                  <p
                    className="
                      mt-1 text-xs
                      text-neutral-500
                      dark:text-neutral-400
                    "
                  >
                    {technology.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        {/* RODAPÉ */}
        <p
          className="
            mt-8 text-center text-xs
            text-neutral-400 dark:text-neutral-500
          "
        >
          Tecnologias que fazem parte do meu processo
          criativo e de desenvolvimento.
        </p>

      </div>
    </section>
  )
}
