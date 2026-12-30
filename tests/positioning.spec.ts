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

test('Telefonakquise in NRW verlinkt die beiden regionalen Beispiele', async ({ page }) => {
  await page.goto('/kaltakquise')
  const region = page.locator('#maerkte p').filter({ hasText: 'Telefonakquise in NRW' })
  await expect(region.getByRole('link', { name: 'Kölner Medienagentur' })).toHaveAttribute('href', '/kaltakquise/koeln')
  await expect(region.getByRole('link', { name: 'Düsseldorfer Niederlassung' })).toHaveAttribute('href', '/kaltakquise/duesseldorf')
  await page.goto('/kaltakquise/koeln')
  await expect(page.locator('main')).toContainText('Telefonakquise in Köln')
  await expect(page.locator('main')).toContainText('Schnittplätze')
})

for (const [path, keyword, question] of [
  ['/leistungen/nuernberg', 'Vertriebsoutsourcing Nürnberg', 'Wann hilft nach einer Nürnberger Messe'],
  ['/branchen/personaldienstleister', 'Arbeitgeberakquise', 'Wann lohnt sich ein Termin mit einem Einsatzbetrieb'],
  ['/blog/vertrieb-auslagern-kosten-vorteile', 'Kosten im Mittelstand', 'Wann lohnt sich Vertriebsoutsourcing für einen mittelständischen Verlag'],
]) {
  test(`Suchbegriff und sichtbare FAQ stimmen mit den strukturierten Daten überein auf ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto(path)
    await expect(page).toHaveTitle(new RegExp(keyword))
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents()
    const schema = scripts.map(text => JSON.parse(text)).flat().find(item => item['@type'] === 'FAQPage')
    const faq = schema.mainEntity.find((entry: { name: string }) => entry.name.startsWith(question))
    expect(faq).toBeDefined()
    await expect(page.locator('main')).toContainText(faq.name)
    await expect(page.locator('main')).toContainText(faq.acceptedAnswer.text)
    if (path === '/leistungen/nuernberg') {
      const heading = page.locator('main h1')
      await expect(heading).toContainText('Vertriebsoutsourcing in Nürnberg')
      await expect(page.locator('#vor-ort')).toContainText('Fürth')
      await page.evaluate(() => document.fonts.ready)
      expect(await heading.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
    }
  })
}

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
