import { test, expect, enquiryReplies, completeWizard, submitWizard, SAVED, NO_BACKEND, TRAVELLER } from './support';

const failure = (page) => page.getByRole('alert');
const success = (page) => page.getByText('Your Journey Plan Is In Motion!');

test('a saved enquiry shows the reference from the backend', async ({ page }) => {
  const received = await enquiryReplies(page, SAVED);
  await completeWizard(page);
  await submitWizard(page);

  await expect(success(page)).toBeVisible();
  await expect(page.getByText('#TMT-123456', { exact: true })).toBeVisible();
  expect(received).toHaveLength(1);
  expect(received[0]).toMatchObject({
    customerName: TRAVELLER.name,
    email: TRAVELLER.email,
    phone: TRAVELLER.phone,
    preferredDestinations: 'assam',
    travelMonth: 'March 2027',
    specialRequests: 'Vegetarian food & slow pace #1',
    sourcePage: '/plan-trip?dest=assam-guwahati',
    consentGiven: true,
    website: '',
  });
});

for (const [name, reply] of [
  ['there is no backend', NO_BACKEND],
  ['the server fails', { status: 500 }],
  ['the connection drops', 'connection lost'],
  ['the reply has no reference', { status: 201 }],
]) {
  test(`no success is shown when ${name}`, async ({ page }) => {
    await enquiryReplies(page, reply);
    await completeWizard(page);
    await submitWizard(page);

    await expect(failure(page)).toContainText('has not been sent');
    await expect(failure(page)).toBeInViewport();
    await expect(success(page)).toBeHidden();
    await expect(page.getByText(/TMT-\d/)).toBeHidden();
    await expect(page.getByPlaceholder('e.g. Ananya Sharma')).toHaveValue(TRAVELLER.name);
  });
}

test('retrying after a failure sends the same details and then succeeds', async ({ page }) => {
  const received = await enquiryReplies(page, NO_BACKEND, SAVED);
  await completeWizard(page);
  await submitWizard(page);
  await failure(page).getByRole('button', { name: 'Try Again' }).click();

  await expect(success(page)).toBeVisible();
  expect(received).toHaveLength(2);
  expect(received[1]).toEqual(received[0]);
  // The same key lets the backend recognise the repeat
  expect(received.keys[0]).toMatch(/^[\w-]{20,}$/);
  expect(received.keys[1]).toBe(received.keys[0]);

  await page.goto('/plan-trip');
  await expect(page.getByText('Step 1 of 6')).toBeVisible();
});

test('a double click sends one enquiry', async ({ page }) => {
  const received = await enquiryReplies(page, { ...SAVED, delay: 400 });
  await completeWizard(page);
  await page.getByRole('button', { name: 'Submit Custom Trip Enquiry' }).dblclick();

  await expect(success(page)).toBeVisible();
  expect(received).toHaveLength(1);
});

test('an unsent enquiry survives a reload and can be discarded', async ({ page }) => {
  await enquiryReplies(page, NO_BACKEND);
  await completeWizard(page);
  await submitWizard(page);
  await expect(failure(page)).toBeVisible();

  await page.reload();
  await expect(page.getByText(/We kept your unsent enquiry/)).toBeVisible();
  await expect(page.getByPlaceholder('name@example.com')).toHaveValue(TRAVELLER.email);

  await page.getByRole('button', { name: 'Start a new enquiry' }).click();
  await expect(page.getByText('Step 1 of 6')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Step 1 of 6')).toBeVisible();
});

test('WhatsApp and Copy My Details carry the full enquiry', async ({ page, context, browserName }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await enquiryReplies(page, NO_BACKEND);
  await completeWizard(page);
  await submitWizard(page);

  const opened = context.waitForEvent('request', (request) => request.url().startsWith('https://wa.me/'));
  await failure(page).getByRole('link', { name: 'Send This Enquiry on WhatsApp' }).click();
  const url = new URL((await opened).url());
  const message = url.searchParams.get('text');
  expect(url.pathname).toBe('/917905780774');
  for (const text of [TRAVELLER.name, TRAVELLER.email, TRAVELLER.phone, 'March 2027', 'Vegetarian food & slow pace #1']) {
    expect(message).toContain(text);
  }

  await page.bringToFront();
  await failure(page).getByRole('button', { name: 'Copy My Details' }).click();
  await expect(failure(page).getByRole('button', { name: 'Details Copied' })).toBeVisible();

  // Paste into the contact form, as a customer would
  await page.goto('/contact');
  const box = page.locator('main textarea');
  await box.focus();
  await page.keyboard.press('ControlOrMeta+V');
  await expect(box).toHaveValue(message);
});

test('the contact form keeps the message after a failure and confirms a saved one', async ({ page }) => {
  await enquiryReplies(page, NO_BACKEND, SAVED);
  await page.goto('/contact');
  const form = page.locator('main form');
  await form.locator('input[type=text]').first().fill(TRAVELLER.name);
  await form.locator('input[type=email]').fill(TRAVELLER.email);
  await form.locator('textarea').fill('Is June good for waterfalls?');
  await form.getByRole('button', { name: 'Send Message' }).click();

  await expect(failure(page)).toContainText('has not been sent');
  await expect(form.locator('textarea')).toHaveValue('Is June good for waterfalls?');

  await failure(page).getByRole('button', { name: 'Try Again' }).click();
  await expect(page.getByText('Message Received')).toBeVisible();
  await expect(page.getByText('#TMT-123456')).toBeVisible();
});

test('the pulse around the WhatsApp button takes no clicks from the buttons near it', async ({ page }) => {
  await page.goto('/plan-trip');
  const link = page.getByRole('link', { name: /Chat with our Northeast Travel Expert/ });
  await expect(link).toBeVisible();
  // The pulse grows to twice the size of the button every second. Watch the space beside the button for longer than that
  const hits = await link.evaluate(async (button) => {
    const box = button.getBoundingClientRect();
    const found = { beside: 0, button: 0 };
    for (const end = performance.now() + 2500; performance.now() < end;) {
      await new Promise(requestAnimationFrame);
      if (button.contains(document.elementFromPoint(box.left - 12, box.top + box.height / 2))) found.beside += 1;
      if (button.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2))) found.button += 1;
    }
    return found;
  });
  expect(hits.beside).toBe(0);
  expect(hits.button).toBeGreaterThan(0);
});
