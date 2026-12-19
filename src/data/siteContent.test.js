import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DESTINATION_PHOTOS } from './destinationPhotos';
import { DESTINATIONS_DATA, SAMPLE_ITINERARIES_DATA } from './mockData';

const inPublic = (address) => existsSync(`public${address}`);

describe('photographs', () => {
  it.each(DESTINATION_PHOTOS.map((photo) => [photo.src, photo]))('%s has its files and a complete credit', (_, photo) => {
    expect(inPublic(photo.src)).toBe(true);
    photo.srcSet.split(', ').forEach((entry) => expect(inPublic(entry.split(' ')[0])).toBe(true));
    for (const field of ['alt', 'title', 'author', 'changes']) expect(photo[field]).toBeTruthy();
    for (const url of [photo.authorUrl, photo.sourceUrl, photo.licence.url]) expect(url).toMatch(/^https:\/\//);
  });

  it('shown for destinations are all credited', () => {
    DESTINATIONS_DATA.flatMap((item) => [item.heroImage, item.cardImage, ...item.gallery])
      .forEach((src) => expect(DESTINATION_PHOTOS.map((photo) => photo.src)).toContain(src));
  });
});

it('public page addresses are unchanged', () => {
  expect(DESTINATIONS_DATA.map((item) => item.slug)).toEqual(['meghalaya', 'assam-guwahati', 'sikkim']);
  expect(SAMPLE_ITINERARIES_DATA.map((item) => item.slug)).toEqual([
    '5-day-meghalaya-wonder', '6-day-assam-meghalaya-harmony', '7-day-sikkim-himalayan-grandeur',
  ]);
});

it('the environment example holds no values', () => {
  const values = readFileSync('.env.example', 'utf8').split(/\r?\n/).filter((line) => /^[A-Z_]+=./.test(line));
  expect(values).toEqual([]);
});
