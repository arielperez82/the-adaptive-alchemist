import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { findBrokenSocialImages } from './find-broken-social-images'

const SITE = 'https://example.com'

describe('findBrokenSocialImages', () => {
  let dist: string

  const write = async (file: string, content: string) => {
    const target = path.join(dist, file)
    await mkdir(path.dirname(target), { recursive: true })
    await writeFile(target, content)
  }
  const page = (image: string) =>
    `<head><meta property="og:image" content="${image}"></head>`

  beforeEach(async () => {
    dist = await mkdtemp(path.join(tmpdir(), 'social-images-'))
  })

  afterEach(async () => {
    await rm(dist, { recursive: true, force: true })
  })

  it('accepts an absolute URL that points to a built file', async () => {
    await write('_astro/hero.jpg', 'image')
    await write('post/index.html', page(`${SITE}/_astro/hero.jpg`))

    await expect(findBrokenSocialImages(dist, SITE)).resolves.toEqual({
      checked: 1,
      broken: []
    })
  })

  it('reports a relative URL, even when the file exists', async () => {
    await write('assets/hero.jpg', 'image')
    await write('post/index.html', page('/assets/hero.jpg'))

    const { broken } = await findBrokenSocialImages(dist, SITE)

    expect(broken).toEqual([
      {
        page: 'post/index.html',
        image: '/assets/hero.jpg',
        reason: 'not an absolute URL'
      }
    ])
  })

  it('reports an absolute URL whose file was not built', async () => {
    const image = `${SITE}/assets/hero.jpg`
    await write('post/index.html', page(image))

    const { broken } = await findBrokenSocialImages(dist, SITE)

    expect(broken).toEqual([
      { page: 'post/index.html', image, reason: 'file not found in the build' }
    ])
  })

  it('does not look for remote images in the build', async () => {
    await write('post/index.html', page('https://cdn.example.org/hero.jpg'))

    const { broken } = await findBrokenSocialImages(dist, SITE)

    expect(broken).toEqual([])
  })

  it('does not count pages without a social image', async () => {
    await write('plain/index.html', '<head></head>')

    await expect(findBrokenSocialImages(dist, SITE)).resolves.toEqual({
      checked: 0,
      broken: []
    })
  })
})
