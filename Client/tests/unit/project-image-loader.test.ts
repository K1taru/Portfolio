import { expect, test } from '@jest/globals'
import { projectImageLoader } from '../../src/features/projects/project-image-loader'

const src = '/media/projects/mdsystem/mdsystem.webp'

test('selects the smallest exported image variant that meets the requested width', () => {
  const loadImage = projectImageLoader(1897)

  expect(loadImage({ src, width: 641 })).toBe('/media/projects/mdsystem/mdsystem-960.webp')
})

test('falls back to the original image when no matching variant can be exported', () => {
  const loadImage = projectImageLoader(640)

  expect(loadImage({ src, width: 640 })).toBe(src)
  expect(projectImageLoader()({ src, width: 320 })).toBe(src)
})
