// Search. Always answers: loading → results, or a clear "no results" with a way forward.
// Fixes #1 (silent search) and #2 (typos), and adds recent searches (Shneiderman: shortcuts).
import { icon } from '../utils/icons.js';
import { MAKES, CITIES, makeById } from '../data/makes.js';
import { search, suggest } from '../utils/search.js';
import { carCard, skeletonCard } from '../components/carCard.js';
import { state } from '../state.js';
import { esc, cars as carsLabel } from '../utils/format.js';
import { go } from '../router.js';

export default {
  tab: 'search',
  topbar: { type: 'title', title: 'البحث' },
  render({ query }) {
    const { q = '', make = '', city = '', sort = 'new' } = query;
    const hasSearch = q || make || city;
    const recent = state.recent();
    return `
    <section class="screen search">
      <form class="search-form" role="search" id="searchForm">
        <div class="search-box">
          ${icon('search')}
          <input class="search-input" id="q" name="q" type="search" value="${esc(q)}" autocomplete="off"
            enterkeyhint="search" placeholder="مثال: تويوتا كامري، بنغازي" aria-label="ابحث عن سيارة">
          <button type="button" class="clear-btn" id="clearQ" aria-label="مسح" ${q ? '' : 'hidden'}>${icon('x')}</button>
        </div>
        <button class="btn btn-primary" type="submit">بحث</button>
        <ul class="suggest" id="suggest" role="listbox" hidden></ul>
      </form>

      <div class="filters">
        <label class="filter">
          <span>المدينة</span>
          <select class="select" id="city">
            <option value="">كل المدن</option>
            ${CITIES.map((c) => `<option ${c === city ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </label>
        <label class="filter">
          <span>الترتيب</span>
          <select class="select" id="sort">
            <option value="new" ${sort === 'new' ? 'selected' : ''}>الأحدث</option>
            <option value="price" ${sort === 'price' ? 'selected' : ''}>الأقل سعرًا</option>
            <option value="km" ${sort === 'km' ? 'selected' : ''}>الأقل مسافة</option>
          </select>
        </label>
      </div>

      ${make ? `<div class="active-filter"><span class="chip chip-on">النوع: ${makeById(make)?.name}<a href="#/search?${new URLSearchParams({ q, city, sort })}" aria-label="إزالة فلتر النوع">${icon('x')}</a></span></div>` : ''}

      <div id="results" aria-live="polite">
        ${hasSearch ? `<div class="card-list">${skeletonCard()}${skeletonCard()}</div>` : `
          ${recent.length ? `
          <div class="section-head"><h2>عمليات البحث الأخيرة</h2><button class="link small" type="button" id="clearRecent">مسح</button></div>
          <div class="chip-row wrap">${recent.map((r) => `<a class="chip" href="#/search?q=${encodeURIComponent(r)}">${icon('clock')}${esc(r)}</a>`).join('')}</div>` : ''}
          <div class="section-head"><h2>أنواع شائعة</h2></div>
          <div class="chip-row wrap">${MAKES.map((m) => `<a class="chip make-chip" href="#/search?make=${m.id}">${m.name}</a>`).join('')}</div>`}
      </div>
    </section>`;
  },

  mount(el, { query }) {
    const { q = '', make = '', city = '', sort = 'new' } = query;
    const $q = el.querySelector('#q');
    const $suggest = el.querySelector('#suggest');
    const $clear = el.querySelector('#clearQ');

    const submit = (value) => {
      const params = new URLSearchParams();
      if (value.trim()) { params.set('q', value.trim()); state.addRecent(value); }
      if (make) params.set('make', make);
      const c = el.querySelector('#city').value; if (c) params.set('city', c);
      const s = el.querySelector('#sort').value; if (s !== 'new') params.set('sort', s);
      go('search?' + params);
    };

    el.querySelector('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); $q.blur(); submit($q.value); });
    el.querySelector('#city').addEventListener('change', () => submit($q.value));
    el.querySelector('#sort').addEventListener('change', () => submit($q.value));
    el.querySelector('#clearRecent')?.addEventListener('click', () => { state.clearRecent(); go('search'); });
    $clear.addEventListener('click', () => { $q.value = ''; $clear.hidden = true; $suggest.hidden = true; $q.focus(); });

    // Autocomplete while typing: guides the user to correct spellings
    $q.addEventListener('input', () => {
      $clear.hidden = !$q.value;
      const items = suggest($q.value);
      $suggest.hidden = !items.length;
      $suggest.innerHTML = items.map((s) => `<li role="option"><button type="button" data-q="${esc(s.q)}">${icon('search')}<span>${esc(s.label)}</span><small>${esc(s.sub)}</small></button></li>`).join('');
    });
    $suggest.addEventListener('click', (e) => {
      const b = e.target.closest('[data-q]');
      if (b) submit(b.dataset.q);
    });

    if (query.focus) setTimeout(() => $q.focus(), 50);
    if (!(q || make || city)) return;

    // Simulated network delay so the loading state is visible, then always a clear answer.
    setTimeout(() => {
      const { results, corrected } = search({ q, make, city, sort });
      const label = [q && `«${esc(q)}»`, make && makeById(make)?.name, city].filter(Boolean).join(' · ');
      el.querySelector('#results').innerHTML = results.length ? `
        ${corrected ? `<p class="notice">${icon('info')}<span>عرضنا نتائج <b>«${corrected.to}»</b> بدل «${esc(corrected.from)}»</span></p>` : ''}
        <p class="result-count"><b>${carsLabel(results.length)}</b> · ${label}</p>
        <div class="card-list">${results.map((c) => carCard(c)).join('')}</div>` : `
        <div class="empty">
          <div class="empty-icon">${icon('search')}</div>
          <h2>لا توجد نتائج لـ ${label}</h2>
          <p>جرّب كلمة أخرى، أو احذف فلتر المدينة، أو تصفّح الأنواع الشائعة.</p>
          <div class="chip-row wrap center">${MAKES.slice(0, 4).map((m) => `<a class="chip make-chip" href="#/search?make=${m.id}">${m.name}</a>`).join('')}</div>
          <a class="btn btn-secondary" href="#/search">مسح البحث</a>
        </div>`;
    }, 650);
  },
};
