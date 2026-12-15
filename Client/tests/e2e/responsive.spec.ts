import { expect, test, type Page } from '@playwright/test'

async function expectPageFits(page: Page) {
  await page.evaluate(async () => { await document.fonts.ready })
  await expect.poll(() => page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth - root.clientWidth
  }), { message: 'No horizontal page overflow' }).toBeLessThanOrEqual(1)
}

const touchScreens = {
  phone: { width: 390, height: 844 },
  tablet: { width: 768, height: 1024 },
  landscape: { width: 844, height: 390 },
}

test.describe('responsive', { tag: '@responsive' }, () => {
  for (const [screen, viewport] of Object.entries(touchScreens)) {
    test.describe(screen, () => {
      test.use({
        viewport,
        hasTouch: true,
        // Firefox supports touch and viewport sizing without mobile emulation.
        isMobile: async ({ browserName }, provide) => provide(browserName !== 'firefox'),
      })

      test('navigate and filter projects by touch', async ({ page }) => {
        await page.goto('/')
        const nav = page.getByRole('navigation', { name: 'Main navigation' })
        const projects = nav.getByRole('link', { name: 'Projects', exact: true })
        await expect(projects).toBeInViewport({ ratio: 1 })
        await expectPageFits(page)
        await projects.tap()
        await expect(page).toHaveURL('/projects/')
        const applications = page.getByRole('button', { name: 'Applications', exact: true })
        await applications.tap()
        await expect(applications).toHaveAttribute('aria-pressed', 'true')
        await expect(page.getByRole('link', { name: 'Explore project Raspy Monitor' })).toHaveCount(0)
        await expectPageFits(page)
        await page.getByRole('link', { name: 'Explore project MDSystem' }).tap()
        await expect(page.getByRole('heading', { level: 1, name: 'MDSystem' })).toBeVisible()
        await expectPageFits(page)
      })
    })
  }

  test('navigation reflows at 46rem without obscuring links', async ({ page }) => {
    await page.goto('/contact/')
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    const links = nav.getByRole('list').getByRole('link')
    await expect(links).toHaveCount(6)
    for (const width of [735, 736, 737]) {
      await page.setViewportSize({ width, height: 800 })
      await expectPageFits(page)
      await expect.poll(() => links.evaluateAll(items =>
        new Set(items.map(link => Math.round(link.getBoundingClientRect().top))).size,
      )).toBe(width <= 736 ? 2 : 1)
      for (const link of await links.all()) {
        await expect(link).toBeInViewport({ ratio: 1 })
        await link.click({ trial: true })
      }
    }
  })

  test('project selection survives the 64rem picker change and keyboard input', async ({ page }) => {
    await page.setViewportSize({ width: 1023, height: 800 })
    await page.goto('/#projects')
    const picker = page.getByRole('combobox', { name: 'Choose a project' })
    const buttons = page.getByRole('group', { name: 'Project previews' })
    await expect(buttons).toBeHidden()
    await picker.selectOption('mdsystem')
    await expect(page.getByRole('article', { name: 'MDSystem' })).toBeVisible()
    await expectPageFits(page)
    for (const width of [1024, 1025]) {
      await page.setViewportSize({ width, height: 800 })
      await expect(picker).toBeHidden()
      await expect(buttons.getByRole('button', { name: /MDSystem/ })).toHaveAttribute('aria-pressed', 'true')
      await expectPageFits(page)
    }
    await buttons.getByRole('button', { name: /Raspy Monitor/ }).press('Enter')
    await expect(page.getByRole('article', { name: 'Raspy Monitor' })).toBeVisible()
    await page.setViewportSize({ width: 1023, height: 800 })
    await expect(picker).toHaveValue('raspy-monitor')
  })
})
