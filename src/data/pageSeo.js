/**
 * Search titles, descriptions and the extra planning sections of each page, kept next to the code that shows them.
 * Everything here is either a published fact with its source, or how the sample itineraries on this site are built.
 * No prices, reviews or credentials: those come from the admin panel once the owner has confirmed them.
 *
 * In text, [label](/path) becomes a link.
 */
const OUTLOOK = 'https://www.outlooktraveller.com/News/sikkim-to-increase-tourist-vehicle-entry-fees-from-january-1-2027-check-new-charges';

const QUOTE = (extra) => [
  'Each trip is quoted separately, because two groups on the same route can need very different cars and hotels. Your written quotation depends on:',
  { list: [
    'Travel dates: Christmas, New Year, Holi, Durga Puja and long weekends raise hotel rates.',
    'Group size: one car costs the same with two people or four, so the cost per person drops as the car fills.',
    'Hotel category and the number of rooms.',
    'Vehicle type, and how many days it stays with you.',
    ...extra,
  ] },
  'Before you pay any travel company, ask for the hotel names, the vehicle type, what is excluded and the cancellation terms in writing. You can [send us your dates and budget](/plan-trip) without paying anything.',
];

/**
 * Assam and Sikkim require tour operators to register. Until the owner confirms a registration, these pages are travel
 * information: no package wording, no quote buttons and no list of what we would sell. Delete an entry to bring them back.
 */
export const INFORMATION_ONLY = new Set(['assam-guwahati', 'sikkim', '6-day-assam-meghalaya-harmony', '7-day-sikkim-himalayan-grandeur']);
export const INFORMATION_NOTE = 'This page is for planning and is not an offer. Before you pay any operator in Assam or Sikkim, ask for its registration certificate.';

const COST = (extra) => [
  'Two groups on the same route can pay very different amounts. These things decide it:',
  { list: [
    'Travel dates: Christmas, New Year, Holi, Durga Puja and long weekends raise hotel rates.',
    'Group size: one car costs the same with two people or four.',
    'Hotel category, the number of rooms and the type of vehicle.',
    ...extra,
  ] },
  'Ask any operator for the hotel names, the vehicle type, what is excluded and the cancellation terms in writing.',
];

export const DESTINATION_PAGES = {
  meghalaya: {
    title: 'Meghalaya Tour Packages: Private Trips From Guwahati',
    description: 'Private Meghalaya tour packages from Guwahati: how many days you need, month-by-month weather, drive times, root bridge options and a 5-day route.',
    heading: 'Meghalaya Tour Packages and Private Trips',
    sections: [
      { heading: 'How many days do you need in Meghalaya?', blocks: [
        'Plan five days from Guwahati for a first trip. That covers Shillong, two nights in Sohra, a living root bridge, Dawki and Mawlynnong. Three days works only if you skip Dawki, and six or seven lets you sleep in Nongriat or beside the river.',
        { table: { head: ['Days', 'Route from Guwahati', 'Good for'], rows: [
          ['3', 'Shillong and Sohra', 'A long weekend; no Dawki or Nongriat'],
          ['4', 'Shillong, Sohra, Dawki', 'Sights by car with little walking'],
          ['5', 'Shillong, Sohra, root bridge, Dawki, Mawlynnong', 'A first visit'],
          ['6 to 7', 'The five-day route plus a night in Nongriat or Shnongpdeng', 'Walkers, families and slower trips'],
        ] } },
        'See the [5-day Meghalaya itinerary from Guwahati](/itineraries/5-day-meghalaya-wonder), or add wildlife with the [6-day Assam and Meghalaya route](/itineraries/6-day-assam-meghalaya-harmony).',
      ] },
      { heading: 'When should you visit Meghalaya?', blocks: [
        'November to February is driest for walking, driving and the river at Dawki. October and March are milder but bring more rain to Sohra. June to September has the fullest waterfalls, with heavy rain, mist and slippery steps.',
        { table: { head: ['Months', 'What to expect', 'Plan around'], rows: [
          ['October to November', 'Green hills, flowing waterfalls, fewer wet days', 'Diwali and Durga Puja demand'],
          ['December to February', 'Dry and cold; clear river water', 'Warm layers and early sunsets'],
          ['March to May', 'Milder days, with rain building up', 'Afternoon showers'],
          ['June to September', 'Monsoon; waterfalls at their fullest', 'Closed trails, no boats on high water'],
        ] } },
        'More detail is in our guide to the [best time to visit Meghalaya](/guides/best-time-to-visit-meghalaya).',
      ] },
      { heading: 'Nongriat or Mawlynnong: which living root bridge?', blocks: [
        'Choose Nongriat if everyone in the group is comfortable climbing stairs for hours. Choose the single-level bridge near Mawlynnong if you want to see a root bridge with children, parents or limited time.',
        { table: { head: ['', 'Nongriat double-decker', 'Single-level bridge near Mawlynnong'], rows: [
          ['Walk', 'About 3,000 to 3,500 steps each way', 'A short path with some steps'],
          ['Time', 'Most of a day', 'Part of a Dawki day trip'],
          ['Start point', 'Tyrna, near Sohra', 'Riwai, near Mawlynnong'],
        ] } },
        'Our [living root bridges guide](/guides/cherrapunji-sohra-living-root-bridges-guide) explains the trek in detail.',
      ] },
      { heading: 'Distances and driving in Meghalaya', blocks: [
        { table: { head: ['Journey', 'Approximate distance', 'What to know'], rows: [
          ['Guwahati airport to Shillong', '100 km', 'Around three hours, longer in traffic'],
          ['Shillong to Sohra', '55 km', 'Viewpoints on the way add time'],
          ['Shillong to Dawki', '80 km', 'A full day with a boat ride'],
          ['Shillong to Mawlynnong', '76 km', 'Often combined with Dawki'],
        ] } },
        'Distances are from Meghalaya Tourism. Read [how to reach Shillong and Meghalaya](/guides/how-to-reach-shillong-and-meghalaya) and [planning a Dawki day trip](/guides/dawki-shnongpdeng-mawlynnong-guide).',
      ] },
      { heading: 'What decides the cost of a Meghalaya trip?', blocks: [...QUOTE(['Extras such as a local guide for Nongriat, boat rides and entry fees.']), 'For published price ranges and the effect of sharing a car, read our [Meghalaya trip cost guide](/trips/meghalaya-trip-cost).'] },
      { heading: 'Meghalaya trips for parents, families and couples', blocks: [{ list: [
        'Travelling with older parents? See an [easy Meghalaya trip with parents](/trips/meghalaya-with-parents), with the walking effort at each sight.',
        'Bringing children? Our [Meghalaya family tour](/trips/meghalaya-family-tour) sorts activities by age.',
        'Only a long weekend? Use the [4-day Meghalaya itinerary](/trips/meghalaya-4-days). Going as a group? See a [Meghalaya trip with friends](/trips/meghalaya-with-friends).',
        'Newly married? The [Meghalaya honeymoon route](/trips/meghalaya-honeymoon) adds a night by the river.',
      ] }] },
    ],
  },
  'assam-guwahati': {
    title: 'Assam Travel Guide: Kaziranga, Guwahati & Safari Tips',
    description: 'Assam travel guide for a first trip: Kaziranga safari months and ranges, how many nights to stay, drive times from Guwahati and how to add Meghalaya.',
    heading: 'Assam Travel Guide: Kaziranga and Guwahati',
    sections: [
      { heading: 'How many days do you need in Assam?', blocks: [
        'Three to four days is enough for Guwahati and Kaziranga. Allow two nights at Kaziranga so the long drive and the safaris fall on different days. With six or more days you can add Meghalaya.',
        { table: { head: ['Days', 'Route', 'Good for'], rows: [
          ['1 to 2', 'Guwahati: Kamakhya Temple and the Brahmaputra', 'A stop before or after Meghalaya'],
          ['3 to 4', 'Guwahati and two nights at Kaziranga', 'Wildlife in a short break'],
          ['6 to 8', 'Kaziranga, Shillong, Sohra and Dawki', 'A first trip to the region'],
        ] } },
        'The [Assam Meghalaya itinerary for 6 days](/itineraries/6-day-assam-meghalaya-harmony) shows the combined route day by day. The longer [7-day Assam and Meghalaya route](/trips/assam-meghalaya-7-days) adds two nights in Sohra. Only want the park? See the [3-day Kaziranga itinerary from Guwahati](/trips/kaziranga-from-guwahati).',
      ] },
      { heading: 'Which Kaziranga safari range should you choose?', blocks: [
        'If you have two safaris, book two different ranges. Kohora and Bagori are the usual choice for a first visit and were the first to open for jeeps in the 2026-27 season.',
        { table: { head: ['Range', 'Also called', 'Use it for'], rows: [
          ['Kohora', 'Central range', 'A first safari; many hotels are nearby'],
          ['Bagori', 'Western range', 'A second safari in open grassland'],
          ['Agaratoli', 'Eastern range', 'A quieter drive, popular with birdwatchers'],
          ['Burapahar', 'Hilly western end', 'A different landscape, if it is open'],
        ] } },
        'Ranges, timings and fees are announced each season, so check before you travel. Our [Kaziranga safari guide](/guides/kaziranga-national-park-safari-guide) covers slots and packing.',
      ] },
      { heading: 'Driving from Guwahati', blocks: [
        { table: { head: ['Journey', 'Approximate time', 'What to know'], rows: [
          ['Guwahati to Kaziranga', '4.5 hours', 'Do not book a safari for the same afternoon'],
          ['Kaziranga to Shillong', '6 hours', 'Treat it as a travel day'],
          ['Guwahati to Shillong', '3 hours', 'About 100 km'],
        ] } },
      ] },
      { heading: 'What decides the cost of an Assam trip?', blocks: COST(['The number of safaris. Jeep, entry and guide fees are set by the park and change by season.']) },
    ],
  },
  sikkim: {
    title: 'Sikkim Travel Guide 2027: Gangtok, Tsomgo & Pelling',
    description: 'Sikkim travel guide for 2027: new permit rules and vehicle fees, how many days you need, the best months and a 7-day route through Gangtok and Pelling.',
    heading: 'Sikkim Travel Guide: Gangtok, Tsomgo and Pelling',
    sections: [
      { heading: 'What changed for Sikkim tourists in 2027?', blocks: [
        'Two things changed on 1 January 2027: tourist permits for protected areas moved to an online system used by government-approved operators, and vehicle entry fees for designated forest areas went up.',
        { table: { head: ['Place', 'Permit for Indian travellers', 'Foreign nationals'], rows: [
          ['Gangtok, Pelling, Ravangla, Namchi', 'None for normal sightseeing', 'Restricted Area Permit to enter Sikkim'],
          ['Tsomgo Lake, Baba Mandir', 'Protected Area Permit', 'Extra permit; check Baba Mandir access'],
          ['Nathula', 'Protected Area Permit, on opening days', 'Not allowed'],
          ['Lachen, Lachung, Yumthang', 'Protected Area Permit', 'Extra permit'],
          ['Gurudongmar Lake', 'Protected Area Permit', 'Not allowed'],
        ] } },
        'Read the full [Sikkim permit guide for 2027](/guides/sikkim-permits-explained) before you book.',
      ] },
      { heading: 'How many days do you need in Sikkim?', blocks: [
        'Six to seven days covers Gangtok, Tsomgo Lake, Ravangla and Pelling. North Sikkim needs two or three more nights. In a week, choose Pelling or the north, not both.',
        { table: { head: ['Days', 'Route from Bagdogra', 'Good for'], rows: [
          ['4', 'Gangtok and Tsomgo Lake', 'A short break'],
          ['6 to 7', 'Gangtok, Tsomgo, Ravangla, Pelling', 'A first visit'],
          ['7 to 8', 'Gangtok, Lachen, Lachung', 'High mountain scenery'],
          ['9 to 10', 'Both regions with a buffer day', 'Travellers who dislike rushing'],
        ] } },
        'See the [7-day Sikkim itinerary from Bagdogra](/itineraries/7-day-sikkim-himalayan-grandeur) and our [Gangtok travel guide](/guides/gangtok-travel-guide). For high valleys instead of Pelling, compare the [North Sikkim itinerary for 7 days](/trips/north-sikkim-itinerary-7-days).',
      ] },
      { heading: 'Sikkim vehicle entry fees from January 2027', blocks: [
        `These fees apply in designated Reserve Forest areas only, as [reported by Outlook Traveller](${OUTLOOK}). Ask whether your quotation includes them.`,
        { table: { head: ['Vehicle', 'Gangtok and Pakyong', 'Mangan (North Sikkim)'], rows: [
          ['5 seats, above 1,000 cc', '₹1,500', '₹1,200'],
          ['6 to 10 seats', '₹2,500', '₹1,500'],
          ['11 to 15 seats', '₹4,500', '₹2,500'],
          ['16 to 20 seats', '₹6,500', '₹3,500'],
        ] } },
      ] },
      { heading: 'Altitude and road conditions', blocks: [
        'Tsomgo Lake is at about 12,400 feet, far higher than Gangtok. Sleep at least one night in Gangtok first, drink water and keep that evening free. Ask a doctor before you book if anyone has a heart or lung condition.',
        'Landslides and snow can close roads, including the highway from the plains. Keep a spare half day before your flight. The [best time to visit Sikkim](/guides/best-time-to-visit-sikkim) guide covers each season.',
      ] },
      { heading: 'What decides the cost of a Sikkim trip?', blocks: QUOTE(['Permit and forest entry charges, and the separate local vehicles some routes require.']) },
    ],
  },
};

const ASK = 'Use the button below to ask for this route on your dates. Say who is travelling and what you would like to skip.';

export const ITINERARY_PAGES = {
  '5-day-meghalaya-wonder': {
    title: '5-Day Meghalaya Itinerary From Guwahati: Day-by-Day Route',
    description: 'A 5-day Meghalaya itinerary from Guwahati with night stops and drives: Shillong, Sohra, a living root bridge, Dawki and Mawlynnong, plus easier options.',
    sections: [
      { heading: 'Route at a glance', blocks: [{ table: { head: ['Day', 'Main journey', 'Night'], rows: [
        ['1', 'Guwahati to Shillong, about 100 km', 'Shillong'],
        ['2', 'Shillong to Sohra, about 55 km', 'Sohra'],
        ['3', 'Nongriat trek or an easy Sohra day', 'Sohra'],
        ['4', 'Sohra, Dawki, Mawlynnong, Shillong', 'Shillong'],
        ['5', 'Shillong to Guwahati, about 100 km', 'Departure'],
      ] } }] },
      { heading: 'Is five days enough for Meghalaya?', blocks: [
        'Yes, for a first visit to Shillong, Sohra, one root bridge and Dawki. Day 4 is long, so if you can spare a sixth day, sleep at Shnongpdeng or Dawki instead of returning to Shillong the same night.',
      ] },
      { heading: 'How to adapt this route', blocks: [{ list: [
        'Travelling with parents or small children: compare our route for a [Meghalaya trip with parents](/trips/meghalaya-with-parents), or take the easy option on day 3 and see the [single-level root bridge near Mawlynnong](/guides/dawki-shnongpdeng-mawlynnong-guide) on day 4.',
        'Serious about the trek: add a night in Nongriat so you climb back up in the cool of the morning. Read the [root bridge trek guide](/guides/cherrapunji-sohra-living-root-bridges-guide).',
        'Arriving in Guwahati after mid-afternoon: spend the first night there and drive up the next morning.',
        'Travelling from June to September: keep Dawki flexible, because boats stop when the river is high.',
      ] }, ASK] },
    ],
  },
  '6-day-assam-meghalaya-harmony': {
    title: 'Assam Meghalaya Itinerary: 6 Days, Kaziranga to Dawki',
    description: 'Assam Meghalaya itinerary for 6 days from Guwahati, with drive times and night stops. Compare 5, 7 and 9-day versions and the best months to go.',
    sections: [
      { heading: 'Route at a glance', blocks: [{ table: { head: ['Day', 'Main journey', 'Night'], rows: [
        ['1', 'Guwahati to Kaziranga, about 4.5 hours', 'Kaziranga'],
        ['2', 'Two safaris and a tea garden walk', 'Kaziranga'],
        ['3', 'Kaziranga to Shillong, about 6 hours', 'Shillong'],
        ['4', 'Sohra day trip, about 55 km each way', 'Shillong'],
        ['5', 'Dawki and Mawlynnong day trip', 'Shillong'],
        ['6', 'Shillong to Guwahati, about 100 km', 'Departure'],
      ] } }] },
      { heading: 'Is six days enough for Assam and Meghalaya?', blocks: [
        'Six days is the practical minimum. You get two safaris and two full days in Meghalaya, but there is no room for the Nongriat trek. The [7-day Assam and Meghalaya route](/trips/assam-meghalaya-7-days) adds Sohra nights if the double-decker bridge matters to you.',
      ] },
      { heading: 'Assam Meghalaya itinerary for 5, 6, 7 or 9 days', blocks: [
        'Keep two nights at Kaziranga in every version. Cut or add nights in the hills instead.',
        { table: { head: ['Days', 'Nights', 'What changes'], rows: [
          ['5', 'Kaziranga 2, Shillong 2', 'Choose Sohra or Dawki, not both'],
          ['6', 'Kaziranga 2, Shillong 3', 'Both, as day trips from one hotel'],
          ['7', 'Kaziranga 2, Shillong 1, Sohra 2, Shillong 1', 'Time for the Nongriat root bridge trek'],
          ['9', 'Kaziranga 2, Shillong 1, Sohra 2, Shnongpdeng 1, Shillong 1, Guwahati 1', 'A river night and a safe margin for the flight'],
        ] } },
      ] },
      { heading: 'When is the best time for Assam and Meghalaya together?', blocks: [
        'November to early March suits both. Kaziranga is open, the hill trails are at their driest, and the Umngot River at Dawki is clearest in the colder months. Rain builds quickly in Sohra from late March; see the [monthly rain averages](/guides/best-time-to-visit-meghalaya). October has fuller waterfalls, but the park opens range by range. From May to September the park is usually closed and Meghalaya gets its heaviest rain.',
      ] },
      { heading: 'Should you visit Kaziranga or Meghalaya first?', blocks: [
        'Kaziranga first. If fog or a full slot costs you a safari on day 2, you can still try for another before you leave. It also puts the six-hour drive in the middle of the trip and leaves about 100 km for the last day.',
        'Hiring a car or an agent in Assam? Operators there have to be registered, and you may ask to see the certificate. The [7-day route page](/trips/assam-meghalaya-7-days) explains how to check.',
      ] },
      { heading: 'How to adapt this route', blocks: [{ list: [
        'Travel between November and April if the safaris are the main reason. The park closes in the monsoon; see the [Kaziranga safari guide](/guides/kaziranga-national-park-safari-guide).',
        'Keep Kamakhya Temple optional on day 6. Queues are unpredictable and you have a flight.',
        'No interest in wildlife? The [5-day Meghalaya itinerary](/itineraries/5-day-meghalaya-wonder) spends the time in the hills instead.',
      ] }] },
    ],
  },
  '7-day-sikkim-himalayan-grandeur': {
    title: 'Sikkim Itinerary for 7 Days: Gangtok, Tsomgo & Pelling',
    description: 'Sikkim itinerary for 7 days from Bagdogra, with night stops, drive times and 2027 permits. Pelling or North Sikkim? See which one fits your week.',
    sections: [
      { heading: 'Route at a glance', blocks: [{ table: { head: ['Day', 'Main journey', 'Night'], rows: [
        ['1', 'Bagdogra or NJP to Gangtok, about 4.5 hours', 'Gangtok'],
        ['2', 'Tsomgo Lake and Baba Mandir (permit needed)', 'Gangtok'],
        ['3', 'Rumtek and Gangtok', 'Gangtok'],
        ['4', 'Gangtok to Pelling through Ravangla', 'Pelling'],
        ['5', 'Pelling monasteries, ruins and Skywalk', 'Pelling'],
        ['6', 'Pelling, or Kalimpong or Darjeeling in West Bengal', 'Your choice'],
        ['7', 'Drive down to Bagdogra or NJP', 'Departure'],
      ] } }] },
      { heading: 'Pelling or North Sikkim: which fits a 7-day Sikkim itinerary?', blocks: [
        'Pick one. Both together in seven days means five long mountain drives and no spare day if a road closes.',
        { table: { head: ['', 'Gangtok and Pelling', 'Gangtok, Lachen and Lachung'], rows: [
          ['Best for', 'Families, parents and monastery lovers', 'High valleys and snow'],
          ['Highest stop', 'Tsomgo Lake, as a day trip', 'Gurudongmar Lake, above 17,000 feet'],
          ['Permit', 'Only for Tsomgo Lake', 'Needed for the whole north'],
          ['Main risk', 'Cloud over Kanchenjunga', 'Landslides, snow and closed roads'],
          ['In winter', 'Works well; cold nights', 'The highest points often close'],
        ] } },
        'This page follows the first column. For the second, use the [North Sikkim itinerary for 7 days](/trips/north-sikkim-itinerary-7-days).',
      ] },
      { heading: 'Can you see Sikkim in 5 or 6 days?', blocks: [
        'In five days, stay in Gangtok and take Tsomgo Lake and Rumtek as day trips. In six, add Pelling for two nights and leave out day 6 of the plan above. A short trip with one hotel change is better than a week in a car. See [when to visit Sikkim](/guides/best-time-to-visit-sikkim) before you fix the dates.',
      ] },
      { heading: 'Does this route include Gurudongmar or Nathula?', blocks: [
        'No Gurudongmar: the lake needs its own permit and extra nights, as on the [North Sikkim itinerary](/trips/north-sikkim-itinerary-7-days). Nathula can be added to day 2 for Indian travellers when the pass is open and a permit is granted.',
        'Consider swapping days 2 and 3 if anyone is worried about altitude. An extra night in Gangtok before Tsomgo Lake helps.',
      ] },
      { heading: 'What to arrange before you travel', blocks: [{ list: [
        'The Tsomgo Lake permit, through a government-approved operator. See the [2027 Sikkim permit guide](/guides/sikkim-permits-explained).',
        'Original photo ID for every traveller. A voter ID, driving licence or passport is safer than relying on Aadhaar alone.',
        'A flight out of Bagdogra in the afternoon, so a slow road does not cost you the ticket.',
      ] }] },
    ],
  },
};

/** Text that the admin panel has no field for yet. */
export const ABOUT_SECTIONS = [
  { heading: 'How we plan a trip', blocks: [{ list: [
    'You send your dates, group, budget and interests through the [trip planner](/plan-trip) or WhatsApp. Nothing is charged for an enquiry.',
    'We check the season, road times and permits, and ask about anything that affects the route.',
    'You receive a day-by-day itinerary with a written quotation: hotel category, vehicle, inclusions and exclusions.',
    'We revise it with you. Nothing is booked until you approve the plan and its terms.',
  ] }] },
  { heading: 'What to check before you pay us, or anyone', blocks: [
    'Booking a trip from another city takes trust, so ask for these in writing before sending money:',
    { list: [
      'The registered name of the business you are paying, and a bank account in that name.',
      'The names of your hotels, not only a star rating.',
      'The cancellation and refund terms for your dates.',
      'For protected areas in Sikkim, the name of the approved operator applying for your permit.',
    ] },
  ] },
  { heading: 'About reviews on this website', blocks: [
    'We do not write reviews or buy them. Travellers can [submit one with their trip reference](/review), and it appears only after we have matched it to a real trip. Until then you will see no ratings here.',
  ] },
];

export const CONTACT_SECTIONS = [
  { heading: 'What to send us', blocks: [
    'A useful first message takes two minutes. Include:',
    { list: [
      'Your dates, or the month if you are flexible.',
      'The number of adults and children, with the children\'s ages.',
      'Where you will arrive: Guwahati, Shillong, Bagdogra or New Jalpaiguri.',
      'An approximate budget, and anything you need to avoid, such as long walks.',
    ] },
    'For a full itinerary, the [trip planner](/plan-trip) asks these questions in six short steps.',
  ] },
  { heading: 'What happens next', blocks: [
    'You see a reference number on screen as soon as your message is saved. If you do not see one, assume it did not reach us and use WhatsApp or try again.',
    'We aim to send a first proposal within 24 business hours. Sending a message does not commit you to anything.',
  ] },
];
