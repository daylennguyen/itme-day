type PosterName = 'gobby' | 'dice' | 'hub' | 'tree' | 'archive'

export function ProjectPoster({
  name,
  featured = false,
}: {
  name: PosterName
  featured?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={
        featured
          ? 'relative z-10 aspect-[16/8] w-full overflow-hidden rounded-2xl bg-[#12081f]'
          : 'relative z-10 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#12081f]'
      }
    >
      <div className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <PosterArt name={name} featured={featured} />
      </div>
    </div>
  )
}

function PosterArt({ name, featured }: { name: PosterName; featured: boolean }) {
  if (name === 'gobby') {
    return (
      <svg viewBox="0 0 640 320" className="size-full">
        <rect width="640" height="320" fill="#14081c" />
        <circle cx="480" cy="70" r="90" fill="#22d3ee" opacity="0.18" />
        <g className="die-tip origin-center">
          <polygon points="250,78 318,118 250,158 182,118" fill="#22d3ee" />
          <polygon points="182,118 250,158 250,230 182,190" fill="#0891b2" />
          <polygon points="318,118 250,158 250,230 318,190" fill="#67e8f9" />
          <circle cx="250" cy="128" r="6" fill="#0b0b14" />
        </g>
        {featured ? (
          <text x="48" y="250" fill="#67e8f9" fontSize="28" fontFamily="Georgia, serif">
            Gobby
          </text>
        ) : null}
      </svg>
    )
  }

  if (name === 'dice') {
    return (
      <svg viewBox="0 0 320 200" className="size-full">
        <rect width="320" height="200" fill="#14081c" />
        <rect x="36" y="48" width="72" height="72" rx="10" fill="#e4e4e7" />
        <circle cx="58" cy="70" r="6" fill="#18181b" />
        <circle cx="86" cy="98" r="6" fill="#18181b" />
        <rect x="124" y="70" width="72" height="72" rx="10" fill="#22d3ee" />
        <circle cx="146" cy="92" r="5" fill="#0b0b14" />
        <circle cx="160" cy="106" r="5" fill="#0b0b14" />
        <circle cx="174" cy="120" r="5" fill="#0b0b14" />
        <rect x="212" y="40" width="72" height="72" rx="10" fill="#a1a1aa" />
        <circle cx="248" cy="76" r="6" fill="#18181b" />
      </svg>
    )
  }

  if (name === 'hub') {
    return (
      <svg viewBox="0 0 320 200" className="size-full">
        <rect width="320" height="200" fill="#14081c" />
        <circle cx="160" cy="100" r="46" fill="none" stroke="#e4e4e7" strokeWidth="8" />
        <circle cx="160" cy="100" r="8" fill="#22d3ee" />
        <path
          d="M160 18v32M160 150v32M18 100h92M210 100h92"
          stroke="#e4e4e7"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (name === 'tree') {
    return (
      <svg viewBox="0 0 320 200" className="size-full">
        <rect width="320" height="200" fill="#14081c" />
        <circle cx="160" cy="46" r="16" fill="#67e8f9" />
        <path d="M160 62v28" stroke="#67e8f9" strokeWidth="3" />
        <path d="M160 90H84M160 90h76" stroke="#a1a1aa" strokeWidth="3" />
        <path d="M84 90v22M236 90v22" stroke="#a1a1aa" strokeWidth="3" />
        <circle cx="84" cy="130" r="14" fill="#e4e4e7" />
        <circle cx="160" cy="130" r="14" fill="#e4e4e7" />
        <circle cx="236" cy="130" r="14" fill="#e4e4e7" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 200" className="size-full">
      <rect width="320" height="200" fill="#14081c" />
      <rect x="78" y="28" width="164" height="144" rx="8" fill="#27272a" />
      <rect x="96" y="48" width="92" height="8" rx="2" fill="#71717a" />
      <rect x="96" y="68" width="128" height="6" rx="2" fill="#3f3f46" />
      <rect x="96" y="82" width="110" height="6" rx="2" fill="#3f3f46" />
      <rect x="96" y="96" width="120" height="6" rx="2" fill="#3f3f46" />
    </svg>
  )
}
