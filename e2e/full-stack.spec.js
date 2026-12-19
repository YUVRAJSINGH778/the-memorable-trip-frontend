import { test, expect, completeWizard, submitWizard, TRAVELLER } from './support';

// Runs only with E2E_FULL_STACK=1, against a backend that uses a temporary database.
// The sign-in test also needs E2E_STAFF_EMAIL and E2E_STAFF_PASSWORD of a test account there.
test.describe.configure({ mode: 'serial' });

let reference;

test('an enquiry whose reply is lost is saved once', async ({ page }) => {
  const replies = [];
  await page.route('**/api/public/enquiries', async (route) => {
    const reply = await route.fetch();
    replies.push({ status: reply.status(), body: await reply.json() });
    // The backend has saved the first one, but the browser never hears about it
    return replies.length === 1 ? route.abort() : route.fulfill({ response: reply });
  });
  await completeWizard(page, { requests: 'Full-stack test' });
  await submitWizard(page);
  await expect(page.getByRole('alert')).toContainText('has not been sent');
  await page.getByRole('alert').getByRole('button', { name: 'Try Again' }).click();

  await expect(page.getByText('Your Journey Plan Is In Motion!')).toBeVisible();
  expect(replies.map((r) => r.status)).toEqual([201, 200]);
  expect(replies[1].body).toEqual(replies[0].body);
  reference = replies[0].body.reference;
  await expect(page.getByText(`#${reference}`, { exact: true })).toBeVisible();
});

test('pages use the content from the database', async ({ page }) => {
  const replies = Promise.all(['site', 'destinations'].map((name) => page.waitForResponse(`**/api/public/${name}`)));
  await page.goto('/destinations');
  for (const reply of await replies) expect(reply.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 2, name: 'Meghalaya' })).toBeVisible();
});

test('staff sign in, see the enquiry and change its status', async ({ page, request }) => {
  const { E2E_STAFF_EMAIL: email, E2E_STAFF_PASSWORD: password } = process.env;
  test.skip(!email || !password, 'No test account given');
  await page.goto('/admin/login');
  await page.locator('input[type=email]').fill(email);
  await page.locator('input[type=password]').fill(password);
  await page.locator('button[type=submit]').click();
  await expect(page).toHaveURL('/admin/dashboard');

  await page.goto('/admin/enquiries');
  await page.getByPlaceholder(/Search by name/).fill(reference);
  await page.keyboard.press('Enter');
  const row = page.getByRole('row').filter({ hasText: reference });
  await expect(row).toContainText(TRAVELLER.name);
  const saved = page.waitForResponse((r) => r.url().endsWith('/status') && r.request().method() === 'PATCH');
  await row.getByRole('combobox').selectOption('CONTACTED');
  expect((await saved).status()).toBe(200);
  await page.reload();
  await expect(page.getByRole('row').filter({ hasText: reference }).getByRole('combobox')).toHaveValue('CONTACTED');

  // Signing out also ends the login on the server
  const token = await page.evaluate(() => localStorage.getItem('tmt_admin_token'));
  const ended = page.waitForResponse('**/api/auth/logout');
  await page.getByRole('button', { name: /sign out|log ?out/i }).first().click();
  expect((await ended).status()).toBe(204);
  expect((await request.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })).status()).toBe(401);
});
