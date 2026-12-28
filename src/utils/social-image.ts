import type { ImageMetadata } from 'astro'
import { getImage } from 'astro:assets'

const LOCAL_IMAGES = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/*.{jpeg,jpg,png,gif}'
)

// Size recommended for Open Graph and Twitter large-image cards
const SOCIAL_IMAGE_WIDTH = 1200
const SOCIAL_IMAGE_HEIGHT = 630

/**
 * Turns a frontmatter image path into an absolute URL that crawlers can fetch.
 * Paths under /assets/ only exist in src, so they have to go through the build.
 */
export async function getSocialImageUrl(
  imagePath: string | undefined,
  site: URL | string
): Promise<string | undefined> {
  if (!imagePath) return undefined
  if (!imagePath.startsWith('/assets/')) {
    return new URL(imagePath, site).toString()
  }

  const loadImage = LOCAL_IMAGES[`/src${imagePath}`]
  if (!loadImage) {
    console.error(`Social image not found: /src${imagePath}`)
    return undefined
  }

  const { default: source } = await loadImage()
  const image = await getImage({
    src: source,
    width: SOCIAL_IMAGE_WIDTH,
    height: SOCIAL_IMAGE_HEIGHT,
    fit: 'cover',
    format: 'jpg'
  })
  return new URL(image.src, site).toString()
}
