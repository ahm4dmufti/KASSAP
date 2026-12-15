// Draws a simple side-view car in the listing's color, so the prototype needs no photos.
// body: 'sedan' | 'suv' | 'truck'
export function carArt(color = '#888', body = 'sedan', bg = '#EFEBE5') {
  const shapes = {
    sedan: 'M30 118 L42 92 Q60 70 100 66 L190 64 Q226 64 252 88 L290 96 Q318 100 324 116 L326 128 L30 128 Z',
    suv:   'M28 120 L34 82 Q40 58 76 56 L214 54 Q244 54 262 80 L300 90 Q322 96 326 114 L328 128 L28 128 Z',
    truck: 'M26 120 L32 80 Q36 60 70 58 L176 58 L180 92 L318 94 Q330 96 330 112 L330 128 L26 128 Z',
  };
  const windows = {
    sedan: 'M74 92 Q92 74 120 72 L186 72 Q210 72 232 90 Z',
    suv:   'M50 86 Q54 64 82 63 L208 62 Q232 62 248 86 Z',
    truck: 'M48 88 Q50 66 76 65 L166 65 L168 90 Z',
  };
  const light = isLight(color);
  return `<svg viewBox="0 0 360 170" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
  <rect width="360" height="170" fill="${bg}"/>
  <ellipse cx="178" cy="146" rx="150" ry="9" fill="rgba(0,0,0,.12)"/>
  <path d="${shapes[body] || shapes.sedan}" fill="${color}" stroke="${light ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.12)'}" stroke-width="2"/>
  <path d="${windows[body] || windows.sedan}" fill="#2F3A48" opacity=".85"/>
  <rect x="300" y="104" width="18" height="6" rx="3" fill="#FFD27A"/>
  <rect x="32" y="106" width="12" height="6" rx="3" fill="#E0464F"/>
  ${wheel(92)}${wheel(270)}
</svg>`;
}
function wheel(x) {
  return `<circle cx="${x}" cy="130" r="20" fill="#1A1D23"/><circle cx="${x}" cy="130" r="9" fill="#9AA1AC"/>`;
}
function isLight(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 170;
}
