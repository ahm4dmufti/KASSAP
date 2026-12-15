# Kasapp Redesign (كسّاب)

HCI Project · Phase 2 · Libyan International University
Ahmad Ibrahim El Mufti (4866) · Aya Khaled Abuoud (4834) · Instructor: Dr. Esra Alkharraz

A frontend-only prototype of the Kasapp car marketplace that fixes the 14 usability problems we found in Phase 1 (Norman's principles, Shneiderman's golden rules, Nielsen's severity ratings). There is no backend: listings are sample data in `js/data/`.

> Student concept for a university course. Not affiliated with Kasapp.

## Run it

It uses ES modules, so open it through a local server, not by double-clicking `index.html`:

- **VS Code:** install the *Live Server* extension, right-click `index.html` → *Open with Live Server*
- **Terminal:** `python -m http.server 8000`, then open http://localhost:8000

On a laptop the app shows inside a phone frame. On a real phone it fills the screen.

## Project structure

```
index.html              App shell (top bar, screen area, tab bar)
css/
  tokens.css            Design tokens: colors, type, spacing, radius (one source of truth)
  base.css              Reset, layout, phone frame on desktop, safe areas
  components.css        Buttons, fields, cards, chips, empty states, toast
  screens.css           Styles for individual screens
js/
  app.js                Entry point: renders the shell and switches screens
  router.js             Hash router (#/home, #/car/3, #/search?q=...)
  data/                 Sample data: cars, makes & models, cities
  utils/                Icons, number formatting, car illustrations
  screens/              One file per screen
```

## Problems fixed

| # | Phase 1 problem | Severity | Fix in the redesign | Status |
|---|---|---|---|---|
| 1 | Search fails silently | 4 | Loading state, results, or a clear "no results" message with suggestions | ⏳ |
| 2 | Free-text car make lets typos in | 3 | Make & model picked from a list; search matches common misspellings | ⏳ |
| 3 | Cards hide year, mileage and city | 3 | Every card shows year · mileage · city | ⏳ |
| 4 | No location or description on listings | 3 | City and description required when posting, shown on the listing | ⏳ |
| 5 | Sign-up keyboard can't be closed | 3 | "Done" button above the keyboard + tap outside to close | ⏳ |
| 6 | Fields lose their labels | 2 | Labels stay visible above every field | ⏳ |
| 7 | Login link looks like plain text | 2 | Styled as a real link, right after "لديك حساب؟" | ⏳ |
| 8 | Wrong and repeated listing fields | 2 | Model shows the model; year shown once | ⏳ |
| 9 | Unlabeled icons | 2 | Every icon has a text label | ✅ shell |
| 10 | Cart icon opens order history | 2 | Receipt icon labelled «طلباتي» | ✅ shell |
| 11 | Mixed language and units | 1 | Arabic everywhere; one number format (263,000 كم) | ✅ shell |
| 12 | Dead-end empty order history | 1 | Empty state explains and links to browsing | ⏳ |
| 13 | Status bar overlaps content | 1 | Safe-area padding on top and bottom bars | ✅ shell |
| 14 | Inconsistent Arabic spelling | 1 | One wording list, proofread | ⏳ |
