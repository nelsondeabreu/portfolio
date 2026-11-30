
"use client"

import { useForm, type FieldErrors } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"

import { ArrowUpRight } from "lucide-react"
import { FaInstagram, FaWhatsapp } from "react-icons/fa"

/* ----------------------------------
   Interesses
---------------------------------- */

const interests = [
  "Web Development",
  "UI/UX",
  "Mobile Development",
  "Outro",
] as const

/* ----------------------------------
   Schema de validação
---------------------------------- */

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres.")
    .max(100, "O nome é demasiado longo."),

  email: z
    .string()
    .trim()
    .min(1, "O email é obrigatório.")
    .email("Introduz um email válido."),

  message: z
    .string()
    .trim()
    .min(10, "A mensagem deve ter pelo menos 10 caracteres.")
    .max(5000, "A mensagem é demasiado longa."),

  interests: z
    .array(z.enum(interests))
    .min(1, "Seleciona pelo menos uma área de interesse.")
    .max(4, "Número máximo de interesses atingido."),
})

type ContactFormData = z.infer<typeof contactSchema>

/* ----------------------------------
   Componente
---------------------------------- */

export default function Contact() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      interests: [],
    },
  })

  const selectedInterests = watch("interests")

  /* ----------------------------------
     Alternar interesses
  ---------------------------------- */

  const toggleInterest = (interest: ContactFormData["interests"][number]) => {
    const current = selectedInterests || []

    const updated = current.includes(interest)
      ? current.filter((item) => item !== interest)
      : [...current, interest]

    setValue("interests", updated, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  /* ----------------------------------
     Enviar formulário
  ---------------------------------- */

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(
          result?.message ||
            `Não foi possível enviar a mensagem. Erro ${response.status}.`
        )
      }

      toast.success("Mensagem enviada com sucesso!", {
        description:
          "Obrigado pelo contacto. Entrarei em contacto contigo.",
      })

      reset({
        name: "",
        email: "",
        message: "",
        interests: [],
      })
    } catch (error) {
      console.error("Erro ao enviar contacto:", error)

      toast.error("Não foi possível enviar a mensagem.", {
        description:
          error instanceof Error
            ? error.message
            : "Tenta novamente dentro de alguns instantes.",
      })
    }
  }

  /* ----------------------------------
     Erros de validação
  ---------------------------------- */

  const onInvalid = (formErrors: FieldErrors<ContactFormData>) => {
    const firstError = Object.values(formErrors).find(Boolean)

    toast.error("Verifica os campos do formulário.", {
      description:
        firstError?.message?.toString() ||
        "Existem campos por preencher ou inválidos.",
    })
  }

  return (
    <section
      id="contact"
      className="
        relative w-full overflow-hidden
        bg-background px-5 py-24
        sm:px-8 lg:py-32
      "
    >
      <div className="mx-auto max-w-6xl">

        {/* ----------------------------------
            Cabeçalho
        ---------------------------------- */}

        <div className="
          relative mb-16
          flex flex-col items-center
          pt-24 text-center
          sm:pt-28
        ">

          {/* Título decorativo */}
          <p className="
            pointer-events-none absolute
            left-1/2 top-0
            -translate-x-1/2
            select-none whitespace-nowrap
            text-[clamp(3.5rem,10vw,6.5rem)]
            font-black uppercase leading-none font-berlin
            tracking-[0.12em]
            text-neutral-400/40
            dark:text-neutral-600/25
          ">
            CONTACTAR
          </p>

          {/* Disponibilidade */}
          <div className="
            relative z-10
            inline-flex items-center gap-2
            rounded-full
            border border-neutral-300
            bg-white px-4 py-1.5
            text-sm text-neutral-900
            shadow-[0_3px_12px_rgba(0,0,0,0.05)]
            dark:border-neutral-700
            dark:bg-neutral-900
            dark:text-white
            dark:shadow-none
          ">
            <span className="
              size-2.5 rounded-full
              bg-violet-500
              shadow-[0_0_8px_rgba(139,92,246,0.5)]
            " />

            Disponível para Novos Projetos
          </div>

          {/* Título principal */}
          <h2 className="
            relative z-10 mt-7
            text-2xl font-bold tracking-tight
            text-neutral-950
            dark:text-white
            sm:text-4xl
          ">
            Tem algum projecto em mente?
          </h2>

          {/* Descrição */}
          <p className="
            relative z-10 mt-4
            max-w-2xl
            text-sm leading-relaxed
            text-neutral-600
            dark:text-neutral-400
            sm:text-lg
          ">
            Juntos, podemos criar algo claro e impactante.
            Vamos colaborar para dar vida às nossas ideias
            de uma forma que ressoe com todos.
          </p>
        </div>

        {/* ----------------------------------
            Formulário e contactos
        ---------------------------------- */}

        <div className="
          mx-auto grid max-w-5xl
          grid-cols-1 items-stretch
          gap-12 lg:grid-cols-2 lg:gap-20
        ">

          {/* Formulário */}
          <form
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            noValidate
            className="
              relative flex flex-col gap-5
              rounded-[28px]
              border border-neutral-200
              bg-white p-4

              shadow-[0_8px_30px_rgba(139,92,246,0.13),0_2px_8px_rgba(0,0,0,0.04)]

              transition-all duration-300
              hover:shadow-[0_12px_38px_rgba(139,92,246,0.19),0_3px_10px_rgba(0,0,0,0.05)]

              dark:border-violet-500/20
              dark:bg-neutral-900/80
              dark:shadow-[0_8px_30px_rgba(0,0,0,0.25)]
              dark:hover:shadow-[0_12px_38px_rgba(0,0,0,0.32)]

              sm:p-5
            "
          >

            {/* Nome */}
            <div>
              <input
                type="text"
                placeholder="O teu nome"
                autoComplete="name"
                {...register("name")}
                aria-invalid={!!errors.name}
                className={`
                  h-14 w-full rounded-2xl
                  border bg-transparent px-4
                  text-sm text-neutral-900
                  outline-none
                  transition-all duration-300
                  placeholder:text-neutral-400
                  focus:border-violet-500
                  focus:ring-2 focus:ring-violet-500/15
                  dark:text-white
                  ${
                    errors.name
                      ? "border-red-500"
                      : "border-neutral-300 dark:border-neutral-700"
                  }
                `}
              />

              {errors.name && (
                <p className="mt-1.5 px-2 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="O teu email"
                autoComplete="email"
                {...register("email")}
                aria-invalid={!!errors.email}
                className={`
                  h-14 w-full rounded-2xl
                  border bg-transparent px-4
                  text-sm text-neutral-900
                  outline-none
                  transition-all duration-300
                  placeholder:text-neutral-400
                  focus:border-violet-500
                  focus:ring-2 focus:ring-violet-500/15
                  dark:text-white
                  ${
                    errors.email
                      ? "border-red-500"
                      : "border-neutral-300 dark:border-neutral-700"
                  }
                `}
              />

              {errors.email && (
                <p className="mt-1.5 px-2 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Mensagem */}
            <div>
              <textarea
                placeholder="Fala-me sobre o teu projecto..."
                rows={4}
                {...register("message")}
                aria-invalid={!!errors.message}
                className={`
                  min-h-[110px] w-full resize-none
                  rounded-2xl border
                  bg-transparent px-4 py-4
                  text-sm text-neutral-900
                  outline-none
                  transition-all duration-300
                  placeholder:text-neutral-400
                  focus:border-violet-500
                  focus:ring-2 focus:ring-violet-500/15
                  dark:text-white
                  ${
                    errors.message
                      ? "border-red-500"
                      : "border-neutral-300 dark:border-neutral-700"
                  }
                `}
              />

              {errors.message && (
                <p className="mt-1.5 px-2 text-xs text-red-500">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Botão Contactar */}
            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  group inline-flex items-center
                  gap-3 rounded-full
                  bg-black py-2 pl-5 pr-2
                  text-white
                  transition-all duration-300
                  hover:bg-neutral-900
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                <span className="text-base italic">
                  {isSubmitting ? "A enviar..." : "Contactar"}
                </span>

                <span className="
                  relative flex size-9
                  items-center justify-center
                  overflow-hidden rounded-full
                  bg-white text-black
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
              </button>
            </div>
          </form>

          {/* ----------------------------------
              Interesses e redes sociais
          ---------------------------------- */}

          <div className="
            flex flex-col justify-between
            gap-12
          ">

            {/* Interesses */}
            <div>
              <h3 className="
                mb-7 text-xl font-bold
                text-neutral-950
                dark:text-white
                sm:text-2xl
              ">
                Estou interessado em...
              </h3>

              <div className="flex flex-wrap gap-4">
                {interests.map((interest) => {
                  const isSelected =
                    selectedInterests?.includes(interest)

                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleInterest(interest)}
                      className={`
                        rounded-full border
                        px-5 py-3
                        text-sm font-medium
                        transition-all duration-300
                        sm:text-base
                        ${
                          isSelected
                            ? "border-violet-500 bg-violet-500 text-white shadow-[0_4px_14px_rgba(139,92,246,0.20)]"
                            : "border-neutral-300 bg-white text-neutral-800 hover:border-violet-400 hover:text-violet-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-violet-500 dark:hover:text-violet-400"
                        }
                      `}
                    >
                      {interest}
                    </button>
                  )
                })}
              </div>

              {errors.interests && (
                <p className="mt-3 text-xs text-red-500">
                  {errors.interests.message}
                </p>
              )}
            </div>

            {/* Redes sociais */}
            <div className="flex flex-wrap items-center gap-4">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/_abreu_25/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-3
                  rounded-full border border-neutral-300
                  bg-white px-4 py-3
                  text-sm text-neutral-900
                  shadow-[0_3px_12px_rgba(0,0,0,0.04)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-violet-400
                  hover:text-violet-600
                  hover:shadow-[0_5px_16px_rgba(139,92,246,0.12)]
                  dark:border-neutral-700
                  dark:bg-neutral-900
                  dark:text-white
                  dark:shadow-none
                  dark:hover:border-violet-500
                  sm:text-base
                "
              >
                <FaInstagram size={25} />
                Instagram
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/244940713240"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-3
                  rounded-full border border-neutral-300
                  bg-white px-4 py-3
                  text-sm text-neutral-900
                  shadow-[0_3px_12px_rgba(0,0,0,0.04)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-violet-400
                  hover:text-violet-600
                  hover:shadow-[0_5px_16px_rgba(139,92,246,0.12)]
                  dark:border-neutral-700
                  dark:bg-neutral-900
                  dark:text-white
                  dark:shadow-none
                  dark:hover:border-violet-500
                  sm:text-base
                "
              >
                <FaWhatsapp size={25} />
                940713240
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
