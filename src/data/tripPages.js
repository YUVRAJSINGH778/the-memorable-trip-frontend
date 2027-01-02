/**
 * Landing pages for one kind of trip each (/trips/<slug>). Every page answers a question the destination pages do not.
 * Only published facts with their source, and how our sample routes are built. Prices quoted from others are named as such:
 * our own prices appear only when staff publish them in the admin panel.
 *
 * `info: true` marks a page that is travel information only: it makes no offer and has no quote button. Assam and Sikkim require
 * tour operators to register, so those pages stay that way until the owner confirms a registration.
 *
 * In text, [label](/path) becomes a link.
 */
const ASSAM_ACT = 'https://tourism.assam.gov.in/document/acts';
const DHEERAJ = 'https://discoverwithdheeraj.com/meghalaya-travel-guide-2026/';
const SENIOR = 'https://www.meghalayatourism.in/experiences/travel-by-traveller-type/senior-friendly-and-differently-abled/';
const SIKKIM_PAP = 'https://www.sikkimtourism.gov.in/pap';

export const TRIPS_UPDATED = '2027-01-02T00:00:00Z';

const ASSAM_CHECK = { heading: 'How to check that an Assam operator is registered', blocks: [
  `Ask to see the certificate before you pay. Under the [Assam Tourism (Development and Registration) Act, 2024](${ASSAM_ACT}), tour operators, travel agents, tourist transport operators and guides working in the state have to register with the Director of Tourism. Section 32 says a registered business must show its certificate to any genuine customer who asks.`,
  { list: [
    'Match the name on the certificate with the name on your invoice and the bank account.',
    'Check the date. Registration has to be renewed after three years.',
    'The Act provides for a public register on the state government website. If you cannot find a name there, ask the Directorate of Tourism.',
  ] },
] };

export const TRIP_PAGES = [
  {
    slug: 'meghalaya-with-parents',
    title: 'Meghalaya Trip With Parents: Easy 5-Day Private Route',
    description: 'A Meghalaya trip with parents or senior citizens: which sights need steps, which to skip, and a 5-day route by private car with short, easy walks.',
    heading: 'Meghalaya Trip With Parents and Senior Citizens',
    name: 'Meghalaya with parents',
    card: 'Five days by private car with short walks, fewer hotel changes and no root bridge trek.',
    photo: 'umiam', photoAlt: 'Umiam Lake near Shillong', dest: 'meghalaya', itinerary: '5-day-meghalaya-wonder',
    intro: 'Yes, Meghalaya works well for parents if you plan it by steps rather than by sights. Most of the famous views are close to a car park. The double-decker root bridge is not: it means roughly 3,000 to 3,500 stone steps each way. Skip it, sleep two nights in Sohra, and keep one slow day.',
    sections: [
      { heading: 'How much walking does each sight need?', blocks: [
        'This is the table to read before you book. Steps get slippery after rain, so a sight that is easy in December can be a poor idea in July.',
        { table: { head: ['Sight', 'Walking effort', 'With parents'], rows: [
          ['Umiam Lake', 'Viewpoints beside the road', 'Easy'],
          ['Don Bosco Museum, Shillong', 'Indoors, over several floors', 'Good in rain; ask about the lift'],
          ['Nohkalikai Falls viewpoint', 'Short walk to the railing', 'Easy; leave out the extra staircase'],
          ['Seven Sisters Falls viewpoint', 'Seen from the roadside area', 'Easy'],
          ['Elephant Falls', 'Steps down to each level', 'See the top level, then decide'],
          ['Mawsmai Cave', 'Uneven floor and low, narrow parts', 'Skip with knee or back trouble'],
          ['Mawlynnong village', 'Level lanes', 'Easy'],
          ['Root bridge near Mawlynnong', 'Uneven steps down and back', 'Only with steady knees'],
          ['Nongriat double-decker bridge', '3,000 to 3,500 steps each way', 'Skip'],
        ] } },
        `Meghalaya Tourism names Umiam Lake, the Don Bosco Museum, Elephant Falls, Mawlynnong and Sohra as [senior-friendly places](${SENIOR}). It also advises checking for a lift when you choose a hotel.`,
      ] },
      { heading: 'A 5-day Meghalaya itinerary for senior citizens', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Guwahati to Shillong, about 100 km, with a stop at Umiam Lake', 'Shillong'],
          ['2', 'Late start, Elephant Falls, then 55 km to Sohra', 'Sohra'],
          ['3', 'Nohkalikai and Seven Sisters viewpoints before lunch; afternoon free', 'Sohra'],
          ['4', 'Sohra to Shillong; museum or café instead of another long drive', 'Shillong'],
          ['5', 'Shillong to Guwahati; choose a flight after 4 pm', 'Departure'],
        ] } },
        'Dawki is missing on purpose. It is about 80 km from Shillong each way, which makes a long day in the car. If the river matters to your family, add a sixth day for it. The [standard 5-day Meghalaya itinerary](/itineraries/5-day-meghalaya-wonder) shows the faster version.',
      ] },
      { heading: 'What should you ask for when booking for parents?', blocks: [
        { list: [
          'A ground-floor room or a working lift, confirmed by hotel name.',
          'A car that is easy to climb into. A high seat is harder on the knees than a slightly smaller car.',
          'One driver and one car for the whole trip, so bags stay put.',
          'Western toilets at the hotel, and a stop about every 90 minutes.',
          'Heating or hot-water bottles from December to February. Shillong nights are cold.',
        ] },
        'Carry photo ID for every adult, because hotels have to register their guests. Bring enough regular medicine for two extra days: pharmacies are easy to find in Shillong and scarce in the villages further south.',
      ] },
      { heading: 'Best months for an easy trip', blocks: [
        'Choose November first: it is dry, and the cold is still mild. December to February is drier still, with cold evenings and early sunsets. October and March are warmer, but Sohra averages more than 300 mm of rain in each, so keep a spare day. Avoid April to September with anyone who is unsteady on wet stone. Our guide to the [best time to visit Meghalaya](/guides/best-time-to-visit-meghalaya) gives the average rain for each month.',
      ] },
    ],
    faqs: [
      { q: 'Is Meghalaya safe for senior citizens?', a: 'For most people, yes, if the route avoids long stairs and heavy-rain months. Shillong is at about 1,500 metres, which is not high enough to cause altitude sickness for most visitors. Anyone with a heart, lung or joint condition should ask their doctor first.' },
      { q: 'Can parents see a living root bridge?', a: 'The single-level bridge near Mawlynnong is the realistic choice. The path is short but has uneven steps, so it suits parents who manage stairs. The double-decker bridge at Nongriat is a full-day climb and we do not suggest it for seniors.' },
      { q: 'How many days do you need in Meghalaya with parents?', a: 'Five days for Shillong and Sohra at an easy pace, or six with Dawki and Mawlynnong. Four days is possible but means a long drive almost every day.' },
    ],
    related: ['meghalaya-family-tour', 'meghalaya-trip-cost'],
  },
  {
    slug: 'meghalaya-family-tour',
    title: 'Meghalaya Family Tour Package With Kids | Private Trip',
    description: 'Plan a private Meghalaya family tour with kids: what suits toddlers and teenagers, a 6-day route from Guwahati, car and room tips, and what to skip.',
    heading: 'Meghalaya Family Tour Package With Kids',
    name: 'Meghalaya with kids',
    card: 'Six days from Guwahati with caves, boats and a root bridge, paced around children.',
    photo: 'mawlynnong', photoAlt: 'Mawlynnong village in Meghalaya', dest: 'meghalaya', itinerary: '5-day-meghalaya-wonder',
    intro: 'Six days from Guwahati suits most families: two nights in Shillong, two in Sohra and one by the river. That is a day longer than the usual route, because children cope badly with three long drives in a row. The best parts for them cost little: a cave they can walk through, a clear river, and a bridge made of tree roots.',
    sections: [
      { heading: 'What can children do at each age?', blocks: [
        { table: { head: ['Age', 'Works well', 'Leave out'], rows: [
          ['Under 4', 'Umiam Lake, waterfall viewpoints, Mawlynnong lanes', 'Caves, long boat rides, stairs with a pram'],
          ['4 to 8', 'Mawsmai Cave, the root bridge near Mawlynnong, a short Dawki boat ride', 'The Nongriat trek'],
          ['9 to 12', 'Arwah Cave, riverside time at Shnongpdeng', 'Nongriat in one day'],
          ['Teenagers', 'Nongriat with an overnight stay, kayaking in the dry months', 'Trails in heavy rain'],
        ] } },
        'Ages are a guide. A seven-year-old who walks a lot at home may enjoy more than a tired twelve-year-old.',
      ] },
      { heading: 'A 6-day Meghalaya family itinerary from Guwahati', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Guwahati to Shillong with a break at Umiam Lake', 'Shillong'],
          ['2', 'Shillong to Sohra, about 55 km, stopping at viewpoints', 'Sohra'],
          ['3', 'Mawsmai Cave and Nohkalikai Falls; free afternoon', 'Sohra'],
          ['4', 'Sohra to Mawlynnong and the nearby root bridge', 'Shnongpdeng or Dawki'],
          ['5', 'Morning boat ride, then back to Shillong', 'Shillong'],
          ['6', 'Shillong to Guwahati', 'Departure'],
        ] } },
        'Day 4 is the longest drive. Leave after breakfast, and do not add another waterfall. If your children would rather see rhinos than rivers, compare the [7-day Assam and Meghalaya route](/trips/assam-meghalaya-7-days).',
      ] },
      { heading: 'Car, rooms and food with children', blocks: [
        { list: [
          'Child seats: do not assume the car has one. Ask in writing, or bring your own.',
          'Motion sickness: the roads to Sohra and Dawki are winding. Plan a stop every hour, and carry medicine your doctor recommends.',
          'Rooms: ask whether a family of four gets one room with extra beds or two connecting rooms. The price difference is large.',
          'Food: rice, dal, eggs, noodles and momos are easy to find in Shillong and Sohra. Carry snacks for the Dawki day.',
          'Boats: everyone wears a life jacket that fits. If there is no child size, do not go.',
        ] },
      ] },
      { heading: 'When should families go?', blocks: [
        'The October and December school breaks have the best weather and the highest hotel prices. Early March is the quieter alternative, with some rain in Sohra. Summer holidays fall in the rain: May can still work, but June and July often mean a muddy river and no boats.',
        'See what moves the price in our [Meghalaya trip cost guide](/trips/meghalaya-trip-cost).',
      ] },
    ],
    faqs: [
      { q: 'Is Meghalaya good for a family trip with small children?', a: 'Yes, if you limit driving to one main journey a day. Viewpoints, villages and the lake are easy. Skip the Nongriat trek and keep boat rides short.' },
      { q: 'Which cave in Sohra is better for kids?', a: 'Mawsmai Cave is short and lit, and children usually enjoy it, though some parts are low and narrow. Anyone who dislikes tight spaces should choose Arwah Cave instead. Check both are open before you go.' },
      { q: 'Do we need a big car for a family of four?', a: 'A small car carries four people, but not four large suitcases. With two children and luggage, a six or seven-seat car is more comfortable on a six-day route.' },
    ],
    related: ['meghalaya-with-parents', 'assam-meghalaya-7-days'],
  },
  {
    slug: 'meghalaya-honeymoon',
    title: 'Meghalaya Honeymoon Package: 6-Day Private Couple Trip',
    description: 'A private Meghalaya honeymoon package from Guwahati: a slow 6-day couple route, where to stay longer, best months for Dawki, and safety advice.',
    heading: 'Meghalaya Honeymoon Package for Couples',
    name: 'Meghalaya honeymoon',
    card: 'Six slow days for two: a hill town, a cliff-top stay in Sohra and a night by the Umngot River.',
    photo: 'dawki', photoAlt: 'Boats on the clear Umngot River at Dawki', dest: 'meghalaya', itinerary: '5-day-meghalaya-wonder',
    intro: 'For a honeymoon in Meghalaya, take six days and sleep in three places: Shillong for cafés, Sohra for cliffs and waterfalls, and the Umngot River for a quiet morning on the water. Go between November and February if the clear river is the reason you chose Meghalaya. Go in October if you would rather have full waterfalls.',
    sections: [
      { heading: 'A 6-day Meghalaya honeymoon itinerary', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Guwahati to Shillong, with time at Umiam Lake', 'Shillong'],
          ['2', 'Slow breakfast, then viewpoints on the road to Sohra', 'Sohra'],
          ['3', 'Waterfalls and a long lunch, or the Nongriat trek with a guide', 'Sohra'],
          ['4', 'Sohra to Mawlynnong, then down to the river', 'Shnongpdeng or Dawki'],
          ['5', 'Early boat ride before the day visitors, then Shillong', 'Shillong'],
          ['6', 'Shillong to Guwahati', 'Departure'],
        ] } },
        'The night by the river is what sets this apart from a day trip. Day visitors from Shillong mostly reach Dawki in the late morning. You will already have been out on the water.',
      ] },
      { heading: 'Which kind of stay suits you?', blocks: [
        { table: { head: ['Place', 'What to look for', 'Be aware'], rows: [
          ['Shillong', 'A quiet area away from Police Bazar', 'Evening traffic is slow'],
          ['Sohra', 'A valley-facing room', 'Mist can hide the view for a whole day'],
          ['Shnongpdeng', 'A cottage or a camp close to the river', 'Camps are simple, and bathrooms may be shared'],
        ] } },
        'Ask for photographs of your actual room category. "Valley view" can mean a shared terrace.',
      ] },
      { heading: 'Private car or group tour for a honeymoon?', blocks: [
        'Take a private car. A group departure fixes your start time, your lunch stop and how long you stay at each waterfall. For two people a private car costs more per head, since nobody else shares it. The [trip cost guide](/trips/meghalaya-trip-cost) shows how much that matters.',
      ] },
      { heading: 'Is Meghalaya safe for couples?', blocks: [
        `Use ordinary care, and follow the newer local rules. After a widely reported crime against a visiting couple in 2025, the state tightened its procedures. According to [Discover With Dheeraj's updated Meghalaya guide](${DHEERAJ}), treks in East Khasi Hills now need a registered local guide, hotels must register guests, and private cars may not be rented to tourists for self-drive.`,
        { list: [
          'Take a registered guide to Nongriat, and do not leave the marked path for a photograph.',
          'Carry photo ID for both of you. Hotels will ask.',
          'Share your plan with someone at home before you lose signal in the valleys.',
          'Stay behind the railings at viewpoints, above all in mist.',
        ] },
      ] },
    ],
    faqs: [
      { q: 'How many days are enough for a Meghalaya honeymoon?', a: 'Five nights and six days is comfortable. With four days, stay in Shillong and Sohra and leave the river for another trip.' },
      { q: 'Which month is best for a Meghalaya honeymoon?', a: 'November is the best compromise, with waterfalls still flowing and the river clearing. December to February usually has the clearest water and cold nights. June to September is for couples who like rain and can accept cancelled plans.' },
      { q: 'Is the river at Dawki always clear?', a: 'No. It is usually clearest from November to April, and rain or roadworks upstream can cloud it for days. Ask for photographs from the same week before you plan the trip around it.' },
    ],
    related: ['meghalaya-trip-cost', 'assam-meghalaya-7-days'],
  },
  {
    slug: 'meghalaya-trip-cost',
    title: 'Meghalaya Trip Cost 2027: Couple, Family & Group Budget',
    description: 'What a Meghalaya trip costs in 2027: published price ranges with sources, how the car changes cost per person, and what a cheap package leaves out.',
    heading: 'Meghalaya Trip Cost in 2027',
    name: 'Meghalaya trip cost',
    card: 'Published price ranges, the effect of sharing a car, and what cheap packages leave out.',
    photo: 'nohkalikai', photoAlt: 'Nohkalikai Falls near Sohra', dest: 'meghalaya', itinerary: '5-day-meghalaya-wonder',
    intro: 'Published estimates for a five-day Meghalaya trip run from about ₹19,000 to ₹50,000 per person for two people sharing a hired car and a room, without flights. The hotel category explains most of that gap. The number of people in the car explains much of the rest.',
    sections: [
      { heading: 'How much does a 5-day Meghalaya trip cost?', blocks: [
        `These are not our prices. They are estimates from [Discover With Dheeraj](${DHEERAJ}) for two people sharing, starting and ending in Guwahati, checked on 2 January 2027.`,
        { table: { head: ['Style', 'Per person, 5 days', 'What it assumes'], rows: [
          ['Backpacker', '₹8,820 to ₹13,100', 'Buses, shared taxis and simple homestays'],
          ['Mid-range', '₹19,250 to ₹27,250', 'A hired small car and rooms at ₹2,500 to ₹4,000'],
          ['Comfort', '₹32,250 to ₹50,250', 'The same car and resort rooms at ₹7,000 to ₹12,000'],
        ] } },
        'A large booking website listed Meghalaya family packages of 4 to 10 days at about ₹16,800 to ₹32,200 per person on the same date. Flights are extra in both cases. We quote each trip separately, so [send your dates](/plan-trip?dest=meghalaya) for a written price.',
      ] },
      { heading: 'Why does the cost per person fall with more people?', blocks: [
        'A car costs the same whether two or four people sit in it. The same source reports ₹3,500 to ₹4,500 a day for a small car with a driver, and warns that these are older quotes. At ₹4,000 a day for five days, the arithmetic looks like this:',
        { table: { head: ['People in the car', 'Car cost in total', 'Car cost per person'], rows: [
          ['2', '₹20,000', '₹10,000'],
          ['3', '₹20,000', '₹6,667'],
          ['4', '₹20,000', '₹5,000'],
        ] } },
        'Five people need a bigger car, so the total goes up again. If you are two couples, sharing one car is often the largest saving available.',
      ] },
      { heading: 'What do cheap Meghalaya packages leave out?', blocks: [
        'Two quotations can be thousands of rupees apart and still describe the same trip. Check these lines:',
        { list: [
          'Car type, and whether it stays with you all day or only for transfers.',
          'Hotel names. "3-star or similar" is not a hotel.',
          'Lunches and dinners. Many packages include breakfast only.',
          'The local guide for Nongriat, boat rides, cave and viewpoint entry fees, and parking.',
          'GST, and peak-date supplements for Christmas, New Year and Durga Puja.',
          'What you get back if heavy rain closes a road.',
        ] },
      ] },
      { heading: 'How can you spend less without spoiling the trip?', blocks: [
        { list: [
          'Travel in early November, late January or March instead of school holidays.',
          'Spend on the Sohra room and save on Shillong, where you only sleep.',
          'Cut a day rather than a hotel grade. Four unhurried days beat five tired ones.',
          'Fly in by early afternoon, so the first night is in Shillong and not an extra one in Guwahati.',
        ] },
        'Self-drive is not a way to save. Renting private cars to tourists for self-drive has reportedly been banned in Meghalaya since June 2025. Compare routes on our [Meghalaya tour packages page](/destinations/meghalaya).',
      ] },
    ],
    faqs: [
      { q: 'How much does a Meghalaya trip cost for a couple?', a: 'Published mid-range estimates are about ₹38,500 to ₹54,500 for two people for five days from Guwahati, without flights. That is twice the per-person figure in the table above. Resort stays cost considerably more.' },
      { q: 'How much does boating at Dawki cost?', a: 'Reports differ: about ₹500 to ₹1,500 per boat, and some from 2025 up to ₹3,000. It depends on the operator and the length of the ride. Agree the price, the time and the number of people before you get in.' },
      { q: 'Is a Meghalaya package cheaper than booking it yourself?', a: 'Sometimes. Buses and shared taxis are cheaper if you travel light and have time. With a private car and hotels the difference is smaller, and what you pay for is one person who rearranges things when a road closes.' },
    ],
    related: ['meghalaya-family-tour', 'meghalaya-honeymoon'],
  },
  {
    slug: 'meghalaya-4-days',
    title: 'Meghalaya Itinerary for 4 Days, 3 Nights From Guwahati',
    description: 'A Meghalaya itinerary for 4 days and 3 nights from Guwahati: two honest routes, what to cut, latest flight times, and when a fifth day is worth it.',
    heading: 'Meghalaya Itinerary for 4 Days From Guwahati',
    name: 'Meghalaya in 4 days',
    card: 'A long weekend with one big choice: the root bridge trek or the river at Dawki.',
    photo: 'nohkalikai', photoAlt: 'Nohkalikai Falls near Sohra, Meghalaya', dest: 'meghalaya', itinerary: '5-day-meghalaya-wonder',
    intro: 'Four days is enough for Shillong, Sohra and one more thing. Choose between the Nongriat root bridge trek and a day at Dawki. Many three-night plans squeeze in both, and then you see most of Meghalaya through a car window.',
    sections: [
      { heading: 'Route A: Sohra and the river at Dawki', blocks: [
        'Take this one on a first visit, in a mixed group, or between November and February when the river is usually at its clearest.',
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Guwahati to Shillong, about 100 km, with a stop at Umiam Lake', 'Shillong'],
          ['2', 'Sohra day trip: Nohkalikai, Seven Sisters viewpoint and Mawsmai Cave', 'Shillong'],
          ['3', 'Dawki boat ride and Mawlynnong, leaving by 7 am', 'Shillong'],
          ['4', 'Shillong to Guwahati, about 3 hours', 'Departure'],
        ] } },
        'You keep one hotel for three nights. That saves packing every morning, at the price of driving back each evening.',
      ] },
      { heading: 'Route B: two nights in Sohra for the root bridge trek', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Guwahati to Sohra through Shillong, about 155 km; start before noon', 'Sohra'],
          ['2', 'Nongriat double-decker bridge with a registered guide', 'Sohra'],
          ['3', 'Waterfall viewpoints at an easy pace, then Shillong', 'Shillong'],
          ['4', 'Shillong to Guwahati', 'Departure'],
        ] } },
        `The trek has about 3,000 to 3,500 steps each way, so nothing else belongs on day 2. Since June 2025 a registered local guide has been compulsory for treks in East Khasi Hills, [according to this 2026 guide](${DHEERAJ}). Read our [root bridge trek guide](/guides/cherrapunji-sohra-living-root-bridges-guide) before you decide.`,
      ] },
      { heading: 'Which flights make four days work?', blocks: [
        'Land in Guwahati by noon on day 1 and leave after 4 pm on day 4. With a late arrival you lose the first evening, and Route B becomes a drive in the dark.',
        'Landing late anyway? Sleep in Guwahati, leave at 7 am, and treat the trip as three days: Shillong and Sohra only.',
      ] },
      { heading: 'What should you leave out?', blocks: [
        { list: [
          'Krang Suri Falls. It is beautiful, and it takes most of a day to reach and return.',
          'Kaziranga. It needs two nights of its own; see the [Kaziranga plan from Guwahati](/trips/kaziranga-from-guwahati).',
          'A second market or museum stop on a driving day. Keep that hour for bad weather.',
        ] },
        'If you can add one day, do. The [5-day Meghalaya itinerary](/itineraries/5-day-meghalaya-wonder) has room for both Sohra and the river.',
      ] },
    ],
    faqs: [
      { q: 'Is 4 days enough for Meghalaya?', a: 'Yes, for Shillong, Sohra and either Dawki or the Nongriat trek. For both, allow five days, or six if you like slow mornings.' },
      { q: 'Can we do Meghalaya in 3 days?', a: 'You can see Shillong and Sohra in three days and two nights. Leave out Dawki, which is about 80 km from Shillong each way.' },
      { q: 'Should we stay in Shillong or Sohra?', a: 'Shillong has more places to eat and suits Route A. Sohra puts you close to the waterfalls and the trek before the day visitors arrive, so it suits Route B.' },
    ],
    related: ['meghalaya-trip-cost', 'meghalaya-with-friends'],
  },
  {
    slug: 'meghalaya-with-friends',
    title: 'Meghalaya Trip With Friends: 5-Day Group Plan & Costs',
    description: 'Plan a Meghalaya trip with friends: a 5-day route with the root bridge trek and a river night, how cars and rooms split by group size, and group rules.',
    heading: 'Meghalaya Trip With Friends: A 5-Day Group Plan',
    name: 'Meghalaya with friends',
    card: 'The root bridge trek, a night by the river and a fair way to split the car.',
    photo: 'krang-suri', photoAlt: 'Krang Suri waterfall in Meghalaya', dest: 'meghalaya', itinerary: '5-day-meghalaya-wonder',
    intro: 'For a group of friends, take five days and put the Nongriat trek in the middle and a night by the Umngot River at the end. Four is the cheapest group size, because four people fill one small car. With five or more you need a bigger vehicle, and the sum changes.',
    sections: [
      { heading: 'A 5-day Meghalaya plan for friends', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Guwahati to Sohra through Shillong, with a stop at Umiam Lake', 'Sohra'],
          ['2', 'Nongriat double-decker root bridge, with a registered guide', 'Sohra'],
          ['3', 'Caves and viewpoints, then down to the river', 'Shnongpdeng'],
          ['4', 'Kayak or boat in the morning, Mawlynnong, then Shillong', 'Shillong'],
          ['5', 'Shillong to Guwahati', 'Departure'],
        ] } },
        'The trek comes before the river for a reason. Legs are sore on day 3, and a boat is a good place to rest them. Travelling in the rains? Swap the river night for Shillong, because boats stop when the water is high.',
      ] },
      { heading: 'How do you split the car by group size?', blocks: [
        `A small car with a driver is reported at about ₹3,500 to ₹4,500 a day in [Discover With Dheeraj's 2026 guide](${DHEERAJ}), which warns that these are older quotes. They are not our prices. At ₹4,000 a day for five days:`,
        { table: { head: ['Friends', 'What you need', 'Car cost per person'], rows: [
          ['2', 'One small car', '₹10,000'],
          ['3', 'One small car', '₹6,667'],
          ['4', 'One small car, with soft bags', '₹5,000'],
          ['5 to 6', 'One larger car', 'Ask for the larger-car rate'],
          ['8', 'Two small cars, or one van', '₹5,000 with two cars'],
        ] } },
        'Seven is the awkward number: one car is too tight and two are half empty. Find an eighth friend, or ask for a van. For hotels and the rest of the budget, see [what a Meghalaya trip costs](/trips/meghalaya-trip-cost).',
      ] },
      { heading: 'What should you agree on before you book?', blocks: [
        { list: [
          'Who is doing the trek. Those who skip it can spend the day at the viewpoints, but then the car has to serve both groups.',
          'Rooms. Two or three to a room cuts the bill; small homestays in Sohra and Shnongpdeng may have only a few.',
          'One person who holds the bookings and the emergency numbers.',
          'What each person pays if somebody drops out. The car costs the same with one friend fewer.',
        ] },
      ] },
      { heading: 'Rules and manners for groups', blocks: [
        'Carry a photo ID for every person, because hotels and homestays have to register guests. Rented self-drive cars have reportedly been banned for tourists since June 2025, so plan on a car with a driver.',
        'Villages around the root bridges and the river go to bed early and keep their lanes clean. Keep music off at night, carry your rubbish out, and ask before you photograph people. Wear a life jacket on the water, and do not swim after drinking.',
      ] },
    ],
    faqs: [
      { q: 'How many days do friends need in Meghalaya?', a: 'Five days covers the root bridge trek, Sohra, a river night and Shillong. With a long weekend, use a four-day route and choose either the trek or the river.' },
      { q: 'Is Nongriat suitable for beginners?', a: 'A healthy beginner can do it slowly, but 3,000 to 3,500 steps each way will hurt the next day. Start early, take a registered guide and turn back if rain makes the steps slippery.' },
      { q: 'Is Shnongpdeng or Dawki better for a group?', a: 'Shnongpdeng suits an overnight stay by the river. Dawki suits a quick boat ride on a day trip. They are on the same river, a few kilometres apart.' },
    ],
    related: ['meghalaya-trip-cost', 'meghalaya-4-days'],
  },
  {
    slug: 'assam-meghalaya-7-days',
    info: true,
    title: 'Assam and Meghalaya in 7 Days: Kaziranga to Sohra',
    description: 'Assam and Meghalaya in 7 days from Guwahati: two nights at Kaziranga, two in Sohra, then Dawki and Shillong, with drive times and operator checks.',
    heading: 'Assam and Meghalaya in 7 Days From Guwahati',
    name: 'Assam and Meghalaya in 7 days',
    card: 'Two Kaziranga safaris, two nights in Sohra and a day at Dawki, without doubling back every evening.',
    photo: 'kaziranga-elephant', photoAlt: 'Elephant in Kaziranga National Park', dest: 'assam-guwahati', itinerary: '6-day-assam-meghalaya-harmony',
    intro: 'Seven days is the right length for Assam and Meghalaya together. You get two safaris at Kaziranga, two nights in Sohra and a full day for Dawki. The common six-day version works too, but it visits Sohra as a day trip and leaves no time for a root bridge trek.',
    sections: [
      { heading: 'The 7-day route, day by day', blocks: [
        { table: { head: ['Day', 'Plan', 'Driving', 'Night'], rows: [
          ['1', 'Guwahati to Kaziranga; rest', 'About 4.5 hours', 'Kaziranga'],
          ['2', 'Morning safari, tea garden, afternoon safari in another range', 'Short', 'Kaziranga'],
          ['3', 'Kaziranga to Shillong', 'About 6 hours', 'Shillong'],
          ['4', 'Shillong to Sohra, with viewpoints and waterfalls', '55 km', 'Sohra'],
          ['5', 'Nongriat trek with a guide, or an easy cave and waterfall day', 'Short', 'Sohra'],
          ['6', 'Sohra, Dawki, Mawlynnong, Shillong', 'The longest hill day', 'Shillong'],
          ['7', 'Shillong to Guwahati, 100 km', 'About 3 hours', 'Departure'],
        ] } },
        'Short of time? Compare it with the [6-day Assam Meghalaya itinerary](/itineraries/6-day-assam-meghalaya-harmony), which keeps both safaris and drops the Sohra nights.',
      ] },
      { heading: 'Why Kaziranga should come first', blocks: [
        'Starting with the park puts the two long drives on days 1 and 3, while everyone is still fresh. It also protects the safaris. If a slot is full, you still have time to change it. At the end of the trip you would not.',
        'Do not book a safari for the afternoon you arrive. The drive from Guwahati takes around 4.5 hours before any stop, and a late flight or a slow road means a lost ticket.',
      ] },
      { heading: 'When can you do Assam and Meghalaya together?', blocks: [
        { table: { head: ['Months', 'Kaziranga', 'Meghalaya'], rows: [
          ['October', 'Opens in stages, range by range', 'Green, with full waterfalls'],
          ['November to February', 'Main season; cold mornings', 'Dry trails and the clearest river'],
          ['March to April', 'Good sightings in short, dry grass', 'Warmer; Sohra gets heavy rain in April'],
          ['May to September', 'Closed during the monsoon', 'Heavy rain'],
        ] } },
        'Season dates are announced each year. Our [Kaziranga safari guide](/guides/kaziranga-national-park-safari-guide) covers ranges and time slots.',
      ] },
      { heading: 'Questions to ask any operator about this route', blocks: [
        { list: [
          'How many safaris are included, in which ranges, and is the jeep private or shared?',
          'Does one car do the whole trip? Local taxi groups in Meghalaya have objected to Assam-registered cars at some sights, so ask how that is handled.',
          'Where is night 3? Some packages drive from Kaziranga straight to Sohra, which is too long.',
          'What happens if the park closes a range?',
        ] },
      ] },
      ASSAM_CHECK,
    ],
    faqs: [
      { q: 'How many days do you need for Assam and Meghalaya?', a: 'Seven days covers Kaziranga, Shillong, Sohra and Dawki at a fair pace. Six is the minimum. With nine or ten, add a night by the river and a night in Guwahati.' },
      { q: 'How far is Kaziranga from Shillong?', a: 'Allow about six hours by road. Treat it as a travel day, with lunch on the way and no sightseeing promised on arrival.' },
      { q: 'Should we start in Kaziranga or Shillong?', a: 'Start in Kaziranga if the wildlife matters most, because you keep a chance to rebook a safari. Start in Shillong only if your flight lands too late for the longer drive.' },
    ],
    related: ['kaziranga-from-guwahati', 'meghalaya-family-tour'],
  },
  {
    slug: 'kaziranga-from-guwahati',
    info: true,
    title: 'Kaziranga From Guwahati: 3-Day Itinerary & Safari Plan',
    description: 'Kaziranga from Guwahati in 3 days: two safaris in two ranges, drive times, what a safari price includes, the best months and how to check an operator.',
    heading: 'Kaziranga From Guwahati: A 3-Day Itinerary',
    name: 'Kaziranga in 3 days',
    card: 'Two nights near the park and two safaris in different ranges, starting and ending in Guwahati.',
    photo: 'assam', photoAlt: 'One-horned rhinoceros in Kaziranga National Park', dest: 'assam-guwahati', itinerary: '6-day-assam-meghalaya-harmony',
    intro: 'Plan three days and two nights for Kaziranga from Guwahati. The drive takes about 4.5 hours each way, so a one-night trip gives you one rushed safari. Two nights give you two, in two different ranges, and a second chance if the first morning is foggy.',
    sections: [
      { heading: 'A 3-day Kaziranga itinerary', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Leave Guwahati by late morning; reach Kaziranga before dark', 'Kaziranga'],
          ['2', 'Morning safari in Kohora, lunch and rest, afternoon safari in Bagori', 'Kaziranga'],
          ['3', 'Tea garden or orchid park, then drive to Guwahati', 'Departure'],
        ] } },
        'Book an evening flight on day 3. Flying from Jorhat instead can shorten the last drive, if the flight times suit you.',
      ] },
      { heading: 'Which range should you book?', blocks: [
        'Kohora first, Bagori second. They opened first for jeeps in the 2026-27 season, and most hotels are within reach of both. Pick Agaratoli as a third safari if you are here for birds.',
        { table: { head: ['Range', 'Position', 'Good for'], rows: [
          ['Kohora', 'Central', 'A first safari, close to many hotels'],
          ['Bagori', 'Western', 'Open grassland and a second safari'],
          ['Agaratoli', 'Eastern', 'Birds and a quieter drive'],
        ] } },
      ] },
      { heading: 'What does a Kaziranga safari price include?', blocks: [
        'Published prices for this season contradict each other, so we will not repeat one here. A full price has several parts: the jeep, park entry for each person, a road toll or vehicle charge, the guard, and camera fees. Entry costs more for foreign nationals.',
        'Ask two things. Is the price per jeep or per seat? And which of those parts are still to pay at the gate?',
      ] },
      { heading: 'Best time for a Kaziranga trip', blocks: [
        'November to April. Mornings from December to February are cold in an open jeep and sometimes foggy, so bring a jacket and a scarf. In March and April the grass is shorter and animals gather near water. The park closes in the monsoon, usually from May until early October.',
        'No operator can promise you a rhino, though Kaziranga is one of the best places in the world to look for one. Seeing a tiger is rare.',
        'If you have a full week, continue to the hills with the [7-day Assam and Meghalaya route](/trips/assam-meghalaya-7-days). For more on the state, see our [Assam and Guwahati page](/destinations/assam-guwahati).',
      ] },
      ASSAM_CHECK,
    ],
    faqs: [
      { q: 'Can you visit Kaziranga from Guwahati in one day?', a: 'Not sensibly. You would spend about nine hours in the car and risk missing the last safari entry. Stay at least one night, and preferably two.' },
      { q: 'How many safaris should we book?', a: 'Two, in different ranges. One can be spoiled by fog or bad luck. A third is worth it for photographers and birdwatchers.' },
      { q: 'Is a jeep or an elephant safari better?', a: 'A jeep covers more ground, seats a family together and is easier to book. Elephant rides raise animal-welfare concerns for many travellers, so a jeep is our suggestion.' },
    ],
    related: ['assam-meghalaya-7-days', 'north-sikkim-itinerary-7-days'],
  },
  {
    slug: 'north-sikkim-itinerary-7-days',
    info: true,
    title: 'North Sikkim Itinerary for 7 Days: Lachen & Lachung',
    description: 'A North Sikkim itinerary for 7 days from Bagdogra: Gangtok, Lachen, Lachung and Yumthang, with 2027 permit rules, altitude and winter road closures.',
    heading: 'North Sikkim Itinerary for 7 Days: Lachen and Lachung',
    name: 'North Sikkim in 7 days',
    card: 'Gangtok, Lachen, Gurudongmar when open, Lachung and Yumthang, with time to acclimatise.',
    photo: 'yumthang', photoAlt: 'Yumthang Valley in North Sikkim', dest: 'sikkim', itinerary: '7-day-sikkim-himalayan-grandeur',
    intro: 'Allow seven days from Bagdogra for North Sikkim: two nights in Gangtok, three in the north, and a last night back in Gangtok. Each traveller needs a Protected Area Permit, and from January 2027 a government-approved operator has to apply for it online. Keep Gurudongmar Lake as a hope rather than a promise, especially in winter.',
    sections: [
      { heading: 'A 7-day North Sikkim itinerary from Bagdogra', blocks: [
        { table: { head: ['Day', 'Plan', 'Night'], rows: [
          ['1', 'Bagdogra or New Jalpaiguri to Gangtok, about 4.5 hours', 'Gangtok'],
          ['2', 'Rumtek and the town; permits checked', 'Gangtok'],
          ['3', 'Gangtok to Lachen, a long mountain drive', 'Lachen'],
          ['4', 'Gurudongmar Lake if open, then on to Lachung', 'Lachung'],
          ['5', 'Yumthang Valley; rest in the afternoon', 'Lachung'],
          ['6', 'Lachung to Gangtok', 'Gangtok'],
          ['7', 'Gangtok to Bagdogra; take an afternoon flight', 'Departure'],
        ] } },
        'This route leaves out Pelling. If monasteries and wide mountain views matter more to you than high valleys, take the [7-day Gangtok and Pelling itinerary](/itineraries/7-day-sikkim-himalayan-grandeur) instead.',
      ] },
      { heading: 'Is North Sikkim open right now?', blocks: [
        'Ask in the week you travel. Roads to Lachen and Lachung have closed for months at a time since the Teesta flood of October 2023, and published reports about reopening dates contradict each other. Snow closes the highest points first.',
        { table: { head: ['Months', 'What usually works', 'Main risk'], rows: [
          ['December to February', 'Lachung and lower Yumthang', 'Snow closes Gurudongmar and Zero Point'],
          ['March to May', 'The whole route; flowers in Yumthang', 'Late snow early on, rain later'],
          ['June to September', 'Little you can rely on', 'Landslides'],
          ['October to November', 'The whole route, with the clearest views', 'Busy Durga Puja and Diwali weeks'],
        ] } },
      ] },
      { heading: 'North Sikkim permits in 2027', blocks: [
        'Indian travellers need a Protected Area Permit for Lachen, Lachung, Yumthang and Gurudongmar. Foreign nationals need further permits and cannot visit Gurudongmar. Permits are reported to cover at least three days, which rules out a one-night dash.',
        `Before you pay, ask the company for the name of the approved agency that files your application. The rules are on the Sikkim Tourism Department's [permit page](${SIKKIM_PAP}), and our [Sikkim permit guide](/guides/sikkim-permits-explained) explains them in plain words.`,
      ] },
      { heading: 'Who should not go to Gurudongmar?', blocks: [
        'The lake is above 17,000 feet. The climb from Lachen gains about 8,000 feet in one morning, and that is hard on anyone.',
        { list: [
          'Leave it out with small children, pregnancy, or any heart or lung condition. Ask a doctor if you are unsure.',
          'Spend two nights in Gangtok and one in Lachen first. Do not go straight up from the plains.',
          'Stay at the lake briefly, and turn back at once with a bad headache, vomiting or confusion.',
        ] },
        'Yumthang is far lower and is a good day for those who stay behind. Read more about [visiting Sikkim](/destinations/sikkim).',
      ] },
    ],
    faqs: [
      { q: 'How many days do you need for North Sikkim?', a: 'Three nights in the north, and seven days in total from Bagdogra. Two nights in the north is possible, but it means very early starts and no spare time if a road closes.' },
      { q: 'Can foreigners visit North Sikkim?', a: 'Lachen, Lachung and Yumthang are possible with the right permits, arranged through an operator. Gurudongmar Lake is not open to foreign nationals. Confirm the rule for your nationality before you book flights.' },
      { q: 'Can we go to North Sikkim in our own car?', a: 'Do not plan on it. Access usually runs through a registered operator with a local vehicle and driver. Ask the operator who files your permit what is allowed for your dates.' },
    ],
    related: ['kaziranga-from-guwahati', 'assam-meghalaya-7-days'],
  },
];

/** The comparison shown on /trips. Every figure repeats what the linked page explains. */
export const TRIP_HUB_SECTIONS = [
  { heading: 'Which trip fits you?', blocks: [
    { table: { head: ['Your trip', 'Days', 'Hardest part', 'Leave out'], rows: [
      ['[With parents](/trips/meghalaya-with-parents)', '5', 'Steps at Elephant Falls, which you can cut short', 'The Nongriat trek and the long Dawki day'],
      ['[With kids](/trips/meghalaya-family-tour)', '6', 'The drive from Sohra to the river', 'Nongriat, unless they are teenagers'],
      ['[Honeymoon](/trips/meghalaya-honeymoon)', '6', 'None, if you skip the trek', 'One-night stops'],
      ['[With friends](/trips/meghalaya-with-friends)', '5', '3,000 to 3,500 steps each way at Nongriat', 'River plans in the monsoon'],
      ['[A long weekend](/trips/meghalaya-4-days)', '4', 'Choosing between the trek and Dawki', 'Krang Suri and Kaziranga'],
      ['[Rhinos only](/trips/kaziranga-from-guwahati)', '3', 'About 4.5 hours by road each way', 'One-night dashes'],
      ['[Rhinos and hills](/trips/assam-meghalaya-7-days)', '7', 'About six hours from Kaziranga to Shillong', 'A safari on arrival day'],
      ['[High valleys in Sikkim](/trips/north-sikkim-itinerary-7-days)', '7', 'Altitude, above 17,000 feet at Gurudongmar', 'Pelling'],
    ] } },
    'Not sure yet? Pick by the hardest part, not by the sights. A route that one person in the group cannot manage is the wrong route for everyone.',
  ] },
  { heading: 'Where does each trip start?', blocks: [
    'Fly to Guwahati for Meghalaya and Kaziranga, and to Bagdogra for Sikkim. Shillong is about three hours from Guwahati by road, and Gangtok about 4.5 hours from Bagdogra. That is why Sikkim and Meghalaya do not belong in the same week. Our [Northeast India itinerary guide](/guides/northeast-india-itinerary-ideas) shows how two weeks can join them.',
  ] },
  { heading: 'When should you go?', blocks: [
    { table: { head: ['Months', 'Good choice', 'Think twice'], rows: [
      ['October to November', 'Waterfalls in Meghalaya, clear views in Sikkim', 'The first half of October in Sohra, which is often still wet'],
      ['December to February', 'The river at Dawki, Kaziranga safaris', 'Gurudongmar Lake, often closed by snow'],
      ['March to April', 'Flowers in Sikkim, wildlife in short grass', 'Sohra in April, with almost 800 mm of rain on average'],
      ['May to September', 'Full waterfalls, if you can change plans', 'Kaziranga, which closes, and mountain roads in Sikkim'],
    ] } },
    'For rain and temperature month by month, read the [best time to visit Meghalaya](/guides/best-time-to-visit-meghalaya) or the [best time to visit Sikkim](/guides/best-time-to-visit-sikkim).',
  ] },
  { heading: 'What will it cost?', blocks: [
    'For Meghalaya, the number of people in the car matters as much as the hotel. We collected published price ranges, with their sources, in [what a Meghalaya trip costs](/trips/meghalaya-trip-cost). The Assam and Sikkim pages are planning information only: ask any operator there for a registration certificate before you pay.',
  ] },
];

/** The trips shown on the homepage. */
export const HOME_TRIPS = ['meghalaya-with-parents', 'meghalaya-4-days', 'meghalaya-family-tour', 'meghalaya-honeymoon', 'meghalaya-with-friends', 'meghalaya-trip-cost'];

/** The trips that follow on from each guide. */
const GUIDE_TRIPS = {
  'sikkim-permits-explained': ['north-sikkim-itinerary-7-days'],
  'best-time-to-visit-sikkim': ['north-sikkim-itinerary-7-days'],
  'gangtok-travel-guide': ['north-sikkim-itinerary-7-days'],
  'kaziranga-national-park-safari-guide': ['kaziranga-from-guwahati', 'assam-meghalaya-7-days'],
  'dawki-shnongpdeng-mawlynnong-guide': ['meghalaya-honeymoon', 'meghalaya-with-friends'],
  'cherrapunji-sohra-living-root-bridges-guide': ['meghalaya-with-friends', 'meghalaya-with-parents'],
  'how-to-reach-shillong-and-meghalaya': ['meghalaya-4-days', 'meghalaya-trip-cost'],
  'best-time-to-visit-meghalaya': ['meghalaya-family-tour', 'meghalaya-honeymoon'],
  'northeast-india-itinerary-ideas': ['assam-meghalaya-7-days', 'meghalaya-4-days'],
  'what-to-pack-for-northeast-india': ['meghalaya-with-friends', 'kaziranga-from-guwahati'],
};
export const tripsForGuide = (slug) => (GUIDE_TRIPS[slug] ?? []).map(tripPage);

export const tripPage = (slug) => TRIP_PAGES.find((trip) => trip.slug === slug) ?? null;
export const tripPhoto = (trip) => `/assets/destinations/${trip.photo}.jpg`;
