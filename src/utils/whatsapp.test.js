import { describe, expect, it } from 'vitest';
import { buildWhatsAppUrl, getEnquiryFallbackMessage } from './whatsapp';

describe('WhatsApp links', () => {
  it('open a chat with the official business number', () => {
    expect(buildWhatsAppUrl('Hello')).toBe('https://wa.me/917905780774?text=Hello');
  });

  it('carry special characters, line breaks and other scripts unchanged', () => {
    const text = 'Delhi & Agra? 100% #1\nनमस्ते 🙏 a+b=c';
    expect(new URL(buildWhatsAppUrl(text)).searchParams.get('text')).toBe(text);
  });

  it('include every answer and leave out blank ones', () => {
    const message = getEnquiryFallbackMessage([['Name', 'Asha'], ['Children', 0], ['Notes', '  '], ['Phone', undefined]]);
    expect(message).toContain('Name: Asha\nChildren: 0');
    expect(message).not.toMatch(/Notes|Phone/);
  });
});
