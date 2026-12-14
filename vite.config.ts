import { fileURLToPath } from 'node:url'
import mdx from '@mdx-js/rollup'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import rehypePrism from 'rehype-prism-plus'
import remarkGfm from 'remark-gfm'

import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'

const RASTER = /\.(png|jpe?g|webp)$/i

export default defineConfig({
  plugins: [
    // Every raster import becomes a responsive <picture> (AVIF + WebP) unless it already has a query.
    imagetools({
      defaultDirectives: (url) => {
        if (!RASTER.test(url.pathname) || url.search) return new URLSearchParams()
        return new URLSearchParams({
          w: '480;800;1200;1600',
          format: 'avif;webp',
          as: 'picture',
        })
      },
    }),
    tailwindcss(),
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypePrism, { ignoreMissing: true }]],
      }),
    },
    reactRouter(),
  ],
  resolve: {
    // An explicit alias (not tsconfig paths) so MDX files resolve `@/` too.
    alias: { '@': fileURLToPath(new URL('./app', import.meta.url)) },
  },
})
