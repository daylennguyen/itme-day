function Plate({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-2xl border border-teal-200 bg-white/70 p-4 dark:border-teal-300/30 dark:bg-white/5">
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</p>
      <p className="mt-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{detail}</p>
    </div>
  )
}

export function PersonAndPlace() {
  return (
    <div className="not-prose grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
      <div className="grid gap-3">
        <Plate title="Person" detail="The face and the body to keep." />
        <Plate title="Place" detail="The room, the light, and the ground." />
      </div>
      <div aria-hidden="true" className="flex items-center justify-center text-zinc-400">
        <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 sm:rotate-0" fill="none">
          <path
            d="M4 12h16M14 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col justify-center rounded-2xl border border-teal-200 bg-white/70 p-4 dark:border-teal-300/30 dark:bg-white/5">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Draft</p>
        <p className="mt-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
          Did the motion keep both?
        </p>
        <svg viewBox="0 0 160 64" className="mt-3 h-16 w-full" aria-hidden="true">
          <rect
            x="1.5"
            y="1.5"
            width="157"
            height="61"
            rx="6"
            fill="none"
            strokeWidth="1.75"
            className="stroke-teal-700 dark:stroke-teal-300"
          />
        </svg>
      </div>
    </div>
  )
}
