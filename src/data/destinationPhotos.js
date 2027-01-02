/**
 * Photographs used on the site, with the credit each licence requires.
 * The full licensing record is docs/image-attribution.md in the project workspace.
 */
import SIZES from './photoSizes.json' with { type: 'json' };

const CC_BY_SA_4 = { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const CC0 = { name: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' };

const CHANGES = 'Resized, compressed, and cropped or tinted where shown';
const WIDTHS = [800, 1200, 1600, 2400];

const photo = (name, details) => ({
  src: `/assets/destinations/${name}.jpg`,
  srcSet: WIDTHS.map((width) => `/assets/destinations/${name}-${width}.webp ${width}w`).join(', '),
  srcSetType: 'image/webp',
  changes: CHANGES,
  width: SIZES[name][0],
  height: SIZES[name][1],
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

export const DAWKI_PHOTO = photo('dawki', {
  alt: 'Colourful boats on the emerald Umngot River at Dawki, Meghalaya',
  title: 'The Umngot River Boating at Dawki',
  author: 'Jyotishkardey',
  authorUrl: 'https://commons.wikimedia.org/wiki/User:Jyotishkardey',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Umngot_River_Boating_at_Dawki.jpg',
  licence: CC_BY_SA_4,
  srcSet: '/assets/destinations/dawki-640.webp 640w, /assets/destinations/dawki-1000.webp 1000w',
});

export const SIKKIM_PHOTO = photo('sikkim', {
    alt: 'Snow peaks reflected in Gurudongmar Lake, North Sikkim',
    title: 'Gurudongmar Lake, India',
    author: 'Sudarshan Bhat',
    authorUrl: 'https://unsplash.com/@sudarshanpbhat',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gurudongmar_Lake,_India_(Unsplash).jpg',
    licence: CC0,
  });

export const NOHKALIKAI_PHOTO = photo('nohkalikai', {
  alt: 'Nohkalikai Falls plunging through mist into a deep green valley, Meghalaya',
  title: 'Nohkalikai falls, Meghalaya',
  author: 'Rupak Sarkar',
  authorUrl: 'https://commons.wikimedia.org/wiki/User:Rupak_Sarkar',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nohkalikai_falls,_Meghalaya.jpg',
  licence: CC_BY_SA_4,
  srcSet: '/assets/destinations/nohkalikai-640.webp 640w, /assets/destinations/nohkalikai-1000.webp 1000w',
});

export const DESTINATION_PHOTOS = [
  NOHKALIKAI_PHOTO,
  DAWKI_PHOTO,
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
  SIKKIM_PHOTO,
  photo("umiam", {"alt": "A sweeping view over Umiam Lake near Shillong, Meghalaya", "title": "Umiam Lake, Shillong, Meghalaya", "author": "Prof. Vikramjit Kakati", "authorUrl": "https://commons.wikimedia.org/wiki/File:Umiam_Lake,_Shillong,_Meghalaya.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Umiam_Lake,_Shillong,_Meghalaya.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/umiam-480.webp 480w, /assets/destinations/umiam-768.webp 768w"}),
  photo("krang-suri", {"alt": "Turquoise pools and cascades at Krang Suri Falls, West Jaintia Hills", "title": "Krang Suri Waterfall", "author": "ANKAN", "authorUrl": "https://commons.wikimedia.org/wiki/File:Krang_Suri_Waterfall.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Krang_Suri_Waterfall.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/krang-suri-480.webp 480w, /assets/destinations/krang-suri-512.webp 512w"}),
  photo("mawlynnong", {"alt": "Village lane and traditional houses in Mawlynnong, Meghalaya", "title": "Mawlynnong village", "author": "Madhumita Das", "authorUrl": "https://commons.wikimedia.org/wiki/File:Mawlynnong_-_Cleanest_village_of_Asia_in_Meghalaya.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mawlynnong_-_Cleanest_village_of_Asia_in_Meghalaya.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/mawlynnong-480.webp 480w, /assets/destinations/mawlynnong-768.webp 768w"}),
  photo("kaziranga-elephant", {"alt": "An elephant in the grasslands of Kaziranga National Park", "title": "Kaziranga Elephant", "author": "Sheetalgcin", "authorUrl": "https://commons.wikimedia.org/wiki/File:Kaziranga_Elephant.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaziranga_Elephant.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/kaziranga-elephant-480.webp 480w, /assets/destinations/kaziranga-elephant-768.webp 768w"}),
  photo("tsomgo", {"alt": "Tsomgo Lake surrounded by Himalayan slopes in Sikkim", "title": "Tsomgo lake sikkim", "author": "HEMA RAWAL", "authorUrl": "https://commons.wikimedia.org/wiki/File:Tsomgo_lake_sikkim.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tsomgo_lake_sikkim.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/tsomgo-480.webp 480w, /assets/destinations/tsomgo-768.webp 768w"}),
  photo("rumtek", {"alt": "The richly decorated facade of Rumtek Monastery, Sikkim", "title": "Rumtek Monastery, Sikkim", "author": "Sujay25", "authorUrl": "https://commons.wikimedia.org/wiki/File:Rumtek_Monastery,_Sikkim.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rumtek_Monastery,_Sikkim.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/rumtek-480.webp 480w, /assets/destinations/rumtek-768.webp 768w"}),
  photo("brahmaputra", {"alt": "Sunset over the Brahmaputra River at Guwahati", "title": "Guwahati-city-02", "author": "Anushila Bharali", "authorUrl": "https://commons.wikimedia.org/wiki/File:Guwahati-city-02.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Guwahati-city-02.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/brahmaputra-480.webp 480w, /assets/destinations/brahmaputra-960.webp 960w"}),
  photo("kamakhya", {"alt": "Kamakhya Temple complex in Guwahati, Assam", "title": "Kamakhya Temple, Guwahati", "author": "Kunal Dalui", "authorUrl": "https://commons.wikimedia.org/wiki/File:Kamakhya_Temple,_Guwahati.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kamakhya_Temple,_Guwahati.jpg", "licence": {"name": "CC BY-SA 3.0", "url": "https://creativecommons.org/licenses/by-sa/3.0/"}, "srcSet": "/assets/destinations/kamakhya-480.webp 480w, /assets/destinations/kamakhya-512.webp 512w"}),
  photo("tawang", {"alt": "Architecture of Tawang Monastery, Arunachal Pradesh", "title": "Tawang Monastery1", "author": "Saurabhgupta8", "authorUrl": "https://commons.wikimedia.org/wiki/File:Tawang_Monastery1.JPG", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tawang_Monastery1.JPG", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/tawang-480.webp 480w, /assets/destinations/tawang-768.webp 768w"}),
  photo("sela-pass", {"alt": "Mountain landscape at Sela Pass in Arunachal Pradesh", "title": "Sela Pass", "author": "Trideep Dutta Photography", "authorUrl": "https://commons.wikimedia.org/wiki/File:Sela_Pass_.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sela_Pass_.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/sela-pass-480.webp 480w, /assets/destinations/sela-pass-960.webp 960w"}),
  photo("yumthang", {"alt": "Mountain valley at Yumthang, North Sikkim", "title": "Yumthang Valley, Lachung Sikkim", "author": "123invincible", "authorUrl": "https://commons.wikimedia.org/wiki/File:Yumthang_Valley,_Lachung_Sikkim.jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yumthang_Valley,_Lachung_Sikkim.jpg", "licence": {"name": "CC BY-SA 4.0", "url": "https://creativecommons.org/licenses/by-sa/4.0/"}, "srcSet": "/assets/destinations/yumthang-480.webp 480w, /assets/destinations/yumthang-960.webp 960w"}),
];
