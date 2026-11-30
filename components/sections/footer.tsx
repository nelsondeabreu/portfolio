
"use client"

import {
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react"

import {
  SiGithub,
  SiInstagram,
} from "react-icons/si"

import { FaLinkedin } from "react-icons/fa"

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/nelsondeabreu",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nelson-abreu-418380288/",
    icon: FaLinkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_abreu_25/",
    icon: SiInstagram,
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      id="footer"
      className="
        relative w-full overflow-hidden
        px-5 pb-5 pt-20
        sm:px-8 sm:pt-24
        lg:px-12 lg:pt-28
      "
    >
      {/* CONTENTOR EXTERNO */}
      <div className="
        mx-auto w-full max-w-7xl
      ">

        {/* CONTEÚDO CENTRALIZADO */}
        <div className="
          mx-auto w-full
          md:w-[90%]
          lg:w-[85%]
          xl:w-[80%]
        ">

          {/* CHAMADA PRINCIPAL */}
          <div className="
            relative flex w-full
            flex-col items-center
            px-1 pt-10
            text-center
          ">

            {/* TÍTULO DECORATIVO */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-1/2 top-0
                -translate-x-1/2
                select-none whitespace-nowrap
                text-[clamp(3.5rem,10vw,6.5rem)]
                font-black uppercase leading-none font-berlin
                tracking-[0.12em]
                text-neutral-400/40
                dark:text-neutral-600/25
              "
            >
              ATÉ JÁ
            </span>

            {/* SUBTÍTULO */}
            <div className="
              relative z-10 mt-3
              flex items-center gap-2
            ">
                <h2 className="
                    relative z-10 pt-3 text-center
                    text-base font-bold uppercase
                    tracking-tight
                    sm:text-xl sm:top-3
                ">
                    <span className="mr-1 text-lg">/</span>
                    O próximo passo
                </h2>
            </div>

            {/* TÍTULO */}
            <h2 className="
              relative z-10 mt-6
              w-full max-w-4xl
              text-[22px] font-bold
              leading-[1.2] tracking-tight
              text-neutral-950
              dark:text-white
              min-[375px]:text-2xl
              sm:text-3xl
              lg:text-4xl
            ">
              Boas ideias começam com uma{" "}
              <span className="text-violet-600">
                conversa.
              </span>
            </h2>

            {/* DESCRIÇÃO */}
            <p className="
              relative z-10 mt-3
              max-w-xl
              text-sm leading-6
              text-neutral-500
              dark:text-neutral-400
              sm:text-[15px] sm:leading-7
              lg:text-base
            ">
              Estou pronto para conhecer o teu próximo projeto.
            </p>

            {/* BOTÃO */}
            <a
              href="#contact"
              className="
                group relative z-10
                mt-7 inline-flex
                min-h-[48px] items-center
                justify-center
                gap-3 rounded-full
                bg-violet-600
                py-1.5 pl-5 pr-1.5
                text-[13px] font-semibold
                text-white
                shadow-[0_6px_20px_rgba(139,92,246,0.18)]
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-violet-700
                hover:shadow-[0_10px_28px_rgba(139,92,246,0.3)]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-violet-500
                focus-visible:ring-offset-4
                focus-visible:ring-offset-background
                sm:min-h-[52px]
                sm:gap-5
                sm:pl-6 sm:pr-1.5
                sm:text-sm
                "
            >
              Entrar em contacto

              <span className="
                relative flex size-9 shrink-0
                items-center justify-center
                overflow-hidden rounded-full
                bg-white text-violet-600
                sm:size-10
              ">
                <ArrowUpRight
                  className="
                    absolute size-4
                    transition-all duration-300
                    group-hover:-translate-y-8
                    group-hover:translate-x-8
                    sm:size-[19px]
                  "
                />

                <ArrowUpRight
                  className="
                    absolute size-4
                    -translate-x-8 translate-y-8
                    transition-all duration-300
                    group-hover:translate-x-0
                    group-hover:translate-y-0
                    sm:size-[19px]
                  "
                />
              </span>
            </a>
          </div>

          {/* SEPARADOR */}
          <div className="
            mt-12 mb-9
            h-px w-full
            bg-neutral-300/70
            dark:bg-neutral-800
            sm:mt-14 sm:mb-10
          " />

          {/* INFORMAÇÕES */}
          <div className="
            flex w-full min-w-0
            flex-col gap-8
            sm:flex-row
            sm:items-start
            sm:justify-between
            sm:gap-6
            lg:gap-12
          ">

            {/* NELSON */}
            <div className="min-w-0 flex-1">
              <h3 className="
                text-base font-bold
                text-neutral-950
                dark:text-white
                sm:text-[17px]
                lg:text-lg
              ">
                Nelson<span className="text-[#B67DFF]">.</span>
              </h3>

              <p className="
                mt-1.5 text-[13px] leading-6
                text-neutral-500
                dark:text-neutral-400
                sm:text-sm
              ">
                Desenvolvimento frontend
              </p>
            </div>

            {/* CONTACTO */}
            <div className="min-w-0 flex-1">
              <h3 className="
                text-base font-semibold
                text-neutral-950
                dark:text-white
                sm:text-[17px]
                lg:text-lg
              ">
                Contacto
              </h3>

              <a
                href="mailto:nelsonabreu118@gmail.com"
                className="
                  mt-2 flex w-fit max-w-full
                  items-center gap-2
                  text-[13px] leading-6
                  text-neutral-500
                  transition-colors
                  hover:text-violet-600
                  dark:text-neutral-400
                  dark:hover:text-violet-400
                  sm:text-sm
                "
              >
                <Mail className="
                  size-4 shrink-0
                  sm:size-[17px]
                " />

                <span className="break-all">
                  nelsonabreu118@gmail.com
                </span>
              </a>

              <span className="
                mt-2 flex items-center gap-2
                text-[13px] leading-6
                text-neutral-500
                dark:text-neutral-400
                sm:text-sm
              ">
                <MapPin className="
                  size-4 shrink-0
                  sm:size-[17px]
                " />

                Luanda, Angola
              </span>
            </div>

            {/* REDES SOCIAIS */}
            <div className="min-w-0 flex-1">
              <h3 className="
                text-base font-semibold
                text-neutral-950
                dark:text-white
                sm:text-[17px]
                lg:text-lg
              ">
                Redes sociais
              </h3>

              <div className="
                mt-2 flex flex-wrap
                items-center gap-x-3 gap-y-2
              ">
                {socialLinks.map((social) => {
                  const Icon = social.icon

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="
                        inline-flex items-center gap-1.5
                        text-[13px]
                        text-neutral-500
                        transition-colors
                        hover:text-violet-600
                        dark:text-neutral-400
                        dark:hover:text-violet-400
                        sm:text-sm
                      "
                    >
                      <Icon className="
                        size-4 shrink-0
                        sm:size-[17px]
                      " />

                      {social.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* RODAPÉ INFERIOR */}
          <div className="
            relative mt-9
            flex min-h-[60px]
            flex-col items-center
            justify-center gap-3
            border-t border-neutral-300/70
            py-4
            dark:border-neutral-800
            sm:mt-10
            sm:flex-row
            sm:justify-between
          ">
            <p className="
              text-center text-[11px]
              leading-5
              text-neutral-500
              dark:text-neutral-400
              sm:text-xs sm:text-left
            ">
              © {year} Nelson de Abreu.
              Todos os direitos reservados.
            </p>
          </div>

        </div>
      </div>
    </footer>
  )
}
