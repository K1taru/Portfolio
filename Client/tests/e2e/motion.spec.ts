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

    await page.goto('/contact/')
    const channel = page.getByRole('link', { name: /Explore my GitHub/ })
    const border = await channel.evaluate((element) => getComputedStyle(element).borderTopColor)
    await channel.hover()
    await expect(channel).not.toHaveCSS('border-top-color', border)
    await expect(channel).toHaveCSS('translate', '0px -2px')
    await page.mouse.move(0, 0)
    await expect(channel).toHaveCSS('translate', 'none')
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

    await page.goto('/projects/')
    await expect(page.locator('.map-sweep')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('.map-node[aria-pressed="true"]')).toBeVisible()
  })
})
