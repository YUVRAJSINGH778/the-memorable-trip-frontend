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

test('pages use the content from the database', async ({ page }) => {
  const replies = Promise.all(['site', 'destinations'].map((name) => page.waitForResponse(`**/api/public/${name}`)));
  await page.goto('/destinations');
  for (const reply of await replies) expect(reply.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 2, name: 'Meghalaya' })).toBeVisible();
});
