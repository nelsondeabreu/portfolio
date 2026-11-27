
import type { LucideIcon } from "lucide-react"

export interface ProcessStepData {
  id: number
  title: string
  description: string
  icon: LucideIcon
}

interface ProcessStepProps {
  step: ProcessStepData
}

export default function ProcessStep({ step }: ProcessStepProps) {
  const Icon = step.icon

  return (
    <article
      className="
        relative flex h-full min-h-[145px] w-full
        flex-col justify-center
        rounded-2xl border border-neutral-200
        bg-white p-5
        shadow-[0_3px_10px_rgba(0,0,0,0.07)]
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-[0_8px_20px_rgba(0,0,0,0.10)]
        dark:border-neutral-700
        dark:bg-neutral-900
        dark:shadow-[0_3px_10px_rgba(0,0,0,0.20)]
        sm:p-6
      "
    >
      <div className="flex items-center gap-3">
        <span
          className="
            flex size-9 shrink-0 items-center justify-center
            rounded-lg bg-violet-100
            text-violet-700
            dark:bg-violet-500/15 dark:text-violet-300
          "
        >
          <Icon size={19} strokeWidth={2} />
        </span>

        <h3
          className="
            text-base font-semibold italic
            text-neutral-900
            dark:text-white
            sm:text-lg
          "
        >
          {step.title}
        </h3>
      </div>

      <p
        className="
          mt-4 text-sm leading-relaxed
          text-neutral-600
          dark:text-neutral-400
          sm:text-[15px]
        "
      >
        {step.description}
      </p>
    </article>
  )
}
