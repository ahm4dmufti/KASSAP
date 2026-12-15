// The 14 Phase 1 problems and how the redesign fixes them.
// Used by the presentation landing page (index.html → js/landing.js).
// `link` is a deep link into the working app (app.html + hash route).

export const SEVERITY = {
  4: 'Catastrophe',
  3: 'Major',
  2: 'Minor',
  1: 'Cosmetic',
};

export const fixes = [
  { n: 1, sev: 4, before: 'Search fails silently', after: 'Loading state, then results or a clear "no results" page', norman: 'Feedback', shneiderman: 'Informative feedback, closure', link: 'app.html#/search?q=بورش' },
  { n: 2, sev: 3, before: 'Free-text car make lets typos in', after: 'Make & model picked from a list; search corrects «تيوتا» to «تويوتا»', norman: 'Constraints', shneiderman: 'Prevent errors', link: 'app.html#/search?q=تيوتا' },
  { n: 3, sev: 3, before: 'Cards hide year, mileage and city', after: 'Every card shows year · mileage · city', norman: 'Visibility', shneiderman: 'Reduce memory load', link: 'app.html#/home' },
  { n: 4, sev: 3, before: 'No location or description', after: 'City and description required when posting, shown on the listing', norman: 'Visibility', shneiderman: 'Informative feedback', link: 'app.html#/car/1' },
  { n: 5, sev: 3, before: "Keyboard can't be closed", after: '«تم» bar above the keyboard + tap outside to close', norman: 'Visibility', shneiderman: 'Easy reversal, user control', link: 'app.html#/account?mode=signup' },
  { n: 6, sev: 2, before: 'Fields lose their labels', after: 'Labels always visible, with hints and inline errors', norman: 'Signifiers', shneiderman: 'Reduce memory load', link: 'app.html#/account?mode=signup' },
  { n: 7, sev: 2, before: 'Login link looks like plain text', after: 'Red underlined link right after «لديك حساب؟»', norman: 'Affordances, mapping', shneiderman: 'Consistency', link: 'app.html#/account?mode=signup' },
  { n: 8, sev: 2, before: 'Wrong and repeated listing fields', after: '«الموديل» shows the model; year shown once', norman: 'Consistency, mapping', shneiderman: 'Consistency', link: 'app.html#/car/1' },
  { n: 9, sev: 2, before: 'Unlabeled icons', after: 'Every icon has a text label', norman: 'Signifiers', shneiderman: 'Reduce memory load', link: 'app.html#/car/1' },
  { n: 10, sev: 2, before: 'Cart icon opens order history', after: 'Receipt icon labelled «طلباتي»', norman: 'Mapping', shneiderman: 'Consistency', link: 'app.html#/orders' },
  { n: 11, sev: 1, before: 'Mixed language and units', after: 'Arabic everywhere; one number format (263,000 كم)', norman: 'Consistency', shneiderman: 'Consistency', link: 'app.html#/car/1' },
  { n: 12, sev: 1, before: 'Dead-end empty order history', after: 'Empty state explains and links to browsing', norman: 'Feedback', shneiderman: 'Closure', link: 'app.html#/orders' },
  { n: 13, sev: 1, before: 'Status bar overlaps content', after: 'Safe-area padding on top and bottom bars', norman: 'Consistency', shneiderman: 'Consistency', link: 'app.html#/home' },
  { n: 14, sev: 1, before: 'Inconsistent Arabic spelling', after: 'One consistent wording across all screens', norman: 'Consistency', shneiderman: 'Consistency', link: 'app.html#/home' },
];

// The one Shneiderman rule Kasapp never met in Phase 1.
export const bonus = {
  title: 'Enable shortcuts',
  before: 'The one Shneiderman golden rule Kasapp never met',
  after: 'Recent searches and quick make chips',
  shneiderman: 'Enable shortcuts',
  link: 'app.html#/search',
};
