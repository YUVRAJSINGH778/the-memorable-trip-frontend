import { test, expect } from './support';

const PAGES = {
  '/': 'Discover Northeast India.',
  '/destinations': 'Northeast India Destinations',
  '/destinations/meghalaya': 'Meghalaya',
  '/destinations/assam-guwahati': 'Assam Travel Guide',
  '/destinations/sikkim': 'Sikkim',
  '/itineraries': 'Northeast India Itineraries',
  '/itineraries/5-day-meghalaya-wonder': '5-Day Meghalaya',
  '/itineraries/6-day-assam-meghalaya-harmony': '6-Day Assam',
  '/itineraries/7-day-sikkim-himalayan-grandeur': '7-Day Sikkim',
  '/trips': 'Northeast India Trip Ideas',
  '/trips/meghalaya-with-parents': 'Meghalaya Trip With Parents',
  '/trips/meghalaya-trip-cost': 'Meghalaya Trip Cost',
  '/trips/assam-meghalaya-7-days': 'Assam and Meghalaya in 7 Days',
  '/trips/north-sikkim-itinerary-7-days': 'North Sikkim Itinerary for 7 Days',
  '/trips/meghalaya-4-days': 'Meghalaya Itinerary for 4 Days',
  '/trips/meghalaya-with-friends': 'Meghalaya Trip With Friends',
  '/trips/no-such-trip': 'Path Not Found',
  '/plan-trip': 'Plan Your Custom Northeast Journey',
  '/about': 'Private Trips in Northeast India',
  '/contact': 'Connect With Our Northeast Travel Specialists',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms of Service',
  '/no-such-page': 'Path Not Found',
};

// The site's own content must appear even when no backend is available
test.beforeEach(({ page }) => page.route('**/api/**', (route) => route.abort()));

for (const [address, heading] of Object.entries(PAGES)) {
  test(`${address} displays correctly`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(address);

    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.locator('body')).not.toContainText(/TravelTriangle|Owner Verification|Memories From Our Travelers/);
    expect(errors).toEqual([]);
  });
}

test('nothing sticks out of the page on small laptops and tablets', async ({ page }) => {
  await page.goto('/');
  for (const width of [768, 1024, 1100, 1180, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width} pixels`).toBeLessThanOrEqual(width);
  }
});

test('the main menu opens each page at the top', async ({ page }) => {
  await page.goto('/');
  for (const [name, path] of [['Destinations', '/destinations'], ['Sample Itineraries', '/itineraries'], ['About Us', '/about'], ['Contact', '/contact']]) {
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
    const openMenu = page.getByRole('button', { name: 'Open main menu' });
    if (await openMenu.isVisible()) await openMenu.click();
    await page.locator('header').getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
  await page.goBack();
  await expect(page).toHaveURL('/about');
});

test('modern browsers receive WebP photos and every photo is credited', async ({ page }) => {
  await page.goto('/destinations');
  const photos = page.locator('main img');
  await expect(photos).toHaveCount(3);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img) => img.currentSrc)).toContain('.webp');
  }

  const credits = page.locator('footer details');
  await credits.getByText('Photo credits').click();
  await expect(credits.getByRole('listitem')).toHaveCount(17);
  await expect(credits.getByRole('link', { name: 'CC BY-SA 4.0' })).toHaveCount(15);
});

test('destination pages answer planning questions and lead to an enquiry', async ({ page }) => {
  await page.goto('/destinations/meghalaya');
  await expect(page.getByRole('heading', { level: 2, name: 'How many days do you need in Meghalaya?' })).toBeVisible();
  const question = page.getByRole('button', { name: 'When is the water at Dawki river clearest?' });
  await expect(question).toHaveAttribute('aria-expanded', 'false');
  await question.click();
  await expect(page.getByText(/Usually from November to April/)).toBeVisible();
  await page.getByRole('link', { name: 'Plan my Meghalaya trip' }).click();
  await expect(page).toHaveURL(/\/plan-trip\?dest=meghalaya$/);
});

for (const address of ['/destinations/assam-guwahati', '/destinations/sikkim', '/itineraries/6-day-assam-meghalaya-harmony', '/itineraries/7-day-sikkim-himalayan-grandeur']) {
  test(`${address} is travel information, not an offer`, async ({ page }) => {
    await page.goto(address);
    await expect(page.getByText('This page is for planning and is not an offer.')).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/get a quote|what your quotation can include|tour packages|custom itinerary for/i);
  });
}
