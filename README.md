# Kasapp Redesign (كسّاب)

HCI Project · Phase 2 · Libyan International University
Ahmad Ibrahim El Mufti (4866) · Aya Khaled Abuoud (4834) · Instructor: Dr. Esra Alkharraz

A frontend-only prototype of the Kasapp car marketplace that fixes the 14 usability problems we found in Phase 1 (Norman's principles, Shneiderman's golden rules, Nielsen's severity ratings). There is no backend: listings are sample data in `js/data/`.

> Student concept for a university course. Not affiliated with Kasapp.

## Two pages

| Page | What it is |
|---|---|
| `index.html` | **The presentation.** The landing page GitHub Pages opens first. It is the start of our talk: introduction → Phase 1 recap → "What we did" (one before/after card per problem) → closing. |
| `app.html` | **The app.** The working Kasapp redesign. Every "Try it" button on the presentation deep-links into it, e.g. `app.html#/search?q=تيوتا`. |

### Presenting

- <kbd>→</kbd> <kbd>↓</kbd> <kbd>Space</kbd> <kbd>PageDown</kbd>: next (a presenter clicker works too). In the long "What we did" section it pages through the cards before moving on.
- <kbd>←</kbd> <kbd>↑</kbd> <kbd>PageUp</kbd>: previous · <kbd>F</kbd>: fullscreen
- The progress bar at the top and the dots on the right show where you are; the dots are clickable.
- **Try it** opens that screen of the app in a phone on top of the slide (<kbd>Esc</kbd> closes it). Ctrl/Cmd-click opens it in a new tab instead.
- The phone in the introduction is the live app: you can scroll and tap it. After clicking inside it, click anywhere on the page so the arrow keys move the slides again.
- **Before screenshots (optional):** put the original app's screenshots in `assets/before/` as `1.png` … `14.png` (numbered like the problems). Each card shows its screenshot if the file exists and hides the slot if it doesn't.
- Animations switch off when the computer has *Reduce motion* turned on.

## Run it

It uses ES modules, so open it through a local server, not by double-clicking `index.html`:

- **VS Code:** install the *Live Server* extension, right-click `index.html` → *Open with Live Server*
- **Terminal:** `python -m http.server 8000`, then open http://localhost:8000 (the presentation) or http://localhost:8000/app.html (the app)

On a laptop the app shows inside a phone frame. On a real phone it fills the screen.

## Project structure

```
index.html              Presentation landing page (opens first)
app.html                App shell (top bar, screen area, tab bar)
assets/before/          Optional screenshots of the original app (1.png … 14.png)
css/
  tokens.css            Design tokens: colors, type, spacing, radius (one source of truth)
  base.css              Reset, layout, phone frame on desktop, safe areas
  components.css        Buttons, fields, cards, chips, empty states, toast
  screens.css           Styles for individual screens
  landing.css           Presentation page (dark theme, built on tokens.css)
js/
  app.js                Entry point: renders the shell and switches screens
  landing.js            Presentation page: fix cards, filters, presenter keys, animations
  router.js             Hash router (#/home, #/car/3, #/search?q=...)
  data/                 Sample data: cars, makes & models, cities; fixes.js = the 14 fixes for the presentation
  utils/                Icons, number formatting, car illustrations
  screens/              One file per screen
```

## Problems fixed

| # | Phase 1 problem | Sev. | Fix in the redesign | Where |
|---|---|---|---|---|
| 1 | Search fails silently | 4 | Loading skeleton, then results or a clear "no results" message with suggestions | `screens/search.js` |
| 2 | Free-text car make lets typos in | 3 | Make & model picked from a list when posting; search corrects «تيوتا» → «تويوتا» and says so | `screens/sell.js`, `utils/search.js` |
| 3 | Cards hide year, mileage and city | 3 | Every card shows year · mileage · city, seller type and photo count | `components/carCard.js` |
| 4 | No location or description | 3 | City and description (20+ characters) required when posting; shown on the listing | `screens/sell.js`, `screens/car.js` |
| 5 | Keyboard can't be closed | 3 | «تم» bar above the keyboard + tap outside to close | `app.js` |
| 6 | Fields lose their labels | 2 | Labels always visible above fields, with hints and inline errors | `screens/account.js`, `screens/sell.js` |
| 7 | Login link looks like plain text | 2 | Red underlined link right after «لديك حساب؟», plus a tab switcher | `screens/account.js` |
| 8 | Wrong and repeated listing fields | 2 | «الموديل» shows the model; year shown once in the title and once in specs | `screens/car.js` |
| 9 | Unlabeled icons | 2 | Every icon has a text label (tabs, top bar, chips, badges) | everywhere |
| 10 | Cart icon opens order history | 2 | Receipt icon labelled «طلباتي» | `app.js` |
| 11 | Mixed language and units | 1 | Arabic everywhere; one number format (263,000 كم · 18,000 د.ل) | `utils/format.js` |
| 12 | Dead-end empty order history | 1 | Empty state explains the page and links to browsing; contacts appear there | `screens/orders.js` |
| 13 | Status bar overlaps content | 1 | Safe-area padding on top and bottom bars | `css/base.css` |
| 14 | Inconsistent Arabic spelling | 1 | One consistent wording across all screens | everywhere |
| + | Shneiderman "Enable shortcuts" (not met in Phase 1) | | Recent searches and quick make chips | `screens/search.js`, `screens/home.js` |

## Try these in the demo

- Search **تيوتا** (misspelled) → the app shows Toyota results and tells you it corrected it
- Search **بورش** → clear "no results" page with suggestions
- Sign up with a wrong phone number → inline error; type **91 234 5678** → ✓; the code is **1234**
- Post a car with empty fields → every missing field is marked; the live preview shows the final card
- Call or message a seller → the car appears in «طلباتي»
