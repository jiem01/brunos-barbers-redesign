# Bruno's Barbers — Unofficial Student Redesign

A frontend-only, mobile-responsive redesign of the Bruno's Barbers website,
built as a school quiz project with React and Vite.

> **Disclaimer.** This is an unofficial student project. It is not affiliated
> with, endorsed by, or connected to Bruno's Barbers in any way. Verified
> business facts are attributed to the official site below. Everything else is
> demo data created for this project.

- Official site: <[brunosbarbers.com](https://www.brunosbarbers.com/)>
- GitHub profile: <[github.com](https://github.com/jiem01)>
- Repository: `brunos-barbers-redesign`

## 1. Why Bruno's Barbers

Bruno's Barbers is a full-service barbershop brand serving clients since 1988.
It was chosen because it has a clearly documented identity, a public list of
services and products, and a branch network. That gives a student project
enough real material to work from without inventing facts.

## 2. Verified business background

Every fact below was read on the official site. The source page is listed for
each one.

| Fact | Detail | Source |
| --- | --- | --- |
| What the business does | Full-service barbershop; barbering, styling, grooming | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Founded | Since 1988 | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Vision | To be the leading global Filipino brand in grooming | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Purpose | To create positive and meaningful experiences that bring growth | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Scale | Over 35 years of service; from a single shop to a growing network | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Service categories | Haircut, Hair Styling, Hair Removal, Massages, Stylist, Hand and Foot Care, Scalp Care, Facial Care, Hair Color, Hair Care, Other Services, Hairstyle Guide | [brunosbarbers.com](https://www.brunosbarbers.com/our-services) |
| Verified price | Haircut — PHP 480 | [brunosbarbers.com](https://www.brunosbarbers.com/our-services) |
| Head office | Unit 1501 West Tower, Tektite Towers, Exchange Road, Ortigas Center, Pasig City 1605 | [brunosbarbers.com](https://www.brunosbarbers.com/contact-us) |

**Not stated on the official site:** the founder's name and the full address of
every branch. Where the site did not state something, this project does not
invent it.

### Branch details used in this project

Branch names, addresses, and phone numbers come from
[brunosbarbers.com](https://www.brunosbarbers.com/branches)

| Branch | Address | Phone |
| --- | --- | --- |
| Alabang Town Center | Lower Ground Floor, Service Town, Alabang Town Center, Muntinlupa City | (02) 8842-4365 |
| Festival Mall | Level 2, Expansion Wing, Festival Supermall Filinvest, Alabang, Muntinlupa City | (02) 8831 9023 |
| U.P. Town Center | Level 1, Phase 2, UP Town Center, 216 Katipunan Ave., Diliman, Quezon City | (02) 7003-6681 |
| Salcedo Village | Ground Level, LPL Center, 130 L.P. Leviste St., Salcedo Village, Makati City | (02) 8552-2969 |
| The Podium | Level 4, The Podium, ADB Avenue, Ortigas Center, Mandaluyong City | (02) 8638-5890 |
| Ayala Heights | Level 2, San Antonio Plaza, 1 Capitol Hills Dr, Quezon City | (02) 8287-0728 |

Opening hours shown on the Visit page are demo values and are not confirmed by
the official site. They are labelled as such in the interface.

## 3. Why the current site can be improved

Each item follows the same structure: what was observed on the original page,
what it costs the visitor, what this redesign changes, and how the change was
checked.

### 3.1 Services are split across many tabs

- **Original page and observation:** on
  [brunosbarbers.com](https://www.brunosbarbers.com/our-services) the service categories sit behind
  twelve separate tab headings, with prices nested under each one.
- **Impact on visitors:** comparing what the shop offers and what it costs
  takes several interactions, and the note that prices vary by branch is easy
  to miss.
- **Redesign change:** a single responsive grid of service cards, each with a
  name, a short description, a sample price, and a duration, plus one clear
  note about branch variation.
- **How we checked the change:** the grid was reviewed at 320px, 390px, 768px,
  and 1440px to confirm the cards stack on small screens and expand when there
  is room.
- **Verification status:** *proposal.* The observation comes from reading the
  official page. No formal usability test of the original site was performed.

### 3.2 The home page carries many competing calls to action

- **Original page and observation:** on [brunosbarbers.com](https://www.brunosbarbers.com/) the
  hero area shows "Find a Service" next to a row of four more buttons, among
  them "Browse Our Services", "Shop Bruno's Barbers", "Find a Branch", and
  "Book an Appointment".
- **Impact on visitors:** it is not obvious which action matters most on a
  first visit.
- **Redesign change:** one primary call to action in the hero, one secondary
  path further down, and a closing section that points to branches.
- **How we checked the change:** the hero was reviewed at all four test widths
  to confirm the heading, lead text, and button stay readable and do not
  overlap the image.
- **Verification status:** *proposal.*

### 3.3 Services and products sit on separate journeys

- **Original page and observation:** services live on
  [brunosbarbers.com](https://www.brunosbarbers.com/our-services) and products on
  [brunosbarbers.com](https://www.brunosbarbers.com/our-products) each with its own layout.
- **Impact on visitors:** someone weighing a service against a product has to
  move between two differently structured pages.
- **Redesign change:** a compact, text-only product section on the home page,
  so a visitor sees a sample of both in one scroll.
- **How we checked the change:** the product cards were reviewed at all four
  test widths and confirmed to carry verified names and prices with a clear
  "verified on official site" note.
- **Verification status:** *proposal.*

## 4. Features

- Hash-based single page application. Internal navigation never reloads the
  document.
- Four screens: Home, Services, Team, and Visit, plus an unknown-route
  fallback.
- Mobile-first responsive layout built on the Bootstrap grid and utility
  classes.
- Accessible mobile menu built with React state: a labelled button, plus
  `aria-expanded` and `aria-controls`.
- Reusable components shared between screens.
- Demo data held in separate files and labelled in the interface.
- No console errors or warnings at the time of submission.

## 5. Routes

| Route | Screen |
| --- | --- |
| `#/` | Home — hero, introduction, featured services, products, team preview |
| `#/services` | Services — responsive grid with sample prices |
| `#/team` | Team — grid of fictional demo barber profiles |
| `#/visit` | Visit — grid of branches with verified addresses |
| any other hash | Not-found screen with a link back to Home |

## 6. Stack

| Tool | Version |
| --- | --- |
| React | 19.3.1 |
| React DOM | 19.3.1 |
| Vite | 8.4.1 |
| Bootswatch theme | 5.3.8 (Lux, Bootstrap 5 compatible) |
| Node.js | v24.11.1 |
| npm | 11.21.3 |

Only Bootstrap CSS is used. There are no Bootstrap JavaScript components, no
`react-bootstrap` components, no icon packages, and no other UI libraries.

## 7. Folder structure

```text
brunos-barbers-redesign/
  public/
    favicon.svg
  src/
    assets/
      images/        stock photos used as illustrations
    components/      reusable UI pieces
    data/            demo data in separate files
    hooks/           useHashRoute
    pages/           one file per screen
    utils/           shared helpers
    App.jsx          layout and routing only
    main.jsx         entry point, loads the Bootswatch theme
  index.html
