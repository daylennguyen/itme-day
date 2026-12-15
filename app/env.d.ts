/// <reference path="./images.d.ts" />
/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react'
  import type { ArticleMeta } from './lib/articles'
  export const article: ArticleMeta
  const MDXContent: ComponentType<Record<string, unknown>>
  export default MDXContent
}
