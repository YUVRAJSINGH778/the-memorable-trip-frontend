import { test, expect, completeWizard, submitWizard } from './support';

// Runs only with E2E_FULL_STACK=1, against a backend that uses a temporary database.
// Staff pages are tested in the admin-panel project.
test.describe.configure({ mode: 'serial' });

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
  await expect(page.getByText(`#${replies[0].body.reference}`, { exact: true })).toBeVisible();
});

const ENTRANCES = [
  { form: 'trip planner', path: '/plan-trip', destination: /^Sikkim/ },
  { form: 'destination page', path: '/plan-trip?dest=meghalaya' },
  { form: 'package', path: '/plan-trip?itinerary=5-day-meghalaya-wonder', destination: /^Meghalaya/ },
];

for (const { form, path, destination } of ENTRANCES) {
  test(`an enquiry from the ${form} is saved once, also after a double click`, async ({ page }) => {
    const sent = [];
    page.on('request', (request) => request.url().endsWith('/api/public/enquiries') && request.method() === 'POST' && sent.push(request));
    await completeWizard(page, { path, destination, email: `${form.replace(/ /g, '-')}-${Date.now()}@example.test` });
    const saved = page.waitForResponse((r) => r.url().endsWith('/api/public/enquiries') && r.request().method() === 'POST');
    await page.getByRole('button', { name: 'Submit Custom Trip Enquiry' }).dblclick();
    const reply = await saved;
    expect(reply.status()).toBe(201);
    await expect(page.getByText(`#${(await reply.json()).reference}`, { exact: true })).toBeVisible();
    expect(sent).toHaveLength(1);
    expect(sent[0].postDataJSON().sourcePage).toBe(path);
    if (process.env.VITE_API_BASE_URL) expect(sent[0].url()).toBe(`${process.env.VITE_API_BASE_URL}/api/public/enquiries`);
  });
}

test('a message from the contact page is saved', async ({ page }) => {
  await page.goto('/contact');
  await page.getByPlaceholder('e.g. Priya Roy').fill('Contact Traveller');
  await page.getByPlaceholder('name@example.com').fill(`contact-${Date.now()}@example.test`);
  await page.locator('form textarea').fill('Full-stack test');
  const saved = page.waitForResponse((r) => r.url().endsWith('/api/public/enquiries') && r.request().method() === 'POST');
  await page.locator('form button[type=submit]').click();
  const reply = await saved;
  expect(reply.status()).toBe(201);
  await expect(page.getByText('Message Received')).toBeVisible();
  await expect(page.getByText(`#${(await reply.json()).reference}`)).toBeVisible();
});

test('pages use the content from the database', async ({ page }) => {
  const replies = Promise.all(['site', 'destinations'].map((name) => page.waitForResponse(`**/api/public/${name}`)));
  await page.goto('/destinations');
  for (const reply of await replies) expect(reply.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 2, name: 'Meghalaya' })).toBeVisible();
});
