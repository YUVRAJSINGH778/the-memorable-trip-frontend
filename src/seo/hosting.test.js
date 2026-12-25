import { expect, it } from 'vitest';
import { publicReplacement } from './hosting';

const old = 'https://the-memorable-trip-frontend.pages.dev';
const production = 'https://thememorabletrip.com';

it.each(['/', '/destinations/meghalaya', '/itineraries/5-day-trip/', '/guides/walking', '/plan-trip?dest=sikkim&guests=2#dates'])('preserves the public address %s', path => {
  expect(publicReplacement(new URL(old + path))).toBe(production + path);
});

it.each([production, 'http://localhost:3000', 'https://branch.the-memorable-trip-frontend.pages.dev',
  old + '/preview', old + '/api/public/site', old + '//example.org/path', old + '/assets/logo.png'
])('does not redirect %s', address => {
  expect(publicReplacement(new URL(address))).toBeNull();
});
