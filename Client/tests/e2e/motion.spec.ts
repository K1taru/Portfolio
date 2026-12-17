import { expect, test } from '@playwright/test'

test.describe('portfolio motion', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })

  test('reveals a section once and restores card hover and focus feedback', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#home-title')).toHaveCSS('animation-name', 'content-enter')

    const skills = page.locator('#skills')
    await expect(skills).toHaveAttribute('data-reveal', '')
    await expect.poll(() => page.evaluate(() => document.documentElement.style.getPropertyValue('--header-height'))).not.toBe('')
    await skills.scrollIntoViewIfNeeded()
    await expect(skills).toHaveAttribute('data-reveal', 'done')
    await expect(skills).toHaveCSS('opacity', '1')
    const skill = skills.getByText('TypeScript', { exact: true })
    await skill.hover()
    await expect(skill).toHaveCSS('translate', '0px -4px')
    await expect(skill.locator('svg')).toHaveCSS('rotate', '-12deg')
    await page.mouse.move(0, 0)
    await expect(skill).toHaveCSS('translate', 'none')
    await expect(skill.locator('svg')).toHaveCSS('rotate', 'none')

    const project = page.getByRole('button', { name: /Traffic Sign Classifier/ })
    await project.hover()
    await expect(project.getByText('Traffic Sign Classifier')).toHaveCSS('translate', '6px')
    await project.press('Enter')
    await expect(project).toHaveAttribute('aria-pressed', 'true')

    await page.goto('/contact/')
    const channel = page.getByRole('link', { name: /Explore my GitHub/ })
    const border = await channel.evaluate((element) => getComputedStyle(element).borderTopColor)
    await channel.hover()
    await expect(channel).not.toHaveCSS('border-top-color', border)
    expect(await channel.evaluate((element) => getComputedStyle(element, '::before').content)).toBe('none')
    await expect(channel.locator('.direction-icon')).toHaveCSS('translate', '3px -3px')
    await page.mouse.move(0, 0)
    await expect(channel.locator('.direction-icon')).toHaveCSS('translate', 'none')
    await channel.press('Tab')
    await page.keyboard.press('Shift+Tab')
    await expect(channel).toBeFocused()
    await expect(channel).toHaveCSS('outline-style', 'solid')
  })

  test('loops the gallery forward by one slide and keeps dragging and keyboard controls available', async ({ page }) => {
    await page.goto('/projects/cookeat/')
    const gallery = page.locator('.project-gallery')
    const track = gallery.locator('.project-gallery-track')
    const first = gallery.getByRole('button', { name: /^Show screenshot 1:/ })
    const second = gallery.getByRole('button', { name: /^Show screenshot 2:/ })
    const last = gallery.getByRole('button', { name: /^Show screenshot 5:/ })
    await expect(track).toHaveAttribute('data-loop', '')
    await last.press('Enter')
    await expect(last).toHaveAttribute('aria-pressed', 'true')
    await track.evaluate((element) => {
      const start = element.scrollLeft
      function recordWrap() {
        if (element.scrollLeft <= start + 4) return
        element.setAttribute('data-forward-wrap', '')
        element.removeEventListener('scroll', recordWrap)
      }
      element.addEventListener('scroll', recordWrap)
    })
    await gallery.getByRole('button', { name: 'Show next screenshot' }).click()
    await expect(track).toHaveAttribute('data-forward-wrap', '')
    await expect(first).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(() => track.evaluate((element) => Math.round(element.scrollLeft / element.clientWidth))).toBe(1)

    await track.scrollIntoViewIfNeeded()
    const box = (await track.boundingBox())!
    const x = box.x + box.width * 0.65
    const y = box.y + box.height * 0.5
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x - box.width * 0.25, y, { steps: 8 })
    await page.mouse.up()
    await expect(second).toHaveAttribute('aria-pressed', 'true')

    await track.press('ArrowLeft')
    await expect(first).toHaveAttribute('aria-pressed', 'true')
    await track.press('ArrowLeft')
    await expect(last).toHaveAttribute('aria-pressed', 'true')
  })

  test('keeps ambient and entrance motion off at reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('#home-title')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.portrait-orbit').first()).toHaveCSS('animation-name', 'none')
    await expect(page.locator('#skills')).toHaveCSS('opacity', '1')
    const skill = page.locator('#skills').getByText('TypeScript', { exact: true })
    const border = await skill.evaluate((element) => getComputedStyle(element).borderTopColor)
    await skill.hover()
    await expect(skill).not.toHaveCSS('border-top-color', border)
    await expect(skill).toHaveCSS('translate', 'none')
    await expect(skill.locator('svg')).toHaveCSS('rotate', 'none')
    const project = page.getByRole('button', { name: /Traffic Sign Classifier/ })
    await project.hover()
    await expect(project.getByText('Traffic Sign Classifier')).toHaveCSS('translate', 'none')

    await page.goto('/projects/')
    await expect(page.locator('.map-sweep')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.map-node[aria-pressed="true"]')).toBeVisible()
  })

  test('keeps the 3D stage aligned with its panel as the layout resizes', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#projects')
    await page.getByRole('button', { name: /Traffic Sign Classifier/ }).click()
    const viewer = page.locator('.core-viewer')
    await expect(viewer).toBeVisible()

    for (const width of [1440, 1100, 820, 390]) {
      await page.setViewportSize({ width, height: 900 })
      const gaps = await viewer.evaluate((panel) => {
        const stage = panel.querySelector('.core-stage')!.getBoundingClientRect()
        const bounds = panel.getBoundingClientRect()
        const canvas = panel.querySelector('canvas')!.getBoundingClientRect()
        return [stage.left - bounds.left, bounds.right - stage.right, stage.left - canvas.left, stage.right - canvas.right]
      })
      expect(gaps).toEqual([1, 1, 0, 0])
    }
  })
})
