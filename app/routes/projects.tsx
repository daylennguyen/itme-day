import { Card } from '@/components/Card'
import { ProjectPoster } from '@/components/ProjectPoster'
import { SimpleLayout } from '@/components/SimpleLayout'
import { arrangeProjects, type NamedProject } from '@/lib/library'
import { type Project, projects } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

function ProjectLink({ project, remembered = false }: { project: Project; remembered?: boolean }) {
  return (
    <p
      className={
        remembered
          ? 'relative z-10 mt-6 flex min-w-0 text-sm font-medium text-cyan-700 transition-[color] group-hover:text-cyan-600 dark:text-cyan-300 dark:group-hover:text-cyan-200'
          : 'relative z-10 mt-6 flex min-w-0 text-sm font-medium text-zinc-500 transition-[color] group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200'
      }
    >
      <LinkIcon className="h-6 w-6 flex-none" />
      <span translate="no" className="ml-2 truncate">
        {project.label}
      </span>
    </p>
  )
}

export const meta = () =>
  pageMeta({
    title: 'Projects',
    description: 'Work I’ve shipped, starting with Gobby.',
    path: '/projects',
  })

export default function Projects() {
  const arranged = arrangeProjects(projects as readonly (Project & NamedProject)[])
  const lead = arranged.lead
  const rest = arranged.rest

  return (
    <SimpleLayout
      title="Work I’ve shipped."
      intro="Gobby is the one I open. The other 4 are smaller tools, a hub, and the first version of this site."
    >
      {lead ? (
        <Card as="article" surface="glass">
          <ProjectPoster name={lead.poster} featured />
          <h2
            translate="no"
            className="mt-6 w-full min-w-0 text-2xl font-semibold text-balance text-zinc-800 dark:text-zinc-100"
          >
            <Card.Link href={lead.href}>{lead.name}</Card.Link>
          </h2>
          <Card.Description>{lead.description}</Card.Description>
          <ProjectLink project={lead} remembered />
        </Card>
      ) : null}
      <ul role="list" className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2">
        {rest.map((project) => (
          <Card as="li" key={project.name} surface="glass">
            <ProjectPoster name={project.poster} />
            <h2
              translate="no"
              className="mt-6 w-full min-w-0 text-base font-semibold text-balance text-zinc-800 dark:text-zinc-100"
            >
              <Card.Link href={project.href}>{project.name}</Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <ProjectLink project={project} />
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
