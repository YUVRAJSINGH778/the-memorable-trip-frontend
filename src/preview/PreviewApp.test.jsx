import React from 'react';
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

vi.mock('../SiteRoutes', () => ({ default: () => <main>Website</main> }));
vi.mock('../services/siteContent', () => ({ refreshSite: vi.fn() }));

const PANEL = 'https://panel.example.test';
const opener = { postMessage: vi.fn() };
let PreviewApp;

const send = (changes) => act(() => {
  const event = new MessageEvent('message', { origin: PANEL, data: { type: 'tmt-preview', path: '/about', kind: 'sections', data: {} }, ...changes });
  Object.defineProperty(event, 'source', { value: changes?.source ?? opener });
  window.dispatchEvent(event);
});

beforeEach(async () => {
  vi.stubEnv('VITE_ADMIN_ORIGIN', PANEL);
  vi.resetModules();
  window.opener = opener;
  window.scrollTo = vi.fn();
  ({ PreviewApp } = await import('./PreviewApp'));
  render(<PreviewApp />);
});
afterEach(() => {
  cleanup();
  window.opener = null;
  vi.unstubAllEnvs();
});

test('asks only the panel for content and shows what it sends', () => {
  expect(opener.postMessage).toHaveBeenCalledWith({ type: 'tmt-preview-ready' }, PANEL);
  send();
  expect(screen.getByText('Website')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Visitors do not see this yet');
});

test.each([
  ['another website', { origin: 'https://evil.example' }],
  ['another window', { source: { postMessage() {} } }],
  ['another kind of message', { data: { type: 'other', path: '/about' } }],
  ['an outside address', { data: { type: 'tmt-preview', path: '//evil.example' } }],
  ['a script address', { data: { type: 'tmt-preview', path: 'javascript:alert(1)' } }],
])('ignores %s', (_, changes) => {
  send(changes);
  expect(screen.queryByText('Website')).not.toBeInTheDocument();
});
