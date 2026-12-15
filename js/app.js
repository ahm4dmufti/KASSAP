// App entry: draws the shell (top bar + tab bar) and swaps screens on route change.
import { parseHash, back } from './router.js';
import { icon } from './utils/icons.js';
import { todo } from './screens/_todo.js';

// Route name -> screen module. Screens are swapped in as we build them.
const screens = {
  home:    { ...todo('الرئيسية', 3, 'كروت فيها السنة والمسافة والمدينة'), tab: 'home', topbar: { type: 'brand' } },
  search:  { ...todo('البحث', 4, 'بحث يفهم الأخطاء الإملائية + رسالة لا توجد نتائج'), tab: 'search' },
  sell:    { ...todo('بيع سيارتك', 6, 'اختيار النوع من قائمة + المدينة والوصف إلزامية'), tab: 'sell' },
  orders:  { ...todo('طلباتي', 7, 'حالة فارغة تشرح وتوجّه'), tab: 'orders' },
  account: { ...todo('حسابي', 2, 'تسجيل الدخول وإنشاء حساب'), tab: 'account' },
  car:     todo('تفاصيل السيارة', 5, 'الموقع والوصف وحقول صحيحة'),
  login:   todo('تسجيل الدخول', 2, 'لوحة مفاتيح تُغلق + عناوين ثابتة للحقول'),
};

const TABS = [
  { id: 'home',    label: 'الرئيسية', icon: 'home' },
  { id: 'search',  label: 'البحث',    icon: 'search' },
  { id: 'sell',    label: 'بيع سيارة', icon: 'plus', cls: 'tab-sell' },
  { id: 'orders',  label: 'طلباتي',   icon: 'receipt' },
  { id: 'account', label: 'حسابي',    icon: 'user' },
];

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
      ${cfg.back ? `<button class="icon-btn" type="button" data-action="back" aria-label="رجوع">${icon('back')}<span>رجوع</span></button>` : ''}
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
  const screen = screens[route.name] || screens.home;
  renderTopbar(screen.topbar);
  renderTabbar(screen.tab);
  $view.innerHTML = screen.render(route);
  $view.scrollTop = 0;
  screen.mount?.($view, route);
}

// Global actions (event delegation)
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  if (btn.dataset.action === 'back') back();
  if (btn.dataset.action === 'notifications') toast('لا توجد إشعارات جديدة');
});

export function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.getElementById('app').append(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2200);
}

addEventListener('hashchange', render);
render();
