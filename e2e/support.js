import { test as base, expect } from '@playwright/test';

/** Blocks every other website, so a test can never contact WhatsApp or send a real message. */
export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route((url) => url.hostname !== 'localhost', (route) =>
      route.request().url().startsWith('https://wa.me/')
        ? route.fulfill({ contentType: 'text/html', body: 'WhatsApp is blocked in tests' })
        : route.abort());
    await use(context);
  },
});

export { expect };

/** Answers enquiry submissions with the given replies in order; the last one repeats. */
export const enquiryReplies = async (page, ...replies) => {
  const received = [];
  received.keys = [];
  await page.route('**/api/public/enquiries', async (route) => {
    received.push(route.request().postDataJSON());
    received.keys.push(route.request().headers()['idempotency-key']);
    const reply = replies[Math.min(received.length, replies.length) - 1];
    if (reply === 'connection lost') return route.abort();
    if (reply.delay) await new Promise((resolve) => setTimeout(resolve, reply.delay));
    return route.fulfill({ status: reply.status, json: reply.json ?? {} });
  });
  return received;
};

export const SAVED = { status: 201, json: { id: 1, reference: 'TMT-123456' } };
export const NO_BACKEND = { status: 405 };

export const TRAVELLER = { name: 'Test Traveller', email: 'traveller@example.test', phone: '+91 90000 00000' };

/** The page glides to each new step. Like a person, wait until it stands still before clicking. */
const standsStill = (page) => page.waitForFunction(() => new Promise((resolve) => {
  const before = window.scrollY;
  setTimeout(() => resolve(window.scrollY === before), 150);
}));

/** Completes the trip planner up to, but not including, the final submit. */
export const completeWizard = async (page, { requests = 'Vegetarian food & slow pace #1', path = '/plan-trip?dest=assam-guwahati', destination, email = TRAVELLER.email } = {}) => {
  await page.goto(path);
  if (destination) await page.getByRole('button', { name: destination }).click();
  let step = 1;
  const next = async () => {
    await standsStill(page);
    await page.getByRole('button', { name: 'Next' }).click();
    step += 1;
    await expect(page.getByText(`Step ${step} of 6`)).toBeVisible();
  };
  await page.getByPlaceholder(/Guwahati \(GAU\)/).fill('Delhi');
  await next();
  await page.getByRole('button', { name: 'Flexible in Month' }).click();
  await page.getByPlaceholder(/November 2026/).fill('March 2027');
  await next();
  await next();
  await next();
  await page.getByRole('button', { name: 'Slow Travel' }).click();
  await page.getByPlaceholder(/Prefer relaxed pace/).fill(requests);
  await next();
  await page.getByPlaceholder('e.g. Ananya Sharma').fill(TRAVELLER.name);
  await page.getByPlaceholder('name@example.com').fill(email);
  await page.getByPlaceholder('+91 98765 43210').fill(TRAVELLER.phone);
  await page.getByRole('checkbox').check();
};

export const submitWizard = (page) => page.getByRole('button', { name: 'Submit Custom Trip Enquiry' }).click();
