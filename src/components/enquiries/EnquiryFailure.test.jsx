import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnquiryFailure from './EnquiryFailure';

const ENQUIRY = 'Name: Asha\nSpecial requests: vegetarian & slow pace #1';

const show = (props) => render(
  <EnquiryFailure message="Your enquiry has not been sent." enquiryText={ENQUIRY} onRetry={() => {}} isRetrying={false} {...props} />
);

describe('EnquiryFailure', () => {
  it('copies exactly the text that WhatsApp would send', async () => {
    const user = userEvent.setup();
    show();

    await user.click(screen.getByRole('button', { name: 'Copy My Details' }));

    expect(await screen.findByRole('button', { name: 'Details Copied' })).toBeVisible();
    expect(await navigator.clipboard.readText()).toBe(ENQUIRY);
    const link = screen.getByRole('link', { name: 'Send This Enquiry on WhatsApp' });
    expect(new URL(link.href).searchParams.get('text')).toBe(ENQUIRY);
    expect(new URL(link.href).pathname).toBe('/917905780774');
  });

  it('says so when the browser blocks copying', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('blocked'));
    show();

    await user.click(screen.getByRole('button', { name: 'Copy My Details' }));

    expect(await screen.findByText(/Copying is blocked/)).toBeVisible();
    expect(screen.queryByText('Details Copied')).toBeNull();
  });

  it('cannot be retried twice at once', () => {
    show({ isRetrying: true });
    expect(screen.getByRole('button', { name: 'Trying Again...' })).toBeDisabled();
  });
});
