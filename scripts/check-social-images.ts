// Post-build script: fails the build if a page's social preview image is broken
import { fileURLToPath } from 'node:url'

import { findBrokenSocialImages } from './find-broken-social-images.ts'

const distDir = fileURLToPath(new URL('../dist', import.meta.url))
const siteUrl = 'https://www.adaptivealchemist.com'

const { checked, broken } = await findBrokenSocialImages(distDir, siteUrl)

if (checked === 0) {
  console.error('No social preview images found in dist. Was the site built?')
  process.exit(1)
}

if (broken.length > 0) {
  console.error(`Broken social preview images on ${broken.length} page(s):`)
  for (const { page, image, reason } of broken) {
    console.error(`  ${page}: ${image} (${reason})`)
  }
  process.exit(1)
}

console.log(`Social preview images OK on ${checked} pages`)
