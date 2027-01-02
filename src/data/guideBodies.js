import { GUIDE_REVISIONS, REVISED_AT } from './guideRevisions.js';
import { reviseGuideSummary } from './contentRevisions.js';

/**
 * The corrected guide texts, used only while the pages are built. Visitors download the finished page, not this file.
 * body replaces the whole text. replace swaps one passage, and afterIntro is added below the first paragraph.
 */
const ext = (href, label) => `<a href="${href}" rel="noopener noreferrer">${label}</a>`;
const EGOV = ext('https://egov.eletsonline.com/2026/12/sikkim-online-permits-nathula/', 'eGov magazine');
const CURLY = ext('https://curlytales.com/india/trending/sikkim-to-introduce-unified-online-permit-system-from-jan-heres-what-tourists-should-know/', 'Curly Tales');
const DHEERAJ = ext('https://discoverwithdheeraj.com/sikkim-permits-rap-pap-ilp-guide/', 'Discover With Dheeraj');
const OUTLOOK = ext('https://www.outlooktraveller.com/News/sikkim-to-increase-tourist-vehicle-entry-fees-from-january-1-2027-check-new-charges', 'Outlook Traveller');

const table = (head, rows) => `<table><thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export const GUIDE_BODIES = {
  'sikkim-permits-explained': {
    body: `<p>Indian travellers can enter Sikkim without a permit, but need a Protected Area Permit for Tsomgo Lake, Nathula and North Sikkim. Since 1 January 2027, those permits are reported to be issued only through an online system used by government-approved travel agents and tour operators. Foreign nationals also need a Restricted Area Permit to enter the state.</p>
<h2>What changed on 1 January 2027?</h2>
<p>Permit applications for protected areas moved to one online system. ${EGOV} reports that approved travel agents and tour operators submit the applications and the Permit Cell at police headquarters approves them. ${CURLY} also describes the change. In practice:</p>
<ul><li>You cannot rely on getting a permit yourself at a counter on the day.</li><li>The operator who applies for you must be on the government's approved list. The first list, announced on 30 December 2026, was reported to have 402 names.</li><li>A mobile app is planned for April 2027. Until it arrives, your operator handles the application.</li><li>An offline process is meant to cover system failures, so ask your operator what happens if the site is down.</li></ul>
<p>The system is only days old. Expect details to change, and ask for the current position when you book.</p>
<h2>Which places in Sikkim need a permit?</h2>
${table(['Place', 'Indian travellers', 'Foreign nationals'], [
    ['Gangtok, Pelling, Ravangla, Namchi', 'No permit for normal sightseeing', 'Restricted Area Permit'],
    ['Tsomgo (Changu) Lake', 'Protected Area Permit', 'Restricted and Protected Area Permits'],
    ['Nathula', 'Protected Area Permit, on opening days', 'Not allowed'],
    ['Lachen, Lachung, Yumthang', 'Protected Area Permit', 'Restricted and Protected Area Permits'],
    ['Gurudongmar Lake', 'Protected Area Permit', 'Not allowed'],
  ])}
<p>Zuluk also needs a Protected Area Permit. Treks such as Dzongri and Goechala have separate permits. This table follows the explanation by ${DHEERAJ}; confirm your exact route, because access can change.</p>
<h2>How do you apply for a Sikkim permit in 2027?</h2>
<ol><li>Fix your dates and the protected places you want to visit.</li><li>Choose an operator and ask for the name of the approved agency that will file the application.</li><li>Send clear copies of each traveller's ID and photographs in the format they ask for.</li><li>Wait for approval before paying for anything you cannot cancel.</li><li>Carry the original ID used in the application, with printed and saved copies of the permit.</li></ol>
<p>Leave a spare day in Gangtok. Approval does not mean the road is open: snow, landslides and local orders can still close it.</p>
<h2>Documents to carry</h2>
<ul><li><strong>Indian adults:</strong> an original voter ID, driving licence or passport, plus passport-size photographs. Sources disagree on whether Aadhaar is accepted for protected areas, so do not rely on it alone.</li><li><strong>Children:</strong> ask the operator which document is accepted, usually a birth certificate or school ID.</li><li><strong>Foreign nationals:</strong> passport, Indian visa, photographs and the Restricted Area Permit.</li></ul>
<h2>Permits for foreign nationals</h2>
<p>A Restricted Area Permit, sometimes called an Inner Line Permit, is needed to enter Sikkim at all. It is reported to be valid for 30 days and extendable once. Protected areas need a further permit arranged by an operator. Nathula and Gurudongmar Lake are closed to foreign nationals, and some nationalities face extra restrictions. Check the department's ${ext('https://www.sikkimtourism.gov.in/rap', 'foreign traveller guidance')} before you book flights.</p>
<h2>Sikkim vehicle entry fees from January 2027</h2>
<p>Sikkim also raised the entry fee for tourist vehicles in designated Reserve Forest areas. ${OUTLOOK} lists these charges:</p>
${table(['Vehicle', 'Gangtok and Pakyong', 'Mangan (North Sikkim)'], [
    ['5 seats, above 1,000 cc', '₹1,500', '₹1,200'], ['6 to 10 seats', '₹2,500', '₹1,500'], ['11 to 15 seats', '₹4,500', '₹2,500'],
    ['Bus, 16 to 20 seats', '₹6,500', '₹3,500'], ['Bus, 21 to 30 seats', '₹7,500', '₹5,500'], ['Bus, over 30 seats', '₹10,000', '₹7,500'],
  ])}
<p>Private motorcycles are listed at ₹750, plus ₹350 for a pillion rider. Ask whether your trip price includes these fees.</p>
<h2>How many days should you allow?</h2>
<p>Tsomgo Lake is a day trip from Gangtok. Permits for North Sikkim are reported to cover a minimum of three days, so a one-night dash to Gurudongmar is not realistic. Our <a href="/trips/north-sikkim-itinerary-7-days">North Sikkim itinerary</a> gives the north three nights. The <a href="/itineraries/7-day-sikkim-himalayan-grandeur">7-day Sikkim itinerary</a> includes Tsomgo but not North Sikkim. The <a href="/destinations/sikkim">Sikkim trip page</a> compares route lengths.</p>
<h2>Check before you travel</h2>
<p>We last checked the reports above on 2 January 2027. The final word is the Sikkim Tourism Department's ${ext('https://www.sikkimtourism.gov.in/pap', 'protected area permit page')}. To plan around the rules, <a href="/plan-trip?dest=sikkim">send us your dates, nationality and the places you want to see</a>.</p>`,
  },
  'best-time-to-visit-sikkim': {
    replace: [['Protected-area routes also require current permits.', 'Protected-area routes also need a permit, which a government-approved operator applies for online from January 2027.']],
    afterIntro: `<h2>Best months for Sikkim at a glance</h2><p>Choose October to mid-December for the clearest mountain views, or March to May for flowers and milder days. Avoid July and August if road closures would ruin your trip.</p>${table(['Months', 'Best for', 'Main risk'], [
      ['March to May', 'Rhododendrons, comfortable days in Gangtok', 'Cloud in the afternoons, late snow up high'],
      ['June to September', 'Green valleys, fewer visitors', 'Landslides and road closures'],
      ['October to mid-December', 'Clear views of Kangchenjunga', 'Busy Durga Puja and Diwali weeks'],
      ['Mid-December to February', 'Snow at altitude', 'Blocked roads to Tsomgo and the north'],
    ])}`,
  },
  'gangtok-travel-guide': {
    replace: [['Tsomgo Lake and Nathula Pass require route-specific permissions and depend on weather and road access.', 'Tsomgo Lake and Nathula Pass need a Protected Area Permit. From January 2027 a government-approved operator has to apply for it online, so arrange it before you arrive. Both roads depend on weather.']],
    afterIntro: `<h2>How many days do you need in Gangtok?</h2><p>Stay three nights. One day goes on the drive up from Bagdogra or New Jalpaiguri, one on Tsomgo Lake and one on Rumtek and the town. With two nights, drop either Tsomgo or Rumtek.</p>`,
  },
  'kaziranga-national-park-safari-guide': {
    afterIntro: `<h2>Kaziranga safari timings and ranges</h2><p>Jeep safaris run twice a day. For 2026-27, morning entry was reported as 7:30 to 10:00 am and afternoon entry as 1:30 to 3:00 pm. Confirm your slot with the park or your hotel, because timings shift with the season.</p>${table(['Range', 'Position', 'Choose it for'], [
      ['Kohora', 'Central', 'A first safari, close to many hotels'],
      ['Bagori', 'Western', 'A second safari through grassland'],
      ['Agaratoli', 'Eastern', 'Birds and a quieter drive'],
      ['Burapahar', 'Far western', 'Hillier ground, when open'],
    ])}<h2>How much does a Kaziranga jeep safari cost?</h2><p>Published prices for 2026-27 disagree, so we do not quote one. The total is usually made up of the jeep, park entry, a guard or guide and camera fees. Ask for that breakdown, and whether the price is per jeep or per seat. See a <a href="/trips/kaziranga-from-guwahati">3-day Kaziranga plan from Guwahati</a>.</p>`,
  },
  'dawki-shnongpdeng-mawlynnong-guide': {
    afterIntro: `<h2>Can you visit Dawki and Mawlynnong in one day from Shillong?</h2><p>Yes, if you leave early. Dawki is about 80 km from Shillong and Mawlynnong about 76 km, on roads that join, so one car can cover both. Go to the river first while it is quiet, then have lunch and walk in Mawlynnong before driving back.</p><h2>How much is boating in Dawki?</h2><p>Reports differ: about ₹500 to ₹1,500 per boat, and some from 2025 up to ₹3,000 for longer rides. Rates are set locally, so agree the price, the length of the ride and the number of people before you get in, and ask for life jackets.</p><h2>When is the best time to visit Dawki river?</h2><p>December to February, early in the morning. The Umngot is usually at its clearest then, and there are fewer boats before 9 am. November and March are often good too.</p>${table(['Months', 'Water', 'Boating'], [
      ['November', 'Clearing after the rains', 'Usually running'], ['December to February', 'Usually clearest', 'Busy at weekends and around New Year'], ['March to April', 'Clear between showers', 'Ask after heavy rain in Sohra'], ['May to September', 'Often brown and fast', 'Often stopped for safety'], ['October', 'Improves through the month', 'Ask that week'],
    ])}<p>One warning: recent visitors report muddy spells caused by roadworks upstream, even in the dry season. Ask for a photo taken that week.</p><h2>Dawki or Shnongpdeng?</h2><p>Choose Dawki for a short boat ride on a day trip. Choose Shnongpdeng, 7 to 8 km away, if you want to camp, swim or spend a night by the river.</p>`,
  },
  'cherrapunji-sohra-living-root-bridges-guide': {
    afterIntro: `<h2>How hard is the Nongriat double-decker root bridge trek?</h2><p>It is hard on the knees going down and hard on the lungs coming up. Expect roughly 3,000 to 3,500 steps each way. Trip reports put the descent at 1.5 to 2.5 hours and the climb back at 2.5 to 4 hours, so start early and keep the whole day free.</p><h2>Is Nongriat suitable for parents or seniors?</h2><p>Only if they climb stairs regularly and comfortably. There is no road to the bridge and no shortcut out if someone gets tired. For most parents and young children, the single-level bridge near Mawlynnong is the better choice. Our <a href="/trips/meghalaya-with-parents">Meghalaya route for parents</a> lists the walking at each sight. Walkers who want more time can stay overnight in a village homestay and climb back in the cool of the morning.</p><h2>How long does the Nongriat trek take?</h2><p>Keep a whole day. This plan uses the slower end of those trip reports, so most healthy walkers will finish with time in hand.</p>${table(['Time', 'Where you are', 'Why'], [
      ['7:00 am', 'Start from Tyrna', 'Cool steps, and daylight to spare'],
      ['By 9:30 am', 'Double-decker bridge', 'Before most day visitors'],
      ['11:00 am', 'Start back after food and rest', 'The climb is the hard half'],
      ['By 3:00 pm', 'Back at Tyrna', 'Daylight left, even in December'],
    ])}<p>Not at the bridge by 10:30? Shorten the rest stop, and do not go on beyond Nongriat. A <a href="/trips/meghalaya-with-friends">5-day plan for friends</a> puts an easy river day after the trek. With only a long weekend, <a href="/trips/meghalaya-4-days">choose between the trek and Dawki</a>.</p>`,
    replace: [['Consider a local guide and ask about current conditions at the start of the route.', 'Take a local guide. Some recent reports say a registered guide is now compulsory in East Khasi Hills, so ask at the start of the route.']],
  },
  'how-to-reach-shillong-and-meghalaya': {
    afterIntro: `<h2>What is the best way to reach Shillong from Guwahati?</h2><p>Go by road. The drive is about 100 km and takes around three hours from Guwahati airport. A shared taxi or bus is cheapest; a private car suits families, luggage and a stop at Umiam Lake. If your flight lands after mid-afternoon, sleep in Guwahati and leave in the morning.</p>${table(['Guwahati to Shillong by', 'Reported cost', 'Good to know'], [
      ['Bus (MTC or ASTC)', 'From about ₹210', 'Roughly 6 am to 5 pm from the Paltan Bazar side; stops at Nongpoh'],
      ['Shared taxi', 'About ₹400 to ₹500 a seat', 'From Paltan Bazar and near the railway station; leaves when full'],
      ['Private car', 'Ask for the full price, with tolls and parking', 'Door to door, and can stop at Umiam Lake'],
    ])}<p>The bus and shared taxi figures are from <a href="https://discoverwithdheeraj.com/meghalaya-travel-guide-2026/" target="_blank" rel="noopener noreferrer">Discover With Dheeraj's 2026 guide</a>. Fares change, so check at the counter. We found no regular shared-taxi stand for Shillong at Guwahati airport: take a prepaid taxi from there, or go to Paltan Bazar first.</p><h2>What is the nearest railway station to Shillong, Meghalaya?</h2><p>Guwahati, about 100 km away in Assam. No passenger train runs to Shillong. Meghalaya's own station, Mendipathar, is in the North Garo Hills and is no use for reaching Shillong.</p><p>Some websites still promise a railway to Byrnihat, on the way to Shillong. In April 2026 <a href="https://theshillongtimes.com/2026/04/14/tetelia-byrnihat-railway-project-effectively-dead/" target="_blank" rel="noopener noreferrer">The Shillong Times reported</a> that the project was effectively dead. Do not plan a trip around it.</p><h2>Should you fly to Shillong or Guwahati?</h2><p>Guwahati for most people, because it has far more flights. Shillong airport at Umroi was reported in July 2026 to have a daily Kolkata flight and two Delhi flights a week, besides a few regional routes. If one of those suits you, it saves the drive up. Keep a day in hand before any flight you cannot miss.</p><h2>How do you get from Meghalaya back to Guwahati?</h2><p>The same way: by road from Shillong, in about three hours. Leave five to six hours before a domestic flight, and more on Sundays and holidays. From Sohra, add the 55 km to Shillong first. From Dawki, sleep in Shillong the night before.</p>`,
  },
  'best-time-to-visit-meghalaya': {
    afterIntro: `<h2>Meghalaya month by month</h2>${table(['Months', 'Waterfalls', 'Dawki water', 'Nongriat trek'], [
      ['October to November', 'Good', 'Clearing', 'Good once steps are dry'],
      ['December to February', 'Thin', 'Usually clearest', 'Good; cold mornings'],
      ['March to May', 'Building', 'Good until the rain builds', 'Wet steps more often; check the day before'],
      ['June to September', 'Fullest', 'Often high and muddy', 'Slippery; best avoided'],
    ])}<p>Going mainly for the boats? See the <a href="/guides/dawki-shnongpdeng-mawlynnong-guide">best time to visit Dawki river</a>, month by month.</p><h2>How much does it rain in Sohra each month?</h2><p>More than most itineraries admit, and far more than in Shillong. Sohra (Cherrapunji) already gets heavy rain in March and April, so "October to April is dry" is only half true.</p>${table(['Month', 'Sohra, average rain', 'Average high and low'], [
      ['January', '16 mm', '17°C and 7°C'], ['February', '54 mm', '19°C and 9°C'], ['March', '364 mm', '21°C and 12°C'], ['April', '792 mm', '23°C and 14°C'],
      ['May', '1,297 mm', '23°C and 16°C'], ['June', '2,608 mm', '23°C and 18°C'], ['July', '2,665 mm', '23°C and 18°C'], ['August', '1,769 mm', '24°C and 18°C'],
      ['September', '1,090 mm', '24°C and 18°C'], ['October', '461 mm', '24°C and 15°C'], ['November', '49 mm', '22°C and 11°C'], ['December', '10 mm', '19°C and 8°C'],
    ])}<p>These are 1991 to 2020 averages, <a href="https://www.janwatchdog.in/tourism/meghalaya/cherrapunji/weather" target="_blank" rel="noopener noreferrer">published from India Meteorological Department data</a>. One year can be very different. For comparison, the <a href="https://city.imd.gov.in/citywx/extreme/climate.php?id=42516" target="_blank" rel="noopener noreferrer">department's own table for Shillong</a> shows about 43 mm in March and 131 mm in April. In those months, sleep in Shillong and go to Sohra on the better day.</p><h2>Is December a good time to visit Meghalaya?</h2><p>Yes. It is the driest month in Sohra and the river at Dawki is usually clear. Waterfalls are thin, nights are cold and the days are short. Hotels in Shillong fill up around Christmas, so book those nights first.</p><h2>Is February a good time to visit Meghalaya?</h2><p>Yes, if Dawki and walking matter more to you than big waterfalls. February is usually dry, the river is often at its clearest and the trails have good grip. Evenings in Shillong are cold, so pack a warm jacket.</p><h2>Is March a good time to visit Meghalaya?</h2><p>The first half is the better half. Days are milder than in winter and Shillong stays fairly dry, but Sohra averages over 300 mm of rain in the month. Keep one spare day, walk in the morning and carry a rain jacket.</p><h2>Is April too wet for Meghalaya?</h2><p>For the Nongriat trek, often yes. Sohra averages about 800 mm in April, and wet stone steps are slippery. Shillong, Mawphlang and Laitlum are easier choices, and rain can cloud the river at Dawki for days.</p><h2>Is October a good time to visit Meghalaya?</h2><p>Choose the second half. The waterfalls are still strong and the hills are green, but the month averages over 400 mm in Sohra. November is much drier.</p>`,
  },
  'northeast-india-itinerary-ideas': {
    afterIntro: `<h2>Which Northeast India route should you choose?</h2><p>Choose by the number of days and what you want most. Do not put Sikkim and Meghalaya in one short trip: they use different airports, and the transfer costs about a day.</p>${table(['You want', 'Days', 'Route'], [
      ['Waterfalls and root bridges', '5', '<a href="/itineraries/5-day-meghalaya-wonder">Meghalaya from Guwahati</a>'],
      ['Rhinos and hills', '6 to 8', '<a href="/itineraries/6-day-assam-meghalaya-harmony">Kaziranga and Meghalaya</a>'],
      ['Mountains and monasteries', '7', '<a href="/itineraries/7-day-sikkim-himalayan-grandeur">Gangtok, Tsomgo and Pelling</a>'],
    ])}<h2>A 7-day North East India itinerary</h2><p>With one week, combine Kaziranga and Meghalaya from Guwahati. It is the widest mix of scenery you can reach without a second flight.</p>${table(['Day', 'Plan', 'Night'], [
      ['1', 'Guwahati to Kaziranga', 'Kaziranga'], ['2', 'Two safaris in different ranges', 'Kaziranga'], ['3', 'Drive to Shillong, about 6 hours', 'Shillong'],
      ['4', 'Shillong to Sohra', 'Sohra'], ['5', 'Root bridge trek, or caves and waterfalls', 'Sohra'], ['6', 'Dawki and Mawlynnong', 'Shillong'], ['7', 'Shillong to Guwahati', 'Departure'],
    ])}<p>The <a href="/trips/assam-meghalaya-7-days">7-day Assam and Meghalaya route</a> explains the drives and what to ask an operator. With one day less, use the <a href="/itineraries/6-day-assam-meghalaya-harmony">6-day Assam Meghalaya itinerary</a>.</p><h2>A 10-day North East India itinerary</h2><p>Ten days lets you slow the same route down. Use the three extra nights for a stop by the river at Shnongpdeng, a night in Nongriat and an evening in Guwahati. Adding Sikkim is possible, but a flight or a long train ride to Bagdogra uses up most of a day and leaves about four days there.</p><h2>A 14-day North East India itinerary with Sikkim</h2><p>Two weeks is the shortest trip in which we would join Meghalaya and Sikkim. Fly into Guwahati and out of Bagdogra, so that you never drive the same road twice.</p>${table(['Days', 'Base', 'What you do'], [
      ['1 to 2', 'Kaziranga', 'Drive in, then two safaris'], ['3', 'Shillong', 'Travel day'], ['4 to 5', 'Sohra', 'Waterfalls, caves or the root bridge trek'], ['6 to 7', 'Dawki or Shnongpdeng, then Guwahati', 'River morning, then back to the plains'],
      ['8', 'Gangtok', 'Flight or train to the Bagdogra area, then about 4.5 hours by road'], ['9 to 10', 'Gangtok', 'Rumtek, then Tsomgo Lake with a permit'], ['11 to 13', 'Pelling', 'Ravangla on the way; monasteries and a spare morning for the view'], ['14', 'Bagdogra', 'Afternoon flight'],
    ])}<p>Check the day 8 connection before you book anything else. For the high valleys instead of Pelling, use the <a href="/trips/north-sikkim-itinerary-7-days">North Sikkim itinerary</a>.</p><h2>Which airport should you fly into?</h2><p>Guwahati for Assam and Meghalaya, Bagdogra for Sikkim. Booking into one and out of the other saves a day on any trip that covers both.</p><p>Travelling with others? See routes for <a href="/trips/meghalaya-with-parents">parents</a>, <a href="/trips/meghalaya-family-tour">children</a>, <a href="/trips/meghalaya-honeymoon">couples</a> and <a href="/trips/meghalaya-with-friends">friends</a>. For a long weekend, there is a <a href="/trips/meghalaya-4-days">4-day Meghalaya itinerary</a>.</p>`,
  },
  'what-to-pack-for-northeast-india': {
    afterIntro: `<h2>What to pack for each route</h2>${table(['Route', 'Do not forget'], [
      ['<a href="/destinations/meghalaya">Meghalaya</a>', 'Shoes with grip, rain jacket, dry bag for your phone, cash'],
      ['<a href="/destinations/assam-guwahati">Kaziranga and Guwahati</a>', 'Muted clothes, binoculars, a scarf for dust, a warm jacket for morning safaris'],
      ['<a href="/destinations/sikkim">Sikkim</a>', 'Thermal layers, gloves, sunglasses, original voter ID, driving licence or passport, photographs'],
    ])}<h2>What should you wear in Meghalaya, month by month?</h2><p>Dress for Sohra, because it is the wettest stop on most routes. The temperatures are long-term averages; the <a href="/guides/best-time-to-visit-meghalaya">Meghalaya season guide</a> has the rain for each month.</p>${table(['Months', 'Sohra, high and low', 'Wear'], [
      ['December to February', '17 to 19°C by day, 7 to 9°C at night', 'Fleece, warm jacket, socks for the evening; a light rain layer'],
      ['March to May', '21 to 23°C by day, 12 to 16°C at night', 'T-shirts, one sweater, a proper rain jacket'],
      ['June to September', '23 to 24°C by day, 18°C at night', 'Quick-drying clothes, sandals with grip, two sets for wet days'],
      ['October to November', '22 to 24°C by day, 11 to 15°C at night', 'T-shirts, a sweater, a rain jacket in October'],
    ])}<h2>What do you need for the Nongriat root bridge trek?</h2><ul><li>Shoes you have already worn in, with a firm grip on wet stone.</li><li>A small backpack, so both hands are free on the steps.</li><li>Water, a snack, cash and a charged phone in a dry bag.</li><li>A spare T-shirt and socks for the drive back.</li></ul><p>The <a href="/guides/cherrapunji-sohra-living-root-bridges-guide">root bridge guide</a> explains how hard the climb is.</p>`,
  },
};

/** A published guide with its corrections, for the page that is being built. */
export const reviseGuide = (live) => {
  const guide = reviseGuideSummary(live);
  const revision = GUIDE_BODIES[live.slug];
  if (!live.body || !revision || !GUIDE_REVISIONS[live.slug] || !(live.updatedAt < REVISED_AT)) return guide;
  const { body, replace = [], afterIntro = '' } = revision;
  for (const [from] of replace) if (!live.body.includes(from)) throw new Error(`${live.slug}: the passage to correct is missing: ${from}`);
  const text = body ?? replace.reduce((html, [from, to]) => html.replace(from, () => to), live.body).replace('</p>', () => `</p>${afterIntro}`);
  return { ...guide, body: text };
};
