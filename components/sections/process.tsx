
import {
  Search,
  ListChecks,
  PanelsTopLeft,
  Code2,
  BadgeCheck,
} from "lucide-react"

import ProcessStep, {
  type ProcessStepData,
} from "../process/process-step"

const steps: ProcessStepData[] = [
  {
    id: 1,
    title: "Entender",
    description:
      "Conhecer a ideia, compreender o problema e identificar os objetivos do projeto.",
    icon: Search,
  },
  {
    id: 2,
    title: "Planear",
    description:
      "Organizar as soluções e definir a melhor experiência para o utilizador.",
    icon: ListChecks,
  },
  {
    id: 3,
    title: "Prototipar",
    description:
      "Transformar conceitos em interfaces visuais e protótipos para testar a experiência.",
    icon: PanelsTopLeft,
  },
  {
    id: 4,
    title: "Desenvolver",
    description:
      "Transformar o protótipo numa solução funcional, intuitiva e pronta para utilização.",
    icon: Code2,
  },
]

function FinalProduct() {
  return (
    <div className="
      flex h-full min-h-[145px] w-full
      flex-col items-center justify-center gap-3
      rounded-2xl
      bg-gradient-to-br from-purple-500 to-violet-600
      text-white
      shadow-[0_8px_25px_rgba(139,92,246,0.18)]
      transition-all duration-300
      hover:-translate-y-1
      hover:shadow-[0_12px_30px_rgba(139,92,246,0.28)]
    ">
      <BadgeCheck size={30} strokeWidth={1.8} />
      <h3 className="text-lg font-medium italic">
        Produto Final
      </h3>
    </div>
  )
}

function NumberMarker({ number }: { number: number }) {
  return (
    <span className="
      flex size-6 items-center justify-center
      rounded-full border border-neutral-300
      bg-[#121212] text-[11px] font-medium
      text-white shadow-sm
      dark:border-neutral-300
    ">
      {number}
    </span>
  )
}

export default function Process() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-background px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">


        {/* Cabeçalho */}
        <div className="relative mb-16 flex flex-col items-center text-center">

        {/* Título decorativo */}
        <p className="
            pointer-events-none absolute
            left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            whitespace-nowrap
            text-[clamp(3.5rem,10vw,6.5rem)]
            font-black uppercase leading-none font-berlin
            tracking-[0.12em]
            text-neutral-400/40
            dark:text-neutral-600/25
            select-none
        ">
            PROCESSO
        </p>

        {/* Subtítulo */}
        <h2 className="
            relative z-10 mt-5
            text-base font-bold uppercase
            tracking-tight text-neutral-900
            dark:text-white
            sm:text-xl top-12
        ">
            / Do conceito ao produto
        </h2>

        {/* Descrição */}
        <p className="
            relative z-10 mt-3
            text-sm italic
            text-neutral-500
            dark:text-neutral-400
            top-10
        ">
            pesquisa · estratégia · criatividade · desenvolvimento
        </p>

        </div>


        {/* Desktop */}
        <div className="relative mx-auto hidden h-[595px] w-full max-w-[800px] lg:block">

          {/* Linhas de ligação */}
          <svg
            viewBox="0 0 800 595"
            preserveAspectRatio="none"
            className="absolute inset-0 z-0 h-full w-full"
            fill="none"
          >
            <g
              stroke="currentColor"
              strokeWidth="1"
              className="text-neutral-400 dark:text-neutral-600"
            >
              {/* Entrada para Entender */}
              <path d="M 0 87.5 H 250" />

              {/* Entender -> Planear */}
              <path d="M 550 87.5 H 785 V 297.5 H 770" />

              {/* Planear -> Prototipar */}
              <path d="M 470 297.5 H 330" />

              {/* Prototipar -> Desenvolver */}
              <path d="M 30 297.5 H 15 V 507.5 H 30" />

              {/* Desenvolver -> Produto Final */}
              <path d="M 330 507.5 H 470" />
            </g>
          </svg>

          {/* Cartões */}
          <div className="
            relative z-10 grid h-full
            grid-cols-2
            grid-rows-[175px_175px_175px]
            gap-x-[140px] gap-y-[35px]
            px-[30px]
          ">

            {/* 1 - Entender: centralizado */}
            <div className="col-span-2 row-start-1 mx-auto w-[300px]">
              <ProcessStep step={steps[0]} />
            </div>

            {/* 2 - Planear */}
            <div className="col-start-2 row-start-2">
              <ProcessStep step={steps[1]} />
            </div>

            {/* 3 - Prototipar */}
            <div className="col-start-1 row-start-2">
              <ProcessStep step={steps[2]} />
            </div>

            {/* 4 - Desenvolver */}
            <div className="col-start-1 row-start-3">
              <ProcessStep step={steps[3]} />
            </div>

            {/* Produto final */}
            <div className="col-start-2 row-start-3">
              <FinalProduct />
            </div>
          </div>

          {/* Marcadores: posicionados dentro do canvas */}
          <div className="absolute left-[120px] top-[87.5px] z-20 -translate-x-1/2 -translate-y-1/2">
            <NumberMarker number={1} />
          </div>

          <div className="absolute left-[785px] top-[192.5px] z-20 -translate-x-1/2 -translate-y-1/2">
            <NumberMarker number={2} />
          </div>

          <div className="absolute left-[400px] top-[297.5px] z-20 -translate-x-1/2 -translate-y-1/2">
            <NumberMarker number={3} />
          </div>

          <div className="absolute left-[15px] top-[402.5px] z-20 -translate-x-1/2 -translate-y-1/2">
            <NumberMarker number={4} />
          </div>
        </div>

        {/* Mobile e Tablet */}
        <div className="relative mx-auto max-w-xl lg:hidden">

          {/* Linha vertical */}
          <div className="absolute bottom-8 left-[11px] top-8 w-px bg-neutral-300 dark:bg-neutral-700" />

          <div className="relative flex flex-col gap-6">

            {steps.map((step) => (
              <div key={step.id} className="relative pl-10">
                <div className="
                  absolute left-0 top-1 z-10
                  flex size-6 items-center justify-center
                  rounded-full border border-neutral-400
                  bg-background text-[11px] font-medium
                  text-foreground
                ">
                  {step.id}
                </div>

                <ProcessStep step={step} />
              </div>
            ))}

            <div className="relative pl-10">
              <div className="
                absolute left-0 top-1 z-10
                flex size-6 items-center justify-center
                rounded-full border border-violet-400
                bg-background text-[11px] font-medium
                text-violet-500
              ">
                <BadgeCheck size={13} />
              </div>

              <FinalProduct />
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
