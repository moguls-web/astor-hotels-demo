/* Astor Hotels content.
   Sources: astorgoa.com and astorkolkata.com (text and photography, December 2026);
   Casa Anjuna, Casa Vagator and DoubleTree Agra from the client factsheet used in the first draft. */
/* Page context: every page sets <body data-page="..." data-root="...">. data-root is the path back to the site root. */
const ROOT = document.body.dataset.root || '';
const PAGE = document.body.dataset.page || 'home';
const img = n => `${ROOT}assets/img/${n}.webp`;
const go = k => `${ROOT}${k}/`;               /* page URL, e.g. casa-anjuna/ */
const homeLink = id => `${ROOT}#${id}`;       /* a section of the homepage */

const GOA_RES = { phone: ['+91 832 6750 000', '+91 90280 59400'], email: 'reservations@astorgoa.com', whatsapp: '919028059400' };

const GOA_SUITE_AMEN = ['Smart TVs', 'In-room safe', 'Tea and coffee maker', 'Iron and ironing board', 'Hair dryer', 'Baby crib and rollaway bed (on request)*', '24-hour in-suite dining', 'High-speed Wi-Fi', 'Laundry services*'];
const KOL_AMEN = ['24-hour room service', 'Coffee maker', 'Crib and rollaways on request', 'High-speed Wi-Fi', 'In-room safe', 'Satellite TV', 'Work desk'];

const HOTELS = {
  /* ───────────────────────── KOLKATA ───────────────────────── */
  'astor-kolkata': {
    name: 'The Astor Kolkata', city: 'Kolkata', place: 'Shakespeare Sarani, Kolkata',
    tagline: 'A tryst with timeless luxury', tags: 'Heritage · Dining · Nightlife · Est. 1905',
    headline: 'Old-World Charm, <i>New-Age</i> Luxury',
    blurb: 'A heritage boutique landmark on Shakespeare Sarani since 1905, moments from Park Street.',
    intro: [
      'On Shakespeare Sarani since 1905, The Astor Kolkata is one of the city’s last great heritage hotels: restored, not reinvented.',
      'Steps from Park Street and Camac Street, it pairs grand colonial architecture with four award-winning dining venues, elegant rooms and suites, and the kind of unhurried hospitality that Kolkata does best. This is not just a place to stay. It is a place to belong.'
    ],
    facts: [['1905', 'Built'], ['4', 'Dining and nightlife venues'], ['5', 'Room and suite categories']],
    hero: 'kol-facade', card: 'kolkata-hero', gallery: ['kol-hs-1', 'kol-deck88', 'kol-ph-2'],
    rooms: {
      title: 'Rooms and <i>Suites</i>', intro: 'Inspired by colonial décor and finished with plush bedding and modern comforts. Every stay includes the 24-hour Astor Concierge and extended breakfast hours.',
      list: [
        { name: 'Heritage Suite', line: 'Luxurious suite with king bed', meta: ['Up to 4 adults', 'King bed'], imgs: ['kol-hs-1', 'kol-hs-2', 'kol-hs-3'],
          text: 'This sprawling Heritage Suite can accommodate up to four adults. It offers an elegantly designed bedroom, a living room, a studio kitchen and a walk-in wardrobe.',
          glance: [['Guests', 'Up to 4 adults'], ['Bed', 'King'], ['Living', 'Separate living room'], ['Kitchen', 'Studio kitchen'], ['Wardrobe', 'Walk-in']],
          incl: ['24-hour Astor Concierge', 'Complimentary minibar, replenished on the 4th night', 'Extended breakfast hours'], amen: KOL_AMEN },
        { name: 'Penthouse Suite', line: 'Approximately 1,150 sq. ft. with an open terrace', meta: ['1,150 sq. ft.', 'King bed', 'Private terrace'], imgs: ['kol-ph-1', 'kol-ph-2', 'kol-ph-3'],
          text: 'A blend of modern and contemporary design across approximately 1,150 sq. ft. An elegantly designed bedroom, living room, studio kitchen and walk-in wardrobe, with an open terrace made for small get-togethers.',
          glance: [['Area', 'Approx. 1,150 sq. ft.'], ['Bed', 'King'], ['Living', 'Separate living room'], ['Kitchen', 'Studio kitchen'], ['Outdoors', 'Open terrace']],
          incl: ['24-hour Astor Concierge', 'Complimentary minibar, replenished on the 4th night', 'Extended breakfast hours'], amen: KOL_AMEN },
        { name: 'Suite', line: 'Spacious suite with king bed', meta: ['Up to 4 guests', 'King bed'], imgs: ['kol-su-1', 'kol-su-2', 'kol-su-3'],
          text: 'Inspired by colonial décor, our well-sized suites offer a great sense of warmth and comfort. Equipped with modern amenities and plush bedding, they accommodate up to four guests.',
          glance: [['Guests', 'Up to 4'], ['Bed', 'King']],
          incl: ['24-hour Astor Concierge', 'Complimentary minibar, replenished on the 4th night', 'Extended breakfast hours'], amen: KOL_AMEN },
        { name: 'Executive Room', line: 'King or twin bed', meta: ['Up to 3 adults', 'King or twin'], imgs: ['kol-ex-1', 'kol-ex-2', 'kol-ex-3'],
          text: 'A blend of elegance, contemporary design and rich detailing. Our Executive Rooms are spacious and equipped with modern amenities, with plush bedding for up to three adults.',
          glance: [['Guests', 'Up to 3 adults'], ['Bed', 'King or twin']],
          incl: ['24-hour Astor Concierge', 'Extended breakfast hours'], amen: KOL_AMEN },
        { name: 'Deluxe Room', line: 'King or twin bed', meta: ['Up to 2 adults', 'King or twin'], imgs: ['kol-dx-1', 'kol-dx-2', 'kol-dx-3'],
          text: 'A haven of colonial grace. Our Deluxe Rooms blend old-world charm with new-age hospitality, with plush bedding for up to two adults.',
          glance: [['Guests', 'Up to 2 adults'], ['Bed', 'King or twin']],
          incl: ['24-hour Astor Concierge', 'Extended breakfast hours'], amen: KOL_AMEN }
      ],
      policy: 'Check-in from 1:00 PM · Check-out by 11:00 AM · Early check-in and late check-out subject to availability'
    },
    dining: {
      title: 'Where Kolkata Comes to <i>Dine</i> and Unwind', intro: 'From three-generation kebabs to underground beats, The Astor’s venues are destinations in their own right.',
      list: [
        { name: 'Deck88', kind: 'Outdoor café and bar', img: 'kol-deck88', hours: '5:00 PM to midnight',
          text: 'Set against the timeless classic façade of The Astor, Deck88 is an outdoor café and bar adorned with lush greenery and a vertical garden. Small plates alongside Oriental and Continental fare, and one of the most photographed terraces in the city.',
          sig: 'The Suburban · Mario’s Surprise · Roast chilli pork · Grilled Mediterranean greens' },
        { name: 'Kebab-e-Que', kind: 'All-day dining', img: 'kol-kebab', hours: '12:00 PM to midnight',
          text: 'A legend in Kolkata’s food scene, famous for smoky, succulent kebabs and Indian curries. Kebab-e-Que has served the city for over four decades and three generations.',
          sig: 'Gosht boti · Murgh chakori · Badami paneer · Murgh bharta' },
        { name: 'Phoenix', kind: 'Club and bar', img: 'kol-phoenix', hours: '7:00 PM to 4:00 AM',
          text: 'The flagbearer of Kolkata’s underground music scene, with a line-up of the best local and international DJ acts in the country and an exciting selection of beverages and food.',
          sig: 'Phoenix fried prawns · Tangra-style chilli chicken' },
        { name: 'Cheers', kind: 'Victorian pub and bar', img: 'kol-cheers', hours: 'Open 24 hours',
          text: 'The quintessential pub, housed in a 19th-century Victorian building where every brick tells a story. Crafted cocktails and a small-bites menu for evening catch-ups.',
          sig: 'Jaggery Dram · Melon Muse · Adraki punja' }
      ]
    },
    spaces: {
      label: 'Celebrations and events', title: 'Occasions <i>Worthy</i> of a Landmark', intro: 'Heritage halls for weddings, boardrooms and soirées.',
      list: [
        { name: 'Coronation Hall', img: 'kol-coronation', text: 'Weddings, receptions and conferences.' },
        { name: 'Rendezvous', img: 'kol-rendezvous', text: 'Celebrations and soirées.' },
        { name: 'Boardroom', text: 'Meetings and boardroom sessions.' }
      ],
      contact: { label: 'Plan your event', email: 'salesmanager@astorkolkata.com', phone: '+91 99037 20325' }
    },
    promises: { theme: 'kolkata', label: 'Every stay includes', title: 'The Astor <i>Promise</i>', items: [['clock', 'Extended breakfast hours'], ['glass', 'Complimentary minibar in suites*'], ['bell', '24-hour Astor Concierge'], ['music', 'Club Phoenix entry on special event days*'], ['heart', 'Charming hospitality']] },
    quotes: [
      ['This heritage hotel is beautifully maintained, the staff are all nice, and the buffet breakfast is excellent. The location gives easy access to the tourist spots in Kolkata.', 'Guest review'],
      ['Very comfortable beds, phenomenal service. Staff are so friendly and professional. Rooms are cosy and clean.', 'Guest review']
    ],
    nearby: [['Park Street', 'Steps away'], ['Camac Street', 'Steps away']],
    address: '15 Shakespeare Sarani, Kolkata 700071',
    map: 'https://maps.google.com/?q=The+Astor+15+Shakespeare+Sarani+Kolkata+700071',
    contact: { phone: ['+91 98744 40479', '033 2282 9950'], email: 'fom@astorkolkata.com' },
    site: ['astorkolkata.com', 'https://astorkolkata.com'],
    book: { type: 'swift', host: 'astorkolkata.com', url: 'https://www.swiftbook.io/inst/#home?propertyId=483MjEug3tmbvV6EcIjv0e37aCjV1t1NzQ=&JDRN=Y' }
  },

  /* ───────────────────────── THE ASTOR GOA ───────────────────────── */
  'astor-goa': {
    name: 'The Astor Goa', city: 'Goa', place: 'Candolim, Goa', mood: 'Explore',
    tagline: 'Every stay, a suite stay', tags: 'All suites · Hushpitality · Candolim',
    headline: 'An All-Suite <i>Boutique</i> Hotel in Candolim, North Goa',
    blurb: 'An all-suite boutique hotel, 900 metres from Sinquerim Beach.',
    intro: [
      'Just 900 metres from Sinquerim Beach, The Astor Goa offers a stay defined by space, discretion and quiet luxury: an all-suite boutique retreat where contemporary refinement meets the unhurried ease of the coast.',
      'Every suite is generous in proportion and elegant in detail, with a separate living space and curated interiors. Every experience is guided by subtle sophistication, and hospitality that is present without being intrusive.'
    ],
    facts: [['72', 'Suites'], ['900 m', 'To Sinquerim Beach'], ['4.9', 'Tripadvisor, 1,285+ reviews']],
    hero: 'goa-facade', card: 'all-hero', noSubnav: true, gallery: ['goa-pool', 'goa-as-2', 'goa-deck88'],
    rooms: {
      title: 'All-Suite <i>Accommodation</i>', intro: 'Every stay begins with room to breathe: a separate living space and enough room to gather as a family or simply stretch out on your own.',
      list: [
        { name: 'Villa in the Sky', sub: 'The Penthouse', line: 'A private sanctuary set above it all', meta: ['4,650 sq. ft.', 'Up to 10 adults', 'Private terrace pool'], imgs: ['goa-ph-1', 'goa-ph-2', 'goa-ph-3', 'goa-ph-4'],
          text: 'Two elegantly appointed bedrooms, with the flexibility of a four-bedroom configuration for up to ten adults. A private terrace pool, expansive living and dining spaces, and a personal Astor Experience Manager attending discreetly to every detail. Here, exclusivity is not announced. It is simply experienced.',
          glance: [['Area', '4,650 sq. ft.'], ['Bedrooms', '2, or 4 on request'], ['Living', 'Separate living room'], ['Balconies', '2 to 3'], ['Guests', 'Up to 10 adults'], ['Kitchen', 'Full kitchen']],
          perks: ['Two-way airport transfer', 'Flexible check-in and check-out', 'High tea and champagne on arrival', 'Dedicated Astor Experience Manager', 'Private chef and breakfast in the Penthouse', 'Curated coastal itinerary and VIP access'],
          amen: ['Fully equipped kitchen', 'Private terrace pool', 'Walk-in wardrobes', ...GOA_SUITE_AMEN] },
        { name: 'Luxury Suite', line: 'Room for the whole family, and then some', meta: ['1,050 sq. ft.', 'Up to 5 adults', '2 bedrooms'], imgs: ['goa-ls-1', 'goa-ls-2', 'goa-ls-3', 'goa-ls-4'],
          text: 'Two bedrooms, a welcoming living room, a kitchenette and a balcony, for up to five adults or four adults and two children. Space enough for a family, or two couples travelling together, without losing the quiet of a boutique stay.',
          glance: [['Area', '1,050 sq. ft.'], ['Bedrooms', '2'], ['Living', 'Separate living room'], ['Outdoors', 'Balcony'], ['Guests', 'Up to 5 adults, or 4 adults + 2 children'], ['Kitchen', 'Kitchenette']],
          amen: ['Well-appointed kitchenette', 'Sofa cum bed', 'Walk-in wardrobes', ...GOA_SUITE_AMEN] },
        { name: 'Astor Suite', line: 'The suite most guests return to', meta: ['600 sq. ft.', 'Up to 3 adults', 'Balcony'], imgs: ['goa-as-1', 'goa-as-2', 'goa-as-3', 'goa-as-4'],
          text: 'A bedroom, a separate living room with sofa cum bed, a kitchenette and a private balcony. An easy retreat for couples or small families, also available as an interconnected suite when you are travelling as more than two.',
          glance: [['Area', '600 sq. ft.'], ['Bedrooms', '1'], ['Living', 'Separate living room with sofa cum bed'], ['Outdoors', 'Private balcony'], ['Guests', 'Up to 3 adults, or 2 adults + 2 children'], ['Kitchen', 'Kitchenette']],
          amen: ['Well-appointed kitchenette', 'Sofa cum bed', ...GOA_SUITE_AMEN] },
        { name: 'Studio Suite', line: 'Compact, considered, complete', meta: ['450 sq. ft.', 'Up to 3 adults', 'King or twin'], imgs: ['goa-ss-1', 'goa-ss-2', 'goa-ss-3'],
          text: 'Spacious, airy and thoughtfully composed, with refined interiors, an expansive bedroom layout and a cosy living area. Intimate and effortlessly elevated, for a couple or a small family.',
          glance: [['Area', '450 sq. ft.'], ['Layout', 'Bedroom and living space'], ['Bed', 'King or twin'], ['Guests', 'Up to 3 adults']],
          amen: GOA_SUITE_AMEN },
        { name: 'Junior Suite', line: 'An intimate starting point', meta: ['350 sq. ft.', '2 adults + 1 child', 'King or twin'], imgs: ['goa-js-1', 'goa-js-2', 'goa-js-3'],
          text: 'Spacious and thoughtfully designed, with intuitive planning for a stay that feels seamless and refined. Ideal for couples or small families, and also available as an interconnected suite.',
          glance: [['Area', '350 sq. ft.'], ['Bedrooms', '1'], ['Bed', 'King or twin'], ['Guests', '2 adults + 1 child']],
          amen: GOA_SUITE_AMEN }
      ],
      counts: 'Penthouse 02 · Luxury Suite 05 · Astor Suite 33 · Studio Suite 16 · Junior Suite 16',
      policy: 'Check-in from 2:00 PM · Check-out by 12:00 noon · Early check-in and late check-out on request'
    },
    dining: {
      title: 'A Symphony of <i>Taste</i> and Time', intro: 'An all-day dining destination, a bakery that earns its place in your morning, and cocktails by the pool.',
      list: [
        { name: 'Deck 88', kind: 'All-day dining · Coastal, Mediterranean, global', img: 'goa-deck88', hours: 'Breakfast 7:30 AM to noon · Lunch and dinner 12:30 PM to 10:30 PM',
          text: 'India’s coast-to-coast heritage, from Malvan and Goa to the Bay of Bengal, alongside Mediterranean influences and global favourites. Kolkata’s legendary Kebab-e-Que adds its own chapter, where the legacy of Awadhi kebabs meets the spirit of Goa.' },
        { name: 'Astor Baking Company', kind: 'Baked fresh daily', img: 'goa-abc', hours: '7:30 AM to 6:30 PM',
          text: 'Freshly baked sourdough, handcrafted pastries, guilt-free desserts and expertly brewed organic coffee, in a setting that feels relaxed and refined. Open from early, until the last loaf is gone.' },
        { name: 'Plush Pool Bar', kind: 'Poolside bar', img: 'goa-poolbar', hours: '10:00 AM to 8:00 PM',
          text: 'A contemporary local bar inspired by Goa’s tavern culture. Handcrafted cocktails infused with indigenous ingredients, premium Goan spirits, local brews and regional small plates, from leisurely afternoons to golden sunsets.' },
        { name: 'In-Room Dining', kind: 'Around the clock', img: 'goa-ird', hours: '24 hours',
          text: 'Thoughtfully curated cuisine in the privacy of your suite. A leisurely breakfast, a late-night indulgence or a quiet meal between moments, prepared with care and delivered with discretion.' }
      ],
      reserve: { phone: '+91 90280 59412', email: 'deck88@astorgoa.com', note: 'For Deck 88 and the Chef’s Table we recommend booking ahead. The Chef’s Table needs 24 hours’ notice.' }
    },
    spaces: {
      label: 'Amenities', title: 'Thought of <i>Before</i> You Arrive', intro: 'A hotel should feel like it has thought of everything before you arrive. At The Astor, it has.',
      list: [
        { name: 'Immersive Pool', img: 'goa-pool', text: 'Laze on the cabanas, sip on poolside refreshers and leave your worries at the door. With a dedicated section for children.' },
        { name: 'Spa', img: 'goa-spa', text: 'Full-body therapies, massages and facials, with in-suite spa for the Astor Suite, Luxury Suite and Penthouse.' },
        { name: 'Wellness Pavilion', img: 'goa-gym', text: 'A fitness centre with modern equipment, open to all guests.' },
        { name: 'The Astor Lounge', img: 'goa-lounge', text: 'Meetings with a creative twist, and high tea for up to 30.' }
      ]
    },
    experiences: {
      title: 'Fun. Laze. <i>Explore.</i> Celebrate.', intro: 'Experience Goa the Astor way. Moments unfold effortlessly here; the spirit of susegad is not styled, it is simply lived.',
      list: [
        { name: 'Fun', img: 'goa-fun', items: ['Swimming classes, daily, 11 AM', 'Magic show, Friday to Sunday, 3 PM', 'Live music and karaoke, Saturday, 8:30 PM', 'Sunday drunch, from 2:30 PM', 'Cocktail, cupcake and bread making*'] },
        { name: 'Laze', img: 'goa-laze', items: ['A crafted lazy-day plan', 'Cabanas by the pool', 'Wake and bake, Sunday, 11 AM', 'Coffee brewing, Sunday, 11 AM', 'Chef’s Table*'] },
        { name: 'Explore', img: 'goa-explore', items: ['Buggy ride to the nearest beach', 'Curated nearby destinations', 'Culinary trails*', 'Goan food masterclass*'] },
        { name: 'Celebrate', img: 'goa-celebrate', items: ['Birthday parties', 'Anniversaries', 'Community Chef’s Table*', 'Room décor on request'] }
      ],
      note: '*Pre-booking required, subject to availability.'
    },
    promises: { theme: 'goa', label: 'Every suite includes', title: 'Astor <i>Promises</i>', sub: 'The small comforts that come standard with each stay.',
      items: [['ic-breakfast', 'Breakfast Until 11:30 AM*'], ['ic-minibar', 'Complimentary Minibar*'], ['ic-beach', 'Complimentary Beach Drop*'], ['ic-guest', 'Third Guest Stays Free*']] },
    recognition: {
      label: 'Every stay, a suite stay', title: 'Media &amp; <i>Recognition</i>',
      sub: 'No. 1 Boutique Luxury Hotel, West India. A quiet record of the recognition The Astor Goa has received, 2024–2026.',
      awards: [
        ['award-1', 'Goa Leadership Awards 2026', 'Most Preferred Boutique Hotel of the Year'],
        ['award-3', 'Times of India Hotel Awards 2026', 'Best Boutique Hotel, West Zone'],
        ['award-2', 'QuickClean GM Awards 2024', 'Boutique and Resort GM of the Year, Luxury, Western Region']
      ],
      logos: [['logo-tripadvisor', '#2 on Tripadvisor'], ['logo-times', 'Times Hospitality Icons 2025, Goa'], ['logo-bw', 'BW Hotelier'], ['logo-booking', 'Booking.com Traveller Review Awards 2026, 9.1']],
      years: '2024 – 2026'
    },
    faq: [
      ['How far is The Astor from the beach?', 'The Astor Goa is 900 metres from Sinquerim Beach, about a ten-minute walk. A complimentary shuttle runs for guests from 7:00 AM to 7:00 PM.'],
      ['Does The Astor have suites with a private pool?', 'Yes. The Villa in the Sky (Penthouse) has its own private terrace pool. It is the only suite category with one, so it books out early, especially over weekends and in December.'],
      ['Is The Astor Goa good for families?', 'Yes. The Luxury Suite sleeps four adults and two children, interconnected suites are available, the pool has a dedicated section for children, and the third person stays free.*'],
      ['How do I get here from the airport?', 'Manohar International Airport (Mopa) is 33 km away, about 50 minutes by road. Dabolim is 37 km, about 55 minutes. Your Astor Experience Manager can arrange transfers.'],
      ['Why book direct?', 'Booking direct gets you our best rate, the Astor Promises, and a direct line to the team on WhatsApp before and during your stay.']
    ],
    nearby: [['Sinquerim Beach', '900 m'], ['Fort Aguada', '3 km'], ['Calangute', '4 km'], ['Panaji and Fontainhas', 'About 20 min']],
    transit: [['Mopa Airport (GOX)', '33 km · 50 min'], ['Dabolim Airport (GOI)', '37 km · 55 min'], ['Thivim Railway Station', '22 km']],
    address: '22/7, Bammon Vaddo, Candolim, Bardez, Goa 403515',
    map: 'https://maps.app.goo.gl/vbrHcvkUtcGPo3Mf7',
    contact: GOA_RES,
    site: ['astorgoa.com', 'https://www.astorgoa.com/'],
    book: { type: 'swift', host: 'astorgoa.com', url: 'https://www.swiftbook.io/inst/#home?propertyId=282MjDTB4aDKlkPhKhrU4OTU=&JDRN=Y' }
  },

  /* ───────────────────────── CASA ANJUNA ───────────────────────── */
  'casa-anjuna': {
    name: 'Casa Anjuna', by: 'by The Astor', city: 'Goa', place: 'Anjuna, Goa', mood: 'Laze',
    tagline: 'Goa’s laze escape', tags: 'Heritage · Greenery · Leisure · Pet friendly',
    headline: 'A Heritage <i>Escape</i> in the Heart of Anjuna',
    blurb: 'A Portuguese-inspired heritage hotel set in landscaped gardens, close to Anjuna Beach.',
    intro: [
      'Nestled amidst the lush greenery of Anjuna, Casa Anjuna by The Astor brings together Portuguese-inspired architecture, vintage aesthetics, landscaped gardens and relaxed Goan hospitality.',
      'With 24 rooms, an inviting outdoor pool and peaceful garden surroundings, it is an intimate stay for travellers who want to slow down and experience the laid-back side of Goa. Pets up to 10 kg are welcome, subject to the hotel’s pet policy.*'
    ],
    facts: [['24', 'Rooms'], ['700 m', 'To Anjuna Beach'], ['10 kg', 'Pets welcome*']],
    hero: 'anjuna-gate', card: 'anjuna-gate', x: true, gallery: ['anjuna-pool', 'anjuna-room', 'anjuna-court'],
    rooms: {
      title: '<i>Accommodation</i>', intro: 'Four room categories, each with a queen bed and a sit-out to the gardens.', img: 'anjuna-room',
      list: [
        { name: 'Casa Luxury', sub: '1 room', line: 'Separate bedroom and living room', meta: ['1,050 sq. ft.', 'Queen bed'], imgs: ['anjuna-room', 'anjuna-court', 'anjuna-gate'],
          text: 'Queen bed, separate bedroom and living room, private or shared sit-out, balcony in select rooms.',
          glance: [['Size', '1,050 sq. ft.'], ['Bed', 'Queen'], ['Rooms', '1']], amen: ['Separate bedroom and living room', 'Private or shared sit-out', 'Balcony in select rooms'] },
        { name: 'Casa Astor', sub: '6 rooms', line: 'Seating area and a sit-out', meta: ['600 sq. ft.', 'Queen bed'], imgs: ['anjuna-hero', 'anjuna-room', 'anjuna-court'],
          text: 'Queen bed, seating area, private or shared sit-out, balcony in select rooms.',
          glance: [['Size', '600 sq. ft.'], ['Bed', 'Queen'], ['Rooms', '6']], amen: ['Seating area', 'Private or shared sit-out', 'Balcony in select rooms'] },
        { name: 'Executive Room', sub: '12 rooms', line: 'Seating area and a sit-out', meta: ['450 sq. ft.', 'Queen bed'], imgs: ['anjuna-court', 'anjuna-room', 'anjuna-pool'],
          text: 'Queen bed, seating area, private or shared sit-out, balcony in select rooms.',
          glance: [['Size', '450 sq. ft.'], ['Bed', 'Queen'], ['Rooms', '12']], amen: ['Seating area', 'Private or shared sit-out', 'Balcony in select rooms'] },
        { name: 'Deluxe Room', sub: '5 rooms', line: 'Private sit-out in select rooms', meta: ['350 sq. ft.', 'Queen bed'], imgs: ['anjuna-pool', 'anjuna-room', 'anjuna-hero'],
          text: 'Queen bed, private sit-out in select rooms.',
          glance: [['Size', '350 sq. ft.'], ['Bed', 'Queen'], ['Rooms', '5']], amen: ['Private sit-out in select rooms'] }
      ],
      counts: '24 rooms across four categories.'
    },
    spaces: {
      label: 'Dine and unwind', title: 'Slow Days in the <i>Garden</i>', intro: 'Deck88, the in-house restaurant, overlooks the pool with Indian specialities and international cuisine in a charming Goan setting.',
      list: [
        { name: 'Outdoor Swimming Pool', img: 'anjuna-pool', text: 'A refreshing space to unwind amidst the greenery, with poolside dining and a bar.' },
        { name: 'Landscaped Gardens', img: 'anjuna-court', text: 'Peaceful green surroundings for a relaxed holiday.' },
        { name: 'Games and leisure', text: 'Badminton court and pool table for easy days and evenings.' }
      ]
    },
    services: ['Room service', 'Wi-Fi', 'Parking', 'Laundry service', 'Airport transfers and sightseeing on request'],
    promises: { theme: 'goa', label: 'Every stay includes', title: 'Astor <i>Promises</i>', items: [['cup', 'Breakfast or high tea on arrival*'], ['glass', 'Complimentary minibar*'], ['clock', 'Breakfast until noon*'], ['beach', 'Complimentary beach drop*'], ['music', 'VIP nightclub access before 11 PM*']] },
    nearby: [['Anjuna Beach', '700 m'], ['The Goa Collective Bazaar', '1 km'], ['Anjuna Flea Market', '2 km'], ['Ozran Beach', '2 km'], ['Vagator Beach', '4 km'], ['Chapora Fort', '5 km'], ['Assagao', '5 km'], ['Baga Beach', '7 km']],
    transit: [['Mopa Airport', '26 km'], ['Dabolim Airport', '48 km'], ['Thivim Railway Station', '16 km'], ['Karmali Railway Station', '34 km']],
    address: '669/5, D’Mello Vaddo 66, Anjuna, Bardez, North Goa 403509',
    map: 'https://maps.google.com/?q=Casa+Anjuna+by+The+Astor+Anjuna+Goa',
    contact: GOA_RES,
    book: { type: 'site', host: 'astorgoa.com', url: 'https://www.astorgoa.com/' }
  },

  /* ───────────────────────── CASA VAGATOR ───────────────────────── */
  'casa-vagator': {
    name: 'Casa Vagator', by: 'by The Astor', city: 'Goa', place: 'Vagator, Goa', mood: 'Fun',
    tagline: 'Goa’s fun, unleashed', tags: 'Coastal · Sunsets · Beaches · Nightlife',
    headline: 'A Coastal <i>Escape</i> Above Ozran Beach',
    blurb: 'A boutique coastal hotel above Ozran Beach, overlooking the Arabian Sea.',
    intro: [
      'Set along the dramatic coastline of Ozran Beach, Casa Vagator by The Astor is a vibrant boutique hotel overlooking the Arabian Sea.',
      'With 19 rooms, an outdoor pool and an open-air sea-view deck, it brings together coastal charm and the energetic spirit of Vagator. Slow down when you want to, and step into the action when you are ready: beaches, cafés, beach clubs and nightlife are all close by.'
    ],
    facts: [['19', 'Rooms'], ['300 m', 'To Ozran Beach'], ['Sea view', 'Open-air deck']],
    hero: 'vagator-hero', card: 'vagator-hero', x: true, gallery: ['vagator-sunset', 'vagator-pool', 'vagator-loungers'],
    rooms: {
      title: '<i>Accommodation</i>', intro: 'Five room categories, from valley-pool views to a three-bedroom penthouse with a view of the sea.', img: 'vagator-pool2',
      list: [
        { name: 'Sea View Penthouse', sub: '1 penthouse', line: 'Three bedrooms with a partial sea view', meta: ['1,500 sq. ft.', '3 bedrooms'], imgs: ['vagator-sunset', 'vagator-hero', 'vagator-pool2'],
          text: 'Three-bedroom apartment with private living room, partial sea view and sofa bed.',
          glance: [['Size', '1,500 sq. ft.'], ['Bedrooms', '3'], ['Views', 'Partial sea view']], amen: ['Private living room', 'Sofa bed', 'Partial sea view'] },
        { name: 'Casa Luxury', sub: '2 rooms', line: 'Sea-view balcony in select rooms*', meta: ['1,050 sq. ft.', 'Queen bed'], imgs: ['vagator-hero', 'vagator-sunset', 'vagator-loungers'],
          text: 'Queen bed, sofa, private sit-out, sea-view balcony in select rooms.*',
          glance: [['Size', '1,050 sq. ft.'], ['Bed', 'Queen'], ['Rooms', '2']], amen: ['Sofa', 'Private sit-out', 'Sea-view balcony in select rooms*'] },
        { name: 'Casa Astor', sub: '5 rooms', line: 'Valley pool, garden or sea views', meta: ['600 sq. ft.', 'Queen bed'], imgs: ['vagator-pool2', 'vagator-pool', 'vagator-sunset'],
          text: 'Queen bed, sofa, private sit-out. Valley pool, garden or sea views.',
          glance: [['Size', '600 sq. ft.'], ['Bed', 'Queen'], ['Views', 'Valley pool, garden or sea']], amen: ['Sofa', 'Private sit-out'] },
        { name: 'Executive Room', sub: '6 rooms', line: 'Garden or pool views', meta: ['450 sq. ft.', 'Queen bed'], imgs: ['vagator-pool', 'vagator-loungers', 'vagator-pool2'],
          text: 'Queen bed, sofa, private sit-out. Garden or pool views.',
          glance: [['Size', '450 sq. ft.'], ['Bed', 'Queen'], ['Views', 'Garden or pool']], amen: ['Sofa', 'Private sit-out'] },
        { name: 'Deluxe Room', sub: '5 rooms', line: 'Valley pool or garden views', meta: ['350 sq. ft.', 'Queen bed'], imgs: ['vagator-loungers', 'vagator-pool', 'vagator-hero'],
          text: 'Queen bed, minibar, common or private sitting area. Valley pool or garden views.',
          glance: [['Size', '350 sq. ft.'], ['Bed', 'Queen'], ['Views', 'Valley pool or garden']], amen: ['Minibar', 'Common or private sitting area'] }
      ],
      counts: '19 rooms across five categories.'
    },
    spaces: {
      label: 'Unwind', title: 'Sunsets Over the <i>Arabian Sea</i>', intro: 'A pool, a deck and the coastline at your door.',
      list: [
        { name: 'Outdoor Swimming Pool', img: 'vagator-pool', text: 'A refreshing space to relax amidst the coastal surroundings.' },
        { name: 'Open-Air Sea-View Deck', img: 'vagator-sunset', text: 'Take in the views and the atmosphere of Vagator.' },
        { name: 'Beach Access', img: 'vagator-loungers', text: 'Convenient access to the coastline and beachside surroundings.' }
      ]
    },
    services: ['Room service', 'Complimentary Wi-Fi', 'Cab and bike rental assistance', 'Airport transfers on request', 'Laundry service', 'Parking'],
    promises: { theme: 'goa', label: 'Every stay includes', title: 'Astor <i>Promises</i>', items: [['cup', 'Breakfast or high tea on arrival*'], ['glass', 'Complimentary minibar*'], ['clock', 'In-room breakfast until noon*'], ['music', 'VIP nightclub access before 11 PM*']] },
    nearby: [['Ozran Beach', '300 m'], ['Vagator Beach', '1 km'], ['Chapora Fort', '1 km'], ['Chapora Beach', '2 km'], ['Anjuna Beach', '3 km'], ['Morjim Beach', '3 km'], ['Assagao', '4 km'], ['Anjuna Flea Market', '5 km']],
    transit: [['Mopa Airport', '29 km'], ['Dabolim Airport', '50 km'], ['Thivim Railway Station', '19 km'], ['Karmali Railway Station', '30 km']],
    address: '594/4, Ozran Beach Road, near Nine Bar, Vagator, Bardez, Goa 403519',
    map: 'https://maps.google.com/?q=Casa+Vagator+by+The+Astor+Vagator+Goa',
    contact: GOA_RES,
    book: { type: 'site', host: 'astorgoa.com', url: 'https://www.astorgoa.com/' }
  },

  /* ───────────────────────── AGRA ───────────────────────── */
  'doubletree-agra': {
    name: 'DoubleTree by Hilton, Agra', short: 'DoubleTree Agra', city: 'Agra', place: 'Agra, Uttar Pradesh',
    tagline: 'Minutes from the Taj Mahal', tags: 'Taj Mahal · Pool · Celebrations',
    headline: 'A Stay Within <i>Sight</i> of the Taj',
    blurb: 'Minutes from the Taj Mahal, and among the few Agra hotels with views of the monument.',
    intro: [
      'Located minutes from the Taj Mahal, DoubleTree by Hilton Agra is among a select few Agra hotels offering views of this legendary monument.',
      'Come back from a day of forts and marble to an outdoor pool, a relaxed bar, and lawns and a ballroom made for celebrations.'
    ],
    facts: [['Minutes', 'From the Taj Mahal'], ['Pool', 'Outdoor'], ['Lawn', 'And ballroom for events']],
    hero: 'agra-hero', card: 'agra-hero', gallery: ['agra-pool', 'agra-room', 'agra-lawn'],
    spaces: {
      label: 'Stay and celebrate', title: 'Forts and Marble by Day, the <i>Pool</i> by Evening', intro: 'An outdoor pool, a relaxed bar, and a ballroom and lawns made for celebrations.',
      list: [
        { name: 'Outdoor Swimming Pool', img: 'agra-pool', text: 'Unwind after a day of sightseeing.' },
        { name: 'Astor Ballroom and Lawn', img: 'agra-lawn', text: 'Made for weddings and celebrations.' },
        { name: 'Rooms', img: 'agra-room', text: 'A short drive from the Taj Mahal.' }
      ]
    },
    services: ['Plush bar', 'Kids’ club', 'Outdoor swimming pool', 'Astor ballroom and lawn'],
    nearby: [['Taj Mahal', 'Minutes away']],
    address: 'Agra, Uttar Pradesh',
    map: 'https://maps.google.com/?q=DoubleTree+by+Hilton+Agra',
    site: ['hilton.com', 'https://www.hilton.com/en/hotels/agrdtdi-doubletree-agra/'],
    book: { type: 'hilton', host: 'hilton.com', url: 'https://www.hilton.com/en/hotels/agrdtdi-doubletree-agra/' }
  }
};

const CITIES = [
  ['Kolkata', ['astor-kolkata']],
  ['Goa', ['astor-goa', 'casa-anjuna', 'casa-vagator']],
  ['Agra', ['doubletree-agra']]
];

/* Home: dining and experiences rail */
const TASTES = [
  ['kol-deck88', 'Deck88', 'Terrace café and bar · Kolkata', 'astor-kolkata'],
  ['goa-deck88', 'Deck 88', 'All-day dining · Goa', 'astor-goa'],
  ['goa-abc', 'Astor Baking Company', 'Sourdough and coffee · Goa', 'astor-goa'],
  ['kol-phoenix', 'Phoenix', 'Club and bar · Kolkata', 'astor-kolkata'],
  ['goa-poolbar', 'Plush Pool Bar', 'Cocktails by the pool · Goa', 'astor-goa'],
  ['kol-kebab', 'Kebab-e-Que', 'Three generations of kebabs · Kolkata', 'astor-kolkata']
];

/* Home: Archer Hospitality timeline (from the About page on both hotel sites) */
const TIMELINE = [
  ['1905', 'A landmark is built on Shakespeare Sarani, Kolkata.'],
  ['1999', 'Archer’s journey begins with The Astor Kolkata.'],
  ['2012', 'A meticulous restoration preserves its heritage.'],
  ['Hilton', 'A partnership brings DoubleTree by Hilton to Agra.'],
  ['2023', 'The Astor Goa opens in Candolim, all suites.'],
  ['Today', 'Casa Anjuna and Casa Vagator join the family.']
];

/* Home: photo drift (after the intro, before Find Your Stay). [image, hotel, alt, shape] */
const DRIFT = [
  ['kolkata-hero', 'astor-kolkata', 'The red-brick facade of The Astor Kolkata on Shakespeare Sarani', 'sq'],
  ['goa-laze', 'astor-goa', 'Poolside cabanas at The Astor Goa', 'ls'],
  ['anjuna-pool', 'casa-anjuna', 'The garden pool at Casa Anjuna', 'sq'],
  ['vagator-sunset', 'casa-vagator', 'Sunset over the Arabian Sea from Vagator', 'ls'],
  ['goa-ph-4', 'astor-goa', 'The living room of a penthouse at The Astor Goa', 'sq'],
  ['agra-lawn', 'doubletree-agra', 'The lawns at DoubleTree by Hilton, Agra', 'ls'],
  ['kol-deck88', 'astor-kolkata', 'Deck 88 in the evening at The Astor Kolkata', 'sq'],
  ['vagator-pool2', 'casa-vagator', 'The pool among the palms at Casa Vagator', 'ls'],
  ['anjuna-room', 'casa-anjuna', 'A four-poster room at Casa Anjuna', 'sq'],
  ['goa-pool', 'astor-goa', 'The lap pool at The Astor Goa at dusk', 'ls'],
  ['agra-pool', 'doubletree-agra', 'The outdoor pool at DoubleTree by Hilton, Agra', 'sq']
];
