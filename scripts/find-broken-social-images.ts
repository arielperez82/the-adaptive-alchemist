import { access, glob, readFile } from 'node:fs/promises'
import path from 'node:path'

export type BrokenSocialImage = {
  page: string
  image: string
  reason: 'file not found in the build' | 'not an absolute URL'
}

const OG_IMAGE = /<meta\s+property="og:image"\s+content="([^"]+)"/

const fileExists = (file: string): Promise<boolean> =>
  access(file).then(
    () => true,
    () => false
  )

async function findProblem(
  image: string,
  distDir: string,
  siteUrl: string
): Promise<BrokenSocialImage['reason'] | undefined> {
  if (!URL.canParse(image)) return 'not an absolute URL'

  const url = new URL(image)
  if (url.origin !== new URL(siteUrl).origin) return undefined

  const file = path.join(distDir, decodeURIComponent(url.pathname))
  return (await fileExists(file)) ? undefined : 'file not found in the build'
}

/** Finds built pages whose og:image can't be fetched by social crawlers. */
export async function findBrokenSocialImages(
  distDir: string,
  siteUrl: string
): Promise<{ checked: number; broken: BrokenSocialImage[] }> {
  const broken: BrokenSocialImage[] = []
  let checked = 0

  for await (const page of glob('**/*.html', { cwd: distDir })) {
    const html = await readFile(path.join(distDir, page), 'utf-8')
    const image = html.match(OG_IMAGE)?.[1]
    if (!image) continue

    checked += 1
    const reason = await findProblem(image, distDir, siteUrl)
    if (reason) broken.push({ page, image, reason })
  }

  return { checked, broken }
}
