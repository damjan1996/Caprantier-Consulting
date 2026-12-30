import { expect, test } from '@playwright/test'

import { getVideos } from '../src/lib/youtube'

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
test.use({ baseURL, contextOptions: { reducedMotion: 'reduce' }, serviceWorkers: 'block' })

// Keine echte Buchung oder E-Mail. Auch zulässige externe Abrufe werden abgefangen.
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.pathname === '/api/contact') return route.abort()
    return url.origin === new URL(baseURL).origin ? route.continue() : route.fulfill({ body: '' })
  })
})

test('Festanstellung, persönlicher Anruf und freigegebene Referenzen', async ({ page }) => {
  await page.goto('/')
  const hero = page.locator('#einstieg')
  await expect(hero).toContainText('Arbeitgeberakquise für Personalvermittler')
  await expect(hero).toContainText(/fest einstellen.*Kandidatenvorschläge.*gesamten Recruiting-Prozess/)
  await expect(page.locator('#gruender')).toContainText('rund drei Jahre in der Personaldienstleistung')
  await expect(page.locator('#gruender')).toContainText('rufe die Arbeitgeber selbst an')
  await expect(page.locator('a[href="https://ki-vertriebler.de/"]').first()).toBeAttached()

  await page.goto('/referenzen')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index/)
  const main = page.getByRole('main')
  await expect(main).toContainText(/Über 50\s*Erstgespräche in zwei Monaten für Jungwild vereinbart/)
  await expect(main).toContainText('Juke Talents')
  await expect(main).not.toContainText(/(?:10|zehn) (?:Termine|Erstgespräche)/i)
})

test('Videokatalog und strukturierte Daten enthalten nur freigegebene Videos', async ({ page }) => {
  const videos = getVideos()
  expect(videos.length).toBeGreaterThanOrEqual(8)
  for (const [path, count] of [['/wissen', 3], ['/wissen/videos', videos.length]] as const) {
    await page.goto(path)
    const images = page.locator('img[src*="youtube"][src*="thumbnail"]')
    await expect(images).toHaveCount(count)
    const sources = await images.evaluateAll(elements => elements.map(el => el.getAttribute('src')))
    for (const video of videos.slice(0, count)) {
      expect(sources.some(src => src?.includes(video.id))).toBe(true)
    }
    await expect(page.locator('a[href*="/shorts/"],iframe[src*="youtube"]')).toHaveCount(0)
    if (path === '/wissen/videos') {
      const entries = (await page.locator('script[type="application/ld+json"]').allTextContents())
        .filter(text => JSON.parse(text)['@type'] === 'VideoObject')
      expect(entries).toHaveLength(videos.length)
      for (const video of videos) expect(entries.some(text => text.includes(video.id))).toBe(true)
    }
  }
})
