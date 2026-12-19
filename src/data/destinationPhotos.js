/**
 * Photographs used on the site, with the credit each licence requires.
 * The full licensing record is docs/image-attribution.md in the project workspace.
 */
const CC_BY_SA_4 = { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const CC0 = { name: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' };

const CHANGES = 'Resized, compressed, and cropped or tinted where shown';
const WIDTHS = [800, 1200, 1600, 2400];

const photo = (name, details) => ({
  src: `/assets/destinations/${name}.jpg`,
  srcSet: WIDTHS.map((width) => `/assets/destinations/${name}-${width}.webp ${width}w`).join(', '),
  changes: CHANGES,
  ...details,
});

export const HOME_HERO_PHOTO = photo('northeast-hero', {
  alt: 'Seven Sisters Falls dropping from a green plateau above the clouds, Meghalaya',
  title: 'Mountains and fog (Nohsngithiang Falls, India) 2016',
  author: 'R4robin',
  authorUrl: 'https://commons.wikimedia.org/wiki/User:R4robin',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mountains_and_fog_(Nohsngithiang_Falls,_India)_2016.jpg',
  licence: CC_BY_SA_4,
});

export const DESTINATION_PHOTOS = [
  HOME_HERO_PHOTO,
  photo('meghalaya', {
    alt: 'Double-decker living root bridge over a stream at Nongriat, Meghalaya',
    title: 'Living root bridges of Nongriat village in East Khasi Hills district, Meghalaya JEG7387',
    author: 'PJeganathan',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:PJeganathan',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Living_root_bridges_of_Nongriat_village_in_East_Khasi_Hills_district,_Meghalaya_JEG7387.jpg',
    licence: CC_BY_SA_4,
  }),
  photo('assam', {
    alt: 'One-horned rhinos grazing on grassland in Kaziranga National Park, Assam',
    title: 'Assam rhinos',
    author: 'Diganta Talukdar',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:Digantatalukdar',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Assam_rhinos.jpg',
    licence: CC_BY_SA_4,
  }),
  photo('sikkim', {
    alt: 'Snow peaks reflected in Gurudongmar Lake, North Sikkim',
    title: 'Gurudongmar Lake, India',
    author: 'Sudarshan Bhat',
    authorUrl: 'https://unsplash.com/@sudarshanpbhat',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gurudongmar_Lake,_India_(Unsplash).jpg',
    licence: CC0,
  }),
];

/** Known photo for an image address, or undefined (for example, a photo uploaded by an administrator). */
export const findPhoto = (src) => DESTINATION_PHOTOS.find((entry) => entry.src === src);
