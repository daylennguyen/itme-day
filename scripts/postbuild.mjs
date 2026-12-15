// Vercel serves build/client/404.html for unknown paths on a static deploy.
import { copyFileSync, existsSync } from 'node:fs'

const from = 'build/client/404/index.html'
if (!existsSync(from)) {
  console.error(`postbuild: ${from} is missing; is /404 in the prerender list?`)
  process.exit(1)
}
copyFileSync(from, 'build/client/404.html')
console.log('postbuild: wrote build/client/404.html')
