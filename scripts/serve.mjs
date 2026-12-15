// Static server for build/client that resolves paths the way Vercel does:
// /about -> about/index.html, /feed.xml -> feed.xml, unknown -> 404.html with status 404.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const root = join(process.cwd(), 'build/client')
const port = Number(process.argv[2] ?? process.env.PORT ?? 4173)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.data': 'text/x-script',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
}

function resolve(urlPath) {
  let decoded
  try {
    decoded = decodeURIComponent(urlPath)
  } catch {
    return null
  }
  const clean = normalize(decoded).replace(/^(\.\.[/\\])+/, '')
  for (const candidate of [clean, join(clean, 'index.html'), `${clean}.html`]) {
    const file = join(root, candidate)
    if (file.startsWith(root) && existsSync(file) && statSync(file).isFile()) return file
  }
  return null
}

createServer((req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost')
  const file = resolve(pathname)
  const target = file ?? join(root, '404.html')
  const size = statSync(target).size
  const headers = {
    'Content-Type': types[extname(target)] ?? 'application/octet-stream',
    'Accept-Ranges': 'bytes',
  }
  const range = file && req.headers.range?.match(/bytes=(\d*)-(\d*)/)
  if (range) {
    // bytes=a-b, bytes=a- or bytes=-n (last n bytes)
    let start = range[1] ? Number(range[1]) : size - Number(range[2] || 0)
    let end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    if (!range[1] && !range[2]) start = 0
    if (start < 0 || start > end || start >= size) {
      res.writeHead(416, { 'Content-Range': `bytes */${size}` })
      res.end()
      return
    }
    res.writeHead(206, {
      ...headers,
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': end - start + 1,
    })
    createReadStream(target, { start, end }).pipe(res)
    return
  }
  res.writeHead(file ? 200 : 404, { ...headers, 'Content-Length': size })
  createReadStream(target).pipe(res)
}).listen(port, () => console.log(`Serving build/client on http://localhost:${port}`))
