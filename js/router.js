// Tiny hash router: #/home, #/car/3, #/search?q=...
// Each route maps to a screen module with render() and an optional mount().
export function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '') || 'home';
  const [path, query = ''] = raw.split('?');
  const [name, ...rest] = path.split('/');
  return { name, params: rest, query: Object.fromEntries(new URLSearchParams(query)) };
}

export function go(path) {
  location.hash = '#/' + path.replace(/^#?\/?/, '');
}

export function back(fallback = 'home') {
  if (history.length > 1) history.back();
  else go(fallback);
}
