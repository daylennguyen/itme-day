function Plate({ title, detail, wide }: { title: string; detail: string; wide?: boolean }) {
  return (
    <div
      className={
        wide
          ? 'rounded-2xl border border-teal-200 bg-white/70 p-4 sm:col-span-2 dark:border-teal-300/30 dark:bg-white/5'
          : 'rounded-2xl border border-teal-200 bg-white/70 p-4 dark:border-teal-300/30 dark:bg-white/5'
      }
    >
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</p>
      <p className="mt-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{detail}</p>
    </div>
  )
}

export function FacePlates() {
  return (
    <div className="not-prose grid gap-3 sm:grid-cols-2">
      <Plate title="Body" detail="The pose the wide shot has to keep." />
      <Plate title="Head" detail="The face, large enough to read." />
      <Plate wide title="Wide shot" detail="Pose from the body plate. Face from the head plate." />
    </div>
  )
}
