import { expect, test } from '@playwright/test'
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } from '../src/components/consent/storage'

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
test.use({ baseURL, serviceWorkers: 'block', contextOptions: { reducedMotion: 'no-preference' } })

// Erstes HTML prüfen, bevor die Komponenten übernehmen. Inline-Skripte im
// Kopf bleiben aktiv wie bei einem echten Erstaufruf mit langsamer Verbindung.
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const request = route.request()
    if (new URL(request.url()).origin !== new URL(baseURL).origin) return route.abort()
    return request.resourceType() === 'script' ? route.abort() : route.continue()
  })
})

for (const path of ['/', '/leistungen', '/kontakt', '/blog', '/leistungen/koeln', '/ueber-uns']) {
  test('Überschrift und Einstieg sind ohne nachgeladenes JavaScript sichtbar auf ' + path, async ({ page }) => {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    const title = page.locator('main h1')
    await expect(title).toBeInViewport()
    // toBeVisible allein akzeptiert auch Elemente mit opacity: 0.
    const hidden = await title.evaluate(element => {
      for (let node: HTMLElement | null = element; node; node = node.parentElement) {
        if (getComputedStyle(node).opacity !== '1') return node.tagName
      }
      return null
    })
    expect(hidden).toBeNull()
    expect(await title.evaluate(element => element.getAnimations({ subtree: true }).length)).toBe(0)
    await expect(page.locator('[data-consent-pending]')).toBeVisible()
    const logo = page.locator('header img')
    await expect(logo).toHaveAttribute('src', /^data:image\/png/)
    await expect.poll(() => logo.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    if (['/', '/leistungen', '/leistungen/koeln', '/ueber-uns'].includes(path)) {
      const picture = page.locator('main img').first()
      const preview = await picture.evaluate(async image => {
        const style = getComputedStyle(image)
        const placeholder = new Image()
        placeholder.src = style.backgroundImage.slice(4, -1).replace(/^["']|["']$/g, '')
        await placeholder.decode()
        return {
          embedded: placeholder.src.startsWith('data:image/webp') && placeholder.naturalWidth > 0,
          aligned: style.backgroundPosition === style.objectPosition,
          visible: style.opacity === '1' && image.getBoundingClientRect().height > 0,
        }
      })
      expect(preview).toEqual({ embedded: true, aligned: true, visible: true })
    }
  })
}

test('Alle Bildebenen stehen auch beim Neuladen vor dem Bilddownload bereit', async ({ page }) => {
  await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.fallback())
  await page.goto('/')
  await page.reload()
  const previews = page.locator('#einstieg figure img, #gruender img, #termin img')
  await expect(previews).toHaveCount(3)
  for (const image of await previews.all()) {
    await expect(image).toHaveCSS('background-image', /^url\("data:image\/webp/)
    await expect(image).toBeVisible()
  }
  const model = page.locator('#prozess-modell img')
  await expect(model).toHaveAttribute('src', /^data:image\/webp/)
  await expect.poll(() => model.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
})

test('Im Hero erscheint nur das Porträt und der Glasring wird nicht geladen', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => requests.push(new URL(request.url()).pathname))
  await page.goto('/')
  await expect(page.locator('#einstieg figure img')).toHaveCount(1)
  await expect(page.locator('#einstieg img[data-ai-generated]')).toBeVisible()
  expect(requests).not.toContain('/objects/orbit.webp')
})

test('Alle Kundenlogos sind gemeinsam im HTML und das Porträt wird vorab geladen', async ({ page }) => {
  await page.goto('/')
  const logos = page.locator('section[aria-label="Kunden"] img')
  await expect(logos).toHaveCount(6)
  expect(await logos.evaluateAll(images => images.every(image =>
    image instanceof HTMLImageElement && image.src.startsWith('data:image/') && image.naturalWidth > 0
  ))).toBe(true)
  await expect(page.locator('#einstieg img[data-ai-generated]')).toHaveAttribute('fetchpriority', 'high')
  await expect(page.locator('link[rel="preload"][as="image"][imagesrcset*="nico-portrait-new"]')).toHaveCount(1)
})

test('Beim Neuladen bleibt die Schnellbuchung ohne Hydrierung an der Leseposition sichtbar', async ({ page }) => {
  test.skip(!await page.evaluate(() => CSS.supports('animation-timeline: view()')), 'Browser nutzt den Observer')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const bar = page.locator('[aria-label="Schnellbuchung"]')
  await expect(bar).toBeHidden()
  await page.locator('#umsatzrechner').evaluate(element => element.scrollIntoView({ behavior: 'instant' }))
  await expect(bar).toBeHidden()
  await page.evaluate(({ key, version }) => {
    localStorage.setItem(key, JSON.stringify({
      version, consent: { necessary: true, analytics: false, marketing: false },
    }))
  }, { key: COOKIE_CONSENT_KEY, version: COOKIE_CONSENT_VERSION })
  await page.reload()
  await expect(bar).toBeVisible()
  await expect(bar).toBeInViewport()
  await page.locator('#termin').evaluate(element => element.scrollIntoView({ behavior: 'instant' }))
  await expect(bar).toBeHidden()
})

test('Bei gespeicherter Entscheidung bleibt das Banner schon vor der Hydrierung verborgen', async ({ page }) => {
  await page.addInitScript(({ key, version }) => {
    localStorage.setItem(key, JSON.stringify({
      version, consent: { necessary: true, analytics: false, marketing: false },
    }))
  }, { key: COOKIE_CONSENT_KEY, version: COOKIE_CONSENT_VERSION })
  await page.goto('/')
  const banner = page.locator('[data-consent-pending]')
  await expect(banner).toHaveCount(1)
  await expect(banner).toBeHidden()
})
