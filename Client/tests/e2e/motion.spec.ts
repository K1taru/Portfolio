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
    await expect(channel.locator('.direction-icon')).toHaveCSS('translate', '3px -3px')
    await page.mouse.move(0, 0)
    await expect(channel.locator('.direction-icon')).toHaveCSS('translate', 'none')
    await channel.press('Tab')
    await page.keyboard.press('Shift+Tab')
    await expect(channel).toBeFocused()
    await expect(channel).toHaveCSS('outline-style', 'solid')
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
