import { getViteConfig } from 'astro/config'

export default getViteConfig({
  test: {
    include: ['{src,scripts}/**/*.test.ts']
  }
})
