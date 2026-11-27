import Link from "next/link"

const navigation = [
  { label: "Serviços", href: "#services" },
  { label: "Trabalhos", href: "#projects" },
  { label: "Processo", href: "#process" },
  { label: "Sobre Mim", href: "#about" },
]

export default function Header() {
  return (
    <header className="hero-header relative z-30 flex justify-center px-4 pt-6">
      <nav className="
        flex items-center gap-5 sm:gap-8
        rounded-xl border border-black/5
        bg-black/[0.035] px-3 py-2
        backdrop-blur-md
        dark:border-white/10 dark:bg-white/[0.06]
      ">
        <Link
          href="#home"
          aria-label="Página inicial"
          className="
            flex size-6 shrink-0 items-center justify-center
            rounded-full bg-black text-xs font-bold text-white
            transition-transform hover:scale-110
            dark:bg-white dark:text-black
          "
        >
          N
        </Link>

        <div className="flex items-center gap-4 sm:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                whitespace-nowrap text-[11px] sm:text-xs
                text-neutral-800 transition-colors
                hover:text-neutral-500
                dark:text-neutral-200 dark:hover:text-neutral-400
              "
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}