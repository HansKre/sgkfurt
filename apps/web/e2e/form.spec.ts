import { expect, test } from '@playwright/test'

test('shows validation errors for an empty submission', async ({ page }) => {
  await page.goto('/verein#anfrage')
  await expect(page.getByRole('heading', { name: 'Anfrage & Mitgliedsantrag' })).toHaveCount(1)
  await expect(page.getByLabel('Mobiltelefon')).toBeVisible()
  await page.getByRole('button', { name: 'Absenden' }).click()
  await expect(page.getByText('Bitte gib deinen Namen an.')).toBeVisible()
  await expect(page.getByText('Bitte stimme der Datenverarbeitung zu.')).toBeVisible()
})

test('preselects the request type from the url', async ({ page }) => {
  await page.goto('/verein?anliegen=schnuppersegeln#anfrage')
  await expect(page.getByLabel('Anliegen')).toHaveValue('schnuppersegeln')
  await expect(page.getByTestId('membership-fields')).toBeHidden()
})

test('sends a question successfully', async ({ page }) => {
  await page.goto('/verein#anfrage')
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

test('sends a membership request with birth date and address', async ({ page }) => {
  await page.goto('/verein#anfrage')
  await page.getByLabel('Name').fill('Erika Muster')
  await page.getByLabel('E-Mail').fill('erika@example.org')
  await page.getByLabel('Art der Mitgliedschaft').selectOption('ordentlich')
  await page.getByRole('button', { name: 'Datum im Kalender wählen' }).click()
  const picker = page.getByRole('dialog', { name: 'Geburtsdatum wählen' })
  await picker.getByRole('combobox').nth(1).selectOption('2010')
  await picker.getByRole('combobox').nth(0).selectOption({ label: 'März' })
  await picker.getByRole('button', { name: 'Freitag, 5. März 2010' }).click()
  await expect(page.getByLabel('Geburtsdatum')).toHaveValue('05.03.2010')
  await page.getByLabel('Straße und Hausnummer').fill('Seestraße 1')
  await page.getByLabel('PLZ').fill('72138')
  await page.getByLabel('Ort').fill('Kirchentellinsfurt')
  await page.getByLabel(/Ich bin einverstanden/).check()
  await page.waitForTimeout(3100)
  await page.getByRole('button', { name: 'Absenden' }).click()
  await expect(page.getByText('Danke für deine Nachricht!')).toBeVisible()
})
