import { expect, test } from '@playwright/test'

test('browse projects by domain and open a technical note', { tag: '@desktop' }, async ({ page }) => {
  await page.goto('/')
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  const projects = navigation.getByRole('link', { name: 'Projects', exact: true })
  await projects.click()
  await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible()
  await expect(projects).toHaveAttribute('aria-current', 'page')

  const applications = page.getByRole('button', { name: 'Applications', exact: true })
  const infrastructureProject = page.getByRole('link', { name: 'Explore project Raspy Monitor' })
  await expect(infrastructureProject).toBeVisible()
  await applications.click()
  await expect(page).toHaveURL('/projects/?domain=applications')
  await expect(applications).toHaveAttribute('aria-pressed', 'true')
  await expect(infrastructureProject).toHaveCount(0)

  await page.getByRole('link', { name: 'Explore project MDSystem' }).click()
  await expect(page).toHaveURL('/projects/mdsystem/')
  await expect(page.getByRole('heading', { level: 1, name: 'MDSystem' })).toBeVisible()

  await page.getByRole('link', { name: 'MDS-Chatbot subsystem' }).click()
  await expect(page).toHaveURL('/projects/mdsystem/docs/chatbot/')
  const reload = await page.reload()
  expect(reload?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1, name: 'MDS-Chatbot subsystem' })).toBeVisible()

  await page.getByRole('link', { name: 'Back to MDSystem' }).click()
  await expect(page).toHaveURL('/projects/mdsystem/#technical-notes')
  await expect(page.getByRole('heading', { name: 'Technical notes' })).toBeVisible()
})

test('find contact details from the main navigation', { tag: '@desktop' }, async ({ page }) => {
  await page.goto('/')
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  const contact = navigation.getByRole('link', { name: 'Contact', exact: true })
  await contact.click()

  await expect(page).toHaveURL('/contact/')
  await expect(contact).toHaveAttribute('aria-current', 'page')
  await expect(page.getByRole('link', { name: 'Write an email' })).toHaveAttribute('href', /^mailto:[^@]+@[^@]+$/)
  await expect(page.getByRole('link', { name: /Explore my GitHub/ })).toHaveAttribute('href', 'https://github.com/K1taru')
})

test('open project case studies and Contact from their headings', async ({ page }) => {
  await page.goto('/#projects')
  await page.locator('#preview-title').getByRole('link', { name: 'AyuDirect' }).click()
  await expect(page).toHaveURL('/projects/ayudirect/')

  await page.goto('/projects/')
  await page.locator('#project-map-details').getByRole('link', { name: 'AyuDirect' }).click()
  await expect(page).toHaveURL('/projects/ayudirect/')

  await page.goto('/projects/')
  await page.getByRole('heading', { level: 2, name: 'MDSystem' }).getByRole('link').click()
  await expect(page).toHaveURL('/projects/mdsystem/')

  await page.goto('/#contact')
  await page.getByRole('link', { name: 'Let’s talk.' }).click()
  await expect(page).toHaveURL('/contact/')
})

test('open certificates from the Home title and Certifications thumbnail', async ({ page }) => {
  await page.goto('/#certifications')
  const title = page.getByRole('heading', { name: /^Python Django/ }).getByRole('link')
  await title.press('Enter')
  const dialog = page.getByRole('dialog', { name: /^Python Django/ })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(title).toBeFocused()

  await page.goto('/certifications/')
  await expect(page.getByRole('link', { name: /^View certificate/ })).toHaveCount(0)
  const thumbnail = page.getByRole('link', { name: /^Enlarge certificate for Python Django/ })
  await thumbnail.click()
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: /^Close Python Django/ }).click()
  await expect(thumbnail).toBeFocused()
})

test('recover from an unknown project URL', { tag: '@desktop' }, async ({ page }) => {
  const response = await page.goto('/projects/unknown-playwright-project/')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()

  await page.getByRole('link', { name: 'Browse projects' }).click()
  await expect(page).toHaveURL('/projects/')
  await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible()
})
