import { useRef } from 'react'
import { ArticleTags } from '@/components/ArticleTags'
import { ArticleThumbnail } from '@/components/ArticleThumbnail'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { Image, type ImageProps } from '@/components/Image'
import Link from '@/components/Link'
import { Photos } from '@/components/Photos'
import { ProjectPoster } from '@/components/ProjectPoster'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/SocialIcons'
import { ScrollHero } from '@/hero/ScrollHero'
import logoCodingWithKids from '@/images/logos/coding-with-kids.svg'
import logoComcast from '@/images/logos/comcast.svg'
import logoEarthEconomics from '@/images/logos/earth-economics.svg'
import logoGoDaddy from '@/images/logos/godaddy.svg'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { arrangeProjects } from '@/lib/library'
import { projects } from '@/lib/projects'
import { pageMeta, personJsonLd } from '@/lib/seo'
import { Reveal } from '@/motion/Reveal'
import { SplitHeading } from '@/motion/SplitHeading'

import type { Route } from './+types/home'

export async function loader() {
  return { articles: await getAllArticles() }
}

export const meta = () => [...pageMeta({ path: '/' }), { 'script:ld+json': personJsonLd }]

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function Article({ article, priority = false }: { article: ArticleWithSlug; priority?: boolean }) {
  return (
    <Card as="article" surface="glass" padded={false}>
      <ArticleThumbnail
        article={article}
        priority={priority}
        sizes="(min-width: 1024px) 28rem, 100vw"
        className="self-stretch rounded-t-2xl"
      />
      <div className="flex w-full min-w-0 flex-col items-start p-6 sm:p-8">
        <Card.Eyebrow as="time" dateTime={article.date} decorate orderFirst={false}>
          {formatDate(article.date)}
        </Card.Eyebrow>
        <ArticleTags tags={article.tags} linked className="mb-3" />
        <Card.Title href={`/articles/${article.slug}`}>{article.title}</Card.Title>
        <Card.Description>{article.description}</Card.Description>
        <Card.Cta tone="teal">Read Article</Card.Cta>
      </div>
    </Card>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link
      className="group inline-flex h-10 w-10 items-center justify-center rounded-full glass transition-[transform,box-shadow,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-white/80 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 motion-reduce:hover:translate-y-0 dark:hover:border-white/30 dark:focus-visible:outline-teal-400"
      {...props}
    >
      <Icon className="h-5 w-5 fill-zinc-600 transition-[fill,transform] duration-300 group-hover:fill-zinc-950 group-hover:scale-110 motion-reduce:group-hover:scale-100 dark:fill-zinc-300 dark:group-hover:fill-white" />
    </Link>
  )
}

interface Role {
  company: string
  title: string
  logo: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

function Role({ role }: { role: Role }) {
  let startLabel = typeof role.start === 'string' ? role.start : role.start.label
  let startDate = typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="group/role -mx-2 rounded-xl px-2 py-2 transition-[background-color,transform] duration-300 hover:bg-white/55 hover:shadow-sm motion-safe:hover:-translate-x-0.5 dark:hover:bg-white/8">
      <div className="flex gap-4">
        <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 transition-transform duration-300 group-hover/role:scale-105 motion-reduce:group-hover/role:scale-100 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
          <Image src={role.logo} alt="" width={28} height={28} className="h-7 w-7" unoptimized />
        </div>
        <dl className="flex min-w-0 flex-auto flex-wrap gap-x-2">
          <dt className="sr-only">Company</dt>
          <dd
            translate="no"
            className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            {role.company}
          </dd>
          <dt className="sr-only">Role</dt>
          <dd className="min-w-0 text-xs text-zinc-600 dark:text-zinc-400">{role.title}</dd>
          <dt className="sr-only">Date</dt>
          <dd className="ml-auto text-xs text-zinc-600 tabular-nums dark:text-zinc-300">
            <time dateTime={startDate}>{startLabel}</time> <span aria-hidden="true">—</span>
            <span className="sr-only">until</span> <time dateTime={endDate}>{endLabel}</time>
          </dd>
        </dl>
      </div>
    </li>
  )
}

function Resume() {
  let resume: Array<Role> = [
    {
      company: 'GoDaddy',
      title: 'Software Development Engineer',
      logo: logoGoDaddy,
      start: '2020',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Comcast Technology Solutions',
      title: 'Application Support Engineer',
      logo: logoComcast,
      start: '2019',
      end: '2020',
    },
    {
      company: 'Earth Economics',
      title: 'IT Specialist',
      logo: logoEarthEconomics,
      start: '2018',
      end: '2019',
    },
    {
      company: 'Coding With Kids',
      title: 'Summer Coding Instructor',
      logo: logoCodingWithKids,
      start: '2017',
      end: '2017',
    },
  ]

  return (
    <div className="rounded-2xl glass p-6 transition-[box-shadow,border-color] duration-300 hover:border-white/80 hover:shadow-xl sm:p-8 dark:hover:border-white/30">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="mt-6 space-y-1">
        {resume.map((role) => (
          <Role key={`${role.company}-${role.title}`} role={role} />
        ))}
      </ol>
    </div>
  )
}

export default function Home({ loaderData }: Route.ComponentProps) {
  let { articles } = loaderData
  let featured = articles[0]
  let gobby = arrangeProjects(projects).lead
  let trackRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={trackRef}>
      <ScrollHero trackRef={trackRef} />
      {/* The intro always sits on the dark clip, so it uses the dark palette in both themes. */}
      <Container className="dark mt-9 flex min-h-[70svh] flex-col justify-end pb-[30svh]">
        <div className="max-w-2xl">
          <SplitHeading className="font-display text-4xl font-medium tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Software development engineer building things for fun.
          </SplitHeading>
          <p className="mt-6 text-base text-pretty text-zinc-600 dark:text-zinc-300">
            I’m Daylen, a software development engineer in Seattle. I build small, useful things and
            care about clean code, dice, and goblins. This is where my projects live. 🐿️
          </p>
          <div className="mt-6 flex gap-3">
            <SocialLink
              href="https://www.instagram.com/itmedaylen/"
              aria-label="Follow on Instagram"
              icon={InstagramIcon}
            />
            <SocialLink
              href="https://github.com/daylennguyen"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href="https://www.linkedin.com/in/daylen-nguyen/"
              aria-label="Follow on LinkedIn"
              icon={LinkedInIcon}
            />
          </div>
        </div>
      </Container>
      <Reveal>
        <Photos />
      </Reveal>
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <section aria-label="Articles">
            <div className="flex flex-col gap-16">
              {featured ? (
                <Reveal>
                  <Article article={featured} priority />
                </Reveal>
              ) : null}
              {articles.slice(1).map((article) => (
                <Reveal key={article.slug}>
                  <Article article={article} />
                </Reveal>
              ))}
            </div>
            {articles.length > 1 ? (
              <Link
                href="/articles"
                className="group mt-10 inline-flex items-center gap-1.5 rounded-full glass px-4 py-2 text-sm font-medium text-zinc-700 transition-[transform,box-shadow,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-white/80 hover:text-zinc-950 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 motion-reduce:hover:translate-y-0 dark:text-zinc-200 dark:hover:border-white/30 dark:hover:text-white dark:focus-visible:outline-teal-400"
              >
                All Articles
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </Link>
            ) : null}
          </section>
          <div className="space-y-16 lg:pl-16 xl:pl-24">
            {gobby ? (
              <Reveal>
                <Card as="article" surface="glass">
                  <ProjectPoster name={gobby.poster} featured />
                  <h2
                    translate="no"
                    className="mt-6 text-base font-semibold tracking-tight text-balance text-zinc-800 transition-[color] duration-300 group-hover:text-zinc-950 dark:text-zinc-100 dark:group-hover:text-white"
                  >
                    <Card.Link href={gobby.href}>{gobby.name}</Card.Link>
                  </h2>
                  <Card.Description>{gobby.description}</Card.Description>
                  <Card.Cta tone="cyan">Open Gobby</Card.Cta>
                </Card>
              </Reveal>
            ) : null}
            <Reveal>
              <Resume />
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  )
}
