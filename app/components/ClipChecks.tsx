const steps = [
  {
    n: '1',
    title: 'Cost',
    detail: 'Read the price of the draft before you spend it.',
  },
  {
    n: '2',
    title: 'Frame',
    detail: 'Width has to be greater than height.',
  },
  {
    n: '3',
    title: 'Stills',
    detail: 'Save the same timestamps every time: 1s, 2.5s, 4.5s.',
  },
] as const

function FramePair() {
  return (
    <svg viewBox="0 0 92 36" className="mt-2 h-9 w-auto" aria-hidden="true">
      <rect
        x="1.5"
        y="8"
        width="46"
        height="24"
        rx="3"
        fill="none"
        strokeWidth="1.75"
        className="stroke-teal-700 dark:stroke-teal-300"
      />
      <rect
        x="58"
        y="1.5"
        width="16"
        height="33"
        rx="3"
        fill="none"
        strokeWidth="1.75"
        className="stroke-rose-600 dark:stroke-rose-300"
      />
    </svg>
  )
}

export function ClipChecks() {
  return (
    <ol className="not-prose m-0 grid list-none gap-3 p-0">
      {steps.map((step) => (
        <li
          key={step.n}
          className="rounded-2xl border border-teal-200 bg-white/70 p-4 dark:border-teal-300/30 dark:bg-white/5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-semibold text-white">
              {step.n}
            </span>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{step.title}</p>
          </div>
          <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{step.detail}</p>
          {step.n === '2' ? <FramePair /> : null}
        </li>
      ))}
    </ol>
  )
}
