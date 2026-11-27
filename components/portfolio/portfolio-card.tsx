
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface PortfolioCardProps {
  project: {
    id: number
    title: string
    description: string
    category: string
    categoryLabel: string
    image: string
    href: string
  }
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <article className="
        group min-w-0 overflow-hidden
        rounded-[32px]
        border border-neutral-300/80
        bg-transparent p-1.5
        shadow-[0_3px_12px_rgba(0,0,0,0.045)]
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-[0_8px_24px_rgba(0,0,0,0.09)]
        dark:border-neutral-700
        dark:shadow-[0_3px_12px_rgba(0,0,0,0.15)]
        dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]
    ">
      {/* IMAGEM */}
      <Link
        href={project.href}
        aria-label={`Ver projeto ${project.title}`}
        className="
          relative block aspect-[1.08/1]
          overflow-hidden rounded-[26px]
          bg-neutral-200
          dark:bg-neutral-800
        "
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 33vw"
          className="
            object-cover
            transition-transform duration-700 ease-out
            group-hover:scale-105
          "
        />

        {/* ESCURECIMENTO */}
        <div className="
          absolute inset-0 z-10
          bg-black/40 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
          group-focus-within:opacity-100
        " />

        {/* BOTÃO CENTRAL */}
        <span className="
          absolute left-1/2 top-1/2 z-20
          flex size-12 -translate-x-1/2 -translate-y-1/2
          scale-75 items-center justify-center
          rounded-full bg-white text-neutral-950
          opacity-0 shadow-lg
          transition-all duration-300 ease-out
          group-hover:scale-100 group-hover:opacity-100
          group-focus-within:scale-100
          group-focus-within:opacity-100
        ">
          <ArrowUpRight
            size={21}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </span>
      </Link>

      {/* INFORMAÇÕES */}
      <div className="px-1 pb-1 pt-2">
        <h3 className="
          text-lg font-medium tracking-tight
          text-neutral-950
          dark:text-neutral-100
          sm:text-xl
        ">
          {project.title}
        </h3>

        <p className="
          mt-1 line-clamp-2
          text-xs leading-relaxed
          text-neutral-600
          dark:text-neutral-400
          sm:text-sm
        ">
          {project.description}
        </p>

        <span className="
          mt-2 inline-flex items-center
          rounded-full border border-neutral-300
          px-2.5 py-1 text-[11px]
          text-neutral-700
          dark:border-neutral-700
          dark:text-neutral-300
        ">
          {project.categoryLabel}
        </span>
      </div>
    </article>
  )
}
