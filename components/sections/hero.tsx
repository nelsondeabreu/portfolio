
"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"

import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"

import { ArrowUpRight } from "lucide-react"
import {
  SiGithub,
} from "@icons-pack/react-simple-icons"
import { FaLinkedin } from "react-icons/fa"

import Header from "@/components/layout/header"

export default function Hero() {
  const containerRef = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      })

      tl.from(".hero-header", {
        y: -25,
        opacity: 0,
        duration: 0.8,
      })
        .from(".hero-greeting", {
          y: 20,
          opacity: 0,
          duration: 0.7,
        }, "-=0.4")
        .from(".hero-name", {
          y: 35,
          opacity: 0,
          duration: 0.9,
        }, "-=0.35")
        .from(".hero-glow", {
          scale: 0.7,
          opacity: 0,
          duration: 1.2,
        }, "-=0.5")
        .from(".hero-portrait", {
          scale: 0.7,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        }, "-=0.8")
        .from(".hero-info, .hero-socials", {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
        }, "-=0.6")
    },
    { scope: containerRef }
  )

  const getGreeting = () => {
  const hour = new Date().getHours()

  if (hour >= 5 && hour < 12) {
    return "Bom dia!"
  }

  if (hour >= 12 && hour < 18) {
    return "Boa tarde!"
  }

  return "Boa noite!"
  }

  return (
    <section
      ref={containerRef}
      id="home"
      className="
        relative flex min-h-[100svh] flex-col overflow-hidden
        bg-[#e8e8e8] text-neutral-950
        transition-colors duration-300
        dark:bg-[#171717] dark:text-neutral-100
      "
    >
      <Header />

      {/* INTRODUÇÃO */}
      <div className="
        relative z-10 mx-auto mt-10 w-full
        px-5 text-center sm:mt-12 lg:mt-10
      ">
        <p className="
          hero-greeting
          text-base font-medium
          sm:text-lg lg:text-xl
        ">
          Olá, {getGreeting()} O prazer é todo meu.
        </p>

        <h1 className="
          hero-name mt-4
          font-berlin
          text-[clamp(3rem,6.5vw,5.5rem)]
          font-black uppercase
          leading-[0.95]
          tracking-[0.18em]
        ">
          Nelson
          <br />
          de Abreu
        </h1>
      </div>

      {/* ÁREA PRINCIPAL */}
      <div className="
        relative mx-auto mt-8 grid w-full max-w-[1440px]
        flex-1 grid-cols-1 items-end gap-0
        px-6 pb-8
        sm:px-10
        lg:mt-0 lg:grid-cols-[minmax(0,1fr)_minmax(300px,440px)_minmax(0,1fr)]
        lg:gap-5 lg:px-10 lg:pb-8
        xl:px-16
      ">

        {/* FOTOGRAFIA E BRILHO CENTRAL */}
        <div className="
          relative order-1 mx-auto flex w-full
          max-w-[440px] items-end justify-center
          lg:col-start-2 lg:row-start-1
          lg:max-w-none
        ">
          {/* Fundo roxo */}
          <div className="
            hero-glow pointer-events-none absolute
            left-1/2 bottom-0 z-0
            h-[115%] w-[145%]
            -translate-x-1/2
            lg:bottom-auto lg:top-1/2
            lg:h-[125%] lg:w-[155%]
            lg:-translate-y-1/2
          ">
            <Image
              src="/images/ellipse.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 130vw, 700px"
              className="object-contain object-bottom lg:object-center"
            />
          </div>

          {/* Retrato */}
          <div className="
            hero-portrait relative z-10
            h-[clamp(300px,48vh,460px)]
            w-full
            lg:h-[clamp(390px,61vh,560px)]
          ">
            <Image
              src="/images/profile.png"
              alt="Nelson de Abreu"
              fill
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 440px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* APRESENTAÇÃO PROFISSIONAL */}
        <div className="
          hero-info relative z-20 order-2
          mx-auto mt-8 w-full max-w-[440px]
          lg:col-start-1 lg:row-start-1
          lg:mx-0 lg:mb-8 lg:mt-0
          lg:max-w-[390px]
        ">
          <h2 className="
            text-[clamp(1.35rem,2vw,1.75rem)]
            font-bold tracking-tight
          ">
            Web Developer FullStack
          </h2>

          <p className="mt-2 text-lg sm:text-xl">
            &
          </p>

          <p className="
            mt-1 text-sm italic
            text-neutral-600
            dark:text-neutral-400
            sm:text-base
          ">
            UI/UX Designer
          </p>

          <p className="
            mt-3 max-w-[380px]
            text-sm leading-relaxed
            text-neutral-600
            dark:text-neutral-400
            sm:text-base
          ">
            Transformo ideias em experiências digitais,
            combinando tecnologia, criatividade e funcionalidade.
          </p>

          {/* BOTÕES */}
          <div className="
            mt-6 flex flex-wrap items-center gap-3
            sm:gap-4
          ">
            <Link
              href="#contact"
              className="
                group inline-flex items-center gap-4
                rounded-full bg-neutral-950
                py-1.5 pl-5 pr-1.5
                text-sm font-medium italic text-white
                transition-all duration-300
                hover:scale-105 hover:bg-neutral-800
                dark:bg-white dark:text-black
                dark:hover:bg-neutral-200
                sm:text-base
              "
            >
              Contactar

              <span className="
                relative flex size-9 items-center justify-center
                overflow-hidden rounded-full
                bg-white text-black
                dark:bg-black dark:text-white
              ">
                <ArrowUpRight
                  size={20}
                  className="
                    absolute
                    transition-transform duration-500
                    group-hover:-translate-y-10
                    group-hover:translate-x-10
                  "
                />
                
                  <ArrowUpRight
                    size={20}
                    className="
                      absolute
                      -translate-x-5 translate-y-5
                      transition-transform duration-500
                      group-hover:translate-x-0
                      group-hover:translate-y-0
                      "
                  />
              </span>
            </Link>

            <Link
              href="#projects"
              className="
                rounded-full border border-neutral-400
                px-5 py-3 text-sm font-medium italic
                transition-all duration-300
                hover:bg-neutral-950 hover:text-white
                dark:border-neutral-600
                dark:hover:bg-white dark:hover:text-black
                sm:text-base
              "
            >
              Meus trabalhos
            </Link>
          </div>
        </div>

        {/* REDES SOCIAIS */}
        <div className="
          hero-socials relative z-20 order-3
          mx-auto mt-8 flex w-full max-w-[440px]
          flex-wrap justify-start gap-3
          lg:col-start-3 lg:row-start-1
          lg:mb-8 lg:mt-0 lg:max-w-none
          lg:justify-end
        ">
          <Link
            href="https://github.com/SEU_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitar GitHub"
            className="
              inline-flex items-center gap-2.5
              rounded-full border border-neutral-400
              px-4 py-2.5 text-sm font-medium
              transition-all duration-300
              hover:bg-neutral-950 hover:text-white
              dark:border-neutral-600
              dark:hover:bg-white dark:hover:text-black
              sm:px-5 sm:py-3 sm:text-base
            "
          >
            <SiGithub size={20} />
            Github
          </Link>

          <Link
            href="https://linkedin.com/in/SEU_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visitar LinkedIn"
            className="
              inline-flex items-center gap-2.5
              rounded-full border border-neutral-400
              px-4 py-2.5 text-sm font-medium
              transition-all duration-300
              hover:bg-neutral-950 hover:text-white
              dark:border-neutral-600
              dark:hover:bg-white dark:hover:text-black
              sm:px-5 sm:py-3 sm:text-base
            "
          >
            <FaLinkedin size={20} />
            LinkedIn
          </Link>
        </div>
      </div>
    </section>
  )
}
