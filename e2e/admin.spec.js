import { readdirSync, readFileSync } from 'node:fs';
import { test, expect } from './support';

// Staff use the separate admin panel. The public website must not contain anything of it.
for (const address of ['/admin', '/admin/login', '/admin/enquiries']) {
  test(`${address} is an ordinary unknown page`, async ({ page }) => {
    const requests = [];
    page.on('request', (r) => r.url().match(/\/api\/(auth|admin)\//) && requests.push(r.url()));
    await page.goto(address);
    await expect(page.getByRole('heading', { name: /not found/i })).toBeVisible();
    await expect(page.locator('input[type=password]')).toHaveCount(0);
    expect(requests).toEqual([]);
  });
}

test('the published files contain no staff pages, addresses or logins', () => {
  const files = readdirSync('dist/assets').filter((f) => f.endsWith('.js'));
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    const code = readFileSync(`dist/assets/${file}`, 'utf8');
    expect(code, file).not.toMatch(/api\/admin|api\/auth|tmt_admin_token|Agency Portal|Bearer /);
  }
});
