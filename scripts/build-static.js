const fs = require('fs')
const path = require('path')
const { stripTypeScriptTypes } = require('node:module')

const rootDir = process.cwd()
const srcDir = path.join(rootDir, 'src')
const distDir = path.join(rootDir, 'dist')
const distJsDir = path.join(distDir, 'js')

const rootFiles = [
  'index.html',
  'disney.html',
  'universal.html',
  'other.html',
  'article.html',
  'about.html',
  'contact.html',
  'legal.html',
  'global.js',
  'main.css',
  'sitemap.xml',
  'robots.txt',
  'CNAME',
  'articles.json',
  'feed.xml',
  '_redirects',
]

const imageExtensions = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.svg',
  '.ico',
])

function preserveExistingFeedXml() {
  const existing = path.join(distDir, 'feed.xml')
  if (fs.existsSync(existing)) {
    return fs.readFileSync(existing)
  }
  return null
}

function cleanDist() {
  fs.rmSync(distDir, { recursive: true, force: true })
  fs.mkdirSync(distDir, { recursive: true })
  fs.mkdirSync(distJsDir, { recursive: true })
}

function copyFileIfPresent(fileName) {
  const sourcePath = path.join(rootDir, fileName)
  if (!fs.existsSync(sourcePath)) {
    return false
  }
  fs.copyFileSync(sourcePath, path.join(distDir, fileName))
  return true
}

function copyRootImages() {
  let copied = 0
  const entries = fs.readdirSync(rootDir, { withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isFile()) continue
    const ext = path.extname(entry.name).toLowerCase()
    if (!imageExtensions.has(ext)) continue
    fs.copyFileSync(path.join(rootDir, entry.name), path.join(distDir, entry.name))
    copied += 1
  }
  return copied
}

function compileTypeScriptTree(dir, rel = '') {
  let compiled = 0
  if (!fs.existsSync(dir)) return compiled

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    const relPath = path.join(rel, entry.name)

    if (entry.isDirectory()) {
      compiled += compileTypeScriptTree(fullPath, relPath)
      continue
    }

    if (!entry.name.endsWith('.ts') || entry.name.endsWith('.d.ts')) continue
    // Skip pure type-only modules that emit empty JS
    const raw = fs.readFileSync(fullPath, 'utf8')
    let stripped = stripTypeScriptTypes(raw, { mode: 'strip', sourceUrl: relPath })
    // Rewrite relative .ts import specifiers to .js for native browser ESM
    stripped = stripped.replace(/(from\s+['"])(\.\.?\/[^'"]+)\.ts(['"])/g, '$1$2.js$3')
    // Remove leftover import-type lines that collapse to whitespace (safe)
    const outPath = path.join(distJsDir, relPath.replace(/\.ts$/, '.js'))
    fs.mkdirSync(path.dirname(outPath), { recursive: true })
    fs.writeFileSync(outPath, stripped, 'utf8')
    compiled += 1
  }
  return compiled
}

function copyStorefrontStyles() {
  const srcCss = path.join(srcDir, 'styles', 'storefront.css')
  if (fs.existsSync(srcCss)) {
    fs.copyFileSync(srcCss, path.join(distDir, 'storefront.css'))
    return 1
  }
  return 0
}

function run() {
  const savedFeedXml = preserveExistingFeedXml()
  cleanDist()

  let copiedFiles = 0
  for (const file of rootFiles) {
    if (copyFileIfPresent(file)) copiedFiles += 1
  }
  if (savedFeedXml && !fs.existsSync(path.join(distDir, 'feed.xml'))) {
    fs.writeFileSync(path.join(distDir, 'feed.xml'), savedFeedXml)
    copiedFiles += 1
  }

  copiedFiles += copyRootImages()
  copiedFiles += copyStorefrontStyles()
  const compiledTs = compileTypeScriptTree(srcDir)

  console.log(`Storefront build complete. Copied ${copiedFiles} assets and compiled ${compiledTs} TypeScript modules to dist/.`)
}

run()
