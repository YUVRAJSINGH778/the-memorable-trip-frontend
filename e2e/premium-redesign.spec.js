import { test, expect } from './support';

test.beforeEach(({ page }) => page.route('**/api/**', (route) => route.abort()));

test('quick planner passes the destination into the original enquiry route', async ({ page }) => {
  await page.goto('/');
  const destination = page.getByLabel('Destination', { exact: true });
  await expect(destination).toBeVisible();
  await destination.selectOption('meghalaya');
  await page.getByRole('link', { name: 'Continue to trip planner' }).click();
  await expect(page).toHaveURL(/\/plan-trip\?dest=meghalaya$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Plan Your Custom Northeast Journey');
});

test('destination search retains destination URLs and can be reset', async ({ page }) => {
  await page.goto('/destinations');
  const search = page.getByRole('searchbox', { name: 'Find a destination' });
  await search.fill('sikkim');
  await expect(page.getByRole('search', { name: 'Search destinations' }).getByRole('status')).toHaveText('1 destination found');
  await expect(page.getByRole('link', { name: 'View Sikkim destination' })).toHaveAttribute('href', '/destinations/sikkim');
  await search.fill('not-a-destination');
  await expect(page.getByText('No destinations match your search.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page.getByRole('search', { name: 'Search destinations' }).getByRole('status')).toHaveText('3 destinations found');
});

test('skip link, visible keyboard focus and reduced motion are available', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute('href', '#main-content');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const selector = page.getByLabel('Destination', { exact: true });
  await selector.focus();
  expect(await selector.evaluate(el => getComputedStyle(el).outlineStyle)).not.toBe('none');
  expect(await page.locator('.expedition-primary').evaluate(el => parseFloat(getComputedStyle(el).transitionDuration))).toBeLessThan(0.001);
});
