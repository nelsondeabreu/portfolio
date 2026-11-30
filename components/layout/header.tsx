
"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

const navigation = [
  { label: "Serviços", href: "#services" },
  { label: "Trabalhos", href: "#projects" },
  { label: "Processo", href: "#process" },
  { label: "Sobre", href: "#about" },
  { label: "Contacto", href: "#contact" },
]

const emptySubscribe = () => () => {}

export default function Header() {
  const { theme, setTheme } = useTheme()

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <header className="
      hero-header fixed inset-x-0 top-0 z-50
      flex justify-center px-4 pt-6
    ">
      <nav className="
        flex items-center gap-4 sm:gap-8
        rounded-xl border border-black/5
        bg-white/70 px-3 py-2
        shadow-sm backdrop-blur-xl
        dark:border-white/10 dark:bg-neutral-950/70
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

        <div className="flex items-center gap-3 sm:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                whitespace-nowrap text-[10px] sm:text-xs
                text-neutral-800 transition-colors
                hover:text-violet-600
                dark:text-neutral-200 dark:hover:text-violet-400
              "
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            mounted
              ? theme === "dark"
                ? "Ativar tema claro"
                : "Ativar tema escuro"
              : "Alternar tema"
          }
          disabled={!mounted}
          className="
            flex size-8 shrink-0 items-center justify-center
            rounded-full text-neutral-700
            transition-all duration-300
            hover:bg-black/5 hover:text-violet-600
            disabled:opacity-50
            dark:text-neutral-200
            dark:hover:bg-white/10 dark:hover:text-violet-400
          "
        >
          {mounted && theme === "dark" ? (
            <Sun size={16} />
          ) : (
            <Moon size={16} />
          )}
        </button>
      </nav>
    </header>
  )
}

