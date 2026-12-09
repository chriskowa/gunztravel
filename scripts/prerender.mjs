import fs from 'node:fs/promises'
import path from 'node:path'
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'
import { INDEXABLE_ROUTES, BASE_URL } from '../src/data/routesInventory.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

async function resolveExecutablePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)

  for (const candidate of candidates) {
    try {
      await fs.access(candidate)
      return candidate
    } catch {
      // continue checking next candidate
    }
  }
  return undefined
}

function createStaticServer(spaHtml) {
  return http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1')
      const decodedPath = decodeURIComponent(reqUrl.pathname)
      const safeRelPath = decodedPath.replace(/^\/+/, '').replace(/\.\./g, '')
      const fullPath = path.join(DIST_DIR, safeRelPath)

      let targetFile = null
      try {
        const stat = await fs.stat(fullPath)
        if (stat.isFile()) {
          targetFile = fullPath
        }
      } catch {
        // file does not exist directly on disk
      }

      if (targetFile) {
        const ext = path.extname(targetFile).toLowerCase()
        const body = await fs.readFile(targetFile)
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' })
        res.end(body)
        return
      }

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(spaHtml)
    } catch (err) {
      res.writeHead(500)
      res.end(String(err))
    }
  })
}

async function terminateBrowser(browser) {
  if (!browser) return
  try {
    const proc = browser.process()
    if (process.platform === 'win32') {
      await Promise.race([
        browser.disconnect(),
        new Promise((resolve) => setTimeout(resolve, 300)),
      ]).catch(() => {})
      if (proc && !proc.killed) {
        proc.kill('SIGKILL')
      }
      return
    }
    await Promise.race([
      browser.close().catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ])
    if (proc && !proc.killed) {
      proc.kill('SIGKILL')
    }
  } catch {
    // ignore cleanup errors
  }
}

function outputFileForRoute(routePath) {
  if (routePath === '/') return path.join(DIST_DIR, 'index.html')
  if (routePath === '/404.html') return path.join(DIST_DIR, '404.html')
  const rel = routePath.replace(/^\/+/, '').replace(/\/+$/, '')
  return path.join(DIST_DIR, rel, 'index.html')
}

async function run() {
  const spaTemplatePath = path.join(DIST_DIR, 'index.html')
  const spaHtml = await fs.readFile(spaTemplatePath, 'utf8')

  const server = createStaticServer(spaHtml)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address()
  const localOrigin = `http://127.0.0.1:${port}`

  const executablePath = await resolveExecutablePath()
  console.log(`[prerender] Browser: ${executablePath || 'puppeteer-bundled'}`)

  const browser = await puppeteer.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  })

  const renderTargets = [
    ...INDEXABLE_ROUTES.map((r) => ({ path: r.path, indexable: true })),
    { path: '/__not-found-404__/', outPath: '/404.html', indexable: false },
  ]

  const failures = []
  const summary = []

  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 800 })
    await page.setRequestInterception(true)

    page.on('request', (req) => {
      const url = req.url()
      if (url.startsWith(localOrigin) || url.startsWith('data:') || url.startsWith('blob:')) {
        req.continue()
      } else {
        req.abort()
      }
    })

    const pageErrors = []
    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    await page.evaluateOnNewDocument(() => {
      window.__PRERENDER__ = true
      window.__GUNZ_PRERENDER_READY__ = false
    })

    for (const target of renderTargets) {
      pageErrors.length = 0
      const routePath = target.path
      const url = `${localOrigin}${routePath}`
      const outPath = outputFileForRoute(target.outPath || routePath)

      try {
        await page.evaluateOnNewDocument(() => {
          window.__GUNZ_PRERENDER_READY__ = false
        })

        const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 })
        const status = response ? response.status() : 0
        if (status !== 200) {
          throw new Error(`HTTP status ${status}`)
        }

        await page.waitForFunction(
          () => window.__GUNZ_PRERENDER_READY__ === true && Boolean(document.querySelector('#app h1')?.textContent?.trim()),
          { timeout: 15000 },
        )

        // Small micro-flush for mounted JSON-LD scripts
        await new Promise((resolve) => setTimeout(resolve, 60))

        const extracted = await page.evaluate(() => {
          const appEl = document.getElementById('app')
          if (appEl) {
            appEl.setAttribute('data-server-rendered', 'true')
          }

          // Remove only dynamically injected GTM container scripts, keep static AW-16762703567 Google tag
          document.querySelectorAll('script[src*="googletagmanager.com"]').forEach((s) => {
            const src = s.getAttribute('src') || ''
            if (!src.includes('AW-16762703567')) {
              s.remove()
            }
          })

          const title = document.title.trim()
          const desc = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || ''
          const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim() || ''
          const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content')?.trim() || ''
          const h1 = document.querySelector('#app h1')?.textContent?.trim() || ''
          const textLen = (document.querySelector('main')?.innerText || document.getElementById('app')?.innerText || '').trim().length

          const jsonLdCount = document.querySelectorAll('script[type="application/ld+json"]').length
          const jsonLdValid = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).every((el) => {
            try {
              JSON.parse(el.textContent || '{}')
              return true
            } catch {
              return false
            }
          })

          const html = `<!doctype html>\n${document.documentElement.outerHTML}`
          return { title, desc, canonical, robots, h1, textLen, jsonLdCount, jsonLdValid, html }
        })

        if (!extracted.title) throw new Error('Missing <title>')
        if (!extracted.h1) throw new Error('Missing <h1>')
        if (extracted.textLen < 120) throw new Error(`Rendered body text too short (${extracted.textLen} chars)`)
        if (!extracted.jsonLdValid) throw new Error('Invalid JSON-LD block')
        if (pageErrors.length) throw new Error(`Uncaught JS errors: ${pageErrors.join(' | ')}`)

        if (target.indexable) {
          const expectedCanonical = `${BASE_URL}${routePath}`
          if (extracted.canonical !== expectedCanonical) {
            throw new Error(`Canonical mismatch: got "${extracted.canonical}", expected "${expectedCanonical}"`)
          }
          if (!extracted.desc) throw new Error('Missing meta description')
          if (/noindex/i.test(extracted.robots)) throw new Error(`Unexpected noindex on indexable route: ${extracted.robots}`)
        } else {
          if (!/noindex/i.test(extracted.robots)) {
            throw new Error(`404 page missing noindex directive: "${extracted.robots}"`)
          }
        }

        await fs.mkdir(path.dirname(outPath), { recursive: true })
        await fs.writeFile(outPath, extracted.html, 'utf8')

        summary.push({
          route: target.outPath || routePath,
          title: extracted.title,
          h1: extracted.h1,
          jsonLdCount: extracted.jsonLdCount,
          textLen: extracted.textLen,
        })
      } catch (err) {
        failures.push({ route: target.outPath || routePath, error: err.message })
      }
    }
  } finally {
    await terminateBrowser(browser)
    server.closeAllConnections?.()
    server.close()
  }

  console.log(`[prerender] Rendered ${summary.length} pages. Failures: ${failures.length}`)
  for (const row of summary) {
    console.log(`  OK  ${row.route} | H1="${row.h1.slice(0, 48)}" | JSON-LD=${row.jsonLdCount} | text=${row.textLen}c`)
  }

  if (failures.length) {
    console.error('[prerender] FAILED ROUTES:')
    for (const f of failures) {
      console.error(`  ERR ${f.route}: ${f.error}`)
    }
    process.exit(1)
  }

  console.log('[prerender] ALL ROUTES PRERENDERED AND VALIDATED SUCCESSFULLY.')
  process.exit(0)
}

run().catch((err) => {
  console.error('[prerender] Fatal error:', err)
  process.exit(1)
})
