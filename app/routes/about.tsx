import clsx from 'clsx'
import { Container } from '@/components/Container'
import { Image } from '@/components/Image'
import Link from '@/components/Link'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'
import { pageMeta } from '@/lib/seo'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
  accent = false,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
  accent?: boolean
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className={clsx(
          'group flex rounded-sm text-sm font-medium transition-[color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:focus-visible:outline-teal-400',
          accent
            ? 'text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200'
            : 'text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white',
        )}
      >
        <Icon
          className={clsx(
            'h-6 w-6 flex-none transition-[fill]',
            accent
              ? 'fill-teal-600 group-hover:fill-teal-500 dark:fill-teal-300'
              : 'fill-zinc-500 group-hover:fill-zinc-700 dark:fill-zinc-400 dark:group-hover:fill-zinc-200',
          )}
        />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const meta = () =>
  pageMeta({
    title: 'About',
    description: 'Daylen Nguyen studied computer science in Tacoma and ships software in Seattle.',
    path: '/about',
  })

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-10">
          <div className="max-w-xs px-2.5 lg:-mr-24 lg:max-w-none lg:px-0">
            <div className="rotate-3 rounded-[1.8rem] glass p-2 lg:w-[28rem]">
              <Image
                src={portraitImage}
                alt="Portrait of Daylen Nguyen"
                sizes="(min-width: 1024px) 32rem, 20rem"
                priority
                fetchPriority="high"
                className="aspect-square w-full rounded-2xl bg-zinc-100 object-cover lg:aspect-4/5 dark:bg-zinc-800"
              />
            </div>
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="font-display text-4xl font-medium tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I studied computer science in Tacoma and ship software in Seattle.
          </h1>
          <div className="reading-wash mt-8 space-y-7 px-6 py-8 text-base text-pretty text-zinc-700 sm:px-8 dark:text-zinc-300">
            <p>
              Computer science at the University of Washington Tacoma, then software at{' '}
              <span translate="no">GoDaddy</span>. The projects I like are weekend-sized: small
              enough to hold in my head, finished enough to use.
            </p>
            <p>
              The current ones live at <em translate="no">itme.day</em>. That includes{' '}
              <span translate="no">Gobby</span>, a dungeon master for solo Dungeons &amp; Dragons,
              and a React library of dice, coins, and wheels.
            </p>
            <p>
              Lately I also write about making images and video with AI: how to prompt for them,
              give them references, and check the results before you trust them. Those notes are in
              the <Link href="/articles">articles</Link>.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list" className="rounded-2xl glass p-6 sm:p-8">
            <SocialLink href="https://www.instagram.com/itmedaylen/" icon={InstagramIcon}>
              Follow on Instagram
            </SocialLink>
            <SocialLink href="https://github.com/daylennguyen" icon={GitHubIcon} className="mt-4">
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/daylen-nguyen/"
              icon={LinkedInIcon}
              className="mt-4"
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:daylen@itme.day"
              icon={MailIcon}
              accent
              className="mt-8 border-t border-white/50 pt-8 dark:border-white/10"
            >
              daylen@itme.day
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
