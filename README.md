# Astor Hotels website: page scope for development

Static design build of the Astor Hotels (Archer Hospitality) group site. **7 pages in total**, each a complete standalone HTML file at its own URL.

## Page list

| # | Page | URL slug | File |
|---|------|----------|------|
| 1 | Homepage | `/` | `index.html` |
| 2 | The Astor Kolkata | `/astor-kolkata/` | `astor-kolkata/index.html` |
| 3 | The Astor Goa (Candolim) | `/astor-goa/` | `astor-goa/index.html` |
| 4 | Casa Anjuna by The Astor | `/casa-anjuna/` | `casa-anjuna/index.html` |
| 5 | Casa Vagator by The Astor | `/casa-vagator/` | `casa-vagator/index.html` |
| 6 | DoubleTree by Hilton, Agra | `/doubletree-agra/` | `doubletree-agra/index.html` |
| 7 | Goa destination (all three Goa hotels) | `/goa/` | `goa/index.html` |

Our Story, Dining, Hotels and Contact are **sections of the homepage**, not separate pages: `/#story`, `/#experiences`, `/#hotels`, `/#contact` (Contact is the footer, present on every page).

## Sections on each page

Every page shares the same header (logo, Destinations menu, Hotels, Dining, Our Story, Contact, Check rates; mobile menu drawer) and footer (contact numbers, destinations, social).

1. **Homepage** `/`: hero slideshow of the five hotels with booking bar · intro ("Three Destinations, Five Hotels…") with key figures · photo strip (drag/arrows) · Find Your Stay (hotel cards, filter by city) · The Taj, the Coast and the City (Kolkata, Goa, Agra) · Signature Tables and Bars (dining cards) · Our Story (Archer Hospitality, timeline).
2. **The Astor Kolkata** `/astor-kolkata/`: hero + booking bar · section menu · overview with key figures · The Astor Promise · photo gallery · Rooms and Suites (cards with room detail pop-up) · Dining (Deck88, Kebab-e-Que, Phoenix, Cheers) · Events (Occasions Worthy of a Landmark) · Getting Here (address, nearby, airports and rail) · reservations · More Astor Hotels.
3. **The Astor Goa** `/astor-goa/`: hero + booking bar · overview with key figures · Astor Promises · photo gallery · All-Suite Accommodation (cards with suite detail pop-up) · Dining (Deck 88, Astor Baking Company, Plush Pool Bar) · Amenities · Experiences (Fun, Laze, Explore, Celebrate; hover or tap to reveal) · Media & Recognition · FAQs · Getting Here · reservations · More Astor Hotels. No section menu on this page, by request.
4. **Casa Anjuna** `/casa-anjuna/`: hero + booking bar · section menu · overview with animated key figures · Astor Promises · photo gallery (opens full screen) · Accommodation (4 room categories, detail pop-up) · Slow Days in the Garden (expanding photo panels) · Getting Here (distance bars) · reservations · More Astor Hotels.
5. **Casa Vagator** `/casa-vagator/`: same structure as Casa Anjuna, with 5 room categories.
6. **DoubleTree by Hilton, Agra** `/doubletree-agra/`: hero + booking bar · section menu · overview with key figures · photo gallery · Forts and Marble by Day, the Pool by Evening (pool, ballroom and lawn, rooms) · Getting Here · reservations · More Astor Hotels.
7. **Goa** `/goa/`: hero + booking bar · One Astor Experience (the three Goa hotels by mood: Fun, Laze, Explore) · Astor Promises compared across the three hotels · Media & Recognition · Beyond Goa (Kolkata and Agra).

## How the files fit together

- `styles.css`: all styling. `data.js`: all content (hotels, rooms, dining, promises, page lists). `app.js`: rendering and interactions (menus, booking bar, sliders, pop-ups).
- Each page's `<body>` names its page and the path back to the site root: `<body data-page="casa-anjuna" data-root="../">`.
- Page files contain their full rendered markup, so every section is readable in the HTML source. `app.js` re-renders the same markup from `data.js` on load and adds the interactions.
- To change content, edit `data.js`, then rebuild the page files:
  ```
  python3 -m http.server 8765
  node _build/build-pages.js
  ```
  (`_build/template.html` is the shared page shell; the build needs the `playwright` package.)
- Old links such as `/#casa-anjuna` redirect to `/casa-anjuna/`.
- URLs end in `/` (folder + `index.html`), so any static host serves them as clean slugs. Open the site through a web server, not by double-clicking the files.

## Open items before launch

- Room photography for Casa Anjuna and Casa Vagator (room cards currently use property photos).
- Agra restaurant name and photo for the homepage dining section.
- Content for Casa Anjuna, Casa Vagator and Agra to be confirmed by the client.
- The page asks search engines not to index it (`<meta name="robots" content="noindex, nofollow">`). Remove that tag at launch.
