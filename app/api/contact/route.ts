
import { NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
  interests: z
    .array(
      z.enum([
        "Web Development",
        "UI/UX",
        "Mobile Development",
        "Outro",
      ])
    )
    .min(1)
    .max(4),
})

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }

    return entities[character]
  })
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_TO_EMAIL
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev"

    if (!apiKey || !toEmail) {
      console.error("Configuração de email incompleta.")

      return NextResponse.json(
        { message: "O serviço de email não está configurado." },
        { status: 500 }
      )
    }

    const body: unknown = await request.json()

    const validation = contactSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        {
          message: "Verifica os dados introduzidos.",
          errors: validation.error.flatten(),
        },
        { status: 400 }
      )
    }

    const { name, email, message, interests } = validation.data

    const resend = new Resend(apiKey)

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />")
    const safeInterests = interests.map(escapeHtml)

    const { data, error } = await resend.emails.send({
      from: `Portfólio <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `Novo contacto do portfólio — ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; color: #262626;">
          <h2 style="color: #8b5cf6;">Novo contacto do portfólio</h2>

          <p>Recebeste uma nova mensagem através do teu portfólio.</p>

          <hr style="border: 0; border-top: 1px solid #e5e5e5; margin: 24px 0;" />

          <h3>Dados do contacto</h3>
          <p><strong>Nome:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>

          <h3>Áreas de interesse</h3>
          <ul>
            ${safeInterests.map((item) => `<li>${item}</li>`).join("")}
          </ul>

          <h3>Mensagem</h3>
          <p style="line-height: 1.7;">${safeMessage}</p>

          <hr style="border: 0; border-top: 1px solid #e5e5e5; margin: 24px 0;" />

          <p style="font-size: 12px; color: #888;">
            Mensagem enviada através do formulário de contacto do portfólio.
          </p>
        </div>
      `,
      text: `
Novo contacto do portfólio

Nome: ${name}
Email: ${email}

Interesses:
${interests.join(", ")}

Mensagem:
${message}
      `,
    })

    if (error) {
        console.error("RESEND_ERROR:", {
            name: error.name,
            message: error.message,
            statusCode: error.statusCode,
        })

        return NextResponse.json(
            {
            message: error.message || "O serviço de email recusou o envio.",
            },
            { status: 502 }
        )
    }

    return NextResponse.json(
      {
        success: true,
        message: "Mensagem enviada com sucesso!",
        id: data?.id,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Erro na API de contacto:", error)

    return NextResponse.json(
      { message: "Ocorreu um erro ao processar o pedido." },
      { status: 500 }
    )
  }
}
