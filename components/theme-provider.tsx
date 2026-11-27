
"use client"

import * as React from "react"
import {
  ThemeProvider as NextThemesProvider,
  useTheme,
} from "next-themes"

function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  )
}

/* ----------------------------------
   Verificar se o utilizador está a escrever
---------------------------------- */

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

/* ----------------------------------
   Atalho de teclado para alternar o tema
---------------------------------- */

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme()

  React.useEffect(() => {
    function onKeyDown(event: Event) {
      // Garantir que é um evento de teclado
      if (!(event instanceof KeyboardEvent)) {
        return
      }

      // Ignorar eventos já tratados ou teclas repetidas
      if (event.defaultPrevented || event.repeat) {
        return
      }

      // Ignorar combinações com modificadores
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      // Validar a tecla
      const key = event.key

      if (typeof key !== "string" || key.toLowerCase() !== "d") {
        return
      }

      // Não alternar o tema enquanto escreve
      if (isTypingTarget(event.target)) {
        return
      }

      // Alternar entre Light e Dark
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [resolvedTheme, setTheme])

  return null
}

export { ThemeProvider }
