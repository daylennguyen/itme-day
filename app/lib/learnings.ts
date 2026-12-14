import fs from 'node:fs'
import path from 'node:path'

export const CASE_STATUSES = ['draft', 'ready', 'published'] as const

export type CaseStatus = (typeof CASE_STATUSES)[number]

export type CaseStudy = {
  id: string
  date: string
  status: CaseStatus
  publicSlug: string | null
  file: string
}

function parseValue(raw: string): string {
  let value = raw.trim()
  const comment = value.indexOf(' #')
  if (comment !== -1) value = value.slice(0, comment).trim()
  if (
    (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
    (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
  ) {
    value = value.slice(1, -1)
  }
  return value
}

export function parseFrontmatter(markdown: string): Record<string, string> {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(markdown)
  if (!match?.[1]) {
    throw new Error('Case study is missing frontmatter')
  }

  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const sep = trimmed.indexOf(':')
    if (sep === -1) continue
    data[trimmed.slice(0, sep).trim()] = parseValue(trimmed.slice(sep + 1))
  }
  return data
}

function isCaseStatus(value: string): value is CaseStatus {
  return (CASE_STATUSES as readonly string[]).includes(value)
}

export function parseCaseStudy(markdown: string, file: string): CaseStudy {
  const data = parseFrontmatter(markdown)
  const id = data.id
  const date = data.date
  const status = data.status
  const slugRaw = data.public_slug

  if (!id || !date || !status || slugRaw === undefined) {
    throw new Error(`Incomplete frontmatter in ${file}`)
  }
  if (!isCaseStatus(status)) {
    throw new Error(`Unknown status "${status}" in ${file}`)
  }

  return {
    id,
    date,
    status,
    publicSlug: slugRaw === 'null' || slugRaw === '' ? null : slugRaw,
    file,
  }
}

export function listCaseStudies(learningsDir: string): CaseStudy[] {
  const dir = path.join(learningsDir, 'case-studies')
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => {
      const file = path.join(dir, name)
      return parseCaseStudy(fs.readFileSync(file, 'utf8'), file)
    })
}

const FIGURE_NAME = /`([\w.-]+\.(?:jpe?g|png|webp|svg|gif))`/g
const REPO_PATH = /`((?:md|src)\/[\w./-]+\.\w+)`/g

export function figureFilenames(markdown: string): string[] {
  return [...markdown.matchAll(FIGURE_NAME)].map((match) => match[1] ?? '')
}

export function repoPaths(markdown: string): string[] {
  return [...markdown.matchAll(REPO_PATH)].map((match) => match[1] ?? '')
}

export function relativeLinks(markdown: string): string[] {
  return [...markdown.matchAll(/\]\(([^)\s]+)\)/g)]
    .map((match) => match[1] ?? '')
    .filter((href) => href && !href.startsWith('http') && !href.startsWith('#'))
}
