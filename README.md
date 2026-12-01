# Portfólio — Nelson Abreu

Portfólio pessoal desenvolvido para apresentar os meus projetos, competências técnicas, serviços e experiência na área do desenvolvimento web e design de interfaces.

O projeto foi pensado para proporcionar uma experiência moderna, intuitiva e responsiva, com atenção especial aos detalhes visuais, animações e acessibilidade.

## ✨ Funcionalidades

- **Design responsivo:** adaptação a diferentes tamanhos de ecrã, desde dispositivos móveis até desktops.
- **Modo claro e escuro:** alternância entre temas para melhorar a experiência de utilização.
- **Animações interativas:** transições e animações de elementos utilizando GSAP.
- **Apresentação de projetos:** secção de portfólio com filtros por categoria.
- **Serviços:** apresentação dos serviços de desenvolvimento e design.
- **Processo de desenvolvimento:** demonstração das etapas de criação de um projeto.
- **Tecnologias e competências:** apresentação das ferramentas e tecnologias utilizadas.
- **Sobre mim:** secção dedicada à minha apresentação profissional.
- **Formulário de contacto:** permite que visitantes enviem mensagens diretamente através do portfólio.
- **Integração de e-mail:** envio de mensagens através da API do Resend.

## 🛠️ Tecnologias utilizadas

As tecnologias foram escolhidas com o objetivo de garantir desempenho, organização, escalabilidade e uma boa experiência de desenvolvimento.

| Tecnologia | Utilização |
|---|---|
| **Next.js** | Framework principal para desenvolvimento da aplicação web. |
| **React** | Construção da interface através de componentes reutilizáveis. |
| **TypeScript** | Tipagem estática para maior segurança e organização do código. |
| **Tailwind CSS** | Estilização da interface e implementação do design responsivo. |
| **shadcn/ui** | Componentes de interface e base de elementos reutilizáveis. |
| **GSAP** | Criação de animações e transições interativas. |
| **ScrollTrigger** | Animações ativadas conforme os elementos entram na área visível. |
| **Lucide React** | Ícones utilizados na interface. |
| **React Icons** | Ícones de tecnologias e ferramentas. |
| **React Hook Form** | Gestão e controlo dos formulários. |
| **Zod** | Validação dos dados submetidos nos formulários. |
| **Resend** | Serviço de envio de e-mails. |
| **Sonner** | Notificações e feedback visual ao utilizador. |
| **next-themes** | Gestão dos temas claro e escuro. |

## 🎨 Design e experiência do utilizador

O desenvolvimento visual teve como princípios:

- Interface minimalista e elegante.
- Identidade visual com tons neutros e detalhes em violeta.
- Componentes com cantos arredondados e sombras suaves.
- Hierarquia visual e tipografia bem definidas.
- Animações subtis para tornar a navegação mais dinâmica.
- Abordagem mobile-first para garantir uma boa experiência em dispositivos móveis.

## 📁 Estrutura do projeto

A organização do projeto segue uma abordagem baseada em componentes e separação de responsabilidades.

```text
portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── about/
│   ├── contact/
│   ├── layout/
│   ├── portfolio/
│   ├── process/
│   ├── sections/
│   ├── services/
│   ├── tech-skills/
│   └── ui/
│
├── public/
│   ├── fonts/
│   └── images/
│
├── .env.local
├── package.json
└── README.md
```

*Nota: a estrutura acima representa a organização geral utilizada no projeto. Os nomes das pastas podem variar conforme a versão atual do repositório.*

## ⚙️ Instalação e execução

Para executar o projeto localmente, é necessário ter o Node.js e o npm instalados.

**1. Clonar o repositório**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Entrar na pasta do projeto**

```bash
cd portfolio
```

**3. Instalar as dependências**

```bash
npm install
```

**4. Configurar as variáveis de ambiente**

Criar um ficheiro `.env.local` na raiz do projeto:

```env
RESEND_API_KEY=sua_chave_api
```

A chave deve ser obtida na plataforma [Resend](https://resend.com/).

**5. Executar o projeto**

```bash
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

**6. Criar uma versão de produção**

```bash
npm run build
```

## 📩 Formulário de contacto

O formulário de contacto utiliza React Hook Form e Zod para gerir e validar os dados.

Após a submissão, os dados são enviados para uma rota de API do Next.js, responsável por processar o pedido e utilizar o Resend para o envio do e-mail.

Para o funcionamento correto em produção, é necessário configurar as variáveis de ambiente na plataforma de hospedagem e utilizar um domínio de envio devidamente configurado no Resend.

## 🚀 Deploy

O projeto está preparado para hospedagem na [Vercel](https://vercel.com/), plataforma que oferece integração direta com repositórios GitHub e suporte nativo para Next.js.

O processo de publicação pode ser realizado através da importação do repositório e configuração das variáveis de ambiente necessárias.

## 👨‍💻 Autor

**Nelson de Abreu**

Desenvolvedor Frontend com interesse na criação de aplicações web, soluções digitais e experiências de utilizador intuitivas.

- GitHub: (https://github.com/nelsondeabreu)
- LinkedIn: (https://www.linkedin.com/in/nelson-abreu-418380288/)
- Instagram: [@_abreu_25](https://www.instagram.com/_abreu_25/)
- Whatsapp: [Nelson de Abreu](+244 940 713 240)

---

Desenvolvido com dedicação, criatividade e atenção a cada detalhe. 
