import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// jsdom does not implement scrolling
window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

beforeEach(() => {
  // A test must never reach a real server. Tests that need a reply provide their own.
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Network blocked in tests'))));
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  localStorage.clear();
});
