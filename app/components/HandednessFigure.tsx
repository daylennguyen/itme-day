import clsx from 'clsx'

type Side = 'left' | 'right'

// Archive copy of this drawing:
// md/learnings/media/CS-2026-11-04-viewer-relative-handedness/fig01_handedness_diagram.svg

const leftSleeve = 'M58 96 C40 100 30 118 26 158 C26 168 40 174 48 166 L54 120 L72 100 Z'
const rightSleeve = 'M142 96 C160 100 170 118 174 158 C174 168 160 174 152 166 L146 120 L128 100 Z'

function DressForm({ missing, mark }: { missing: Side; mark: Side }) {
  const markX = mark === 'left' ? 94 : 106

  return (
    <svg viewBox="0 0 200 242" className="mx-auto h-auto w-full max-w-56" aria-hidden="true">
      {missing !== 'left' ? (
        <path
          d={leftSleeve}
          strokeWidth={2}
          strokeLinejoin="round"
          className="fill-zinc-300 stroke-zinc-700"
        />
      ) : null}
      {missing !== 'right' ? (
        <path
          d={rightSleeve}
          strokeWidth={2}
          strokeLinejoin="round"
          className="fill-zinc-300 stroke-zinc-700"
        />
      ) : null}
      <path
        d="M58 96 L78 80 H122 L142 96 L136 186 Q100 198 64 186 Z"
        strokeWidth={2}
        strokeLinejoin="round"
        className="fill-[#fafafa] stroke-zinc-700"
      />
      <path
        d="M88 80 V48 Q100 40 112 48 V80 Z"
        strokeWidth={2}
        strokeLinejoin="round"
        className="fill-[#fafafa] stroke-zinc-700"
      />
      <path
        d="M86 94 L100 116 L114 94"
        fill="none"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        className="stroke-zinc-700"
      />
      <path d="M100 116 V184" strokeWidth={1.5} className="stroke-zinc-300" />
      {missing === 'left' ? (
        <path
          d={leftSleeve}
          fill="none"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeDasharray="5 4"
          className="stroke-rose-600"
        />
      ) : null}
      {missing === 'right' ? (
        <path
          d={rightSleeve}
          fill="none"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeDasharray="5 4"
          className="stroke-rose-600"
        />
      ) : null}
      <circle cx={markX} cy={60} r={5} className="fill-rose-600" />
      <path
        d="M100 196 V224 M78 226 H122"
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        className="stroke-zinc-500"
      />
    </svg>
  )
}

function Panel({
  badge,
  title,
  missing,
  tone,
  detail,
}: {
  badge: string
  title: string
  missing: Side
  tone: 'wrong' | 'right'
  detail: string
}) {
  const emphasis =
    tone === 'wrong'
      ? 'font-semibold text-rose-700 dark:text-rose-300'
      : 'font-semibold text-teal-800 dark:text-teal-300'

  return (
    <div
      className={clsx(
        'flex h-full flex-col rounded-2xl border p-4',
        tone === 'wrong'
          ? 'border-rose-200 bg-white/70 dark:border-rose-400/30 dark:bg-white/5'
          : 'border-teal-200 bg-white/70 dark:border-teal-300/30 dark:bg-white/5',
      )}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={clsx(
            'flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white',
            tone === 'wrong' ? 'bg-rose-600' : 'bg-teal-600',
          )}
        >
          {badge}
        </span>
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Front view</p>
        </div>
      </div>
      <DressForm missing={missing} mark={missing} />
      <div className="mt-1 grid grid-cols-2 gap-2 text-center text-xs leading-4 text-zinc-600 dark:text-zinc-400">
        <span className={missing === 'left' ? emphasis : undefined}>viewer’s left</span>
        <span className={missing === 'right' ? emphasis : undefined}>viewer’s right</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{detail}</p>
    </div>
  )
}

export function HandednessFigure() {
  return (
    <div className="not-prose grid gap-4 sm:grid-cols-2">
      <Panel
        badge="A"
        title="Anatomical only"
        missing="right"
        tone="wrong"
        detail="The missing sleeve and the tattoo land on the viewer’s right."
      />
      <Panel
        badge="B"
        title="Said twice"
        missing="left"
        tone="right"
        detail="They land on the viewer’s left. On a front view, that is his right."
      />
    </div>
  )
}
