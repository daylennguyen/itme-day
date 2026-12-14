import { expect, test } from '@playwright/test'

const pages = [
  { path: '/', heading: /building things for fun/i },
  { path: '/about', heading: /.+/ },
  { path: '/articles', heading: /.+/ },
  { path: '/projects', heading: /.+/ },
  { path: '/games', heading: /.+/ },
]

for (const { path, heading } of pages) {
  test(`${path} renders without errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (msg) => {
      // Third-party images (Steam CDN) can fail offline; only this site's errors count.
      const fromSite = msg.location().url.startsWith('http://localhost')
      if (msg.type() === 'error' && fromSite) errors.push(msg.text())
    })

    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
    // The hero video streams in the background, so wait on load rather than network idle.
    await page.waitForLoadState('load')
    await page.waitForTimeout(500)
    expect(errors).toEqual([])
  })
}

test('an article opens from the list', async ({ page }) => {
  await page.goto('/articles')
  const first = page.locator('article h2 a').first()
  const title = (await first.textContent())?.trim() ?? ''
  await first.click()
  await expect(page).toHaveURL(/\/articles\/.+/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
})

test('the hero video never autoplays', async ({ page, isMobile }) => {
  test.skip(isMobile, 'phones use the frame sequence')
  await page.goto('/')
  const video = page.locator('video')
  await expect(video).toHaveCount(1)
  await expect(video).not.toHaveAttribute('autoplay')
  await page.waitForTimeout(1000)
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)
})

test('reduced motion still scrubs the hero', async ({ browser }) => {
  // Scrubbing only follows the reader's scroll, so it stays on with reduced motion.
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  await page.waitForLoadState('load')
  await expect(page.locator('video, canvas')).toHaveCount(1)
  await context.close()
})

test('unknown paths show the 404 page', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page Not Found')
})
