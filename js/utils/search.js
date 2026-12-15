// Search that forgives Arabic spelling variants (fix for problems #1 and #2).
import { MAKES, makeById } from '../data/makes.js';
import { allCars } from '../data/cars.js';

// Normalize Arabic: remove diacritics and tatweel, unify alef/yaa/taa marbuta forms.
export function norm(s = '') {
  return String(s)
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// "تيوتا" -> Toyota. Returns { make, corrected } or null.
export function resolveMake(token) {
  const t = norm(token);
  if (t.length < 2) return null;
  for (const m of MAKES) {
    if (norm(m.name) === t || norm(m.en) === t) return { make: m, corrected: false };
  }
  for (const m of MAKES) {
    if (m.aliases.some((a) => norm(a) === t)) return { make: m, corrected: true };
  }
  if (t.length >= 4) {
    for (const m of MAKES) {
      if (lev(norm(m.name), t) <= 1) return { make: m, corrected: true };
    }
  }
  return null;
}

// Autocomplete: makes and models that start with what the user typed
export function suggest(q) {
  const t = norm(q);
  if (!t) return [];
  const out = [];
  for (const m of MAKES) {
    if (norm(m.name).startsWith(t) || norm(m.en).startsWith(t) || m.aliases.some((a) => norm(a).startsWith(t))) {
      out.push({ label: m.name, sub: m.en, q: m.name });
    }
    for (const model of m.models) {
      if (norm(model).startsWith(t)) out.push({ label: `${m.name} ${model}`, sub: 'موديل', q: `${m.name} ${model}` });
    }
  }
  return out.slice(0, 5);
}

function haystack(c) {
  const m = makeById(c.make);
  return norm([m.name, m.en, ...m.aliases, c.model, c.city, c.year, c.color, c.seller.name, c.fuel, c.gear].join(' '));
}

const SORTS = {
  new: (a, b) => new Date(b.posted) - new Date(a.posted),
  price: (a, b) => a.price - b.price,
  km: (a, b) => a.km - b.km,
};

export function search({ q = '', make = '', city = '', sort = 'new' } = {}) {
  let cars = allCars();
  let corrected = null;
  const tokens = norm(q).split(' ').filter(Boolean);

  for (const raw of tokens) {
    const r = resolveMake(raw);
    if (r) {
      if (r.corrected) corrected = { from: raw, to: r.make.name };
      cars = cars.filter((c) => c.make === r.make.id);
    } else {
      cars = cars.filter((c) => haystack(c).includes(raw));
    }
  }
  if (make) cars = cars.filter((c) => c.make === make);
  if (city) cars = cars.filter((c) => c.city === city);
  cars.sort(SORTS[sort] || SORTS.new);
  return { results: cars, corrected };
}
