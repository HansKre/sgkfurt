import { expect, test } from '@playwright/test'

test('shows validation errors for an empty submission', async ({ page }) => {
  await page.goto('/mitmachen')
  await page.getByRole('button', { name: 'Absenden' }).click()
  await expect(page.getByText('Bitte gib deinen Namen an.')).toBeVisible()
  await expect(page.getByText('Bitte stimme der Datenverarbeitung zu.')).toBeVisible()
})

test('preselects the request type from the url', async ({ page }) => {
  await page.goto('/mitmachen?anliegen=schnuppersegeln')
  await expect(page.getByLabel('Anliegen')).toHaveValue('schnuppersegeln')
  await expect(page.getByTestId('membership-fields')).toBeHidden()
})

test('sends a question successfully', async ({ page }) => {
  await page.goto('/mitmachen')
  await page.getByLabel('Anliegen').selectOption('frage')
  await page.getByLabel('Name').fill('Erika Muster')
  await page.getByLabel('E-Mail').fill('erika@example.org')
  await page.getByLabel('Nachricht').fill('Wann ist das nächste Schnuppersegeln?')
  await page.getByLabel(/Ich bin einverstanden/).check()
  // Spam-Schutz: Mindest-Ausfüllzeit
  await page.waitForTimeout(3100)
  await page.getByRole('button', { name: 'Absenden' }).click()
  await expect(page.getByText('Danke für deine Nachricht!')).toBeVisible()
})
