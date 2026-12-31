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
  expect(await page.locator('.coast-search-button').evaluate(el => parseFloat(getComputedStyle(el).transitionDuration))).toBeLessThan(0.001);
});

test('travel month and guest count are carried to enquiry wizard', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Destination', { exact: true }).selectOption('meghalaya');
  await page.getByLabel('Travel month (optional)').fill('2027-03');
  await page.getByRole('button', { name: 'Add adult' }).click();
  await page.getByRole('link', { name: 'Continue to trip planner' }).click();
  await expect(page).toHaveURL(/dest=meghalaya&month=2027-03&adults=3$/);
  await page.getByPlaceholder(/Guwahati \(GAU\)/).fill('Delhi');
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByPlaceholder(/November 2026/)).toHaveValue('March 2027');
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByText('Step 3 of 6')).toBeVisible();
  await expect(page.getByText('3', { exact: true }).first()).toBeVisible();
});

test('the local destination filter shows the matching real itinerary', async ({ page }) => {
  await page.goto('/');
  const filter = page.getByRole('complementary', { name: 'Filter itineraries' });
  await filter.getByRole('button', { name: 'Sikkim', exact: true }).click();
  await expect(page.locator('.coast-package')).toHaveCount(1);
  await expect(page.locator('.coast-package h3')).toContainText('Sikkim');
  await filter.getByRole('button', { name: 'All journeys', exact: true }).click();
  await expect(page.locator('.coast-package')).toHaveCount(3);
});

test('the scenic gallery changes the photograph, location and attribution without navigating', async ({ page }) => {
  await page.goto('/');
  const gallery = page.getByRole('group', { name: 'Destination photo gallery' });
  await expect(gallery).toContainText('Gurudongmar Lake');
  await expect(page.locator('.coast-hero img')).toHaveAttribute('src', /sikkim\.jpg$/);
  await gallery.getByRole('button', { name: 'Next destination photo' }).click();
  await expect(gallery).toContainText('Nohkalikai Falls');
  await expect(page.locator('.coast-hero img')).toHaveAttribute('src', /nohkalikai\.jpg$/);
  await expect(page.locator('.coast-hero').getByRole('link', { name: 'Rupak Sarkar' })).toBeVisible();
  await gallery.getByRole('button', { name: 'Previous destination photo' }).click();
  await expect(gallery).toContainText('Gurudongmar Lake');
  expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
});

test('the planner shows relevant photos for the pre-selected destination and changes with selection', async ({ page }) => {
  await page.goto('/plan-trip?dest=meghalaya');
  const gallery = page.getByRole('region', {name:'Selected destination photos'});
  await expect(gallery.getByRole('heading', {name:'Meghalaya in pictures'})).toBeVisible();
  await expect(gallery.locator('figure')).toHaveCount(7);
  await expect(gallery.getByText('Umngot River · Dawki', {exact:true})).toBeVisible();
  await page.getByRole('button', {name:/^Meghalaya/}).click();
  await page.getByRole('button', {name:/^Sikkim/}).click();
  await expect(gallery.getByRole('heading', {name:'Sikkim in pictures'})).toBeVisible();
  await expect(gallery.locator('figure')).toHaveCount(4);
  await expect(gallery.getByText('Gurudongmar Lake · North Sikkim',{exact:true})).toBeVisible();
});
