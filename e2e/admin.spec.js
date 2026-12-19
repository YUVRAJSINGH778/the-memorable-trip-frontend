import { test, expect } from './support';

const STAFF = { id: 1, name: 'Test Staff', email: 'owner@example.test', role: 'ROLE_ADMIN' };

const signedIn = async (page) => {
  await page.addInitScript(() => localStorage.setItem('tmt_admin_token', 'test-token'));
  await page.route('**/api/auth/me', (route) => route.fulfill({ json: STAFF }));
};

for (const address of ['/admin', '/admin/dashboard', '/admin/enquiries', '/admin/content']) {
  test(`${address} asks visitors to sign in`, async ({ page }) => {
    await page.goto(address);
    await expect(page).toHaveURL('/admin/login');
  });
}

test('an expired login is refused', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('tmt_admin_token', 'expired'));
  await page.route('**/api/auth/me', (route) => route.fulfill({ status: 403 }));
  await page.goto('/admin/enquiries');
  await expect(page).toHaveURL('/admin/login');
});

test('a wrong password shows an error and no access', async ({ page }) => {
  await page.route('**/api/auth/login', (route) =>
    route.fulfill({ status: 401, json: { message: 'Invalid email or password credentials provided' } }));
  await page.goto('/admin/login');
  await page.locator('input[type=email]').fill('someone@example.test');
  await page.locator('input[type=password]').fill('wrong-password');
  await page.locator('button[type=submit]').click();
  await expect(page.getByText('Invalid email or password credentials provided')).toBeVisible();
  await expect(page).toHaveURL('/admin/login');
});

test('the enquiry list reports a server failure and recovers on retry', async ({ page }) => {
  await signedIn(page);
  let working = false;
  await page.route('**/api/admin/enquiries?*', (route) => route.fulfill(working
    ? { json: { content: [{ id: 1, reference: 'TMT-654321', customerName: 'Stored Customer', status: 'NEW', preferredDestinations: 'sikkim' }] } }
    : { status: 500, json: { message: 'An unexpected server error occurred.' } }));
  await page.route('**/api/admin/enquiries', (route) => route.fallback({ url: `${route.request().url()}?` }));
  await page.goto('/admin/enquiries');
  await expect(page.getByRole('alert')).toContainText('Enquiries could not be loaded');

  working = true;
  await page.getByRole('alert').getByRole('button', { name: 'Try Again' }).click();
  await expect(page.getByText('Stored Customer')).toBeVisible();
  await expect(page.getByRole('alert')).toBeHidden();
});
