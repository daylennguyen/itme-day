const roles = [
  {
    title: 'Character',
    take: 'Face and body.',
    leave: 'The room and the clothes, if those have their own plates.',
  },
  {
    title: 'Location',
    take: 'The room.',
    leave: 'The people who happened to be standing in the photo.',
  },
  {
    title: 'Prop',
    take: 'The object.',
    leave: 'The table it was sitting on, unless the table is the point.',
  },
] as const

export function ReferenceRoles() {
  return (
    <ol className="not-prose m-0 grid list-none gap-3 p-0">
      {roles.map((role) => (
        <li
          key={role.title}
          className="rounded-2xl border border-teal-200 bg-white/70 p-4 dark:border-teal-300/30 dark:bg-white/5"
        >
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{role.title}</p>
          <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            <span className="font-semibold text-teal-800 dark:text-teal-300">Take. </span>
            {role.take}
          </p>
          <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            <span className="font-semibold text-rose-700 dark:text-rose-300">Leave. </span>
            {role.leave}
          </p>
        </li>
      ))}
    </ol>
  )
}
