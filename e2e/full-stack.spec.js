import { test, expect, completeWizard, submitWizard } from './support';

// Runs only with E2E_FULL_STACK=1, against a backend that uses a temporary database
test('the website saves an enquiry in the real backend', async ({ page }) => {
  await completeWizard(page, { requests: 'Full-stack test' });
  const reply = page.waitForResponse('**/api/public/enquiries');
  await submitWizard(page);

  const saved = await (await reply).json();
  expect(saved.id).toBeGreaterThan(0);
  await expect(page.getByText(`#${saved.reference}`, { exact: true })).toBeVisible();

  // Destinations come from the API here, not from the built-in copy
  const content = page.waitForResponse('**/api/public/destinations');
  await page.goto('/destinations');
  expect((await content).status()).toBe(200);
  await expect(page.getByRole('heading', { level: 2, name: 'Meghalaya' })).toBeVisible();
});
