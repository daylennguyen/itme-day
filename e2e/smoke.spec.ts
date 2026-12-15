import { expect, test } from '@playwright/test'

const pages = [
  { path: '/', heading: /building things for fun/i },
  { path: '/about', heading: /.+/ },
  { path: '/articles', heading: /.+/ },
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

test('the cloud sky only moves with scroll', async ({ page }) => {
  await page.goto('/about')
  const canvas = page.locator('canvas[data-scroll-driven]')
  await expect(canvas).toHaveCount(1)
  await page.waitForTimeout(500)
  const time = () => canvas.getAttribute('data-time')
  const still = await time()
  expect(still).not.toBeNull()
  await page.waitForTimeout(800)
  expect(await time()).toBe(still)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(800)
  expect(await time()).not.toBe(still)
})

test('reduced motion still drives the cloud sky', async ({ browser }) => {
  // The clouds only follow the reader's scroll, so they stay on with reduced motion.
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/')
  await page.waitForLoadState('load')
  await expect(page.locator('canvas[data-scroll-driven]')).toHaveCount(1)
  await context.close()
})

test('unknown paths show the 404 page', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page Not Found')
})
