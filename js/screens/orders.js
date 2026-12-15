// «طلباتي»: sellers you called or messaged. Fix for #12: the empty state explains
// what this page is for and gives a next step instead of a dead end.
import { icon } from '../utils/icons.js';
import { state } from '../state.js';
import { carById } from '../data/cars.js';
import { carTitle } from '../components/carCard.js';
import { carArt } from '../utils/carArt.js';
import { price, ago } from '../utils/format.js';

const TYPES = { call: ['phone', 'اتصلت بالبائع'], chat: ['chat', 'راسلت البائع'] };

export default {
  tab: 'orders',
  topbar: { type: 'title', title: 'طلباتي' },
  render() {
    const orders = state.orders().map((o) => ({ ...o, car: carById(o.carId) })).filter((o) => o.car);
    if (!orders.length) return `
      <section class="screen empty">
        <div class="empty-icon">${icon('receipt')}</div>
        <h2>لا توجد طلبات بعد</h2>
        <p>عندما تتصل ببائع أو ترسل له رسالة، تظهر السيارة هنا حتى ترجع لها بسهولة.</p>
        <a class="btn btn-primary" href="#/home">${icon('car')}تصفّح السيارات</a>
      </section>`;

    return `
    <section class="screen orders">
      <p class="result-count pad-top">تواصلت مع <b>${orders.length}</b> ${orders.length === 1 ? 'بائع' : 'بائعين'}</p>
      <ul class="order-list">
        ${orders.map((o) => `
        <li><a class="order" href="#/car/${o.car.id}">
          <span class="order-thumb">${carArt(o.car.colorHex, o.car.body)}</span>
          <span class="order-info">
            <b>${carTitle(o.car)} ${o.car.year}</b>
            <span class="muted">${price(o.car.price)} · ${o.car.city}</span>
            <span class="status">${icon(TYPES[o.type][0])}${TYPES[o.type][1]} · ${ago(o.date)}</span>
          </span>
          ${icon('forward', 'class="chev"')}
        </a></li>`).join('')}
      </ul>
    </section>`;
  },
};
