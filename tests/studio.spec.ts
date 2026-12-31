import { expect, test } from '@playwright/test'
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } from '../src/components/consent/storage'

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
test.use({ baseURL, contextOptions: { reducedMotion: 'reduce' }, serviceWorkers: 'block' })

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route =>
    new URL(route.request().url()).origin === new URL(baseURL).origin ? route.continue() : route.abort())
  await page.addInitScript(([key, version]) => localStorage.setItem(key, JSON.stringify({
    version, consent: { necessary: true, analytics: false, marketing: false },
  })), [COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION])
})

test('Das Modell reagiert auf Tastatur, Maus und die Auswahl der Phase', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  const canvas = page.locator('#prozess-modell canvas')
  await canvas.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  const hasWebGL = await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))
  test.skip(!hasWebGL, 'Kein WebGL 2 auf diesem Gerät')
  await expect(canvas).toHaveAttribute('tabindex', '0', { timeout: 12000 })
  const posters: string[] = []
  page.on('request', request => {
    if (request.url().includes('/objects/phase-')) posters.push(request.url())
  })
  const select = page.getByRole('group', { name: 'Schritt im Modell anzeigen' }).getByRole('button')
  await select.last().click()
  await expect(select.last()).toHaveAttribute('aria-pressed', 'true')
  await expect(canvas).toHaveAccessibleName(/Pfeiltasten/)
  await canvas.press('Home')
  // Nur das Modell vergleichen, unabhängig vom Fokusrahmen und dem Ziehhinweis.
  const rect = (await canvas.boundingBox())!
  const snapshot = () => page.screenshot({ clip: {
    x: rect.x + rect.width * .15, y: rect.y + rect.height * .15,
    width: rect.width * .7, height: rect.height * .7,
  } })
  const original = await snapshot()
  await canvas.press('ArrowRight')
  await expect.poll(async () => (await snapshot()).equals(original)).toBe(false)
  await canvas.press('Home')
  await expect.poll(async () => (await snapshot()).equals(original)).toBe(true)
  await page.mouse.move(rect.x + rect.width * .35, rect.y + rect.height / 2)
  await page.mouse.down()
  await page.mouse.move(rect.x + rect.width * .6, rect.y + rect.height / 2, { steps: 4 })
  await expect.poll(async () => (await snapshot()).equals(original)).toBe(false)
  await page.mouse.up()
  await expect.poll(async () => (await snapshot()).equals(original)).toBe(true)
  expect(posters).toEqual([])
})

test('Ohne WebGL bleiben auf dem Handy alle vier Phasen bebildert und wählbar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply: (original, self, args) => args[0] === 'webgl2' ? null : Reflect.apply(original, self, args),
    })
  })
  await page.goto('/')
  const select = page.getByRole('group', { name: 'Schritt im Modell anzeigen' }).getByRole('button')
  const poster = page.locator('#prozess-modell img')
  await expect(select).toHaveCount(4)
  for (const i of [1, 3, 0, 2]) {
    await select.nth(i).click()
    await expect(select.nth(i)).toHaveAttribute('aria-pressed', 'true')
    await expect(poster).toHaveAttribute('src', '/objects/phase-' + i + '.webp')
    await expect(poster).toBeVisible()
    await poster.evaluate((image: HTMLImageElement) => image.decode())
    await expect(page.locator('#schritt-' + (i + 1))).toHaveAttribute('data-active', 'true')
  }
  await expect(page.locator('#prozess-modell canvas')).toHaveAttribute('tabindex', '-1')
})

test('Der Titel passt auch ohne Webfonts auf Smartphone und Tablet', async ({ page }) => {
  await page.route('**/*.woff2*', route => route.abort())
  await page.goto('/')
  for (const width of [320, 390, 540, 761, 768, 940, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    const fits = await page.locator('#hero-title > :is(em, span)').evaluateAll(lines =>
      lines.every(line => {
        const height = parseFloat(getComputedStyle(line).lineHeight)
        return line.clientHeight <= height + 1 && line.scrollWidth <= line.clientWidth + 1
      }))
    expect(fits, 'Breite ' + width).toBe(true)
  }
})

test('Auf dem Desktop folgt das Modell beim Scrollen der aktiven Phase', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const buttons = page.getByRole('group', { name: 'Schritt im Modell anzeigen' }).getByRole('button')
  await expect(page.locator('#prozess-modell').locator('..')).toHaveCSS('position', 'sticky')
  for (const index of [1, 2, 3, 0]) {
    const step = page.locator('#schritt-' + (index + 1))
    await step.evaluate(li => {
      const bounds = li.getBoundingClientRect()
      window.scrollBy({ top: bounds.top + (bounds.height - innerHeight) / 2, behavior: 'instant' })
    })
    await expect(buttons.nth(index)).toHaveAttribute('aria-pressed', 'true')
    await expect(step).toHaveAttribute('data-active', 'true')
    await expect(page.locator('#prozess-modell')).toBeInViewport({ ratio: .95 })
  }
})
