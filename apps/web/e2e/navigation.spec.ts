import { expect, test } from '@playwright/test'

test('home shows hero, lake status and upcoming events', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('hero')).toBeVisible()
  await expect(page.getByTestId('season-status')).toBeVisible()
  await expect(page.getByTestId('event-row').first()).toBeVisible()
})

test('desktop navigation reaches every main section', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop navigation only')
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' })
  for (const [label, path] of [
    ['Termine', '/termine'],
    ['Regatten', '/regatten'],
    ['Galerie', '/galerie'],
    ['Verein', '/verein'],
    ['Mitmachen', '/mitmachen'],
  ] as const) {
    await nav.getByRole('link', { name: label, exact: true }).click()
    await expect(page).toHaveURL(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  }
})

test('mobile menu opens and navigates', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile menu only')
  await page.goto('/')
  await page.getByRole('button', { name: 'Menü öffnen' }).click()
  await page.getByTestId('mobile-nav-panel').getByRole('link', { name: 'Jugend' }).click()
  await expect(page).toHaveURL('/jugend')
  await expect(page.getByTestId('mobile-nav-panel')).toBeHidden()
})

test('regatta list links to results board', async ({ page }) => {
  await page.goto('/regatten')
  await page.getByRole('link', { name: 'Absegeln 2025' }).click()
  await expect(page.getByTestId('results-board')).toBeVisible()
  await expect(page.getByTestId('result-row')).toHaveCount(5)
})

test('unknown pages return 404', async ({ page }) => {
  const response = await page.goto('/gibt-es-nicht')
  expect(response?.status()).toBe(404)
  await expect(page.getByTestId('not-found')).toBeVisible()
})
