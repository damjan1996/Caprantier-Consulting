import { expect, test } from '@playwright/test'
import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } from '../src/components/consent/storage'

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
test.use({ baseURL, isMobile: true, hasTouch: true, serviceWorkers: 'block' })

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.origin === new URL(baseURL).origin && url.pathname !== '/api/contact'
      ? route.continue()
      : route.abort()
  })
  await page.addInitScript(([key, version]) => localStorage.setItem(key, JSON.stringify({
    version, consent: { necessary: true, analytics: false, marketing: false },
  })), [COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION])
})

for (const [width, height] of [[320, 568], [390, 844], [700, 375], [768, 1024], [960, 720], [1111, 760]]) {
  test(`Texte und Bedienelemente passen bei ${width} × ${height} ins Fenster`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    for (const path of ['/', '/kontakt', '/leistungen', '/terminvereinbarung', '/terminrechner', '/branchen/it-systemhaeuser', '/datenschutz', '/impressum']) {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('main h1').first()).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      // Das globale overflow-x kann abgeschnittene Texte vor dem Dokumenttest verbergen.
      const failures = await page.evaluate(() => {
        const issues: string[] = []
        const selectors = 'header nav, header a, main :is(h1,h2,h3,p,summary,article,button), footer nav'
        for (const item of document.querySelectorAll<HTMLElement>(selectors)) {
          const rect = item.getBoundingClientRect()
          if (!rect.width || !rect.height) continue
          if (rect.left < -1 || rect.right > innerWidth + 1 || item.scrollWidth > item.clientWidth + 2) {
            issues.push(item.innerText.slice(0, 60))
          }
        }
        for (const link of document.querySelectorAll('nav[aria-label="Breadcrumb"] a')) {
          if (link.getClientRects().length > 1) issues.push(link.textContent || 'Startseite')
        }
        return issues
      })
      expect(failures, path).toEqual([])
      if (path === '/kontakt') {
        const sizes = await page.locator('form :is(input,textarea):visible:not([type=checkbox])')
          .evaluateAll(fields => fields.map(field => parseFloat(getComputedStyle(field).fontSize)))
        expect(sizes.length).toBeGreaterThan(0)
        expect(Math.min(...sizes)).toBeGreaterThanOrEqual(16)
      }
    }
  })
}

test('Das offene Menü bleibt beim Drehen bedienbar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  const nav = page.locator('header')
  await nav.getByRole('button', { name: 'Menü öffnen' }).tap()
  await nav.getByRole('button', { name: 'Wissen' }).tap()
  await page.setViewportSize({ width: 568, height: 320 })
  const link = nav.getByRole('link', { name: 'Umsatzrechner' })
  await link.scrollIntoViewIfNeeded()
  await expect(link).toBeInViewport({ ratio: 1 })
  await link.tap()
  await expect(page).toHaveURL(/\/terminrechner$/)
  await expect(nav.getByRole('button', { name: 'Menü öffnen' })).toBeVisible()
})

test('Lesedialog, Menü und Buchung sind auf kleinen Geräten erreichbar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/terminvereinbarung#telefon')
  const options = page.getByRole('group', { name: 'Antwort der Personalleitung' }).getByRole('button')
  await expect(options).toHaveCount(3)
  for (const button of await options.all()) {
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  }
  await options.last().tap()
  await expect(page.getByText('Gespräch beendet')).toBeVisible()
  await page.goto('/')
  await page.locator('#einstieg a[href="#umsatzrechner"]').tap()
  await page.locator('#umsatzrechner input#termine').fill('5')
  await expect(page.locator('#umsatzrechner output')).toContainText(/4\.000\s*€/)
  await expect(page.locator('#umsatzrechner [aria-hidden=true] strong')).toHaveText(/4\.000\s*€/)
  await page.locator('#termine').blur()
  const book = page.getByRole('group', { name: 'Schnellbuchung' }).getByRole('button')
  await expect(book).toBeInViewport()
  await page.getByRole('button', { name: 'Menü öffnen' }).tap()
  await expect(book).toBeHidden()
  await page.locator('header').getByRole('button', { name: 'Erstgespräch buchen' }).tap()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('link', { name: /per E-Mail/ }).scrollIntoViewIfNeeded()
  await expect(dialog.getByRole('button', { name: 'Schließen' })).toBeInViewport()
  await dialog.getByRole('button', { name: 'Schließen' }).tap()
  await expect(dialog).toBeHidden()
})

test('Nur Ablauf und Leistungen haben Scroll-Effekte, alle Schritte bleiben lesbar', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [path, id] of [['/', 'prozess'], ['/leistungen', 'leistungen'], ['/kontakt', ''], ['/referenzen', '']]) {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto(path)
    const sections = await page.evaluate(() => {
      const animated = Array.from(document.querySelectorAll('main *')).filter(element =>
        getComputedStyle(element).animationTimeline?.startsWith('view('))
      return [...new Set(animated.map(element => element.closest('section')?.id))]
    })
    const supportsViewTimeline = await page.evaluate(() => CSS.supports('animation-timeline: view()'))
    expect(sections).toEqual(id && supportsViewTimeline ? [id] : [])
    // Nur die kompakte, unbewegte Umsatzanzeige darf beim Ausfüllen im Blick bleiben.
    const pinned = await page.locator('main section *').evaluateAll(elements =>
      elements.filter(element => getComputedStyle(element).position === 'sticky').map(element => ({
        section: element.closest('section[id]')?.id,
        compact: element.getBoundingClientRect().height <= 80,
        animated: getComputedStyle(element).animationName !== 'none',
      })))
    expect(pinned).toEqual(path === '/' ? [{ section: 'umsatzrechner', compact: true, animated: false }] : [])
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const steps = page.locator('[data-scroll-step]')
    for (const step of await steps.all()) {
      await expect(step).toHaveCSS('animation-name', 'none')
      await expect(step).toHaveCSS('opacity', '1')
      await expect(step).toBeVisible()
    }
  }
})
