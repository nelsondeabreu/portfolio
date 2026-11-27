interface ServiceCardProps {
  service: {
    title: string
    description: string
    phrase: string
    icon: React.ComponentType<{
      size?: number
      strokeWidth?: number
      className?: string
    }>
  }
}
export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <article
      className="
        group relative flex min-h-[156px] flex-col
        overflow-hidden rounded-[30px]
        bg-gradient-to-b from-[#DCC9EC] via-[#B77AF2] to-[#963CFF]
        p-3 text-white
        shadow-[0_4px_12px_rgba(120,50,200,0.08)]
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-[0_12px_25px_rgba(120,50,200,0.20)]
        sm:min-h-[170px] sm:p-4
      "
    >
      {/* ÍCONE E TÍTULO */}
      <div className="flex items-center gap-2">
        <Icon
          size={25}
          strokeWidth={2.3}
          className="shrink-0"
        />

        <h3 className="text-sm font-bold sm:text-base">
          {service.title}
        </h3>
      </div>

      {/* DESCRIÇÃO */}
      <p className="
        mt-3 flex-1
        text-xs italic leading-[1.45]
        text-white/95
        sm:text-[13px]
      ">
        {service.description}
      </p>

      {/* FRASE INFERIOR */}
      <div className="
        mt-3 flex min-h-[27px] items-center
        justify-center rounded-full
        bg-white px-3 py-1
        text-center text-[11px] italic
        text-neutral-700
        transition-transform duration-300
        group-hover:scale-[1.02]
        sm:text-xs
      ">
        {service.phrase}
      </div>
    </article>
  )
}
