// Mit einer laufenden Website ausführen, z. B. node scripts/render-social-card.mjs http://localhost:3000
// Dieselben Schriften, das Porträt und der Bildhinweis wie auf der Startseite.
import { chromium } from '@playwright/test'

const origin = new URL(process.argv[2] || 'http://localhost:3000').origin
const browser = await chromium.launch()
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  })
  await page.route('**/*', route =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort())
  await page.goto(origin, { waitUntil: 'load' })
  await page.addStyleTag({ content: `
    body * { visibility: hidden !important }
    #einstieg, #einstieg * { visibility: visible !important }
    #einstieg { position: fixed; inset: 0; z-index: 9999; }
    #einstieg > div { height: 630px; padding: 0 52px; grid-template-columns: 53% 47%; }
    #einstieg > div > div { padding: 0; }
    #einstieg p:first-of-type { font-size: 21px; text-transform: none; letter-spacing: -.015em; }
    #einstieg h1 { font-size: 82px; }
    #einstieg h1 + p { max-width: 495px; font-size: 27px; margin-top: 37px; line-height: 1.3; }
    #einstieg h1 ~ div, #einstieg figcaption { display: none; }
    #einstieg figure { width: 108%; margin-left: -5%; }
    #einstieg strong { display: block; font-size: 32px; letter-spacing: -.06em; margin-bottom: 60px; }
    #einstieg strong span { color: var(--accent) }
  ` })
  const hero = page.locator('#einstieg')
  await hero.evaluate(async section => {
    const heading = section.querySelector('h1')
    const brand = document.createElement('strong')
    brand.innerHTML = 'Carpantier<span>.</span>'
    heading.parentElement.prepend(brand)
    heading.nextElementSibling.textContent = 'Nico Carpantier vereinbart Ihre Termine mit Arbeitgebern persönlich.'
    await Promise.all([...section.querySelectorAll('img')].map(img => img.decode()))
    await document.fonts.ready
  })
  const badge = hero.getByText('KI-generiert', { exact: true })
  const bounds = await badge.boundingBox()
  if (!bounds || bounds.y < 0 || bounds.y + bounds.height > 630 || bounds.x + bounds.width > 1200) {
    throw new Error('Der Bildhinweis muss vollständig sichtbar sein.')
  }
  await page.screenshot({ path: process.argv[3] || 'public/images/og-image.jpg', type: 'jpeg', quality: 95, animations: 'disabled' })
} finally {
  await browser.close()
}
