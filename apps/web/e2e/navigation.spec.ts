import { expect, test } from '@playwright/test'

test('home shows hero without Mitmachen button, lake status and upcoming events', async ({
  page,
}) => {
  await page.goto('/')
  const hero = page.getByTestId('hero')
  await expect(hero).toBeVisible()
  await expect(hero.getByRole('link', { name: 'Mitmachen' })).toBeHidden()
  await expect(hero.getByRole('link', { name: 'Termine' })).toBeVisible()
  await expect(page.getByTestId('season-status')).toBeVisible()
  await expect(page.getByTestId('event-row').first()).toBeVisible()
})

test('desktop navigation shows exact order and reaches every main section', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'desktop navigation only')
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' })
  const items = [
    ['Neuigkeiten', '/neuigkeiten'],
    ['Termine', '/termine'],
    ['Verein', '/verein'],
    ['Vereinsboote', '/vereinsboote'],
    ['Jugend', '/jugend'],
    ['Regatten', '/regatten'],
    ['Galerie', '/galerie'],
  ] as const

  await expect(nav.getByRole('link')).toHaveText(items.map(([label]) => label))
  await expect(nav.getByRole('link', { name: 'Mitmachen' })).toBeHidden()

  for (const [label, path] of items) {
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

test('vereinsboote page lists boats and general downloads without Aufbauanleitungen', async ({
  page,
}) => {
  await page.goto('/vereinsboote')
  await expect(page.getByTestId('boats-page')).toBeVisible()
  await expect(page.getByTestId('boat-item').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Downloads' })).toBeVisible()
  await expect(page.getByText(/Aufbauanleitungen/i)).toBeHidden()
})

test('removed /mitmachen route returns 404', async ({ page }) => {
  const response = await page.goto('/mitmachen')
  expect(response?.status()).toBe(404)
  await expect(page.getByTestId('not-found')).toBeVisible()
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
