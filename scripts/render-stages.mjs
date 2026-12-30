// Standbilder für Geräte ohne WebGL. Dieselbe Geometrie und Kamera wie auf der Website.
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import ts from 'typescript'

const source = 'src/app/(home)/_components/'
const assets = 'public/objects'
const three = 'node_modules/three/'
const modules = {
  '/three.js': three + 'build/three.module.js',
  '/three.core.js': three + 'build/three.core.js',
  '/room.js': three + 'examples/jsm/environments/RoomEnvironment.js',
  '/process-objects': source + 'process-objects.ts',
  '/studio.js': source + 'process-renderer.ts',
}

await mkdir(assets, { recursive: true })
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.route('**/*', async route => {
    const path = new URL(route.request().url()).pathname
    if (path === '/') {
      return route.fulfill({ contentType: 'text/html', body: '<!doctype html><canvas></canvas>' })
    }
    const file = modules[path]
    if (!file) return route.abort()
    const source = await readFile(file, 'utf8')
    const code = file.endsWith('.ts') ? ts.transpile(source, {
      module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022,
    }) : source
    const body = code.replaceAll("'three'", "'/three.js'")
      .replaceAll("'three/examples/jsm/environments/RoomEnvironment.js'", "'/room.js'")
    return route.fulfill({ contentType: 'text/javascript', body })
  })
  await page.goto('http://studio.local/')
  const pictures = await page.evaluate(async () => {
    const {createStudio} = await import('/studio.js')
    const canvas = document.querySelector('canvas')
    const studio = createStudio(canvas, 1080)
    const images = [0,1,2,3].map(step => {
      studio.draw(step,0,0)
      return canvas.toDataURL('image/webp',.94).split(',')[1]
    })
    studio.dispose()
    return images
  })
  for (const [step, data] of pictures.entries()) {
    await writeFile(assets+'/phase-'+step+'.webp', Buffer.from(data, 'base64'))
  }
} finally {
  await browser.close()
}
