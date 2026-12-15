// Listing details. Fixes #4 (location + description), #8 (correct fields, year once),
// #9 (labeled chips instead of a bare flag), #10 (Arabic + one number format).
import { icon } from '../utils/icons.js';
import { carArt } from '../utils/carArt.js';
import { carById } from '../data/cars.js';
import { makeById, SPECS } from '../data/makes.js';
import { km, price, ago, esc } from '../utils/format.js';
import { carTitle, sellerBadge } from '../components/carCard.js';
import { state } from '../state.js';
import { toast } from '../utils/toast.js';

const BGS = ['#EFEBE5', '#E7ECF1', '#EEE6DF', '#E9EEE8'];

export default {
  tab: null,
  topbar: { type: 'title', title: 'تفاصيل السيارة', back: true,
    actions: `<button class="icon-btn" type="button" data-action="share">${icon('share')}<span>مشاركة</span></button>` },

  render({ params }) {
    const c = carById(params[0]);
    if (!c) return `<section class="screen empty"><div class="empty-icon">${icon('car')}</div><h2>الإعلان غير موجود</h2><p>ربما تم بيع السيارة أو حذف الإعلان.</p><a class="btn btn-primary" href="#/home">الرجوع للرئيسية</a></section>`;
    const m = makeById(c.make);
    const n = Math.min(c.photos, 6);
    const fav = state.isFav(c.id);
    const specs = [
      ['calendar', 'سنة الصنع', c.year],
      ['gauge', 'المسافة المقطوعة', km(c.km)],
      ['gear', 'ناقل الحركة', c.gear],
      ['fuel', 'نوع الوقود', c.fuel],
      ['engine', 'سعة المحرك', `${c.engine} لتر`],
      ['palette', 'اللون', c.color],
      ['globe', 'المواصفات', SPECS[c.spec]],
      ['car', 'الموديل', `${m.name} ${esc(c.model)}`],
    ];

    return `
    <section class="screen car-page">
      <div class="gallery" id="gallery" aria-label="صور السيارة">
        <div class="gallery-track" id="track">
          ${Array.from({ length: n }, (_, i) => `<div class="gallery-slide" style="${i % 2 ? 'transform:scaleX(-1)' : ''}">${carArt(c.colorHex, c.body, BGS[i % BGS.length])}</div>`).join('')}
        </div>
        <span class="gallery-count" id="gcount">1 / ${n}</span>
        <div class="gallery-dots" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
      </div>

      <div class="car-head">
        <div>
          <h2>${carTitle(c)} <span class="year">${c.year}</span></h2>
          <p class="car-sub">${icon('pin')}${esc(c.city)} · نُشر ${ago(c.posted)} · ${icon('eye')}${c.views} مشاهدة</p>
        </div>
        <div class="car-price-box">
          <span class="car-price big">${price(c.price)}</span>
          <span class="badge ${c.cashOnly ? 'badge-plain' : 'badge-verified'}">${c.cashOnly ? 'كاش فقط' : 'يقبل التقسيط'}</span>
        </div>
      </div>

      <div class="quick-chips">
        <span class="chip">${icon('gauge')}${km(c.km)}</span>
        <span class="chip">${icon('gear')}${c.gear}</span>
        <span class="chip">${icon('globe')}${SPECS[c.spec]}</span>
      </div>

      <div class="block">
        <h3>المواصفات</h3>
        <dl class="specs">
          ${specs.map(([ic, k, v]) => `<div class="spec">${icon(ic)}<dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
      </div>

      <div class="block">
        <h3>وصف البائع</h3>
        <p class="desc">${esc(c.description)}</p>
      </div>

      <div class="block location">
        <span class="loc-icon">${icon('pin')}</span>
        <div><h3>مكان السيارة</h3><p>${esc(c.city)}، ليبيا</p></div>
      </div>

      <div class="block seller">
        <span class="seller-avatar">${icon(c.seller.type === 'dealer' ? 'store' : 'user')}</span>
        <div class="seller-info"><h3>${esc(c.seller.name)}</h3>${sellerBadge(c.seller)}</div>
      </div>

      <div class="action-bar">
        <button class="btn btn-call" type="button" id="callBtn">${icon('phone')}اتصال</button>
        <button class="btn btn-secondary" type="button" id="chatBtn">${icon('chat')}مراسلة</button>
        <button class="btn btn-secondary fav ${fav ? 'on' : ''}" type="button" id="favBtn" aria-pressed="${fav}">${icon('heart')}<span>${fav ? 'محفوظة' : 'حفظ'}</span></button>
      </div>
    </section>

    <div class="sheet-backdrop" id="sheet" hidden>
      <form class="sheet" id="chatForm">
        <div class="sheet-handle"></div>
        <h3>مراسلة ${esc(c.seller.name)}</h3>
        <label class="field"><span class="field-label">رسالتك</span>
          <textarea class="textarea" id="msg">السلام عليكم، هل ${m.name} ${esc(c.model)} ${c.year} مازالت متوفرة؟</textarea>
        </label>
        <div class="sheet-actions">
          <button class="btn btn-primary" type="submit">${icon('chat')}إرسال</button>
          <button class="btn btn-secondary" type="button" id="cancelChat">إلغاء</button>
        </div>
      </form>
    </div>`;
  },

  mount(el, { params }) {
    const c = carById(params[0]);
    if (!c) return;
    const track = el.querySelector('#track');
    const n = track.children.length;
    track.addEventListener('scroll', () => {
      const i = Math.round(Math.abs(track.scrollLeft) / track.clientWidth);
      el.querySelector('#gcount').textContent = `${i + 1} / ${n}`;
      el.querySelectorAll('.gallery-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
    }, { passive: true });

    el.querySelector('#callBtn').addEventListener('click', () => {
      state.addOrder(c.id, 'call');
      toast(`جاري الاتصال بـ ${c.seller.phone}`);
    });
    const sheet = el.querySelector('#sheet');
    el.querySelector('#chatBtn').addEventListener('click', () => { sheet.hidden = false; });
    el.querySelector('#cancelChat').addEventListener('click', () => { sheet.hidden = true; });
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.hidden = true; });
    el.querySelector('#chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      sheet.hidden = true;
      state.addOrder(c.id, 'chat');
      toast('تم إرسال رسالتك ✓ تجدها في «طلباتي»');
    });
    el.querySelector('#favBtn').addEventListener('click', (e) => {
      const on = state.toggleFav(c.id);
      const b = e.currentTarget;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
      b.querySelector('span').textContent = on ? 'محفوظة' : 'حفظ';
      toast(on ? 'تم حفظ السيارة' : 'تمت إزالتها من المحفوظات');
    });
  },
};
