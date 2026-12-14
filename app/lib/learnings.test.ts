import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import {
  type CaseStudy,
  figureFilenames,
  listCaseStudies,
  parseCaseStudy,
  relativeLinks,
  repoPaths,
} from './learnings'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const learningsDir = path.join(repoRoot, 'md/learnings')

describe('parseCaseStudy', () => {
  it('reads a published slug and treats null as unpublished', () => {
    const published = parseCaseStudy(
      `---
id: CS-2026-01-02-example
date: 2026-01-02
status: published
public_slug: viewer-relative-handedness
---
`,
      'example.md',
    )
    expect(published.publicSlug).toBe('viewer-relative-handedness')

    const ready = parseCaseStudy(
      `---
id: CS-2026-01-02-example
date: 2026-01-02
status: ready # draft | ready | published
public_slug: null
---
`,
      'example.md',
    )
    expect(ready.status).toBe('ready')
    expect(ready.publicSlug).toBeNull()
  })

  it('rejects an unknown status', () => {
    expect(() =>
      parseCaseStudy(
        `---
id: CS-2026-01-02-example
date: 2026-01-02
status: shipped
public_slug: null
---
`,
        'example.md',
      ),
    ).toThrow(/Unknown status/)
  })
})

function assertPublication(study: CaseStudy, root: string, learnings: string) {
  switch (study.status) {
    case 'draft':
    case 'ready':
      expect(study.publicSlug).toBeNull()
      return
    case 'published': {
      if (study.publicSlug === null) {
        throw new Error(`${study.id} is published without a public_slug`)
      }
      const slug = study.publicSlug
      const page = path.join(root, 'content/articles', slug, 'index.mdx')
      expect(fs.existsSync(page), page).toBe(true)
      const mdx = fs.readFileSync(page, 'utf8')
      expect(mdx).toContain('export const article')
      expect(mdx).toContain('ArticleLayout')
      expect(mdx).toMatch(/date:\s*'(\d{4}-\d{2}-\d{2})'/)
      const draft = path.join(learnings, 'public-drafts', `${slug}.md`)
      expect(fs.existsSync(draft), draft).toBe(true)
      return
    }
    default: {
      const unexpected: never = study.status
      throw new Error(`Unhandled case study status: ${String(unexpected)}`)
    }
  }
}

describe('learnings pipeline', () => {
  const studies = listCaseStudies(learningsDir)
  const readme = fs.readFileSync(path.join(learningsDir, 'README.md'), 'utf8')

  it('indexes every case study from frontmatter', () => {
    expect(studies.length).toBeGreaterThan(0)
    for (const study of studies) {
      expect(path.basename(study.file, '.md')).toBe(study.id)
      expect(study.id.startsWith(`CS-${study.date}-`)).toBe(true)
      expect(Number.isNaN(Date.parse(study.date))).toBe(false)
      expect(readme).toContain(`case-studies/${study.id}.md`)
      assertPublication(study, repoRoot, learningsDir)
    }
  })

  it('resolves figure files and repo paths named in each case study', () => {
    for (const study of studies) {
      const markdown = fs.readFileSync(study.file, 'utf8')
      const mediaDir = path.join(learningsDir, 'media', path.basename(study.file, '.md'))
      for (const name of figureFilenames(markdown)) {
        const file = path.join(mediaDir, name)
        expect(fs.existsSync(file), file).toBe(true)
      }
      for (const ref of repoPaths(markdown)) {
        expect(fs.existsSync(path.join(repoRoot, ref)), ref).toBe(true)
      }
    }
  })

  it('resolves relative links in the learnings index', () => {
    for (const href of relativeLinks(readme)) {
      const file = path.resolve(learningsDir, href)
      expect(fs.existsSync(file), href).toBe(true)
    }
  })

  it('resolves repo paths named in the learnings tree and AGENTS.md', () => {
    const files = markdownFiles(learningsDir)
    files.push(path.join(repoRoot, 'AGENTS.md'))
    for (const file of files) {
      const markdown = fs.readFileSync(file, 'utf8')
      for (const ref of repoPaths(markdown)) {
        expect(fs.existsSync(path.join(repoRoot, ref)), `${file} -> ${ref}`).toBe(true)
      }
    }
  })
})

function markdownFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return markdownFiles(full)
    return entry.name.endsWith('.md') ? [full] : []
  })
}
