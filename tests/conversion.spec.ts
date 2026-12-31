import { expect, test } from '@playwright/test'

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

test('Die Buchung bleibt auf kurzen Displays über der Cookie-Auswahl sichtbar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  const banner = page.getByRole('complementary', { name: 'Cookie-Einstellungen' })
  await expect(banner).toBeVisible()
  for (const target of await banner.locator('a:visible,button:visible').all()) {
    expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  }
  const portrait = page.locator('#einstieg').getByRole('img', { name: /Nico-Luca Carpantier/ })
  await expect(portrait).toBeVisible()
  await expect(portrait).toHaveAttribute('src', /^data:image\/webp;base64,/)
  await expect(portrait).toHaveAttribute('data-ai-generated', 'true')
  await page.evaluate(() => document.fonts.ready)
  for (const control of await page.locator('#einstieg button, #einstieg a[href="#umsatzrechner"]').all()) {
    const bounds = await control.boundingBox()
    expect(bounds!.y + bounds!.height).toBeLessThan((await banner.boundingBox())!.y)
  }
})

test('Cookie-Auswahl verdeckt den Tastaturfokus auf der Kontaktseite nicht', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/kontakt')
  const banner = page.getByRole('complementary', { name: 'Cookie-Einstellungen' })
  await expect(banner).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await page.locator('header button[aria-controls="navigation"]').focus()
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab')
    await expect.poll(() => page.evaluate(() => {
      const target = document.activeElement!.getBoundingClientRect()
      const top = document.querySelector('aside[aria-label="Cookie-Einstellungen"]')!.getBoundingClientRect().top
      return target.bottom <= top && target.top >= 0
    })).toBe(true)
  }
})

test('Kontaktwege und Buchung ohne vorzeitige Fremdabrufe', async ({ page }) => {
  const external: string[] = []
  page.on('request', request => {
    const url = new URL(request.url())
    if (url.origin !== new URL(baseURL).origin) external.push(url.hostname)
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await expect(page.locator('header a[href^="tel:"]:visible')).toBeVisible()
  const book = page.locator('#einstieg').getByRole('button', { name: 'Erstgespräch buchen' })
  await book.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('dialog').locator('a[href^="mailto:"]')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(book).toBeFocused()
  await book.click()
  expect(external).toEqual([])
  await page.getByRole('button', { name: 'Weiter zu Calendly' }).click()
  await expect(page.locator('iframe[src*="calendly.com/"]')).toHaveCount(1)
  await expect.poll(() => external.includes('calendly.com')).toBeTruthy()
})

test('Die Zustimmung zum Video lässt Marketing deaktiviert', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await expect(page.locator('#problem button img')).toHaveCount(0)
  await page.getByRole('button', { name: /Video abspielen/ }).click()
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Video laden' }).click()
  await expect(page.locator('iframe[src*="youtube-nocookie.com"]')).toHaveCount(1)
  await page.getByRole('button', { name: 'Zurück zum Porträt' }).click()
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Video abspielen/ })).toBeFocused()
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('cookie-consent')!).consent.marketing)).toBe(false)
})

test('Terminvereinbarung zeigt den Gesprächsausschnitt und klärt den Recruiting-Prozess', async ({ page }) => {
  await page.goto('/terminvereinbarung')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await page.getByRole('link', { name: /Beispielanruf/ }).click()
  for (const [label, result] of [['Kein Interesse', 'Gespräch beendet'], ['Zeitpunkt offen', 'Wiedervorlage'], ['Bedarf vorhanden', 'Termin am Donnerstag']]) {
    await page.getByRole('button', { name: label }).click()
    await expect(page.locator('#telefon h3')).toContainText(result)
  }
  await page.getByRole('link', { name: 'So qualifizieren wir Termine' }).click()
  await expect(page.locator('#qualifikation')).toContainText('gesamten Recruiting-Prozess')
})

test('Der Umsatzrechner folgt direkt auf die Logos und aktualisiert sich auf der Startseite', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await expect(page.locator('#telefon')).toHaveCount(0)
  await expect(page.locator('section[aria-label="Kunden"] + #umsatzrechner')).toBeVisible()
  await page.locator('#einstieg').getByRole('link', { name: 'Umsatzrechner' }).click()
  await expect(page).toHaveURL(/\/#umsatzrechner$/)
  const result = page.locator('#umsatzrechner output')
  await expect(result).toContainText(/16\.000\s*€/)
  await page.locator('#termine').fill('10')
  await expect(result).toContainText(/8\.000\s*€/)
  await page.getByRole('button', { name: 'Beispielwerte wiederherstellen' }).click()
  await expect(result).toContainText(/16\.000\s*€/)
})

test('Selbsttest und FAQ bleiben interaktiv', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  const fit = page.locator('#passt-das')
  await fit.getByRole('button', { name: 'Nein', exact: true }).first().click()
  await fit.getByRole('button', { name: 'Ja', exact: true }).nth(1).click()
  await fit.getByRole('button', { name: 'Ja', exact: true }).nth(2).click()
  await fit.getByRole('button', { name: 'Weiter' }).click()
  for (const yes of await fit.getByRole('button', { name: 'Ja', exact: true }).all()) await yes.click()
  await fit.getByRole('button', { name: 'Auswertung anzeigen' }).click()
  await expect(fit.getByText(/Unser Angebot gilt für die Vermittlung in Festanstellung/)).toBeVisible()
  await fit.getByRole('button', { name: 'Antworten ändern' }).click()
  await fit.getByRole('button', { name: 'Ja', exact: true }).first().click()
  await fit.getByRole('button', { name: 'Weiter' }).click()
  await fit.getByRole('button', { name: 'Auswertung anzeigen' }).click()
  await expect(fit.getByRole('button', { name: 'Erstgespräch buchen' })).toBeVisible()
  await page.getByText('Was kostet die Zusammenarbeit?').click()
  await expect(page.locator('#fragen').getByText(/Wir kalkulieren/)).toBeVisible()
})

test('Mobile Navigation und Umsatzrechner mit Rundung, Grenzen und Rücksetzen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await page.getByRole('button', { name: 'Menü öffnen' }).click()
  await page.getByRole('button', { name: 'Wissen' }).click()
  await page.locator('header').getByRole('link', { name: 'Umsatzrechner' }).click()
  await expect(page).toHaveURL(/\/terminrechner$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Umsatzpotenzial')
  const result = page.locator('output')
  await expect(result).toContainText(/16\.000\s*€/)
  await page.locator('#termine').fill('12')
  await expect(result).toContainText(/9\.600\s*€/)
  await page.locator('#auftrag').fill('12,5')
  await expect(result).toContainText(/4\.800\s*€/)
  await page.locator('#besetzung').fill('0')
  await expect(result).toContainText(/0\s*€/)
  await page.locator('#besetzung').fill('101')
  await expect(result).toContainText('prüfen')
  await page.getByRole('button', { name: 'Beispielwerte wiederherstellen' }).click()
  await expect(result).toContainText(/16\.000\s*€/)
})

test('Die Übergabevorlage ist ohne Formulareingabe verfügbar', async ({ page }) => {
  await page.goto('/terminvereinbarung')
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: /Vorlage für die Terminübergabe/ }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('terminuebergabe.txt')
  expect(await file.failure()).toBeNull()
})

test('Formular fokussiert Fehler und bestätigt erst den erfolgreichen Versand', async ({ page }) => {
  let tries = 0
  await page.route('**/api/contact', route => {
    tries++
    return route.fulfill(tries === 1 ? { status: 503, json: { error: 'Testfehler' } } : { json: { sent: true } })
  })
  await page.goto('/kontakt#formular')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  const submit = page.getByRole('button', { name: 'Nachricht senden' })
  await submit.click()
  await expect(page.locator('#name')).toBeFocused()
  expect(tries).toBe(0)
  await page.locator('#name').fill('Test')
  await page.locator('#email').fill('test@example.org')
  await page.locator('#company').fill('Testbetrieb')
  await page.locator('#message').fill('Wir möchten unser Angebot besprechen.')
  await page.locator('#privacyConsent').check()
  await submit.click()
  await expect(page.locator('#formular [role="alert"]')).toContainText('Testfehler')
  await submit.click()
  await expect(page.locator('#formular [role="status"]')).toContainText('Ihre Nachricht wurde gesendet')
  expect(tries).toBe(2)
})

test('Buchungsinteresse wird nur nach Analysefreigabe erfasst', async ({ page }) => {
  await page.goto('/')
  const count = () => page.evaluate(() => (window.dataLayer ?? []).filter(entry => {
    const event = entry as ArrayLike<string>
    return event[0] === 'event' && event[1] === 'booking_start'
  }).length)
  const book = page.locator('#einstieg button')
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await book.click()
  await page.keyboard.press('Escape')
  expect(await count()).toBe(0)
  await page.getByRole('button', { name: 'Cookie-Einstellungen öffnen' }).click()
  await page.getByRole('button', { name: 'Einstellungen', exact: true }).click()
  await page.getByLabel('Analyse mit Google Analytics').check()
  await page.getByRole('button', { name: 'Auswahl speichern' }).click()
  await page.reload()
  await page.waitForLoadState('networkidle')
  // In der lokalen Entwicklung ist die GA-Kennung optional.
  const views = await page.evaluate(() => (window.dataLayer ?? []).filter(entry =>
    (entry as ArrayLike<string>)[0] === 'config'
  ).length)
  expect(views).toBe(await page.locator('script[src*="googletagmanager.com/gtag/js"]').count())
  await book.click()
  await page.keyboard.press('Escape')
  expect(await count()).toBe(1)
  await page.getByRole('button', { name: 'Cookie-Einstellungen öffnen' }).click()
  await page.getByRole('button', { name: 'Alle ablehnen' }).click()
  await book.click()
  expect(await count()).toBe(1)
})
