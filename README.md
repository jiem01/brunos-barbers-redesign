# Bruno's Barbers - Unofficial Student Redesign

A redesign of the Bruno's Barbers website that I built for a school quiz. It is
a single page app made with React and Vite, and it works on phones as well as
on desktop.

Before anything else: this is an **unofficial student project**. It is not
affiliated with, endorsed by, or connected to Bruno's Barbers in any way. Every
business fact I used comes from their official site, and I listed the pages at
the bottom of each section. Everything else, like the team profiles and most of
the prices, is demo data that I made up for the school requirement.

- Official site I based this on: [brunosbarbers.com](https://www.brunosbarbers.com/)
- My GitHub profile: [github.com/jiem01](https://github.com/jiem01)
- Repository: [github.com/jiem01/brunos-barbers-redesign](https://github.com/jiem01/brunos-barbers-redesign)

## 1. Why I chose Bruno's Barbers

I picked Bruno's Barbers because it is a well known Filipino barbershop chain
with a long history. Their site already has a lot of information, so I did not
have to invent anything just to have content. They also list their services,
their products, and their branches openly, which gave me enough real material
for four screens.

## 2. Background of the business

I read all of this on their official site. The page where I found each fact is
listed beside it.

| Fact | What it says | Where I read it |
| --- | --- | --- |
| What the business does | A full service barbershop offering barbering, styling and grooming | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| When it started | "Since 1988" | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Vision | To be the leading global Filipino brand in grooming | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Purpose | To create positive and meaningful experiences that bring growth | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| How long it has been running | Over 35 years, from a single shop to a growing network | [brunosbarbers.com](https://www.brunosbarbers.com/who-we-are) |
| Service categories | Haircut, Hair Styling, Hair Removal, Massages, Stylist, Hand and Foot Care, Scalp Care, Facial Care, Hair Color, Hair Care, Other Services, Hairstyle Guide | [brunosbarbers.com](https://www.brunosbarbers.com/our-services) |
| A price I could verify | Haircut - PHP 480 | [brunosbarbers.com](https://www.brunosbarbers.com/our-services) |
| Head office | Unit 1501 West Tower, Tektite Towers, Exchange Road, Ortigas Center, Pasig City 1605 | [brunosbarbers.com](https://www.brunosbarbers.com/contact-us) |

One thing their site never states is the name of the founder. It also does not
list a complete address for every single branch. I did not guess or fill in the
blanks for those. If the site did not say it, my project does not claim it.

### Branches I included

These names, addresses and phone numbers are all from
[brunosbarbers.com](https://www.brunosbarbers.com/branches).

| Branch | Address | Phone |
| --- | --- | --- |
| Alabang Town Center | Lower Ground Floor, Service Town, Alabang Town Center, Muntinlupa City | (02) 8842-4365 |
| Festival Mall | Level 2, Expansion Wing, Festival Supermall Filinvest, Alabang, Muntinlupa City | (02) 8831 9023 |
| U.P. Town Center | Level 1, Phase 2, UP Town Center, 216 Katipunan Ave., Diliman, Quezon City | (02) 7003-6681 |
| Salcedo Village | Ground Level, LPL Center, 130 L.P. Leviste St., Salcedo Village, Makati City | (02) 8552-2969 |
| The Podium | Level 4, The Podium, ADB Avenue, Ortigas Center, Mandaluyong City | (02) 8638-5890 |
| Ayala Heights | Level 2, San Antonio Plaza, 1 Capitol Hills Dr, Quezon City | (02) 8287-0728 |

The opening hours on the Visit screen are demo values. I made them up because
the site did not show them, and I labelled them as demo in the interface.

## 3. Why I think their current site needs improvement

I spent time on their site before I started building, and these are the three
things I noticed. For each one I wrote down what I saw on their page, why I
think it is a problem for a visitor, what I changed in my version, and how I
checked that my version actually fixed it.

### 3.1 The services are split across a lot of tabs

- **What I saw:** on [their services page](https://www.brunosbarbers.com/our-services), the services are grouped behind twelve separate tab headings. You have to click through them one by one, and the prices are nested inside each tab.
- **Why it is a problem:** to compare what the shop offers and how much it costs, a visitor has to click through several tabs. The note that says prices vary per branch is also easy to scroll past.
- **What I changed:** I put the services in one responsive grid instead. Each card shows the name, a short description, a sample price and a duration, and there is one clear note about prices varying by branch.
- **How I checked it:** I looked at the grid at 320px, 390px, 768px and 1440px. The cards stack one per row on the smallest screens and spread out when there is room.
- **Honest status:** this is a proposal based on reading their page. I did not run a formal usability test on their site.

### 3.2 The home page asks you to do too many things at once

- **What I saw:** on [their home page](https://www.brunosbarbers.com/), the hero area has "Find a Service" right next to four more buttons. Those are "Browse Our Services", "Shop Bruno's Barbers", "Find a Branch" and "Book an Appointment".
- **Why it is a problem:** when everything is highlighted, nothing stands out. On a first visit it is not clear which one you are supposed to click.
- **What I changed:** my hero has one main button. There is a single secondary link further down the page, and a closing section that points to the branches.
- **How I checked it:** I reviewed the hero at all four test widths to make sure the heading, the text and the button stay readable and do not run over the image.
- **Honest status:** this is a proposal.

### 3.3 Services and products are on two separate journeys

- **What I saw:** the services live on [one page](https://www.brunosbarbers.com/our-services) and the products live on [another](https://www.brunosbarbers.com/our-products). The two pages are laid out differently from each other.
- **Why it is a problem:** if you are deciding between booking a service and buying a product, you have to switch between two pages that do not look related.
- **What I changed:** I added a small text-only product section to my home page, so you can see a sample of both in one scroll.
- **How I checked it:** I reviewed the product cards at all four test widths and made sure they show the verified names and prices with a clear note saying the details come from the official site.
- **Honest status:** this is a proposal.

## 4. Features

- Hash-based single page app. Moving between screens never reloads the page.
- Four screens: Home, Services, Team and Visit, plus a fallback for unknown links.
- Mobile-first layout, built with the Bootstrap grid and utility classes.
- Mobile menu built with React state instead of Bootstrap's JavaScript. It has a labelled button, plus `aria-expanded` and `aria-controls`.
- Reusable components, so the same card is used in more than one screen.
- Demo data kept in separate files and labelled in the interface.
- No console errors or warnings at the time I submitted this.

## 5. Routes and what each screen is for

You can get to every screen by clicking the navigation, or by typing the route
straight into the address bar. Because it is a single page app, the routes
come after a `#`.

| Route | Screen | What is on it |
| --- | --- | --- |
| `#/` | Home | This is my landing page, so it answers the three main questions: who Bruno's Barbers is, what they offer, and who the team section represents. It has a hero with one call to action, a short introduction, three featured services, three verified products, a three-person team preview, and a closing link to Visit. |
| `#/services` | Services | Six service cards in a responsive grid. Each one has a name, a description, a sample price and a duration, and there is a note that prices vary by branch. This screen reuses the same `ServiceCard` component as Home. |
| `#/team` | Team | Four fictional barber profiles in a responsive grid. Every card says "Demo profile - not an actual employee" so nobody mistakes them for real staff. This screen reuses the same `TeamCard` component as Home. |
| `#/visit` | Visit | Six branch cards with the verified names, addresses and phone numbers, plus clearly labelled demo opening hours. |
| anything else | Not found | A short message saying the page does not exist, with a button back to Home. |

## 6. Stack and versions

| Tool | Version |
| --- | --- |
| React | 19.3.1 |
| React DOM | 19.3.1 |
| Vite | 8.4.1 |
| Bootswatch theme | 5.3.8 (Lux, Bootstrap 5 compatible) |
| Node.js | v24.11.1 |
| npm | 11.21.3 |

I only use Bootstrap CSS. There are no Bootstrap JavaScript components, no
`react-bootstrap` components, no icon packages and no other UI libraries. Lux
is the single stylesheet I load, instead of the default Bootstrap CSS.

## 7. Folder structure

```text
brunos-barbers-redesign/
  public/
    favicon.svg
  research/          my reference notes, not part of the build
  src/
    assets/
      images/        stock photos I used as illustrations
    components/      reusable UI pieces
    data/            demo data in separate files
    hooks/           useHashRoute
    pages/           one file per screen
    utils/           shared helpers
    App.jsx          layout and routing only
    main.jsx         entry point, loads the Bootswatch theme
  index.html
```

## 8. Reusable components

These are the components I built, and where I used each one.

| Component | Used on | What it does |
| --- | --- | --- |
| `Hero` | Home, Services, Team, Visit | The opener of a page: heading, lead text, image and one call to action |
| `SectionHeading` | All screens | Keeps the eyebrow, heading and lead text consistent between sections |
| `ServiceCard` | Home, Services | One service with its description, sample price and duration |
| `ProductCard` | Home | One product with its category, name and verified price |
| `TeamCard` | Home, Team | One demo barber profile |
| `BranchCard` | Visit | One branch with its address and phone |
| `Navbar` | All screens | The navigation, including the mobile menu |
| `Footer` | All screens | The project disclaimer |

The screen files themselves only hold layout and which data to show, so the same
card always looks the same wherever it appears.

## 9. How the single page app works

The routing is handled by one small hook I wrote, `src/hooks/useHashRoute.js`.
It listens to the browser's `hashchange` event instead of using a router
library, so there is no extra dependency. It handles:

- internal links written as `#/...`, without me ever calling `window.location.href` for a route inside the site;
- the browser's Back and Forward buttons;
- visiting a route directly, like `#/services`;
- an unknown route, which shows the fallback screen with a link back to Home.

The `hashchange` listener is removed when the hook unmounts, so nothing is left
behind. The `Navbar` and `Footer` stay mounted around the current screen, so
only the middle of the page changes when you move around. The Console stays
clean while navigating, and the Network tab never shows a new document request.

## 10. Naming conventions

- Components and their files use PascalCase, like `ServiceCard.jsx`.
- Variables and object fields use camelCase, like `pricePhp`.
- Image files use kebab-case, like `hero-barbershop.jpg`.
- I use stable string ids as the React list keys.
- Money is stored as a number, like `pricePhp: 480`, and formatted for display with `Intl.NumberFormat`.

## 11. Which data is real and which is demo

I think this part matters, so here it is clearly.

| Data | Where it came from |
| --- | --- |
| Branch names, addresses and phone numbers | Verified on the official site |
| Product names and prices | Verified on the official site |
| The Haircut price (PHP 480) | Verified on the official site |
| All the other service prices and durations | Demo samples, made up for this project |
| Team profiles | Fictional, not actual employees |
| Opening hours | Demo values, not confirmed by the official site |
| The business history and vision text | Verified on the official site |

Wherever something is demo, I labelled it in the interface with "Demo profile",
"Demo sample price" or "Demo hours".

## 12. How to run this project

These steps work on both Windows and macOS. I wrote them out fully, assuming
you have never opened this project before.

### 12.1 What you need installed first

- **Node.js v20.19 or newer.** v22.12+ also works, and v24 is what I built this with. Get the LTS installer from [nodejs.org](https://nodejs.org/en/download) and run it. To check what you already have, run `node --version`.
- **npm**, which comes with Node.js. Check it with `npm --version`.
- **Git**, from [git-scm.com](https://git-scm.com/downloads). Check it with `git --version`.

### 12.2 Open a terminal

- **Windows:** press the Start button, type `PowerShell`, and open **Windows PowerShell**. This is what I tested the commands on.
- **macOS:** press `Cmd + Space`, type `Terminal`, and press Enter.

All the commands below are typed into that one window.

### 12.3 Download the project

Pick a folder you are happy to work in, then run these three commands one at a
time:

```bash
git clone https://github.com/jiem01/brunos-barbers-redesign.git
cd brunos-barbers-redesign
npm install
```

The first command downloads the project. The second moves your terminal into
the new folder, and every command after this has to be run from inside it. The
third downloads all the dependencies and can take a minute or two.

### 12.4 Start the development server

```bash
npm run dev
```

When it finishes, the terminal prints a local URL, usually
`http://localhost:5173/`. Open that in your browser. To stop the server, click
the terminal window and press `Ctrl + C`, which is the same on Windows and
macOS.

### 12.5 Open the screens

Since this is a single page app, the routes go after a `#`. You can click the
navigation, or type these directly:

- `http://localhost:5173/#/` for Home
- `http://localhost:5173/#/services` for Services
- `http://localhost:5173/#/team` for Team
- `http://localhost:5173/#/visit` for Visit

### 12.6 Build and preview the production version

```bash
npm run build
npm run preview
```

`npm run build` creates a `dist/` folder with the optimised files.
`npm run preview` serves that build locally, usually at
`http://localhost:4173/`, so you can check the finished version instead of the
development one.

### 12.7 Check the code style

```bash
npm run lint
```

This runs ESLint over the project. If everything is fine, it prints nothing.

### 12.8 If something does not work

- **`'npm' is not recognized`** - Node.js is not installed, or your terminal was open before you installed it. Close the terminal, open a new one and try again.
- **`EADDRINUSE`, or the port is already in use** - another server is still running. Press `Ctrl + C` in that terminal, or start this one with `npm run dev -- --port 5174`.
- **Blank page after opening the URL** - check the terminal for a red error message, and press `F12` in the browser to read the Console.
- **My changes do not show up in the browser** - press `Ctrl + Shift + R` for a hard refresh.

## 13. Commands I use

| Command | What it does |
| --- | --- |
| `npm install` | Installs all the dependencies |
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint over the project |
| `npm run build` | Makes the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## 14. Images and credits

The photos are all free stock images, and I only used them as illustrations.
They do not show real Bruno's Barbers staff, branches or branded products. I did
not use any photo, product image or logo from their official site. I show the
brand name as text instead.

| File | Source page | Photographer | Licence |
| --- | --- | --- | --- |
| `hero-barbershop.jpg` | https://www.pexels.com/photo/man-in-black-leather-jacket-and-black-hat-standing-beside-brown-wooden-table-3998406/ | CottonBro Studio | Pexels License |
| `about-barber-cutting.jpg` | https://www.pexels.com/photo/man-in-white-and-black-stripe-shirt-wearing-black-cap-3998425/ | CottonBro Studio | Pexels License |
| `services-tools.jpg` | https://www.pexels.com/photo/scissors-and-razors-in-a-barber-shop-20471182/ | Elchino Portrait | Pexels License |
| `visit-interior.jpg` | https://www.pexels.com/photo/man-in-black-t-shirt-sitting-on-black-chair-3993133/ | CottonBro Studio | Pexels License |

The Pexels License lets you use these without crediting anyone. I still listed
them here so there is a record of where each image came from.

## 15. Screenshots

I took these from the production build (`npm run build` then `npm run preview`),
using Chrome's device toolbar for the mobile widths.

### Desktop, 1440px

![Home screen on desktop](screenshots/home_desktop.png)

![Services screen on desktop](screenshots/services_desktop.png)

![Team screen on desktop](screenshots/team_desktop.png)

![Visit screen on desktop](screenshots/visit_desktop.png)

### Mobile, 393px (iPhone 16)

![Home screen on mobile](screenshots/home_mobile.png)

![Services screen on mobile](screenshots/services_mobile.png)

![Team screen on mobile](screenshots/team_mobile.png)

![Visit screen on mobile](screenshots/visit_mobile.png)


## 16. Author

[github.com/jiem01](https://github.com/jiem01)
