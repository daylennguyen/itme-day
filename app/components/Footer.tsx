import clsx from 'clsx'
import { ContainerInner, ContainerOuter } from '@/components/Container'
import Link from '@/components/Link'
import { Newsletter } from '@/components/Newsletter'
import { usePathname } from '@/lib/navigation'

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  let pathname = usePathname()
  let isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={clsx(
        'rounded-sm transition-[color] hover:text-teal-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:hover:text-teal-400 dark:focus-visible:outline-teal-400',
        isActive
          ? 'font-medium text-teal-600 dark:text-teal-400'
          : 'text-zinc-700 dark:text-zinc-300',
      )}
    >
      {children}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 flex-none pb-10">
      <ContainerOuter>
        <ContainerInner>
          <div className="rounded-3xl glass px-6 py-10 sm:px-10 sm:py-12">
            <Newsletter />
            <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/50 pt-8 sm:flex-row dark:border-white/10">
              <nav
                aria-label="Footer"
                className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium"
              >
                <NavLink href="/about">About</NavLink>
                <NavLink href="/articles">Articles</NavLink>
                <NavLink href="/projects">Projects</NavLink>
                <NavLink href="/games">Games</NavLink>
              </nav>
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
                <a
                  href="mailto:daylen@itme.day"
                  className="rounded-sm text-zinc-700 transition-[color] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:text-zinc-300 dark:hover:text-white dark:focus-visible:outline-teal-400"
                >
                  daylen@itme.day
                </a>
                <span aria-hidden="true">·</span>
                <span suppressHydrationWarning>&copy; {new Date().getFullYear()}</span>
                <span aria-hidden="true">·</span>
                <Link
                  href="/projects"
                  className="rounded-sm font-medium text-cyan-700 transition-[color] hover:text-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:text-cyan-300 dark:hover:text-cyan-200 dark:focus-visible:outline-teal-400"
                >
                  The Work
                </Link>
              </p>
            </div>
          </div>
        </ContainerInner>
      </ContainerOuter>
    </footer>
  )
}
