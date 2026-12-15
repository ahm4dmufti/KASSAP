// Presentation landing page: renders the fix cards and runs the presenter controls.
import { fixes, bonus, SEVERITY } from './data/fixes.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Wrap Arabic runs so they get the right language, font and direction inside English text.
const ar = (s) => esc(s).replace(/[«؀-ۿ][«»؀-ۿ\s]*[»؀-ۿ]|[؀-ۿ]/g, (m) => `<bdi lang="ar" dir="rtl">${m}</bdi>`);

/* ---------- Hero title: words rise in one by one ---------- */
const title = $('[data-split]');
title.innerHTML = title.textContent.trim().split(/\s+/)
  .map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');

/* ---------- Fix cards ---------- */
const grid = $('#fixGrid');

function card(f) {
  return `
  <li class="fix-card sev-${f.sev} inview" data-sev="${f.sev}" id="fix-${f.n}">
    <div class="fix-top">
      <span class="fix-num"><small>#</small>${String(f.n).padStart(2, '0')}</span>
      <span class="badge sev-${f.sev}">Severity ${f.sev} · ${SEVERITY[f.sev]}</span>
    </div>
    <div class="ba before">
      <span class="ba-label">Before</span>
      <p>${ar(f.before)}</p>
    </div>
    <span class="ba-arrow" aria-hidden="true">↓</span>
    <div class="ba after">
      <span class="ba-label">After</span>
      <p>${ar(f.after)}</p>
    </div>
    <dl class="principles">
      <div><dt>Norman</dt><dd>${esc(f.norman)}</dd></div>
      <div><dt>Shneiderman</dt><dd>${esc(f.shneiderman)}</dd></div>
    </dl>
    <a class="btn btn-ghost btn-sm try-btn" href="${esc(f.link)}" data-try="${f.n}"
       aria-label="Try fix ${f.n} in the app: ${esc(f.before)}">Try it <span aria-hidden="true">→</span></a>
  </li>`;
}

function bonusCard(b) {
  return `
  <li class="fix-card bonus inview" data-sev="bonus" id="fix-bonus">
    <div class="fix-top">
      <span class="fix-num">+</span>
      <span class="badge badge-bonus">Bonus</span>
    </div>
    <div class="ba before">
      <span class="ba-label">Missing</span>
      <p style="text-decoration:none">${esc(b.before)}</p>
    </div>
    <span class="ba-arrow" aria-hidden="true">↓</span>
    <div class="ba after">
      <span class="ba-label">After</span>
      <p>${esc(b.after)}</p>
    </div>
    <dl class="principles">
      <div><dt>Shneiderman</dt><dd>${esc(b.shneiderman)}</dd></div>
    </dl>
    <a class="btn btn-ghost btn-sm try-btn" href="${esc(b.link)}" data-try="bonus"
       aria-label="Try the bonus fix in the app: ${esc(b.title)}">Try it <span aria-hidden="true">→</span></a>
  </li>`;
}

grid.innerHTML = fixes.map(card).join('') + bonusCard(bonus);

// Optional "Before" screenshot: only shown if assets/before/<n>.png exists (no broken images).
fixes.forEach((f) => {
  const img = new Image();
  img.onload = () => {
    const fig = document.createElement('figure');
    fig.className = 'fix-shot';
    img.alt = `Original Kasapp screen: ${f.before}`;
    img.loading = 'lazy';
    fig.append(img);
    fig.insertAdjacentHTML('beforeend', '<figcaption>Original app</figcaption>');
    $(`#fix-${f.n} .before`).append(fig);
  };
  img.src = `assets/before/${f.n}.png`;
});

/* ---------- Severity filter ---------- */
const status = $('#filterStatus');
$$('.filters .chip').forEach((chip) => chip.addEventListener('click', () => {
  const f = chip.dataset.filter;
  $$('.filters .chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
  let shown = 0;
  $$('.fix-card', grid).forEach((c) => {
    const show = f === 'all' || c.dataset.sev === f;
    c.hidden = !show;
    if (show) { shown++; c.classList.add('is-in'); }
  });
  status.textContent = f === 'all'
    ? `Showing all ${shown} cards`
    : `Showing ${shown} ${shown === 1 ? 'problem' : 'problems'} with severity ${f}, ${SEVERITY[f]}`;
}));

/* ---------- Scroll-in animations + count-ups ---------- */
function countTo(el, from, to, ms = 1100) {
  if (reduced.matches) { el.textContent = to; return; }
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / ms);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = from;
  requestAnimationFrame(step);
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('is-in');
    if (el.dataset.count) countTo(el, 0, +el.dataset.count);
    if (el.dataset.countdown) countTo(el, +el.dataset.countdown, 0, 1600);
    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
$$('.inview, [data-count], [data-countdown]').forEach((el) => io.observe(el));

/* ---------- Phone mockup: scale a real 390×844 screen to fit ---------- */
const PHONE_W = 414, PHONE_H = 868; // screen + bezel
function fitPhones() {
  const vw = innerWidth, vh = innerHeight;
  const hero = $('#phone');
  const heroScale = vw <= 900
    ? Math.min(0.9, (vw - 48) / PHONE_W)
    : Math.min(1, (vh * 0.74) / PHONE_H, (vw * 0.34) / PHONE_W);
  hero.style.setProperty('--scale', Math.max(0.4, heroScale).toFixed(3));

  const dlg = $('.phone-dialog');
  const dlgScale = Math.min(1, (vh - 130) / PHONE_H, (vw - 56) / PHONE_W);
  dlg.style.setProperty('--scale', Math.max(0.35, dlgScale).toFixed(3));
}
fitPhones();
addEventListener('resize', fitPhones);

/* ---------- "Try it": open the screen in a phone on top of the slide ---------- */
const dialog = $('#tryDialog');
const frame = $('#tryFrame');
grid.addEventListener('click', (e) => {
  const a = e.target.closest('[data-try]');
  // Ctrl/Cmd/Shift/middle-click still open the deep link normally.
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0 || !dialog.showModal) return;
  e.preventDefault();
  const id = a.dataset.try;
  const f = id === 'bonus' ? null : fixes[+id - 1];
  $('#tryTitle').textContent = f ? `Fix #${f.n} · ${f.before}` : `Bonus · ${bonus.title}`;
  $('#tryOpen').href = a.getAttribute('href');
  frame.src = a.getAttribute('href');
  dialog.showModal();
});
$('#tryClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // click on backdrop

/* ---------- Presenter: keys, progress bar, section dots ---------- */
const slides = $$('.slide');
const dots = $$('.dots button');
const top = (el) => el.getBoundingClientRect().top + scrollY;
let pending = null, pendingTimer;

function scrollToY(y) {
  y = Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
  pending = y;
  clearTimeout(pendingTimer);
  pendingTimer = setTimeout(() => { pending = null; }, 900);
  scrollTo({ top: y, behavior: reduced.matches ? 'auto' : 'smooth' });
}
addEventListener('scrollend', () => { pending = null; });

const pos = () => pending ?? scrollY;
function current(y = pos()) {
  let i = 0;
  slides.forEach((s, k) => { if (top(s) <= y + innerHeight * 0.35) i = k; });
  return i;
}

// Next: if this section is taller than the screen (the 15 cards), page through it first.
function next() {
  const y = pos(), i = current(y), s = slides[i];
  const end = top(s) + s.offsetHeight;
  const nextTop = slides[i + 1] ? top(slides[i + 1]) : Infinity;
  if (end > y + innerHeight + 8) scrollToY(Math.min(y + innerHeight * 0.85, nextTop));
  else if (slides[i + 1]) scrollToY(nextTop);
}
function prev() {
  const y = pos(), i = current(y), sTop = top(slides[i]);
  if (y > sTop + 8) scrollToY(Math.max(y - innerHeight * 0.85, sTop));
  else if (slides[i - 1]) scrollToY(top(slides[i - 1]));
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}

addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || dialog.open) return;
  const t = e.target;
  if (t.closest?.('input, textarea, select, [contenteditable]')) return;
  const onControl = t.closest?.('a, button');
  const k = e.key;

  if (k === 'f' || k === 'F') { e.preventDefault(); toggleFullscreen(); return; }
  // Space on a focused button/link should press it, not change slide.
  if (k === ' ' && onControl) return;

  if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(k) || (k === ' ' && !e.shiftKey)) {
    e.preventDefault(); next();
  } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(k) || (k === ' ' && e.shiftKey)) {
    e.preventDefault(); prev();
  }
});

dots.forEach((d) => d.addEventListener('click', () => scrollToY(top($('#' + d.dataset.target)))));
$('[data-next]').addEventListener('click', (e) => { e.preventDefault(); scrollToY(top($('#recap'))); });
$('[data-top]').addEventListener('click', (e) => { e.preventDefault(); scrollToY(0); });

const bar = $('#progressBar');
let ticking = false;
function onScroll() {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  const i = current(scrollY);
  dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();
