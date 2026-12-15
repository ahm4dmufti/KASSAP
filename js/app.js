// App entry: draws the shell (top bar + tab bar) and swaps screens on route change.
import { parseHash, back } from './router.js';
import { icon } from './utils/icons.js';
import { toast } from './utils/toast.js';
import home from './screens/home.js';
import search from './screens/search.js';
import car from './screens/car.js';
import sell from './screens/sell.js';
import orders from './screens/orders.js';
import account from './screens/account.js';

const screens = { home, search, car, sell, orders, account, login: account };

const TABS = [
  { id: 'home',    label: 'الرئيسية',  icon: 'home' },
  { id: 'search',  label: 'البحث',     icon: 'search' },
  { id: 'sell',    label: 'بيع سيارة', icon: 'plus', cls: 'tab-sell' },
  { id: 'orders',  label: 'طلباتي',    icon: 'receipt' },
  { id: 'account', label: 'حسابي',     icon: 'user' },
];

const $app = document.getElementById('app');
const $topbar = document.getElementById('topbar');
const $view = document.getElementById('view');
const $tabbar = document.getElementById('tabbar');

function renderTopbar(cfg = { type: 'title', title: '' }) {
  if (cfg.type === 'brand') {
    $topbar.innerHTML = `
      <div class="wordmark">كسّاب <small dir="ltr">Kasapp</small></div>
      <div class="topbar-actions">
        <a class="icon-btn" href="#/orders">${icon('receipt')}<span>طلباتي</span></a>
        <button class="icon-btn" type="button" data-action="notifications">${icon('bell')}<span>الإشعارات</span></button>
      </div>`;
  } else {
    $topbar.innerHTML = `
      ${cfg.back ? `<button class="icon-btn" type="button" data-action="back">${icon('back')}<span>رجوع</span></button>` : ''}
      <h1 class="topbar-title">${cfg.title || ''}</h1>
      ${cfg.actions || ''}`;
  }
}

function renderTabbar(active) {
  $tabbar.innerHTML = TABS.map((t) => `
    <a class="tab ${t.cls || ''}" href="#/${t.id}" ${t.id === active ? 'aria-current="page"' : ''}>
      ${icon(t.icon)}<span>${t.label}</span>
    </a>`).join('');
}

function render() {
  const route = parseHash();
  const screen = screens[route.name] || home;
  renderTopbar(screen.topbar);
  renderTabbar(screen.tab);
  $view.innerHTML = screen.render(route);
  $view.scrollTop = 0;
  screen.mount?.($view, route);
  kb?.classList.toggle('show', isField(document.activeElement));
}

// ---------- Global actions ----------
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const a = btn.dataset.action;
  if (a === 'back') back();
  if (a === 'notifications') toast('لا توجد إشعارات جديدة');
  if (a === 'share') {
    if (navigator.share) navigator.share({ title: 'كسّاب', url: location.href }).catch(() => {});
    else { navigator.clipboard?.writeText(location.href); toast('تم نسخ رابط الإعلان'); }
  }
});

// ---------- Fix for problem #5: the keyboard can always be closed ----------
// 1) A "تم" bar appears above the keyboard whenever a field is focused.
// 2) Tapping anywhere outside a field closes the keyboard.
const kb = document.createElement('div');
kb.className = 'kb-bar';
kb.innerHTML = `<span>${icon('keyboardHide')}</span><button type="button" class="kb-done">تم</button>`;
$app.append(kb);

const isField = (el) => el?.matches?.('input:not([type=radio]):not([type=checkbox]), textarea');
$app.addEventListener('focusin', (e) => kb.classList.toggle('show', isField(e.target)));
$app.addEventListener('focusout', () => setTimeout(() => kb.classList.toggle('show', isField(document.activeElement)), 0));
kb.querySelector('.kb-done').addEventListener('mousedown', (e) => e.preventDefault());
kb.querySelector('.kb-done').addEventListener('click', () => document.activeElement?.blur());
$app.addEventListener('pointerdown', (e) => {
  const active = document.activeElement;
  if (isField(active) && !isField(e.target) && !e.target.closest('label, .kb-bar, .suggest, button[type=submit]')) active.blur();
});

addEventListener('hashchange', render);
render();
