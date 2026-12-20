const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const nodeModule = require('node:module')

const stripTypeScriptTypes =
  typeof nodeModule.stripTypeScriptTypes === 'function'
    ? nodeModule.stripTypeScriptTypes
    : null

const rootDir = process.cwd()
const srcDir = path.join(rootDir, 'src')
const rootJsDir = path.join(rootDir, 'js')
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
  'storefront.css',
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

function computeSrcHash(dir) {
  const hash = crypto.createHash('sha256')
  function walk(current) {
    if (!fs.existsSync(current)) return
    const entries = fs.readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
    for (const entry of entries) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.isFile()) {
        hash.update(path.relative(dir, full))
        hash.update(fs.readFileSync(full))
      }
    }
  }
  walk(dir)
  return hash.digest('hex').slice(0, 8)
}

function compileTypeScriptTree(dir, targetDir, versionTag, rel = '') {
  let compiled = 0
  if (!fs.existsSync(dir)) return compiled

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    const relPath = path.join(rel, entry.name)

    if (entry.isDirectory()) {
      compiled += compileTypeScriptTree(fullPath, targetDir, versionTag, relPath)
      continue
    }

    if (!entry.name.endsWith('.ts') || entry.name.endsWith('.d.ts')) continue
    const raw = fs.readFileSync(fullPath, 'utf8')
    let stripped = stripTypeScriptTypes(raw, { mode: 'strip', sourceUrl: relPath })
    stripped = stripped.replace(/(from\s+['"])(\.\.?\/[^'"]+)\.ts(['"])/g, `$1$2.js?v=${versionTag}$3`)
    const outPath = path.join(targetDir, relPath.replace(/\.ts$/, '.js'))
    fs.mkdirSync(path.dirname(outPath), { recursive: true })
    fs.writeFileSync(outPath, stripped, 'utf8')
    compiled += 1
  }
  return compiled
}

function stampIndexAssetVersions(versionTag) {
  const indexPath = path.join(rootDir, 'index.html')
  if (!fs.existsSync(indexPath)) return
  let html = fs.readFileSync(indexPath, 'utf8')
  html = html.replace(/\/storefront\.css(?:\?v=[^"']+)?/g, `/storefront.css?v=${versionTag}`)
  html = html.replace(/\/js\/main\.js(?:\?v=[^"']+)?/g, `/js/main.js?v=${versionTag}`)
  fs.writeFileSync(indexPath, html, 'utf8')
}

function copyDirRecursive(src, dest) {
  let copied = 0
  if (!fs.existsSync(src)) return copied
  fs.mkdirSync(dest, { recursive: true })
  const entries = fs.readdirSync(src, { withFileTypes: true })
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)
    if (entry.isDirectory()) {
      copied += copyDirRecursive(srcPath, destPath)
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath)
      copied += 1
    }
  }
  return copied
}

function syncStorefrontStyles() {
  const srcCss = path.join(srcDir, 'styles', 'storefront.css')
  const rootCss = path.join(rootDir, 'storefront.css')
  if (fs.existsSync(srcCss)) {
    fs.copyFileSync(srcCss, rootCss)
    fs.copyFileSync(srcCss, path.join(distDir, 'storefront.css'))
    return 1
  }
  if (fs.existsSync(rootCss)) {
    fs.copyFileSync(rootCss, path.join(distDir, 'storefront.css'))
    return 1
  }
  return 0
}

function run() {
  const savedFeedXml = preserveExistingFeedXml()

  // Compile TS into root js/ with content-hash cache-busting on every ES module import
  let jsCount = 0
  let versionTag = ''
  if (stripTypeScriptTypes && fs.existsSync(srcDir)) {
    versionTag = computeSrcHash(srcDir)
    fs.rmSync(rootJsDir, { recursive: true, force: true })
    fs.mkdirSync(rootJsDir, { recursive: true })
    jsCount = compileTypeScriptTree(srcDir, rootJsDir, versionTag)
    stampIndexAssetVersions(versionTag)
  }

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
  copiedFiles += syncStorefrontStyles()

  const distJsCount = copyDirRecursive(rootJsDir, distJsDir)

  console.log(
    `Storefront build complete. Copied ${copiedFiles} assets and synced ${distJsCount} JS modules to dist/ (TS compiled: ${jsCount}).`
  )
}

run()
