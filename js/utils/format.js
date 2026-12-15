// One format for every number in the app (fix for problem #10: "263K KM" vs "km 263000").
const nf = new Intl.NumberFormat('en-US');

export const km = (n) => `${nf.format(n)} كم`;
export const price = (n) => `${nf.format(n)} د.ل`;
export const num = (n) => nf.format(n);

// "منذ 3 أيام" style relative dates
export function ago(dateStr) {
  const days = Math.round((Date.now() - new Date(dateStr)) / 86400000);
  if (days <= 0) return 'اليوم';
  if (days === 1) return 'أمس';
  if (days === 2) return 'منذ يومين';
  if (days <= 10) return `منذ ${days} أيام`;
  return `منذ ${days} يومًا`;
}

// Escape user-typed text before putting it in HTML
export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
