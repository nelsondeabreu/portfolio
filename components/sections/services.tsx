
"use client"

import {
  Globe,
  PanelsTopLeft,
  Smartphone,
} from "lucide-react"
import { SiFigma } from "react-icons/si"

import ServiceCard from "@/components/services/service-card"

// SERVIÇOS
const services = [
  {
    id: 1,
    title: "Criação de Sites",
    icon: Globe,
    description:
      "Transformo o design em um site rápido, responsivo e pronto para ser utilizado.",
    phrase: "Sua presença digital começa aqui.",
  },
  {
    id: 2,
    title: "Prototipagem",
    icon: SiFigma,
    description:
      "Transformo ideias em protótipos no Figma para visualizar o projeto, testar a experiência e definir cada detalhe antes do desenvolvimento.",
    phrase: "Veja a ideia antes de construí-la.",
  },
  {
    id: 3,
    title: "WebDesign",
    icon: PanelsTopLeft,
    description:
      "Criação de interfaces modernas, organizadas e intuitivas, combinando estética e funcionalidade.",
    phrase: "Design que comunica.",
  },
  {
    id: 4,
    title: "Criação de Apps",
    icon: Smartphone,
    description:
      "Aplicativos mobile modernos, rápidos e fáceis de usar, pensados para oferecer uma experiência simples e agradável.",
    phrase: "Apps que cabem na mão.",
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="
        relative w-full overflow-hidden
        bg-background px-5 py-24
        text-foreground
        transition-colors duration-300
        sm:px-8 sm:py-28
        lg:px-12 lg:py-32
      "
    >
      <div className="
        mx-auto w-full max-w-[1000px]
      ">

        {/* CABEÇALHO */}
        <header className="
          relative mb-10 text-center
          sm:mb-12
        ">
          {/* TÍTULO DE FUNDO */}
          <span className="
            pointer-events-none absolute
            left-1/2 top-[-35px]
            -translate-x-1/2
            whitespace-nowrap
            text-[clamp(3.5rem,10vw,6.5rem)]
            font-black uppercase leading-none font-berlin
            tracking-[0.12em]
            text-neutral-300/70
            dark:text-neutral-700/35
          ">
            SERVIÇOS
          </span>

          {/* SUBTÍTULO */}
          <h2 className="
            relative z-10 pt-3
            text-base font-bold uppercase
            tracking-tight
            sm:text-xl sm:top-8
          ">
            <span className="mr-1 text-lg">/</span>
            SELECIONE O SERVIÇO
          </h2>

          {/* DESCRIÇÃO */}
          <p className="
            relative z-10 mt-2
            text-sm text-neutral-600 sm:top-6
            dark:text-neutral-400
            sm:text-base
          ">
            Design, tecnologia e experiência trabalhando juntos.
          </p>
        </header>

        {/* GRELHA DE SERVIÇOS */}
        <div className="
          mx-auto grid w-full max-w-[850px]
          grid-cols-1 gap-7
          sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14
          lg:gap-x-[74px] lg:gap-y-16
        ">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
