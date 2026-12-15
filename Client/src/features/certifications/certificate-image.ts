import { statSync } from 'node:fs'
import path from 'node:path'

function hasPublicFile(file: string) {
  return statSync(path.join(process.cwd(), 'public', file), { throwIfNoEntry: false })?.isFile() ?? false
}

export function getCertificateImage(slug: string) {
  const base = `/media/certifications/${slug}`
  const file = `${base}.webp`
  if (!hasPublicFile(file)) return undefined

  const thumbnail = `${base}-thumb.webp`
  return { file, thumbnail: hasPublicFile(thumbnail) ? thumbnail : file }
}
