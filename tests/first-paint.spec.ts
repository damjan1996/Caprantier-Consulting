import { expect, test } from '@playwright/test'
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } from '../src/components/consent/storage'

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
test.use({
  baseURL,
  serviceWorkers: 'block',
  contextOptions: { reducedMotion: 'no-preference' },
  launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] },
})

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
    if (['/leistungen', '/leistungen/koeln', '/ueber-uns'].includes(path)) {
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

test('Bei einer Pause im HTML erscheint der Hero nie mit leerer Bildfläche', async ({ page }) => {
  // Ein parserblockierendes Skript simuliert eine Übertragungspause zwischen
  // Text und Bild. Eine bloße Prüfung nach DOMContentLoaded käme zu spät.
  await page.route('/', async route => {
    const response = await route.fetch()
    const html = await response.text()
    const body = html.replace(/(<figure\b[^>]*>)/, '$1<script src="/pause.js"></script>')
    await route.fulfill({ response, body })
  })
  await page.route('**/pause.js', async route => {
    await new Promise(resolve => setTimeout(resolve, 300))
    await route.fulfill({ contentType: 'application/javascript', body: 'performance.mark("weiter")' })
  })
  await page.addInitScript(() => {
    function checkFrame() {
      const title = document.getElementById('hero-title')
      if (title && title.checkVisibility() && getComputedStyle(title).visibility === 'visible') {
        const portrait = document.querySelector<HTMLImageElement>('#einstieg figure img')
        performance.mark(portrait ? 'hero-vollstaendig' : 'leere-bildflaeche')
        return
      }
      requestAnimationFrame(checkFrame)
    }
    requestAnimationFrame(checkFrame)
  })
  await page.goto('/')
  await page.reload()
  await expect(page.locator('#hero-title')).toBeVisible()
  await expect(page.locator('#einstieg figure img')).toBeVisible()
  expect(await page.evaluate(() => performance.getEntriesByName('weiter').length)).toBe(1)
  expect(await page.evaluate(() => performance.getEntriesByName('leere-bildflaeche').length)).toBe(0)
  await expect.poll(() => page.evaluate(() => performance.getEntriesByName('hero-vollstaendig').length)).toBe(1)
})

test('Das Porträt behält seine Position, wenn die Scrollleiste erscheint', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 })
  await page.goto('/')
  const positions = await page.locator('#einstieg figure img').evaluate(async image => {
    await document.fonts.ready
    const root = document.documentElement
    const position = () => image.getBoundingClientRect().x
    const withScrollbar = position()
    root.style.overflowY = 'hidden'
    const withoutScrollbar = position()
    root.style.removeProperty('overflow-y')
    return { withScrollbar, withoutScrollbar }
  })
  expect(positions.withScrollbar).toBe(positions.withoutScrollbar)
})

test('Alle Bildebenen stehen auch beim Neuladen vor dem Bilddownload bereit', async ({ page }) => {
  await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.fallback())
  await page.goto('/')
  await page.reload()
  const portrait = page.locator('#einstieg figure img')
  await expect(portrait).toBeVisible()
  expect(await portrait.evaluate(async (image: HTMLImageElement) => {
    await image.decode()
    return [image.currentSrc.startsWith('data:image/webp'), image.naturalWidth, image.naturalHeight]
  })).toEqual([true, 640, 744])
  const previews = page.locator('#gruender img, #termin img')
  await expect(previews).toHaveCount(2)
  for (const image of await previews.all()) {
    await expect(image).toHaveCSS('background-image', /^url\("data:image\/webp/)
    expect(await image.evaluate(element => {
      const style = getComputedStyle(element)
      return style.objectPosition === style.backgroundPosition
    })).toBe(true)
    await expect(image).toBeVisible()
  }
  const model = page.locator('#prozess-modell img')
  await expect(model).toHaveAttribute('src', /^data:image\/webp/)
  await expect.poll(() => model.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
})

test('Auch ohne Stylesheets überlagert kein Bild die vorherigen Abschnitte', async ({ page }) => {
  await page.route('**/*.css*', route => route.abort())
  await page.goto('/')
  const portrait = page.locator('#gruender img')
  expect(await portrait.evaluate(img => {
    const section = img.closest('section')!.getBoundingClientRect()
    const rect = img.getBoundingClientRect()
    return rect.top >= section.top && rect.bottom <= section.bottom
  })).toBe(true)
})

test('Im Hero erscheint nur das Porträt und der Glasring wird nicht geladen', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => requests.push(new URL(request.url()).pathname))
  await page.goto('/')
  await expect(page.locator('#einstieg figure img')).toHaveCount(1)
  await expect(page.locator('#einstieg img[data-ai-generated]')).toBeVisible()
  expect(requests).not.toContain('/objects/orbit.webp')
})

test('Alle Kundenlogos und das fertige Porträt stehen ohne zweiten Bildabruf im HTML', async ({ page }) => {
  const portraits: string[] = []
  page.on('request', request => {
    if (request.url().includes('nico-portrait-new')) portraits.push(request.url())
  })
  await page.goto('/')
  const logos = page.locator('section[aria-label="Kunden"] img')
  await expect(logos).toHaveCount(6)
  await expect(page.locator('section[aria-label="Kunden"] img:visible')).toHaveCount(6)
  expect(await logos.evaluateAll(images => images.every(image =>
    image instanceof HTMLImageElement && image.src.startsWith('data:image/') && image.naturalWidth > 0
  ))).toBe(true)
  await expect(page.locator('#einstieg img[data-ai-generated]')).toHaveAttribute('fetchpriority', 'high')
  expect(portraits).toEqual([])
})

for (const width of [390, 1440]) {
  test(`Das Porträt bleibt bei später Hydrierung unverändert (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    let start!: () => void
    const scripts = new Promise<void>(resolve => { start = resolve })
    const requests: string[] = []
    await page.route('**/*', async route => {
      const request = route.request()
      const url = new URL(request.url())
      if (url.origin !== new URL(baseURL).origin) return route.abort()
      if (url.searchParams.has('_rsc') || url.href.includes('nico-portrait-new')) requests.push(url.href)
      if (request.resourceType() === 'script') await scripts
      return route.continue()
    })

    await page.goto('/', { waitUntil: 'commit' })
    const portrait = page.locator('#einstieg figure img')
    const measure = () => portrait.evaluate(async (img: HTMLImageElement) => {
      await Promise.all([img.decode(), document.fonts.ready])
      const { x, y, width, height } = img.getBoundingClientRect()
      return { x, y, width, height, src: img.currentSrc, opacity: getComputedStyle(img).opacity }
    })
    const first = await measure()
    expect(first.opacity).toBe('1')
    expect(first.width).toBeGreaterThan(0)
    await expect(page.locator('[data-consent-pending]')).toBeVisible()
    start()
    await expect(page.locator('[data-consent-pending]')).toHaveCount(0)
    await page.waitForLoadState('networkidle')
    expect(await measure()).toEqual(first)
    expect(requests).toEqual([])
  })
}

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
