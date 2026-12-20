import { describe, expect, it } from 'vitest';
import { checkApiAddress } from './apiAddress';

describe('checkApiAddress', () => {
  it.each([
    undefined, '', ' ', 'api.example.com', 'http://api.example.com', 'https://api.example.com/', 'https://api.example.com/api',
    ' https://api.example.com', 'https://api.example.com\n', '"https://api.example.com"', 'https://localhost',
  ])('stops a Cloudflare build with the API address %j', (address) => {
    expect(() => checkApiAddress({ CF_PAGES: '1', VITE_API_BASE_URL: address })).toThrow('VITE_API_BASE_URL');
  });

  it('accepts the address of the API', () => {
    expect(() => checkApiAddress({ CF_PAGES: '1', VITE_API_BASE_URL: 'https://api.example.com' })).not.toThrow();
  });

  it('lets other builds use the address of the website, as in development and tests', () => {
    expect(() => checkApiAddress({})).not.toThrow();
  });
});
