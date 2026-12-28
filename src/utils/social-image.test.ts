import { getImage } from 'astro:assets'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { getSocialImageUrl } from './social-image'

vi.mock('astro:assets', () => ({ getImage: vi.fn() }))

const SITE = 'https://example.com'
const EXISTING_IMAGE = '/assets/the-adaptive-alchemist-logo-transparent.png'

describe('getSocialImageUrl', () => {
  beforeEach(() => {
    vi.mocked(getImage).mockResolvedValue({
      src: '/_astro/hero.abc123.jpg'
    } as Awaited<ReturnType<typeof getImage>>)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.mocked(getImage).mockReset()
  })

  it('returns the absolute URL of the built image for a local asset', async () => {
    await expect(getSocialImageUrl(EXISTING_IMAGE, SITE)).resolves.toBe(
      'https://example.com/_astro/hero.abc123.jpg'
    )
  })

  it('asks for a cropped JPEG at the recommended social card size', async () => {
    await getSocialImageUrl(EXISTING_IMAGE, SITE)

    expect(getImage).toHaveBeenCalledWith(
      expect.objectContaining({
        width: 1200,
        height: 630,
        fit: 'cover',
        format: 'jpg'
      })
    )
  })

  it('returns undefined when the post has no hero image', async () => {
    await expect(getSocialImageUrl(undefined, SITE)).resolves.toBeUndefined()
    expect(getImage).not.toHaveBeenCalled()
  })

  it('makes a path outside /assets/ absolute without processing it', async () => {
    await expect(getSocialImageUrl('/logo.png', SITE)).resolves.toBe(
      'https://example.com/logo.png'
    )
    expect(getImage).not.toHaveBeenCalled()
  })

  it('leaves a remote image URL unchanged', async () => {
    const remote = 'https://cdn.example.org/hero.jpg'

    await expect(getSocialImageUrl(remote, SITE)).resolves.toBe(remote)
  })

  it('logs an error and returns undefined when the asset is missing', async () => {
    const logError = vi.spyOn(console, 'error').mockImplementation(() => {})

    await expect(
      getSocialImageUrl('/assets/does-not-exist.jpg', SITE)
    ).resolves.toBeUndefined()
    expect(logError).toHaveBeenCalledWith(
      expect.stringContaining('/src/assets/does-not-exist.jpg')
    )
    expect(getImage).not.toHaveBeenCalled()
  })
})
