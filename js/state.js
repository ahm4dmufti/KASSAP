// App state kept in the browser (no backend). Wrapped in try/catch so the app
// still works if storage is blocked (private mode).
const KEY = 'kasapp-redesign-v1';
let s = load();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked: keep in memory */ }
}

export const state = {
  // Signed-in user
  get user() { return s.user || null; },
  setUser(u) { s.user = u; save(); },
  logout() { delete s.user; save(); },

  // Recent searches (Shneiderman rule 2: shortcuts for frequent users)
  recent() { return s.recent || []; },
  addRecent(q) {
    q = q.trim();
    if (!q) return;
    s.recent = [q, ...(s.recent || []).filter((x) => x !== q)].slice(0, 5);
    save();
  },
  clearRecent() { s.recent = []; save(); },

  // Saved cars
  favs() { return s.favs || []; },
  isFav(id) { return (s.favs || []).includes(id); },
  toggleFav(id) {
    const f = new Set(s.favs || []);
    f.has(id) ? f.delete(id) : f.add(id);
    s.favs = [...f];
    save();
    return f.has(id);
  },

  // Sellers the user contacted (shown in «طلباتي»)
  orders() { return s.orders || []; },
  addOrder(carId, type) {
    s.orders = [{ carId, type, date: new Date().toISOString() }, ...(s.orders || []).filter((o) => !(o.carId === carId && o.type === type))];
    save();
  },

  // Cars the user posted
  myCars() { return s.myCars || []; },
  addCar(car) { s.myCars = [car, ...(s.myCars || [])]; save(); },
};
